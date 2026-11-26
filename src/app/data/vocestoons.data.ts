export interface NavLinkItem {
  id: string;
  label: string;
}

export interface HeroPoster {
  title: string;
  tag: string;
  img: string;
  alt: string;
  lazy?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: 'casting' | 'direction' | 'production';
  delayClass: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'contact' | 'start' | 'deliver';
  delayClass: string;
}

export interface BoothHighlight {
  badge: string;
  title: string;
  description: string;
  img: string;
  alt: string;
  objectPosition: 'center' | 'top';
  delayClass: string;
}

export interface ClientProject {
  studio: string;
  work: string;
  badge: string;
  cardBadge: string;
  img: string;
  alt: string;
  desc: string;
  descHtml: string;
  objectPosition: 'top' | 'center';
  delayClass: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'quienes-somos', label: 'Quiénes somos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'como-funciona', label: '¿Cómo funciona?' },
  { id: 'que-obtendras', label: 'En el estudio' },
  { id: 'clientes', label: 'Clientes' },
];

export const HERO_POSTERS: HeroPoster[] = [
  {
    title: 'Nahuel y el Libro Mágico',
    tag: 'Largometraje · Selección Annecy',
    img: '/img/nahuelyellibromagico.webp',
    alt: 'Póster de Nahuel y el Libro Mágico',
  },
  {
    title: 'Golpea Duro Hara',
    tag: 'Serie · MAX y Cartoon Network',
    img: '/img/golpeadurohara.webp',
    alt: 'Póster de Golpea Duro Hara',
  },
  {
    title: '¡Vamos Mandy!',
    tag: 'Serie · MAX y Cartoon Network',
    img: '/img/vamos-mandy-card.jpg',
    alt: 'Póster de ¡Vamos Mandy!',
  },
  {
    title: 'Boca Sucia',
    tag: 'Serie · CNTV y NTV',
    img: '/img/bocasucia.jpeg',
    alt: 'Póster de Boca Sucia',
    lazy: true,
  },
  {
    title: 'Las Aventuras de Mampato',
    tag: 'Serie · Animenta',
    img: '/img/mampato-card.jpg',
    alt: 'Póster de Las Aventuras de Mampato',
    lazy: true,
  },
  {
    title: 'Kima & Amik',
    tag: 'Animación · En producción',
    img: '/img/kima6amik.jpg',
    alt: 'Póster de Kima & Amik',
    lazy: true,
  },
];

export const MARQUEE_TITLES: string[] = [
  'Nahuel y el Libro Mágico',
  'Golpea Duro Hara',
  '¡Vamos Mandy!',
  'Boca Sucia',
  'Las Aventuras de Mampato',
  'Alonso y Cachudito',
  'Tata Miguel',
  'Kima & Amik',
  'Personas Cetáceas',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Casting',
    description:
      'Sabemos que en el mundo de la animación el tiempo es oro, por eso haremos un casting de voces por ti.',
    tags: ['Búsqueda de elenco', 'Pruebas de voz'],
    icon: 'casting',
    delayClass: 'reveal-delay-1',
  },
  {
    number: '02',
    title: 'Dirección',
    description:
      'Nos encargamos que tus animaciones tengan voces y actuaciones con un resultado profesional y alineado a tu visión.',
    tags: ['Actuación vocal', 'Dirección de sesión'],
    icon: 'direction',
    delayClass: 'reveal-delay-2',
  },
  {
    number: '03',
    title: 'Producción',
    description:
      'Coordinamos grabaciones presenciales o remotas, y gestionamos todo el talento involucrado.',
    tags: ['Presencial y remoto', 'Gestión de elenco'],
    icon: 'production',
    delayClass: 'reveal-delay-3',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Contáctanos',
    description:
      'Llena nuestro formulario y cuéntanos sobre las necesidades de tu proyecto animado. Te responderemos contándote cómo podemos ayudarte y coordinaremos contigo el presupuesto.',
    icon: 'contact',
    delayClass: 'reveal-delay-1',
  },
  {
    number: '02',
    title: 'Empezamos',
    description:
      'Evaluaremos tu proyecto, realizaremos un casting y nos encargaremos de administrar y producir por ti.',
    icon: 'start',
    delayClass: 'reveal-delay-2',
  },
  {
    number: '03',
    title: 'Concretamos',
    description:
      'Una vez aprobado, comenzamos las grabaciones y te entregamos las voces en un plazo acordado previamente.',
    icon: 'deliver',
    delayClass: 'reveal-delay-3',
  },
];

