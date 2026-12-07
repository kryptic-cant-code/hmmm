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
pres.addSection({ title: SEC[0] });

// ---- Slide 1: opening interaction (scales of justice) ----
{
  const s = slide(SEC[0]);
  R(s, { oval: true, x: 0.62, y: 0.37, w: 0.22, h: 0.22, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "hdr_dot" });
  T(s, "BEFORE WE BEGIN", { x: 0.95, y: 0.32, w: 6, h: 0.32, fontSize: 13, objectName: "hdr_label" });
  img(s, "scale_level", 0.35, 1.05, 6.45, 5.18, "x2_scale_level");
  img(s, "scale_tilt", 0.35, 1.05, 6.45, 5.18, "b2_scale_tilt");
  T(s, "DOES THE LAW\nTREAT EVERYONE\nTHE SAME?", { x: 6.9, y: 0.8, w: 6.0, h: 2.4, fontFace: HEAD, fontSize: 52, color: C.red, lineSpacingMultiple: 0.88, objectName: "question" });
  grain(s, 6.9, 0.85, 5.6, 2.3, "question_grain");
  T(s, "Rich or poor.", { x: 6.92, y: 3.2, w: 5.8, h: 0.5, fontSize: 28, objectName: "rich_poor" });
  R(s, { x: 6.9, y: 3.85, w: 5.9, h: 0.66, fill: { color: C.ink }, line: { color: C.ink, width: 0 }, objectName: "hand_bar" });
  img(s, "ic_hand", 7.05, 3.93, 0.5, 0.5, "hand_icon");
  T(s, "RAISE YOUR HAND IF YOU THINK SO", { x: 7.7, y: 3.85, w: 5.05, h: 0.66, fontSize: 18, color: C.cream, valign: "middle", objectName: "hand_text" });
  // click 1: the sentence
  img(s, "note_deal", 6.8, 4.75, 2.95, 1.95, "b1_note", { rotate: -2 });
  T(s, "TIME SERVED", { x: 7.1, y: 4.98, w: 2.4, h: 0.3, fontSize: 13, color: C.red, objectName: "b1_label" });
  T(s, "13 MONTHS", { x: 7.1, y: 5.3, w: 2.65, h: 0.7, fontFace: HEAD, fontSize: 36, color: C.red, objectName: "b1_13months" });
  T(s, "after a plea deal", { x: 7.1, y: 6.02, w: 2.45, h: 0.35, fontSize: 15, objectName: "b1_sub" });
  pin(s, 8.27, 4.85, "b1_pin");
  // click 2: work release, and the scale tips
  img(s, "note_deal", 9.9, 4.7, 2.95, 1.95, "b2_note", { rotate: 2 });
  T(s, "WORK RELEASE", { x: 10.2, y: 4.93, w: 2.4, h: 0.3, fontSize: 13, color: C.red, objectName: "b2_label" });
  T(s, "12 HRS", { x: 10.2, y: 5.25, w: 2.6, h: 0.7, fontFace: HEAD, fontSize: 36, color: C.red, objectName: "b2_hours" });
  T(s, "a day, 6 days a week", { x: 10.2, y: 5.97, w: 2.5, h: 0.35, fontSize: 15, objectName: "b2_sub" });
  pin(s, 11.37, 4.8, "b2_pin");
}

// ---- Slide 2: title (the name reveal + team) ----
{
  const s = slide(SEC[0]);
  R(s, { oval: true, x: 0.75, y: 0.68, w: 0.26, h: 0.26, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "dot" });
  T(s, "POL 101  ·  GROUP 4", { x: 1.1, y: 0.64, w: 5, h: 0.34, fontSize: 17, objectName: "group" });
  img(s, "team_file_s", 0.45, 1.12, 3.5, 4.59, "team_file");
  T(s, "JEFFREY\nEPSTEIN", { x: 4.25, y: 1.45, w: 5.2, h: 2.6, fontFace: HEAD, fontSize: 98, color: C.red, lineSpacingMultiple: 0.84, objectName: "name" });
  grain(s, 4.25, 1.5, 5.2, 2.5, "name_grain");
  T(s, "AND HIS\nRELATIONSHIP\nWITH POLITICS", { x: 4.32, y: 4.08, w: 5.0, h: 1.45, fontSize: 30, lineSpacingMultiple: 0.95, objectName: "subtitle" });
  T(s, "How one rich man turned money into political access, and how well democratic institutions held him accountable.",
    { x: 4.15, y: 5.75, w: 8.4, h: 0.75, fontSize: 17, color: C.ink2, objectName: "desc" });
  // polaroid: frame 696x946 px around a 600x720 photo
  const k = 3.0 / 600, fx = 9.3, fy = 0.55, rot = 3;
  img(s, "frame_polaroid", fx, fy, 696 * k, 946 * k, "photo_frame", { rotate: rot });
  img(s, "p_epstein_ref.jpg", fx + 48 * k + 0.017, fy + 48 * k, 3.0, 3.6, "photo_epstein", { rotate: rot });
  T(s, "SUBJECT: FINANCIER  ·  1953–2019", { x: fx - 0.09, y: fy + 785 * k, w: 696 * k, h: 0.45, fontSize: 12.5, align: "center", valign: "middle", rotate: rot, objectName: "photo_caption" });
  string(s, 2.2, 1.35, 9.72, 0.74, "string");
  pin(s, 9.72, 0.74, "pin_photo", 0.5);
  T(s, "EVIDENCE", { x: 1.1, y: 6.05, w: 2.0, h: 0.58, rotate: -8, fontSize: 19, color: C.cream, align: "center", valign: "middle",
    fill: { color: "3A3634" }, objectName: "evidence_tag", charSpacing: 3 });
  img(s, "caution", 8.0, 6.42, 5.8, 0.3, "caution", { rotate: -7 });
}

// ---- Slide 3: the question ----
{
  const s = slide(SEC[0]);
  header(s, 0);
  title(s, "THE QUESTION");
  img(s, "index_q", 0.5, 1.6, 12.3, 1.45, "question_card");
  tape(s, 11.85, 1.45, 1.2, 14, "question_tape");
  T(s, "RESEARCH QUESTION", { x: 0.85, y: 1.75, w: 5, h: 0.28, fontSize: 13, color: C.red, objectName: "question_label" });
  T(s, "How did one rich man turn his money into political access, and how well did democratic institutions hold him, and the system around him, accountable?",
    { x: 0.85, y: 2.08, w: 11.6, h: 0.85, fontSize: 18, objectName: "research_question" });
  const P = [["landmark", "Officials are not for sale"], ["scale", "Equal before the law"], ["gavel", "The powerful must answer"]];
  P.forEach(([ic, txt], i) => {
    const x = 0.6 + i * 4.135, y = 3.2;
    img(s, "folder_a", x, y, 3.85, 1.95, `promise_folder_${i + 1}`);
    T(s, `PROMISE 0${i + 1}`, { x: x + 0.25, y: y + 0.07, w: 1.8, h: 0.24, fontSize: 12, color: "5A4524", objectName: `promise_num_${i + 1}` });
    img(s, "ic_" + ic, x + 0.3, y + 0.62, 0.52, 0.52, `promise_icon_${i + 1}`);
    T(s, txt, { x: x + 1.0, y: y + 0.5, w: 2.65, h: 1.15, fontFace: HEAD, fontSize: 25, valign: "middle", objectName: `promise_text_${i + 1}` });
  });
  const RM = ["Who he knew", "Access to protection", "Who paid, who answered", "Trust and conclusion"];
  string(s, 0.8, 5.55, 10.0, 5.55, "b1_road_string");
  RM.forEach((t, i) => {
    const x = 0.55 + i * 3.06, y = 5.33;
    R(s, { oval: true, x, y, w: 0.44, h: 0.44, fill: { color: C.red }, line: { color: C.cream, width: 1.5 }, objectName: `b1_road_num_${i + 1}` });
    T(s, String(i + 1), { x, y, w: 0.44, h: 0.44, fontSize: 16, color: C.cream, align: "center", valign: "middle", objectName: `b1_road_n_${i + 1}` });
    T(s, [{ text: NAMES[i], options: { fontSize: 12, color: C.red, breakLine: true } }, { text: t, options: { fontSize: 14 } }],
      { x: x + 0.52, y: y - 0.06, w: 2.5, h: 0.72, fill: { color: C.paper }, objectName: `b1_road_text_${i + 1}` });
  });
  T(s, "GROUND RULE: appearing in Epstein's records is not proof of a crime.",
    { x: 0.6, y: 6.18, w: 9.6, h: 0.46, fontSize: 15, color: C.cream, fill: { color: C.ink }, valign: "middle", margin: 8, objectName: "b1_ground_rule" });
}

