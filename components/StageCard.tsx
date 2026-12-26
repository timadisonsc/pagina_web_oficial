import Image from "next/image";
import { Check } from "lucide-react";
import { whatsappUrl } from "@/lib/content";
import type { Stage } from "@/lib/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

type StageCardProps = {
  stage: Stage;
  index: number;
  reverse?: boolean;
};

export function StageCard({ stage, index, reverse = false }: StageCardProps) {
  return (
    <article className={`stage-card${reverse ? " reverse" : ""}`} id={stage.slug}>
      <div className="stage-media">
        <Image
          src={stage.image}
          alt={stage.imageAlt}
          fill
          quality={80}
          sizes="(max-width: 1000px) 100vw, 50vw"
        />
        <span className="stage-tag">{stage.tag}</span>
      </div>

      <div className="stage-body">
        <span className="stage-number">{String(index + 1).padStart(2, "0")}</span>
        <h2>{stage.name}</h2>
        <p className="stage-summary">{stage.summary}</p>
        <p>{stage.description}</p>

        <ul className="stage-list">
          {stage.bullets.map((bullet) => (
            <li key={bullet}>
              <Check size={15} aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>

        <a
          className="btn btn-gold"
          href={whatsappUrl(stage.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={17} />
          QUIERO MÁS INFORMACIÓN
        </a>
      </div>
    </article>
  );
}
