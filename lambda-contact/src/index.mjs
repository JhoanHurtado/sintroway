import { DynamoDBClient, UpdateItemCommand } from '@aws-sdk/client-dynamodb';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';
import { escapeHtml, isAllowedOrigin, validateContactPayload } from './security.mjs';

const ddb = new DynamoDBClient({});
const ses = new SESClient({});
const sqs = new SQSClient({});

const MAX_BODY_BYTES = 16 * 1024; // 16 KB max payload

function buildHeaders(origin, allowedOrigins) {
  const matched = allowedOrigins.find(
    (allowed) => origin && origin.toLowerCase().replace(/\/$/, '') === allowed.toLowerCase().replace(/\/$/, '')
  );
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': matched || allowedOrigins[0] || 'https://sintroway.com',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function getClientIp(event) {
  const sourceIp = event?.requestContext?.http?.sourceIp;
  if (sourceIp) return sourceIp;
  const xff = event?.headers?.['x-forwarded-for'] || event?.headers?.['X-Forwarded-For'] || '';
  return xff.split(',')[0].trim() || 'unknown';
}

async function checkRateLimit(ip) {
  const tableName = process.env.RATE_LIMIT_TABLE;
  if (!tableName) return true;

  const maxRequests = Number(process.env.RATE_LIMIT_MAX || 3);
  const windowSeconds = Number(process.env.RATE_LIMIT_WINDOW_SECONDS || 600);
  const nowSec = Math.floor(Date.now() / 1000);
  const bucket = Math.floor(nowSec / windowSeconds);
  const pk = `ip#${ip}#${bucket}`;
  const ttl = (bucket + 2) * windowSeconds;

  const res = await ddb.send(
    new UpdateItemCommand({
      TableName: tableName,
      Key: { pk: { S: pk } },
      UpdateExpression: 'SET #cnt = if_not_exists(#cnt, :zero) + :inc, #ttl = :ttl',
      ExpressionAttributeNames: { '#cnt': 'cnt', '#ttl': 'ttl' },
      ExpressionAttributeValues: {
        ':zero': { N: '0' },
        ':inc': { N: '1' },
        ':ttl': { N: String(ttl) },
      },
      ReturnValues: 'UPDATED_NEW',
    })
  );

  const count = Number(res.Attributes?.cnt?.N || 1);
  return count <= maxRequests;
}

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Optional when not configured
  if (!token) return false;

  const form = new URLSearchParams();
  form.append('secret', secret);
  form.append('response', token);
  if (ip && ip !== 'unknown') form.append('remoteip', ip);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true;
}

async function dispatchEmail(emailPayload, replyTo) {
  const notificationSqsQueueUrl = (process.env.NOTIFICATION_SQS_QUEUE_URL || '').trim();
  const notificationServiceUrl = (process.env.NOTIFICATION_SERVICE_URL || '').trim();
  const apiKey = process.env.NOTIFICATION_SERVICE_API_KEY || '';

  if (process.env.LOCAL_DRY_RUN === 'true') {
    console.log('\n[LOCAL_DRY_RUN] Notificación generada:');
    console.log({
      to: emailPayload.ToAddresses,
      from: emailPayload.Sender,
      subject: emailPayload.Subject,
      textBody: emailPayload.TextBody,
    });
    return;
  }

  if (notificationSqsQueueUrl) {
    await sqs.send(
      new SendMessageCommand({
        QueueUrl: notificationSqsQueueUrl,
        MessageBody: JSON.stringify(emailPayload),
      })
    );
    return;
  }

  if (notificationServiceUrl) {
    const res = await fetch(notificationServiceUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { 'X-Api-Key': apiKey } : {}),
      },
      body: JSON.stringify(emailPayload),
    });

    if (!res.ok) {
      throw new Error(`notification-service responded with ${res.status}`);
    }
    return;
  }

  // Fallback directly to AWS SES
  const formattedSource = emailPayload.SenderName
    ? `${emailPayload.SenderName} <${emailPayload.Sender}>`
    : emailPayload.Sender;

  await ses.send(
    new SendEmailCommand({
      Source: formattedSource,
      Destination: { ToAddresses: emailPayload.ToAddresses },
      ...(replyTo ? { ReplyToAddresses: [replyTo] } : {}),
      Message: {
        Subject: { Data: emailPayload.Subject, Charset: 'UTF-8' },
        Body: {
          Text: { Data: emailPayload.TextBody, Charset: 'UTF-8' },
          Html: { Data: emailPayload.HtmlBody, Charset: 'UTF-8' },
        },
      },
    })
  );
}

