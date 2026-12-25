import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { BoardSection } from "@/components/BoardSection";
import { ContactCta } from "@/components/ContactCta";
import { FactsBar } from "@/components/FactsBar";
import { KitShowroom } from "@/components/KitShowroom";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { SponsorsSection } from "@/components/SponsorsSection";
import { ValueCard } from "@/components/ValueCard";
import { club, images, pages, pathway, site, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "El club",
  description:
    "Conoce la identidad, valores, misión, visión, directiva e indumentaria oficial de Madison Sporting Club en Quito Norte.",
  alternates: { canonical: "/club" },
  openGraph: {
    url: "/club",
    title: `El club | ${site.name}`,
    description:
      "Identidad, valores, directiva e indumentaria oficial de Madison Sporting Club.",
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

      <section className="facts-band" aria-label="Datos clave de la academia">
        <FactsBar />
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

        <p className="values-quote">“{club.quote}”</p>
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
          <SectionKicker index="02" label={pathway.overline} />
          <AccentTitle text={pathway.title} as="h2" />
          <ol className="pathway-list">
            {pathway.steps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{step}</b>
                {index < pathway.steps.length - 1 && (
                  <ArrowRight size={14} aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <p className="pathway-quote">“{pathway.quote}”</p>
        </Reveal>
      </section>

      <section className="section mission-section">
        <div className="mission-grid">
          <Reveal className="mission-card">
            <span className="mission-number">01 / MISIÓN</span>
            <h2>{club.mission.label}</h2>
            {club.mission.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal className="mission-card" delay={0.1}>
            <span className="mission-number">02 / VISIÓN</span>
            <h2>{club.vision.label}</h2>
            {club.vision.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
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

      <BoardSection />

      <KitShowroom />

      <SponsorsSection />

      <ContactCta title="¿QUIERES SER PARTE|DE *MADISON?*" />
    </>
  );
}
