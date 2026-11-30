import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { Reveal } from '../components/Reveal';
import { ServiceIllustration } from '../components/Illustrations';
import { GetInTouchSection } from '../components/GetInTouchSection';
import { SERVICES } from '../data/jhLabsData';

export const ServicesPage: React.FC = () => {
  const coreServices = SERVICES.slice(0, 3);
  const complementaryServices = SERVICES.slice(3);

  return (
    <div>
      {/* 1. Hero */}
      <HeroSection
        title="Cómo ayudamos"
        subtitle="Del desorden a la decisión: ordenar, conectar y decidir."
        rightText="No vendemos complejidad innecesaria. Ordenamos el recorrido completo de tu información para que tus sistemas conversen y tu equipo decida con claridad."
        primaryLabel="Hablemos"
        primaryTo="/contacto"
        secondaryLabel="Ver Casos de Éxito"
        secondaryTo="/casos-de-estudio"
      />

      {/* 2. Services Grid */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Del desorden a decisiones claras
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Cada etapa resuelve un dolor concreto de tu operación, sin importar qué herramientas uses
            hoy:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
            {coreServices.map((service, idx) => (
              <Reveal
                key={service.id}
                delay={idx * 70}
                className="flex flex-col card-interactive"
              >
                <div id={service.id} className="mb-5 flex justify-center md:justify-start float-gentle">
                  <ServiceIllustration type={service.illustration} />
                </div>
                {service.stage && (
                  <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium mb-1">
                    {service.stage}
                  </span>
                )}
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{service.title}</h3>
                <p className="font-mono-body text-[12.5px] leading-relaxed mb-3">
                  {service.description}
                </p>
                <ul className="list-none p-0 m-0 space-y-1 font-mono-body text-[11.5px] text-[#CBD5E1] mb-3">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-[#5EEAD4]">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contacto?servicio=${encodeURIComponent(service.queryParam)}`}
                  className="learn-more-link mt-auto"
                >
                  <span>Consultar sobre esto</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-white/10">
            <h3 className="font-heading text-[24px] text-[#F8FAFC] mb-10">Complementos</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
              {complementaryServices.map((service, idx) => (
                <Reveal
                  key={service.id}
                  delay={idx * 70}
                  className="flex flex-col card-interactive"
                >
                  <div id={service.id} className="mb-5 flex justify-center md:justify-start float-gentle">
                    <ServiceIllustration type={service.illustration} />
                  </div>
                  <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{service.title}</h3>
                  <p className="font-mono-body text-[12.5px] leading-relaxed mb-3">
                    {service.description}
                  </p>
                  <ul className="list-none p-0 m-0 space-y-1 font-mono-body text-[11.5px] text-[#CBD5E1] mb-3">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[#5EEAD4]">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/contacto?servicio=${encodeURIComponent(service.queryParam)}`}
                    className="learn-more-link mt-auto"
                  >
                    <span>Consultar sobre esto</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link to="/contacto" className="btn-center-chevron">
              <span>Agendar conversación</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>

      <GetInTouchSection />
    </div>
  );
};