async function sendNotification(data, clientIp) {
  const recipient = process.env.RECIPIENT_EMAIL || 'hola@sintroway.com';
  const sender = process.env.SENDER_EMAIL || 'hola@sintroway.com';

  const safeSubject = `[SintroWay] ${data.subject}`;
  const textLines = [
    'Nuevo contacto desde sintroway.com',
    '-----------------------------------',
    `Nombre: ${data.firstName} ${data.lastName}`,
    `Correo: ${data.email}`,
    ...(data.phone ? [`Teléfono: ${data.phone}`] : []),
    `Servicio: ${data.service}`,
    ...(data.budget ? [`Presupuesto: ${data.budget}`] : []),
    `IP origen: ${clientIp}`,
    '',
    'Mensaje:',
    data.message,
  ];
  const textBody = textLines.join('\n');

  const htmlRows = [
    `<tr><td style="padding: 6px 0; font-weight: bold;">Nombre:</td><td>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</td></tr>`,
    `<tr><td style="padding: 6px 0; font-weight: bold;">Correo:</td><td>${escapeHtml(data.email)}</td></tr>`,
    ...(data.phone
      ? [
          `<tr><td style="padding: 6px 0; font-weight: bold;">Teléfono:</td><td>${escapeHtml(data.phone)}</td></tr>`,
        ]
      : []),
    `<tr><td style="padding: 6px 0; font-weight: bold;">Servicio:</td><td>${escapeHtml(data.service)}</td></tr>`,
    ...(data.budget
      ? [
          `<tr><td style="padding: 6px 0; font-weight: bold;">Presupuesto:</td><td>${escapeHtml(data.budget)}</td></tr>`,
        ]
      : []),
  ].join('\n        ');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
      <h2 style="color: #0c2336; margin-bottom: 12px;">Nuevo contacto desde SintroWay</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        ${htmlRows}
      </table>
      <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
      <p style="font-weight: bold; margin-bottom: 6px;">Mensaje:</p>
      <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border: 1px solid #e2e8f0;">${escapeHtml(data.message)}</p>
    </div>
  `;

  await dispatchEmail(
    {
      ToAddresses: [recipient],
      Subject: safeSubject,
      TextBody: textBody,
      HtmlBody: htmlBody,
      Sender: sender,
      SenderName: 'SintroWay',
    },
    data.email
  );

  // Automatic confirmation email to the user (best-effort so internal delivery still succeeds)
  const confirmSubject = 'Recibimos tu mensaje — SintroWay';
  const confirmText = [
    `Hola ${data.firstName},`,
    '',
    'Gracias por escribirnos a SintroWay.',
    `Recibimos tu consulta (${data.service}) y te responderemos en un plazo máximo de 48 horas hábiles desde ${recipient}.`,
    '',
    'Resumen de tu mensaje:',
    data.message,
    '',
    '— Equipo SintroWay',
    'https://sintroway.com',
  ].join('\n');

  const confirmHtml = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
      <h2 style="color: #0c2336; margin-bottom: 12px;">Recibimos tu mensaje</h2>
      <p>Hola ${escapeHtml(data.firstName)},</p>
      <p>
        Gracias por escribirnos a <strong>SintroWay</strong>. Recibimos tu consulta
        (<strong>${escapeHtml(data.service)}</strong>) y te responderemos en un plazo máximo de
        <strong>48 horas hábiles</strong> desde
        <a href="mailto:${escapeHtml(recipient)}" style="color: #0d9488;">${escapeHtml(recipient)}</a>.
      </p>
      <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
      <p style="font-weight: bold; margin-bottom: 6px;">Resumen de tu mensaje:</p>
      <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border: 1px solid #e2e8f0;">${escapeHtml(data.message)}</p>
      <p style="color: #64748b; font-size: 12px; margin-top: 20px;">
        Equipo SintroWay · <a href="https://sintroway.com" style="color: #0d9488;">sintroway.com</a>
      </p>
    </div>
  `;

  try {
    await dispatchEmail(
      {
        ToAddresses: [data.email],
        Subject: confirmSubject,
        TextBody: confirmText,
        HtmlBody: confirmHtml,
        Sender: sender,
        SenderName: 'SintroWay',
      },
      recipient
    );
  } catch (confirmErr) {
    console.warn('Could not send user confirmation email:', confirmErr);
  }
}

export async function handler(event) {
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'https://sintroway.com,https://www.sintroway.com')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const origin = event?.headers?.origin || event?.headers?.Origin || '';
  const headers = buildHeaders(origin, allowedOrigins);

  if (event?.requestContext?.http?.method === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (!isAllowedOrigin(event?.headers, allowedOrigins)) {
    return {
      statusCode: 403,
      headers,
      body: JSON.stringify({ ok: false, error: 'Origen no autorizado.' }),
    };
  }

  const rawBody = event?.isBase64Encoded
    ? Buffer.from(event.body || '', 'base64').toString('utf-8')
    : event?.body || '';

  if (Buffer.byteLength(rawBody, 'utf-8') > MAX_BODY_BYTES) {
    return {
      statusCode: 413,
      headers,
      body: JSON.stringify({ ok: false, error: 'La solicitud excede el tamaño permitido.' }),
    };
  }

  let parsed;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'JSON inválido.' }),
    };
  }

  const ip = getClientIp(event);
  const allowedByRate = await checkRateLimit(ip);
  if (!allowedByRate) {
    return {
      statusCode: 429,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'Demasiadas solicitudes. Intenta nuevamente en unos minutos.',
      }),
    };
  }

  const validation = validateContactPayload(parsed);
  if (!validation.ok) {
    return {
      statusCode: validation.statusCode,
      headers,
      body: JSON.stringify({ ok: false, error: validation.error }),
    };
  }

  // Honeypot triggered: pretend success so bots don't retry
  if (validation.isBot) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, message: 'Mensaje recibido.' }),
    };
  }

  const humanOk = await verifyTurnstile(validation.data.turnstileToken, ip);
  if (!humanOk) {
    return {
      statusCode: 403,
      headers,
      body: JSON.stringify({ ok: false, error: 'Verificación anti-bot fallida.' }),
    };
  }

  try {
    await sendNotification(validation.data, ip);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, message: 'Mensaje enviado correctamente.' }),
    };
  } catch (err) {
    console.error('Error sending contact notification:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'No pudimos procesar tu mensaje en este momento. Intenta más tarde.',
      }),
    };
  }
}
