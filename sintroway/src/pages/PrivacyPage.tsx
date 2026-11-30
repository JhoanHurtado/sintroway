import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { BRAND } from '../data/jhLabsData';

export const PrivacyPage: React.FC = () => {
  return (
    <div>
      <HeroSection
        title="Política de Privacidad"
        subtitle="Tratamiento responsable de datos personales (Ley 1581 de 2012 · Habeas Data)."
        rightText={`En ${BRAND.name} tratamos tus datos únicamente para responder tus consultas y preparar propuestas claras. Nunca vendemos ni compartimos tu información con terceros.`}
        primaryLabel="Ir a Contacto"
        primaryTo="/contacto"
        secondaryLabel="Volver al Inicio"
        secondaryTo="/"
      />

      <section className="py-12 md:py-16">
        <div className="container-main max-w-3xl space-y-8 font-mono-body text-[13px] leading-relaxed">
          <div className="surface-card">
            <h2 className="font-heading text-[20px] text-[#5EEAD4] mb-2">
              1. Responsable del tratamiento
            </h2>
            <p className="m-0">
              {BRAND.name} (operado por {BRAND.founder}), con correo de contacto{' '}
              <a href={`mailto:${BRAND.email}`} className="text-[#5EEAD4] underline">
                {BRAND.email}
              </a>
              , es responsable del tratamiento de los datos suministrados a través del formulario de
              contacto de {BRAND.domain}.
            </p>
          </div>

          <div className="surface-card">
            <h2 className="font-heading text-[20px] text-[#5EEAD4] mb-2">
              2. Finalidad de los datos
            </h2>
            <p className="m-0">
              Los datos recolectados (nombre, apellido, correo electrónico, teléfono opcional,
              servicio de interés y mensaje) se utilizan exclusivamente para atender tu solicitud de
              contacto, agendar conversaciones de diagnóstico y elaborar propuestas técnicas o
              comerciales.
            </p>
          </div>

          <div className="surface-card">
            <h2 className="font-heading text-[20px] text-[#5EEAD4] mb-2">
              3. Seguridad y retención
            </h2>
            <p className="m-0">
              Las comunicaciones viajan cifradas mediante HTTPS (SSL/TLS) y cuentan con validación,
              sanitización y límites de frecuencia para prevenir abusos. Conservamos tus datos solo
              durante el tiempo necesario para gestionar tu solicitud.
            </p>
          </div>

          <div className="surface-card">
            <h2 className="font-heading text-[20px] text-[#5EEAD4] mb-2">
              4. Derechos del titular (Habeas Data / GDPR)
            </h2>
            <p className="m-0">
              En cualquier momento puedes conocer, actualizar, rectificar o solicitar la supresión de
              tus datos escribiendo a{' '}
              <a href={`mailto:${BRAND.email}`} className="text-[#5EEAD4] underline">
                {BRAND.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-2">
            <Link to="/contacto" className="btn-navy">
              <span>Volver al formulario</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
