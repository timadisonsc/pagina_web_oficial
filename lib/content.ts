/**
 * Única fuente de verdad del sitio.
 *
 * Todo el contenido editable (textos, imágenes, etapas, noticias y contacto)
 * vive aquí. Los datos que todavía no están confirmados se marcan con `TODO`.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type ValueIcon = "target" | "users" | "trophy" | "shield";

export type Value = {
  icon: ValueIcon;
  title: string;
  description: string;
};

export type Stage = {
  slug: "formacion" | "desarrollo" | "competencia";
  name: string;
  tag: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  whatsappMessage: string;
};

export type NewsItem = {
  slug: string;
  category: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  draft?: boolean;
};

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  orientation: "portrait" | "landscape";
};

export type SocialLinks = {
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  youtube: string | null;
};

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://madisonsc.io"
).replace(/\/$/, "");

export const site = {
  name: "Madison Sporting Club",
  shortName: "Madison SC",
  tagline: "Formamos deportistas. Construimos futuro.",
  description:
    "Madison Sporting Club: formación deportiva, fútbol, comunidad y desarrollo integral en Quito, Ecuador.",
  city: "Quito",
  country: "Ecuador",
  locale: "es-EC",
  url: siteUrl,
} as const;

export const contact = {
  whatsapp: {
    // TODO: reemplazar por el número oficial en formato internacional.
    number: "593900000000",
    display: "+593 9XX XXX XXX",
    baseMessage: "Hola Madison SC, quiero información sobre la academia.",
    isPlaceholder: true,
  },
  // TODO: dirección exacta del club.
  address: "Dirección pendiente de confirmar",
  city: "Quito, Ecuador",
  // TODO: horarios oficiales de atención y entrenamientos.
  schedule: "Horarios pendientes de confirmar",
  social: {
    instagram: "https://www.instagram.com/madisonsc_ec/",
    facebook: "https://www.facebook.com/Madisonsportingclub20/",
    tiktok: "https://www.tiktok.com/@madisonsc_ec",
    youtube: "https://www.youtube.com/channel/UCsJA7PIZqtSDATxdLXr5zGg",
  } satisfies SocialLinks,
} as const;

/** Construye un enlace de WhatsApp con el mensaje ya codificado. */
export function whatsappUrl(message: string = contact.whatsapp.baseMessage): string {
  const digits = contact.whatsapp.number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const images = {
  logo: "/images/madison-logo.png",
  og: "/images/og-image.jpg",
  hero: "/images/hero.jpg",
  heroMobile: "/images/hero-mobile.jpg",
  statement: "/images/statement.jpg",
  statementMobile: "/images/statement-mobile.jpg",
  club: "/images/club-identidad.jpg",
  clubMobile: "/images/club-identidad-mobile.jpg",
  clubHistory: "/images/club-historia.jpg",
  academia: "/images/academia-portada.jpg",
  academiaMobile: "/images/academia-portada-mobile.jpg",
  formacion: "/images/academia-formacion.jpg",
  desarrollo: "/images/academia-desarrollo.jpg",
  competencia: "/images/academia-competencia.jpg",
  noticiasHero: "/images/noticias-hero.jpg",
  noticiasHeroMobile: "/images/noticias-hero-mobile.jpg",
  galeriaHero: "/images/galeria-hero.jpg",
  galeriaHeroMobile: "/images/galeria-hero-mobile.jpg",
  contacto: "/images/contacto.jpg",
  contactoMobile: "/images/contacto-mobile.jpg",
} as const;

export const nav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "El club", href: "/club" },
  { label: "Academia", href: "/academia" },
  { label: "Noticias", href: "/noticias" },
  { label: "Galería", href: "/galeria" },
  { label: "Contacto", href: "/contacto" },
];

export const hero = {
  eyebrow: "Quito · Ecuador · Pasión por el fútbol",
  title: "EL FUTURO|SE JUEGA *HOY.*",
  intro:
    "Formamos deportistas. Construimos futuro. Vivimos el fútbol con pasión, disciplina y equipo.",
  primaryCta: { label: "Descubre la academia", href: "/academia" },
  secondaryCta: { label: "Conoce Madison", href: "/club" },
} as const;

