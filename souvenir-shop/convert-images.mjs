import sharp from "sharp";
import fs from "fs";
import path from "path";

const folders = [
  "public/images/products",
  "public/images/categories",
  "public/images/banners",
  "public/images",
];

async function convertImages() {
  for (const folder of folders) {
    if (!fs.existsSync(folder)) continue;

    const files = fs.readdirSync(folder);

    for (const file of files) {
      if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;

      const inputPath = path.join(folder, file);
      const outputPath = path.join(folder, `${path.parse(file).name}.webp`);

      await sharp(inputPath)
        .rotate()
        .resize({
          width: 1200,
          height: 1200,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 80 })
        .toFile(outputPath);

      console.log(`Converted: ${file}`);
    }
  }
}

convertImages().catch(console.error);
