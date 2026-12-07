// House of Representatives hemicycle: 435 seats as dots (grey, then coloured by the Nov 2025 vote)
const sharp = require("sharp");
const W = 1200, H = 640, cx = 600, cy = 610, R0 = 250, R1 = 580, ROWS = 12, TOTAL = 435;
const radii = [...Array(ROWS)].map((_, i) => R0 + (i * (R1 - R0)) / (ROWS - 1));
const sum = radii.reduce((a, b) => a + b, 0);
let counts = radii.map((r) => Math.round((TOTAL * r) / sum));
let diff = TOTAL - counts.reduce((a, b) => a + b, 0);
for (let i = ROWS - 1; diff !== 0; i = (i - 1 + ROWS) % ROWS) { counts[i] += Math.sign(diff); diff -= Math.sign(diff); }
const seats = [];
radii.forEach((r, i) => {
  const n = counts[i];
  for (let k = 0; k < n; k++) {
    const a = Math.PI - (Math.PI * k) / (n - 1);
    seats.push({ x: cx + r * Math.cos(a), y: cy - r * Math.sin(a), a });
  }
});
seats.sort((p, q) => q.a - p.a); // left to right
const dot = 13;
const draw = (colour) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${seats
  .map((s, i) => `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${dot}" fill="${colour(i)}"/>`).join("")}</svg>`;
(async () => {
  await sharp(Buffer.from(draw(() => "#BDB29E"))).png({ palette: true }).toFile("img2/hemi_grey.png");
  await sharp(Buffer.from(draw((i) => (i < 427 ? "#A51D24" : i < 428 ? "#1C1917" : "#BDB29E")))).png({ palette: true }).toFile("img2/hemi_vote.png");
  console.log(seats.length, "seats", counts.join(","));
})();
