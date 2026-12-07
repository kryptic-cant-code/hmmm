// Evidence-board assets (light paper theme) -> ./img2
const sharp = require("sharp");
const fs = require("fs");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa");
const D = "img2";
fs.mkdirSync(D, { recursive: true });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const J = (a) => (rnd() * 2 - 1) * a;

// Torn outline of a rectangle. amp = jitter in px, step = segment length
function torn(x0, y0, x1, y1, amp, step, sides = "tlrb") {
  const pts = [];
  const edge = (ax, ay, bx, by, rough) => {
    const len = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(len / step));
    const nx = -(by - ay) / len, ny = (bx - ax) / len;
    let w = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      w = Math.max(-amp * 1.6, Math.min(amp * 1.6, w * 0.82 + J(amp * 0.7)));
      let o = rough ? w + J(amp * 0.35) + (rnd() < 0.04 ? J(amp * 1.8) : 0) : 0;
      pts.push([ax + (bx - ax) * t + nx * o, ay + (by - ay) * t + ny * o]);
    }
  };
  edge(x0, y0, x1, y0, sides.includes("t"));
  edge(x1, y0, x1, y1, sides.includes("r"));
  edge(x1, y1, x0, y1, sides.includes("b"));
  edge(x0, y1, x0, y0, sides.includes("l"));
  return "M" + pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L") + " Z";
}

const PAPER_DEFS = (id, seedN, op = 0.22) => `
  <filter id="${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seedN}" result="fine"/>
    <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 0 0.28  0 0 0 -1.4 ${0.75 + op}" result="fineC"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves="3" seed="${seedN + 5}" result="blot"/>
    <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 -0.9 0.42" result="blotC"/>
    <feMerge><feMergeNode in="blotC"/><feMergeNode in="fineC"/></feMerge>
  </filter>
  <filter id="${id}sh" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>`;

function fingerprint(cx, cy, s, op) {
  let d = "";
  for (let i = 0; i < 26; i++) {
    const rx = 10 * s + i * 7.5 * s, ry = 14 * s + i * 9.5 * s;
    const gaps = [];
    let a = rnd() * 360;
    const segs = 3 + Math.floor(rnd() * 3);
    for (let k = 0; k < segs; k++) {
      const a0 = a, a1 = a + 40 + rnd() * 70;
      a = a1 + 8 + rnd() * 25;
      const p = (ang) => [cx + rx * Math.cos((ang * Math.PI) / 180), cy + ry * Math.sin((ang * Math.PI) / 180) * (ang % 360 > 180 ? 1 : 0.92)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      gaps.push(`<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${rx},${ry} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}"/>`);
    }
    d += gaps.join("");
  }
  return `<g fill="none" stroke="#3A2F28" stroke-width="${4.2 * s}" stroke-linecap="round" opacity="${op}">${d}</g>`;
}

async function paperBg() {
  const W = 2400, H = 1350;
  const back = torn(70, 30, W - 25, H - 10, 10, 7);
  const main = torn(40, 34, W - 48, H - 62, 8, 5);
  const rim = torn(30, 24, W - 38, H - 52, 10, 5);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>${PAPER_DEFS("pp", 4)}
    <filter id="ch"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.24 0 0 0 0 0.23 0 0 0 -1.2 0.9"/></filter>
    <clipPath id="cm"><path d="${main}"/></clipPath>
  </defs>
  <rect width="100%" height="100%" fill="#2E2C2B"/>
  <rect width="100%" height="100%" filter="url(#ch)" opacity="0.6"/>
  ${fingerprint(110, H - 120, 1.6, 0.18).replace("#3A2F28", "#8E8A86")}
  <g transform="rotate(0.7 ${W / 2} ${H / 2})"><path d="${back}" fill="#000" opacity="0.45" filter="url(#ppsh)" transform="translate(6,10)"/>
    <path d="${back}" fill="#DED3BD"/></g>
  <path d="${rim}" fill="#000" opacity="0.5" filter="url(#ppsh)" transform="translate(4,8)"/>
  <path d="${rim}" fill="#FAF7F0"/>
  <path d="${main}" fill="#EFE7D6"/>
  <g clip-path="url(#cm)"><rect width="100%" height="100%" filter="url(#pp)" opacity="0.55"/>
    ${fingerprint(W - 260, H - 240, 1.9, 0.055)}</g>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/bg_paper.png`);
}

// White torn photo frame (photo sits on top of it)
async function frame(name, w, h, bottomExtra) {
  const m = 48, W = w + 2 * m, H = h + 2 * m + bottomExtra, pad = 18;
  const p = torn(pad, pad, W - pad, H - pad, 4.5, 9);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.5 0 0 0 0 0.47 0 0 0 0 0.42 0 0 0 -1.5 0.8"/></filter>
  <clipPath id="c"><path d="${p}"/></clipPath></defs>
  <path d="${p}" fill="#000" opacity="0.45" filter="url(#s)" transform="translate(3,7)"/>
  <path d="${p}" fill="#FBF9F4"/>
  <g clip-path="url(#c)"><rect width="100%" height="100%" filter="url(#t)" opacity="0.25"/></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/${name}.png`);
}

