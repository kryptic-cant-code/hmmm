// Evidence-board deck, final (33 slides): new opening slide + title slide, projector-sized text.
// Click builds are added by anim.py: "b<k>_..." appears on click k, "x<k>_..." fades out on click k.
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/b04d7934-3238-44d7-b62b-083d7dcb61e7_9c516fd4-d768-4238-98d0-9772e4cf70fa/pptx/scripts/apply_theme.js");

const NOTES = JSON.parse(fs.readFileSync("notes33.json", "utf8"));
const OUT = process.argv[2] || "deck3.pptx";

const C = {
  paper: "EFE7D6", ink: "2A2522", ink2: "4A423B", mute: "6E645B", red: "A51D24", string: "C8102E",
  mustard: "9A6C0E", green: "3E7B4F", bar: "6E655C", grid: "D3C7B0", cream: "FBF7EE", yellow: "F2C230", off: "B5AA98",
};
const THEME = {
  name: "Evidence Board", headFontFace: "Impact", bodyFontFace: "Courier New",
  colors: { dk1: "2A2522", lt1: "FBF7EE", dk2: "4A423B", lt2: "EFE7D6", accent1: "A51D24", accent2: "C8102E",
    accent3: "B07D12", accent4: "3E7B4F", accent5: "6E655C", accent6: "F2C230", hlink: "A51D24", folHlink: "7A6F65" },
};
const HEAD = "Impact", TYPE = "Courier New";
// Names in speaking order (S1–S4)
const NAMES = ["RAIYAN", "JISAN", "SHAILA", "FARIN"];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Jeffrey Epstein and His Relationship with Politics";
pres.subject = "POL 101 Group 4 (Four Musketeers): Jeffrey Epstein and the Limits of Democratic Accountability";
pres.theme = { headFontFace: HEAD, bodyFontFace: TYPE };
pres.defineSlideMaster({
  title: "PAPER",
  background: { path: "img2/bg_paper.jpg" },
  objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.72, w: 12.1, h: 0.85,
    fontFace: HEAD, fontSize: 42, color: C.red, valign: "middle", align: "left", margin: 0 }, text: "" } }],
  slideNumber: { x: 12.25, y: 6.75, w: 0.5, h: 0.3, fontFace: TYPE, fontSize: 11, bold: true, color: C.mute, align: "right" },
});

const W = 13.333;
const IMG = (n) => (n.includes(".") ? `img2/${n}` : `img2/${n}.png`);

