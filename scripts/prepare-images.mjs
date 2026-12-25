/**
 * Genera las imágenes optimizadas del sitio a partir de los originales.
 *
 * Uso: node scripts/prepare-images.mjs
 *
 * Los originales viven en assets/fuente/ (fuera de public/) y los
 * derivados se escriben en public/images/ sin upscaling (withoutEnlargement)
 * y con variantes verticales dedicadas para móvil.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("assets/fuente");
const BOARD_SRC = path.resolve("assets/fuente/directiva");
const OUT = path.resolve("public/images");
const BOARD_OUT = path.resolve("public/images/directiva");
const LOGO = path.resolve("assets/fuente/madison-logo.png");

const JPEG_OPTIONS = {
  quality: 92,
  chromaSubsampling: "4:4:4",
  mozjpeg: true,
  progressive: true,
};

const PHOTO_JOBS = [
  // Portada y página de inicio (equipo.jpg: 4896×3672)
  {
    src: "equipo.jpg",
    out: "hero.jpg",
    width: 2400,
    height: 1350,
    position: "centre",
  },
  {
    src: "equipo.jpg",
    out: "hero-mobile.jpg",
    width: 1200,
    height: 1500,
    position: "centre",
  },

  // Frase inspiracional (equipo reunido.png: 1080×1350)
  {
    src: "equipo reunido.png",
    out: "statement.jpg",
    width: 1080,
    height: 608,
    position: "centre",
  },
  {
    src: "equipo reunido.png",
    out: "statement-mobile.jpg",
    width: 1080,
    height: 1350,
    position: "centre",
  },

  // Páginas institucionales
  {
    src: "equipo convivencia.PNG",
    out: "club-identidad.jpg",
    width: 1122,
    height: 842,
    position: "bottom",
  },
  {
    src: "equipo convivencia.PNG",
    out: "club-identidad-mobile.jpg",
    width: 1122,
    height: 1402,
    position: "centre",
  },
  {
    src: "equipo reunido.png",
    out: "club-historia.jpg",
    width: 1080,
    height: 810,
    position: "bottom",
  },
  {
    src: "equipo escuchando.png",
    out: "academia-portada.jpg",
    width: 1080,
    height: 810,
    position: "bottom",
  },
  {
    src: "equipo escuchando.png",
    out: "academia-portada-mobile.jpg",
    width: 1080,
    height: 1350,
    position: "centre",
  },
  {
    src: "equipo entrenando.PNG",
    out: "academia-formacion.jpg",
    width: 811,
    height: 608,
    position: "centre",
  },
  {
    src: "jugador.PNG",
    out: "academia-desarrollo.jpg",
    width: 1122,
    height: 842,
    position: "bottom",
  },
  {
    src: "entrenamiento.PNG",
    out: "academia-competencia.jpg",
    width: 1122,
    height: 842,
    position: "centre",
  },

  // Contacto
  {
    src: "equipo escuchando.png",
    out: "contacto.jpg",
    width: 1080,
    height: 608,
    position: "bottom",
  },
  {
    src: "equipo escuchando.png",
    out: "contacto-mobile.jpg",
    width: 1080,
    height: 1350,
    position: "centre",
  },

  // Galería (portada panorámica + fotos 4:5 nativas sin upscaling)
  {
    src: "equipo.jpg",
    out: "galeria-hero.jpg",
    width: 1920,
    height: 1080,
    position: "centre",
  },
  {
    src: "entrenamiento.PNG",
    out: "galeria-hero-mobile.jpg",
    width: 1122,
    height: 1402,
    position: "centre",
  },
  {
    src: "entrenamiento.PNG",
    out: "galeria-01.jpg",
    width: 1122,
    height: 1402,
    position: "centre",
  },
  {
    src: "equipo convivencia.PNG",
    out: "galeria-02.jpg",
    width: 1122,
    height: 1402,
    position: "centre",
  },
  {
    src: "equipo entrenando.PNG",
    out: "galeria-03.jpg",
    width: 811,
    height: 1014,
    position: "centre",
  },
  {
    src: "equipo escuchando.png",
    out: "galeria-04.jpg",
    width: 1080,
    height: 1350,
    position: "centre",
  },
  {
    src: "equipo reunido.png",
    out: "galeria-05.jpg",
    width: 1080,
    height: 1350,
    position: "centre",
  },
  {
    src: "equipo.jpg",
    out: "galeria-06.jpg",
    width: 1920,
    height: 1080,
    position: "centre",
  },
  {
    src: "escuchando a entrenador.png",
    out: "galeria-07.jpg",
    width: 1080,
    height: 1350,
    position: "centre",
  },
  {
    src: "jugador.PNG",
    out: "galeria-08.jpg",
    width: 1122,
    height: 1402,
    position: "centre",
  },
];

// Retratos oficiales de la directiva (se mantiene su proporción nativa sin recortar el escudo)
const BOARD_JOBS = [
  { src: "presidente.png", out: "presidente.jpg", width: 762, height: 506 },
  { src: "vicepresidenta.png", out: "vicepresidenta.jpg", width: 762, height: 506 },
  { src: "secretario.png", out: "secretario.jpg", width: 1200, height: 900 },
  { src: "tesorera.png", out: "tesorera.jpg", width: 762, height: 506 },
  { src: "1er vocal.jpeg", out: "primer-vocal.jpg", width: 1200, height: 900 },
  { src: "2do vocal.jpeg", out: "segundo-vocal.jpg", width: 1200, height: 900 },
  { src: "director tecnico.png", out: "director-tecnico.jpg", width: 762, height: 506 },
  { src: "medico general.jpeg", out: "medico-general.jpg", width: 1200, height: 900 },
];

async function preparePhotos() {
  for (const job of PHOTO_JOBS) {
    const input = path.join(SRC, job.src);
    const output = path.join(OUT, job.out);

    const metadata = await sharp(input).metadata();
    if (
      (metadata.width && job.width > metadata.width) ||
      (metadata.height && job.height > metadata.height)
    ) {
      throw new Error(
        `Upscaling bloqueado en ${job.out}: destino ${job.width}×${job.height} supera original ${metadata.width}×${metadata.height}`,
      );
    }

    await sharp(input)
      .rotate()
      .resize(job.width, job.height, {
        fit: "cover",
        position: job.position ?? sharp.strategy.attention,
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      })
      .jpeg(JPEG_OPTIONS)
      .toFile(output);

    console.log(`✓ ${job.out} (${job.width}×${job.height})`);
  }
}

async function prepareLogo() {
  // Mantener el escudo en su resolución nativa (410×609) sin upscaling.
  await sharp(LOGO)
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(path.join(OUT, "madison-logo.png"));

  console.log("✓ madison-logo.png (resolución nativa)");

  const mark = await sharp(LOGO)
    .resize({ height: 390, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();

  await sharp({
    create: { width: 512, height: 512, channels: 4, background: "#080a0d" },
  })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toFile(path.resolve("app/icon.png"));

  const appleMark = await sharp(LOGO)
    .resize({ height: 140, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();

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
    .resize(1200, 630, {
      fit: "cover",
      position: "centre",
      withoutEnlargement: true,
      kernel: sharp.kernel.lanczos3,
    })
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

  const mark = await sharp(LOGO)
    .resize({ height: 150, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();

  await sharp(base)
    .composite([
      { input: overlay, top: 0, left: 0 },
      { input: mark, top: 54, left: 64 },
    ])
    .jpeg(JPEG_OPTIONS)
    .toFile(path.join(OUT, "og-image.jpg"));

  console.log("✓ og-image.jpg (1200×630)");
}

async function prepareBoardPhotos() {
  await mkdir(BOARD_OUT, { recursive: true });

  for (const job of BOARD_JOBS) {
    const input = path.join(BOARD_SRC, job.src);
    const output = path.join(BOARD_OUT, job.out);

    const metadata = await sharp(input).metadata();
    if (
      (metadata.width && job.width > metadata.width) ||
      (metadata.height && job.height > metadata.height)
    ) {
      throw new Error(
        `Upscaling bloqueado en directiva/${job.out}: destino ${job.width}×${job.height} supera original ${metadata.width}×${metadata.height}`,
      );
    }

    await sharp(input)
      .rotate()
      .resize(job.width, job.height, {
        fit: "cover",
        position: "centre",
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      })
      .jpeg(JPEG_OPTIONS)
      .toFile(output);

    console.log(`✓ directiva/${job.out} (${job.width}×${job.height})`);
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await preparePhotos();
  await prepareBoardPhotos();
  await prepareLogo();
  await prepareOgImage();
  console.log("\nImágenes listas en public/images/");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
