import http from 'node:http';
import { handler } from './src/index.mjs';

process.env.ALLOWED_ORIGINS ??= 'http://localhost:5173,https://sintroway.com';
process.env.RECIPIENT_EMAIL ??= 'hola@sintroway.com';
process.env.SENDER_EMAIL ??= 'hola@sintroway.com';
process.env.LOCAL_DRY_RUN ??= 'true';

const PORT = Number(process.env.PORT || 3001);

const server = http.createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const body = Buffer.concat(chunks).toString('utf-8');

  const event = {
    headers: req.headers,
    body,
    isBase64Encoded: false,
    requestContext: {
      http: {
        method: req.method || 'GET',
        path: req.url || '/',
        sourceIp: req.socket.remoteAddress || '127.0.0.1',
      },
    },
  };

  const result = await handler(event);
  res.writeHead(result.statusCode || 200, result.headers || {});
  res.end(result.body || '');
});

server.listen(PORT, () => {
  console.log(`Lambda local escuchando en http://localhost:${PORT}/contact`);
  console.log(`ALLOWED_ORIGINS=${process.env.ALLOWED_ORIGINS}`);
  console.log(`LOCAL_DRY_RUN=${process.env.LOCAL_DRY_RUN}`);
});
