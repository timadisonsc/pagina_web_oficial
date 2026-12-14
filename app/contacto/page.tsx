import type { Metadata } from "next";
import type { ComponentType } from "react";
import { ArrowUpRight, Clock, Facebook, Instagram, MapPin, Youtube } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionKicker } from "@/components/SectionKicker";
import { TikTokIcon } from "@/components/TikTokIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  contact,
  contactPage,
  images,
  pages,
  site,
  whatsappUrl,
} from "@/lib/content";

type SocialCardItem = {
  name: string;
  handle: string;
  href: string | null;
  Icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
};

const socialChannels: SocialCardItem[] = [
  {
    name: "Instagram",
    handle: "@madisonsc_ec",
    href: contact.social.instagram,
    Icon: Instagram,
  },
  {
    name: "Facebook",
    handle: "Madison Sporting Club",
    href: contact.social.facebook,
    Icon: Facebook,
  },
  {
    name: "TikTok",
    handle: "@madisonsc_ec",
    href: contact.social.tiktok,
    Icon: TikTokIcon,
  },
  {
    name: "YouTube",
    handle: "Madison SC",
    href: contact.social.youtube,
    Icon: Youtube,
  },
];

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Madison Sporting Club por WhatsApp para conocer la academia, sumarte al club o resolver tus dudas.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    url: "/contacto",
    title: `Contacto | ${site.name}`,
    description:
      "Escríbenos por WhatsApp y te respondemos directamente.",
    images: [{ url: images.contacto, width: 1080, height: 608, alt: site.name }],
  },
};

export default function ContactoPage() {
  const activeChannels = socialChannels.filter(
    (item): item is SocialCardItem & { href: string } => item.href !== null,
  );

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <ResponsivePicture
            desktopSrc={images.contacto}
            mobileSrc={images.contactoMobile}
            alt="Equipo de Madison SC reunido con su entrenador en la cancha"
            priority
            desktopSizes="100vw"
            mobileSizes="130vw"
          />
        </div>
        <div className="page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {pages.contacto.index} / {pages.contacto.eyebrow}
          </p>
          <AccentTitle text={pages.contacto.title} as="h1" />
          <p>{pages.contacto.intro}</p>
        </div>
      </section>

      <section className="section contact-section">
        <SectionKicker index="01" label="Contacto directo" />

        <div className="contact-grid">
          <div className="contact-card contact-card-main">
            <span className="contact-icon">
              <WhatsAppIcon size={30} />
            </span>
            <h2>WhatsApp</h2>
            <p>
              La forma más rápida de hablar con nosotros. Escríbenos y
              coordinamos el siguiente paso.
            </p>

            <a
              className="btn btn-gold"
              href={whatsappUrl(contactPage.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              {contactPage.whatsappCta}
            </a>

            <p className="contact-number">{contact.whatsapp.display}</p>

            {contact.whatsapp.isPlaceholder && (
              <p className="muted-note">
                Número provisional de demostración. TODO: reemplazar por el
                número oficial del club.
              </p>
            )}
          </div>

          <div className="contact-card">
            <span className="contact-icon">
              <MapPin aria-hidden="true" />
            </span>
            <h2>Ubicación</h2>
            <p>
              {contact.city}
              <br />
              {contact.address}
            </p>
            <p className="muted-note">
              TODO: dirección exacta y enlace de mapa.
            </p>
          </div>

          <div className="contact-card">
            <span className="contact-icon">
              <Clock aria-hidden="true" />
            </span>
            <h2>Horarios</h2>
            <p>{contact.schedule}</p>
            <p className="muted-note">
              TODO: horarios oficiales de atención y entrenamientos.
            </p>
          </div>
        </div>
      </section>

      <section className="section steps-section">
        <SectionKicker index="02" label="Cómo funciona" />
        <div className="section-heading">
          <div>
            <p className="overline">Sin formularios, sin vueltas</p>
            <AccentTitle text="TRES *PASOS.*" />
          </div>
        </div>

        <ol className="steps-list">
          {contactPage.steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>

        {activeChannels.length > 0 && (
          <div className="contact-socials">
            <p className="overline">Redes oficiales</p>
            <div className="contact-socials-grid">
              {activeChannels.map(({ name, handle, href, Icon }) => (
                <a
                  key={name}
                  className="social-pill"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Seguir a Madison Sporting Club en ${name}`}
                >
                  <span className="social-pill-icon">
                    <Icon size={18} aria-hidden={true} />
                  </span>
                  <span className="social-pill-text">
                    <b>{name}</b>
                    <small>{handle}</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
