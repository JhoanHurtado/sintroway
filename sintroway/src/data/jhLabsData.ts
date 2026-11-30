export interface ServiceItem {
  id: string;
  stage?: string;
  title: string;
  queryParam: string;
  description: string;
  illustration:
    | 'data-etl'
    | 'ai-rag'
    | 'systems-cloud'
    | 'data-cleaning'
    | 'automation'
    | 'fullstack';
  highlights: string[];
}

export interface ProblemItem {
  title: string;
  description: string;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  context: string;
  challenge: string;
  solution: string;
  solutionBullets: { title: string; detail: string }[];
  processSteps: { title: string; detail: string }[];
  differentiator: string;
  learnings: string;
  ctaLabel: string;
  seoTitle: string;
  seoDescription: string;
  architecture: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  mockupType: 'nuvri' | 'gitpulse' | 'nexaflow' | 'secop' | 'iot' | 'automation';
  featured: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  side: 'left' | 'right';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'SintroWay',
  domain: 'https://sintroway.com',
  founder: 'Jhoan Hurtado',
  tagline: 'Tus datos, con rumbo.',
  subtagline: 'Del desorden al orden. Tus datos, con rumbo.',
  originQuote:
    'Los datos, igual que cualquier sistema, tienden al desorden. Me dedico a darles orden y rumbo para que decidir deje de ser una apuesta.',
  email: 'hola@sintroway.com',
  phone: '+57 301 845 0511',
  location: 'Atención remota global',
  portfolioUrl: 'https://jhoanhurtado.com',
  linkedinUrl: 'https://linkedin.com/in/jhoan-hurtado',
  githubUrl: 'https://github.com/JhoanHurtado',
};

export const FLOW_PILLARS = [
  'Del desorden de datos a decisiones claras',
  'Sistemas unidos que conversan en armonía',
  'Crecimiento ordenado con rumbo fijo',
  'Automatización que trabaja mientras tú decides',
];

export const PROBLEMS: ProblemItem[] = [
  {
    title: 'Datos dispersos sin orden',
    description:
      'Hojas de cálculo sueltas, carpetas duplicadas y cifras distintas según quién arme el informe. Sin una fuente única, decidir toma el doble de tiempo.',
  },
  {
    title: 'Reportes manuales interminables',
    description:
      'Equipos valiosos pierden horas cada semana copiando, limpiando y pegando tablas antes de cada reunión.',
  },
  {
    title: 'Sistemas que no se hablan',
    description:
      'Tu plataforma de ventas, tu inventario, tus formularios y tu contabilidad viven aislados, y la información queda atrapada en silos.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ordenar',
    stage: '01 · Ordenar',
    title: 'Ordenar: Limpieza y centralización',
    queryParam: 'Ordenar',
    description:
      'Reunimos tu información desde donde nace, eliminamos duplicados, corregimos inconsistencias y creamos una única versión de la verdad.',
    illustration: 'data-cleaning',
    highlights: [
      'Unificación de archivos, formularios y bases dispersas',
      'Depuración de errores, datos vacíos y registros repetidos',
      'Orden claro y trazable desde el origen',
    ],
  },
  {
    id: 'conectar',
    stage: '02 · Conectar',
    title: 'Conectar: Integración y flujos automáticos',
    queryParam: 'Conectar',
    description:
      'Unimos tus sistemas con flujos automáticos para que la información viaje sola, a tiempo y sin copiar y pegar.',
    illustration: 'data-etl',
    highlights: [
      'Integración continua entre tus herramientas operativas',
      'Procesos automáticos que reemplazan el trabajo manual',
      'Alertas tempranas cuando algo se sale de lo esperado',
    ],
  },
  {
    id: 'decidir',
    stage: '03 · Decidir',
    title: 'Decidir: Tableros, IA y predicción',
    queryParam: 'Decidir',
    description:
      'Convertimos tus datos en tableros claros, respuestas en lenguaje natural sobre tus documentos y predicciones para anticiparte.',
    illustration: 'ai-rag',
    highlights: [
      'Asistentes inteligentes que responden con tus propias fuentes',
      'Tableros ejecutivos claros para dirigir sin adivinar',
      'Modelos de análisis para detectar riesgos y oportunidades',
    ],
  },
  {
    id: 'automatizacion',
    stage: 'Complemento',
    title: 'Automatización Operativa',
    queryParam: 'Automatización Operativa',
    description:
      'Liberamos a tu equipo de tareas repetitivas con procesos que validan, notifican y actualizan información de forma continua.',
    illustration: 'automation',
    highlights: [
      'Menos errores humanos en cargas y cierres diarios',
      'Notificaciones automáticas y seguimiento continuo',
      'Más tiempo para el trabajo estratégico de tu equipo',
    ],
  },
  {
    id: 'integraciones',
    stage: 'Complemento',
    title: 'Integraciones a Medida',
    queryParam: 'Integraciones a Medida',
    description:
      'Diseñamos la columna vertebral que conecta tus aplicaciones, clientes y operaciones para que funcionen como un solo organismo.',
    illustration: 'systems-cloud',
    highlights: [
      'Conexión segura entre plataformas internas y externas',
      'Crecimiento ordenado sin rehacer todo después',
      'Control y privacidad estricta sobre la información de cada área',
    ],
  },
  {
    id: 'productos',
    stage: 'Complemento',
    title: 'Productos Digitales a Medida',
    queryParam: 'Productos Digitales a Medida',
    description:
      'Cuando no existe una herramienta que se ajuste a tu operación, construimos aplicaciones web y móviles claras para tus usuarios y tu equipo.',
    illustration: 'fullstack',
    highlights: [
      'Portales internos, paneles de gestión y apps móviles',
      'Experiencia enfocada en simplicidad y velocidad de uso',
      'Acompañamiento cercano desde la idea hasta el lanzamiento',
    ],
  },
];

