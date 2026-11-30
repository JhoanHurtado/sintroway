import React from 'react';
import { BRAND } from '../data/jhLabsData';
import { IllustrationEmail, IllustrationPhone, IllustrationMeeting } from './Illustrations';

export const GetInTouchSection: React.FC = () => {
  return (
    <section className="py-20 md:py-24">
      <div className="container-main">
        <h2 className="font-heading text-[34px] md:text-[42px] leading-tight mb-3">
          Hablemos hoy
        </h2>
        <p className="font-mono-body text-[13px] max-w-xl mb-14">
          ¿Tus datos están dispersos o tus reportes consumen demasiado tiempo? Cuéntanos tu caso y
          diseñemos juntos un camino claro para tu información.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-left">
          <div>
            <div className="mb-5 flex justify-center md:justify-start">
              <IllustrationEmail />
            </div>
            <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-1.5">Escríbenos</h3>
            <a
              href={`mailto:${BRAND.email}`}
              className="font-mono-body text-[12.5px] text-[#CBD5E1] hover:text-[#5EEAD4] no-underline break-all"
            >
              {BRAND.email}
            </a>
          </div>

          <div>
            <div className="mb-5 flex justify-center md:justify-start">
              <IllustrationPhone />
            </div>
            <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-1.5">Llámanos</h3>
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="font-mono-body text-[12.5px] text-[#CBD5E1] hover:text-[#5EEAD4] no-underline"
            >
              {BRAND.phone}
            </a>
          </div>

          <div>
            <div className="mb-5 flex justify-center md:justify-start">
              <IllustrationMeeting />
            </div>
            <h3 className="font-heading text-[18px] text-[#5EEAD4] mb-1.5">Ubicación</h3>
            <p className="font-mono-body text-[12.5px] text-[#CBD5E1] m-0">
              {BRAND.location}
            </p>
            <a
              href={BRAND.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-body text-[12px] text-[#5EEAD4] hover:underline no-underline inline-block mt-1"
            >
              Portafolio personal ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
