// Contenido del portafolio. Todo string traducible es { en, es };
// lo demás (URLs, logos, nombres de tecnologías) es igual en ambos idiomas.

export const profile = {
  name: 'Ingrid Natalia',
  lastName: 'Rodríguez Ovalle',
  shortName: 'Inna',
  role: { en: 'Backend Engineer', es: 'Backend Engineer' },
  tagline: {
    en: ['Python', 'APIs', 'Architecture', 'Fintech', 'Retail'],
    es: ['Python', 'APIs', 'Arquitectura', 'Fintech', 'Retail'],
  },
  headline: {
    en: 'Backend Engineer — 6+ years building scalable APIs and optimizing critical systems for retail, logistics and fintech.',
    es: 'Backend Engineer — más de 6 años construyendo APIs escalables y optimizando sistemas críticos para retail, logística y fintech.',
  },
  location: { en: 'Bogotá, Colombia', es: 'Bogotá, Colombia' },
  email: 'innarov@hotmail.com',
  github: 'https://github.com/innacroft',
  linkedin: 'https://www.linkedin.com/in/ingrid-natalia-rodríguez-ovalle-661709120/',
  summary: {
    en: [
      'I have spent six years in backend, but I started writing C++ firmware for biometric devices used by Colombian government entities. Coming from hardware left me a useful obsession: assume everything fails — the network, the provider, the device — and design for that.',
      'At Zebrands I built the services that move logistics for México and Brasil. My job was that a shipping label still got created when FedEx took eight seconds to answer, that a queue did not jam in the middle of Buen Fin, and that when something broke it showed up on a dashboard before a customer reported it.',
      'I work mainly in Python, and for the past year with Claude Code and Cursor to plan, implement and debug faster. I review every change before it ships. I would rather ship a simple architecture someone else can maintain than an elegant one only I understand.',
    ],
    es: [
      'Llevo seis años en backend, pero empecé escribiendo firmware en C++ para dispositivos biométricos de entidades del Estado colombiano. Venir del hardware me dejó una obsesión útil: asumir que todo falla —la red, el proveedor, el dispositivo— y diseñar para eso.',
      'En Zebrands construí los servicios que mueven la logística de México y Brasil. Mi trabajo era que una guía se generara aunque FedEx tardara ocho segundos en responder, que una cola no se atorara en pleno Buen Fin y que cuando algo se rompía se viera en un tablero antes de que lo reportara un cliente.',
      'Trabajo sobre todo con Python, y desde hace un año con Claude Code y Cursor para planear, implementar y depurar más rápido. Reviso cada cambio antes de publicarlo. Prefiero una arquitectura simple que otro pueda mantener antes que una elegante que sólo yo entienda.',
    ],
  },
}

export const stats = [
  {
    value: { en: '15 min/day', es: '15 min/día' },
    label: {
      en: 'To commit retail delivery dates, down from ~22 h a week',
      es: 'Para comprometer fechas de entrega a retail, antes ~22 h por semana',
    },
  },
  {
    value: '65% → ~90%',
    label: {
      en: 'Production orders run in the planned sequence',
      es: 'Órdenes de producción ejecutadas en la secuencia planeada',
    },
  },
  {
    value: '18,500+',
    label: {
      en: 'Packages/year automated through carrier APIs',
      es: 'Paquetes/año automatizados vía APIs de paqueterías',
    },
  },
]