export const EXPERIENCE_METHODS = [
  {
    value: '5+ años',
    label: 'Construyendo y manteniendo sistemas en producción, incluyendo entornos empresariales.',
  },
  {
    value: '4 productos propios',
    label: 'Nuvri, GitPulse, NexaFlow y Observatorio SECOP II, llevados desde cero hasta usuarios reales.',
  },
  {
    value: '50.000+ contratos',
    label: 'Organizados y consultables con su fuente oficial en el Observatorio SECOP II.',
  },
  {
    value: 'Entregas semanales',
    label: 'Avances claros y funcionando desde el inicio, sin esperar al final para ver resultados.',
  },
];

export const WHY_CHOOSE = [
  {
    title: 'Claridad, no tecnicismos',
    description:
      'Te damos respuestas y procesos que tu equipo entiende y usa desde el primer día, no archivos complejos.',
    illustration: 'global-reach' as const,
  },
  {
    title: 'Sistemas que crecen contigo',
    description:
      'Diseñamos cada solución pensando en tu crecimiento, para que siga estable cuando aumente el volumen de datos.',
    illustration: 'scalable' as const,
  },
  {
    title: 'Acompañamiento cercano',
    description:
      'Trabajas directamente con quien entiende tu problema, diseña la solución y te acompaña hasta verla funcionando en tu operación.',
    illustration: 'trust' as const,
  },
];

export const SUCCESS_STORIES = [
  {
    title: 'Nuvri · Aprendizaje constante que no se abandona',
    quote:
      'Una experiencia guiada para practicar un idioma sin abandonarlo: recordatorios inteligentes, seguimiento de progreso y práctica conversacional.',
    author: 'Producto digital multiplataforma',
    slug: 'nuvri',
  },
  {
    title: 'NexaFlow · Operación unificada para negocios de servicio',
    quote:
      'Conectamos reservas, ventas, inventario y reportes ejecutivos en un solo sistema, para que cada negocio vea su pulso diario y detecte anomalías sin hojas de cálculo.',
    author: 'Plataforma operativa y analítica',
    slug: 'nexaflow',
  },
  {
    title: 'Observatorio SECOP II · Datos públicos en respuestas claras',
    quote:
      'Organizamos decenas de miles de contratos y cientos de normas en un asistente que responde preguntas cotidianas citando siempre la fuente oficial.',
    author: 'Transparencia y analítica',
    slug: 'observatorio-secop-ii',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: '¿Cómo sé si mi empresa o proyecto necesita a SintroWay?',
    answer:
      'Si tu equipo pierde horas consolidando Excels, si tus sistemas no comparten información o si tienes documentos y datos acumulados que nadie logra consultar rápido, podemos ayudarte a ordenarlos y darles rumbo.',
  },
  {
    question: '¿Necesito conocimientos técnicos para trabajar con ustedes?',
    answer:
      'No. Te hablamos en términos de tu negocio, no de tecnología. Tú nos cuentas qué decisión quieres tomar o qué tarea te quita tiempo, y nosotros nos encargamos de lo técnico y te lo explicamos con claridad.',
  },
  {
    question: '¿Pueden conectar las herramientas que ya usamos hoy?',
    answer:
      'En la mayoría de los casos sí. Trabajamos con lo que ya tienes (hojas de cálculo, plataformas de ventas, inventario, contabilidad, formularios) y solo proponemos reemplazar algo cuando realmente aporta valor.',
  },
  {
    question: '¿Cómo garantizan la privacidad y confiabilidad de nuestros datos?',
    answer:
      'Accedemos solo a la información necesaria para el proyecto, con permisos controlados, y dejamos trazabilidad de cada paso. Antes de empezar acordamos por escrito el tratamiento de tus datos.',
  },
  {
    question: '¿Cuánto tarda un proyecto y cuánto cuesta?',
    answer:
      'Depende del alcance. Después de una primera conversación para entender tu caso, te enviamos una propuesta clara con tiempos y valor antes de empezar.',
  },
  {
    question: '¿Trabajan con empresas fuera de Colombia?',
    answer:
      'Sí. Trabajamos de forma remota con organizaciones de cualquier país, con reuniones de seguimiento y entregas semanales.',
  },
];