// ---------- helpers ----------
// Typewriter text is bold by default so it survives a projector; headline (Impact) text is never bolded.
function T(s, text, o) {
  const isType = !o.fontFace || o.fontFace === TYPE;
  s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: TYPE, fontSize: 16, color: C.ink, valign: "top", bold: isType }, o));
}
function R(s, o) { s.addShape(o.oval ? pres.shapes.OVAL : pres.shapes.RECTANGLE, o); }
function img(s, name, x, y, w, h, objectName, extra) {
  s.addImage(Object.assign({ path: IMG(name), x, y, w, h, objectName, altText: objectName }, extra || {}));
}
function grain(s, x, y, w, h, name) { img(s, "speckle", x, y, w, h, name, { sizing: { type: "cover", w, h } }); }
function title(s, text) {
  s.addText(text, { placeholder: "title" });
  grain(s, 0.6, 0.72, Math.min(12.1, text.length * 0.32 + 0.3), 0.85, "title_grain");
}
function string(s, x1, y1, x2, y2, name, width = 2) {
  s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
    flipH: (x2 - x1) * (y2 - y1) < 0, line: { color: C.string, width }, objectName: name });
}
function pin(s, x, y, name, sz = 0.42) { img(s, "pin", x - 0.48 * sz, y - 0.39 * sz, sz, sz, name); }
function tape(s, x, y, w, rot, name) { img(s, "tape", x, y, w, w * 110 / 360, name, { rotate: rot }); }
function photo(s, ph, x, y, w, h, name, kind, rot = 0) {
  const m = (48 / 600) * w;
  img(s, "frame_" + kind, x - m, y - m, w + 2 * m, h + 2 * m, name + "_frame", { rotate: rot });
  img(s, ph, x, y, w, h, name, { rotate: rot });
}
function stamp(s, text, x, y, w, h, rot, name, o) {
  T(s, text, Object.assign({ x, y, w, h, rotate: rot, fontSize: 18, color: C.red, align: "center", valign: "middle",
    line: { color: C.red, width: 2.5 }, objectName: name, charSpacing: 2 }, o || {}));
}
const ACTS = ["Introduction", "Act 1 · Access", "Act 2 · Protection", "Act 3 · Reckoning", "Conclusion"];
function header(s, act) {
  const n = N;
  R(s, { oval: true, x: 0.62, y: 0.37, w: 0.22, h: 0.22, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "hdr_dot" });
  T(s, `EXHIBIT ${String(n).padStart(2, "0")}  ·  ${ACTS[act].toUpperCase()}`, { x: 0.95, y: 0.32, w: 6.3, h: 0.32, fontSize: 13, objectName: "hdr_label" });
  const runs = [];
  ["ACCESS", "PROTECTION", "RECKONING"].forEach((nm, i) => {
    const on = act === i + 1, done = act === 4;
    runs.push({ text: nm, options: { color: on ? C.red : done ? C.ink2 : C.off } });
    if (i < 2) runs.push({ text: "  ·  ", options: { color: C.off } });
  });
  T(s, runs, { x: 7.0, y: 0.32, w: 5.73, h: 0.32, fontSize: 13, align: "right", objectName: "hdr_tracker" });
}
function footer(s, text) { T(s, text, { x: 0.6, y: 6.66, w: 11.45, h: 0.4, fontSize: 10, color: C.mute, objectName: "source_footer" }); }
let N = 0; // running slide number (exhibit numbers and notes follow it)
function slide(section) {
  N++;
  const s = pres.addSlide({ masterName: "PAPER", sectionTitle: section });
  if (NOTES[N - 1] === undefined) throw new Error("no notes for slide " + N);
  s.addNotes(NOTES[N - 1]);
  return s;
}
const SEC = ["S1 · The question, and who he knew", "S2 · From access to protection",
  "S3 · Who paid, and who answered", "S4 · Trust, comparison, conclusion"];

// =====================================================================
// ---- Two closing slides, restyled (text unchanged from the user's version) ----
N = 21; // keeps the user's exhibit numbers: 22 and 23
const LNOTES = [
  "S4:\n(slow) The real test of a democracy is whether its rules still apply to the people who can afford to make them bend. In the Epstein case, they bent. The question for all of us is whether we keep demanding that they don't.\n[PAUSE]\n(up, warm) Thank you. We're happy to take your questions.",
  "S4:\nSo what should change? Consult victims before any plea deal. Make officials disclose gifts and travel. And make the law enforceable. Congress just passed the second act [S3] mentioned, 419 to 4, letting survivors sue if files stay hidden. [BEAT] Because a law that can't be enforced against the powerful is only a promise.",
];
function lslide() {
  N++;
  const s = pres.addSlide({ masterName: "PAPER" });
  s.addNotes(LNOTES[N - 22]);
  return s;
}

