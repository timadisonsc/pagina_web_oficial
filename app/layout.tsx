import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Madison SC | Formamos deportistas, construimos futuro",
  description: "Conoce Madison Sporting Club: formación deportiva, fútbol, comunidad y desarrollo integral.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
