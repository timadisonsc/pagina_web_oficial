import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { NewsItem } from "@/lib/content";

type NewsCardProps = {
  item: NewsItem;
  index?: number;
};

export function NewsCard({ item, index }: NewsCardProps) {
  return (
    <article className="news-card">
      <Link
        className="news-card-link"
        href={`/noticias/${item.slug}`}
        aria-label={`Leer la noticia: ${item.title}`}
      >
        <div className="news-image">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            quality={90}
            sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 34vw"
          />
          <span className="news-tag">{item.category}</span>
          {typeof index === "number" && (
            <b className="news-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </b>
          )}
        </div>

        <div className="news-body">
          <div className="news-meta">
            <CalendarDays size={13} aria-hidden="true" />
            {item.dateLabel}
          </div>
          <h3>{item.title}</h3>
          <p>{item.excerpt}</p>
          <span className="round-arrow" aria-hidden="true">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </Link>
    </article>
  );
}