export const STORY_TIMELINE: TimelineEntry[] = [
  {
    year: '2021',
    title: 'Los primeros cimientos',
    description:
      'Inicio en proyectos de alta exigencia técnica, aprendiendo a construir sistemas ordenados, confiables y fáciles de mantener.',
    side: 'right',
  },
  {
    year: '2022',
    title: 'Escala en entornos empresariales',
    description:
      'Acompañamiento a equipos corporativos resolviendo cuellos de botella en producción y conectando procesos críticos de negocio.',
    side: 'left',
  },
  {
    year: '2024',
    title: 'Productos pensados para personas',
    description:
      'Creación de soluciones propias como Nuvri y GitPulse, llevando ideas desde cero hasta usuarios reales en múltiples dispositivos.',
    side: 'right',
  },
  {
    year: '2025',
    title: 'Sistemas integrados de extremo a extremo',
    description:
      'Diseño de plataformas como NexaFlow para unir ventas, reservas, automatización e inteligencia aplicada en un solo sistema.',
    side: 'left',
  },
  {
    year: '2026',
    title: 'Nace SintroWay (antes JH Labs)',
    description:
      'Consolidamos nuestra filosofía de sintropía aplicada: transformar la dispersión operativa en sistemas unidos que crecen con dirección y claridad.',
    side: 'right',
  },
];

