# Madison Sporting Club — sitio web institucional

Sitio multipágina de Madison Sporting Club (Quito Norte, Ecuador) para categorías 11-16 años, con identidad negro, dorado y blanco y contacto exclusivo por WhatsApp.

## Requisitos
- Node.js 20.9 o superior
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Compilar para producción
```bash
npm run build
npm run start
```

## Incluye
- Páginas: Inicio, El club, Academia, Galería y Contacto.
- Navegación de escritorio y menú móvil.
- Proceso formativo, etapas, experiencia completa e inversión del plan semestral.
- Galería con vista ampliada (lightbox).
- Animaciones de entrada y microinteracciones.
- Contacto exclusivo por WhatsApp (+593 98 086 5470), sin formularios.

## Imágenes
Los originales viven en `assets/fuente/` (ignorado por git) y los derivados optimizados en `public/images/`. Para regenerarlos:

```bash
node scripts/prepare-images.mjs
```

## Antes de publicar
1. Verificar consentimiento de imagen de los menores que aparecen en las fotografías.
2. Confirmar dominio definitivo (`NEXT_PUBLIC_SITE_URL`) y enlaces de redes sociales.
3. Revisar horarios de atención y cualquier dato institucional adicional.
4. Configurar analítica y Search Console si se requieren.

## Nota
Los textos y datos de contacto se gestionan en `lib/content.ts`.