// Light, sepia-grey photo placeholder (a real picture: right-click > Change Picture)
async function placeholder(file, w, h, name, source) {
  const s = w / 600;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs><radialGradient id="v" cx="50%" cy="40%" r="75%"><stop offset="0%" stop-color="#9C958B"/><stop offset="100%" stop-color="#5F5952"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#v)"/>
  <g fill="#47423C"><circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.17}"/>
  <path d="M ${w * 0.18} ${h} C ${w * 0.18} ${h * 0.66}, ${w * 0.32} ${h * 0.6}, ${w / 2} ${h * 0.6} C ${w * 0.68} ${h * 0.6}, ${w * 0.82} ${h * 0.66}, ${w * 0.82} ${h} Z"/></g>
  <text x="${28 * s}" y="${58 * s}" font-family="DejaVu Sans Mono" font-size="${28 * s}" font-weight="bold" fill="#F2C230">INSERT PHOTO</text>
  <rect x="0" y="${h - 150 * s}" width="${w}" height="${150 * s}" fill="#24211E" fill-opacity="0.82"/>
  <text x="${28 * s}" y="${h - 96 * s}" font-family="Liberation Sans" font-size="${36 * s}" font-weight="bold" fill="#F5F0E6">${esc(name)}</text>
  <text x="${28 * s}" y="${h - 58 * s}" font-family="Liberation Sans" font-size="${21 * s}" fill="#CFC7BA">${esc(source)}</text>
  <text x="${28 * s}" y="${h - 26 * s}" font-family="DejaVu Sans Mono" font-size="${18 * s}" fill="#A79F92">Right-click &gt; Change Picture</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/${file}.png`);
}

async function pin() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">
  <defs><radialGradient id="h" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#FF6B6B"/><stop offset="55%" stop-color="#D7192A"/><stop offset="100%" stop-color="#7E0A14"/></radialGradient>
  <radialGradient id="b" cx="40%" cy="35%" r="70%"><stop offset="0%" stop-color="#F0434F"/><stop offset="100%" stop-color="#8E0C17"/></radialGradient>
  <filter id="s"><feGaussianBlur stdDeviation="5"/></filter></defs>
  <ellipse cx="128" cy="150" rx="46" ry="22" fill="#000" opacity="0.35" filter="url(#s)"/>
  <ellipse cx="106" cy="136" rx="46" ry="34" fill="url(#b)"/>
  <rect x="86" y="88" width="40" height="46" rx="10" fill="#B8121F"/>
  <ellipse cx="106" cy="86" rx="52" ry="44" fill="url(#h)"/>
  <ellipse cx="88" cy="68" rx="16" ry="10" fill="#fff" opacity="0.55" transform="rotate(-25 88 68)"/></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/pin.png`);
}

