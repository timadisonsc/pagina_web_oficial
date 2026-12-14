"use client";

import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <section className="not-found">
      <p className="eyebrow">
        <span className="eyebrow-line" aria-hidden="true" />
        Error inesperado
      </p>
      <AccentTitle text="ALGO NO SALIÓ|COMO *ESPERÁBAMOS.*" as="h1" />
      <p>
        Ocurrió un inconveniente al cargar esta sección. Puedes intentarlo de
        nuevo o volver a la página principal.
      </p>
      <div className="hero-actions">
        <button type="button" className="btn btn-gold" onClick={reset}>
          <RotateCcw size={16} aria-hidden="true" /> INTENTAR DE NUEVO
        </button>
        <Link className="btn btn-outline" href="/">
          <Home size={16} aria-hidden="true" /> VOLVER AL INICIO
        </Link>
      </div>
    </section>
  );
}