export const pages = {
  club: {
    index: "01",
    eyebrow: "El club",
    title: "MÁS QUE|UN *CLUB.*",
    intro:
      "Una comunidad que comparte el fútbol como herramienta de crecimiento, identidad y futuro.",
  },
  academia: {
    index: "02",
    eyebrow: "Academia",
    title: "CRECE EN|LA *CANCHA.*",
    intro:
      "Un camino formativo por etapas, con objetivos claros y acompañamiento cercano.",
  },
  noticias: {
    index: "03",
    eyebrow: "Actualidad",
    title: "VIVE EL *CLUB.*",
    intro:
      "Historias, novedades y momentos que se viven dentro y fuera de la cancha.",
  },
  galeria: {
    index: "04",
    eyebrow: "Momentos Madison",
    title: "EN *ACCIÓN.*",
    intro:
      "La pasión se vive en cada entrenamiento, en cada partido y en cada encuentro del equipo.",
  },
  contacto: {
    index: "05",
    eyebrow: "Contacto",
    title: "*HABLEMOS.*",
    intro:
      "Escríbenos por WhatsApp y te respondemos directamente para conocer la academia o sumarte al club.",
  },
} as const;

export const tickerWords = [
  "Pasión",
  "Disciplina",
  "Identidad",
  "Trabajo en equipo",
  "Futuro",
];

export const values: Value[] = [
  {
    icon: "target",
    title: "Disciplina",
    description: "El compromiso diario nos impulsa a dar lo mejor.",
  },
  {
    icon: "users",
    title: "Comunidad",
    description: "Crecemos cuando jugamos y avanzamos juntos.",
  },
  {
    icon: "trophy",
    title: "Superación",
    description: "Buscamos aprender, mejorar y superar desafíos.",
  },
  {
    icon: "shield",
    title: "Identidad",
    description: "Representamos nuestros colores con orgullo.",
  },
];

export const club = {
  overline: "Más que un club",
  title: "EL FÚTBOL NOS|UNE. *EL FUTURO*|NOS INSPIRA.",
  lead: "En Madison SC creemos que cada entrenamiento es una oportunidad para crecer.",
  paragraphs: [
    "Promovemos una formación deportiva donde el esfuerzo, el respeto y el trabajo en equipo acompañan cada paso dentro y fuera de la cancha.",
    "Nuestra comunidad reúne a deportistas, familias y cuerpo técnico alrededor de una misma idea: el deporte transforma personas.",
  ],
  // TODO: completar con la historia y los datos oficiales del club.
  history:
    "La historia de Madison SC se está construyendo cada temporada. Aquí compartiremos los hitos, los equipos y las personas que hacen posible el proyecto.",
  mission:
    "Formar deportistas íntegros a través del fútbol, impulsando hábitos, valores y confianza dentro y fuera de la cancha.",
  vision:
    "Ser un referente de formación deportiva en Quito, reconocido por su comunidad, su identidad y su compromiso con el desarrollo de sus jugadores.",
  commitments: [
    "Entrenamientos planificados y progresivos",
    "Acompañamiento cercano a cada deportista",
    "Ambiente seguro, respetuoso e inclusivo",
    "Vínculo activo con las familias",
  ],
} as const;

export const academia = {
  overline: "Formación deportiva",
  title: "CRECE EN|LA *CANCHA.*",
  lead: "Cada jugador tiene su propio camino.",
  paragraphs: [
    "En Madison SC impulsamos el desarrollo deportivo a través de experiencias que inspiran, enseñan y fortalecen.",
    "Trabajamos por etapas para que cada deportista avance a su ritmo, con objetivos claros y disfrutando del juego.",
  ],
  method: [
    {
      title: "Técnica",
      description: "Fundamentos, control y confianza con el balón.",
    },
    {
      title: "Inteligencia de juego",
      description: "Lectura del juego, toma de decisiones y trabajo en equipo.",
    },
    {
      title: "Preparación física",
      description: "Movimiento, coordinación y hábitos saludables.",
    },
    {
      title: "Valores",
      description: "Disciplina, respeto, esfuerzo y sentido de pertenencia.",
    },
  ],
} as const;

