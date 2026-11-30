import { handler } from './src/index.mjs';

process.env.ALLOWED_ORIGINS ??= 'http://localhost:5173,https://sintroway.com';
process.env.RECIPIENT_EMAIL = 'jhoanezequielh@gmail.com';
process.env.SENDER_EMAIL ??= 'hola@sintroway.com';
process.env.LOCAL_DRY_RUN ??= 'true';

const event = {
  headers: {
    origin: 'http://localhost:5173',
    'content-type': 'application/json',
  },
  isBase64Encoded: false,
  requestContext: {
    http: {
      method: 'POST',
      path: '/contact',
      sourceIp: '127.0.0.1',
    },
  },
  body: JSON.stringify({
    firstName: 'Jhoan',
    lastName: 'Hurtado',
    email: 'jhoanezequielh@gmail.com',
    phone: '+57 300 000 0000',
    service: 'Automatización Operativa',
    budget: 'US$1.000 a 3.000',
    subject: 'Correo de prueba local SintroWay',
    message: 'Hola, este es un mensaje de prueba ejecutado localmente desde lambda-contact.',
    privacyAccepted: true,
  }),
};

const result = await handler(event);
console.log('Respuesta Lambda:', result);