export const cases = [
  {
    metric: '18,500+',
    unit: { en: 'packages / year', es: 'paquetes / año' },
    title: { en: 'Carrier API integration lead', es: 'Líder de integración con paqueterías' },
    tone: 'cyan',
    body: {
      en: 'Led the microservice that integrates logistics providers across México and Brasil — FedEx, Estafeta, TNT, JAMEF and others — behind a single internal interface. Label generation, tracking and pickup stopped being manual work.',
      es: 'Lideré el microservicio que integra las paqueterías de México y Brasil —FedEx, Estafeta, TNT, JAMEF y otras— detrás de una sola interfaz interna. La generación de guías, el rastreo y las recolecciones dejaron de ser trabajo manual.',
    },
    impact: {
      en: [
        '40% fewer manual errors',
        '≈ 420 manual work hours/month cut in Brasil (first six months)',
        'Carriers for México and Brasil behind one internal interface',
      ],
      es: [
        '40% menos errores manuales',
        '≈ 420 horas de trabajo manual/mes eliminadas en Brasil (primeros seis meses)',
        'Paqueterías de México y Brasil bajo una sola interfaz interna',
      ],
    },
    tags: ['Python', 'FastAPI', 'REST APIs', 'Celery', 'RabbitMQ'],
  },
  {
    metric: '65% → ~90%',
    unit: { en: 'production orders in planned sequence', es: 'órdenes de producción en secuencia planeada' },
    title: { en: 'Order promising for retail', es: 'Promesa de órdenes para retail' },
    tone: 'acid',
    body: {
      en: 'Worked on the order-promising system for retail customers in Palantir Foundry, and built visual tools to control manufacturing plans with Claude Code.',
      es: 'Trabajé en el sistema de promesa de órdenes para clientes retail en Palantir Foundry, y construí con Claude Code herramientas gráficas para controlar los planes de manufactura.',
    },
    impact: {
      en: [
        '~22 h/week of inventory and capacity analysis → 15 min/day',
        'Production orders in planned sequence: 65% → ~90%',
      ],
      es: [
        '~22 h/semana de análisis de inventario y capacidad → 15 min/día',
        'Órdenes en secuencia planeada: 65% → ~90%',
      ],
    },
    tags: ['Palantir Foundry', 'Supply chain', 'Manufacturing'],
  },
  {
    metric: '45,000+',
    unit: { en: 'cart additions / year', es: 'adiciones al carrito / año' },
    title: { en: '3D planner for e-commerce', es: 'Planificador 3D para e-commerce' },
    tone: 'magenta',
    body: {
      en: 'Backend for a 3D space planner integrated with Planner Studio, letting customers lay out a room before buying.',
      es: 'Backend de un planificador de espacios en 3D integrado con Planner Studio, que permite a los clientes distribuir una habitación antes de comprar.',
    },
    impact: {
      en: ['45,000+ cart additions in a year', 'Live and converting within 13 days of launch'],
      es: [
        '45,000+ adiciones al carrito en un año',
        'En producción y convirtiendo a los 13 días del lanzamiento',
      ],
    },
    tags: ['Python', 'REST APIs', 'PostgreSQL'],
  },
  {
    metric: '33,000+',
    unit: { en: 'new users / year', es: 'usuarios nuevos / año' },
    title: { en: 'Auth at scale & internal tooling', es: 'Autenticación a escala y herramientas internas' },
    tone: 'violet',
    body: {
      en: 'Helped build a scalable authentication system and an internal reviews manager, worked on the e-commerce promotions calculation, plus performance work on high-traffic APIs during peak events like Buen Fin.',
      es: 'Participé en un sistema de autenticación escalable y un gestor interno de reseñas, trabajé en el cálculo de promociones del e-commerce, además de optimizar APIs de alto tráfico en picos como el Buen Fin.',
    },
    impact: {
      en: [
        '33,000+ new users/year through the auth system',
        'Internal reviews manager replaced recurring manual work',
      ],
      es: [
        '33,000+ usuarios nuevos/año por el sistema de autenticación',
        'El gestor de reseñas reemplazó trabajo manual recurrente',
      ],
    },
    tags: ['FastAPI', 'Flask', 'GraphQL', 'Grafana'],
  },
]

// Extractos textuales de recomendaciones en LinkedIn (originales en español).
export const testimonials = [
  {
    author: 'Pablo Estéfano Arroyo Garrido',
    role: 'Sr. AI Product Manager · Zebrands',
    tone: 'cyan',
    quote: {
      es: 'Diseñó y lanzó el MVP que conectó nuestro WMS con FedEx. Automatizó el procesamiento de 18,500 paquetes, redujo los errores manuales en un 40% […] Muchos desarrolladores se quedan en el papel, en el código; Natalia hace que las cosas sucedan, y que sucedan bien.',
      en: 'She designed and launched the MVP that connected our WMS with FedEx. She automated the processing of 18,500 packages, cut manual errors by 40% […] Many developers stay on paper, in the code; Natalia makes things happen, and makes them happen well.',
    },
  },
  {
    author: 'José Luis Hernández Pantoja',
    role: 'PM/PO · Zebrands',
    tone: 'acid',
    quote: {
      es: 'Redujo el análisis de inventarios y capacidades para comprometer fechas de entrega a clientes retail de cerca de 22 horas a la semana a solo 15 minutos al día, y llevó el porcentaje de órdenes de producción ejecutadas en la secuencia planeada de 65% a cerca de 90%.',
      en: 'She cut the inventory and capacity analysis used to commit delivery dates to retail customers from about 22 hours a week to just 15 minutes a day, and raised the share of production orders executed in the planned sequence from 65% to nearly 90%.',
    },
  },
  {
    author: 'Mauricio Giadach',
    role: 'CTO · Zebrands',
    tone: 'magenta',
    quote: {
      es: 'Natalia es una ingeniera muy versátil, capaz de adaptarse a diferentes tipos de proyectos: muy técnicos y de bajo nivel o muy cercanos al negocio.',
      en: 'Natalia is a very versatile engineer, able to adapt to very different kinds of projects: highly technical and low-level, or very close to the business.',
    },
  },
  {
    author: 'Bernardo Laing',
    role: 'Senior Software Engineer · Change.org',
    tone: 'violet',
    quote: {
      es: 'La he visto liderar proyectos complejos, desde el levantamiento, análisis, e implementación. Tiene excelentes habilidades desarrollando en Python, y en diseño de software.',
      en: 'I have seen her lead complex projects, from requirements gathering and analysis to implementation. She has excellent Python development and software design skills.',
    },
  },
]

