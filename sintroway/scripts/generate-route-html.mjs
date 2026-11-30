import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

const ROUTES = [
  {
    route: 'servicios',
    title: 'Servicios · Ordenar, conectar y decidir | SintroWay',
    description:
      'Limpieza de datos, integración de sistemas, automatización operativa, tableros e IA aplicada.',
    url: 'https://sintroway.com/servicios',
  },
  {
    route: 'casos-de-estudio',
    title: 'Casos de Éxito | SintroWay',
    description:
      'Proyectos reales: Nuvri, NexaFlow y Observatorio SECOP II. Del desorden a la claridad.',
    url: 'https://sintroway.com/casos-de-estudio',
  },
  {
    route: 'nosotros',
    title: 'Quiénes somos | SintroWay',
    description:
      'Conoce a Jhoan Hurtado y la filosofía de sintropía aplicada: llevar los datos del desorden al orden.',
    url: 'https://sintroway.com/nosotros',
  },
  {
    route: 'contacto',
    title: 'Contacto · Agenda tu consulta | SintroWay',
    description:
      'Cuéntanos dónde se desordena tu información y te respondemos con una propuesta clara.',
    url: 'https://sintroway.com/contacto',
  },
  {
    route: 'privacidad',
    title: 'Política de Privacidad · SintroWay',
    description: 'Tratamiento de datos personales bajo Ley 1581 de 2012 (Habeas Data).',
    url: 'https://sintroway.com/privacidad',
  },
  {
    route: 'casos-de-estudio/nuvri',
    title: 'Nuvri · Aprendizaje de idiomas con práctica guiada | SintroWay',
    description:
      'Cómo construimos una app que prioriza lo que estás por olvidar y te ayuda a no abandonar.',
    url: 'https://sintroway.com/casos-de-estudio/nuvri',
  },
  {
    route: 'casos-de-estudio/nexaflow',
    title: 'NexaFlow · Operación unificada para negocios | SintroWay',
    description:
      'Conectamos reservas, ventas, inventario y reportes ejecutivos en un solo sistema.',
    url: 'https://sintroway.com/casos-de-estudio/nexaflow',
  },
  {
    route: 'casos-de-estudio/observatorio-secop-ii',
    title: 'Observatorio SECOP II · Datos públicos en respuestas claras | SintroWay',
    description:
      'Más de 50.000 contratos públicos y normativa consultables en lenguaje cotidiano.',
    url: 'https://sintroway.com/casos-de-estudio/observatorio-secop-ii',
  },
];

for (const item of ROUTES) {
  let html = baseHtml;
  html = html.replace(/<title>.*?<\/title>/, `<title>${item.title}</title>`);
  html = html.replace(
    /<meta name="description"[\s\S]*?content="[^"]*"\s*\/>/,
    `<meta name="description" content="${item.description}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${item.url}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${item.url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${item.title}" />`
  );
  html = html.replace(
    /<meta property="og:description"[\s\S]*?content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${item.description}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${item.title}" />`
  );
  html = html.replace(
    /<meta name="twitter:description"[\s\S]*?content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${item.description}" />`
  );

  const outDir = path.join(distDir, item.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
}

console.log(`Generated static SEO HTML for ${ROUTES.length} routes.`);
