import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { NewsCard } from "@/components/NewsCard";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { ValueCard } from "@/components/ValueCard";
import {
  academia,
  contact,
  gallery,
  hero,
  images,
  news,
  site,
  statements,
  stages,
  tickerWords,
  values,
} from "@/lib/content";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} | ${site.tagline}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: images.og, width: 1200, height: 630, alt: site.name }],
  },
};

const sameAs = Object.values(contact.social).filter(
  (url): url is string => url !== null,
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsClub",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}${images.logo}`,
  ...(sameAs.length > 0 ? { sameAs } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "EC",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero">
        <div className="hero-media">
          <ResponsivePicture
            desktopSrc={images.hero}
            mobileSrc={images.heroMobile}
            alt="Equipo de Madison Sporting Club reunido en la cancha"
            priority
            desktopSizes="100vw"
            mobileSizes="145vw"
            className="hero-img"
          />
        </div>
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <AccentTitle text={hero.title} as="h1" className="hero-title" />

          <p className="hero-intro">{hero.intro}</p>

          <div className="hero-actions">
            <Link className="btn btn-gold" href={hero.primaryCta.href}>
              {hero.primaryCta.label} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="btn btn-outline" href={hero.secondaryCta.href}>
              <span className="play-icon" aria-hidden="true">
                <ArrowUpRight size={13} />
              </span>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="hero-side-label" aria-hidden="true">
          MADISON SPORTING CLUB / 01
        </div>
        <div className="hero-bottom" aria-hidden="true">
          <div className="hero-scroll">
            <span>
              <ArrowDown size={14} />
            </span>
            DESLIZA PARA DESCUBRIR
          </div>
          <div className="hero-coordinates">
            DISCIPLINA <i /> PASIÓN <i /> EQUIPO
          </div>
        </div>
        <div className="hero-watermark" aria-hidden="true">
          MSC
        </div>
      </section>

      <section className="ticker" aria-label="Valores del club">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-set" key={group} aria-hidden={group === 1}>
              {tickerWords.map((word) => (
                <span key={`${group}-${word}`}>
                  {word}
                  <b aria-hidden="true">✳</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section intro" id="club">
        <SectionKicker index="01" label="Nuestra identidad" />
        <div className="intro-grid">
          <Reveal>
            <p className="overline">Más que un club</p>
            <AccentTitle text="EL FÚTBOL NOS|UNE. *EL FUTURO*|NOS INSPIRA." />
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="lead">
              En Madison SC creemos que cada entrenamiento es una oportunidad
              para crecer.
            </p>
            <p>
              Promovemos una formación deportiva donde el esfuerzo, el respeto y
              el trabajo en equipo acompañan cada paso dentro y fuera de la
              cancha.
            </p>
            <Link className="text-link" href="/club">
              CONOCE NUESTRA PROPUESTA <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <ValueCard key={value.title} value={value} index={index} />
          ))}
        </div>
      </section>

      <section className="academy-teaser">
        <div className="academy-media">
          <ResponsivePicture
            desktopSrc={images.academia}
            mobileSrc={images.academiaMobile}
            alt="Entrenador de Madison SC reunido con sus jugadores en la cancha"
            desktopSizes="(max-width: 1000px) 100vw, 50vw"
            mobileSizes="125vw"
          />
        </div>
        <div className="academy-content">
          <SectionKicker index="02" label="Formación deportiva" light />
          <p className="overline gold-text">{academia.overline}</p>
          <AccentTitle text={academia.title} />
          <p className="section-lead">{academia.lead}</p>
          <p>{academia.paragraphs[0]}</p>

          <div className="stage-chips">
            {stages.map((stage) => (
              <Link
                key={stage.slug}
                className="stage-chip"
                href={`/academia#${stage.slug}`}
              >
                <b>{stage.name}</b>
                <span>{stage.tag}</span>
              </Link>
            ))}
          </div>

          <Link className="btn btn-gold" href="/academia">
            DESCUBRE LA ACADEMIA <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section news">
        <SectionKicker index="03" label="Actualidad Madison" />
        <div className="section-heading">
          <div>
            <p className="overline">Lo que nos mueve</p>
            <AccentTitle text="VIVE EL *CLUB.*" />
          </div>
          <Link className="text-link" href="/noticias">
            VER TODAS LAS NOTICIAS <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="news-grid">
          {news.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.08}>
              <NewsCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="statement">
        <div className="statement-media" aria-hidden="true">
          <ResponsivePicture
            desktopSrc={images.statement}
            mobileSrc={images.statementMobile}
            alt=""
            desktopSizes="100vw"
            mobileSizes="125vw"
            className="statement-img"
          />
        </div>
        <div className="statement-inner">
          <span className="statement-mark" aria-hidden="true">
            “
          </span>
          <AccentTitle text={statements.quote} as="p" className="statement-quote" />
          <span className="statement-caption">{statements.caption}</span>
        </div>
      </section>

      <section className="section gallery-section">
        <SectionKicker index="04" label="Momentos Madison" />
        <div className="section-heading">
          <div>
            <p className="overline">Dentro y fuera de la cancha</p>
            <AccentTitle text="EN *ACCIÓN.*" />
          </div>
          <Link className="text-link" href="/galeria">
            VER GALERÍA COMPLETA <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <GalleryGrid items={gallery.slice(0, 4)} />
      </section>

      <ContactCta />
    </>
  );
}