async function tape() {
  const W = 360, H = 110;
  const p = torn(10, 14, W - 10, H - 14, 6, 6, "lr");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="2"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.6 0 0 0 0 0.55 0 0 0 0 0.4 0 0 0 -1 0.6"/></filter><clipPath id="c"><path d="${p}"/></clipPath></defs>
  <path d="${p}" fill="#E9DDB8" fill-opacity="0.78"/>
  <g clip-path="url(#c)"><rect width="100%" height="100%" filter="url(#t)" opacity="0.4"/></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/tape.png`);
}

async function cautionTape() {
  const W = 3000, H = 130;
  let t = "";
  for (let x = -40; x < W; x += 1010) t += `<text x="${x}" y="92" font-family="Anton" font-size="72" fill="#141414" letter-spacing="3">EPSTEIN FILES · DO NOT RELEASE ·</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s"><feGaussianBlur stdDeviation="5"/></filter></defs>
  <rect x="0" y="12" width="${W}" height="${H - 24}" fill="#000" opacity="0.35" filter="url(#s)"/>
  <rect x="0" y="8" width="${W}" height="${H - 24}" fill="#F2C230"/>${t}
  <rect x="0" y="8" width="${W}" height="${H - 24}" fill="#fff" opacity="0.08"/></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/caution.png`);
}

// Manila case folder, front view with tab
async function folder(name, label, wIn, hIn, box = true) {
  const W = Math.round(wIn * 160), H = Math.round(hIn * 160), tabW = Math.min(420, W * 0.42);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s" x="-5%" y="-5%" width="110%" height="115%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="6"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.45 0 0 0 0 0.35 0 0 0 0 0.2 0 0 0 -1.3 0.75"/></filter>
  <clipPath id="c"><path d="M14,58 L14,${H - 18} L${W - 16},${H - 18} L${W - 16},58 Z"/></clipPath></defs>
  <path d="M14,20 Q14,10 24,10 L${tabW - 30},10 Q${tabW - 14},10 ${tabW},40 L${W - 26},40 Q${W - 16},40 ${W - 16},50 L${W - 16},${H - 18} L14,${H - 18} Z" fill="#000" opacity="0.4" filter="url(#s)" transform="translate(4,8)"/>
  <path d="M14,20 Q14,10 24,10 L${tabW - 30},10 Q${tabW - 14},10 ${tabW},40 L${W - 26},40 Q${W - 16},40 ${W - 16},50 L${W - 16},${H - 18} L14,${H - 18} Z" fill="#C9A867"/>
  <path d="M14,58 L${W - 16},58 L${W - 16},${H - 18} L14,${H - 18} Z" fill="#DDBF81"/>
  <g clip-path="url(#c)"><rect width="100%" height="100%" filter="url(#t)" opacity="0.35"/></g>
  ${box ? `<rect x="${W - 150}" y="${H - 70}" width="110" height="30" fill="none" stroke="#9A7B44" stroke-width="3"/>` : ""}
  ${label ? `<text x="34" y="38" font-family="DejaVu Sans Mono" font-weight="bold" font-size="22" fill="#5A4524">${esc(label)}</text>` : ""}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/${name}.png`);
}

// Red scalloped ticket
async function ticket(name, wIn, hIn, color = "#A51D24") {
  const W = Math.round(wIn * 160), H = Math.round(hIn * 160), r = 9, step = 30;
  let holes = "";
  for (let x = step / 2; x < W; x += step) holes += `<circle cx="${x}" cy="0" r="${r}"/><circle cx="${x}" cy="${H}" r="${r}"/>`;
  for (let y = step / 2; y < H; y += step) holes += `<circle cx="0" cy="${y}" r="${r}"/><circle cx="${W}" cy="${y}" r="${r}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W + 30}" height="${H + 30}">
  <defs><mask id="m"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/><g fill="#000">${holes}</g></mask>
  <filter id="s"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.2 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.2 0.7"/></filter></defs>
  <g transform="translate(9,9)"><rect width="${W}" height="${H}" mask="url(#m)" fill="#000" opacity="0.35" filter="url(#s)" transform="translate(3,6)"/>
  <rect width="${W}" height="${H}" mask="url(#m)" fill="${color}"/>
  <rect width="${W}" height="${H}" mask="url(#m)" filter="url(#t)" opacity="0.25"/></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/${name}.png`);
}

