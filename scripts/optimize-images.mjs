
import sharp from "sharp";
import {
  readdir,
  mkdir,
  stat,
} from "node:fs/promises";
import path from "node:path";

const inputDir = path.resolve("public/images");
const outputDir = path.resolve("public/optimized-images");

await mkdir(outputDir, { recursive: true });

const supported = [".jpg", ".webp", ".webp"];

async function processDirectory(directory, relative = "") {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const sourcePath = path.join(directory, entry.name);
    const relativePath = path.join(relative, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(sourcePath, relativePath);
      continue;
    }

    const extension = path.extname(entry.name).toLowerCase();

    if (!supported.includes(extension)) continue;

    const outputRelative = path.join(
      relative,
      `${path.basename(entry.name, extension)}.webp`
    );

    const outputPath = path.join(outputDir, outputRelative);

    await mkdir(path.dirname(outputPath), {
      recursive: true,
    });

    const original = await stat(sourcePath);

    await sharp(sourcePath)
      .rotate()
      .resize({
        width: 2000,
        height: 2000,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
        effort: 5,
        alphaQuality: 90,
      })
      .toFile(outputPath);

    const optimized = await stat(outputPath);

    const saved =
      (1 - optimized.size / original.size) * 100;

    console.log(
      `${relativePath}: ` +
      `${(original.size / 1024).toFixed(0)} KB -> ` +
      `${(optimized.size / 1024).toFixed(0)} KB ` +
      `(${saved.toFixed(1)}% smaller)`
    );
  }
}

await processDirectory(inputDir);

console.log("\nImage optimization complete.");
console.log("Output: public/optimized-images");