export const stages = [
  {
    id: 'core',
    stage: { en: 'Core backend', es: 'Backend principal' },
    tone: 'magenta',
    note: { en: 'Languages & frameworks', es: 'Lenguajes y frameworks' },
    skills: ['Python', 'TypeScript', 'FastAPI', 'Django / DRF', 'Flask', 'Frappe', 'GraphQL'],
    core: ['Python', 'FastAPI'],
  },
  {
    id: 'data',
    stage: { en: 'Data & storage', es: 'Datos y almacenamiento' },
    tone: 'cyan',
    note: { en: 'Databases & pipelines', es: 'Bases de datos y pipelines' },
    skills: ['PostgreSQL', 'MongoDB', 'MySQL / MariaDB', 'Redis', 'SQLAlchemy', 'Palantir Foundry'],
    core: ['PostgreSQL'],
  },
  {
    id: 'cloud',
    stage: { en: 'Async & infrastructure', es: 'Asincronía e infraestructura' },
    tone: 'violet',
    note: { en: 'Ship & scale', es: 'Desplegar y escalar' },
    skills: ['Celery', 'RabbitMQ', 'Docker', 'GitHub Actions'],
    core: ['Celery', 'RabbitMQ'],
  },
  {
    id: 'ops',
    stage: { en: 'Quality & observability', es: 'Calidad y observabilidad' },
    tone: 'acid',
    note: { en: 'Testing, monitoring, AI tooling', es: 'Pruebas, monitoreo, herramientas de IA' },
    skills: ['Pytest', 'Jest', 'Grafana', 'Claude Code / Cursor'],
    core: ['Pytest', 'Grafana'],
  },
]

