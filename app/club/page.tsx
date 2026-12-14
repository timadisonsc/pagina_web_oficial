import type { Metadata } from "next";
import Image from "next/image";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { ValueCard } from "@/components/ValueCard";
import { club, images, pages, site, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "El club",
  description:
    "Conoce la identidad, los valores, la misión y la visión de Madison Sporting Club en Quito, Ecuador.",
  alternates: { canonical: "/club" },
  openGraph: {
    url: "/club",
    title: `El club | ${site.name}`,
    description:
      "Identidad, valores y compromiso de Madison Sporting Club.",
    images: [{ url: images.club, width: 1122, height: 842, alt: site.name }],
  },
};

export default function ClubPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <ResponsivePicture
            desktopSrc={images.club}
            mobileSrc={images.clubMobile}
            alt="Jugadores de Madison SC caminando juntos en la cancha"
            priority
            desktopSizes="100vw"
            mobileSizes="130vw"
          />
        </div>
        <div className="page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {pages.club.index} / {pages.club.eyebrow}
          </p>
          <AccentTitle text={pages.club.title} as="h1" />
          <p>{pages.club.intro}</p>
        </div>
      </section>

      <section className="section intro">
        <SectionKicker index="01" label="Nuestra identidad" />
        <div className="intro-grid">
          <Reveal>
            <p className="overline">{club.overline}</p>
            <AccentTitle text={club.title} />
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="lead">{club.lead}</p>
            {club.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <ValueCard key={value.title} value={value} index={index} />
          ))}
        </div>
      </section>

      <section className="section split-section">
        <Reveal className="split-media">
          <Image
            src={images.clubHistory}
            alt="Equipo de Madison SC reunido al atardecer"
            fill
            quality={90}
            sizes="(max-width: 1000px) 100vw, 50vw"
          />
        </Reveal>
        <Reveal className="split-content" delay={0.1}>
          <SectionKicker index="02" label="Nuestra historia" />
          <h2>UNA HISTORIA QUE SE CONSTRUYE</h2>
          <p>{club.history}</p>
          <p className="muted-note">
            TODO: completar con los hitos y datos oficiales del club.
          </p>
        </Reveal>
      </section>

      <section className="section mission-section">
        <div className="mission-grid">
          <Reveal className="mission-card">
            <span className="mission-number">01</span>
            <h2>Misión</h2>
            <p>{club.mission}</p>
          </Reveal>
          <Reveal className="mission-card" delay={0.1}>
            <span className="mission-number">02</span>
            <h2>Visión</h2>
            <p>{club.vision}</p>
          </Reveal>
        </div>

        <Reveal className="commitments">
          <SectionKicker index="03" label="Nuestro compromiso" light />
          <h2>LO QUE NOS MUEVE CADA DÍA</h2>
          <ul>
            {club.commitments.map((commitment) => (
              <li key={commitment}>{commitment}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <ContactCta
        title="¿QUIERES SER PARTE|DE *MADISON?*"
        message="Hola Madison SC, quiero conocer más sobre el club."
      />
    </>
  );
}