export const stages: Stage[] = [
  {
    slug: "formacion",
    name: "Formación",
    tag: "Primeros pasos",
    summary:
      "Aprender las bases del fútbol en un entorno positivo, dinámico y formativo.",
    description:
      "Una etapa pensada para descubrir el juego, construir confianza y disfrutar del fútbol en equipo. El foco está en los fundamentos, la coordinación y los hábitos.",
    image: images.formacion,
    imageAlt:
      "Jugadores de Madison SC practicando en círculo durante un entrenamiento.",
    bullets: [
      "Iniciación deportiva",
      "Fundamentos técnicos",
      "Juego y diversión",
      "Hábitos y valores",
    ],
    whatsappMessage:
      "Hola Madison SC, quiero información sobre la etapa de Formación.",
  },
  {
    slug: "desarrollo",
    name: "Desarrollo",
    tag: "Evolución",
    summary:
      "Potenciamos habilidades, inteligencia de juego y confianza dentro de la cancha.",
    description:
      "Cada deportista profundiza su técnica y amplía su lectura del juego. Se trabaja la toma de decisiones, la intensidad y la autonomía dentro del campo.",
    image: images.desarrollo,
    imageAlt:
      "Jugador de Madison SC controlando el balón durante una sesión de entrenamiento.",
    bullets: [
      "Técnica y crecimiento",
      "Inteligencia de juego",
      "Confianza individual",
      "Juego colectivo",
    ],
    whatsappMessage:
      "Hola Madison SC, quiero información sobre la etapa de Desarrollo.",
  },
  {
    slug: "competencia",
    name: "Competencia",
    tag: "Desafío",
    summary:
      "Preparamos deportistas para competir con disciplina, carácter y juego en equipo.",
    description:
      "La etapa de mayor exigencia: preparación para competir, mantener la concentración y representar los colores del club con orgullo y responsabilidad.",
    image: images.competencia,
    imageAlt:
      "Jugador de Madison SC preparándose para competir en la cancha.",
    bullets: [
      "Alto compromiso",
      "Preparación para competir",
      "Carácter y disciplina",
      "Representar al club",
    ],
    whatsappMessage:
      "Hola Madison SC, quiero información sobre la etapa de Competencia.",
  },
];

export const statements = {
  overline: "No solo jugamos para ganar",
  quote: "NO SOLO JUGAMOS|PARA *GANAR.*|JUGAMOS PARA CRECER.",
  caption: "Madison Sporting Club · Quito",
} as const;

