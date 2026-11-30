import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail } from 'lucide-react';
import { BRAND } from '../data/jhLabsData';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative pt-16 pb-10 overflow-hidden">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 no-underline mb-4">
              <BrandLogo size={28} />
              <span
                className="text-[20px] font-semibold text-[#F8FAFC] tracking-tight"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {BRAND.name}
              </span>
            </Link>
            <p className="font-mono-body text-[11.5px] leading-relaxed max-w-xs mb-6">
              {BRAND.name} · {BRAND.subtagline}
            </p>

            <div className="flex items-center gap-2.5">
              <a
                href={BRAND.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub de Jhoan Hurtado"
                className="w-7 h-7 rounded bg-white/10 border border-white/15 flex items-center justify-center text-[#F8FAFC] hover:text-[#5EEAD4] hover:border-[#5EEAD4] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn de Jhoan Hurtado"
                className="w-7 h-7 rounded bg-white/10 border border-white/15 flex items-center justify-center text-[#F8FAFC] hover:text-[#5EEAD4] hover:border-[#5EEAD4] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href={BRAND.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Portafolio personal jhoanhurtado.com"
                className="w-7 h-7 rounded bg-white/10 border border-white/15 flex items-center justify-center text-[#F8FAFC] hover:text-[#5EEAD4] hover:border-[#5EEAD4] transition-colors"
              >
                <Globe size={14} />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Correo electrónico"
                className="w-7 h-7 rounded bg-white/10 border border-white/15 flex items-center justify-center text-[#F8FAFC] hover:text-[#5EEAD4] hover:border-[#5EEAD4] transition-colors"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="font-heading text-[14px] font-medium text-[#F8FAFC] mb-3.5">
              Navegación
            </h4>
            <ul className="list-none p-0 m-0 space-y-2 font-mono-body text-[12px]">
              <li>
                <Link to="/nosotros" className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  to="/casos-de-estudio"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Casos de Éxito
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline">
                  Servicios
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/privacidad" className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline">
                  Privacidad
                </Link>
              </li>
              <li>
                <a
                  href={BRAND.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Portafolio personal
                </a>
              </li>
            </ul>
          </div>

          {/* Services column */}
          <div className="md:col-span-3">
            <h4 className="font-heading text-[14px] font-medium text-[#F8FAFC] mb-3.5">
              Servicios
            </h4>
            <ul className="list-none p-0 m-0 space-y-2 font-mono-body text-[12px]">
              <li>
                <Link
                  to="/servicios#ordenar"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Ordenar
                </Link>
              </li>
              <li>
                <Link
                  to="/servicios#conectar"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Conectar
                </Link>
              </li>
              <li>
                <Link
                  to="/servicios#decidir"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Decidir
                </Link>
              </li>
              <li>
                <Link
                  to="/servicios#automatizacion"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Automatización Operativa
                </Link>
              </li>
              <li>
                <Link
                  to="/servicios#integraciones"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Integraciones a Medida
                </Link>
              </li>
              <li>
                <Link
                  to="/servicios#productos"
                  className="text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
                >
                  Productos Digitales a Medida
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-4 border-t border-white/10">
          <p className="font-mono-body text-[11px] text-[#94A3B8] m-0">
            © {BRAND.name} 2026 | Todos los derechos reservados · {BRAND.founder}
          </p>
        </div>
      </div>
    </footer>
  );
};