// ---- Exhibit 22: the real test of a democracy ----
{
  const s = lslide();
  header(s, 3);
  title(s, "THE REAL TEST OF A DEMOCRACY");
  img(s, "folder_b", 0.55, 1.6, 12.2, 3.35, "test_folder");
  pin(s, 6.67, 1.72, "test_pin", 0.45);
  const n = { color: C.ink }, b = { color: C.red, bold: true };
  T(s, [
    { text: "The real test is whether its rules still apply to the people who can ", options: n },
    { text: "afford to make them bend.", options: b },
    { text: " In the Epstein case, ", options: n },
    { text: "they bent.", options: b },
    { text: " The question for all of us is whether we keep ", options: n },
    { text: "demanding that they don't.", options: b },
  ], { x: 1.0, y: 2.35, w: 11.3, h: 2.3, fontSize: 24, valign: "middle", lineSpacingMultiple: 1.05, objectName: "test_text" });
  img(s, "ticket_wide", 0.55, 5.2, 12.2, 1.2, "question_box");
  T(s, "THE QUESTION FOR ALL OF US: KEEP DEMANDING THAT THEY DON'T.", { x: 0.95, y: 5.28, w: 11.4, h: 1.04, fontFace: HEAD, fontSize: 27, lineSpacingMultiple: 0.92,
    color: C.cream, align: "center", valign: "middle", objectName: "question_text" });
}

// ---- Exhibit 23: what should change? ----
{
  const s = lslide();
  header(s, 3);
  title(s, "WHAT SHOULD CHANGE?");
  const FIX = [
    [{ text: "Consult victims", options: { bold: true } }, { text: " before any plea deal." }],
    [{ text: "Make officials disclose", options: { bold: true } }, { text: " gifts and travel." }],
    [{ text: "Make the law", options: { bold: true } }, { text: " enforceable." }],
  ];
  FIX.forEach((runs, i) => {
    const x = 0.6 + i * 4.135, y = 1.62;
    img(s, "folder_a", x, y, 3.85, 2.05, `fix_folder_${i + 1}`);
    R(s, { oval: true, x: x + 0.3, y: y + 0.55, w: 0.55, h: 0.55, fill: { color: C.red }, line: { color: C.cream, width: 1.5 }, objectName: `fix_num_${i + 1}` });
    T(s, String(i + 1), { x: x + 0.3, y: y + 0.55, w: 0.55, h: 0.55, fontSize: 20, color: C.cream, align: "center", valign: "middle", objectName: `fix_n_${i + 1}` });
    T(s, runs.map((r) => ({ text: r.text, options: Object.assign({ color: C.ink, bold: false }, r.options || {}, r.options && r.options.bold ? { color: C.red } : {}) })),
      { x: x + 0.3, y: y + 1.18, w: 3.3, h: 0.72, fontSize: 17, valign: "top", objectName: `fix_text_${i + 1}` });
  });
  // the two members who forced the vote
  photo(s, "p_massie", 0.75, 4.0, 1.4, 1.68, "photo_massie", "pt", -3);
  photo(s, "p_khanna", 2.55, 4.0, 1.4, 1.68, "photo_khanna", "pt", 2.5);
  string(s, 1.45, 4.0, 3.25, 4.0, "string_bipartisan");
  pin(s, 1.45, 4.0, "pin_massie", 0.36);
  pin(s, 3.25, 4.0, "pin_khanna", 0.36);
  T(s, "A Republican and a Democrat forced a vote their party leaders didn't want.", { x: 0.6, y: 5.9, w: 3.5, h: 0.65, fontSize: 11.5, italic: true, color: C.ink2, objectName: "forced_caption" });
  img(s, "ticket_wide", 4.3, 3.95, 8.45, 1.75, "act2_box");
  T(s, [
    { text: "Congress has passed the second act [S3]:", options: { bold: true, color: C.yellow } },
    { text: " 419 to 4 in the House, unanimous in the Senate. It lets survivors and lawmakers sue the Attorney General if the Justice Department refuses to release the files.", options: { color: C.cream } },
  ], { x: 4.75, y: 4.12, w: 7.6, h: 1.4, fontSize: 16, valign: "middle", objectName: "act2_text" });
  T(s, "A law that can't be enforced against the powerful is only a promise, and that promise should bind everyone in office.",
    { x: 4.35, y: 5.85, w: 8.4, h: 0.7, fontSize: 15, italic: true, color: C.red, objectName: "promise_line" });
}
(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
