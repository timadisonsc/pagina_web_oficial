/**
 * Comprime los videos 3D de uniformes para entrega web rápida y genera
 * pósters WebP estáticos (primer frame) para las tarjetas y el visor 360°.
 *
 * Uso:
 *   node scripts/optimize-videos.mjs
 *   (opcional) FFMPEG_PATH="ruta/a/ffmpeg.exe" node scripts/optimize-videos.mjs
 *
 * Los originales se respaldan en assets/fuente/videos/uniformes/ (ignorado por git y Docker)
 * para permitir re-codificar en el futuro sin pérdida generacional.
 */
import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import { execFile } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";
const PUBLIC_VIDEOS = path.resolve("public/videos/uniformes");
const BACKUP_VIDEOS = path.resolve("assets/fuente/videos/uniformes");
const POSTERS_OUT = path.resolve("public/images/uniformes");

const KIT_POSTERS = [
  { kitId: "local", sourceVideo: "local-360.mp4" },
  { kitId: "alterno", sourceVideo: "alterno-360.mp4" },
  { kitId: "arquero-local", sourceVideo: "arquero-local-360.mp4" },
  { kitId: "arquero-alterno", sourceVideo: "arquero-alterno-360.mp4" },
];

async function fileExists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function formatMB(filePath) {
  const info = await stat(filePath);
  return (info.size / (1024 * 1024)).toFixed(2);
}

async function compressVideo(inputPath, outputPath) {
  // H.264 High profile, máx 960px de lado mayor, sin audio, moov al inicio (faststart),
  // GOP frecuente (-g 30) para scrubbing 360° fluido y bitrate acotado (~1.1 Mbps máx).
  const args = [
    "-y",
    "-i",
    inputPath,
    "-an",
    "-c:v",
    "libx264",
    "-profile:v",
    "high",
    "-level",
    "4.0",
    "-pix_fmt",
    "yuv420p",
    "-preset",
    "slow",
    "-crf",
    "25",
    "-maxrate",
    "1400k",
    "-bufsize",
    "2800k",
    "-g",
    "30",
    "-vf",
    "scale='min(960,iw)':'min(960,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
    "-movflags",
    "+faststart",
    outputPath,
  ];

  await execFileAsync(FFMPEG, args, { maxBuffer: 20 * 1024 * 1024 });
}

async function extractPoster(inputVideo, outputWebp) {
  const tempPng = outputWebp.replace(/\.webp$/, ".tmp.png");
  const args = [
    "-y",
    "-i",
    inputVideo,
    "-frames:v",
    "1",
    "-vf",
    "scale='min(960,iw)':-2",
    tempPng,
  ];

  await execFileAsync(FFMPEG, args, { maxBuffer: 20 * 1024 * 1024 });

  await sharp(tempPng)
    .webp({ quality: 80, effort: 6 })
    .toFile(outputWebp);

  const { unlink } = await import("node:fs/promises");
  await unlink(tempPng);
}

async function main() {
  await mkdir(BACKUP_VIDEOS, { recursive: true });
  await mkdir(POSTERS_OUT, { recursive: true });

  const entries = (await readdir(PUBLIC_VIDEOS))
    .filter((name) => name.toLowerCase().endsWith(".mp4"))
    .sort();

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of entries) {
    const publicPath = path.join(PUBLIC_VIDEOS, file);
    const backupPath = path.join(BACKUP_VIDEOS, file);

    // Respaldar original solo si aún no existe copia fuente
    if (!(await fileExists(backupPath))) {
      await copyFile(publicPath, backupPath);
    }

    const beforeBytes = (await stat(backupPath)).size;
    totalBefore += beforeBytes;

    const tempOut = path.join(PUBLIC_VIDEOS, `.opt-${file}`);
    await compressVideo(backupPath, tempOut);

    const { rename } = await import("node:fs/promises");
    await rename(tempOut, publicPath);

    const afterBytes = (await stat(publicPath)).size;
    totalAfter += afterBytes;

    const pct = (((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1);
    console.log(
      `✓ ${file}: ${(beforeBytes / 1048576).toFixed(2)} MB -> ${(afterBytes / 1048576).toFixed(2)} MB (-${pct}%)`,
    );
  }

  for (const item of KIT_POSTERS) {
    const src = path.join(BACKUP_VIDEOS, item.sourceVideo);
    const out = path.join(POSTERS_OUT, `${item.kitId}-poster.webp`);
    await extractPoster(src, out);
    const kb = ((await stat(out)).size / 1024).toFixed(1);
    console.log(`✓ poster ${item.kitId}-poster.webp (${kb} KB)`);
  }

  const totalPct = (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1);
  console.log(
    `\nTotal videos: ${(totalBefore / 1048576).toFixed(2)} MB -> ${(totalAfter / 1048576).toFixed(2)} MB (-${totalPct}%)`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
