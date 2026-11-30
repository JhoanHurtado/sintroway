import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { GetInTouchSection } from '../components/GetInTouchSection';
import { BRAND } from '../data/jhLabsData';

const CONTACT_DRAFT_KEY = 'sintroway_contact_draft';

interface ContactDraft {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  subject?: string;
  message?: string;
  privacyAccepted?: boolean;
}

function loadContactDraft(): ContactDraft {
  try {
    const raw = sessionStorage.getItem(CONTACT_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as ContactDraft) : {};
  } catch {
    return {};
  }
}

const SERVICE_OPTIONS = [
  { value: 'Ordenar', label: 'Ordenar: limpieza y centralización' },
  { value: 'Conectar', label: 'Conectar: integración y flujos' },
  { value: 'Decidir', label: 'Decidir: tableros, IA y predicción' },
  { value: 'Automatización Operativa', label: 'Automatización Operativa' },
  { value: 'Integraciones a Medida', label: 'Integraciones a Medida' },
  { value: 'Productos Digitales a Medida', label: 'Productos Digitales a Medida' },
  { value: 'Aún no lo sé', label: 'Aún no lo sé' },
];

const BUDGET_OPTIONS = [
  'Aún no lo sé',
  'Hasta US$1.000',
  'US$1.000 a 3.000',
  'Más de US$3.000',
];

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [draft] = useState<ContactDraft>(() => loadContactDraft());
  const [firstName, setFirstName] = useState(() => draft.firstName ?? '');
  const [lastName, setLastName] = useState(() => draft.lastName ?? '');
  const [email, setEmail] = useState(() => draft.email ?? '');
  const [phone, setPhone] = useState(() => draft.phone ?? '');
  const [service, setService] = useState(
    () => searchParams.get('servicio') ?? draft.service ?? ''
  );
  const [budget, setBudget] = useState(() => draft.budget ?? 'Aún no lo sé');
  const [subject, setSubject] = useState(() => draft.subject ?? '');
  const [message, setMessage] = useState(() => draft.message ?? '');
  const [website, setWebsite] = useState(''); // Honeypot trap
  const [privacyAccepted, setPrivacyAccepted] = useState(() => draft.privacyAccepted ?? false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    try {
      sessionStorage.setItem(
        CONTACT_DRAFT_KEY,
        JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          service,
          budget,
          subject,
          message,
          privacyAccepted,
        })
      );
    } catch {
      // Ignore storage quota or SSR errors
    }
  }, [firstName, lastName, email, phone, service, budget, subject, message, privacyAccepted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitted(false);

    if (!privacyAccepted) {
      setErrorMsg('Debes aceptar la política de privacidad antes de enviar.');
      return;
    }

    const apiUrl = import.meta.env.VITE_CONTACT_API_URL as string | undefined;

    if (!apiUrl) {
      setSubmitted(true);
      const mailSubject = encodeURIComponent(
        subject || `[${BRAND.name}] Consulta: ${service || 'Dar rumbo a mis datos'}`
      );
      const mailBody = encodeURIComponent(
        `Nombre: ${firstName} ${lastName}\nCorreo: ${email}\nTeléfono: ${
          phone || 'No especificado'
        }\n¿En qué podemos ayudarte?: ${service || 'Aún no lo sé'}\nPresupuesto estimado: ${
          budget || 'Aún no lo sé'
        }\n\nMensaje:\n${message}`
      );
      window.location.href = `mailto:${BRAND.email}?subject=${mailSubject}&body=${mailBody}`;
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          service,
          budget,
          subject,
          message,
          website,
          privacyAccepted,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            (res.status === 429
              ? 'Demasiados envíos recientes. Por favor intenta en unos minutos.'
              : 'No se pudo enviar tu mensaje. Intenta nuevamente.')
        );
        return;
      }

      setSubmitted(true);
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setPrivacyAccepted(false);
      try {
        sessionStorage.removeItem(CONTACT_DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
    } catch {
      setErrorMsg('Error de conexión al enviar tu mensaje. Intenta más tarde.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. Hero */}
      <HeroSection
        title="Hablemos"
        subtitle="De datos dispersos a decisiones claras."
        rightText="Cuéntanos dónde se está desordenando tu información hoy. En SintroWay te escuchamos y diseñamos un camino práctico para que tus datos tengan orden y rumbo."
        primaryLabel="Escribir ahora"
        primaryTo="#contact-form"
        secondaryLabel="Cómo ayudamos"
        secondaryTo="/servicios"
      />

      {/* 2. Form Section */}
      <section id="contact-form" className="py-12 md:py-16">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Cuéntanos tu caso
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-10">
            Sin compromiso ni tecnicismos. Cuéntanos qué quieres ordenar o automatizar y te
            responderemos con una propuesta clara:
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
                >
                  Nombre
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="form-input"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
                >
                  Apellido
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="form-input"
                  placeholder="Tu apellido"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="tu@empresa.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
                >
                  Teléfono (opcional)
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  placeholder="+57 300 000 0000"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="service"
                  className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
                >
                  ¿En qué podemos ayudarte?
                </label>
                <select
                  id="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="form-input bg-transparent"
                >
                  <option value="">Seleccionar una opción</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="budget"
                  className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
                >
                  Presupuesto estimado
                </label>
                <select
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="form-input bg-transparent"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
              >
                Asunto
              </label>
              <input
                id="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="form-input"
                placeholder="Ej. Unificar reportes mensuales y automatizar datos"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-heading text-[13.5px] text-[#F8FAFC] mb-2"
              >
                Cuéntanos qué necesitas resolver
              </label>
              <textarea
                id="message"
                required
                minLength={10}
                maxLength={3000}
                rows={8}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="form-input resize-y"
                placeholder="Cuéntanos qué herramientas usas hoy, qué reportes haces a mano o qué decisiones te cuesta tomar..."
              />
            </div>

            {/* Honeypot invisible para bots */}
            <div
              className="absolute -left-[9999px] opacity-0 pointer-events-none"
              aria-hidden="true"
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {/* Consentimiento explícito Ley 1581 de 2012 / GDPR */}
            <div className="flex items-start gap-3">
              <input
                id="privacyAccepted"
                type="checkbox"
                required
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#14919B] cursor-pointer"
              />
              <label
                htmlFor="privacyAccepted"
                className="font-mono-body text-[12px] text-[#CBD5E1] cursor-pointer"
              >
                Acepto la{' '}
                <Link to="/privacidad" className="text-[#5EEAD4] underline">
                  Política de Privacidad y Tratamiento de Datos
                </Link>{' '}
                (Ley 1581 de 2012) para que {BRAND.name} responda mi consulta.
              </label>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={submitting} className="btn-navy disabled:opacity-60">
                <span>{submitting ? 'Enviando...' : 'Enviar mensaje'}</span>
                <span aria-hidden="true" className="text-[11px] leading-none">
                  »
                </span>
              </button>

              {errorMsg && (
                <span className="font-mono-body text-[12px] text-rose-400">{errorMsg}</span>
              )}

              {submitted && (
                <span className="font-mono-body text-[12px] text-[#5EEAD4]">
                  ¡Gracias! Recibimos tu mensaje y te responderemos en un plazo máximo de 48 horas
                  hábiles.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>

      <GetInTouchSection />
    </div>
  );
};
