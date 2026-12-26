import type { Metadata } from "next";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionKicker } from "@/components/SectionKicker";
import { gallery, images, pages, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Fotos y momentos de Madison Sporting Club: entrenamientos, equipo y pasión por el fútbol.",
  alternates: { canonical: "/galeria" },
  openGraph: {
    url: "/galeria",
    title: `Galería | ${site.name}`,
    description: "Momentos de Madison Sporting Club dentro y fuera de la cancha.",
    images: [
      {
        url: images.galeriaHero,
        width: 1920,
        height: 1080,
        alt: "Momentos de Madison Sporting Club en acción",
      },
    ],
  },
};

export default function GaleriaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <ResponsivePicture
            desktopSrc={images.galeriaHero}
            mobileSrc={images.galeriaHeroMobile}
            alt="Momentos de Madison Sporting Club en acción"
            priority
            desktopSizes="100vw"
            mobileSizes="100vw"
          />
        </div>
        <div className="page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {pages.galeria.index} / {pages.galeria.eyebrow}
          </p>
          <AccentTitle text={pages.galeria.title} as="h1" />
          <p>{pages.galeria.intro}</p>
        </div>
      </section>

      <section className="section gallery-section">
        <SectionKicker index="01" label="Momentos Madison" />
        <div className="section-heading">
          <div>
            <p className="overline">Dentro y fuera de la cancha</p>
            <AccentTitle text="NUESTRA *GENTE.*" />
          </div>
          <span className="gallery-note">
            TOCA UNA FOTO
            <br />
            PARA AMPLIARLA
          </span>
        </div>

        <GalleryGrid items={gallery} />
      </section>

      <ContactCta />
    </>
  );
}
