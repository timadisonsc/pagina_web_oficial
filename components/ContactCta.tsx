import Image from "next/image";
import { contactPage, images, whatsappUrl } from "@/lib/content";
import { AccentTitle } from "./AccentTitle";
import { WhatsAppIcon } from "./WhatsAppIcon";

type ContactCtaProps = {
  title?: string;
  message?: string;
};

export function ContactCta({
  title = "¿LISTO PARA|SER PARTE DE *MADISON?*",
  message = contactPage.whatsappMessage,
}: ContactCtaProps) {
  return (
    <section className="cta-band">
      <div className="cta-media" aria-hidden="true">
        <Image
          src={images.contacto}
          alt=""
          fill
          sizes="100vw"
          className="cta-img"
        />
      </div>
      <div className="cta-content">
        <p className="overline gold-text">{contactPage.overline}</p>
        <AccentTitle text={title} as="h2" />
        <p>{contactPage.intro}</p>
        <a
          className="btn btn-gold"
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={18} />
          {contactPage.whatsappCta}
        </a>
      </div>
    </section>
  );
}
