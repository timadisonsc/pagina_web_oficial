type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Datos estructurados controlados por el proyecto (nunca por el usuario).
 * El caracter `<` se escapa para impedir el cierre prematuro del script.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
