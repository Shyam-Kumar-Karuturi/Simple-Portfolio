// convert-images.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const assetsDir = path.join(__dirname, "src", "assets");

function convertToWebp(dir) {
  fs.readdirSync(dir).forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      convertToWebp(filePath);
    } else if (/\.(png|jpg|jpeg)$/i.test(file)) {
      const outPath = filePath.replace(/\.(png|jpg|jpeg)$/i, ".webp");

      console.log(`Converting: ${file} → ${path.basename(outPath)}`);

      sharp(filePath)
        .webp({ quality: 80 })
        .toFile(outPath)
        .then(() => console.log(`✅ Converted: ${file}`))
        .catch(err => console.error(`❌ Error converting ${file}:`, err));
    }
  });
}

convertToWebp(assetsDir);
