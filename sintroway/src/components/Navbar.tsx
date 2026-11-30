import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/jhLabsData';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Casos de Éxito', to: '/casos-de-estudio' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Contacto', to: '/contacto' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-30 pt-7 pb-4">
      <div className="container-main flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[#F8FAFC] no-underline shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo size={26} />
          <span
            className="text-[16px] font-semibold tracking-tight text-[#F8FAFC]"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop Nav with dot separators */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-3.5 text-[12.5px]"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          {NAV_ITEMS.map((item, idx) => (
            <React.Fragment key={item.to}>
              {idx > 0 && (
                <span className="text-[#F8FAFC] text-[10px] select-none" aria-hidden="true">
                  •
                </span>
              )}
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `no-underline transition-colors ${
                    isActive
                      ? 'text-[#5EEAD4] font-semibold'
                      : 'text-[#F8FAFC] hover:text-[#5EEAD4]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </React.Fragment>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:block shrink-0">
          <Link to="/contacto" className="btn-navy">
            <span>Agendar consulta</span>
            <span aria-hidden="true" className="text-[11px] leading-none">
              »
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 text-[#F8FAFC] bg-transparent border border-white/15 rounded cursor-pointer"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden container-main mt-3">
          <div className="bg-[#0E131F]/95 backdrop-blur border border-white/15 p-4 flex flex-col gap-3 shadow-sm">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `no-underline text-sm py-1 ${
                    isActive ? 'text-[#3B9AD9] font-medium' : 'text-[#1F2937]'
                  }`
                }
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contacto"
              onClick={() => setMobileOpen(false)}
              className="btn-navy mt-1 w-full"
            >
              <span>Agendar consulta</span>
              <span aria-hidden="true">»</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
