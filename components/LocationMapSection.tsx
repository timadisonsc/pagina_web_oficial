import { ArrowUpRight, Clock, MapPin, Users } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { contact, trainingLocation } from "@/lib/content";

type LocationMapSectionProps = {
  index: string;
  variant?: "light" | "dark";
  id?: string;
};

export function LocationMapSection({
  index,
  variant = "light",
  id = "ubicacion",
}: LocationMapSectionProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`section location-section${isDark ? " is-dark" : ""}`}
      id={id}
      aria-label="Ubicación de las canchas de entrenamiento"
    >
      <SectionKicker index={index} label={trainingLocation.kicker} light={isDark} />

      <div className="intro-grid location-intro">
        <Reveal>
          <p className={`overline${isDark ? " gold-text" : ""}`}>
            {trainingLocation.overline}
          </p>
          <AccentTitle text={trainingLocation.title} as="h2" />
        </Reveal>
        <Reveal className="intro-copy location-intro-copy" delay={0.1}>
          <p>{trainingLocation.lead}</p>
        </Reveal>
      </div>

      <div className="location-grid">
        <Reveal className="location-info">
          <span className="location-badge">
            <MapPin size={14} aria-hidden="true" />
            Sede oficial
          </span>
          <h3>{contact.maps.placeName}</h3>

          <ul className="location-details">
            <li>
              <MapPin size={17} aria-hidden="true" />
              <div>
                <small>Dirección</small>
                <b>
                  {contact.address} · {contact.city}
                </b>
              </div>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              <div>
                <small>Horarios</small>
                <b>{contact.schedule}</b>
              </div>
            </li>
            <li>
              <Users size={17} aria-hidden="true" />
              <div>
                <small>Categorías</small>
                <b>{trainingLocation.categoriesLabel}</b>
              </div>
            </li>
          </ul>

          <a
            className="btn btn-gold"
            href={contact.maps.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir la ubicación de las canchas de entrenamiento en Google Maps"
          >
            {contact.maps.ctaLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="location-map-wrap" delay={0.1}>
          <div className="location-map-frame">
            <iframe
              src={contact.maps.embedUrl}
              title="Mapa de ubicación de las canchas de entrenamiento de Madison Sporting Club en Parque México, Quito Norte"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
