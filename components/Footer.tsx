import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowUpRight, Facebook, Instagram, MapPin, Youtube } from "lucide-react";
import { contact, images, nav, site, whatsappUrl } from "@/lib/content";
import { TikTokIcon } from "./TikTokIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

type SocialIconComponent = ComponentType<{ size?: number; "aria-hidden"?: boolean }>;

type SocialItem = {
  label: string;
  href: string | null;
  Icon: SocialIconComponent;
};

const socialItems: SocialItem[] = [
  { label: "Instagram de Madison SC", href: contact.social.instagram, Icon: Instagram },
  { label: "Facebook de Madison SC", href: contact.social.facebook, Icon: Facebook },
  { label: "TikTok de Madison SC", href: contact.social.tiktok, Icon: TikTokIcon },
  { label: "YouTube de Madison SC", href: contact.social.youtube, Icon: Youtube },
];

export function Footer() {
  const year = new Date().getFullYear();
  const availableSocials = socialItems.filter(
    (item): item is SocialItem & { href: string } => item.href !== null,
  );

  return (
    <footer className="footer">
      <div className="footer-top">
        <Link className="footer-brand" href="/" aria-label={`${site.name}, inicio`}>
          <Image
            src={images.logo}
            alt="Escudo de Madison Sporting Club"
            width={55}
            height={82}
            quality={95}
          />
          <span>
            <b>MADISON</b>
            <small>SPORTING CLUB</small>
          </span>
        </Link>

        <p>
          FORMAMOS JUGADORES.
          <br />
          <em>FORMAMOS PERSONAS.</em>
        </p>

        <a className="back-top" href="#contenido">
          VOLVER ARRIBA <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-block">
          <h2>NAVEGACIÓN</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-block">
          <h2>CONTACTO</h2>
          <p>
            {contact.city}
            <br />
            {contact.address}
            <br />
            {contact.schedule}
          </p>
          <a
            className="footer-map-link"
            href={contact.maps.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver ubicación de las canchas de entrenamiento en Google Maps"
          >
            <MapPin size={15} aria-hidden="true" />
            Ver ubicación en Google Maps
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            className="footer-wa"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} />
            Escríbenos por WhatsApp
          </a>
        </div>

        <div className="footer-block">
          <h2>REDES</h2>
          {availableSocials.length > 0 ? (
            <div className="socials">
              {availableSocials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden={true} />
                </a>
              ))}
            </div>
          ) : (
            <p className="socials-soon">Redes oficiales próximamente.</p>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {year} MADISON SPORTING CLUB. TODOS LOS DERECHOS RESERVADOS.
        </span>
        <span>DISEÑADO PARA EL JUEGO. HECHO PARA EL FUTURO.</span>
      </div>
    </footer>
  );
}
