
import sharp from "sharp";
import { stat } from "node:fs/promises";
import path from "node:path";

const inputPath = path.resolve("public/images/couple-6.webp");
const outputPath = path.resolve("public/images/couple-6-optimized.webp");

const original = await stat(inputPath);

await sharp(inputPath)
  .resize({
    width: 1920,
    height: 1920,
    fit: "inside",
    withoutEnlargement: true,
  })
  .webp({
    quality: 75,
    effort: 6,
  })
  .toFile(outputPath);

const optimized = await stat(outputPath);
const saved = (1 - optimized.size / original.size) * 100;

console.log("Image compression complete!");
console.log(`Original: ${(original.size / 1024 / 1024).toFixed(2)} MB`);
console.log(`Optimized: ${(optimized.size / 1024 / 1024).toFixed(2)} MB`);
console.log(`Space saved: ${saved.toFixed(1)}%`);
console.log(`Output: ${outputPath}`);
