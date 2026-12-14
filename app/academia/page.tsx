import type { Metadata } from "next";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { StageCard } from "@/components/StageCard";
import { academia, images, pages, site, stages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Academia",
  description:
    "Formación deportiva por etapas en Madison Sporting Club: Formación, Desarrollo y Competencia.",
  alternates: { canonical: "/academia" },
  openGraph: {
    url: "/academia",
    title: `Academia | ${site.name}`,
    description:
      "Un camino formativo por etapas, con objetivos claros y acompañamiento cercano.",
    images: [{ url: images.academia, width: 1080, height: 810, alt: site.name }],
  },
};

export default function AcademiaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <ResponsivePicture
            desktopSrc={images.academia}
            mobileSrc={images.academiaMobile}
            alt="Entrenador de Madison SC reunido con sus jugadores en la cancha"
            priority
            desktopSizes="100vw"
            mobileSizes="130vw"
          />
        </div>
        <div className="page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {pages.academia.index} / {pages.academia.eyebrow}
          </p>
          <AccentTitle text={pages.academia.title} as="h1" />
          <p>{pages.academia.intro}</p>
        </div>
      </section>

      <section className="section academia-intro">
        <SectionKicker index="01" label="Nuestro método" />
        <div className="intro-grid">
          <Reveal>
            <p className="overline">{academia.overline}</p>
            <AccentTitle text="UN CAMINO|PARA *CRECER.*" />
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="lead">{academia.lead}</p>
            {academia.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <div className="method-grid">
          {academia.method.map((item, index) => (
            <Reveal className="method-card" key={item.title} delay={index * 0.06}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section stages-section">
        <SectionKicker index="02" label="Etapas de formación" />
        <div className="section-heading">
          <div>
            <p className="overline">Cada jugador tiene su propio camino</p>
            <AccentTitle text="TRES *ETAPAS.*" />
          </div>
        </div>

        <div className="stages-list">
          {stages.map((stage, index) => (
            <StageCard
              key={stage.slug}
              stage={stage}
              index={index}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </section>

      <ContactCta
        title="¿EMPEZAMOS|A *ENTRENAR?*"
        message="Hola Madison SC, quiero información para empezar en la academia."
      />
    </>
  );
}