export const news: NewsItem[] = [
  {
    slug: "pasion-por-el-futbol",
    category: "Club",
    dateLabel: "Actualidad",
    title: "La pasión por el fútbol nos mueve",
    excerpt:
      "Conoce la identidad, los valores y el compromiso que impulsan a Madison SC.",
    image: "/images/noticia-01.jpg",
    imageAlt:
      "Equipo de Madison SC reunido en la cancha antes de entrenar.",
    body: [
      "En Madison SC el fútbol es el punto de encuentro. Cada semana, jugadores, familias y cuerpo técnico comparten entrenamientos, partidos y conversaciones que fortalecen la comunidad.",
      "La identidad del club se construye con disciplina, respeto y trabajo en equipo. Esos valores acompañan a los deportistas dentro y fuera de la cancha.",
      "Este espacio reúne las historias y novedades del club. Pronto compartiremos más detalles sobre la temporada, los equipos y las actividades abiertas a la comunidad.",
    ],
    draft: true,
  },
  {
    slug: "cada-entrenamiento-cuenta",
    category: "Academia",
    dateLabel: "Formación",
    title: "Cada entrenamiento cuenta",
    excerpt:
      "Un espacio para aprender, crecer y disfrutar el fútbol en equipo.",
    image: "/images/noticia-02.jpg",
    imageAlt:
      "Entrenador de Madison SC explicando una consigna a sus jugadores.",
    body: [
      "La formación deportiva avanza sesión a sesión. En cada entrenamiento se trabaja la técnica, la lectura del juego y la confianza individual, siempre con el equipo como referencia.",
      "El objetivo no es solo mejorar con el balón: también se busca formar hábitos, respeto y capacidad para resolver situaciones bajo presión.",
      "Las etapas de Formación, Desarrollo y Competencia permiten que cada deportista avance a su ritmo, con objetivos claros y acompañamiento cercano.",
    ],
    draft: true,
  },
  {
    slug: "un-club-que-se-construye-juntos",
    category: "Comunidad",
    dateLabel: "Nuestro equipo",
    title: "Un club que se construye juntos",
    excerpt:
      "Familias, deportistas y cuerpo técnico forman parte de una misma comunidad.",
    image: "/images/noticia-03.jpg",
    imageAlt:
      "Jugadores de Madison SC caminando juntos en la cancha.",
    body: [
      "Madison SC es más que un equipo: es una comunidad que comparte el fútbol como herramienta de crecimiento. Las familias son parte fundamental de ese proceso.",
      "Acompañar, escuchar y celebrar los avances son gestos que sostienen el proyecto. La comunidad se construye en cada entrenamiento y en cada encuentro.",
      "Pronto habrá más espacios para compartir: actividades, jornadas y novedades para quienes forman parte del club.",
    ],
    draft: true,
  },
];

export const gallery: GalleryItem[] = [
  {
    src: "/images/galeria-01.jpg",
    alt: "Jugador de Madison SC concentrado antes de un entrenamiento.",
    caption: "Concentración",
    orientation: "portrait",
  },
  {
    src: "/images/galeria-02.jpg",
    alt: "Jugadores de Madison SC caminando juntos en la cancha.",
    caption: "Comunidad",
    orientation: "portrait",
  },
  {
    src: "/images/galeria-03.jpg",
    alt: "Entrenamiento en círculo del equipo Madison SC.",
    caption: "Entrenamiento",
    orientation: "portrait",
  },
  {
    src: "/images/galeria-04.jpg",
    alt: "Cuerpo técnico y jugadores de Madison SC reunidos en la cancha.",
    caption: "Equipo",
    orientation: "portrait",
  },
  {
    src: "/images/galeria-05.jpg",
    alt: "Equipo de Madison SC reunido al atardecer.",
    caption: "Unidad",
    orientation: "portrait",
  },
  {
    src: "/images/galeria-06.jpg",
    alt: "Equipo de Madison SC jugando en la calle con la ciudad de fondo.",
    caption: "Pasión",
    orientation: "landscape",
  },
  {
    src: "/images/galeria-07.jpg",
    alt: "Entrenador de Madison SC dando indicaciones a sus jugadores.",
    caption: "Formación",
    orientation: "portrait",
  },
  {
    src: "/images/galeria-08.jpg",
    alt: "Jugador de Madison SC controlando el balón en la cancha.",
    caption: "Juego",
    orientation: "portrait",
  },
];

export const contactPage = {
  overline: "El siguiente paso es tuyo",
  title: "*HABLEMOS.*",
  intro:
    "¿Quieres conocer la academia, sumarte al club o resolver una duda? Escríbenos por WhatsApp y te respondemos directamente.",
  whatsappMessage:
    "Hola Madison SC, quiero conocer más sobre el club y la academia.",
  whatsappCta: "Hablemos por WhatsApp",
  steps: [
    "Elige el motivo de tu mensaje.",
    "Te respondemos por WhatsApp.",
    "Coordinamos el siguiente paso.",
  ],
} as const;

export type ClubContent = typeof club;
export type AcademiaContent = typeof academia;
export type ContactPageContent = typeof contactPage;