// Torn paper note / strip
async function note(name, wIn, hIn, fill, sides = "tlrb") {
  const W = Math.round(wIn * 160), H = Math.round(hIn * 160), pad = 16;
  const p = torn(pad, pad, W - pad, H - pad, 5, 9, sides);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s" x="-5%" y="-10%" width="110%" height="130%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="8"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.42 0 0 0 0 0.36 0 0 0 0 0.28 0 0 0 -1.4 0.8"/></filter>
  <clipPath id="c"><path d="${p}"/></clipPath></defs>
  <path d="${p}" fill="#000" opacity="0.35" filter="url(#s)" transform="translate(3,6)"/>
  <path d="${p}" fill="${fill}"/>
  <g clip-path="url(#c)"><rect width="100%" height="100%" filter="url(#t)" opacity="0.4"/></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/${name}.png`);
}

// Index card with ruled lines
async function indexCard(name, wIn, hIn) {
  const W = Math.round(wIn * 160), H = Math.round(hIn * 160);
  let lines = "";
  for (let y = 110; y < H - 20; y += 44) lines += `<line x1="16" x2="${W - 26}" y1="${y}" y2="${y}" stroke="#9DB7D0" stroke-width="2" opacity="0.6"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <rect x="16" y="16" width="${W - 40}" height="${H - 40}" fill="#000" opacity="0.3" filter="url(#s)" transform="translate(3,6)"/>
  <rect x="16" y="16" width="${W - 40}" height="${H - 40}" fill="#FCFBF7"/>
  <line x1="16" x2="${W - 24}" y1="70" y2="70" stroke="#D0474F" stroke-width="3" opacity="0.8"/>${lines}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/${name}.png`);
}

async function redactedDoc() {
  const W = 800, H = 1000;
  let lines = "", y = 250;
  for (let i = 0; i < 16; i++) {
    const len = 520 + Math.floor(rnd() * 120);
    lines += `<rect x="90" y="${y}" width="${len}" height="12" fill="#A39C8E"/>`;
    if (rnd() > 0.45) { const bx = 90 + Math.floor(rnd() * 240), bw = 120 + Math.floor(rnd() * 260); lines += `<rect x="${bx}" y="${y - 9}" width="${bw}" height="30" fill="#111"/>`; }
    y += 42;
  }
  const p = torn(20, 20, W - 20, H - 20, 3, 10, "b");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="5"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.4 0 0 0 0 0.35 0 0 0 0 0.25 0 0 0 -1.4 0.8"/></filter><clipPath id="c"><path d="${p}"/></clipPath></defs>
  <path d="${p}" fill="#000" opacity="0.4" filter="url(#s)" transform="translate(4,9)"/>
  <path d="${p}" fill="#FBF9F3"/>
  <g clip-path="url(#c)"><rect width="100%" height="100%" filter="url(#t)" opacity="0.35"/></g>
  <text x="90" y="120" font-family="DejaVu Sans Mono" font-size="32" font-weight="bold" fill="#2A2A2A">CASE FILE · RELEASED</text>
  <rect x="90" y="150" width="420" height="10" fill="#A39C8E"/><rect x="90" y="185" width="300" height="10" fill="#A39C8E"/>${lines}
  <g transform="rotate(-14 560 860)"><rect x="380" y="815" width="360" height="90" fill="none" stroke="#B3261E" stroke-width="7"/>
  <text x="560" y="880" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="52" font-weight="bold" fill="#B3261E">REDACTED</text></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/redacted.png`);
}

// Yellow evidence marker tent with number
async function marker(n) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220">
  <defs><filter id="s"><feGaussianBlur stdDeviation="5"/></filter></defs>
  <ellipse cx="110" cy="200" rx="90" ry="12" fill="#000" opacity="0.35" filter="url(#s)"/>
  <path d="M140,30 L190,190 L150,196 Z" fill="#B88A10"/>
  <path d="M40,30 L140,30 L150,196 L14,196 Z" fill="#F2C230"/>
  <rect x="40" y="30" width="100" height="10" fill="#fff" opacity="0.25"/>
  <text x="84" y="160" text-anchor="middle" font-family="Anton" font-size="110" fill="#141414">${n}</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${D}/marker_${n}.png`);
}

// Paper-coloured speckles: laid over red headline text to make it look stamped/distressed
async function speckle() {
  const W = 2400, H = 420;
  let c = "";
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * W, y = rnd() * H, r = rnd() < 0.85 ? 0.8 + rnd() * 2 : 2 + rnd() * 4;
    c += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(1)}" ry="${(r * (0.5 + rnd())).toFixed(1)}" transform="rotate(${Math.floor(rnd() * 180)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }
  for (let i = 0; i < 70; i++) { const x = rnd() * W, y = rnd() * H; c += `<rect x="${x}" y="${y}" width="${20 + rnd() * 90}" height="${1 + rnd() * 2}" transform="rotate(${J(20)} ${x} ${y})"/>`; }
  // white-on-black mask -> alpha channel of a solid paper-coloured layer (no dark fringes)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><g fill="#fff">${c}</g></svg>`;
  const mask = await sharp(Buffer.from(svg)).greyscale().raw().toBuffer();
  const out = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) { out[i * 4] = 0xE6; out[i * 4 + 1] = 0xDD; out[i * 4 + 2] = 0xCC; out[i * 4 + 3] = mask[i]; }
  await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toFile(`${D}/speckle.png`);
}