export const experience = [
  {
    company: 'Zebrands',
    role: { en: 'Backend Engineer', es: 'Backend Engineer' },
    period: { en: 'Oct 2021 — Dec 2026', es: 'Oct 2021 — Dic 2026' },
    year: '2021',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'RabbitMQ', 'Palantir Foundry'],
    bullets: {
      en: [
        'Logistics integration lead: led the carrier integration microservice for México and Brasil (FedEx, Estafeta, TNT, JAMEF and others), automating 18,500+ packages/year, cutting manual errors by 40% and removing ≈ 420 manual work hours/month in Brasil during the first six months.',
        'Promotions and coupons: main author of the coupon service and most discount calculations for store and web sales, with FastAPI and PostgreSQL.',
        'E-commerce innovation: developed a 3D planner integrated with Planner Studio, live and converting within 13 days of launch and reaching 45,000+ cart additions in a year.',
        'System stability: helped build a scalable authentication system (33,000+ new users/year) and an internal reviews manager that replaced recurring manual work.',
        'Performance: optimized high-traffic APIs with FastAPI and Flask, using Celery and RabbitMQ for heavy asynchronous workloads during peak events like Buen Fin.',
        'AI-enhanced workflow: integrated Claude Code into the engineering cycle for rapid prototyping, automated documentation (ADRs) and system design, reducing planning time and accelerating delivery.',
        'Designed PostgreSQL, MariaDB and MongoDB databases and improved slow queries with Claude Code; containerized services with Docker and deployed them with ArgoCD.',
        'Used Grafana logs and alerts to find errors and slow endpoints, and built automated tests with Pytest and Jest.',
        'Worked on business logic and planning tools in Palantir Foundry to support B2B operations.',
      ],
      es: [
        'Líder de integración logística: lideré el microservicio de integración con paqueterías para México y Brasil (FedEx, Estafeta, TNT, JAMEF y otras), automatizando más de 18,500 paquetes/año, reduciendo 40% los errores manuales y eliminando ≈ 420 horas de trabajo manual/mes en Brasil durante los primeros seis meses.',
        'Promociones y cupones: autora principal del servicio de cupones y de la mayoría de los cálculos de descuento para ventas en tienda y web, con FastAPI y PostgreSQL.',
        'Innovación en e-commerce: desarrollé un planificador 3D integrado con Planner Studio, en producción y convirtiendo a los 13 días del lanzamiento, con más de 45,000 adiciones al carrito en un año.',
        'Estabilidad del sistema: participé en un sistema de autenticación escalable (33,000+ usuarios nuevos/año) y en un gestor interno de reseñas que reemplazó trabajo manual recurrente.',
        'Rendimiento: optimicé APIs de alto tráfico con FastAPI y Flask, usando Celery y RabbitMQ para cargas asíncronas pesadas en picos como el Buen Fin.',
        'Flujo asistido por IA: integré Claude Code al ciclo de ingeniería para prototipado rápido, documentación automatizada (ADRs) y diseño de sistemas, reduciendo el tiempo de planeación y acelerando la entrega.',
        'Diseñé bases de datos PostgreSQL, MariaDB y MongoDB y mejoré consultas lentas con Claude Code; contenericé servicios con Docker y los desplegué con ArgoCD.',
        'Usé los logs y alertas de Grafana para encontrar errores y endpoints lentos, y construí pruebas automatizadas con Pytest y Jest.',
        'Trabajé en lógica de negocio y herramientas de planeación en Palantir Foundry para soportar operaciones B2B.',
      ],
    },
  },
  {
    company: 'MO Credit Management Platform',
    role: { en: 'Backend Engineer', es: 'Backend Engineer' },
    period: { en: 'Feb 2021 — Oct 2021', es: 'Feb 2021 — Oct 2021' },
    year: '2021',
    tags: ['Django', 'PostgreSQL', 'Fintech', 'BEES · AB InBev'],
    bullets: {
      en: [
        'Developed the lending microservice used by BEES (AB InBev), focusing on credit processing and financial operations for small businesses.',
        'Implemented core business logic for credit verification and internal financial reporting.',
        'Ensured system reliability through unit testing and reproducible Docker environments.',
        'Managed PostgreSQL databases and worked with services running on AWS.',
      ],
      es: [
        'Desarrollé el microservicio de préstamos que usaba BEES (AB InBev), enfocado en procesamiento de crédito y operaciones financieras para pequeños negocios.',
        'Implementé la lógica de negocio para verificación de crédito y reportes financieros internos.',
        'Garanticé la confiabilidad del sistema con pruebas unitarias y entornos Docker reproducibles.',
        'Administré bases de datos PostgreSQL y trabajé con servicios que corrían en AWS.',
      ],
    },
  },
  {
    company: 'A&A Soluciones TIC',
    role: { en: 'Python Engineer', es: 'Ingeniera Python' },
    period: { en: 'Jun 2020 — Feb 2021', es: 'Jun 2020 — Feb 2021' },
    year: '2020',
    tags: ['Django', 'DRF', 'Fintech', 'Healthcare'],
    bullets: {
      en: [
        'Built backend functionality with Django and Django REST Framework for fintech and healthcare (Watoko).',
        'Part of the winning team at Avaya’s CPaaS Hackathon, with a virtual wallet solution.',
        'Implemented asynchronous processing with Celery and RabbitMQ, and maintained PostgreSQL databases.',
      ],
      es: [
        'Construí funcionalidad backend con Django y Django REST Framework para fintech y salud (Watoko).',
        'Parte del equipo ganador del Hackathon CPaaS de Avaya, con una solución de billetera virtual.',
        'Implementé procesamiento asíncrono con Celery y RabbitMQ, y mantuve bases de datos PostgreSQL.',
      ],
    },
  },
  {
    company: 'Robotec Colombia',
    role: { en: 'Embedded Developer', es: 'Desarrolladora de sistemas embebidos' },
    period: { en: 'Jan 2018 — Dec 2019', es: 'Ene 2018 — Dic 2019' },
    year: '2018',
    tags: ['C++', 'C#', 'Embedded', 'Biometrics'],
    bullets: {
      en: [
        'Developed firmware in C++ and C# for biometric devices used by government entities (IGAC, Council of State).',
        'Integrated HID SDKs for secure identity validation and hardware-software synchronization.',
        'Produced technical documentation and worked with SQL and SQLite databases.',
      ],
      es: [
        'Desarrollé firmware en C++ y C# para dispositivos biométricos usados por entidades del Estado (IGAC, Consejo de Estado).',
        'Integré SDKs de HID para validación segura de identidad y sincronización hardware-software.',
        'Elaboré documentación técnica y trabajé con bases de datos SQL y SQLite.',
      ],
    },
  },
]