// ---- Slides 4–10: who he knew (overview → one zoom per person → timeline), joined by Morph ----
// Objects named "!!..." keep the same name on every slide, so PowerPoint's Morph slides/zooms them.
{
  const PEOPLE = [
    { key: "clinton", ph: "p_clinton", name: "Bill Clinton", role: "Former US President",
      facts: ["Flew on Epstein's jet several times, 2002–03"], src: "Flight records; his office",
      status: "Denies knowing of his crimes · never charged", segs: [[2002, 2003.9, 0]], after: "NO, HE SAYS" },
    { key: "trump", ph: "p_trump", name: "Donald Trump", role: "Now US President",
      facts: ["Socialised with him in the '90s", "2002: called him a “terrific guy”", "Denies knowing of his crimes"],
      src: "New York magazine (2002); his own account", status: "Says they fell out c. 2004 · never charged",
      segs: [[1992, 2004.5, 0]], after: "NO, HE SAYS" },
    { key: "barak", ph: "p_barak", name: "Ehud Barak", role: "Former Israeli Prime Minister",
      facts: ["Stayed at Epstein's New York home, 2015–19", "Years after the 2008 conviction"], src: "NBC News reporting",
      status: "Denies wrongdoing · never charged", segs: [[2003, 2015, 1], [2015, 2019.6, 0]], after: "YES" },
    { key: "mandelson", ph: "p_mandelson", name: "Peter Mandelson", role: "Later UK ambassador to the US",
      facts: ["Called him his “best pal” (2003)", "Kept in contact after the 2008 conviction"],
      src: "Estate records released by Congress; news reports (2025)", status: "Sacked as UK ambassador, Sept 2025 · denies wrongdoing",
      segs: [[2003, 2011, 0], [2011, 2016, 1]], after: "YES" },
    { key: "summers", ph: "p_summers", name: "Larry Summers", role: "Former US Treasury Secretary",
      facts: ["Still emailing him months before his 2019 arrest"], src: "House Oversight Committee email release (Nov 2025)",
      status: "Stepped back from public roles, Nov 2025 · not charged", segs: [[2000, 2013, 1], [2013, 2019.6, 0]], after: "YES" },
  ];
  // a person's photo + torn frame, with Morph-matching names
  const face = (s, p, x, y, w, rot, transparency = 0) => {
    const m = (48 / 600) * w;
    img(s, "frame_sq", x - m, y - m, w + 2 * m, w + 2 * m, `!!fr_${p.key}`, { rotate: rot, transparency });
    img(s, p.ph, x, y, w, w, `!!ph_${p.key}`, { rotate: rot, transparency });
  };
  const SRC = "Sources: flight records; Clinton's office; New York magazine (2002); NBC News; House Oversight email release (Nov 2025); news reports (2025)";

  // ---- 4: overview board ----
  {
    const s = slide(SEC[0]);
    header(s, 1);
    title(s, "WHO HE KNEW");
    T(s, "5", { x: 0.65, y: 1.55, w: 0.95, h: 1.4, fontFace: HEAD, fontSize: 96, color: C.red, objectName: "five" });
    T(s, "well-documented\nrelationships", { x: 1.6, y: 1.85, w: 3.9, h: 0.9, fontSize: 22, objectName: "five_text" });
    T(s, "Knowing Epstein is not proof of a crime.", { x: 0.7, y: 3.05, w: 4.8, h: 0.6, fontSize: 15, color: C.mute, objectName: "ground_rule" });
    const mE = (48 / 600) * 1.75;
    img(s, "frame_pt", 5.8 - mE, 1.62 - mE, 1.75 + 2 * mE, 2.1 + 2 * mE, "!!fr_epstein");
    img(s, "p_epstein_ref.jpg", 5.8, 1.62, 1.75, 2.1, "!!ph_epstein");
    img(s, "index_puzzle", 8.2, 1.6, 4.55, 2.3, "between_card", { rotate: 1.5 });
    T(s, [{ text: "BETWEEN THEM", options: { color: C.red, fontSize: 14, breakLine: true } },
      { text: "2 US presidents\n1 Israeli prime minister\n1 UK ambassador\n1 US Treasury Secretary", options: { fontSize: 16 } }],
      { x: 8.55, y: 1.82, w: 4.0, h: 1.95, rotate: 1.5, objectName: "between_text" });
    const pinE = [6.67, 3.74];
    PEOPLE.forEach((p, i) => {
      const x = 0.95 + i * 2.45, y = 4.32;
      string(s, pinE[0], pinE[1], x + 0.75, y, `string_${p.key}`);
    });
    PEOPLE.forEach((p, i) => {
      const x = 0.95 + i * 2.45, y = 4.32, rot = i % 2 ? 2 : -2;
      face(s, p, x, y, 1.5, rot);
      pin(s, x + 0.75, y, `pin_${p.key}`, 0.36);
      T(s, p.name, { x: x - 0.45, y: 5.98, w: 2.4, h: 0.3, fontSize: 15, align: "center", objectName: `name_${p.key}` });
      T(s, p.role, { x: x - 0.45, y: 6.27, w: 2.4, h: 0.3, fontSize: 11, color: C.mute, align: "center", objectName: `role_${p.key}` });
    });
    pin(s, pinE[0], pinE[1], "pin_epstein", 0.42);
  }

  // ---- 5–9: zoom on each person ----
  const MX = (yr) => 5.3 + ((yr - 1990) / 29.6) * 6.9;
  PEOPLE.forEach((p, idx) => {
    const n = 5 + idx;
    const s = slide(SEC[0]);
    header(s, 1);
    title(s, "WHO HE KNEW");
    // the other four shrink into a dimmed strip
    T(s, "THE FIVE", { x: 0.8, y: 5.28, w: 3, h: 0.25, fontSize: 11, color: C.mute, objectName: "!!five_label" });
    PEOPLE.forEach((q, j) => { if (j !== idx) face(s, q, 0.82 + j * 0.78, 5.66, 0.6, 0, 45); });
    face(s, p, 0.85, 1.68, 3.0, -2);
    pin(s, 2.35, 1.66, "!!pin_big", 0.5);
    // case card
    img(s, "note_big", 4.75, 1.55, 8.05, 5.0, "!!card");
    T(s, p.name.toUpperCase(), { x: 5.2, y: 1.75, w: 7.3, h: 0.75, fontFace: HEAD, fontSize: 44, color: C.red, objectName: "!!card_name" });
    T(s, p.role, { x: 5.22, y: 2.5, w: 7.2, h: 0.38, fontSize: 18, color: C.ink2, objectName: "!!card_role" });
    T(s, "WHAT THE RECORD SHOWS", { x: 5.22, y: 3.0, w: 6, h: 0.28, fontSize: 13, color: C.red, objectName: "!!card_label" });
    T(s, p.facts.map((f, k) => ({ text: f, options: { bullet: true, breakLine: k < p.facts.length - 1 } })),
      { x: 5.22, y: 3.3, w: 7.2, h: 0.95, fontSize: 17, paraSpaceAfter: 2, objectName: "!!card_facts" });
    T(s, "SOURCE: " + p.src, { x: 5.22, y: 4.25, w: 7.2, h: 0.3, fontSize: 12, color: C.mute, objectName: "!!card_src" });
    stamp(s, p.status, 5.2, 4.62, 6.9, 0.45, -1.2, "!!card_status", { fontSize: 14, color: C.ink2, line: { color: C.ink2, width: 1.75 }, charSpacing: 0 });
    // mini timeline (same names on every zoom slide, so the bar morphs from person to person)
    T(s, "CONTACT, 1990–2019", { x: 5.2, y: 5.28, w: 4, h: 0.26, fontSize: 12, color: C.mute, objectName: "!!mini_label" });
    s.addShape(pres.shapes.LINE, { x: MX(1990), y: 5.98, w: MX(2019.6) - MX(1990), h: 0, line: { color: C.ink2, width: 1.5 }, objectName: "!!mini_axis" });
    p.segs.forEach(([a, b, faded], j) => {
      R(s, { x: MX(a), y: 5.58, w: MX(b) - MX(a), h: 0.32, fill: { color: C.bar, transparency: faded ? 65 : 0 },
        line: { color: C.bar, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `!!mini_seg${j}` });
      if (b > 2008) {
        const a2 = Math.max(a, 2008);
        R(s, { x: MX(a2), y: 5.58, w: MX(b) - MX(a2), h: 0.32, fill: { color: C.red, transparency: faded ? 60 : 0 },
          line: { color: C.red, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `!!mini_red${j}` });
      }
    });
    s.addShape(pres.shapes.LINE, { x: MX(2008), y: 5.48, w: 0, h: 0.6, line: { color: C.red, width: 2.5 }, objectName: "!!mini_2008" });
    [[1990, "1990", C.mute], [2008, "2008 CONVICTED", C.red], [2019.6, "2019", C.mute]].forEach(([yr, t, c], j) =>
      T(s, t, { x: j === 1 ? MX(yr) + 0.08 : MX(yr) - 0.4, y: 6.03, w: j === 1 ? 1.8 : 0.8, h: 0.26, fontSize: 11, color: c, align: j === 1 ? "left" : "center", objectName: `!!mini_year${j}` }));
    footer(s, SRC);
  });

  // ---- 10: the real question, as a before/after-2008 chart ----
  {
    const s = slide(SEC[0]);
    header(s, 1);
    title(s, "STILL IN TOUCH AFTER 2008?");
    const TX = (yr) => 3.45 + ((yr - 1990) / 29.6) * 7.05, x08 = TX(2008), top = 1.62, bot = 6.12;
    R(s, { x: TX(1990), y: top, w: x08 - TX(1990), h: bot - top, fill: { color: C.cream, transparency: 55 }, line: { color: C.grid, width: 0.75 }, objectName: "zone_before" });
    R(s, { x: x08, y: top, w: TX(2019.6) - x08, h: bot - top, fill: { color: C.red, transparency: 86 }, line: { color: C.red, width: 0.75 }, objectName: "zone_after" });
    T(s, "BEFORE HIS CONVICTION", { x: TX(1990), y: top + 0.08, w: x08 - TX(1990), h: 0.3, fontSize: 13, color: C.mute, align: "center", objectName: "zone_before_label" });
    T(s, "AFTER HIS CONVICTION", { x: x08, y: top + 0.08, w: TX(2019.6) - x08, h: 0.3, fontSize: 13, color: C.red, align: "center", objectName: "zone_after_label" });
    T(s, "STILL IN TOUCH?", { x: 10.7, y: top + 0.08, w: 2.1, h: 0.3, fontSize: 13, align: "center", objectName: "answer_head" });
    PEOPLE.forEach((p, i) => {
      const y = 2.08 + i * 0.8;
      face(s, p, 0.78, y, 0.6, 0);
      T(s, p.name, { x: 1.55, y: y + 0.1, w: 1.95, h: 0.42, fontSize: 15, valign: "middle", objectName: `row_name_${i}` });
      p.segs.forEach(([a, b, faded], j) => {
        R(s, { x: TX(a), y: y + 0.14, w: TX(b) - TX(a), h: 0.34, fill: { color: C.bar, transparency: faded ? 65 : 0 },
          line: { color: C.bar, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `row_seg_${i}_${j}` });
        if (b > 2008) {
          const a2 = Math.max(a, 2008);
          R(s, { x: TX(a2), y: y + 0.14, w: TX(b) - TX(a2), h: 0.34, fill: { color: C.red, transparency: faded ? 60 : 0 },
            line: { color: C.red, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `row_red_${i}_${j}` });
        }
      });
      const yes = p.after === "YES";
      stamp(s, p.after, 10.95, y + 0.08, 1.65, 0.46, yes ? -4 : -2, `b1_answer_${i}`,
        yes ? { fontSize: 18 } : { fontSize: 13, color: C.ink2, line: { color: C.ink2, width: 1.75 }, charSpacing: 0 });
    });
    s.addShape(pres.shapes.LINE, { x: x08, y: top - 0.05, w: 0, h: bot - top + 0.05, line: { color: C.red, width: 3 }, objectName: "line_2008" });
    pin(s, x08, top - 0.05, "pin_2008", 0.38);
    [[1990, "1990", C.mute], [2000, "2000", C.mute], [2008, "2008", C.red], [2019.6, "2019", C.mute]].forEach(([yr, t, c], j) =>
      T(s, t, { x: TX(yr) - 0.4, y: bot + 0.04, w: 0.8, h: 0.28, fontSize: 13, color: c, align: "center", objectName: `axis_${j}` }));
    T(s, "Lighter bars = reported,\ndates approximate", { x: 0.6, y: 6.12, w: 2.9, h: 0.45, fontSize: 10, color: C.mute, objectName: "legend" });
    footer(s, SRC);
  }
}

// =====================================================================
pres.addSection({ title: SEC[1] });

// ---- S2 · Three tools: overview → zoom on each tool → strung into the power elite (Morph) ----
{
  const TOOLS = [
    { k: "m", icon: "dollar", head: "MONEY", n: "ONE" },
    { k: "f", icon: "handshake", head: "FAVOURS", n: "TWO" },
    { k: "h", icon: "plane", head: "HOSPITALITY", n: "THREE" },
  ];
  // card shell: note + icon + heading (same names in every state so Morph moves them)
  const shell = (s, t, x, y, w, h, opts = {}) => {
    const tr = opts.dim ? 45 : 0;
    img(s, "note_tile", x, y, w, h, `!!card_${t.k}`, { rotate: opts.rot || 0, transparency: tr });
    const ic = opts.big ? 0.62 : 0.46;
    img(s, "ic_" + t.icon, x + 0.35, y + 0.36, ic, ic, `!!icon_${t.k}`, { transparency: tr });
    T(s, opts.big ? `TOOL ${t.n}: ${t.head}` : t.head, { x: x + 0.35 + ic + 0.18, y: y + 0.36 + (ic - 0.42) / 2, w: w - ic - 0.8, h: 0.42,
      fontSize: opts.big ? 24 : 18, color: opts.dim ? C.off : C.red, objectName: `!!head_${t.k}` });
  };
  // money bars (shapes, so Morph can grow them)
  const bars = (s, x, y, scale, big) => {
    const max = big ? 4.2 : 1.9, h = big ? 0.62 : 0.34, gap = big ? 1.0 : 0.55, lw = big ? 2.0 : 1.15;
    [["Democrats", 139, "$139K"], ["Republicans", 18, "$18K"]].forEach(([lab, v, txt], i) => {
      const yy = y + i * gap, w = (v / 139) * max;
      T(s, lab, { x, y: yy, w: lw, h, fontSize: big ? 18 : 11.5, valign: "middle", objectName: `!!cat_${i}` });
      R(s, { x: x + lw + 0.1, y: yy, w, h, fill: { color: i ? C.bar : C.ink2 }, line: { color: C.ink2, width: 0 }, objectName: `!!bar_${i}` });
      T(s, txt, { x: x + lw + 0.2 + w, y: yy, w: big ? 1.6 : 0.9, h, fontFace: big ? HEAD : TYPE, fontSize: big ? 34 : 13, color: big ? C.red : C.ink, valign: "middle", objectName: `!!val_${i}` });
    });
  };
  const SRC = "Sources: Center for Responsive Politics (donations 1989–2003); Dechert LLP review for Apollo Global Management (2021)";

  // ---- overview ----
  {
    const s = slide(SEC[1]);
    header(s, 1);
    title(s, "THREE TOOLS");
    img(s, "note_strip", 0.5, 1.55, 12.3, 0.85, "!!capital_strip");
    T(s, [{ text: "SOCIAL CAPITAL:  ", options: { color: C.red } }, { text: "who you know is a kind of money, and you can spend it." }],
      { x: 0.85, y: 1.62, w: 11.7, h: 0.7, fontSize: 18, valign: "middle", objectName: "!!capital_text" });
    const cols = [0.6, 4.735, 8.87], y = 2.65, w = 3.83, h = 3.2;
    TOOLS.forEach((t, i) => shell(s, t, cols[i], y, w, h, { rot: [-1.2, 0.8, -0.6][i] }));
    bars(s, cols[0] + 0.3, y + 1.3, 1, false);
    T(s, "$158M", { x: cols[1] + 0.35, y: y + 1.15, w: 3.2, h: 1.0, fontFace: HEAD, fontSize: 60, color: C.red, objectName: "!!fav_num" });
    [["plane", "Jet"], ["home", "Mansions"], ["island", "Island"]].forEach(([ic, lab], j) => {
      img(s, "ic_" + ic, cols[2] + 0.45 + j * 1.1, y + 1.3, 0.62, 0.62, `!!hosp_${j}`);
      T(s, lab, { x: cols[2] + 0.2 + j * 1.1, y: y + 2.02, w: 1.12, h: 0.32, fontSize: 13, align: "center", objectName: `!!hosp_lab_${j}` });
    });
    const pins = cols.map((x) => [x + w / 2, y + 0.12]);
    string(s, 0.25, y + 0.5, pins[0][0], pins[0][1], "string_0");
    string(s, pins[0][0], pins[0][1], pins[1][0], pins[1][1] + 0.1, "string_1");
    string(s, pins[1][0], pins[1][1] + 0.1, pins[2][0], pins[2][1], "string_2");
    string(s, pins[2][0], pins[2][1], 13.1, y + 0.4, "string_3");
    pins.forEach(([px, py], i) => pin(s, px, py + (i === 1 ? 0.1 : 0), `pin_${i}`));
    stamp(s, "POWER ELITE", 0.75, 6.0, 2.5, 0.52, -3, "!!elite_stamp", { fontSize: 17 });
    T(s, "C. Wright Mills, 1956: the small circle at the top", { x: 3.45, y: 6.03, w: 8, h: 0.45, fontSize: 14, color: C.mute, valign: "middle", objectName: "!!elite_cite" });
  }

  // ---- zoom on each tool ----
  TOOLS.forEach((t, idx) => {
    const s = slide(SEC[1]);
    header(s, 1);
    title(s, "THREE TOOLS");
    shell(s, t, 0.6, 1.6, 8.6, 4.95, { big: true });
    TOOLS.forEach((o, j) => { if (j !== idx) { const r = j < idx ? j : j - 1; shell(s, o, 9.55, 1.75 + r * 2.4, 3.2, 2.1, { dim: true, rot: r ? 1.5 : -1.5 }); } });
    if (t.k === "m") {
      bars(s, 1.0, 2.75, 1, true);
      T(s, "Federal donations, 1989–2003, including Bill Clinton and Senator Chuck Schumer", { x: 1.0, y: 4.85, w: 7.7, h: 0.75, fontSize: 17, objectName: "detail_m" });
      T(s, "SOURCE: Center for Responsive Politics", { x: 1.0, y: 5.7, w: 7.7, h: 0.3, fontSize: 12, color: C.mute, objectName: "src_m" });
    } else if (t.k === "f") {
      T(s, "$158M", { x: 1.0, y: 2.45, w: 7.5, h: 1.75, fontFace: HEAD, fontSize: 120, color: C.red, objectName: "!!fav_num" });
      T(s, "paid by billionaire Leon Black, for tax advice", { x: 1.05, y: 4.25, w: 7.8, h: 0.45, fontSize: 19, objectName: "detail_f" });
      T(s, "“In politics, a favour creates a debt.”", { x: 1.05, y: 4.95, w: 7.6, h: 0.5, fontSize: 21, italic: true, color: C.red, objectName: "quote_f" });
      T(s, "SOURCE: Dechert LLP review for Apollo Global Management (2021)", { x: 1.05, y: 5.7, w: 7.7, h: 0.3, fontSize: 12, color: C.mute, objectName: "src_f" });
    } else {
      [["plane", "JET"], ["home", "MANSIONS"], ["island", "ISLAND"]].forEach(([ic, lab], j) => {
        img(s, "ic_" + ic, 1.35 + j * 2.55, 2.6, 1.45, 1.45, `!!hosp_${j}`);
        T(s, lab, { x: 0.95 + j * 2.55, y: 4.15, w: 2.25, h: 0.45, fontSize: 22, align: "center", objectName: `!!hosp_lab_${j}` });
      });
      T(s, "Where the powerful meet, as guests.", { x: 1.05, y: 5.0, w: 7.6, h: 0.5, fontSize: 21, italic: true, color: C.red, objectName: "quote_h" });
    }
    footer(s, SRC);
  });

  // ---- strung into the power elite ----
  {
    const s = slide(SEC[1]);
    header(s, 1);
    title(s, "THREE TOOLS");
    const cy = [1.75, 3.4, 5.05];
    TOOLS.forEach((t, i) => shell(s, t, 0.6, cy[i], 3.6, 1.45, { rot: [-1, 1, -0.5][i] }));
    TOOLS.forEach((t, i) => string(s, 4.15, cy[i] + 0.72, 6.0, 3.95, `elite_string_${i}`, 2.25));
    R(s, { oval: true, x: 6.0, y: 2.35, w: 3.2, h: 3.2, fill: { color: C.red }, line: { color: C.cream, width: 3 }, objectName: "elite_circle" });
    T(s, "POWER\nELITE", { x: 6.0, y: 2.85, w: 3.2, h: 1.7, fontFace: HEAD, fontSize: 46, color: C.cream, align: "center", valign: "middle", lineSpacingMultiple: 0.9, objectName: "!!elite_stamp" });
    T(s, "C. Wright Mills, 1956", { x: 6.0, y: 4.5, w: 3.2, h: 0.35, fontSize: 13, color: C.cream, align: "center", objectName: "!!elite_cite" });
    pin(s, 6.0, 3.95, "elite_pin", 0.42);
    img(s, "index_puzzle", 9.55, 1.75, 3.25, 2.95, "wristband_card", { rotate: 1.5 });
    T(s, [{ text: "LIKE A VIP WRISTBAND", options: { color: C.red, fontSize: 13, breakLine: true } },
      { text: "Once a few important people let you in, every bouncer waves you through.", options: { fontSize: 16 } }],
      { x: 9.85, y: 2.0, w: 2.75, h: 2.5, rotate: 1.5, objectName: "wristband_text" });
    stamp(s, "REPUTATION\nLAUNDERING", 9.75, 5.05, 2.85, 1.0, -5, "laundering_stamp", { fontSize: 18 });
    footer(s, SRC);
  }
}

// ---- S2 · Access vs. influence (the local case appears on click) ----
{
  const s = slide(SEC[1]);
  header(s, 1);
  title(s, "ACCESS VS. INFLUENCE");
  img(s, "note_big", 0.5, 1.7, 6.0, 4.8, "national_card", { rotate: -1 });
  T(s, "NATIONALLY", { x: 0.95, y: 2.05, w: 4, h: 0.34, fontSize: 18, color: C.mute, objectName: "national_label" });
  T(s, "0", { x: 0.95, y: 2.3, w: 2.5, h: 2.2, fontFace: HEAD, fontSize: 160, color: C.ink, objectName: "national_zero" });
  T(s, "federal policies we could show changed because of Epstein", { x: 0.95, y: 4.6, w: 5.2, h: 1.2, fontSize: 21, objectName: "national_text" });
  pin(s, 3.5, 1.82, "pin_national");
  string(s, 3.5, 1.82, 9.85, 1.82, "b1_string");
  img(s, "ticket_usvi", 6.8, 1.72, 6.0, 3.45, "b1_local_card", { rotate: 1 });
  img(s, "ic_pin_map", 7.25, 2.1, 0.42, 0.42, "b1_local_icon");
  T(s, "LOCALLY · US VIRGIN ISLANDS", { x: 7.8, y: 2.14, w: 4.8, h: 0.34, fontSize: 16, color: C.yellow, objectName: "b1_local_label" });
  T(s, "Epstein employed the governor's wife. Court filings allege she contacted officials about the territory's sex-offender rules.",
    { x: 7.25, y: 2.7, w: 5.25, h: 2.2, fontSize: 19, color: C.cream, objectName: "b1_local_text" });
  pin(s, 9.85, 1.82, "b1_pin_local");
  stamp(s, "ALLEGED", 7.0, 5.42, 2.0, 0.62, -6, "b1_alleged_tag", { fontSize: 22 });
  T(s, "From a lawsuit. Not a court finding.", { x: 9.2, y: 5.38, w: 3.6, h: 0.75, fontSize: 16, color: C.ink2, valign: "middle", objectName: "b1_alleged_note" });
  footer(s, "Source: court filings, Government of the US Virgin Islands v. JPMorgan Chase (2023). Allegations, not court findings.");
}

// ---- S2 · The deal: timeline, then zoom into the agreement (Morph) ----
{
  const s = slide(SEC[1]);
  header(s, 2);
  title(s, "THE DEAL");
  const m = (48 / 600) * 2.65;
  img(s, "frame_pt", 0.75 - m, 1.85 - m, 2.65 + 2 * m, 3.18 + 2 * m, "!!acosta_fr", { rotate: -2.5 });
  img(s, "p_acosta", 0.75, 1.85, 2.65, 3.18, "!!acosta", { rotate: -2.5 });
  T(s, [{ text: "Alexander Acosta", options: { fontSize: 17, breakLine: true } }, { text: "US Attorney, South Florida", options: { fontSize: 13, color: C.mute } }],
    { x: 0.6, y: 5.3, w: 3.4, h: 0.7, objectName: "!!acosta_cap" });
  string(s, 2.05, 1.85, 4.4, 2.62, "string_acosta");
  string(s, 4.4, 2.62, 12.75, 2.62, "timeline_axis", 2.25);
  pin(s, 2.05, 1.85, "!!acosta_pin");
  pin(s, 4.4, 2.62, "b1_dot_2005", 0.42);
  T(s, "2005", { x: 4.1, y: 1.68, w: 2.5, h: 0.7, fontFace: HEAD, fontSize: 40, color: C.ink, objectName: "b1_year_2005" });
  T(s, "Palm Beach police: a 14-year-old girl, then many more", { x: 4.1, y: 2.95, w: 4.0, h: 1.0, fontSize: 17, objectName: "b1_text_2005" });
  T(s, "Defence team includes Ken Starr, who investigated President Clinton", { x: 4.1, y: 4.05, w: 4.0, h: 1.0, fontSize: 14, color: C.ink2, objectName: "b1_starr" });
  pin(s, 8.75, 2.62, "dot_2008", 0.42);
  T(s, "2008", { x: 8.45, y: 1.68, w: 2.5, h: 0.7, fontFace: HEAD, fontSize: 40, color: C.red, objectName: "!!y2008" });
  T(s, "?", { x: 8.5, y: 3.0, w: 3.5, h: 1.5, fontFace: HEAD, fontSize: 90, color: C.off, objectName: "q_2008" });
  footer(s, "Sources: Miami Herald, “Perversion of Justice” (2018); DOJ Office of Professional Responsibility (2020)");
}
{
  const s = slide(SEC[1]);
  header(s, 2);
  title(s, "THE DEAL");
  const m = (48 / 600) * 1.55;
  img(s, "frame_pt", 0.75 - m, 3.35 - m, 1.55 + 2 * m, 1.86 + 2 * m, "!!acosta_fr", { rotate: -3 });
  img(s, "p_acosta", 0.75, 3.35, 1.55, 1.86, "!!acosta", { rotate: -3 });
  pin(s, 1.52, 3.35, "!!acosta_pin");
  T(s, [{ text: "APPROVED BY", options: { fontSize: 12, color: C.red, breakLine: true } }, { text: "Alexander Acosta", options: { fontSize: 15, breakLine: true } }, { text: "US Attorney", options: { fontSize: 12, color: C.mute } }],
    { x: 0.6, y: 5.4, w: 2.5, h: 0.9, objectName: "!!acosta_cap" });
  img(s, "note_deal", 2.85, 1.5, 9.95, 4.3, "dealdoc", { rotate: 0.6 });
  T(s, "NON-PROSECUTION AGREEMENT", { x: 3.35, y: 1.8, w: 6.5, h: 0.42, fontSize: 20, underline: { style: "sng" }, objectName: "deal_head" });
  T(s, "2008", { x: 10.2, y: 1.68, w: 2.2, h: 0.75, fontFace: HEAD, fontSize: 46, color: C.red, align: "right", objectName: "!!y2008" });
  T(s, [
    { text: "No federal charges", options: { bullet: true, breakLine: true } },
    { text: "Two state charges", options: { bullet: true, breakLine: true } },
    { text: "13 months, with work release", options: { bullet: true, breakLine: true } },
    { text: "Protection for unnamed “potential co-conspirators”", options: { bullet: true } },
  ], { x: 3.35, y: 2.45, w: 6.3, h: 3.1, fontSize: 22, paraSpaceAfter: 8, objectName: "deal_terms" });
  stamp(s, "SECRET", 9.95, 4.35, 2.6, 0.95, -12, "deal_secret", { fontSize: 40, charSpacing: 6, line: { color: C.red, width: 4 } });
  R(s, { x: 2.85, y: 6.0, w: 9.9, h: 0.6, fill: { color: C.ink }, line: { color: C.ink, width: 0 }, objectName: "vote_bar" });
  img(s, "ic_hand", 3.0, 6.06, 0.46, 0.46, "vote_icon");
  T(s, "VOTE:  thumbs up = fair  ·  down = unequal  ·  sideways = not sure", { x: 3.6, y: 6.0, w: 9.05, h: 0.6, fontSize: 15, color: C.cream, valign: "middle", objectName: "vote_text" });
}

// ---- S2 · Three facts, one per click ----
{
  const s = slide(SEC[1]);
  header(s, 2);
  title(s, "WAS IT UNEQUAL JUSTICE?");
  const F = [
    ["Victims weren't told", "Federal judge, 2019: prosecutors broke the Crime Victims' Rights Act"],
    ["Hidden for 10 years", "until Miami Herald reporter Julie K. Brown found the survivors (2018)"],
    ["“Poor judgment”", "the Justice Department's own review (2020), but not misconduct"],
  ];
  F.forEach(([h, d], i) => {
    const y = 1.72 + i * 1.16, k = i + 1;
    img(s, `marker_${i + 1}`, 0.6, y, 0.85, 0.94, `b${k}_marker`);
    T(s, h, { x: 1.75, y, w: 7.6, h: 0.42, fontSize: 22, objectName: `b${k}_head` });
    T(s, d, { x: 1.75, y: y + 0.45, w: 7.65, h: 0.62, fontSize: 16, color: C.ink2, objectName: `b${k}_detail` });
  });
  img(s, "redacted", 9.85, 1.65, 2.75, 3.44, "redacted_document", { rotate: 4 });
  tape(s, 10.65, 1.5, 1.2, -6, "doc_tape");
  img(s, "ticket_wide", 0.55, 5.28, 12.2, 1.2, "b4_rule_box");
  T(s, [{ text: "RULE OF LAW: THE SAME RULES FOR EVERYONE.", options: { color: C.cream, breakLine: true } }, { text: "HERE, IT BENT.", options: { color: C.yellow } }],
    { x: 0.95, y: 5.33, w: 11.5, h: 1.06, fontFace: HEAD, fontSize: 28, lineSpacingMultiple: 0.92, valign: "middle", objectName: "b4_rule_text" });
  footer(s, "Sources: Doe v. United States (S.D. Fla., 2019); Miami Herald (2018); DOJ Office of Professional Responsibility (2020)");
}

// =====================================================================
pres.addSection({ title: SEC[2] });

// ---- S3 · Who paid for the gap: what the survivors did, stamped one by one ----
{
  const s = slide(SEC[2]);
  T(s, "WHO PAID FOR THE GAP?", { x: 0, y: 1.2, w: W, h: 1.4, fontFace: HEAD, fontSize: 72, color: C.red, align: "center", valign: "middle", objectName: "survivors_line" });
  grain(s, 2.4, 1.25, 8.5, 1.3, "survivors_grain");
  stamp(s, "THEY SUED", 0.95, 3.05, 3.4, 0.95, -5, "b1_sued", { fontSize: 30, line: { color: C.red, width: 3.5 } });
  stamp(s, "THEY TESTIFIED", 4.7, 3.2, 3.85, 0.95, 3, "b2_testified", { fontSize: 28, color: C.ink2, line: { color: C.ink2, width: 3.5 } });
  stamp(s, "THEY PRESSED CONGRESS", 8.75, 3.0, 3.85, 1.2, -3, "b3_pressed", { fontSize: 25, charSpacing: 1, line: { color: C.red, width: 3.5 } });
  T(s, "POLITICAL ACTORS", { x: 0, y: 4.55, w: W, h: 0.95, fontFace: HEAD, fontSize: 58, color: C.ink, align: "center", valign: "middle", objectName: "b4_actors" });
  T(s, "the people who kept forcing the powerful to answer", { x: 0, y: 5.45, w: W, h: 0.45, fontSize: 19, color: C.ink2, align: "center", objectName: "b4_actors_sub" });
  T(s, "In memory of Virginia Giuffre (1983–2025), who spent years pushing for accountability.",
    { x: 0.8, y: 6.2, w: W - 1.6, h: 0.4, fontSize: 15, italic: true, color: C.mute, align: "center", objectName: "giuffre_line" });
}
// ---- Slide 16: scorecard ----
{
  const s = slide(SEC[2]);
  header(s, 3);
  title(s, "WHO HELD POWER TO ACCOUNT?");
  T(s, "INSIDE CHECKS AND OUTSIDE CHECKS  ·  GUILLERMO O'DONNELL", { x: 0.6, y: 1.55, w: 12, h: 0.3, fontSize: 13, color: C.mute, objectName: "scorecard_sub" });
  const rows = [
    ["OUTSIDE", "Journalists", "Miami Herald reopened the case (2018)", "ok"],
    ["INSIDE", "Prosecutors", "New York arrest, July 2019, after the press", "ok"],
    ["INSIDE", "The government", "Labor Secretary Acosta resigned", "ok"],
    ["INSIDE", "Prisons", "Died in custody; Inspector General found failures", "fail"],
    ["INSIDE", "Courts", "Ghislaine Maxwell convicted, 20 years", "ok"],
    ["INSIDE", "Govts & regulators", "USVI v. JPMorgan: $75M · Deutsche Bank: $150M fine", "ok"],
    ["INSIDE", "Congress", "The most political chapter", "warn"],
  ];
  rows.forEach(([tag, who, what, sc], i) => {
    const y = 1.95 + i * 0.66, k = i + 1;
    R(s, { x: 0.6, y, w: 12.1, h: 0.6, fill: { color: C.cream, transparency: 15 }, line: { color: "CFC2AA", width: 0.75 }, objectName: `b${k}_row_${i}` });
    const tc = tag === "OUTSIDE" ? C.red : C.ink2;
    T(s, tag, { x: 0.75, y: y + 0.14, w: 1.1, h: 0.32, fontSize: 11, color: tc, align: "center", valign: "middle", line: { color: tc, width: 1.25 }, objectName: `b${k}_tag_${i}` });
    T(s, who, { x: 2.0, y: y + 0.12, w: 3.2, h: 0.36, fontSize: 17, objectName: `b${k}_who_${i}` });
    T(s, what, { x: 5.2, y: y + 0.14, w: 6.6, h: 0.34, fontSize: 15, color: C.ink2, objectName: `b${k}_what_${i}` });
    const fill = sc === "ok" ? C.green : sc === "fail" ? C.red : C.mustard;
    R(s, { oval: true, x: 11.98, y: y + 0.07, w: 0.46, h: 0.46, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: `b${k}_score_${i}` });
    img(s, sc === "ok" ? "ic_check" : sc === "fail" ? "ic_times" : "ic_excl", 12.09, y + 0.18, 0.24, 0.24, `b${k}_icon_${i}`);
  });
  footer(s, "Sources: Miami Herald (2018); DOJ Inspector General (2023); US v. Maxwell (2021–22); USVI v. JPMorgan (2023); NY Dept. of Financial Services (2020)");
}

// ---- S3 · 427 to 1: the 435 seats fill in on the reveal ----
{
  const s = slide(SEC[2]);
  header(s, 3);
  title(s, "427 TO 1");
  string(s, 0.3, 2.05, 13.05, 2.05, "tl_axis");
  [[0.8, "JUL 2025", "DOJ and FBI: no “client list”"], [5.0, "NOV 2025", "Transparency Act becomes law"], [9.2, "NOV 2026", "Second act: 218 signatures"]]
    .forEach(([x, d, t], i) => {
      pin(s, x, 2.05, `tl_dot_${i}`, 0.38);
      T(s, d, { x: x + 0.3, y: 1.6, w: 2.5, h: 0.32, fontSize: 15, color: C.red, objectName: `tl_date_${i}` });
      T(s, t, { x: x + 0.3, y: 2.2, w: 3.85, h: 0.34, fontSize: 15, objectName: `tl_text_${i}` });
    });
  photo(s, "p_massie", 0.75, 2.95, 1.75, 2.1, "photo_massie", "pt", -3);
  photo(s, "p_khanna", 2.85, 2.95, 1.75, 2.1, "photo_khanna", "pt", 2.5);
  string(s, 1.62, 2.95, 3.72, 2.95, "string_bipartisan");
  pin(s, 1.62, 2.95, "pin_massie", 0.38);
  pin(s, 3.72, 2.95, "pin_khanna", 0.38);
  T(s, "A Republican and a Democrat forced a vote their party leaders didn't want", { x: 0.6, y: 5.3, w: 4.3, h: 0.9, fontSize: 14, color: C.ink2, objectName: "forced_caption" });
  // House chamber: 435 seats (1200x640 px image; hollow centre at 600,610 px, radius ~237 px)
  const hx = 4.85, hy = 2.75, hw = 5.6, hh = hw * 640 / 1200, k = hw / 1200;
  img(s, "hemi_grey", hx, hy, hw, hh, "x1_hemi_grey");
  img(s, "hemi_vote", hx, hy, hw, hh, "b1_hemi_vote");
  const cx = hx + 600 * k, cyy = hy + 610 * k;
  T(s, "435\nSEATS", { x: cx - 1.0, y: cyy - 1.05, w: 2.0, h: 1.0, fontFace: HEAD, fontSize: 30, color: C.ink2, align: "center", valign: "bottom", lineSpacingMultiple: 0.9, objectName: "x1_seats" });
  T(s, "427–1", { x: cx - 1.15, y: cyy - 0.92, w: 2.3, h: 0.9, fontFace: HEAD, fontSize: 56, color: C.red, align: "center", valign: "bottom", objectName: "b1_vote" });
  T(s, [{ text: "● 427 yes   ", options: { color: C.red } }, { text: "● 1 no   ", options: { color: "1C1917" } }, { text: "● 7 not voting or vacant", options: { color: C.mute } }],
    { x: hx - 0.3, y: hy + hh + 0.1, w: hw + 0.6, h: 0.36, fontSize: 14, align: "center", objectName: "b1_legend" });
  T(s, "HOUSE VOTE  ·  NOV 2025", { x: hx, y: hy + hh + 0.48, w: hw, h: 0.32, fontSize: 13, color: C.mute, align: "center", objectName: "b1_vote_sub" });
  img(s, "redacted", 11.0, 3.0, 1.9, 2.38, "redacted_document", { rotate: 5 });
  img(s, "caution", 10.6, 4.3, 2.75, 0.22, "caution_tape", { rotate: -16 });
  footer(s, "Sources: US House roll call (Nov 2025); Epstein Files Transparency Act (2025); discharge petition reporting (Nov 2026)");
}

// =====================================================================
pres.addSection({ title: SEC[3] });

// ---- Slide 18: trust chart ----
{
  const s = slide(SEC[3]);
  header(s, 3);
  title(s, "DID TRUST GO UP?");
  T(s, "Americans who think the government is hiding information about Epstein's clients", { x: 0.6, y: 1.6, w: 6.9, h: 0.6, fontSize: 14, color: C.ink2, objectName: "chart_title" });
  const x0 = 1.35, x1 = 7.2, yTop = 2.45, yBot = 6.1, H = yBot - yTop;
  [0, 25, 50, 75, 100].forEach((v) => {
    const y = yBot - (v / 100) * H;
    s.addShape(pres.shapes.LINE, { x: x0, y, w: x1 - x0, h: 0, line: { color: v === 0 ? C.ink2 : C.grid, width: v === 0 ? 1.5 : 1, dashType: v === 0 ? "solid" : "dash" }, objectName: `grid_${v}` });
    T(s, `${v}%`, { x: 0.5, y: y - 0.14, w: 0.75, h: 0.28, fontSize: 12, color: C.mute, align: "right", objectName: `axis_${v}` });
  });
  s.addShape(pres.shapes.LINE, { x: 4.27, y: yTop + 0.6, w: 0, h: H - 0.6, line: { color: C.mustard, width: 1.75, dashType: "dash" }, objectName: "law_marker" });
  T(s, "LAW PASSED\nNOV 2025", { x: 3.45, y: yTop + 0.02, w: 1.65, h: 0.52, fontSize: 12, color: C.mustard, align: "center", objectName: "law_label" });
  [[2.05, 69, C.bar, "JUL 2025", 1], [4.95, 75, C.red, "FEB 2026", 2]].forEach(([x, v, c, lab, k]) => {
    const h = (v / 100) * H;
    R(s, { x, y: yBot - h, w: 1.55, h, fill: { color: c }, line: { color: c, width: 0 }, objectName: `b${k}_bar_${lab.replace(" ", "")}` });
    T(s, `${v}%`, { x: x - 0.2, y: yBot - h - 0.7, w: 1.95, h: 0.65, fontFace: HEAD, fontSize: 38, align: "center", color: k === 2 ? C.red : C.ink, objectName: `b${k}_value_${lab.replace(" ", "")}` });
    T(s, lab, { x: x - 0.2, y: yBot + 0.07, w: 1.95, h: 0.32, fontSize: 15, align: "center", objectName: `cat_${k}` });
  });
  img(s, "index_puzzle", 7.85, 1.55, 4.95, 2.2, "puzzle_card", { rotate: 1.5 });
  tape(s, 9.75, 1.4, 1.1, 4, "puzzle_tape");
  T(s, [{ text: "THE PUZZLE", options: { color: C.red, fontSize: 14, breakLine: true } },
    { text: "Congress passed a law almost unanimously. Trust should have gone up.", options: { fontSize: 16 } }],
    { x: 8.2, y: 1.82, w: 4.35, h: 1.75, rotate: 1.5, objectName: "puzzle" });
  T(s, "SUSPICION\nWENT UP.", { x: 7.95, y: 3.85, w: 4.85, h: 1.55, fontFace: HEAD, fontSize: 52, color: C.red, lineSpacingMultiple: 0.88, objectName: "b2_went_up" });
  T(s, "Epstein borrowed legitimacy from powerful friends. Now the system itself is losing it.",
    { x: 7.95, y: 5.45, w: 4.85, h: 1.15, fontSize: 16, objectName: "b2_legitimacy" });
  footer(s, "Source: Reuters/Ipsos national polls, July 2025 (n=1,027) and February 2026 (n=1,117)");
}

// ---- Slide 19: same files, opposite stories ----
{
  const s = slide(SEC[3]);
  header(s, 3);
  title(s, "SAME FILES. OPPOSITE STORIES.");
  const P = [
    [0.6, "DEMOCRATS", "tv", "160+", "Epstein-themed ads in the 2026 campaign, most of them Democratic"],
    [6.8, "REPUBLICANS", "file", "NO EVIDENCE", "implicating Trump, said the Republican-led Oversight Committee report (Nov 2026)"],
  ];
  P.forEach(([x, lab, ic, big, txt], i) => {
    img(s, "folder_b", x, 1.65, 5.9, 3.1, `party_card_${i}`);
    T(s, lab, { x: x + 0.3, y: 1.78, w: 2.5, h: 0.3, fontSize: 14, color: "5A4524", objectName: `party_label_${i}` });
    img(s, "ic_" + ic, x + 4.95, 2.25, 0.52, 0.52, `party_icon_${i}`);
    T(s, big, { x: x + 0.35, y: 2.2, w: 4.6, h: 1.1, fontFace: HEAD, fontSize: i ? 52 : 70, color: C.ink, valign: "middle", objectName: `party_big_${i}` });
    T(s, txt, { x: x + 0.35, y: 3.4, w: 5.2, h: 1.05, fontSize: 16, color: C.ink2, objectName: `party_text_${i}` });
  });
  string(s, 3.55, 4.55, 6.67, 5.12, "b1_string_d");
  string(s, 9.75, 4.55, 6.67, 5.12, "b1_string_r");
  img(s, "ticket_wide", 0.55, 5.05, 12.2, 1.25, "b1_agree_box");
  img(s, "redacted", 0.95, 5.15, 0.82, 1.03, "b1_agree_doc", { rotate: -4 });
  T(s, "BOTH AGREE", { x: 2.05, y: 5.2, w: 4, h: 0.32, fontSize: 15, color: C.yellow, objectName: "b1_agree_label" });
  T(s, "THE JUSTICE DEPARTMENT MISHANDLED THE FILES.", { x: 2.05, y: 5.5, w: 10.5, h: 0.65, fontFace: HEAD, fontSize: 30, color: C.cream, objectName: "b1_agree_text" });
  pin(s, 3.55, 4.55, "b1_pin_d", 0.38);
  pin(s, 9.75, 4.55, "b1_pin_r", 0.38);
  pin(s, 6.67, 5.12, "b1_pin_agree", 0.42);
  footer(s, "Sources: CNN analysis of campaign ads (Oct 2026); House Oversight Committee majority report (Nov 2026)");
}

// ---- S4 · Same files, different countries: overview → zoom on each country → side by side (Morph) ----
{
  const CO = [
    { k: "uk", flag: "flag_uk", ar: 2.0, name: "UNITED KINGDOM", short: "UNITED\nKINGDOM",
      people: [["p_mandelson", "Peter Mandelson", "mandelson"], ["p_andrew", "Andrew Mountbatten-Windsor", "andrew"]],
      stamps: [["ARRESTED", C.red], ["NOT CHARGED", C.ink2]], line: "Both deny wrongdoing.",
      summary: "Mandelson and Andrew arrested. Neither charged; both deny wrongdoing." },
    { k: "no", flag: "flag_no", ar: 22 / 16, name: "NORWAY", short: "NORWAY",
      people: [["p_jagland", "Thorbjørn Jagland, former PM", "jagland"]],
      stamps: [["CHARGED", C.red], ["CORRUPTION", C.red]], line: "He denies it.",
      summary: "Former PM Jagland charged with corruption. He denies it." },
    { k: "us", flag: "flag_us", ar: 190 / 130, name: "UNITED STATES", short: "UNITED\nSTATES",
      people: [], stamps: [["RESIGNATIONS", C.ink2], ["NO NEW CHARGES", C.red]], line: "Accountability came from journalists and survivors.",
      summary: "Resignations. No new criminal charges." },
  ];
  // flag in a torn frame; h follows the flag's real proportions
  const flag = (s, c, x, y, w, rot = 0, tr = 0) => {
    const h = w / c.ar, m = (48 / 600) * w;
    img(s, "frame_flag", x - m, y - m, w + 2 * m, h + 2 * m, `!!flagfr_${c.k}`, { rotate: rot, transparency: tr });
    img(s, c.flag, x, y, w, h, `!!flag_${c.k}`, { rotate: rot, transparency: tr });
    return h;
  };
  const face = (s, ph, key, x, y, w, rot = 0) => {
    const m = (48 / 600) * w;
    img(s, "frame_sq", x - m, y - m, w + 2 * m, w + 2 * m, `!!fr_${key}`, { rotate: rot });
    img(s, ph, x, y, w, w, `!!ph_${key}`, { rotate: rot });
  };
  const SRC = "Sources: NPR, PBS and AP on the UK arrests (Feb 2026); RNZ and Al Jazeera on Norway (Feb 2026)";
  const COLS = [0.75, 4.885, 9.02];

  // ---- overview: flags only (the vote happens here) ----
  {
    const s = slide(SEC[3]);
    header(s, 3);
    title(s, "SAME FILES, DIFFERENT COUNTRIES");
    string(s, 0.3, 1.95, 13.05, 1.95, "string_countries");
    CO.forEach((c, i) => {
      const fw = 2.4, h = flag(s, c, COLS[i] + 0.3, 2.15, fw, [-2, 1.5, -1][i]);
      pin(s, COLS[i] + 0.3 + fw / 2, 1.95, `pin_flag_${i}`, 0.4);
      T(s, c.name, { x: COLS[i], y: 4.15, w: 3.4, h: 0.4, fontSize: 19, align: "center", objectName: `!!cname_${c.k}` });
    });
    T(s, "Which government moved hardest against its own powerful people?", { x: 0.6, y: 5.25, w: 12.1, h: 0.5, fontSize: 20, color: C.red, align: "center", objectName: "vote_q" });
    footer(s, SRC);
  }

  // ---- one zoom per country ----
  CO.forEach((c, idx) => {
    const s = slide(SEC[3]);
    header(s, 3);
    title(s, "SAME FILES, DIFFERENT COUNTRIES");
    // the other two flags wait, dimmed, on the right
    CO.forEach((o, j) => {
      if (j === idx) return;
      const r = j < idx ? j : j - 1, fw = 1.55;
      const h = flag(s, o, 11.05, 1.8 + r * 1.75, fw, 0, 50);
      T(s, o.name, { x: 10.6, y: 1.8 + r * 1.75 + h + 0.12, w: 2.45, h: 0.3, fontSize: 11, color: C.off, align: "center", objectName: `!!cname_${o.k}` });
    });
    const h = flag(s, c, 0.85, 1.75, 3.2, -2);
    pin(s, 2.45, 1.72, "!!flag_pin", 0.5);
    T(s, c.name, { x: 4.55, y: 1.65, w: 6.0, h: 0.85, fontFace: HEAD, fontSize: 48, color: C.red, objectName: `!!cname_${c.k}` });
    c.stamps.forEach(([t, col], j) => stamp(s, t, 4.6 + j * 3.05, 2.65, 2.8, 0.62, j ? 3 : -4, `stamp_${j}`,
      { fontSize: 20, color: col, line: { color: col, width: 2.75 }, charSpacing: 1 }));
    T(s, c.line, { x: 4.6, y: 3.5, w: 5.9, h: 0.5, fontSize: 19, objectName: "line" });
    if (c.people.length) {
      c.people.forEach(([ph, nm, key], j) => {
        const x = 4.75 + j * 2.75;
        face(s, ph, key, x, 4.15, 1.7, j ? 2 : -2);
        T(s, nm, { x: x - 0.35, y: 5.98, w: 2.45, h: 0.6, fontSize: 12.5, align: "center", objectName: `pname_${key}` });
      });
    } else {
      img(s, "ic_landmark", 4.9, 4.2, 1.5, 1.5, "!!us_icon");
    }
    footer(s, SRC);
  });

  // ---- side by side + the convicted banner ----
  {
    const s = slide(SEC[3]);
    header(s, 3);
    title(s, "SAME FILES, DIFFERENT COUNTRIES");
    string(s, 0.3, 1.8, 13.05, 1.8, "string_countries");
    CO.forEach((c, i) => {
      const x = COLS[i];
      flag(s, c, x, 1.95, 1.35, [-2, 1.5, -1][i]);
      pin(s, x + 0.67, 1.8, `pin_flag_${i}`, 0.38);
      T(s, c.short, { x: x + 1.6, y: 1.95, w: 2.3, h: 0.85, fontSize: 18, valign: "middle", objectName: `!!cname_${c.k}` });
      c.people.forEach(([ph, nm, key], j) => face(s, ph, key, x + j * 1.3, 3.15, 1.05, j ? 2 : -2));
      if (!c.people.length) img(s, "ic_landmark", x + 0.2, 3.2, 0.95, 0.95, "!!us_icon");
      T(s, c.summary, { x: x - 0.1, y: 4.4, w: 3.95, h: 1.1, fontSize: 16, objectName: `sum_${c.k}` });
    });
    img(s, "ticket_banner", 0.55, 5.62, 12.2, 0.92, "b1_banner");
    T(s, "CONVICTED: 2   ·   EPSTEIN AND MAXWELL", { x: 0.55, y: 5.66, w: 12.2, h: 0.84, fontFace: HEAD, fontSize: 34, color: C.cream, align: "center", valign: "middle", objectName: "b1_banner_text" });
    footer(s, SRC);
  }
}

// ---- Slide 21: what we found ----
{
  const s = slide(SEC[3]);
  header(s, 4);
  title(s, "WHAT WE FOUND");
  const F = [
    ["landmark", "Officials are not for sale", "ACCESS", "Bought his way into the power elite; doors stayed open after his conviction", "POWER ELITE"],
    ["scale", "Equal before the law", "PROTECTION", "Wealth bought a different kind of justice, no bribe required", "RULE OF LAW"],
    ["gavel", "The powerful must answer", "RECKONING", "Came late, from outside, then became a partisan weapon", "ACCOUNTABILITY"],
  ];
  F.forEach(([ic, promise, head, txt, tag], i) => {
    const y = 1.68 + i * 1.32, k = i + 1;
    img(s, "folder_c", 0.6, y, 4.3, 1.15, `promise_card_${k}`);
    T(s, `PROMISE 0${k}`, { x: 0.85, y: y + 0.06, w: 1.8, h: 0.22, fontSize: 11, color: "5A4524", objectName: `promise_num_${k}` });
    img(s, "ic_" + ic, 0.9, y + 0.47, 0.44, 0.44, `promise_icon_${k}`);
    T(s, promise, { x: 1.5, y: y + 0.33, w: 3.15, h: 0.74, fontFace: HEAD, fontSize: 18, valign: "middle", objectName: `promise_text_${k}` });
    string(s, 4.95, y + 0.68, 5.75, y + 0.68, `b${k}_arrow`, 2.25);
    pin(s, 5.75, y + 0.68, `b${k}_pin`, 0.38);
    R(s, { oval: true, x: 4.68, y: y + 0.45, w: 0.46, h: 0.46, fill: { color: C.red }, line: { color: C.cream, width: 1.5 }, objectName: `b${k}_num` });
    T(s, String(k), { x: 4.68, y: y + 0.45, w: 0.46, h: 0.46, fontSize: 15, color: C.cream, align: "center", valign: "middle", objectName: `b${k}_numtxt` });
    T(s, head, { x: 6.1, y: y + 0.02, w: 3, h: 0.45, fontFace: HEAD, fontSize: 26, color: C.red, objectName: `b${k}_head` });
    T(s, txt, { x: 6.1, y: y + 0.48, w: 4.6, h: 0.82, fontSize: 15, objectName: `b${k}_text` });
    stamp(s, tag, 10.82, y + 0.36, 2.0, 0.5, -4, `b${k}_tag`, { fontSize: 11.5, color: C.ink2, line: { color: C.ink2, width: 1.75 } });
  });
  img(s, "note_strip", 0.5, 5.7, 12.3, 1.0, "b4_limits_box");
  stamp(s, "LIMITS", 0.85, 5.93, 1.4, 0.52, -4, "b4_limits_label", { fontSize: 17, color: C.mustard, line: { color: C.mustard, width: 2 } });
  T(s, "We show access, not changed policy  ·  many claims are allegations  ·  files are still being released",
    { x: 2.5, y: 5.8, w: 10.1, h: 0.8, fontSize: 15, valign: "middle", objectName: "b4_limits_text" });
}

// ---- Slide 22: what should change ----
{
  const s = slide(SEC[3]);
  header(s, 4);
  title(s, "WHAT SHOULD CHANGE");
  ["Consult victims before any plea deal", "Officials disclose gifts and travel", "Make the law enforceable"].forEach((t, i) => {
    const y = 1.95 + i * 0.95;
    img(s, "ic_box", 0.65, y + 0.05, 0.46, 0.46, `fix_box_${i}`);
    T(s, t, { x: 1.3, y, w: 6.55, h: 0.58, fontSize: 21, valign: "middle", objectName: `fix_text_${i}` });
  });
  img(s, "ticket_act2", 8.0, 1.75, 4.75, 2.9, "act2_card", { rotate: 1.5 });
  T(s, "SECOND TRANSPARENCY ACT\nDEC 2026", { x: 8.35, y: 2.0, w: 4.2, h: 0.55, fontSize: 13, color: C.yellow, rotate: 1.5, objectName: "act2_label" });
  T(s, "419–4", { x: 8.35, y: 2.55, w: 4.2, h: 1.0, fontFace: HEAD, fontSize: 66, color: C.cream, rotate: 1.5, objectName: "act2_vote" });
  T(s, "House vote. Senate: unanimous. Lets survivors sue if files stay hidden.", { x: 8.35, y: 3.6, w: 4.15, h: 0.95, fontSize: 14, color: C.cream, rotate: 1.5, objectName: "act2_text" });
  pin(s, 10.4, 1.85, "pin_act2");
  img(s, "note_wide", 0.5, 4.95, 12.3, 1.25, "quote_strip");
  T(s, "“A law that can't be enforced against the powerful is only a promise.”",
    { x: 0.9, y: 5.03, w: 11.5, h: 1.1, fontSize: 24, italic: true, valign: "middle", objectName: "promise_quote" });
  footer(s, "Source: Epstein Files Transparency Act II (House vote Dec 1, Senate Dec 2, 2026)");
  if (!process.env.QA) R(s, { x: 0, y: 0, w: W, h: 7.5, fill: { color: "000000" }, line: { color: "000000", width: 0 }, objectName: "b1_fade_to_black" });
}

// ---- Thank you: echoes the title slide, with the case stamped "still open" ----
{
  const s = slide(SEC[3]);
  R(s, { oval: true, x: 0.75, y: 0.68, w: 0.26, h: 0.26, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "dot" });
  T(s, "POL 101  ·  GROUP 4", { x: 1.1, y: 0.64, w: 5, h: 0.34, fontSize: 17, objectName: "group" });
  img(s, "team_file_s", 0.45, 1.12, 3.5, 4.59, "team_file");
  T(s, "THANK\nYOU", { x: 4.25, y: 1.45, w: 5.2, h: 2.6, fontFace: HEAD, fontSize: 104, color: C.red, lineSpacingMultiple: 0.84, objectName: "thanks" });
  grain(s, 4.25, 1.5, 4.6, 2.5, "thanks_grain");
  T(s, "QUESTIONS?", { x: 4.32, y: 4.12, w: 5.0, h: 0.6, fontSize: 34, objectName: "questions" });
  T(s, "Appearing in Epstein's records is not proof of a crime. The files are still being released.",
    { x: 4.32, y: 4.85, w: 4.9, h: 0.95, fontSize: 15, color: C.ink2, objectName: "reminder" });
  const k = 3.0 / 600, fx = 9.3, fy = 0.55, rot = 3;
  img(s, "frame_polaroid", fx, fy, 696 * k, 946 * k, "photo_frame", { rotate: rot });
  img(s, "p_epstein_ref.jpg", fx + 48 * k + 0.017, fy + 48 * k, 3.0, 3.6, "photo_epstein", { rotate: rot });
  T(s, "SUBJECT: FINANCIER  ·  1953–2019", { x: fx - 0.09, y: fy + 785 * k, w: 696 * k, h: 0.45, fontSize: 12.5, align: "center", valign: "middle", rotate: rot, objectName: "photo_caption" });
  string(s, 2.2, 1.35, 9.72, 0.74, "string");
  pin(s, 9.72, 0.74, "pin_photo", 0.5);
  stamp(s, "CASE STILL OPEN", 8.95, 3.35, 4.2, 0.95, -12, "case_open", { fontSize: 30, line: { color: C.red, width: 4 }, fill: { color: C.cream, transparency: 25 } });
  T(s, "EVIDENCE", { x: 1.1, y: 6.05, w: 2.0, h: 0.58, rotate: -8, fontSize: 19, color: C.cream, align: "center", valign: "middle",
    fill: { color: "3A3634" }, objectName: "evidence_tag", charSpacing: 3 });
  img(s, "caution", 8.0, 6.42, 5.8, 0.3, "caution", { rotate: -7 });
}

// ---- Sources (appendix) ----
{
  const s = slide(SEC[3]);
  header(s, 4);
  title(s, "SOURCES");
  img(s, "note_sources", 0.5, 1.62, 12.3, 5.0, "sources_sheet");
  const L = [
    ["OFFICIAL RECORDS", [
      "DOJ Office of Professional Responsibility, report on the 2008 agreement (2020)",
      "DOJ Office of the Inspector General, report on Epstein's custody (2023)",
      "Doe v. United States (S.D. Fla., 2019); US v. Maxwell (S.D.N.Y., 2021–22)",
      "USVI v. JPMorgan Chase, court filings (2023)",
      "Epstein Files Transparency Act (2025) and Act II (2026)",
      "House Oversight Committee: estate emails (2025); majority report (2026)",
      "US House roll call, Epstein Files Transparency Act (Nov 2025)"]],
    ["THEORY", [
      "C. Wright Mills, The Power Elite (1956)",
      "Guillermo O'Donnell, “Horizontal Accountability in New Democracies” (1998)"]],
  ];
  const Rt = [
    ["JOURNALISM AND DATA", [
      "Miami Herald, “Perversion of Justice,” Julie K. Brown (2018)",
      "Center for Responsive Politics: Epstein's donations, 1989–2003",
      "Dechert LLP review for Apollo on Leon Black's payments (2021)",
      "Reuters/Ipsos national polls (July 2025, February 2026)",
      "CNN analysis of Epstein-themed campaign ads (October 2026)",
      "NPR, PBS, AP (UK arrests); RNZ, Al Jazeera (Norway), 2026",
      "NBC News; Harvard Crimson (Barak and Summers emails)",
      "New York magazine (2002); flight records; UK and US news reports (2025)"]],
    ["PHOTOS", ["[Add a credit for each portrait you insert]"]],
  ];
  const col = (groups, x, name) => {
    const runs = [];
    groups.forEach(([h, items], gi) => {
      runs.push({ text: h, options: { color: C.red, fontSize: 13, breakLine: true, paraSpaceBefore: gi ? 10 : 0 } });
      items.forEach((it) => runs.push({ text: it, options: { fontSize: 11.5, color: C.ink, breakLine: true, paraSpaceAfter: 3 } }));
    });
    runs[runs.length - 1].options.breakLine = false;
    T(s, runs, { x, y: 1.85, w: 5.8, h: 4.6, objectName: name });
  };
  col(L, 0.8, "sources_left");
  col(Rt, 6.85, "sources_right");
}

(async () => {
  if (N !== NOTES.length) throw new Error(`built ${N} slides but have ${NOTES.length} notes`);
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
