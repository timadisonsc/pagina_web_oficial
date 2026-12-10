/**
 * Genera las imágenes optimizadas del sitio a partir de los originales.
 *
 * Uso: node scripts/prepare-images.mjs
 *
 * Los originales viven en assets/fuente/ (fuera de public/) y los
 * derivados se escriben en public/images/ con las medidas del AGENT.md.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("assets/fuente");
const OUT = path.resolve("public/images");
const LOGO = path.resolve("assets/fuente/madison-logo.png");

const PHOTO_JOBS = [
  // Portada y página de inicio
  { src: "equipo.jpg", out: "hero.jpg", width: 2400, height: 1350 },
  {
    src: "equipo reunido.png",
    out: "statement.jpg",
    width: 1920,
    height: 1080,
    position: "centre",
  },

  // Páginas institucionales
  { src: "equipo convivencia.PNG", out: "club-identidad.jpg", width: 1600, height: 1200 },
  { src: "equipo escuchando.png", out: "academia-portada.jpg", width: 1600, height: 1200 },
  { src: "equipo entrenando.PNG", out: "academia-formacion.jpg", width: 1200, height: 900 },
  { src: "jugador.PNG", out: "academia-desarrollo.jpg", width: 1200, height: 900 },
  {
    src: "entrenamiento.PNG",
    out: "academia-competencia.jpg",
    width: 1200,
    height: 900,
    position: "top",
  },

  // Noticias
  { src: "equipo.jpg", out: "noticia-01.jpg", width: 1200, height: 900 },
  { src: "escuchando a entrenador.png", out: "noticia-02.jpg", width: 1200, height: 900 },
  { src: "equipo convivencia.PNG", out: "noticia-03.jpg", width: 1200, height: 900 },

  // Contacto
  {
    src: "equipo escuchando.png",
    out: "contacto.jpg",
    width: 1600,
    height: 900,
    position: "centre",
  },

  // Galería
  { src: "entrenamiento.PNG", out: "galeria-01.jpg", width: 1200, height: 1600 },
  { src: "equipo convivencia.PNG", out: "galeria-02.jpg", width: 1200, height: 1600 },
  { src: "equipo entrenando.PNG", out: "galeria-03.jpg", width: 1200, height: 1600 },
  { src: "equipo escuchando.png", out: "galeria-04.jpg", width: 1200, height: 1600 },
  { src: "equipo reunido.png", out: "galeria-05.jpg", width: 1200, height: 1600 },
  { src: "equipo.jpg", out: "galeria-06.jpg", width: 1600, height: 900 },
  { src: "escuchando a entrenador.png", out: "galeria-07.jpg", width: 1200, height: 1600 },
  { src: "jugador.PNG", out: "galeria-08.jpg", width: 1200, height: 1600 },
];

async function preparePhotos() {
  for (const job of PHOTO_JOBS) {
    const input = path.join(SRC, job.src);
    const output = path.join(OUT, job.out);

    await sharp(input)
      .rotate()
      .resize(job.width, job.height, {
        fit: "cover",
        position: job.position ?? sharp.strategy.attention,
      })
      .jpeg({ quality: 84, mozjpeg: true, progressive: true })
      .toFile(output);

    console.log(`✓ ${job.out} (${job.width}×${job.height})`);
  }
}

async function prepareLogo() {
  const logo = sharp(LOGO).resize({ height: 900, fit: "inside" });

  await logo
    .clone()
    .png()
    .toFile(path.join(OUT, "madison-logo.png"));

  console.log("✓ madison-logo.png");

  const mark = await sharp(LOGO).resize({ height: 390, fit: "inside" }).png().toBuffer();

  await sharp({
    create: { width: 512, height: 512, channels: 4, background: "#080a0d" },
  })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toFile(path.resolve("app/icon.png"));

  const appleMark = await sharp(LOGO).resize({ height: 140, fit: "inside" }).png().toBuffer();

  await sharp({
    create: { width: 180, height: 180, channels: 4, background: "#080a0d" },
  })
    .composite([{ input: appleMark, gravity: "center" }])
    .png()
    .toFile(path.resolve("app/apple-icon.png"));

  console.log("✓ app/icon.png y app/apple-icon.png");
}

async function prepareOgImage() {
  const base = await sharp(path.join(SRC, "equipo.jpg"))
    .rotate()
    .resize(1200, 630, { fit: "cover", position: sharp.strategy.attention })
    .toBuffer();

  const overlay = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#080a0d" stop-opacity="0.92"/>
          <stop offset="0.55" stop-color="#080a0d" stop-opacity="0.45"/>
          <stop offset="1" stop-color="#080a0d" stop-opacity="0.15"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)"/>
    </svg>`,
  );

  const mark = await sharp(LOGO).resize({ height: 150, fit: "inside" }).png().toBuffer();

  await sharp(base)
    .composite([
      { input: overlay, top: 0, left: 0 },
      { input: mark, top: 54, left: 64 },
    ])
    .jpeg({ quality: 86, mozjpeg: true, progressive: true })
    .toFile(path.join(OUT, "og-image.jpg"));

  console.log("✓ og-image.jpg (1200×630)");
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await preparePhotos();
  await prepareLogo();
  await prepareOgImage();
  console.log("\nImágenes listas en public/images/");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
