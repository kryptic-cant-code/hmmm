// Evidence-board deck, final (23 slides): new opening slide + title slide, projector-sized text.
// Click builds are added by anim.py: "b<k>_..." appears on click k, "x<k>_..." fades out on click k.
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/b04d7934-3238-44d7-b62b-083d7dcb61e7_9c516fd4-d768-4238-98d0-9772e4cf70fa/pptx/scripts/apply_theme.js");

const NOTES = JSON.parse(fs.readFileSync("notes23.json", "utf8"));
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
function header(s, n, act) {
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
function slide(n, section) {
  const s = pres.addSlide({ masterName: "PAPER", sectionTitle: section });
  s.addNotes(NOTES[String(n)] || "");
  return s;
}
const SEC = ["S1 · The question, and who he knew", "S2 · From access to protection",
  "S3 · Who paid, and who answered", "S4 · Trust, comparison, conclusion"];

// =====================================================================
pres.addSection({ title: SEC[0] });

// ---- Slide 1: opening interaction (scales of justice) ----
{
  const s = slide(1, SEC[0]);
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
  const s = slide(2, SEC[0]);
  R(s, { oval: true, x: 0.75, y: 0.68, w: 0.26, h: 0.26, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "dot" });
  T(s, "POL 101  ·  GROUP 4", { x: 1.1, y: 0.64, w: 5, h: 0.34, fontSize: 17, objectName: "group" });
  img(s, "team_file_s", 0.45, 1.12, 3.5, 4.59, "team_file");
  T(s, "JEFFREY\nEPSTEIN", { x: 4.25, y: 1.3, w: 5.2, h: 2.65, fontFace: HEAD, fontSize: 98, color: C.red, lineSpacingMultiple: 0.84, objectName: "name" });
  grain(s, 4.25, 1.35, 5.2, 2.55, "name_grain");
  T(s, "AND HIS\nRELATIONSHIP\nWITH POLITICS", { x: 4.32, y: 4.0, w: 5.0, h: 1.45, fontSize: 30, lineSpacingMultiple: 0.95, objectName: "subtitle" });
  T(s, "How one rich man turned money into political access, and how well democratic institutions held him accountable.",
    { x: 4.15, y: 5.68, w: 8.4, h: 0.75, fontSize: 17, color: C.ink2, objectName: "desc" });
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
  const s = slide(3, SEC[0]);
  header(s, 3, 0);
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
    const s = slide(4, SEC[0]);
    header(s, 4, 1);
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
    const s = slide(n, SEC[0]);
    header(s, n, 1);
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
    const s = slide(10, SEC[0]);
    header(s, 10, 1);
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

// ---- Slide 11: three tools ----
{
  const s = slide(11, SEC[1]);
  header(s, 11, 1);
  title(s, "THREE TOOLS");
  const cols = [0.6, 4.735, 8.87], y = 1.72, w = 3.83, h = 3.8;
  const heads = [["dollar", "MONEY"], ["handshake", "FAVOURS"], ["plane", "HOSPITALITY"]];
  cols.forEach((x, i) => {
    img(s, "note_tile", x, y, w, h, `tool_card_${i + 1}`, { rotate: [-1.2, 0.8, -0.6][i] });
    img(s, "ic_" + heads[i][0], x + 0.35, y + 0.36, 0.46, 0.46, `tool_icon_${i + 1}`);
    T(s, heads[i][1], { x: x + 0.95, y: y + 0.4, w: 2.7, h: 0.36, fontSize: 18, color: C.red, objectName: `tool_head_${i + 1}` });
  });
  s.addChart(pres.charts.BAR, [{ name: "Federal donations", labels: ["Democrats", "Republicans"], values: [139000, 18000] }], {
    x: cols[0] + 0.15, y: y + 0.9, w: w - 0.35, h: 1.85, barDir: "bar", catAxisOrientation: "maxMin",
    chartColors: [C.ink2], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '$#,##0,"K"',
    dataLabelColor: C.ink, dataLabelFontSize: 14, dataLabelFontFace: TYPE, dataLabelFontBold: true,
    catAxisLabelColor: C.ink, catAxisLabelFontSize: 13, catAxisLabelFontFace: TYPE, catAxisLabelFontBold: true, catAxisLineShow: false,
    valAxisHidden: true, valAxisMaxVal: 270000, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: false, barGapWidthPct: 50, objectName: "chart_donations",
  });
  T(s, "Federal donations, 1989–2003, incl. Bill Clinton and Sen. Chuck Schumer",
    { x: cols[0] + 0.3, y: y + 2.8, w: w - 0.6, h: 0.75, fontSize: 12, color: C.mute, objectName: "money_caption" });
  T(s, "$158M", { x: cols[1] + 0.35, y: y + 0.9, w: w - 0.6, h: 1.05, fontFace: HEAD, fontSize: 66, color: C.red, objectName: "favours_number" });
  T(s, "paid by billionaire Leon Black for tax advice", { x: cols[1] + 0.35, y: y + 2.0, w: w - 0.65, h: 0.7, fontSize: 15, color: C.ink2, objectName: "favours_text" });
  T(s, "A favour creates a debt.", { x: cols[1] + 0.35, y: y + 2.85, w: w - 0.65, h: 0.65, fontSize: 16, italic: true, objectName: "favours_quote" });
  [["plane", "Jet"], ["home", "Mansions"], ["island", "Island"]].forEach(([ic, lab], j) => {
    const cx = cols[2] + 0.3 + j * 1.12;
    img(s, "ic_" + ic, cx + 0.17, y + 1.05, 0.7, 0.7, `hosp_icon_${j}`);
    T(s, lab, { x: cx - 0.12, y: y + 1.88, w: 1.28, h: 0.34, fontSize: 15, align: "center", objectName: `hosp_label_${j}` });
  });
  T(s, "Where the powerful meet, as guests.", { x: cols[2] + 0.35, y: y + 2.7, w: w - 0.65, h: 0.8, fontSize: 16, italic: true, objectName: "hosp_quote" });
  const pins = cols.map((x) => [x + w / 2, y + 0.12]);
  string(s, 0.25, 2.25, pins[0][0], pins[0][1], "string_0");
  string(s, pins[0][0], pins[0][1], pins[1][0], pins[1][1] + 0.1, "string_1");
  string(s, pins[1][0], pins[1][1] + 0.1, pins[2][0], pins[2][1], "string_2");
  string(s, pins[2][0], pins[2][1], 13.1, 2.05, "string_3");
  pins.forEach(([px, py], i) => pin(s, px, py + (i === 1 ? 0.1 : 0), `pin_${i}`));
  img(s, "note_strip", 0.5, 5.65, 12.3, 1.0, "elite_box");
  stamp(s, "POWER ELITE", 0.85, 5.85, 2.45, 0.55, -3, "elite_label", { fontSize: 18 });
  T(s, "C. Wright Mills\n1956", { x: 3.45, y: 5.83, w: 1.9, h: 0.6, fontSize: 12, color: C.mute, valign: "middle", objectName: "elite_cite" });
  T(s, "Reputation laundering: once a few important people let you in, every bouncer waves you through.",
    { x: 5.35, y: 5.75, w: 7.25, h: 0.8, fontSize: 15, italic: true, valign: "middle", objectName: "elite_quote" });
  footer(s, "Sources: Center for Responsive Politics (donations 1989–2003); Dechert LLP review for Apollo Global Management (2021)");
}

// ---- Slide 12: access vs influence ----
{
  const s = slide(12, SEC[1]);
  header(s, 12, 1);
  title(s, "ACCESS VS. INFLUENCE");
  img(s, "note_big", 0.5, 1.7, 6.0, 4.8, "national_card", { rotate: -1 });
  T(s, "NATIONALLY", { x: 0.95, y: 2.05, w: 4, h: 0.34, fontSize: 18, color: C.mute, objectName: "national_label" });
  T(s, "0", { x: 0.95, y: 2.3, w: 2.5, h: 2.2, fontFace: HEAD, fontSize: 160, color: C.ink, objectName: "national_zero" });
  T(s, "federal policies we could show changed because of Epstein", { x: 0.95, y: 4.6, w: 5.2, h: 1.2, fontSize: 21, objectName: "national_text" });
  img(s, "ticket_usvi", 6.8, 1.72, 6.0, 3.45, "local_card", { rotate: 1 });
  img(s, "ic_pin_map", 7.25, 2.1, 0.42, 0.42, "local_icon");
  T(s, "LOCALLY · US VIRGIN ISLANDS", { x: 7.8, y: 2.14, w: 4.8, h: 0.34, fontSize: 16, color: C.yellow, objectName: "local_label" });
  T(s, "Epstein employed the governor's wife. Court filings allege she contacted officials about the territory's sex-offender rules.",
    { x: 7.25, y: 2.7, w: 5.25, h: 2.2, fontSize: 19, color: C.cream, objectName: "local_text" });
  string(s, 3.5, 1.82, 9.85, 1.82, "string_5");
  pin(s, 3.5, 1.82, "pin_national");
  pin(s, 9.85, 1.82, "pin_local");
  stamp(s, "ALLEGED", 7.0, 5.42, 2.0, 0.62, -6, "alleged_tag", { fontSize: 22 });
  T(s, "From a lawsuit. Not a court finding.", { x: 9.2, y: 5.38, w: 3.6, h: 0.75, fontSize: 16, color: C.ink2, valign: "middle", objectName: "alleged_note" });
  footer(s, "Source: court filings, Government of the US Virgin Islands v. JPMorgan Chase (2023). Allegations, not court findings.");
}

// ---- Slide 13: the deal ----
{
  const s = slide(13, SEC[1]);
  header(s, 13, 2);
  title(s, "THE DEAL");
  photo(s, "p_acosta", 0.75, 1.85, 2.65, 3.18, "photo_acosta", "pt", -2.5);
  T(s, [{ text: "Alexander Acosta", options: { fontSize: 17, breakLine: true } }, { text: "US Attorney, South Florida", options: { fontSize: 13, color: C.mute } }],
    { x: 0.6, y: 5.3, w: 3.4, h: 0.7, objectName: "acosta_caption" });
  string(s, 2.05, 1.85, 4.4, 2.62, "string_acosta");
  string(s, 4.4, 2.62, 12.75, 2.62, "timeline_axis", 2.25);
  pin(s, 2.05, 1.85, "pin_acosta");
  pin(s, 4.4, 2.62, "b1_dot_2005", 0.42);
  T(s, "2005", { x: 4.1, y: 1.68, w: 2.5, h: 0.7, fontFace: HEAD, fontSize: 40, color: C.ink, objectName: "b1_year_2005" });
  T(s, "Palm Beach police: a 14-year-old girl, then many more", { x: 4.1, y: 2.95, w: 4.0, h: 1.0, fontSize: 17, objectName: "b1_text_2005" });
  T(s, "Defence team includes Ken Starr, who investigated President Clinton", { x: 4.1, y: 4.05, w: 4.0, h: 1.0, fontSize: 14, color: C.ink2, objectName: "b1_starr" });
  pin(s, 8.75, 2.62, "b2_dot_2008", 0.42);
  T(s, "2008", { x: 8.45, y: 1.68, w: 2.5, h: 0.7, fontFace: HEAD, fontSize: 40, color: C.red, objectName: "b2_year_2008" });
  img(s, "note_deal", 8.35, 2.95, 4.45, 2.75, "b2_deal_box", { rotate: 1.2 });
  T(s, "NON-PROSECUTION AGREEMENT", { x: 8.7, y: 3.18, w: 3.9, h: 0.3, fontSize: 13, underline: { style: "sng" }, objectName: "b2_deal_head" });
  T(s, [
    { text: "Secret deal", options: { bullet: true, breakLine: true } },
    { text: "No federal charges", options: { bullet: true, breakLine: true } },
    { text: "13 months, work release", options: { bullet: true, breakLine: true } },
    { text: "“Co-conspirators” protected", options: { bullet: true } },
  ], { x: 8.7, y: 3.58, w: 3.95, h: 1.9, fontSize: 16, paraSpaceAfter: 4, objectName: "b2_deal_terms" });
  stamp(s, "CONFIDENTIAL", 10.6, 2.8, 2.15, 0.48, 8, "b2_confidential", { fontSize: 14 });
  T(s, "VOTE:  thumbs up = fair  ·  down = unequal  ·  sideways = not sure",
    { x: 4.1, y: 5.88, w: 8.7, h: 0.4, fontSize: 15, color: C.red, objectName: "b2_vote_hint" });
  footer(s, "Sources: Miami Herald, “Perversion of Justice” (2018); DOJ Office of Professional Responsibility (2020)");
}

// ---- Slide 14: three facts ----
{
  const s = slide(14, SEC[1]);
  header(s, 14, 2);
  title(s, "WAS IT UNEQUAL JUSTICE?");
  const F = [
    ["Victims weren't told", "Federal judge, 2019: prosecutors broke the Crime Victims' Rights Act"],
    ["Hidden for 10 years", "until Miami Herald reporter Julie K. Brown found the survivors (2018)"],
    ["“Poor judgment”", "the Justice Department's own review (2020), but not misconduct"],
  ];
  F.forEach(([h, d], i) => {
    const y = 1.72 + i * 1.16;
    img(s, `marker_${i + 1}`, 0.6, y, 0.85, 0.94, `fact_num_${i + 1}`);
    T(s, h, { x: 1.75, y: y + 0.0, w: 7.6, h: 0.42, fontSize: 22, objectName: `fact_head_${i + 1}` });
    T(s, d, { x: 1.75, y: y + 0.45, w: 7.65, h: 0.62, fontSize: 16, color: C.ink2, objectName: `fact_detail_${i + 1}` });
  });
  img(s, "redacted", 9.85, 1.65, 2.75, 3.44, "redacted_document", { rotate: 4 });
  tape(s, 10.65, 1.5, 1.2, -6, "doc_tape");
  img(s, "ticket_wide", 0.55, 5.28, 12.2, 1.2, "rule_box");
  T(s, [{ text: "RULE OF LAW: THE SAME RULES FOR EVERYONE.", options: { color: C.cream, breakLine: true } }, { text: "HERE, IT BENT.", options: { color: C.yellow } }],
    { x: 0.95, y: 5.33, w: 11.5, h: 1.06, fontFace: HEAD, fontSize: 28, lineSpacingMultiple: 0.92, valign: "middle", objectName: "rule_text" });
  footer(s, "Sources: Doe v. United States (S.D. Fla., 2019); Miami Herald (2018); DOJ Office of Professional Responsibility (2020)");
}

// =====================================================================
pres.addSection({ title: SEC[2] });

// ---- Slide 15: the pause ----
{
  const s = slide(15, SEC[2]);
  T(s, "WHO PAID FOR THE GAP?", { x: 0, y: 2.7, w: W, h: 1.4, fontFace: HEAD, fontSize: 72, color: C.red, align: "center", valign: "middle", objectName: "survivors_line" });
  grain(s, 2.4, 2.75, 8.5, 1.3, "survivors_grain");
  T(s, "In memory of Virginia Giuffre (1983–2025), who spent years pushing for accountability.",
    { x: 0.8, y: 4.35, w: W - 1.6, h: 0.45, fontSize: 16, italic: true, color: C.mute, align: "center", objectName: "giuffre_line" });
}

// ---- Slide 16: scorecard ----
{
  const s = slide(16, SEC[2]);
  header(s, 16, 3);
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

// ---- Slide 17: 427 to 1 ----
{
  const s = slide(17, SEC[2]);
  header(s, 17, 3);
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
  img(s, "redacted", 10.0, 2.85, 2.6, 3.25, "redacted_document", { rotate: 5 });
  img(s, "caution", 8.9, 4.55, 4.9, 0.26, "caution_tape", { rotate: -16 });
  T(s, "427–1", { x: 4.75, y: 2.8, w: 5.1, h: 1.95, fontFace: HEAD, fontSize: 128, color: C.red, align: "center", valign: "middle", objectName: "b1_vote" });
  grain(s, 5.0, 2.9, 4.6, 1.8, "b1_vote_grain");
  T(s, "HOUSE VOTE  ·  NOV 2025", { x: 4.75, y: 4.8, w: 5.1, h: 0.4, fontSize: 17, color: C.ink2, align: "center", objectName: "b1_vote_sub" });
  footer(s, "Sources: US House roll call (Nov 2025); Epstein Files Transparency Act (2025); discharge petition reporting (Nov 2026)");
}

// =====================================================================
pres.addSection({ title: SEC[3] });

// ---- Slide 18: trust chart ----
{
  const s = slide(18, SEC[3]);
  header(s, 18, 3);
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
  const s = slide(19, SEC[3]);
  header(s, 19, 3);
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

// ---- Slide 20: countries ----
{
  const s = slide(20, SEC[3]);
  header(s, 20, 3);
  title(s, "SAME FILES, DIFFERENT COUNTRIES");
  const C3 = [[0.75, "flag_uk", "UNITED\nKINGDOM", -2], [4.885, "flag_no", "NORWAY", 1.5], [9.02, "flag_us", "UNITED\nSTATES", -1]];
  string(s, 0.3, 1.8, 13.05, 1.8, "string_countries");
  C3.forEach(([x, f, nm, rot], i) => {
    photo(s, f, x, 1.95, 1.35, 0.9, `flag_${i}`, "flag", rot);
    pin(s, x + 0.67, 1.8, `pin_flag_${i}`, 0.38);
    T(s, nm, { x: x + 1.6, y: 2.0, w: 2.3, h: 0.8, fontSize: 18, valign: "middle", objectName: `country_${i}` });
  });
  photo(s, "p_mandelson", 0.75, 3.25, 1.05, 1.05, "b1_photo_mandelson", "sq", -2);
  photo(s, "p_andrew", 2.05, 3.25, 1.05, 1.05, "b1_photo_andrew", "sq", 2);
  T(s, "Mandelson and Andrew arrested. Neither charged; both deny wrongdoing.", { x: 0.6, y: 4.5, w: 3.95, h: 1.1, fontSize: 16, objectName: "b1_uk_text" });
  photo(s, "p_jagland", 4.885, 3.25, 1.05, 1.05, "b1_photo_jagland", "sq", 1.5);
  T(s, "Former PM Jagland charged with corruption. He denies it.", { x: 4.735, y: 4.5, w: 3.95, h: 1.1, fontSize: 16, objectName: "b1_no_text" });
  img(s, "ic_landmark", 9.1, 3.3, 0.95, 0.95, "b1_us_icon");
  T(s, "Resignations. No new criminal charges.", { x: 8.87, y: 4.5, w: 3.9, h: 1.1, fontSize: 16, objectName: "b1_us_text" });
  img(s, "ticket_banner", 0.55, 5.62, 12.2, 0.92, "b2_banner");
  T(s, "CONVICTED: 2   ·   EPSTEIN AND MAXWELL", { x: 0.55, y: 5.66, w: 12.2, h: 0.84, fontFace: HEAD, fontSize: 34, color: C.cream, align: "center", valign: "middle", objectName: "b2_banner_text" });
  footer(s, "Sources: NPR, PBS and AP on the UK arrests (Feb 2026); RNZ and Al Jazeera on Norway (Feb 2026)");
}

// ---- Slide 21: what we found ----
{
  const s = slide(21, SEC[3]);
  header(s, 21, 4);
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
  const s = slide(22, SEC[3]);
  header(s, 22, 4);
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

// ---- Slide 23: sources ----
{
  const s = slide(23, SEC[3]);
  header(s, 23, 4);
  title(s, "SOURCES");
  T(s, "THANK YOU  ·  QUESTIONS?", { x: 6.8, y: 0.78, w: 5.93, h: 0.75, fontFace: HEAD, fontSize: 30, color: C.red, align: "right", valign: "middle", objectName: "thanks" });
  img(s, "note_sources", 0.5, 1.62, 12.3, 5.0, "sources_sheet");
  const L = [
    ["OFFICIAL RECORDS", [
      "DOJ Office of Professional Responsibility, report on the 2008 agreement (2020)",
      "DOJ Office of the Inspector General, report on Epstein's custody (2023)",
      "Doe v. United States (S.D. Fla., 2019); US v. Maxwell (S.D.N.Y., 2021–22)",
      "USVI v. JPMorgan Chase, court filings (2023)",
      "Epstein Files Transparency Act (2025) and Act II (2026)",
      "House Oversight Committee: estate emails (2025); majority report (2026)"]],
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
      "New York magazine (2002); flight records"]],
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
  stamp(s, "CASE STILL OPEN", 9.7, 5.85, 2.95, 0.6, -7, "case_open", { fontSize: 19 });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
