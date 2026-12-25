import type { Metadata } from "next";
import { ArrowRight, Check, Dumbbell, ShieldCheck, Shirt, Trophy, CalendarCheck } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";
import { FactsBar } from "@/components/FactsBar";
import { LocationMapSection } from "@/components/LocationMapSection";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { StageCard } from "@/components/StageCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  academia,
  experience,
  images,
  investment,
  pages,
  site,
  stages,
  whatsappUrl,
} from "@/lib/content";

const experienceIcons = [CalendarCheck, Shirt, Trophy, ShieldCheck, Dumbbell];

export const metadata: Metadata = {
  title: "Academia · 11-16 años",
  description:
    "Academia de fútbol para categorías 11-16 años en Quito Norte: entrenamiento planificado, etapas, torneos semestrales y plan semestral.",
  alternates: { canonical: "/academia" },
  openGraph: {
    url: "/academia",
    title: `Academia 11-16 años | ${site.name}`,
    description:
      "Entrenamiento planificado, competencia y una experiencia completa de formación.",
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

      <section className="facts-band" aria-label="Datos clave de la academia">
        <FactsBar />
      </section>

      <section className="section academia-intro">
        <SectionKicker index="01" label="Nuestro entrenamiento" />
        <div className="intro-grid">
          <Reveal>
            <p className="overline">{academia.overline}</p>
            <AccentTitle text="CADA SESIÓN|TIENE UN *PROPÓSITO.*" />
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
            <p className="overline">Categorías 11-16 años</p>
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

      <section className="section experience-section">
        <SectionKicker index="03" label={experience.overline} />
        <div className="intro-grid">
          <Reveal>
            <AccentTitle text={experience.title} />
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="lead">{experience.lead}</p>
          </Reveal>
        </div>

        <div className="experience-grid">
          {experience.items.map((item, index) => {
            const Icon = experienceIcons[index] ?? CalendarCheck;
            return (
              <Reveal className="experience-card" key={item.title} delay={index * 0.05}>
                <span className="experience-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="section-quote">
          <p>“{experience.quote}”</p>
        </Reveal>
      </section>

      <section className="section investment-section">
        <SectionKicker index="04" label={investment.overline} light />
        <div className="investment-grid">
          <Reveal className="investment-intro">
            <AccentTitle text={investment.title} />
            <div className="price-cards">
              <div className="price-card">
                <span>{investment.enrollment.amount}</span>
                <p>{investment.enrollment.detail}</p>
              </div>
              <div className="price-card">
                <span>{investment.monthly.amount}</span>
                <p>{investment.monthly.detail}</p>
              </div>
            </div>
            <a
              className="btn btn-gold"
              href={whatsappUrl(investment.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              CONSULTAR POR WHATSAPP <ArrowRight size={16} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal className="investment-includes" delay={0.1}>
            <p className="overline gold-text">{investment.includesTitle}</p>
            <ul>
              {investment.includes.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="investment-quote">“{investment.quote}”</p>
          </Reveal>
        </div>
      </section>

      <LocationMapSection index="05" variant="light" id="ubicacion" />

      <ContactCta
        title="¡TE ESPERAMOS!|SÉ PARTE DE *MADISON.*"
        message="Hola Madison SC, quiero inscribir a mi hijo en la academia (categorías 11-16 años)."
      />
    </>
  );
}