export const BOOTH_HIGHLIGHTS: BoothHighlight[] = [
  {
    badge: 'Dirección vocal',
    title: 'La voz que guía',
    description:
      'La voz es el corazón de la animación. Le da vida, emoción y dirección a cada personaje. Con nuestra dirección experta, nos aseguramos de que cada actuación vocal añada color, profundidad y un toque especial a la experiencia visual.',
    img: '/img/studio.webp',
    alt: 'Micrófono y guion en cabina de grabación',
    objectPosition: 'center',
    delayClass: 'reveal-delay-1',
  },
  {
    badge: 'Ambiente creativo',
    title: 'Creando la interpretación',
    description:
      'Sabemos lo importante que es que los artistas se sientan cómodos y concentrados para lograr su mejor interpretación. Nos encargamos de crear un ambiente colaborativo, permitiendo la improvisación y el estilo propio, mientras se mantienen fieles a la esencia de cada personaje.',
    img: '/img/record.webp',
    alt: 'Sesión de grabación con ondas de audio y guion en estudio',
    objectPosition: 'center',
    delayClass: 'reveal-delay-2',
  },
  {
    badge: 'Sesiones en conjunto',
    title: 'El valor de grabar juntos',
    description:
      'Ya sea grabando en conjunto o individualmente, siempre priorizamos la interacción y creatividad de nuestros talentos. Las grabaciones en conjunto fomentan la improvisación y ayudan a lograr interpretaciones más auténticas y naturales.',
    img: '/img/staff.webp',
    alt: 'Equipo y elenco de actores de voz en el estudio',
    objectPosition: 'top',
    delayClass: 'reveal-delay-3',
  },
];

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    studio: 'Marmota Studio',
    work: 'Golpea Duro Hara · Personas Cetáceas · Lulo',
    badge: 'MAX · Cartoon Network · YouTube',
    cardBadge: 'MAX · Cartoon Network',
    img: '/img/golpeadurohara.webp',
    alt: 'Golpea Duro Hara - Marmota Studio',
    desc: 'Estudio independiente creado el 2012 con obras en plataformas como MAX, Cartoon Network y YouTube. Destacan Golpea Duro Hara, Personas Cetáceas y Lulo.',
    descHtml:
      'Estudio independiente creado el 2012 con obras en plataformas como MAX, Cartoon Network y YouTube. Destacan <em>Golpea Duro Hara</em>, <em>Personas Cetáceas</em> y <em>Lulo</em>.',
    objectPosition: 'top',
    delayClass: '',
  },
  {
    studio: 'Morrón Estudio',
    work: '¡Vamos Mandy!',
    badge: 'MAX · Cartoon Network',
    cardBadge: 'MAX · Cartoon Network',
    img: '/img/vamosmandy.webp',
    alt: 'Vamos Mandy - Morrón Estudio',
    desc: 'Estudio de animación chileno con obras en plataformas Max y Cartoon Network. Creadores de ¡Vamos Mandy!',
    descHtml:
      'Estudio de animación chileno con obras en plataformas Max y Cartoon Network. Creadores de <em>¡Vamos Mandy!</em>',
    objectPosition: 'top',
    delayClass: 'reveal-delay-1',
  },
  {
    studio: 'Animenta',
    work: 'Las Aventuras de Mampato',
    badge: 'Serie animada',
    cardBadge: 'Serie animada',
    img: '/img/mampato-card.jpg',
    alt: 'Las Aventuras de Mampato - Animenta',
    desc: 'Estudio encargado de llevar a la pantalla la adaptación de los cómics del mítico Mampato y su compañero Ogú.',
    descHtml:
      'Estudio encargado de llevar a la pantalla la adaptación de los cómics del mítico <em>Mampato</em> y su compañero <em>Ogú</em>.',
    objectPosition: 'top',
    delayClass: 'reveal-delay-2',
  },
  {
    studio: 'Hera Management',
    work: 'Boca Sucia',
    badge: 'CNTV · NTV · Chilemonos',
    cardBadge: 'CNTV · NTV',
    img: '/img/bocasucia.jpeg',
    alt: 'Boca Sucia - Hera Management',
    desc: 'Productora chilena a cargo de producir la serie Boca Sucia para el CNTV y NTV, selección oficial Chilemonos.',
    descHtml:
      'Productora chilena a cargo de producir la serie <em>Boca Sucia</em> para el CNTV.',
    objectPosition: 'center',
    delayClass: '',
  },
  {
    studio: 'Gecko Animation',
    work: 'Alonso y Cachudito · Perrito Galáctico',
    badge: 'Animación 3D',
    cardBadge: 'Animación 3D',
    img: '/img/alonso-y-cachudito-card.jpeg',
    alt: 'Alonso y Cachudito - Gecko Animation',
    desc: 'Estudio chileno creador de Perrito Galáctico, Alonso y Cachudito, entre otras producciones animadas.',
    descHtml:
      'Estudio chileno creador de <em>Perrito Galáctico</em>, <em>Alonso y Cachudito</em>, entre otros.',
    objectPosition: 'center',
    delayClass: 'reveal-delay-1',
  },
  {
    studio: 'Llolleo Producciones',
    work: 'Tata Miguel',
    badge: 'Largometraje',
    cardBadge: 'Largometraje',
    img: '/img/tatamiguel.jpg',
    alt: 'Tata Miguel - Llolleo Producciones',
    desc: 'Estudio de animación encargado del largometraje Tata Miguel.',
    descHtml: 'Estudio de animación encargado del largometraje <em>Tata Miguel</em>.',
    objectPosition: 'center',
    delayClass: 'reveal-delay-2',
  },
];
