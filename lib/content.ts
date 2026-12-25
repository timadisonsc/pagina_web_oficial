/**
 * Única fuente de verdad del sitio.
 *
 * Todo el contenido editable (textos, imágenes, etapas, inversión y contacto)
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
  tagline: "Formamos jugadores. Formamos personas.",
  description:
    "Academia de fútbol para categorías 11-16 años en Quito Norte: formación técnica, táctica, física y en valores. Madison Sporting Club.",
  city: "Quito",
  country: "Ecuador",
  locale: "es-EC",
  url: siteUrl,
} as const;

export const contact = {
  whatsapp: {
    number: "593980865470",
    display: "+593 98 086 5470",
    baseMessage: "Hola Madison SC, quiero información sobre la academia (categorías 11-16 años).",
  },
  address: "Quito Norte, Cancha México",
  city: "Quito, Ecuador",
  // TODO: horarios de atención de oficina o secretaría, si los hay.
  schedule: "Lunes, martes y viernes · 3:00 a 4:00 pm",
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
  galeriaHero: "/images/galeria-hero.jpg",
  galeriaHeroMobile: "/images/galeria-hero-mobile.jpg",
  contacto: "/images/contacto.jpg",
  contactoMobile: "/images/contacto-mobile.jpg",
} as const;

export const nav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "El club", href: "/club" },
  { label: "Academia", href: "/academia" },
  { label: "Galería", href: "/galeria" },
  { label: "Contacto", href: "/contacto" },
];

export const hero = {
  eyebrow: "Quito Norte · Categorías 11-16 años",
  title: "EL FUTURO|SE JUEGA *HOY.*",
  intro:
    "Formación futbolística integral: técnica, táctica, preparación física y valores humanos para jugadores de 11 a 16 años.",
  primaryCta: { label: "Descubre la academia", href: "/academia" },
  secondaryCta: { label: "Conoce Madison", href: "/club" },
} as const;

export const pages = {
  club: {
    index: "01",
    eyebrow: "El club",
    title: "MÁS QUE|UN *CLUB.*",
    intro:
      "Una escuela, un proceso y una proyección: formamos jugadores y formamos personas.",
  },
  academia: {
    index: "02",
    eyebrow: "Academia · 11-16 años",
    title: "CRECE EN|LA *CANCHA.*",
    intro:
      "Entrenamiento planificado, competencia y una experiencia completa de formación.",
  },
  galeria: {
    index: "03",
    eyebrow: "Momentos Madison",
    title: "EN *ACCIÓN.*",
    intro:
      "La pasión se vive en cada entrenamiento, en cada partido y en cada encuentro del equipo.",
  },
  contacto: {
    index: "04",
    eyebrow: "Contacto",
    title: "*HABLEMOS.*",
    intro:
      "Escríbenos por WhatsApp y te respondemos directamente para conocer la academia o sumarte al club.",
  },
} as const;

export const tickerWords = [
  "Técnica",
  "Táctica",
  "Preparación física",
  "Valores humanos",
  "Disciplina",
  "Proyección",
];

export const values: Value[] = [
  {
    icon: "shield",
    title: "Respeto",
    description:
      "Reglas del juego, compañeros, rivales, árbitros, entrenadores e instalaciones.",
  },
  {
    icon: "target",
    title: "Disciplina",
    description: "Puntualidad, constancia, preparación, nutrición y descanso.",
  },
  {
    icon: "trophy",
    title: "Compromiso",
    description:
      "Entrega en cada sesión, lealtad al equipo y responsabilidad con el proceso.",
  },
  {
    icon: "users",
    title: "Humanidad",
    description:
      "Empatía, compañerismo, humildad, resiliencia y sentido de pertenencia.",
  },
];

export const club = {
  overline: "¿Qué es Madison S.C.?",
  title: "UNA *ESCUELA.*|UN PROCESO.|UNA *PROYECCIÓN.*",
  lead: "Una escuela, un proceso, una proyección.",
  paragraphs: [
    "Madison S.C. nace con el propósito de brindar una formación futbolística integral y de alto valor formativo, combinando Técnica, Táctica, Preparación Física y Valores Humanos.",
    "Nuestro proyecto busca desarrollar jugadores dentro de un entorno seguro, disciplinado y competitivo, con una visión de crecimiento hacia nuestras divisiones formativas y el futuro rendimiento del club.",
  ],
  quote:
    "El jugador es valorado como persona antes que como un resultado en la tabla",
  mission: {
    label: "Formar Jugadores. Formar Personas",
    paragraphs: [
      "Impartir un entrenamiento futbolístico integral y de alto valor formativo, combinando la enseñanza técnica, táctica y física con valores humanos, disciplina y carácter competitivo.",
      "Trabajamos para que cada jugador pueda desarrollarse en un entorno seguro, disciplinado y competitivo, con una visión de crecimiento hacia mayores niveles de rendimiento deportivo y el futuro del club.",
    ],
  },
  vision: {
    label: "Construir una cantera",
    paragraphs: [
      "La visión de Madison S.C. es consolidarse como una academia formativa referente a nivel local y nacional, reconocida por su excelencia metodológica y su modelo de desarrollo deportivo integral.",
    ],
  },
  commitments: [
    "Entorno seguro, disciplinado y competitivo",
    "Formación técnica, táctica y física",
    "Valores humanos y carácter competitivo",
    "Crecimiento hacia divisiones formativas y el club",
  ],
} as const;

export const pathway = {
  overline: "Una escuela · un proceso · una proyección",
  title: "DE LA *ESCUELA*|A LA *PROYECCIÓN.*",
  steps: [
    "Escuela de fútbol",
    "Desarrollo formativo",
    "Competencia",
    "Divisiones formativas",
    "Proyección deportiva",
  ],
  quote: "Formamos hoy al jugador que mañana puede representar a Madison S.C.",
} as const;

export const facts = [
  { label: "Categorías", value: "11-16 años" },
  { label: "Días de entrenamiento", value: "Lunes, martes y viernes · 3:00 a 4:00 pm" },
  { label: "Lugar", value: "Quito Norte · Cancha México" },
] as const;

export const academia = {
  overline: "Categorías 11-16 años",
  title: "CRECE EN|LA *CANCHA.*",
  lead: "Cada sesión tiene un propósito.",
  paragraphs: [
    "Madison S.C. nace con el propósito de brindar una formación futbolística integral y de alto valor formativo combinando técnica, táctica, preparación física y valores humanos.",
    "Más que decir «entrenamos dos veces por semana», cada sesión está planificada para desarrollar jugadores en un entorno seguro, disciplinado y competitivo.",
  ],
  method: [
    {
      title: "Entrenamiento Planificado",
      description: "Sesiones adaptadas por categoría e intensidad.",
    },
    {
      title: "Desarrollo Técnico y Táctico",
      description: "Trabajo progresivo orientado a la comprensión del juego.",
    },
    {
      title: "Preparación Física",
      description: "Coordinación, velocidad, resistencia y prevención.",
    },
    {
      title: "Juego y Competencia",
      description: "Aplicación de los aprendizajes en situaciones reales.",
    },
  ],
} as const;

export const experience = {
  overline: "Experiencia completa de formación",
  title: "MÁS QUE|*ENTRENAMIENTO.*",
  lead: "Tu hijo no solo viene a entrenar. Viene a formar parte de Madison S.C.",
  items: [
    {
      title: "Entrenamientos planificados",
      description:
        "Desarrollo técnico, táctico y físico adaptado al proceso formativo.",
    },
    {
      title: "Indumentaria oficial",
      description: "Uniforme de juego y uniforme de calentamiento.",
    },
    {
      title: "Competencia",
      description:
        "Participación en torneos semestrales para los alumnos de la academia, según división.",
    },
    {
      title: "Protección",
      description:
        "Ficha médica, documentación correspondiente y cobertura general para accidentes dentro de la cancha según el esquema del proyecto.",
    },
    {
      title: "Gimnasio",
      description:
        "Fortalecimiento físico y preparación integral para un mejor rendimiento.",
    },
  ],
  quote: "Tu hijo no solo viene a entrenar. Viene a formar parte de Madison S.C.",
} as const;

export const investment = {
  overline: "Inversión · Plan Semestral",
  title: "UNA INVERSIÓN EN|SU PRESENTE,|UN *GRAN FUTURO.*",
  enrollment: { amount: "$80", detail: "Matrícula · pago único semestral" },
  monthly: { amount: "$25", detail: "Mensualidad · cada mes durante 6 meses" },
  includesTitle: "¿Qué incluye?",
  includes: [
    "Uniforme completo (camiseta, short y medias)",
    "Uniforme de calentamiento (chándal oficial)",
    "Kit de bienvenida (mochila, toma todo y llavero)",
    "Torneo (participación semestral en torneos para los alumnos de la academia, según división)",
    "Diploma y reconocimiento (certificado semestral, reconocimientos y celebración de grado)",
    "Entrenamientos (sesiones planificadas por categoría e intensidad)",
    "Material deportivo (balones, conos, petos y más)",
    "Entorno seguro (ficha médica, documentación correspondiente y cobertura general para accidentes dentro de la cancha según el esquema del proyecto)",
  ],
  quote: "Todo lo que necesita para crecer como jugador y como persona",
  ctaMessage:
    "Hola Madison SC, quiero información sobre el Plan Semestral de la academia (categorías 11-16 años).",
} as const;

export const stages: Stage[] = [
  {
    slug: "formacion",
    name: "Formación",
    tag: "11-16 años · Base",
    summary:
      "Construir las bases técnicas y los hábitos en un entorno seguro y formativo.",
    description:
      "Una etapa para consolidar fundamentos, coordinación y comprensión del juego, siempre con los valores humanos como eje del proceso.",
    image: images.formacion,
    imageAlt:
      "Jugadores de Madison SC practicando en círculo durante un entrenamiento.",
    bullets: [
      "Fundamentos técnicos y tácticos",
      "Coordinación y preparación física",
      "Valores humanos y convivencia",
      "Juego y comprensión del juego",
    ],
    whatsappMessage:
      "Hola Madison SC, quiero información sobre la etapa de Formación (categorías 11-16 años).",
  },
  {
    slug: "desarrollo",
    name: "Desarrollo",
    tag: "11-16 años · Progresión",
    summary:
      "Trabajo progresivo orientado a la comprensión del juego y al crecimiento individual.",
    description:
      "Cada deportista profundiza su técnica, fortalece su preparación física y amplía su toma de decisiones dentro del campo.",
    image: images.desarrollo,
    imageAlt:
      "Jugador de Madison SC controlando el balón durante una sesión de entrenamiento.",
    bullets: [
      "Técnica y táctica progresivas",
      "Preparación física y prevención",
      "Toma de decisiones",
      "Juego colectivo",
    ],
    whatsappMessage:
      "Hola Madison SC, quiero información sobre la etapa de Desarrollo (categorías 11-16 años).",
  },
  {
    slug: "competencia",
    name: "Competencia",
    tag: "11-16 años · Torneos",
    summary:
      "Aplicación de los aprendizajes en torneos semestrales y situaciones reales de juego.",
    description:
      "La etapa de mayor exigencia: competir con disciplina y carácter, representar al club y proyectarse hacia las divisiones formativas.",
    image: images.competencia,
    imageAlt:
      "Jugador de Madison SC preparándose para competir en la cancha.",
    bullets: [
      "Torneos semestrales según división",
      "Carácter competitivo y disciplina",
      "Fortalecimiento en gimnasio",
      "Proyección a divisiones formativas",
    ],
    whatsappMessage:
      "Hola Madison SC, quiero información sobre la etapa de Competencia (categorías 11-16 años).",
  },
];

export const statements = {
  overline: "Formar jugadores, formar personas",
  quote: "EL JUGADOR ES|*PERSONA* ANTES QUE|UN *RESULTADO.*",
  caption: "Madison Sporting Club · Quito Norte",
} as const;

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
    "¿Quieres inscribir a tu hijo en la academia (11-16 años) o resolver una duda? Escríbenos por WhatsApp y te respondemos directamente.",
  whatsappMessage:
    "Hola Madison SC, quiero información sobre la academia (categorías 11-16 años).",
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
