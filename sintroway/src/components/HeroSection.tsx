import React from 'react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  title: React.ReactNode;
  subtitle: string;
  rightText: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  rightText,
  primaryLabel = 'Agendar consulta',
  primaryTo = '/contacto',
  secondaryLabel = 'Ver Casos de Éxito',
  secondaryTo = '/casos-de-estudio',
}) => {
  return (
    <section className="relative pt-14 pb-20 md:pt-20 md:pb-24">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-main relative z-10">
        <h1 className="font-heading text-[44px] sm:text-[58px] md:text-[72px] leading-[1.06] tracking-[-0.03em] text-[#F8FAFC] mb-5 max-w-4xl">
          {title}
        </h1>
        <p className="font-mono-body text-[13.5px] max-w-xl leading-relaxed mb-14 md:mb-16">
          {subtitle}
        </p>

        {/* Right-aligned CTA block matching screenshots */}
        <div className="md:ml-auto md:w-[46%]">
          <p className="font-mono-body text-[13px] leading-relaxed mb-5 text-[#CBD5E1]">
            {rightText}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to={primaryTo} className="btn-navy">
              <span>{primaryLabel}</span>
              <span aria-hidden="true" className="text-[11px] leading-none">
                »
              </span>
            </Link>
            <Link to={secondaryTo} className="btn-underline">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
