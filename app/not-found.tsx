import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCta } from "@/components/ContactCta";

export default function NotFound() {
  return (
    <>
      <section className="not-found">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          Error 404
        </p>
        <AccentTitle text="ESTA JUGADA|NO *EXISTE.*" as="h1" />
        <p>
          La página que buscas no está disponible. Puedes volver al inicio o
          seguir explorando el club.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-gold" href="/">
            <Home size={16} aria-hidden="true" /> VOLVER AL INICIO
          </Link>
          <Link className="btn btn-outline" href="/noticias">
            <ArrowLeft size={16} aria-hidden="true" /> VER NOTICIAS
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
