import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { Reveal } from '../components/Reveal';
import {
  ServiceIllustration,
  IllustrationGlobalReach,
  IllustrationScalable,
  IllustrationTrust,
} from '../components/Illustrations';
import { GetInTouchSection } from '../components/GetInTouchSection';
import {
  BRAND,
  FLOW_PILLARS,
  PROBLEMS,
  SERVICES,
  EXPERIENCE_METHODS,
  WHY_CHOOSE,
  SUCCESS_STORIES,
  FAQS,
} from '../data/jhLabsData';

export const HomePage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const coreServices = SERVICES.slice(0, 3);
  const complementaryServices = SERVICES.slice(3);

  return (
    <div>
      {/* 1. Hero: "Tus datos, con rumbo." */}
      <HeroSection
        title={
          <>
            Tus datos,
            <br />
            con rumbo.
          </>
        }
        subtitle="Del desorden de datos a decisiones claras. Sistemas unidos que conversan en armonía."
        rightText="Los datos tienden al desorden. En SintroWay los ordenamos, los conectamos y los convertimos en respuestas claras, procesos automáticos y decisiones en las que puedes confiar."
        primaryLabel="Hablemos"
        primaryTo="/contacto"
        secondaryLabel="Cómo ayudamos"
        secondaryTo="/servicios"
      />

      {/* 2. Pillars Strip */}
      <section className="py-6 pb-16">
        <div className="container-main text-center">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {FLOW_PILLARS.map((pillar) => (
              <div
                key={pillar}
                className="flex items-center gap-2 text-[#F8FAFC]"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <span className="w-2 h-2 rounded-full bg-[#14919B]" aria-hidden="true" />
                <span className="text-[13.5px] font-medium tracking-tight">{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. El reto: cuando tus datos se desordenan solos */}
      <section className="py-12 md:py-16">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            El reto: cuando tus datos se desordenan solos
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-12">
            La mayoría de organizaciones ya tiene información valiosa, pero atrapada en fricciones
            diarias que frenan cada decisión:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROBLEMS.map((problem, idx) => (
              <Reveal
                key={problem.title}
                delay={idx * 70}
                className="surface-card border-t-2 border-t-[#14919B] card-interactive"
              >
                <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium">
                  0{idx + 1} · El reto
                </span>
                <h3 className="font-heading text-[19px] text-[#F8FAFC] mt-1.5 mb-2">
                  {problem.title}
                </h3>
                <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
                  {problem.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 ¿Por qué SintroWay? (Entropía vs. Sintropía) */}
      <section className="py-8 md:py-12">
        <div className="container-main">
          <Reveal className="surface-card border-l-2 border-l-[#5EEAD4]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium uppercase tracking-wider">
                  ¿Por qué {BRAND.name}?
                </span>
                <p className="font-heading text-[20px] md:text-[24px] leading-snug text-[#F8FAFC] mt-2 mb-0">
                  En física, la entropía es la tendencia de los sistemas al desorden. La sintropía es lo
                  contrario: la fuerza que los organiza hacia un propósito. Eso hacemos con tu
                  información: llevarla del desorden al orden, y del orden a la acción.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-2.5 lg:border-l lg:border-white/10 lg:pl-8">
                <div className="flex items-center justify-between font-mono-body text-[12px] text-[#CBD5E1]">
                  <span>01 · Ordenar</span>
                  <span className="text-[#5EEAD4]">Fuente única</span>
                </div>
                <div className="flex items-center justify-between font-mono-body text-[12px] text-[#CBD5E1]">
                  <span>02 · Conectar</span>
                  <span className="text-[#5EEAD4]">Flujo automático</span>
                </div>
                <div className="flex items-center justify-between font-mono-body text-[12px] text-[#CBD5E1]">
                  <span>03 · Decidir</span>
                  <span className="text-[#E6C99B]">Claridad diaria</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Servicios: Del desorden a la decisión */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Del desorden a la decisión
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Acompañamos todo el recorrido de tu información, desde donde nace hasta que se vuelve
            claridad para tu equipo:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
            {coreServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 70} className="flex flex-col card-interactive">
                <div className="mb-5 flex justify-center md:justify-start float-gentle">
                  <ServiceIllustration type={service.illustration} />
                </div>
                {service.stage && (
                  <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium mb-1">
                    {service.stage}
                  </span>
                )}
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{service.title}</h3>
                <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
                  {service.description}
                </p>
                <Link to={`/servicios#${service.id}`} className="learn-more-link mt-3">
                  <span>Ver cómo te ayudamos</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-white/10">
            <p className="font-mono-body text-[12px] text-[#E6C99B] uppercase tracking-wider mb-8">
              Y además:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
              {complementaryServices.map((service, idx) => (
                <Reveal
                  key={service.id}
                  delay={idx * 70}
                  className="flex flex-col card-interactive"
                >
                  <div className="mb-5 flex justify-center md:justify-start float-gentle">
                    <ServiceIllustration type={service.illustration} />
                  </div>
                  <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{service.title}</h3>
                  <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
                    {service.description}
                  </p>
                  <Link to={`/servicios#${service.id}`} className="learn-more-link mt-3">
                    <span>Ver cómo te ayudamos</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link to="/contacto" className="btn-center-chevron">
              <span>Cuéntanos tu caso</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Experiencia y método */}
      <section className="section-dark py-16 md:py-20 my-6">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3 text-white!">
            Experiencia y método
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14 text-slate-300!">
            Sistemas construidos para funcionar en el mundo real, no solo en una presentación. Lo
            que respalda nuestro trabajo es lo que puedes verificar: trayectoria, productos propios
            y una forma de trabajar clara.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center mb-12">
            {EXPERIENCE_METHODS.map((item) => (
              <div key={item.value} className="bg-white/[0.03] border border-white/10 p-5">
                <div className="font-heading text-[28px] md:text-[32px] font-semibold text-[#5EEAD4] leading-tight mb-2.5">
                  {item.value}
                </div>
                <div className="font-mono-body text-[11.5px] text-slate-300! leading-relaxed">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <p className="font-mono-body text-[11.5px] text-slate-400! text-center max-w-2xl mx-auto m-0">
            Por confidencialidad, no publicamos nombres, cifras ni información de proyectos
            corporativos.
          </p>
        </div>
      </section>

      {/* 6. Por qué elegir SintroWay */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            ¿Por qué elegir {BRAND.name}?
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Hablamos el idioma de tu operación para diseñar soluciones que tu equipo aprovecha desde
            el primer día.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {WHY_CHOOSE.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80} className="card-interactive">
                <div className="mb-5 flex justify-center md:justify-start float-gentle">
                  {item.illustration === 'global-reach' && <IllustrationGlobalReach />}
                  {item.illustration === 'scalable' && <IllustrationScalable />}
                  {item.illustration === 'trust' && <IllustrationTrust />}
                </div>
                <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-2">{item.title}</h3>
                <p className="font-mono-body text-[12.5px] leading-relaxed m-0">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/nosotros" className="btn-center-chevron">
              <span>Conoce quién está detrás</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Quién está detrás */}
      <section className="py-12 md:py-16">
        <div className="container-main">
          <Reveal className="border-l-2 border-[#14919B] pl-6 md:pl-8 py-2 max-w-3xl">
            <span className="font-mono-body text-[11px] text-[#E6C99B] font-medium uppercase tracking-wider">
              Quién está detrás · {BRAND.founder}
            </span>
            <h2 className="font-heading text-[26px] md:text-[32px] leading-snug mt-2 mb-3">
              “{BRAND.originQuote}”
            </h2>
            <p className="font-mono-body text-[13px] leading-relaxed mb-4">
              Soy {BRAND.founder}, ingeniero con más de 5 años conectando sistemas y ordenando datos,
              tanto en entornos empresariales como en proyectos propios. Creé {BRAND.name} para
              ayudar a organizaciones a ordenar su información sin perderse en tecnicismos.
            </p>
            <Link to="/nosotros" className="learn-more-link">
              <span>Leer nuestra historia completa</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8. Proyectos destacados */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Proyectos destacados
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-14">
            Proyectos reales donde ordenamos datos, automatizamos procesos y creamos herramientas
            útiles.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SUCCESS_STORIES.map((story) => (
              <div key={story.title} className="flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-[17px] text-[#5EEAD4] leading-snug mb-3">
                    {story.title}
                  </h3>
                  <p className="font-mono-body text-[12px] leading-relaxed mb-4">{story.quote}</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-body text-[11.5px] text-[#E6C99B] m-0">
                    {story.author}
                  </p>
                  <Link
                    to={`/casos-de-estudio/${story.slug}`}
                    className="learn-more-link mt-0! shrink-0"
                  >
                    <span>Ver caso</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/casos-de-estudio" className="btn-center-chevron">
              <span>Ver Casos de Éxito</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Preguntas frecuentes */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
            Preguntas frecuentes
          </h2>
          <p className="font-mono-body text-[13px] max-w-xl mb-10">
            Respuestas claras sobre cómo trabajamos y cómo podemos darle rumbo a tus datos.
          </p>

          <div className="border-t border-white/15">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left bg-transparent border-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-[16px] md:text-[18px] text-[#F8FAFC]">
                      {faq.question}
                    </span>
                    <span className="text-[#F8FAFC] shrink-0">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8">
                      <p className="font-mono-body text-[12.5px] text-[#CBD5E1] leading-relaxed m-0">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Hablemos hoy */}
      <GetInTouchSection />
    </div>
  );
};