async function flags() {
  const W = 600;
  const uk = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W / 2}" viewBox="0 0 60 30">
  <clipPath id="s"><rect width="60" height="30"/></clipPath><clipPath id="t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>
  <g clip-path="url(#s)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>
  <path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/>
  <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;
  const no = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.round(W * 16 / 22)}" viewBox="0 0 22 16">
  <rect width="22" height="16" fill="#BA0C2F"/><rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="22" height="4" fill="#fff"/>
  <rect x="7" width="2" height="16" fill="#00205B"/><rect y="7" width="22" height="2" fill="#00205B"/></svg>`;
  let stripes = "", stars = "";
  for (let i = 0; i < 13; i++) stripes += `<rect y="${i * 10}" width="190" height="10" fill="${i % 2 ? "#fff" : "#B22234"}"/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < (r % 2 ? 5 : 6); c++) stars += `<circle cx="${(r % 2 ? 12.6 : 6.3) + c * 12.6}" cy="${5.4 + r * 7}" r="2" fill="#fff"/>`;
  const us = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.round(W * 130 / 190)}" viewBox="0 0 190 130">${stripes}<rect width="76" height="70" fill="#3C3B6E"/>${stars}</svg>`;
  // print-like: slightly desaturated
  for (const [n, s] of [["uk", uk], ["no", no], ["us", us]]) await sharp(Buffer.from(s)).modulate({ saturation: 0.8 }).png().toFile(`${D}/flag_${n}.png`);
}

async function icon(name, Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  await sharp(Buffer.from(svg)).png().toFile(`${D}/ic_${name}.png`);
}

(async () => {
  await paperBg();
  await pin(); await tape(); await cautionTape(); await speckle(); await redactedDoc(); await flags();
  for (const n of [1, 2, 3]) await marker(n);
  // frames: square photo, 5:6 portrait, 4:3, flag 3:2
  await frame("frame_sq", 600, 600, 0);
  await frame("frame_pt", 600, 720, 0);
  await frame("frame_flag", 600, 400, 0);
  await folder("folder_a", "", 3.85, 1.95);
  await note("note_deal", 4.35, 2.55, "#FBF9F3");
  await note("note_tile", 3.85, 3.75, "#FBF9F3");
  await folder("folder_b", "", 5.9, 3.1);
  await folder("folder_c", "", 4.3, 1.15, false);
  await ticket("ticket_usvi", 5.9, 3.25);
  await ticket("ticket_act2", 4.65, 2.75);
  await ticket("ticket_wide", 12.1, 1.15);
  await ticket("ticket_banner", 12.1, 0.85);
  await note("note_wide", 12.3, 1.15, "#FBF9F3");
  await note("note_card", 3.9, 3.95, "#FBF9F3");
  await note("note_big", 6.2, 4.95, "#FBF9F3");
  await note("note_strip", 12.3, 0.95, "#F5EFE1");
  await note("note_sources", 12.3, 5.2, "#FBF9F3");
  await indexCard("index_q", 12.3, 1.35);
  await indexCard("index_puzzle", 4.9, 2.1);
  const P = [
    ["p_epstein", 600, 720, "Jeffrey Epstein", "Booking or sex-offender registry photo (public record)"],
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
  const INK = "2A2522", RED = "A51D24", CREAM = "FBF7EE";
  for (const [n, c] of [["scale", fa.FaBalanceScale], ["gavel", fa.FaGavel], ["landmark", fa.FaLandmark], ["dollar", fa.FaDollarSign],
    ["handshake", fa.FaHandshake], ["plane", fa.FaPlane], ["home", fa.FaHome], ["island", fa.FaUmbrellaBeach], ["users", fa.FaUsers],
    ["tv", fa.FaTv], ["file", fa.FaFileAlt], ["box", fa.FaRegSquare], ["search", fa.FaSearch]]) await icon(n, c, INK);
  await icon("pin_map", fa.FaMapMarkerAlt, CREAM);
  await icon("landmark_red", fa.FaLandmark, RED);
  await icon("check", fa.FaCheck, "FFFFFF");
  await icon("times", fa.FaTimes, "FFFFFF");
  await icon("excl", fa.FaExclamation, "FFFFFF");
  console.log(fs.readdirSync(D).length, "assets");
})();
