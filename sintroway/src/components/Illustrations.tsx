import React from 'react';

type IllustrationProps = {
  className?: string;
};

/**
 * Editorial flat vector illustrations in SintroWay's palette:
 * Deep blue (#09090B), Turquoise (#14919B), Soft Mint/Aqua (#DBEAFE),
 * Valley Green (#2DD4BF), and Warm Sand (#E6C99B).
 */

export const IllustrationDataEtl: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    {/* Pipeline flow board */}
    <rect x="34" y="28" width="142" height="102" rx="6" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <rect x="34" y="28" width="142" height="18" rx="6" fill="#14919B" />
    <circle cx="46" cy="37" r="2.5" fill="#FFFFFF" />
    <circle cx="55" cy="37" r="2.5" fill="#DBEAFE" />
    <circle cx="64" cy="37" r="2.5" fill="#E6C99B" />
    {/* Flow nodes */}
    <rect x="48" y="60" width="32" height="22" rx="3" fill="#DBEAFE" stroke="#09090B" strokeWidth="1.2" />
    <rect x="92" y="60" width="32" height="22" rx="3" fill="#14919B" stroke="#09090B" strokeWidth="1.2" />
    <rect x="136" y="60" width="28" height="22" rx="3" fill="#09090B" />
    <path d="M80 71H92M124 71H136" stroke="#09090B" strokeWidth="1.5" strokeDasharray="2 2" />
    {/* Bars */}
    <rect x="52" y="96" width="14" height="22" rx="2" fill="#DBEAFE" />
    <rect x="72" y="88" width="14" height="30" rx="2" fill="#14919B" />
    <rect x="92" y="92" width="14" height="26" rx="2" fill="#2DD4BF" />
    <rect x="112" y="84" width="14" height="34" rx="2" fill="#E6C99B" />
    {/* Seated specialist */}
    <circle cx="168" cy="96" r="10" fill="#E6C99B" />
    <path d="M161 92c2-6 12-6 14 0" fill="#09090B" />
    <path d="M153 136c0-16 8-26 17-26s16 10 16 26H153z" fill="#14919B" />
    <rect x="142" y="122" width="26" height="16" rx="2" fill="#09090B" />
    {/* Valley plant */}
    <path d="M24 146c0-14 8-22 8-22s8 8 8 22H24z" fill="#2DD4BF" opacity="0.7" />
    <rect x="26" y="138" width="12" height="10" rx="2" fill="#09090B" />
  </svg>
);

export const IllustrationAiRag: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <circle cx="110" cy="82" r="44" fill="#DBEAFE" opacity="0.7" />
    <circle cx="110" cy="82" r="28" fill="#14919B" />
    <circle cx="62" cy="54" r="11" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <circle cx="160" cy="54" r="11" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <circle cx="56" cy="112" r="11" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <circle cx="164" cy="112" r="11" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <path d="M72 60L88 70M150 60L132 70M66 106L88 94M154 106L132 94" stroke="#09090B" strokeWidth="1.5" />
    <rect x="99" y="68" width="22" height="28" rx="3" fill="#FFFFFF" />
    <path d="M104 76h12M104 82h12M104 88h8" stroke="#14919B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="160" cy="54" r="4" fill="#14919B" />
    <circle cx="62" cy="54" r="4" fill="#09090B" />
    <circle cx="56" cy="112" r="4" fill="#2DD4BF" />
    <circle cx="164" cy="112" r="4" fill="#E6C99B" />
  </svg>
);

