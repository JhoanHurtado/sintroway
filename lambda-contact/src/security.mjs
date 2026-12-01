const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

// Detect common SQL injection signatures in text fields
const SQLI_PATTERNS = [
  /(\bunion\b\s+\bselect\b)/i,
  /(\bselect\b[\s\S]{1,40}\bfrom\b)/i,
  /(\bdrop\b\s+\b(table|database|schema)\b)/i,
  /(\binsert\b\s+\binto\b)/i,
  /(\bdelete\b\s+\bfrom\b)/i,
  /(\bupdate\b\s+\w+\s+\bset\b)/i,
  /(;\s*--|--\s*$|\/\*[\s\S]*?\*\/)/m,
  /('\s*or\s*'?\d+'?\s*=\s*'?\d+)/i,
  /(\bxp_cmdshell\b|\bsleep\s*\(|\bbenchmark\s*\()/i,
];

const ALLOWED_SERVICES = new Set([
  '',
  'Ordenar',
  'Conectar',
  'Decidir',
  'Automatización Operativa',
  'Integraciones a Medida',
  'Productos Digitales a Medida',
  'Aún no lo sé',
]);

const ALLOWED_BUDGETS = new Set([
  '',
  'Aún no lo sé',
  'Hasta US$1.000',
  'US$1.000 a 3.000',
  'Más de US$3.000',
]);

/**
 * Strip CR/LF/NUL and ASCII control chars to prevent Email Header Injection.
 */
export function stripHeaderInjection(value) {
  return Array.from(String(value ?? ''), (ch) => {
    const code = ch.charCodeAt(0);
    return code < 32 || code === 127 ? ' ' : ch;
  })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Escape HTML entities to prevent XSS if rendered in an admin/email viewer.
 */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Check if any string contains common SQL injection patterns.
 */
export function containsSqlInjection(value) {
  const text = String(value ?? '');
  return SQLI_PATTERNS.some((pattern) => pattern.test(text));
}

/**
 * Validate Origin / Referer against the strict domain allowlist.
 */
export function isAllowedOrigin(headers, allowedOrigins) {
  if (!headers || typeof headers !== 'object') return false;
  const origin = (headers.origin || headers.Origin || '').trim().toLowerCase();
  const referer = (headers.referer || headers.Referer || '').trim().toLowerCase();

  const normalizedAllowed = allowedOrigins
    .map((o) => o.trim().toLowerCase().replace(/\/$/, ''))
    .filter(Boolean);

  if (origin) {
    return normalizedAllowed.includes(origin.replace(/\/$/, ''));
  }

  if (referer) {
    return normalizedAllowed.some((allowed) => referer.startsWith(`${allowed}/`) || referer === allowed);
  }

  return false;
}

/**
 * Validate and sanitize incoming contact payload.
 * Returns { ok: true, isBot: boolean, data } or { ok: false, statusCode, error }.
 */
export function validateContactPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, statusCode: 400, error: 'Formato de solicitud inválido.' };
  }

  // Honeypot trap: bots fill hidden fields; silently discard with 200 OK
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return { ok: true, isBot: true, data: null };
  }

  const firstName = stripHeaderInjection(raw.firstName);
  const lastName = stripHeaderInjection(raw.lastName);
  const email = stripHeaderInjection(raw.email).toLowerCase();
  const phone = stripHeaderInjection(raw.phone);
  const service = stripHeaderInjection(raw.service);
  const budget = stripHeaderInjection(raw.budget);
  const subject = stripHeaderInjection(raw.subject);
  const message = String(raw.message ?? '').replace(/\0/g, '').trim();
  const consent = raw.privacyAccepted === true;
  const turnstileToken = typeof raw.turnstileToken === 'string' ? raw.turnstileToken.trim() : '';

  if (!consent) {
    return {
      ok: false,
      statusCode: 400,
      error: 'Debes aceptar la política de privacidad y tratamiento de datos.',
    };
  }

  if (firstName.length < 2 || firstName.length > 80) {
    return { ok: false, statusCode: 400, error: 'Nombre inválido (2 a 80 caracteres).' };
  }
  if (lastName.length < 2 || lastName.length > 80) {
    return { ok: false, statusCode: 400, error: 'Apellido inválido (2 a 80 caracteres).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return { ok: false, statusCode: 400, error: 'Correo electrónico inválido.' };
  }
  if (phone.length > 30) {
    return { ok: false, statusCode: 400, error: 'Teléfono demasiado largo.' };
  }
  if (!ALLOWED_SERVICES.has(service)) {
    return { ok: false, statusCode: 400, error: 'Servicio seleccionado no válido.' };
  }
  if (!ALLOWED_BUDGETS.has(budget)) {
    return { ok: false, statusCode: 400, error: 'Presupuesto seleccionado no válido.' };
  }
  if (subject.length > 160) {
    return { ok: false, statusCode: 400, error: 'Asunto demasiado largo (máximo 160 caracteres).' };
  }
  if (message.length < 10 || message.length > 3000) {
    return { ok: false, statusCode: 400, error: 'Mensaje inválido (10 a 3000 caracteres).' };
  }

  const fieldsToInspect = [firstName, lastName, email, phone, subject, message];
  if (fieldsToInspect.some((val) => containsSqlInjection(val))) {
    return {
      ok: false,
      statusCode: 400,
      error: 'El contenido incluye patrones no permitidos.',
    };
  }

  const resolvedSubject =
    subject || (service ? `Consulta: ${service}` : `Consulta de ${firstName} ${lastName}`);

  return {
    ok: true,
    isBot: false,
    data: {
      firstName,
      lastName,
      email,
      phone,
      service: service || 'Por definir',
      budget,
      subject: resolvedSubject,
      message,
      turnstileToken,
    },
  };
}
