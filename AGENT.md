# AGENT.md — Madison Sporting Club

Guía obligatoria para cualquier agente o desarrollador que trabaje en este repositorio.

## 1. Objetivo del proyecto

Sitio web institucional **multipágina** de Madison Sporting Club (Quito, Ecuador) para:

- **Dar a conocer el club**: identidad, academia, noticias, galería y contacto.
- **Ser visualmente atractivo**: diseño deportivo, editorial y de alto impacto (negro, dorado y blanco).
- **Facilitar el contacto por WhatsApp** de forma clara y sin fricción.
- **Ser seguro**: sin vectores de inyección, sin exposición de datos personales y con cabeceras de seguridad.

### Orden de prioridad ante cualquier decisión

1. Seguridad.
2. Claridad y fiabilidad del contacto (WhatsApp).
3. Atractivo visual y conversión.
4. Rendimiento y accesibilidad.
5. Mantenibilidad.

## 2. Stack y entorno

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript.
- **Estilos:** Tailwind v4 importado, pero el diseño real vive en `app/globals.css` (CSS propio). Respetar ese patrón.
- **Animación:** Framer Motion. **Iconos:** Lucide React.
- **Node:** 20.9+ · **Gestor:** npm.
- **Entorno:** Windows. Usar `C:\Users\DarthEdu\AppData\Local\Temp\opencode` para archivos temporales.

Comandos:

```bash
npm install
npm run dev
npm run build
npm run lint
```

## 3. Arquitectura objetivo

```text
app/
├─ layout.tsx              # layout raíz, metadata global, fuentes
├─ page.tsx                # Inicio
├─ club/page.tsx           # El club
├─ academia/page.tsx       # Academia
├─ noticias/page.tsx       # Listado
├─ noticias/[slug]/page.tsx# Detalle de noticia
├─ galeria/page.tsx        # Galería completa
├─ contacto/page.tsx       # Contacto / WhatsApp
├─ sitemap.ts
└─ robots.ts
components/                # Header, MobileNav, Footer, WhatsAppButton, Lightbox, ...
lib/
└─ content.ts              # Única fuente de verdad de textos, rutas de imágenes y contacto
public/images/             # Imágenes locales optimizadas
```

Reglas:

- **Todo el contenido editable** (textos, categorías, noticias, galería, teléfono) va en `lib/content.ts`, tipado.
- No duplicar URLs de imágenes ni datos de contacto dentro de los componentes.
- Componentes pequeños y reutilizables; evitar un `page.tsx` monolítico.

## 4. Identidad visual

- Paleta: negro `#080a0d`, panel `#111419`, dorado `#d9b653`, blanco `#f7f7f4`, gris `#a5a7aa`.
- Tipografías: **Barlow Condensed** (títulos) + **DM Sans** (texto). Migrar a `next/font`.
- Estilo: deportivo, editorial, alto contraste, titulares grandes, acentos dorados, movimiento sutil.
- Mobile-first. Respetar `prefers-reduced-motion`.
- Evitar un aspecto genérico de plantilla; mantener la energía visual del prototipo.

## 5. Contenido

- Idioma: **español (es-EC)**. Tono cercano, motivador y deportivo.
- El contenido actual es **provisional**: no inventar datos institucionales verificados (dirección, entrenadores, precios, horarios, edades).
- Los campos pendientes se marcan con `TODO` en `lib/content.ts` y se muestran como placeholders claros.
- No publicar imágenes de menores sin consentimiento verificado.

## 6. Imágenes — 21 archivos

Todas locales en `public/images/`, optimizadas (WebP/AVIF), servidas con `next/image`.

| Archivo | Uso | Tamaño / encuadre |
|---|---|---|
| `madison-logo.png` | Header + footer + favicon | PNG transparente, ~1000 px alto |
| `og-image.jpg` | Vista previa en redes | 1200×630 |
| `hero.jpg` | Hero de inicio | 2400×1350, sujeto a la derecha |
| `statement.jpg` | Frase inspiracional | 1920×1080 |
| `club-identidad.jpg` | Página El club | 1600×1200 |
| `academia-portada.jpg` | Portada academia | 1600×1200, sujeto a la derecha |
| `academia-formacion.jpg` | Etapa Formación | 1200×900 |
| `academia-desarrollo.jpg` | Etapa Desarrollo | 1200×900 |
| `academia-competencia.jpg` | Etapa Competencia | 1200×900 |
| `noticia-01.jpg` … `noticia-03.jpg` | Noticias y detalle | 1200×900 |
| `galeria-01.jpg` … `galeria-08.jpg` | Galería | 1 vertical 1200×1600 + 1 panorámica 1600×900 mínimo |
| `contacto.jpg` | Página contacto | 1600×900, sujeto a la derecha |

Reglas de imágenes:

- **Prohibido** usar Unsplash u otro hotlinking en producción.
- Usar `next/image` con `sizes` correctos y `priority` solo en la imagen del hero (LCP).
- `alt` descriptivos y reales; imágenes decorativas con `alt=""`.
- Cargar con pereza todo lo que esté bajo el pliegue.

## 7. Contacto por WhatsApp

- **No hay formulario de email.** El contacto es exclusivamente por WhatsApp.
- Número y mensaje base en `lib/content.ts`, marcados con `TODO` hasta tenerlos.
- Construir enlaces con el formato:
  `https://wa.me/<numero>?text=<mensaje%20codificado>`
