import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StarfieldBackground } from './components/StarfieldBackground';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { CASE_STUDIES } from './data/jhLabsData';

const ROUTE_META: Record<string, { title: string; description: string; path: string }> = {
  '/': {
    title: 'SintroWay · Ingeniería de datos y automatización con rumbo',
    description:
      'Ordenamos tus datos, conectamos tus sistemas y los convertimos en decisiones claras. Atención remota global.',
    path: '/',
  },
  '/nosotros': {
    title: 'Quiénes somos · SintroWay',
    description:
      'Conoce a Jhoan Hurtado y la filosofía de sintropía aplicada: llevar los datos del desorden al orden.',
    path: '/nosotros',
  },
  '/casos-de-estudio': {
    title: 'Casos de Éxito · SintroWay',
    description:
      'Proyectos reales: Nuvri, NexaFlow y Observatorio SECOP II. Del desorden a la claridad.',
    path: '/casos-de-estudio',
  },
  '/servicios': {
    title: 'Servicios · Ordenar, conectar y decidir',
    description:
      'Limpieza de datos, integración de sistemas, automatización, tableros e IA aplicada.',
    path: '/servicios',
  },
  '/contacto': {
    title: 'Contacto · Agenda tu consulta',
    description:
      'Cuéntanos dónde se desordena tu información y te respondemos con una propuesta clara.',
    path: '/contacto',
  },
  '/privacidad': {
    title: 'Política de Privacidad · SintroWay',
    description: 'Tratamiento de datos personales bajo Ley 1581 de 2012 (Habeas Data).',
    path: '/privacidad',
  },
};

const ScrollAndMeta: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let meta = ROUTE_META[pathname];

    if (!meta && pathname.startsWith('/casos-de-estudio/')) {
      const slug = pathname.replace('/casos-de-estudio/', '');
      const caseMatch = CASE_STUDIES.find((c) => c.slug === slug || c.id === slug);
      if (caseMatch) {
        meta = {
          title: caseMatch.seoTitle,
          description: caseMatch.seoDescription,
          path: `/casos-de-estudio/${caseMatch.slug}`,
        };
      }
    }

    const activeMeta = meta ?? ROUTE_META['/'];
    document.title = activeMeta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', activeMeta.description);
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', `https://sintroway.com${activeMeta.path}`);
    }
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollAndMeta />
      <div className="page-grid-bg flex flex-col min-h-screen">
        <StarfieldBackground />
        {/* Subtle diagonal hatch accent squares matching the design background */}
        <div
          className="hatch-decor hidden lg:block"
          style={{ top: '288px', left: '576px', width: '72px', height: '72px' }}
          aria-hidden="true"
        />
        <div
          className="hatch-decor hidden lg:block"
          style={{ top: '792px', left: '216px', width: '72px', height: '72px' }}
          aria-hidden="true"
        />
        <div
          className="hatch-decor hidden lg:block"
          style={{ top: '1296px', right: '144px', width: '72px', height: '72px' }}
          aria-hidden="true"
        />

        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/casos-de-estudio" element={<CaseStudiesPage />} />
            <Route path="/casos-de-estudio/:slug" element={<CaseStudyDetailPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="/privacidad" element={<PrivacyPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
