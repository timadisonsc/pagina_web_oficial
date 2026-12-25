import { whatsappUrl } from "@/lib/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <div className="wa-float-wrap">
      <a
        className="wa-float"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
      >
        <WhatsAppIcon size={27} />
      </a>
      <span className="wa-float-label" aria-hidden="true">
        Escríbenos
      </span>
    </div>
  );
}