- Incluir: botón flotante global, CTA en `/contacto` y botón por etapa de academia con mensaje pre-rellenado.
- Enlaces externos: `target="_blank"` + `rel="noopener noreferrer"` + `aria-label`.
- Nunca recolectar ni almacenar datos personales en el sitio (reduce riesgo y obligaciones legales).

## 8. Seguridad (no negociable)

- **No usar `dangerouslySetInnerHTML`** con contenido no confiable. Preferir texto/JSX.
- **No hay entrada de texto de usuario**; si en el futuro se añade un formulario:
  - Validar y sanitizar en servidor (p. ej. Zod).
  - Antispam (honeypot o Turnstile), rate limiting y respuestas sin trazas de error.
  - Tipos y límites estrictos.
- **Secretos:** nunca commitear `.env*`, tokens, números privados ni claves. Variables de entorno solo en servidor cuando aplique.
- **Cabeceras de seguridad** en `next.config.ts`:
  - `Content-Security-Policy` (probar en build de producción; puede requerir nonces).
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY` / `frame-ancestors 'none'` (anti-clickjacking)
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` restrictiva
  - `Strict-Transport-Security` (solo HTTPS/producción)
  - `Cross-Origin-Opener-Policy`
- Solo HTTPS; sin contenido mixto.
- Sin `eval`, sin scripts de terceros no auditados, sin analítica sin consentimiento.
- Mantener dependencias actualizadas y ejecutar `npm audit`; no agregar paquetes sin justificar.
- Imágenes servidas desde el propio dominio (no configurar dominios remotos innecesarios).
- Enlaces salientes limitados a destinos conocidos (WhatsApp, redes oficiales).

## 9. SEO y metadatos

- `metadata` por ruta (título, descripción, canonical) y `lang="es"`.
- Open Graph / Twitter Card con `og-image.jpg` (1200×630).
- `sitemap.ts`, `robots.ts`, favicon y apple-touch-icon.
- JSON-LD `SportsClub` con datos reales cuando existan (sin inventar).
- Sin afirmaciones engañosas ni datos institucionales falsos.

## 10. Accesibilidad

- HTML semántico, un solo `h1` por página, jerarquía de encabezados correcta.
- `alt`, `aria-label`, foco visible y navegación completa por teclado.
- Lightbox: `Escape` para cerrar, flechas para navegar, `role="dialog"`/`aria-modal`, foco atrapado.
- Contraste AA y respeto a `prefers-reduced-motion`.

## 11. Rendimiento

- `next/font` en lugar de `@import` de Google Fonts.
- `next/image` con formatos modernos y tamaños responsivos.
- Evitar JS innecesario; importar componentes de cliente solo cuando se necesite interactividad.
- Objetivo: buen LCP/CLS en móvil.

## 12. Convenciones de código

- TypeScript estricto; evitar `any`.
- Componentes `PascalCase`, funciones/variables `camelCase`, archivos de componentes en `PascalCase.tsx`.
- Comentarios y textos de UI en español.
- No romper el patrón de CSS existente ni introducir una segunda librería de estilos.
- No eliminar trabajo del usuario sin preguntar.
- Ejecutar `npm run build` antes de dar una tarea por terminada.

## 13. Git — sin commits ni push

- **Nunca** ejecutar `git commit`, `git push`, `git tag` ni crear ramas o Pull Requests. El agente deja los cambios en el working tree y el usuario decide cuándo versionar.
- Tampoco ejecutar `git reset --hard`, `git checkout -- .`, `git clean` ni comandos que descarten cambios.
- `.gitignore` debe incluir: `node_modules`, `.next`, `.env*`, `out`, `*.log`, `.DS_Store`.
- La carpeta `.next/` **no debe** estar versionada (hoy sí lo está; corregir el índice solo si el usuario lo autoriza).
- Si el usuario pide versionar, limitarse a sugerir el mensaje de commit; no ejecutarlo salvo autorización explícita.

## 14. Flujo de trabajo del agente

1. Leer este `AGENT.md` y `lib/content.ts` antes de tocar código.
2. Proponer un plan corto para cambios grandes.
3. Hacer cambios pequeños y verificables.
4. Ejecutar `npm run build` (y `npm run lint` si aplica).
5. Revisar responsive, accesibilidad y seguridad.
6. Marcar todo dato pendiente con `TODO`.
7. **No hacer commits ni push.** Dejar los cambios en el working tree.

## 15. Definition of Done

- [ ] `npm run build` sin errores.
- [ ] Navegación multipágina funcionando con estado activo.
- [ ] WhatsApp operativo (con número placeholder claramente marcado).
- [ ] Imágenes locales optimizadas con `next/image` y `alt` correctos.
- [ ] Cabeceras de seguridad configuradas.
- [ ] Sin secretos ni `.next/` en el repositorio.
- [ ] Responsive verificado en móvil, tablet y escritorio.
- [ ] Accesibilidad básica (teclado, foco, contraste) verificada.
- [ ] Metadata, OG, sitemap y robots listos.
- [ ] Sin errores en consola.
- [ ] Cambios **sin commit ni push**, listos para revisión del usuario.

## 16. Fuera de alcance (por ahora)

- Pagos, login, cuentas de usuario o panel administrativo.
- CMS o base de datos.
- Almacenamiento de datos personales o de menores.
- Formularios de email (sustituidos por WhatsApp).
