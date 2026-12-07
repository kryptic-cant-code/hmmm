// Extra assets for the opening slide and the new title slide -> ./img2
const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa");
const D = "img2";
const INK = "#2A2522", INK2 = "#4A423B", RED = "#A51D24", MUSTARD = "#B07D12", CREAM = "#FBF7EE";

// Scales of justice. tilt < 0 lowers the left ("RICH") pan.
function scale(tilt, bag) {
  const cx = 500, py = 205, half = 370, r = (tilt * Math.PI) / 180;
  const end = (s) => [cx + s * half * Math.cos(r), py + s * half * Math.sin(r)];
  const pan = ([x, y], label, withBag) => {
    const rim = y + 300;
    let g = `<line x1="${x}" y1="${y}" x2="${x - 140}" y2="${rim}" stroke="${INK2}" stroke-width="5"/>
      <line x1="${x}" y1="${y}" x2="${x + 140}" y2="${rim}" stroke="${INK2}" stroke-width="5"/>
      <line x1="${x}" y1="${y}" x2="${x}" y2="${rim}" stroke="${INK2}" stroke-width="4" stroke-dasharray="10 6"/>`;
    if (withBag) {
      g += `<path d="M${x - 30},${rim - 118} L${x + 30},${rim - 118} L${x + 14},${rim - 92} L${x - 14},${rim - 92} Z" fill="${MUSTARD}"/>
        <rect x="${x - 26}" y="${rim - 98}" width="52" height="12" rx="5" fill="#7A560C"/>
        <ellipse cx="${x}" cy="${rim - 32}" rx="78" ry="66" fill="${MUSTARD}"/>
        <text x="${x}" y="${rim - 6}" text-anchor="middle" font-family="Anton" font-size="84" fill="${CREAM}">$</text>`;
    }
    g += `<path d="M${x - 160},${rim} Q${x},${rim + 110} ${x + 160},${rim} Z" fill="${INK}"/>
      <ellipse cx="${x}" cy="${rim}" rx="160" ry="13" fill="${INK2}"/>
      <rect x="${x - 105}" y="${rim + 75}" width="210" height="72" rx="6" fill="${RED}"/>
      <text x="${x}" y="${rim + 132}" text-anchor="middle" font-family="Anton" font-size="52" letter-spacing="3" fill="${CREAM}">${label}</text>`;
    return g;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="900"><g transform="translate(60,0)">
  <ellipse cx="500" cy="868" rx="270" ry="20" fill="#000" opacity="0.18"/>
  <path d="M320,858 L680,858 L625,805 L375,805 Z" fill="${INK}"/>
  <rect x="395" y="790" width="210" height="18" rx="4" fill="${INK2}"/>
  <rect x="486" y="175" width="28" height="620" fill="${INK}"/>
  <circle cx="500" cy="150" r="30" fill="${RED}"/>
  <g transform="rotate(${tilt} ${cx} ${py})">
    <rect x="${cx - half - 10}" y="${py - 10}" width="${2 * half + 20}" height="20" rx="10" fill="${INK}"/>
    <circle cx="${cx - half}" cy="${py}" r="15" fill="${INK2}"/><circle cx="${cx + half}" cy="${py}" r="15" fill="${INK2}"/>
  </g>
  <circle cx="${cx}" cy="${py}" r="22" fill="${INK2}"/>
  ${pan(end(-1), "RICH", bag)}
  ${pan(end(1), "POOR", false)}
  </g></svg>`;
}

let seed = 21;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const J = (a) => (rnd() * 2 - 1) * a;
function torn(x0, y0, x1, y1, amp, step) {
  const pts = [];
  const edge = (ax, ay, bx, by) => {
    const len = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(len / step));
    const nx = -(by - ay) / len, ny = (bx - ax) / len;
    let w = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      w = Math.max(-amp * 1.6, Math.min(amp * 1.6, w * 0.82 + J(amp * 0.7)));
      pts.push([ax + (bx - ax) * t + nx * w, ay + (by - ay) * t + ny * w]);
    }
  };
  edge(x0, y0, x1, y0); edge(x1, y0, x1, y1); edge(x1, y1, x0, y1); edge(x0, y1, x0, y0);
  return "M" + pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L") + " Z";
}

// Polaroid-style frame: photo 600x720 sits 48px in from the top/left; 130px caption strip at the bottom
async function polaroid() {
  const m = 48, W = 600 + 2 * m, H = 720 + 2 * m + 130, pad = 18;
  const p = torn(pad, pad, W - pad, H - pad, 4.5, 6);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="s" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="t"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.5 0 0 0 0 0.47 0 0 0 0 0.42 0 0 0 -1.5 0.8"/></filter>
  <clipPath id="c"><path d="${p}"/></clipPath></defs>
  <path d="${p}" fill="#000" opacity="0.45" filter="url(#s)" transform="translate(3,7)"/>
  <path d="${p}" fill="#FBF9F4"/>
  <g clip-path="url(#c)"><rect width="100%" height="100%" filter="url(#t)" opacity="0.25"/></g></svg>`;
  await sharp(Buffer.from(svg)).png({ palette: true, quality: 92 }).toFile(`${D}/frame_polaroid.png`);
}

(async () => {
  await sharp(Buffer.from(scale(0, false))).png({ palette: true, quality: 95 }).toFile(`${D}/scale_level.png`);
  await sharp(Buffer.from(scale(-13, true))).png({ palette: true, quality: 95 }).toFile(`${D}/scale_tilt.png`);
  await polaroid();
  const svg = RDS.renderToStaticMarkup(React.createElement(fa.FaHandPaper, { color: CREAM, size: "256" }));
  await sharp(Buffer.from(svg)).png().toFile(`${D}/ic_hand.png`);
  console.log("ok");
})();