export const CORE_VALUES = [
  {
    title: 'Claridad ante todo',
    description:
      'Traducimos el ruido de los datos en información limpia y comprensible para quien decide.',
    illustration: 'innovation' as const,
  },
  {
    title: 'Estabilidad continua',
    description:
      'Diseñamos procesos que trabajan en silencio, sin interrumpir ni poner en riesgo tu operación.',
    illustration: 'reliability' as const,
  },
  {
    title: 'Cercanía real',
    description:
      'Escuchamos tu problema primero y construimos contigo soluciones prácticas, sin vueltas innecesarias.',
    illustration: 'collaboration' as const,
  },
  {
    title: 'Resguardo de datos',
    description:
      'Tratamos tu información con rigor, privacidad y respeto en cada etapa.',
    illustration: 'integrity' as const,
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'nuvri',
    slug: 'nuvri',
    category: 'Producto digital multiplataforma',
    title: 'Nuvri · Aprendizaje constante que no se abandona',
    subtitle: 'Producto digital multiplataforma · Experiencia adaptativa · IA aplicada',
    context:
      'Aprender un idioma exige constancia, y casi todas las personas la pierden en las primeras semanas. Nuvri nació para acompañar ese proceso día a día, sin que estudiar se sienta como una obligación.',
    challenge:
      'Quienes aprenden un idioma suelen olvidar lo estudiado por falta de práctica oportuna, y las herramientas rígidas, con lecciones iguales para todos, aburren rápido y terminan abandonadas.',
    solution:
      'Creamos una experiencia adaptativa que prioriza lo que cada persona está por olvidar, envía recordatorios en el momento justo y ofrece práctica conversacional guiada.',
    solutionBullets: [
      {
        title: 'Repaso activo',
        detail:
          'La app prioriza lo que cada persona está por olvidar, en lugar de repetir lo que ya domina.',
      },
      {
        title: 'Meta diaria',
        detail: 'Un objetivo pequeño y alcanzable que crea el hábito sin abrumar.',
      },
      {
        title: 'Práctica guiada',
        detail: 'Dinámicas variadas para practicar de distintas formas y no caer en la monotonía.',
      },
      {
        title: 'Tutor con IA',
        detail: 'Práctica conversacional guiada para ganar soltura al hablar y escribir.',
      },
      {
        title: 'Recordatorios oportunos',
        detail: 'Recordatorios en el momento justo, pensados para ayudar y no para molestar.',
      },
    ],
    processSteps: [
      {
        title: 'Entender al estudiante',
        detail: 'Partimos de por qué se abandona el aprendizaje, no de qué funciones agregar.',
      },
      {
        title: 'Diseñar la experiencia',
        detail: 'Definimos el recorrido diario más simple posible.',
      },
      {
        title: 'Construir y probar con usuarios reales',
        detail: 'Avanzamos en entregas cortas validando uso y claridad.',
      },
      {
        title: 'Llevarlo a varios dispositivos',
        detail: 'Para que la práctica ocurra donde la persona esté.',
      },
    ],
    differentiator:
      'Cada persona recibe práctica según lo que necesita repasar, no según un temario fijo.',
    learnings:
      'La constancia se diseña: metas pequeñas, repaso oportuno y recordatorios bien medidos pesan más que tener muchas funciones.',
    ctaLabel: 'Hablemos de tu producto',
    seoTitle: 'Nuvri · Aprendizaje de idiomas con práctica guiada · SintroWay',
    seoDescription:
      'Cómo construimos una app que prioriza lo que estás por olvidar y te ayuda a no abandonar.',
    architecture: [
      'Repaso activo priorizado según el ritmo real de cada estudiante',
      '10 dinámicas interactivas para reforzar vocabulario en contexto',
      'Tutor con IA para práctica conversacional guiada',
      'Disponible en teléfonos y web con experiencia fluida',
    ],
    tags: ['Producto Digital', 'Experiencia de Usuario', 'Automatización', 'IA Aplicada'],
    metrics: [
      { label: 'Dinámicas', value: '10 modos' },
      { label: 'Cobertura', value: 'Móvil y Web' },
      { label: 'Enfoque', value: 'Retención real' },
    ],
    liveUrl: 'https://nuvri.app',
    mockupType: 'nuvri',
    featured: true,
  },
  {
    id: 'nexaflow',
    slug: 'nexaflow',
    category: 'Plataforma operativa y analítica',
    title: 'NexaFlow · Todo el pulso de un negocio en un solo sistema',
    subtitle: 'Plataforma operativa y analítica · Unificación · Alertas inteligentes',
    context:
      'Los negocios de servicio (con reservas, caja e inventario) viven de decisiones diarias. NexaFlow reúne esa operación en un solo lugar para que el dueño vea cómo va su negocio hoy, no al cierre del mes.',
    challenge:
      'Reservas, ventas, inventario y reportes vivían en herramientas separadas. Sin una vista única, los dueños perdían visibilidad sobre sus ingresos diarios y descubrían los problemas tarde.',
    solution:
      'Unificamos la operación para que cada venta y reserva alimente reportes automáticos, detecte comportamientos inusuales y resuma el estado del negocio.',
    solutionBullets: [
      {
        title: 'Operación unificada',
        detail: 'Cada venta y cada reserva alimentan el mismo sistema.',
      },
      {
        title: 'Reportes automáticos diarios',
        detail: 'Un resumen ejecutivo del estado del negocio, sin armar hojas de cálculo.',
      },
      {
        title: 'Alertas con IA',
        detail: 'El sistema detecta comportamientos inusuales para que el dueño actúe a tiempo.',
      },
      {
        title: 'Portal para clientes',
        detail: 'Pensado para reservar y relacionarse con el negocio de forma simple.',
      },
      {
        title: 'Acceso seguro y datos aislados',
        detail: 'Para que la información de cada negocio esté separada y protegida.',
      },
    ],
    processSteps: [
      {
        title: 'Mapear el recorrido del dinero y de las reservas',
        detail: 'Entendimos dónde nacía cada dato.',
      },
      {
        title: 'Ordenar y unificar esas fuentes',
        detail: 'Centralizamos la información en un solo modelo de datos.',
      },
      {
        title: 'Automatizar reportes y alertas',
        detail: 'Construimos resúmenes diarios y alertas sobre ese modelo.',
      },
      {
        title: 'Separar la información por negocio',
        detail: 'Aislamiento seguro desde el diseño y no como parche posterior.',
      },
    ],
    differentiator:
      'Une ventas, reservas, inventario y reportes con inteligencia aplicada en un solo flujo, pensado para quien no tiene equipo técnico.',
    learnings:
      'Antes de automatizar hay que ordenar: un sistema integrado solo es confiable si cada dato tiene un origen claro.',
    ctaLabel: 'Hablemos de tu operación',
    seoTitle: 'NexaFlow · Operación unificada para negocios de servicio · SintroWay',
    seoDescription:
      'Reservas, ventas, inventario y reportes en un solo sistema, con alertas y resumen diario.',
    architecture: [
      'Operación unificada entre reservas, punto de venta e inventario',
      'Reportes automáticos diarios sin hojas de cálculo',
      'Detección temprana de anomalías en ventas y stock bajo',
      'Aislamiento seguro para que cada negocio proteja su información',
    ],
    tags: ['Unificación', 'Reportes Claros', 'Predicción', 'Operación'],
    metrics: [
      { label: 'Áreas unidas', value: '6 módulos' },
      { label: 'Visibilidad', value: 'Tiempo real' },
      { label: 'Aislamiento', value: 'Total por cliente' },
    ],
    liveUrl: 'https://nexaflow.jhoanhurtado.com',
    githubUrl: 'https://github.com/JhoanHurtado/NexaFlow',
    mockupType: 'nexaflow',
    featured: true,
  },
  {
    id: 'secop-rag',
    slug: 'observatorio-secop-ii',
    category: 'Transparencia y analítica',
    title: 'Observatorio SECOP II · Datos públicos al alcance de cualquiera',
    subtitle: 'Transparencia y analítica · Búsqueda inteligente · Fuente verificable',
    context:
      'Los contratos públicos en Colombia son información abierta, pero encontrar algo útil exige conocimientos de datos y de normas. El Observatorio traduce esa complejidad a preguntas cotidianas.',
    challenge:
      'Analizar decenas de miles de contratos públicos y cientos de normas legales era casi imposible sin conocimientos avanzados de datos o derecho.',
    solution:
      'Organizamos los datos abiertos en un asistente donde cualquier ciudadano pregunta en lenguaje cotidiano y recibe cifras verificadas junto a la norma exacta.',
    solutionBullets: [
      {
        title: '50.000+ contratos ordenados',
        detail: 'Recolección y limpieza estructurada desde fuentes abiertas oficiales.',
      },
      {
        title: '100% fuente verificable',
        detail: 'Cada respuesta incluye cifras comprobables junto a su respaldo normativo.',
      },
      {
        title: 'Citas oficiales en cada consulta',
        detail: 'Citas siempre a la fuente oficial, para que cualquiera pueda comprobar lo que lee.',
      },
    ],
    processSteps: [
      {
        title: 'Recolectar y limpiar los datos abiertos',
        detail: 'Estructuramos los registros de contratación desde fuentes oficiales.',
      },
      {
        title: 'Organizar las normas relevantes',
        detail: 'Indexamos la normativa para relacionarla con cada consulta.',
      },
      {
        title: 'Construir el asistente',
        detail: 'Diseñamos respuestas en lenguaje cotidiano con cifras y cita de fuente.',
      },
      {
        title: 'Verificar la trazabilidad',
        detail: 'Aseguramos que cada respuesta pueda rastrearse hasta su origen.',
      },
    ],
    differentiator:
      'No pide confiar en la herramienta: cada respuesta trae su fuente para comprobarla.',
    learnings:
      'La transparencia no basta con publicar datos: hay que hacerlos comprensibles y verificables.',
    ctaLabel: 'Hablemos de tus datos',
    seoTitle: 'Observatorio SECOP II · Contratos públicos en respuestas claras · SintroWay',
    seoDescription:
      'Más de 50.000 contratos consultables en lenguaje cotidiano, siempre con la fuente oficial.',
    architecture: [
      'Recolección y limpieza automática desde fuentes abiertas oficiales',
      'Respuestas en lenguaje natural respaldadas siempre por la fuente',
      'Consultas seguras sin riesgo de alterar la información original',
      'Alertas tempranas para priorizar revisión preventiva de contratos',
    ],
    tags: ['Ordenar a Decidir', 'Asistente IA', 'Limpieza de Datos', 'Analítica'],
    metrics: [
      { label: 'Contratos', value: '50.000+' },
      { label: 'Respuesta', value: '<2s' },
      { label: 'Fuente', value: '100% verificable' },
    ],
    liveUrl: 'https://observatorio-secop2.streamlit.app',
    githubUrl: 'https://github.com/JhoanHurtado/observatorio_secop_ii_desarrollo',
    mockupType: 'secop',
    featured: true,
  },
  {
    id: 'gitpulse',
    slug: 'gitpulse',
    category: 'Productividad móvil',
    title: 'GitPulse · Información técnica ordenada en el bolsillo',
    subtitle: 'Productividad · Sincronización offline · Multicuenta',
    context:
      'Consultar repositorios, revisar documentación y alternar entre varias cuentas desde el móvil suele ser incómodo y fragmentado.',
    challenge:
      'Consultar múltiples cuentas de trabajo, revisar documentación y seguir proyectos desde el móvil resultaba lento y desordenado.',
    solution:
      'Construimos un cliente ágil que sincroniza perfiles y proyectos con acceso sin conexión y cambio rápido entre cuentas.',
    solutionBullets: [
      {
        title: 'Multicuenta integrada',
        detail: 'Manejo simultáneo de varias cuentas sin perder contexto.',
      },
      {
        title: 'Acceso offline-first',
        detail: 'Lectura rápida incluso sin conexión a internet.',
      },
      {
        title: 'Arquitectura modular',
        detail: 'Estructura limpia pensada para evolucionar sin fricciones.',
      },
    ],
    processSteps: [
      {
        title: 'Identificar fricciones móviles',
        detail: 'Mapeamos los flujos de consulta más frecuentes en trabajo técnico.',
      },
      {
        title: 'Diseñar sincronización local',
        detail: 'Priorizamos disponibilidad offline y cambio rápido entre perfiles.',
      },
      {
        title: 'Construir interfaz clara',
        detail: 'Reducimos pasos para llegar directo al código y al estado del proyecto.',
      },
    ],
    differentiator:
      'Combina gestión multicuenta y disponibilidad sin conexión en una experiencia móvil enfocada en lectura y seguimiento.',
    learnings:
      'En herramientas de consulta diaria, la velocidad y la disponibilidad sin red importan más que replicar cada función de escritorio.',
    ctaLabel: 'Hablemos de tu producto',
    seoTitle: 'GitPulse · Productividad técnica en el bolsillo · SintroWay',
    seoDescription:
      'Cliente móvil con sincronización offline y manejo multicuenta para proyectos técnicos.',
    architecture: [
      'Manejo simultáneo de varias cuentas sin perder contexto',
      'Lectura rápida incluso sin conexión a internet',
      'Estructura limpia pensada para evolucionar sin fricciones',
    ],
    tags: ['Productividad', 'Sincronización', 'Experiencia Móvil'],
    metrics: [
      { label: 'Cuentas', value: 'Multiusuario' },
      { label: 'Acceso', value: 'Offline-first' },
      { label: 'Diseño', value: 'Modular' },
    ],
    mockupType: 'gitpulse',
    featured: false,
  },
  {
    id: 'iot-architecture',
    slug: 'gestion-de-flotas',
    category: 'Sistemas en tiempo real',
    title: 'Gestión de Flotas · Decisiones al instante sin saturación',
    subtitle: 'Sistemas continuos · Monitoreo en vivo · Escalabilidad',
    context:
      'Cuando miles de dispositivos envían señales cada segundo, una arquitectura tradicional se satura y retrasa las alertas críticas.',
    challenge:
      'Miles de eventos por segundo provenientes de vehículos conectados saturaban los procesos tradicionales y retrasaban las alertas.',
    solution:
      'Ordenamos la entrada de eventos de forma asíncrona para evaluar reglas en milisegundos y mantener el sistema estable ante picos de demanda.',
    solutionBullets: [
      {
        title: 'Recepción asíncrona',
        detail: 'Ingesta continua de miles de señales por segundo sin cuellos de botella.',
      },
      {
        title: 'Alertas en milisegundos',
        detail: 'Evaluación automática de reglas sin bloquear la operación.',
      },
      {
        title: 'Crecimiento elástico',
        detail: 'Capacidad de escalar al ritmo de la flota conectada.',
      },
    ],
    processSteps: [
      {
        title: 'Separar ingesta y procesamiento',
        detail: 'Desacoplamos la recepción de eventos del análisis de reglas.',
      },
      {
        title: 'Definir prioridades de alerta',
        detail: 'Clasificamos eventos críticos para respuesta inmediata.',
      },
      {
        title: 'Validar bajo picos de carga',
        detail: 'Probamos estabilidad y tiempos de respuesta ante alta concurrencia.',
      },
    ],
    differentiator:
      'Mantiene estabilidad operativa incluso frente a picos repentinos de señales simultáneas.',
    learnings:
      'Desacoplar la entrada de datos del procesamiento es clave para que un sistema crezca sin colapsar.',
    ctaLabel: 'Hablemos de tu sistema',
    seoTitle: 'Gestión de Flotas · Sistemas en tiempo real · SintroWay',
    seoDescription:
      'Procesamiento asíncrono de eventos y alertas en vivo sin saturación operativa.',
    architecture: [
      'Recepción continua de miles de señales por segundo',
      'Evaluación automática de alertas sin bloquear la operación',
      'Capacidad de crecer al ritmo de la flota conectada',
    ],
    tags: ['Sistemas Continuos', 'Alertas en Vivo', 'Alta Disponibilidad'],
    metrics: [
      { label: 'Señales/seg', value: '10k+' },
      { label: 'Respuesta', value: '<50ms' },
      { label: 'Estabilidad', value: '99.9%' },
    ],
    githubUrl: 'https://github.com/JhoanHurtado/RetoArchitecture',
    mockupType: 'iot',
    featured: false,
  },
  {
    id: 'automation-suite',
    slug: 'automatizacion-documental',
    category: 'Automatización operativa',
    title: 'Automatización Documental y Monitoreo Continuo',
    subtitle: 'Ahorro operativo · Audio a texto · Vigilancia 24/7',
    context:
      'Las tareas repetitivas de transcripción, revisión de documentos y verificación manual de servicios consumen horas valiosas de los equipos.',
    challenge:
      'Equipos dedicaban horas diarias a transcribir audios, revisar textos y verificar manualmente si sus servicios seguían operando bien.',
    solution:
      'Implementamos procesos automáticos que procesan audio, corrigen documentos y vigilan la salud operativa de forma continua.',
    solutionBullets: [
      {
        title: 'Audio a texto útil',
        detail: 'Conversión automática de grabaciones en documentos estructurados.',
      },
      {
        title: 'Limpieza lingüística',
        detail: 'Revisión y corrección automática sin intervención manual.',
      },
      {
        title: 'Monitoreo permanente',
        detail: 'Avisos inmediatos ante cualquier falla operativa.',
      },
    ],
    processSteps: [
      {
        title: 'Detectar tareas repetitivas',
        detail: 'Identificamos los pasos manuales de mayor desgaste diario.',
      },
      {
        title: 'Automatizar el procesamiento',
        detail: 'Conectamos transcripción, validación y entrega en un solo proceso.',
      },
      {
        title: 'Agregar alertas de salud',
        detail: 'Configuramos vigilancia continua para actuar ante anomalías.',
      },
    ],
    differentiator:
      'Trabaja en silencio en segundo plano y reduce drásticamente el tiempo dedicado a tareas mecánicas.',
    learnings:
      'Automatizar bien empieza por eliminar pasos innecesarios antes de conectar herramientas.',
    ctaLabel: 'Hablemos de tu operación',
    seoTitle: 'Automatización Documental y Monitoreo Continuo · SintroWay',
    seoDescription:
      'Procesos automáticos para transformar audio en texto útil y vigilar servicios 24/7.',
    architecture: [
      'Conversión automática de grabaciones en texto útil',
      'Revisión y limpieza lingüística sin intervención manual',
      'Monitoreo permanente con avisos inmediatos ante fallos',
    ],
    tags: ['Automatización', 'Ahorro de Tiempo', 'Monitoreo'],
    metrics: [
      { label: 'Ahorro operativo', value: '70%+' },
      { label: 'Vigilancia', value: '24/7' },
      { label: 'Fricción', value: 'Cero manual' },
    ],
    mockupType: 'automation',
    featured: false,
  },
];