export const brands = [
  { name: 'Luuna', niche: { en: 'Retail', es: 'Retail' }, country: { en: 'Mexico', es: 'México' }, url: 'https://luuna.mx', logo: './logos/luuna.svg' },
  { name: 'Luuna', niche: { en: 'Retail', es: 'Retail' }, country: { en: 'Brazil', es: 'Brasil' }, url: 'https://www.luuna.com.br', logo: './logos/luuna.svg' },
  { name: 'Nooz', niche: { en: 'Retail', es: 'Retail' }, country: { en: 'Mexico', es: 'México' }, url: 'https://nooz.mx', logo: './logos/nooz.png' },
  { name: 'Mappa', niche: { en: 'Retail', es: 'Retail' }, country: { en: 'Mexico', es: 'México' }, url: 'https://mappa.mx', logo: './logos/mappa.png' },
  { name: 'Mo', niche: { en: 'Fintech', es: 'Fintech' }, country: { en: 'Colombia', es: 'Colombia' }, url: 'https://www.wearemo.com', logo: './logos/mo.svg' },
  { name: 'Aiatic', niche: { en: 'Custom software development', es: 'Software a la medida' }, country: { en: 'Colombia', es: 'Colombia' }, url: 'https://aiatic.solutions', logo: './logos/aiatic.png' },
]

export const apis = [
  { name: 'FedEx', url: 'https://developer.fedex.com', logo: './logos/fedex.png', linkLabel: { en: 'Developer portal', es: 'Portal de desarrolladores' } },
  { name: 'Estafeta', url: 'https://wscatalogportal.estafeta.com/', logo: './logos/estafeta.svg', linkLabel: { en: 'API docs', es: 'Documentación de API' } },
  { name: 'Platinum Log', url: 'https://www.tpl.com.br/', logo: './logos/platinum.png', linkLabel: { en: 'Official site', es: 'Sitio oficial' } },
  { name: 'Yotpo', url: 'https://apidocs.yotpo.com/', logo: './logos/yotpo.svg', linkLabel: { en: 'API docs', es: 'Documentación de API' } },
  { name: 'Twilio', url: 'https://www.twilio.com/docs', logo: './logos/twilio.svg', linkLabel: { en: 'Developer docs', es: 'Documentación técnica' } },
  { name: 'Pandi Web', url: 'https://pandiweb.dk/', wordmark: 'Pandi Web', linkLabel: { en: 'Official site', es: 'Sitio oficial' } },
]

export const education = [
  {
    title: { en: 'Software Architecture Diploma', es: 'Diplomado en Arquitectura de Software' },
    org: 'Universidad de La Sabana',
    year: { en: 'Nov 2025', es: 'Nov 2025' },
  },
  {
    title: { en: "Bachelor's Degree in Mechatronics Engineering", es: 'Ingeniería Mecatrónica' },
    org: 'Universidad Piloto de Colombia',
    year: { en: '2012 — 2017', es: '2012 — 2017' },
  },
]

export const certifications = [
  {
    title: {
      en: 'Winning team — Avaya CPaaS Hackathon, virtual wallet solution (2020)',
      es: 'Equipo ganador — Hackathon CPaaS de Avaya, billetera virtual (2020)',
    },
    org: 'Avaya',
  },
  {
    title: {
      en: 'Second place — internal hackathon, reverse logistics platform for manufacturing (2023)',
      es: 'Segundo lugar — hackathon interno, plataforma de logística inversa para manufactura (2023)',
    },
    org: 'Zebrands',
  },
  {
    title: {
      en: 'Using Python to Interact with the Operating System',
      es: 'Using Python to Interact with the Operating System',
    },
    org: 'Google',
  },
  {
    title: { en: 'Crash Course on Python', es: 'Crash Course on Python' },
    org: 'Google',
  },
]

export const languages = [
  {
    name: { en: 'Spanish', es: 'Español' },
    level: { en: 'Native', es: 'Nativo' },
    value: 100,
  },
  {
    name: { en: 'English', es: 'Inglés' },
    level: {
      en: 'Professional working proficiency (B2)',
      es: 'Competencia profesional (B2)',
    },
    value: 80,
  },
  {
    name: { en: 'German', es: 'Alemán' },
    level: { en: 'Elementary (A2)', es: 'Básico (A2)' },
    value: 30,
  },
]

export const marquee = [
  'Python', 'FastAPI', 'Microservices', 'PostgreSQL', 'Celery',
  'RabbitMQ', 'Docker', 'TypeScript', 'Palantir Foundry', 'Grafana', 'ArgoCD',
  'Clean Architecture', 'AI-Assisted Development',
]
