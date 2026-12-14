import type { Metadata } from "next";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";
import { NewsCard } from "@/components/NewsCard";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { images, news, pages, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Noticias",
  description:
    "Historias, novedades y momentos de Madison Sporting Club dentro y fuera de la cancha.",
  alternates: { canonical: "/noticias" },
  openGraph: {
    url: "/noticias",
    title: `Noticias | ${site.name}`,
    description:
      "Historias, novedades y momentos de Madison Sporting Club.",
    images: [
      {
        url: news[0].image,
        width: 1600,
        height: 1200,
        alt: news[0].imageAlt,
      },
    ],
  },
};

export default function NoticiasPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <ResponsivePicture
            desktopSrc={images.noticiasHero}
            mobileSrc={images.noticiasHeroMobile}
            alt={news[0].imageAlt}
            priority
            desktopSizes="100vw"
            mobileSizes="130vw"
          />
        </div>
        <div className="page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {pages.noticias.index} / {pages.noticias.eyebrow}
          </p>
          <AccentTitle text={pages.noticias.title} as="h1" />
          <p>{pages.noticias.intro}</p>
        </div>
      </section>

      <section className="section news">
        <SectionKicker index="01" label="Actualidad Madison" />
        <div className="section-heading">
          <div>
            <p className="overline">Lo que nos mueve</p>
            <AccentTitle text="HISTORIAS DEL *CLUB.*" />
          </div>
        </div>

        <div className="news-grid news-grid-list">
          {news.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.08}>
              <NewsCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
