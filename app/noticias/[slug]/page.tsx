import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { news, site } from "@/lib/content";

type NoticiaPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: NoticiaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((article) => article.slug === slug);

  if (!item) {
    return { title: "Noticia no encontrada" };
  }

  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/noticias/${item.slug}` },
    openGraph: {
      type: "article",
      url: `/noticias/${item.slug}`,
      title: `${item.title} | ${site.name}`,
      description: item.excerpt,
      images: [
        {
          url: item.image,
          width: 1200,
          height: 900,
          alt: item.imageAlt,
        },
      ],
    },
  };
}

export default async function NoticiaPage({ params }: NoticiaPageProps) {
  const { slug } = await params;
  const item = news.find((article) => article.slug === slug);

  if (!item) notFound();

  return (
    <>
      <article className="article">
        <header className="article-header">
          <Link className="article-back" href="/noticias">
            <ArrowLeft size={16} aria-hidden="true" /> Volver a noticias
          </Link>

          <div className="article-meta">
            <span className="article-category">{item.category}</span>
            <span>
              <CalendarDays size={13} aria-hidden="true" />
              {item.dateLabel}
            </span>
          </div>

          <h1>{item.title}</h1>
          <p className="article-excerpt">{item.excerpt}</p>
        </header>

        <div className="article-media">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            priority
            quality={90}
            sizes="(max-width: 1000px) 100vw, 1000px"
          />
        </div>

        <div className="article-body">
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {item.draft && (
            <p className="muted-note">
              Contenido provisional: pendiente de validación por el club.
            </p>
          )}

          <Link className="text-link" href="/noticias">
            VER MÁS NOTICIAS <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </article>

      <ContactCta
        title="¿QUIERES SABER|MÁS DEL *CLUB?*"
        message="Hola Madison SC, quiero conocer más sobre el club."
      />
    </>
  );
}