export const IllustrationSystemsCloud: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <path
      d="M72 78a20 20 0 0 1 38-10 18 18 0 0 1 32 10h6a14 14 0 0 1 0 28H68a14 14 0 0 1 4-28z"
      fill="#DBEAFE"
      stroke="#09090B"
      strokeWidth="1.5"
    />
    <rect x="52" y="98" width="34" height="36" rx="4" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <rect x="93" y="92" width="34" height="42" rx="4" fill="#14919B" stroke="#09090B" strokeWidth="1.5" />
    <rect x="134" y="98" width="34" height="36" rx="4" fill="#09090B" />
    <circle cx="69" cy="110" r="3" fill="#14919B" />
    <circle cx="110" cy="106" r="3" fill="#FFFFFF" />
    <circle cx="151" cy="110" r="3" fill="#E6C99B" />
    <path d="M62 122h14M103 120h14M144 122h14" stroke="#BFDBFE" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IllustrationDataCleaning: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <rect x="44" y="34" width="132" height="94" rx="5" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <rect x="44" y="34" width="132" height="16" rx="5" fill="#EFF6FF" />
    <path d="M56 108L82 82L104 94L132 62L160 72" stroke="#14919B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="82" cy="82" r="3.5" fill="#09090B" />
    <circle cx="104" cy="94" r="3.5" fill="#2DD4BF" />
    <circle cx="132" cy="62" r="3.5" fill="#14919B" />
    <circle cx="144" cy="96" r="22" fill="#DBEAFE" fillOpacity="0.45" stroke="#09090B" strokeWidth="2.5" />
    <path d="M160 112L178 130" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const IllustrationAutomation: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <circle cx="84" cy="84" r="28" fill="#DBEAFE" stroke="#09090B" strokeWidth="1.5" />
    <circle cx="84" cy="84" r="12" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <circle cx="136" cy="96" r="20" fill="#14919B" stroke="#09090B" strokeWidth="1.5" />
    <circle cx="136" cy="96" r="8" fill="#09090B" />
    <path d="M134 40L122 58h12l-4 16 14-20h-12l2-14z" fill="#2DD4BF" />
    <rect x="46" y="122" width="128" height="12" rx="6" fill="#09090B" />
    <rect x="52" y="125" width="72" height="6" rx="3" fill="#14919B" />
  </svg>
);

export const IllustrationFullStack: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <rect x="38" y="34" width="114" height="82" rx="6" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <rect x="46" y="44" width="98" height="12" rx="2" fill="#14919B" />
    <rect x="46" y="64" width="46" height="40" rx="3" fill="#EFF6FF" />
    <rect x="98" y="64" width="46" height="18" rx="3" fill="#DBEAFE" />
    <rect x="98" y="86" width="46" height="18" rx="3" fill="#09090B" />
    <rect x="134" y="54" width="46" height="82" rx="8" fill="#09090B" stroke="#FFFFFF" strokeWidth="2" />
    <rect x="139" y="62" width="36" height="62" rx="4" fill="#FFFFFF" />
    <rect x="144" y="68" width="26" height="16" rx="2" fill="#14919B" />
    <rect x="144" y="88" width="26" height="8" rx="2" fill="#E6C99B" />
    <rect x="144" y="100" width="18" height="8" rx="2" fill="#DBEAFE" />
  </svg>
);

export const IllustrationGlobalReach: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <circle cx="110" cy="82" r="42" fill="#09090B" />
    <ellipse cx="110" cy="82" rx="20" ry="42" stroke="#14919B" strokeWidth="1.5" />
    <path d="M68 82h84M74 62h72M74 102h72" stroke="#14919B" strokeWidth="1.5" />
    <circle cx="76" cy="50" r="8" fill="#14919B" />
    <circle cx="148" cy="54" r="8" fill="#2DD4BF" />
    <circle cx="142" cy="116" r="8" fill="#E6C99B" />
    <circle cx="72" cy="112" r="8" fill="#DBEAFE" />
  </svg>
);

