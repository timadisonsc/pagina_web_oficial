import Image from "next/image";
import { AccentTitle } from "@/components/AccentTitle";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { board } from "@/lib/content";

export function BoardSection() {
  return (
    <section
      className="section board-section"
      id="directiva"
      aria-label="Directiva de Madison Sporting Club"
    >
      <SectionKicker index="04" label={board.kicker} />

      <div className="intro-grid board-intro">
        <Reveal>
          <p className="overline">{board.overline}</p>
          <AccentTitle text={board.title} as="h2" className="board-title" />
        </Reveal>
        <Reveal className="intro-copy" delay={0.1}>
          <p className="lead">{board.lead}</p>
        </Reveal>
      </div>

      <div className="board-grid" aria-label="Integrantes de la directiva">
        {board.members.map((member, index) => (
          <Reveal
            key={member.name}
            className="board-card"
            delay={Math.min(index * 0.05, 0.35)}
          >
            <article>
              <div className="board-card-portrait">
                <Image
                  src={member.photo}
                  alt={member.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
              </div>
              <div className="board-card-info">
                <span className="board-card-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="board-card-role">{member.role}</span>
                <h3 className="board-card-name">{member.name}</h3>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
