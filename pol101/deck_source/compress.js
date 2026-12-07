// Shrinks img2: paper background -> JPEG, other PNGs -> palette PNG (keeps transparency)
const sharp = require("sharp"), fs = require("fs");
(async () => {
  await sharp("img2/bg_paper.png").jpeg({ quality: 86, mozjpeg: true }).toFile("img2/bg_paper.jpg");
  for (const f of fs.readdirSync("img2").filter((f) => f.endsWith(".png") && f !== "bg_paper.png")) {
    const buf = await sharp("img2/" + f).png({ palette: true, quality: 92, effort: 8 }).toBuffer();
    fs.writeFileSync("img2/" + f, buf);
  }
})();
