import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ExternalLink, Code2, ArrowLeft } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { Reveal } from '../components/Reveal';
import { CaseStudyMockup } from '../components/CaseStudyMockup';
import { GetInTouchSection } from '../components/GetInTouchSection';
import { CASE_STUDIES } from '../data/jhLabsData';

export const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const caseItem = CASE_STUDIES.find((item) => item.slug === slug || item.id === slug);

  if (!caseItem) {
    return (
      <div className="py-24">
        <div className="container-main max-w-2xl text-center">
          <h1 className="font-heading text-[34px] text-[#F8FAFC] mb-3">
            Caso de éxito no encontrado
          </h1>
          <p className="font-mono-body text-[13px] mb-8">
            El caso que buscas no está disponible o cambió de ruta. Puedes volver al índice para
            explorar todas las historias.
          </p>
          <Link to="/casos-de-estudio" className="btn-navy">
            <ArrowLeft size={14} />
            <span>Volver a Casos de Éxito</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 1. Hero */}
      <HeroSection
        title={caseItem.title}
        subtitle={caseItem.category}
        rightText={caseItem.context}
        primaryLabel={caseItem.ctaLabel}
        primaryTo="/contacto"
        secondaryLabel="Volver a Casos de Éxito"
        secondaryTo="/casos-de-estudio"
      />

      {/* 2. Contexto, Reto y Vista previa */}
      <section className="py-12 md:py-16">
        <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <Reveal className="surface-card border-t-2 border-t-[#14919B]">
              <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium uppercase tracking-wider">
                Contexto
              </span>
              <p className="font-mono-body text-[13px] leading-relaxed mt-2 mb-0">
                {caseItem.context}
              </p>
            </Reveal>

            <Reveal delay={70} className="surface-card border-t-2 border-t-[#14919B]">
              <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium uppercase tracking-wider">
                El reto
              </span>
              <p className="font-mono-body text-[13px] leading-relaxed mt-2 mb-0">
                {caseItem.challenge}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <CaseStudyMockup type={caseItem.mockupType} />

            <div className="grid grid-cols-3 gap-3">
              {caseItem.metrics.map((m) => (
                <div key={m.label} className="bg-white/5 border border-white/10 p-3 text-center">
                  <div className="font-heading text-[16px] font-semibold text-[#5EEAD4]">
                    {m.value}
                  </div>
                  <div className="font-mono-body text-[10.5px] text-[#94A3B8]">{m.label}</div>
                </div>
              ))}
            </div>

            {(caseItem.liveUrl || caseItem.githubUrl) && (
              <div className="flex flex-wrap gap-3 pt-1">
                {caseItem.liveUrl && (
                  <a
                    href={caseItem.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-navy"
                  >
                    <span>Ver proyecto en vivo</span>
                    <ExternalLink size={13} />
                  </a>
                )}
                {caseItem.githubUrl && (
                  <a
                    href={caseItem.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-underline inline-flex items-center gap-1.5"
                  >
                    <Code2 size={14} />
                    <span>Ver repositorio</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Cómo lo resolvimos */}
      <section className="py-12 md:py-16">
        <div className="container-main">
          <h2 className="font-heading text-[30px] md:text-[36px] leading-tight mb-3">
            Cómo lo resolvimos
          </h2>
          <p className="font-mono-body text-[13px] max-w-2xl mb-10">{caseItem.solution}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseItem.solutionBullets.map((bullet, idx) => (
              <Reveal key={bullet.title} delay={idx * 60} className="surface-card card-interactive">
                <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium">
                  0{idx + 1} · Solución
                </span>
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mt-1.5 mb-2">
                  {bullet.title}
                </h3>
                <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
                  {bullet.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Cómo lo construimos */}
      <section className="section-dark py-14 md:py-18 my-6">
        <div className="container-main">
          <h2 className="font-heading text-[30px] md:text-[36px] leading-tight mb-3 text-white!">
            Cómo lo construimos
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-10 text-slate-300!">
            El paso a paso desde entender el problema hasta dejar la solución funcionando.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseItem.processSteps.map((step, idx) => (
              <div
                key={step.title}
                className="bg-white/[0.03] border border-white/10 p-5 flex flex-col"
              >
                <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium mb-2">
                  Paso 0{idx + 1}
                </span>
                <h3 className="font-heading text-[17px] text-[#5EEAD4] mb-2">{step.title}</h3>
                <p className="font-mono-body text-[12px] text-slate-300! leading-relaxed m-0">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Qué lo hace distinto y Aprendizajes */}
      <section className="py-14 md:py-18">
        <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal className="border-l-2 border-[#14919B] pl-6 py-1">
            <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium uppercase tracking-wider">
              Qué lo hace distinto
            </span>
            <p className="font-heading text-[20px] md:text-[22px] text-[#F8FAFC] leading-snug mt-2 m-0">
              {caseItem.differentiator}
            </p>
          </Reveal>

          <Reveal delay={80} className="border-l-2 border-[#14919B] pl-6 py-1">
            <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium uppercase tracking-wider">
              Aprendizajes
            </span>
            <p className="font-heading text-[20px] md:text-[22px] text-[#F8FAFC] leading-snug mt-2 m-0">
              {caseItem.learnings}
            </p>
          </Reveal>
        </div>

        <div className="container-main mt-12 flex flex-wrap items-center justify-center gap-6">
          <Link to="/contacto" className="btn-navy">
            <span>{caseItem.ctaLabel}</span>
            <span aria-hidden="true">»</span>
          </Link>
          <Link to="/casos-de-estudio" className="btn-underline">
            Volver a Casos de Éxito
          </Link>
        </div>
      </section>

      <GetInTouchSection />
    </div>
  );
};
