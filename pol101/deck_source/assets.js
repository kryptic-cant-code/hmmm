// Generates every raster asset for the deck into ./img
const sharp = require("sharp");
const fs = require("fs");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa");
fs.mkdirSync("img", { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Seeded noise so rebuilds are identical
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

async function grain(w, h, alpha) {
  const buf = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = Math.floor(rnd() * 255);
    buf[i * 4] = v; buf[i * 4 + 1] = v; buf[i * 4 + 2] = v;
    buf[i * 4 + 3] = Math.floor(rnd() * alpha);
  }
  return sharp(buf, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

async function background() {
  const W = 1920, H = 1080;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><radialGradient id="g" cx="50%" cy="42%" r="75%">
    <stop offset="0%" stop-color="#1C2027"/><stop offset="60%" stop-color="#111317"/><stop offset="100%" stop-color="#060708"/>
  </radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: await grain(W, H, 22) }])
    .png().toFile("img/bg.png");
  // pure black with very faint grain, for slides 1 and 8
  const svg2 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#030304"/></svg>`;
  await sharp(Buffer.from(svg2)).composite([{ input: await grain(W, H, 14) }]).png().toFile("img/bg_black.png");
}

// Photo placeholder: a real picture so the user can right-click > Change Picture
async function placeholder(file, w, h, name, source) {
  const s = w / 600;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs><radialGradient id="v" cx="50%" cy="40%" r="70%">
    <stop offset="0%" stop-color="#2A2E35"/><stop offset="100%" stop-color="#121418"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#v)"/>
  <g fill="#3A3F48">
    <circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.17}"/>
    <path d="M ${w * 0.18} ${h} C ${w * 0.18} ${h * 0.66}, ${w * 0.32} ${h * 0.6}, ${w / 2} ${h * 0.6} C ${w * 0.68} ${h * 0.6}, ${w * 0.82} ${h * 0.66}, ${w * 0.82} ${h} Z"/>
  </g>
  <rect x="${8 * s}" y="${8 * s}" width="${w - 16 * s}" height="${h - 16 * s}" fill="none" stroke="#6B7280" stroke-width="${3 * s}" stroke-dasharray="${14 * s} ${10 * s}"/>
  <text x="${28 * s}" y="${56 * s}" font-family="Courier New, monospace" font-size="${26 * s}" fill="#D23A2E" font-weight="bold">INSERT PHOTO</text>
  <rect x="0" y="${h - 150 * s}" width="${w}" height="${150 * s}" fill="#0B0C0E" fill-opacity="0.85"/>
  <text x="${28 * s}" y="${h - 96 * s}" font-family="Arial, sans-serif" font-size="${36 * s}" font-weight="bold" fill="#F2EFE8">${esc(name)}</text>
  <text x="${28 * s}" y="${h - 58 * s}" font-family="Arial, sans-serif" font-size="${21 * s}" fill="#A7AFBC">${esc(source)}</text>
  <text x="${28 * s}" y="${h - 26 * s}" font-family="Courier New, monospace" font-size="${18 * s}" fill="#6B7280">Right-click &gt; Change Picture</text>
  </svg>`;
  await sharp(Buffer.from(svg)).grayscale().png().toFile(`img/${file}.png`);
}

async function redactedDoc() {
  const W = 800, H = 1000;
  let lines = "";
  let y = 250;
  const r = () => rnd();
  for (let i = 0; i < 16; i++) {
    const len = 520 + Math.floor(r() * 120);
    lines += `<rect x="90" y="${y}" width="${len}" height="12" fill="#9A9488"/>`;
    if (r() > 0.45) {
      const bx = 90 + Math.floor(r() * 240), bw = 120 + Math.floor(r() * 260);
      lines += `<rect x="${bx}" y="${y - 9}" width="${bw}" height="30" fill="#111111"/>`;
    }
    y += 42;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="#E7E0CF"/>
  <text x="90" y="120" font-family="Courier New, monospace" font-size="34" font-weight="bold" fill="#2A2A2A">CASE FILE · RELEASED</text>
  <rect x="90" y="150" width="420" height="10" fill="#9A9488"/>
  <rect x="90" y="185" width="300" height="10" fill="#9A9488"/>
  ${lines}
  <g transform="rotate(-14 560 860)">
    <rect x="380" y="815" width="360" height="90" fill="none" stroke="#B3261E" stroke-width="7"/>
    <text x="560" y="880" text-anchor="middle" font-family="Courier New, monospace" font-size="52" font-weight="bold" fill="#B3261E">REDACTED</text>
  </g></svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: await grain(W, H, 30) }]).png().toFile("img/redacted.png");
}

async function flags() {
  const W = 600, H = 360;
  const uk = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W / 2}" viewBox="0 0 60 30">
  <clipPath id="s"><rect width="60" height="30"/></clipPath>
  <clipPath id="t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>
  <g clip-path="url(#s)">
  <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
  <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>
  <path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#t)" stroke="#C8102E" stroke-width="4"/>
  <path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/>
  <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;
  const no = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.round(W * 16 / 22)}" viewBox="0 0 22 16">
  <rect width="22" height="16" fill="#BA0C2F"/>
  <rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="22" height="4" fill="#fff"/>
  <rect x="7" width="2" height="16" fill="#00205B"/><rect y="7" width="22" height="2" fill="#00205B"/></svg>`;
  let stripes = "";
  for (let i = 0; i < 13; i++) stripes += `<rect y="${i * 10}" width="190" height="10" fill="${i % 2 ? "#fff" : "#B22234"}"/>`;
  let stars = "";
  for (let r = 0; r < 9; r++) for (let c = 0; c < (r % 2 ? 5 : 6); c++) {
    const x = (r % 2 ? 12.6 : 6.3) + c * 12.6, y = 5.4 + r * 7;
    stars += `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`;
  }
  const us = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.round(W * 130 / 190)}" viewBox="0 0 190 130">
  ${stripes}<rect width="76" height="70" fill="#3C3B6E"/>${stars}</svg>`;
  await sharp(Buffer.from(uk)).png().toFile("img/flag_uk.png");
  await sharp(Buffer.from(no)).png().toFile("img/flag_no.png");
  await sharp(Buffer.from(us)).png().toFile("img/flag_us.png");
}

async function icon(name, Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  await sharp(Buffer.from(svg)).png().toFile(`img/ic_${name}.png`);
}

(async () => {
  await background();
  await redactedDoc();
  await flags();
  const P = [
    ["p_epstein", 900, 1080, "Jeffrey Epstein", "Booking or sex-offender registry photo (public record)"],
    ["p_clinton", 600, 600, "Bill Clinton", "Official White House portrait (public domain)"],
    ["p_trump", 600, 600, "Donald Trump", "Official White House portrait (public domain)"],
    ["p_barak", 600, 600, "Ehud Barak", "US Department of Defense photo (public domain)"],
    ["p_mandelson", 600, 600, "Peter Mandelson", "UK Government or EU photo (check licence)"],
    ["p_summers", 600, 600, "Larry Summers", "Official US Treasury portrait (public domain)"],
    ["p_acosta", 600, 720, "Alexander Acosta", "Official US Dept. of Labor portrait (public domain)"],
    ["p_massie", 600, 720, "Thomas Massie (R)", "Official House portrait (public domain)"],
    ["p_khanna", 600, 720, "Ro Khanna (D)", "Official House portrait (public domain)"],
    ["p_andrew", 600, 600, "Andrew Mountbatten-Windsor", "UK Ministry of Defence photo (Open Govt Licence)"],
    ["p_jagland", 600, 600, "Thorbjørn Jagland", "Council of Europe photo (check licence)"],
  ];
  for (const p of P) await placeholder(...p);
  const OFF = "F2EFE8", RED = "D23A2E", MUTE = "A7AFBC", AMB = "D99A1E", GRN = "2E9C83";
  await icon("scale", fa.FaBalanceScale, OFF);
  await icon("gavel", fa.FaGavel, OFF);
  await icon("landmark", fa.FaLandmark, OFF);
  await icon("landmark_mute", fa.FaLandmark, MUTE);
  await icon("dollar", fa.FaDollarSign, OFF);
  await icon("handshake", fa.FaHandshake, OFF);
  await icon("plane", fa.FaPlane, OFF);
  await icon("home", fa.FaHome, OFF);
  await icon("island", fa.FaUmbrellaBeach, OFF);
  await icon("pin", fa.FaMapMarkerAlt, AMB);
  await icon("equals", fa.FaEquals, MUTE);
  await icon("news", fa.FaNewspaper, OFF);
  await icon("check", fa.FaCheck, "FFFFFF");
  await icon("times", fa.FaTimes, "FFFFFF");
  await icon("excl", fa.FaExclamation, "111317");
  await icon("box", fa.FaRegSquare, OFF);
  await icon("file", fa.FaFileAlt, OFF);
  await icon("arrow", fa.FaLongArrowAltRight, MUTE);
  await icon("users", fa.FaUsers, OFF);
  await icon("tv", fa.FaTv, OFF);
  console.log(fs.readdirSync("img").length, "assets");
})();
