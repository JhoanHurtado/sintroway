import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { Reveal } from '../components/Reveal';
import { GetInTouchSection } from '../components/GetInTouchSection';
import {
  IllustrationAiRag,
  IllustrationTrust,
  IllustrationScalable,
  IllustrationGlobalReach,
  IllustrationSystemsCloud,
  IllustrationAutomation,
  IllustrationFullStack,
} from '../components/Illustrations';
import { BRAND, STORY_TIMELINE, CORE_VALUES } from '../data/jhLabsData';

const CAPABILITY_CARDS = [
  {
    name: BRAND.founder,
    role: 'Fundador · Dirección y Diseño de Soluciones',
    focus: 'Escucha · Orden · Ejecución',
    initials: 'JH',
  },
  {
    name: 'Ordenar y Conectar',
    role: 'Limpieza, integración y flujos automáticos',
    focus: 'Datos limpios que se mueven solos entre tus sistemas',
    initials: 'OC',
  },
  {
    name: 'Decidir',
    role: 'Tableros, respuestas e IA aplicada',
    focus: 'Tableros, respuestas e IA aplicada para decidir mejor cada día',
    initials: 'DE',
  },
];

const HOW_WE_WORK = [
  {
    title: '1. Escuchamos primero',
    description:
      'Entendemos de dónde viene tu información, dónde se desordena y qué decisiones necesitas tomar.',
    icon: 'systems' as const,
  },
  {
    title: '2. Construimos sin interrumpir',
    description:
      'Ordenamos y conectamos tus herramientas actuales con entregas semanales claras, sin detener tu día a día.',
    icon: 'automation' as const,
  },
  {
    title: '3. Entregamos claridad durable',
    description:
      'Dejamos todo documentado y fácil de operar para que tu equipo gane autonomía desde el inicio.',
    icon: 'fullstack' as const,
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* 1. Hero */}
      <HeroSection
        title="Quiénes somos"
        subtitle="Los datos, como cualquier sistema, tienden al desorden. En SintroWay los llevamos al orden: sistemas unidos, con dirección clara, que crecen contigo."
        rightText="Trabajamos de forma directa y cercana para que tu información se vuelva una base sólida para decidir."
        primaryLabel="Hablemos"
        primaryTo="/contacto"
        secondaryLabel="Ver Casos de Éxito"
        secondaryTo="/casos-de-estudio"
      />

      {/* 2. El origen del rumbo */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            El origen del rumbo
          </h2>
          <p className="font-mono-body text-[13px] max-w-2xl mb-14">
            En física, la entropía es la tendencia de los sistemas al desorden. La sintropía es lo
            contrario: la fuerza que los organiza hacia un propósito. De esa idea nació este estudio,
            liderado por {BRAND.founder}: dar orden y dirección a lo que hoy
            está disperso.
          </p>

          <h3 className="font-heading text-[22px] text-[#5EEAD4] mb-10">Nuestro recorrido</h3>

          <div className="relative max-w-3xl mx-auto">
            <div
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1.5px] bg-[#14919B]/60 -translate-x-1/2"
              aria-hidden="true"
            />

            <div className="space-y-12 md:space-y-14">
              {STORY_TIMELINE.map((item) => {
                const isRight = item.side === 'right';
                return (
                  <div
                    key={item.year}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                  >
                    <div className={isRight ? 'hidden md:block' : 'md:text-right md:pr-6'}>
                      {!isRight && (
                        <>
                          <div className="flex items-center md:justify-end gap-3 mb-2">
                            <span className="font-heading text-[18px] text-[#5EEAD4]">
                              {item.title}
                            </span>
                            <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium">
                              — {item.year}
                            </span>
                          </div>
                          <p className="font-mono-body text-[12px] leading-relaxed m-0">
                            {item.description}
                          </p>
                        </>
                      )}
                    </div>

                    <div className={!isRight ? 'hidden md:block' : 'md:pl-6'}>
                      {isRight && (
                        <>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium">
                              {item.year} —
                            </span>
                            <span className="font-heading text-[18px] text-[#5EEAD4]">
                              {item.title}
                            </span>
                          </div>
                          <p className="font-mono-body text-[12px] leading-relaxed m-0">
                            {item.description}
                          </p>
                        </>
                      )}
                    </div>

                    <div className="md:hidden border-l-2 border-[#14919B] pl-4">
                      <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium">
                        {item.year}
                      </span>
                      <h4 className="font-heading text-[18px] text-[#5EEAD4] my-1">{item.title}</h4>
                      <p className="font-mono-body text-[12px] leading-relaxed m-0">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Lo que nos guía */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Lo que nos guía
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Principios simples para construir soluciones que perduran y dan tranquilidad.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 70} className="card-interactive">
                <div className="mb-4 float-gentle">
                  {val.illustration === 'innovation' && <IllustrationAiRag className="w-36 h-28" />}
                  {val.illustration === 'reliability' && <IllustrationTrust className="w-36 h-28" />}
                  {val.illustration === 'collaboration' && (
                    <IllustrationGlobalReach className="w-36 h-28" />
                  )}
                  {val.illustration === 'integrity' && (
                    <IllustrationScalable className="w-36 h-28" />
                  )}
                </div>
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{val.title}</h3>
                <p className="font-mono-body text-[12px] leading-relaxed m-0">{val.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quién está detrás */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Quién está detrás
          </h2>
          <p className="font-mono-body text-[13px] max-w-2xl mb-12">
            Trato directo con quien diseña la solución de principio a fin, uniendo criterio de
            negocio, orden operativo e inteligencia aplicada.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CAPABILITY_CARDS.map((card) => (
              <div key={card.name} className="flex flex-col">
                <div className="w-full aspect-square bg-[#132C43] text-white flex flex-col items-center justify-center p-6 mb-4 border border-white/15 relative overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, #14919B 0%, transparent 60%)',
                    }}
                  />
                  <span className="font-heading text-[48px] font-semibold tracking-tight text-white relative z-10">
                    {card.initials}
                  </span>
                  <span className="font-mono-body text-[11px] text-[#E6C99B] mt-2 text-center relative z-10">
                    {card.focus}
                  </span>
                </div>
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-0.5">{card.name}</h3>
                <p className="font-mono-body text-[11.5px] text-[#94A3B8] m-0">{card.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Cómo trabajamos */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Cómo trabajamos
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Un acompañamiento claro, desde el diagnóstico hasta ver tu operación funcionando.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {HOW_WE_WORK.map((item) => (
              <div key={item.title}>
                <div className="mb-5">
                  {item.icon === 'systems' && <IllustrationSystemsCloud />}
                  {item.icon === 'automation' && <IllustrationAutomation />}
                  {item.icon === 'fullstack' && <IllustrationFullStack />}
                </div>
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{item.title}</h3>
                <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/contacto" className="btn-center-chevron">
              <span>Conversemos</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Large Centered Quote */}
      <section className="py-16 md:py-24">
        <div className="container-main max-w-3xl text-center">
          <blockquote className="font-heading text-[26px] sm:text-[34px] md:text-[38px] leading-[1.25] text-[#F8FAFC] m-0 mb-6">
            “Cuando los datos tienen orden y rumbo, dejan de ser una carga y se convierten en
            tranquilidad para decidir.”
          </blockquote>
          <p className="font-mono-body text-[12px] text-[#E6C99B] m-0">
            {BRAND.founder}, Fundador, {BRAND.name}
          </p>
        </div>
      </section>

      <GetInTouchSection />
    </div>
  );
};