export const IllustrationScalable: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <rect x="44" y="108" width="32" height="32" rx="3" fill="#DBEAFE" stroke="#09090B" strokeWidth="1.5" />
    <rect x="86" y="84" width="32" height="56" rx="3" fill="#14919B" stroke="#09090B" strokeWidth="1.5" />
    <rect x="128" y="54" width="32" height="86" rx="3" fill="#09090B" />
    <path d="M52 88L96 58L142 32" stroke="#2DD4BF" strokeWidth="3" strokeLinecap="round" />
    <path d="M130 32h14v14" stroke="#2DD4BF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IllustrationTrust: React.FC<IllustrationProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="148" rx="76" ry="10" fill="#DBEAFE" />
    <path
      d="M110 28L154 46V84C154 114 134 132 110 140C86 132 66 114 66 84V46L110 28Z"
      fill="#DBEAFE"
      stroke="#09090B"
      strokeWidth="2"
    />
    <path
      d="M110 42L140 54V82C140 104 126 118 110 124C94 118 80 104 80 82V54L110 42Z"
      fill="#14919B"
    />
    <path d="M96 84L106 94L126 72" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IllustrationEmail: React.FC<IllustrationProps> = ({ className = 'w-40 h-32' }) => (
  <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
    <ellipse cx="100" cy="138" rx="68" ry="9" fill="#DBEAFE" />
    <rect x="42" y="42" width="116" height="80" rx="6" fill="#14919B" />
    <rect x="52" y="34" width="96" height="58" rx="4" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
    <path d="M64 50h72M64 62h54M64 74h36" stroke="#E6C99B" strokeWidth="3" strokeLinecap="round" />
    <path d="M42 46L100 88L158 46" stroke="#09090B" strokeWidth="2" fill="none" />
  </svg>
);

export const IllustrationPhone: React.FC<IllustrationProps> = ({ className = 'w-40 h-32' }) => (
  <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
    <ellipse cx="100" cy="138" rx="68" ry="9" fill="#DBEAFE" />
    <rect x="68" y="22" width="64" height="110" rx="10" fill="#09090B" />
    <rect x="74" y="30" width="52" height="92" rx="6" fill="#FFFFFF" />
    <circle cx="100" cy="50" r="10" fill="#DBEAFE" />
    <circle cx="88" cy="76" r="5" fill="#E2E8F0" />
    <circle cx="100" cy="76" r="5" fill="#E2E8F0" />
    <circle cx="112" cy="76" r="5" fill="#E2E8F0" />
    <circle cx="100" cy="102" r="9" fill="#14919B" />
  </svg>
);

export const IllustrationMeeting: React.FC<IllustrationProps> = ({ className = 'w-40 h-32' }) => (
  <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
    <ellipse cx="100" cy="138" rx="68" ry="9" fill="#DBEAFE" />
    <rect x="62" y="84" width="76" height="44" rx="4" fill="#14919B" />
    <circle cx="62" cy="54" r="10" fill="#E6C99B" />
    <path d="M48 84c0-12 6-20 14-20s14 8 14 20H48z" fill="#09090B" />
    <circle cx="138" cy="54" r="10" fill="#E6C99B" />
    <path d="M124 84c0-12 6-20 14-20s14 8 14 20h-28z" fill="#2DD4BF" />
    <rect x="84" y="70" width="32" height="14" rx="2" fill="#09090B" />
  </svg>
);

export const ServiceIllustration: React.FC<{
  type:
    | 'data-etl'
    | 'ai-rag'
    | 'systems-cloud'
    | 'data-cleaning'
    | 'automation'
    | 'fullstack';
  className?: string;
}> = ({ type, className }) => {
  switch (type) {
    case 'data-etl':
      return <IllustrationDataEtl className={className} />;
    case 'ai-rag':
      return <IllustrationAiRag className={className} />;
    case 'systems-cloud':
      return <IllustrationSystemsCloud className={className} />;
    case 'data-cleaning':
      return <IllustrationDataCleaning className={className} />;
    case 'automation':
      return <IllustrationAutomation className={className} />;
    case 'fullstack':
      return <IllustrationFullStack className={className} />;
  }
};
