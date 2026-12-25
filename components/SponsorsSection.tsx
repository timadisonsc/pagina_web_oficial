import Image from "next/image";
import { AccentTitle } from "@/components/AccentTitle";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { sponsors } from "@/lib/content";

export function SponsorsSection() {
  return (
    <section
      className="section sponsors-section"
      id="auspiciantes"
      aria-label="Auspiciantes oficiales de Madison Sporting Club"
    >
      <SectionKicker index="07" label={sponsors.kicker} light />

      <div className="intro-grid sponsors-intro">
        <Reveal>
          <p className="overline gold-text">{sponsors.overline}</p>
          <AccentTitle text={sponsors.title} as="h2" />
        </Reveal>
        <Reveal className="intro-copy sponsors-intro-copy" delay={0.1}>
          <p>{sponsors.lead}</p>
        </Reveal>
      </div>

      <div className="sponsors-grid" aria-label="Marcas auspiciantes oficiales">
        {sponsors.items.map((sponsor, index) => (
          <Reveal
            key={sponsor.name}
            className="sponsor-card-wrap"
            delay={index * 0.06}
          >
            <article className="sponsor-card">
              <div className="sponsor-logo-box">
                <Image
                  src={sponsor.logo}
                  alt={sponsor.alt}
                  width={sponsor.width}
                  height={sponsor.height}
                  sizes="(max-width: 760px) 70vw, 220px"
                  className="sponsor-logo"
                />
              </div>
              <h3 className="sponsor-name">{sponsor.name}</h3>
              <span className="sponsor-role">{sponsor.role}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
