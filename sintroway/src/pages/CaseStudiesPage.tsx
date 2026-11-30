import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { Reveal } from '../components/Reveal';
import { CaseStudyMockup } from '../components/CaseStudyMockup';
import { GetInTouchSection } from '../components/GetInTouchSection';
import { CASE_STUDIES } from '../data/jhLabsData';

export const CaseStudiesPage: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleCases = showAll ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.featured);

  return (
    <div>
      {/* 1. Hero */}
      <HeroSection
        title="Casos de Éxito"
        subtitle="Del desorden a la claridad."
        rightText="Historias reales en las que transformamos información dispersa, tareas repetitivas y retos complejos en soluciones que funcionan todos los días."
        primaryLabel="Hablemos"
        primaryTo="/contacto"
        secondaryLabel="Cómo ayudamos"
        secondaryTo="/servicios"
      />

      {/* 2. Historias destacadas */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Historias destacadas
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Cada proyecto nació de un problema concreto y terminó dando claridad a usuarios reales.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {visibleCases.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80} className="flex flex-col card-interactive">
                <article className="flex flex-col flex-1">
                  <div className="mb-5">
                    <CaseStudyMockup type={item.mockupType} />
                  </div>
                  <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-[18px] leading-snug text-[#5EEAD4] mb-3">
                    {item.title}
                  </h3>

                  <div className="mb-3">
                    <h4 className="font-heading text-[13px] font-medium text-[#F8FAFC] mb-1">
                      El reto
                    </h4>
                    <p className="font-mono-body text-[11.5px] leading-relaxed m-0">
                      {item.challenge}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-heading text-[13px] font-medium text-[#F8FAFC] mb-1">
                      Cómo lo resolvimos
                    </h4>
                    <p className="font-mono-body text-[11.5px] leading-relaxed m-0">
                      {item.solution}
                    </p>
                  </div>

                  {item.slug === 'observatorio-secop-ii' && (
                    <p className="font-mono-body text-[11px] text-[#5EEAD4] mb-3 m-0">
                      50.000+ contratos ordenados · 100% fuente verificable
                    </p>
                  )}

                  <Link to={`/casos-de-estudio/${item.slug}`} className="learn-more-link mt-auto">
                    <span>Leer historia completa</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-center-chevron"
            >
              <span>{showAll ? 'Ver menos' : 'Ver más historias'}</span>
              <span aria-hidden="true">»</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Proyectos para empresas */}
      <section className="py-10 md:py-14">
        <div className="container-main">
          <Reveal className="surface-card border-l-2 border-l-[#14919B] max-w-3xl">
            <h2 className="font-heading text-[22px] md:text-[26px] text-[#5EEAD4] mb-2">
              Proyectos para empresas
            </h2>
            <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
              Además de nuestros productos propios, hemos trabajado en proyectos para empresas
              privadas. Por confidencialidad, no compartimos datos, nombres ni cifras de esos
              proyectos.
            </p>
          </Reveal>
        </div>
      </section>

      <GetInTouchSection />
    </div>
  );
};
