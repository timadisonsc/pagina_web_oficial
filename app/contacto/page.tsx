import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { SectionKicker } from "@/components/SectionKicker";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  contact,
  contactPage,
  images,
  pages,
  site,
  whatsappUrl,
} from "@/lib/content";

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
    images: [{ url: images.contacto, width: 1600, height: 900, alt: site.name }],
  },
};

export default function ContactoPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <Image
            src={images.contacto}
            alt="Equipo de Madison SC reunido con su entrenador en la cancha"
            fill
            priority
            sizes="100vw"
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

        <p className="muted-note">
          TODO: confirmar redes sociales oficiales del club.
        </p>
      </section>
    </>
  );
}
