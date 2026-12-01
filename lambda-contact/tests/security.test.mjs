import test from 'node:test';
import assert from 'node:assert/strict';
import {
  stripHeaderInjection,
  escapeHtml,
  containsSqlInjection,
  isAllowedOrigin,
  validateContactPayload,
} from '../src/security.mjs';

test('stripHeaderInjection removes CR/LF and control characters', () => {
  const dirty = 'Ana\r\nBcc: attacker@evil.com\nSubject: Hack';
  assert.equal(stripHeaderInjection(dirty), 'Ana Bcc: attacker@evil.com Subject: Hack');
});

test('escapeHtml neutralizes XSS payloads', () => {
  const xss = '<script>alert("xss")</script>';
  assert.equal(escapeHtml(xss), '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;');
});

test('containsSqlInjection detects SQLi attempts', () => {
  assert.equal(containsSqlInjection("test' OR '1'='1"), true);
  assert.equal(containsSqlInjection('hola; DROP TABLE users; --'), true);
  assert.equal(containsSqlInjection('UNION SELECT password FROM users'), true);
  assert.equal(containsSqlInjection('Necesito ordenar mis reportes de ventas'), false);
});

test('isAllowedOrigin enforces sintroway.com allowlist', () => {
  const allowed = ['https://sintroway.com', 'https://www.sintroway.com'];
  assert.equal(isAllowedOrigin({ origin: 'https://sintroway.com' }, allowed), true);
  assert.equal(isAllowedOrigin({ origin: 'https://www.sintroway.com' }, allowed), true);
  assert.equal(isAllowedOrigin({ origin: 'https://evil.com' }, allowed), false);
  assert.equal(isAllowedOrigin({}, allowed), false);
});

test('validateContactPayload catches honeypot bots silently', () => {
  const res = validateContactPayload({
    firstName: 'Bot',
    lastName: 'Spam',
    email: 'bot@spam.com',
    subject: 'Offer',
    message: 'Buy crypto now please',
    privacyAccepted: true,
    website: 'https://spam-link.example',
  });
  assert.equal(res.ok, true);
  assert.equal(res.isBot, true);
});

test('validateContactPayload requires privacyAccepted and rejects SQLi', () => {
  const noConsent = validateContactPayload({
    firstName: 'Carlos',
    lastName: 'Pérez',
    email: 'carlos@empresa.com',
    subject: 'Consulta',
    message: 'Queremos automatizar reportes.',
    privacyAccepted: false,
  });
  assert.equal(noConsent.ok, false);

  const sqli = validateContactPayload({
    firstName: 'Carlos',
    lastName: 'Pérez',
    email: 'carlos@empresa.com',
    subject: 'Consulta',
    message: "Hola'; DROP TABLE usuarios; --",
    privacyAccepted: true,
  });
  assert.equal(sqli.ok, false);
});

test('validateContactPayload accepts valid human submission', () => {
  const valid = validateContactPayload({
    firstName: 'Laura',
    lastName: 'Gómez',
    email: 'laura@empresa.com',
    phone: '+57 300 123 4567',
    service: 'Ordenar',
    budget: 'US$1.000 a 3.000',
    subject: 'Ordenar datos de ventas',
    message: 'Queremos conectar nuestro inventario con reportes semanales automáticos.',
    privacyAccepted: true,
    website: '',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.isBot, false);
  assert.equal(valid.data.email, 'laura@empresa.com');
});

test('validateContactPayload accepts minimal submission without phone, budget, or subject', () => {
  const minimal = validateContactPayload({
    firstName: 'Laura',
    lastName: 'Gómez',
    email: 'laura@empresa.com',
    service: 'Conectar',
    message: 'Queremos integrar nuestras fuentes de datos en un solo flujo.',
    privacyAccepted: true,
    website: '',
  });
  assert.equal(minimal.ok, true);
  assert.equal(minimal.data.subject, 'Consulta: Conectar');
});
