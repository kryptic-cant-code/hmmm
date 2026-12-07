// Evidence-board version of the POL101 Group 4 deck (light torn-paper theme).
// Click builds are added by anim.py: any object named "b<k>_..." appears on click k.
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/b04d7934-3238-44d7-b62b-083d7dcb61e7_9c516fd4-d768-4238-98d0-9772e4cf70fa/pptx/scripts/apply_theme.js");

const NOTES = JSON.parse(fs.readFileSync("notes.json", "utf8"));
const OUT = process.argv[2] || "deck2.pptx";

const C = {
  paper: "EFE7D6", ink: "2A2522", ink2: "4A423B", mute: "7A6F65", red: "A51D24", string: "C8102E",
  mustard: "B07D12", green: "3E7B4F", bar: "6E655C", grid: "D3C7B0", cream: "FBF7EE", yellow: "F2C230", off: "B5AA98",
};
const THEME = {
  name: "Evidence Board", headFontFace: "Impact", bodyFontFace: "Courier New",
  colors: { dk1: "2A2522", lt1: "FBF7EE", dk2: "4A423B", lt2: "EFE7D6", accent1: "A51D24", accent2: "C8102E",
    accent3: "B07D12", accent4: "3E7B4F", accent5: "6E655C", accent6: "F2C230", hlink: "A51D24", folHlink: "7A6F65" },
};
const HEAD = "Impact", TYPE = "Courier New";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "The Epstein Files: Access, Protection, Reckoning";
pres.subject = "POL 101 Group 4: Jeffrey Epstein and the Limits of Democratic Accountability";
pres.theme = { headFontFace: HEAD, bodyFontFace: TYPE };
pres.defineSlideMaster({
  title: "PAPER",
  background: { path: "img2/bg_paper.jpg" },
  objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.72, w: 12.1, h: 0.85,
    fontFace: HEAD, fontSize: 40, color: C.red, valign: "middle", align: "left", margin: 0 }, text: "" } }],
  slideNumber: { x: 12.25, y: 6.72, w: 0.5, h: 0.3, fontFace: TYPE, fontSize: 10, color: C.mute, align: "right" },
});

const W = 13.333;
const IMG = (n) => `img2/${n}.png`;

// ---------- helpers ----------
function T(s, text, o) {
  s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: TYPE, fontSize: 15, color: C.ink, valign: "top" }, o));
}
function R(s, o) { s.addShape(o.oval ? pres.shapes.OVAL : pres.shapes.RECTANGLE, o); }
function img(s, name, x, y, w, h, objectName, extra) {
  s.addImage(Object.assign({ path: IMG(name), x, y, w, h, objectName, altText: objectName }, extra || {}));
}
function grain(s, x, y, w, h, name) {
  img(s, "speckle", x, y, w, h, name, { sizing: { type: "cover", w, h } });
}
function title(s, text) {
  s.addText(text, { placeholder: "title" });
  grain(s, 0.6, 0.72, Math.min(12.1, text.length * 0.3 + 0.3), 0.85, "title_grain");
}
function string(s, x1, y1, x2, y2, name, width = 1.75) {
  s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
    flipH: (x2 - x1) * (y2 - y1) < 0, line: { color: C.string, width }, objectName: name });
}
function pin(s, x, y, name, sz = 0.42) { img(s, "pin", x - 0.48 * sz, y - 0.39 * sz, sz, sz, name); }
function tape(s, x, y, w, rot, name) { img(s, "tape", x, y, w, w * 110 / 360, name, { rotate: rot }); }
// Photo with torn white border. kind: sq | pt | flag
function photo(s, ph, x, y, w, h, name, kind, rot = 0) {
  const m = (48 / 600) * w;
  img(s, "frame_" + kind, x - m, y - m, w + 2 * m, h + 2 * m, name + "_frame", { rotate: rot });
  img(s, ph, x, y, w, h, name, { rotate: rot });
}
function stamp(s, text, x, y, w, h, rot, name, o) {
  T(s, text, Object.assign({ x, y, w, h, rotate: rot, fontFace: TYPE, bold: true, fontSize: 18, color: C.red, align: "center", valign: "middle",
    line: { color: C.red, width: 2.5 }, objectName: name, charSpacing: 2 }, o || {}));
}
const ACTS = ["Introduction", "Act 1 · Access", "Act 2 · Protection", "Act 3 · Reckoning", "Conclusion"];
function header(s, n, act) {
  R(s, { oval: true, x: 0.62, y: 0.37, w: 0.2, h: 0.2, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "hdr_dot" });
  T(s, `EXHIBIT ${String(n).padStart(2, "0")}  ·  ${ACTS[act].toUpperCase()}`,
    { x: 0.92, y: 0.33, w: 6.3, h: 0.3, fontSize: 12, bold: true, objectName: "hdr_label" });
  const runs = [];
  ["ACCESS", "PROTECTION", "RECKONING"].forEach((nm, i) => {
    const on = act === i + 1, done = act === 4;
    runs.push({ text: nm, options: { color: on ? C.red : done ? C.ink2 : C.off, bold: on || done } });
    if (i < 2) runs.push({ text: "  ·  ", options: { color: C.off } });
  });
  T(s, runs, { x: 7.2, y: 0.33, w: 5.53, h: 0.3, fontSize: 11, align: "right", objectName: "hdr_tracker" });
}
function footer(s, text) { T(s, text, { x: 0.6, y: 6.72, w: 11.4, h: 0.3, fontSize: 8.5, color: C.mute, objectName: "source_footer" }); }
function slide(n, section) {
  const s = pres.addSlide({ masterName: "PAPER", sectionTitle: section });
  s.addNotes(NOTES[String(n)] || "");
  return s;
}
const SEC = ["S1 · The question, and who he knew", "S2 · From access to protection",
  "S3 · Who paid, and who answered", "S4 · Trust, comparison, conclusion"];

// =====================================================================
pres.addSection({ title: SEC[0] });

// ---- Slide 1: hook, then the case-file cover ----
{
  const s = slide(1, SEC[0]);
  T(s, "13 MONTHS", { x: 0, y: 1.55, w: W, h: 2.1, fontFace: HEAD, fontSize: 140, color: C.red, align: "center", valign: "middle", objectName: "b1_13months" });
  grain(s, 2.6, 1.6, 8.1, 2.0, "b1_grain");
  T(s, "12 hours a day   ·   6 days a week", { x: 0, y: 3.85, w: W, h: 0.6, fontSize: 28, bold: true, align: "center", objectName: "b2_workrelease" });
  stamp(s, "WORK RELEASE", 4.85, 4.75, 3.6, 0.72, -5, "b2_tag", { fontSize: 26 });
  // cover (click 3) – a fresh sheet of paper laid over everything
  s.addImage({ path: "img2/bg_paper.jpg", x: 0, y: 0, w: W, h: 7.5, objectName: "b3_cover", altText: "b3_cover" });
  R(s, { oval: true, x: 0.75, y: 0.72, w: 0.24, h: 0.24, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "b3_dot" });
  T(s, "POL 101  ·  GROUP 4", { x: 1.08, y: 0.68, w: 5, h: 0.32, fontSize: 15, bold: true, objectName: "b3_group" });
  T(s, "JEFFREY\nEPSTEIN", { x: 0.7, y: 1.2, w: 7.2, h: 3.05, fontFace: HEAD, fontSize: 104, color: C.red, valign: "top", lineSpacingMultiple: 0.86, objectName: "b3_name" });
  grain(s, 0.7, 1.25, 6.2, 3.0, "b3_grain");
  T(s, "the political file", { x: 0.75, y: 4.15, w: 6.2, h: 0.7, fontSize: 34, objectName: "b3_sub" });
  T(s, "How one rich man turned money into political access, and how well democratic institutions held him accountable.",
    { x: 0.75, y: 4.9, w: 5.4, h: 0.95, fontSize: 13, bold: true, color: C.ink2, objectName: "b3_desc" });
  T(s, "EVIDENCE", { x: 1.7, y: 6.0, w: 1.9, h: 0.5, rotate: -8, fontSize: 16, bold: true, color: C.cream, align: "center", valign: "middle",
    fill: { color: "3A3634" }, objectName: "b3_evidence_tag", charSpacing: 2 });
  string(s, 3.55, 6.12, 3.95, 6.02, "b3_tag_string", 1.25);
  img(s, "redacted", 6.4, 4.5, 1.75, 2.19, "b3_doc", { rotate: -7 });
  photo(s, "p_epstein", 8.75, 0.85, 3.3, 3.96, "b3_photo_epstein", "pt", 3);
  string(s, 9.1, 0.95, 7.25, 4.58, "b3_string");
  pin(s, 9.1, 0.95, "b3_pin_photo", 0.5);
  pin(s, 7.25, 4.58, "b3_pin_doc", 0.45);
  T(s, "SUBJECT: FINANCIER  ·  1953–2019", { x: 8.35, y: 5.15, w: 4.3, h: 0.32, fontSize: 13, bold: true, align: "center", rotate: 3, objectName: "b3_caption" });
  img(s, "caution", 7.4, 5.85, 6.6, 0.3, "b3_caution", { rotate: -9 });
}

// ---- Slide 2: the question ----
{
  const s = slide(2, SEC[0]);
  header(s, 2, 0);
  title(s, "THE QUESTION");
  img(s, "index_q", 0.5, 1.62, 12.3, 1.35, "question_card");
  tape(s, 11.85, 1.45, 1.2, 14, "question_tape");
  T(s, "RESEARCH QUESTION", { x: 0.85, y: 1.78, w: 5, h: 0.25, fontSize: 11, bold: true, color: C.red, objectName: "question_label" });
  T(s, "How did one rich man turn his money into political access, and how well did democratic institutions hold him, and the system around him, accountable?",
    { x: 0.85, y: 2.1, w: 11.6, h: 0.72, fontSize: 15, bold: true, objectName: "research_question" });
  const P = [["landmark", "Officials are not for sale"], ["scale", "Equal before the law"], ["gavel", "The powerful must answer"]];
  P.forEach(([ic, txt], i) => {
    const x = 0.6 + i * 4.135, y = 3.15;
    img(s, "folder_a", x, y, 3.85, 1.95, `promise_folder_${i + 1}`);
    T(s, `PROMISE 0${i + 1}`, { x: x + 0.25, y: y + 0.08, w: 1.6, h: 0.22, fontSize: 11, bold: true, color: "5A4524", objectName: `promise_num_${i + 1}` });
    img(s, "ic_" + ic, x + 0.3, y + 0.6, 0.5, 0.5, `promise_icon_${i + 1}`);
    T(s, txt, { x: x + 1.0, y: y + 0.52, w: 2.6, h: 1.1, fontFace: HEAD, fontSize: 22, color: C.ink, valign: "middle", objectName: `promise_text_${i + 1}` });
  });
  // roadmap (click 1): numbered pins joined by string
  const RM = [["[S1]", "Who he knew"], ["[S2]", "Access to protection"], ["[S3]", "Who paid, who answered"], ["[S4]", "Trust and conclusion"]];
  string(s, 0.82, 5.62, 9.98, 5.62, "b1_road_string");
  RM.forEach(([sp, t], i) => {
    const x = 0.6 + i * 3.06, y = 5.4;
    R(s, { oval: true, x, y, w: 0.44, h: 0.44, fill: { color: C.red }, line: { color: C.cream, width: 1.5 }, objectName: `b1_road_num_${i + 1}` });
    T(s, String(i + 1), { x, y, w: 0.44, h: 0.44, fontSize: 15, bold: true, color: C.cream, align: "center", valign: "middle", objectName: `b1_road_n_${i + 1}` });
    T(s, [{ text: sp, options: { fontSize: 10, color: C.mute, breakLine: true } }, { text: t, options: { fontSize: 13, bold: true } }],
      { x: x + 0.55, y: y - 0.08, w: 2.4, h: 0.6, fill: { color: C.paper }, objectName: `b1_road_text_${i + 1}` });
  });
  T(s, "GROUND RULE: appearing in Epstein's records is not proof of a crime.",
    { x: 0.6, y: 6.15, w: 9.2, h: 0.42, fontSize: 13, bold: true, color: C.cream, fill: { color: C.ink }, valign: "middle", margin: 8, objectName: "b1_ground_rule" });
}

// ---- Slide 3: contact timeline ----
{
  const s = slide(3, SEC[0]);
  header(s, 3, 1);
  title(s, "WHO HE KNEW");
  const X = (yr) => 4.0 + ((yr - 1990) / 30) * 8.7;
  const top = 1.72, bottom = 6.3;
  for (let yr = 1990; yr <= 2020; yr += 5) {
    s.addShape(pres.shapes.LINE, { x: X(yr), y: top, w: 0, h: bottom - top, line: { color: C.grid, width: 1, dashType: "dash" }, objectName: `grid_${yr}` });
    T(s, String(yr), { x: X(yr) - 0.4, y: bottom + 0.05, w: 0.8, h: 0.22, fontSize: 10, color: C.mute, align: "center", objectName: `year_${yr}` });
  }
  const people = [
    ["p_clinton", "Bill Clinton", "Former US President", "Flights, 2002–03 (flight records, his office)", [[2002, 2003.9, 0]], []],
    ["p_trump", "Donald Trump", "Now US President", "Socialised from the '90s · fell out c. 2004 (his account)", [[1992, 2004.5, 0]], []],
    ["p_barak", "Ehud Barak", "Former Israeli PM", "Stays at Epstein's NY home, 2015–19", [[2003, 2015, 1], [2015, 2019.6, 0]], [[2008, 2015, 1], [2015, 2019.6, 0]]],
    ["p_mandelson", "Peter Mandelson", "Later UK ambassador to US", "“Best pal”, 2003 · contact after conviction", [[2003, 2011, 0], [2011, 2016, 1]], [[2008, 2011, 0], [2011, 2016, 1]]],
    ["p_summers", "Larry Summers", "Former US Treasury Sec.", "Emails until months before his 2019 arrest", [[2000, 2013, 1], [2013, 2019.6, 0]], [[2008, 2013, 1], [2013, 2019.6, 0]]],
  ];
  const redParts = [];
  people.forEach(([ph, nm, role, lab, bars, reds], i) => {
    const y = 1.78 + i * 0.9, key = nm.split(" ")[1].toLowerCase();
    photo(s, ph, 0.7, y + 0.06, 0.68, 0.68, `photo_${key}`, "sq", i % 2 ? 3 : -3);
    T(s, nm, { x: 1.62, y: y + 0.12, w: 2.35, h: 0.28, fontSize: 14, bold: true, objectName: `name_${i}` });
    T(s, role, { x: 1.62, y: y + 0.42, w: 2.35, h: 0.3, fontSize: 9.5, color: C.mute, objectName: `role_${i}` });
    T(s, lab, { x: 4.0, y: y + 0.1, w: 5.1, h: 0.26, fontSize: 10, color: C.ink2, objectName: `bar_label_${i}` });
    bars.forEach(([a, b, faded], j) => R(s, { x: X(a), y: y + 0.42, w: X(b) - X(a), h: 0.26,
      fill: { color: C.bar, transparency: faded ? 72 : 0 }, line: { color: C.bar, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `bar_${i}_${j}` }));
    reds.forEach(([a, b, faded], j) => redParts.push({ x: X(a), y: y + 0.42, w: X(b) - X(a), h: 0.26, faded, name: `b1_red_${i}_${j}` }));
  });
  string(s, X(2008), top - 0.05, X(2008), bottom, "b1_line_2008", 2.5);
  pin(s, X(2008), top - 0.05, "b1_pin_2008", 0.36);
  T(s, "2008 · CONVICTED", { x: X(2008) + 0.2, y: top - 0.17, w: 2.1, h: 0.26, fontSize: 11, bold: true, color: C.red, objectName: "b1_label_2008" });
  redParts.forEach((p) => R(s, { x: p.x, y: p.y, w: p.w, h: p.h, fill: { color: C.red, transparency: p.faded ? 62 : 0 },
    line: { color: C.red, width: 1, dashType: p.faded ? "dash" : "solid" }, objectName: p.name }));
  T(s, "Solid = documented\nFaded = reported, dates vary", { x: 0.6, y: 6.28, w: 3.0, h: 0.36, fontSize: 8.5, color: C.mute, objectName: "legend" });
  footer(s, "Sources: flight records and Clinton's office; New York magazine (2002); NBC News (2019, 2026); House Oversight Committee email release (Nov 2025); Harvard Crimson (2025)");
}

// =====================================================================
pres.addSection({ title: SEC[1] });

// ---- Slide 4: three tools ----
{
  const s = slide(4, SEC[1]);
  header(s, 4, 1);
  title(s, "THREE TOOLS");
  const cols = [0.6, 4.735, 8.87], y = 1.72, w = 3.83, h = 3.75;
  const heads = [["dollar", "MONEY"], ["handshake", "FAVOURS"], ["plane", "HOSPITALITY"]];
  cols.forEach((x, i) => {
    img(s, "note_tile", x, y, w, h, `tool_card_${i + 1}`, { rotate: [-1.2, 0.8, -0.6][i] });
    img(s, "ic_" + heads[i][0], x + 0.35, y + 0.38, 0.42, 0.42, `tool_icon_${i + 1}`);
    T(s, heads[i][1], { x: x + 0.95, y: y + 0.44, w: 2.6, h: 0.3, fontSize: 15, bold: true, color: C.red, objectName: `tool_head_${i + 1}` });
  });
  s.addChart(pres.charts.BAR, [{ name: "Federal donations", labels: ["Democrats", "Republicans"], values: [139000, 18000] }], {
    x: cols[0] + 0.2, y: y + 0.95, w: w - 0.45, h: 1.85, barDir: "bar", catAxisOrientation: "maxMin",
    chartColors: [C.ink2], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '$#,##0,"K"',
    dataLabelColor: C.ink, dataLabelFontSize: 13, dataLabelFontFace: TYPE, dataLabelFontBold: true,
    catAxisLabelColor: C.ink, catAxisLabelFontSize: 11, catAxisLabelFontFace: TYPE, catAxisLineShow: false,
    valAxisHidden: true, valAxisMaxVal: 200000, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: false, barGapWidthPct: 55, objectName: "chart_donations",
  });
  T(s, "Federal donations, 1989–2003, including Bill Clinton and Senator Chuck Schumer",
    { x: cols[0] + 0.35, y: y + 2.85, w: w - 0.7, h: 0.6, fontSize: 10.5, color: C.mute, objectName: "money_caption" });
  T(s, "$158M", { x: cols[1] + 0.35, y: y + 0.95, w: w - 0.6, h: 1.05, fontFace: HEAD, fontSize: 62, color: C.red, objectName: "favours_number" });
  T(s, "paid by billionaire Leon Black for tax advice", { x: cols[1] + 0.35, y: y + 2.05, w: w - 0.7, h: 0.6, fontSize: 13, color: C.ink2, objectName: "favours_text" });
  T(s, "A favour creates a debt.", { x: cols[1] + 0.35, y: y + 2.85, w: w - 0.7, h: 0.45, fontSize: 14, bold: true, italic: true, objectName: "favours_quote" });
  [["plane", "Jet"], ["home", "Mansions"], ["island", "Island"]].forEach(([ic, lab], j) => {
    const cx = cols[2] + 0.35 + j * 1.1;
    img(s, "ic_" + ic, cx + 0.16, y + 1.15, 0.65, 0.65, `hosp_icon_${j}`);
    T(s, lab, { x: cx - 0.1, y: y + 1.95, w: 1.15, h: 0.3, fontSize: 12, bold: true, align: "center", objectName: `hosp_label_${j}` });
  });
  T(s, "Where the powerful meet, as guests.", { x: cols[2] + 0.35, y: y + 2.75, w: w - 0.7, h: 0.6, fontSize: 14, bold: true, italic: true, objectName: "hosp_quote" });
  // red string through the three pinned notes
  const pins = cols.map((x) => [x + w / 2, y + 0.12]);
  string(s, 0.25, 2.25, pins[0][0], pins[0][1], "string_0");
  string(s, pins[0][0], pins[0][1], pins[1][0], pins[1][1] + 0.1, "string_1");
  string(s, pins[1][0], pins[1][1] + 0.1, pins[2][0], pins[2][1], "string_2");
  string(s, pins[2][0], pins[2][1], 13.1, 2.05, "string_3");
  pins.forEach(([px, py], i) => pin(s, px, py + (i === 1 ? 0.1 : 0), `pin_${i}`));
  img(s, "note_strip", 0.5, 5.68, 12.3, 0.95, "elite_box");
  stamp(s, "POWER ELITE", 0.85, 5.88, 2.3, 0.5, -3, "elite_label", { fontSize: 16 });
  T(s, "C. Wright Mills, 1956", { x: 3.35, y: 5.98, w: 2.4, h: 0.3, fontSize: 11, color: C.mute, objectName: "elite_cite" });
  T(s, "Reputation laundering: once a few important people let you in, every bouncer waves you through.",
    { x: 5.6, y: 5.8, w: 6.95, h: 0.7, fontSize: 13, bold: true, italic: true, valign: "middle", objectName: "elite_quote" });
  footer(s, "Sources: Center for Responsive Politics (donations 1989–2003); Dechert LLP review for Apollo Global Management (2021)");
}

// ---- Slide 5: access vs influence ----
{
  const s = slide(5, SEC[1]);
  header(s, 5, 1);
  title(s, "ACCESS VS. INFLUENCE");
  img(s, "note_big", 0.5, 1.7, 6.0, 4.8, "national_card", { rotate: -1 });
  T(s, "NATIONALLY", { x: 0.95, y: 2.05, w: 4, h: 0.3, fontSize: 15, bold: true, color: C.mute, objectName: "national_label" });
  T(s, "0", { x: 0.95, y: 2.3, w: 2.5, h: 2.2, fontFace: HEAD, fontSize: 150, color: C.ink, objectName: "national_zero" });
  T(s, "federal policies we could show changed because of Epstein", { x: 0.95, y: 4.65, w: 5.1, h: 1.1, fontSize: 18, bold: true, objectName: "national_text" });
  img(s, "ticket_usvi", 6.8, 1.72, 6.0, 3.35, "local_card", { rotate: 1 });
  img(s, "ic_pin_map", 7.25, 2.12, 0.4, 0.4, "local_icon");
  T(s, "LOCALLY · US VIRGIN ISLANDS", { x: 7.8, y: 2.17, w: 4.7, h: 0.3, fontSize: 14, bold: true, color: C.yellow, objectName: "local_label" });
  T(s, "Epstein employed the governor's wife. Court filings allege she contacted officials about the territory's sex-offender rules.",
    { x: 7.25, y: 2.75, w: 5.2, h: 2.0, fontSize: 17, bold: true, color: C.cream, objectName: "local_text" });
  string(s, 3.5, 1.82, 9.85, 1.82, "string_5");
  pin(s, 3.5, 1.82, "pin_national");
  pin(s, 9.85, 1.82, "pin_local");
  stamp(s, "ALLEGED", 7.1, 5.35, 1.95, 0.6, -6, "alleged_tag", { fontSize: 20 });
  T(s, "From a lawsuit. Not a court finding.", { x: 9.3, y: 5.45, w: 3.5, h: 0.4, fontSize: 13, bold: true, color: C.ink2, objectName: "alleged_note" });
  footer(s, "Source: court filings, Government of the US Virgin Islands v. JPMorgan Chase (2023). Allegations, not court findings.");
}

// ---- Slide 6: the deal ----
{
  const s = slide(6, SEC[1]);
  header(s, 6, 2);
  title(s, "THE DEAL");
  photo(s, "p_acosta", 0.75, 1.85, 2.65, 3.18, "photo_acosta", "pt", -2.5);
  T(s, [{ text: "Alexander Acosta", options: { bold: true, fontSize: 14, breakLine: true } }, { text: "US Attorney, South Florida", options: { fontSize: 11, color: C.mute } }],
    { x: 0.6, y: 5.32, w: 3.2, h: 0.6, objectName: "acosta_caption" });
  string(s, 2.05, 1.85, 4.4, 2.62, "string_acosta");
  string(s, 4.4, 2.62, 12.75, 2.62, "timeline_axis", 2);
  pin(s, 2.05, 1.85, "pin_acosta");
  pin(s, 4.4, 2.62, "b1_dot_2005", 0.4);
  T(s, "2005", { x: 4.1, y: 1.72, w: 2.5, h: 0.65, fontFace: HEAD, fontSize: 36, color: C.ink, objectName: "b1_year_2005" });
  T(s, "Palm Beach police: a 14-year-old girl, then many more", { x: 4.1, y: 3.0, w: 3.9, h: 0.9, fontSize: 15, bold: true, objectName: "b1_text_2005" });
  T(s, "Defence team includes Ken Starr, who investigated President Clinton", { x: 4.1, y: 4.0, w: 3.9, h: 0.9, fontSize: 12, color: C.ink2, objectName: "b1_starr" });
  pin(s, 8.75, 2.62, "b2_dot_2008", 0.4);
  T(s, "2008", { x: 8.45, y: 1.72, w: 2.5, h: 0.65, fontFace: HEAD, fontSize: 36, color: C.red, objectName: "b2_year_2008" });
  img(s, "note_deal", 8.4, 3.0, 4.35, 2.55, "b2_deal_box", { rotate: 1.2 });
  T(s, "NON-PROSECUTION AGREEMENT", { x: 8.75, y: 3.22, w: 3.8, h: 0.28, fontSize: 11, bold: true, underline: { style: "sng" }, objectName: "b2_deal_head" });
  T(s, [
    { text: "Secret deal", options: { bullet: true, breakLine: true } },
    { text: "No federal charges", options: { bullet: true, breakLine: true } },
    { text: "13 months, with work release", options: { bullet: true, breakLine: true } },
    { text: "“Potential co-conspirators” protected", options: { bullet: true } },
  ], { x: 8.75, y: 3.6, w: 3.85, h: 1.75, fontSize: 13, bold: true, paraSpaceAfter: 4, objectName: "b2_deal_terms" });
  stamp(s, "CONFIDENTIAL", 10.65, 2.85, 2.1, 0.45, 8, "b2_confidential", { fontSize: 13 });
  T(s, "VOTE  ·  thumbs up = fair  ·  down = unequal justice  ·  sideways = not sure",
    { x: 4.1, y: 5.85, w: 8.6, h: 0.35, fontSize: 12, bold: true, color: C.red, objectName: "b2_vote_hint" });
  footer(s, "Sources: Miami Herald, “Perversion of Justice” (2018); DOJ Office of Professional Responsibility (2020)");
}

// ---- Slide 7: three facts ----
{
  const s = slide(7, SEC[1]);
  header(s, 7, 2);
  title(s, "WAS IT UNEQUAL JUSTICE?");
  const F = [
    ["Victims weren't told", "Federal judge, 2019: prosecutors broke the Crime Victims' Rights Act"],
    ["Hidden for 10 years", "until Miami Herald reporter Julie K. Brown found the survivors (2018)"],
    ["“Poor judgment”", "the Justice Department's own review (2020), but not misconduct"],
  ];
  F.forEach(([h, d], i) => {
    const y = 1.75 + i * 1.14;
    img(s, `marker_${i + 1}`, 0.6, y, 0.85, 0.94, `fact_num_${i + 1}`);
    T(s, h, { x: 1.75, y: y + 0.05, w: 7.0, h: 0.4, fontSize: 19, bold: true, objectName: `fact_head_${i + 1}` });
    T(s, d, { x: 1.75, y: y + 0.48, w: 7.3, h: 0.5, fontSize: 13, color: C.ink2, objectName: `fact_detail_${i + 1}` });
  });
  img(s, "redacted", 9.75, 1.65, 2.75, 3.44, "redacted_document", { rotate: 4 });
  tape(s, 10.55, 1.5, 1.2, -6, "doc_tape");
  img(s, "ticket_wide", 0.55, 5.25, 12.2, 1.2, "rule_box");
  T(s, [{ text: "RULE OF LAW: THE SAME RULES FOR EVERYONE.  ", options: { color: C.cream } }, { text: "HERE, IT BENT.", options: { color: C.yellow } }],
    { x: 0.95, y: 5.33, w: 11.5, h: 1.0, fontFace: HEAD, fontSize: 30, valign: "middle", objectName: "rule_text" });
  footer(s, "Sources: Doe v. United States (S.D. Fla., 2019); Miami Herald (2018); DOJ Office of Professional Responsibility (2020)");
}

// =====================================================================
pres.addSection({ title: SEC[2] });

// ---- Slide 8: the pause ----
{
  const s = slide(8, SEC[2]);
  T(s, "WHO PAID FOR THE GAP?", { x: 0, y: 2.75, w: W, h: 1.3, fontFace: HEAD, fontSize: 68, color: C.red, align: "center", valign: "middle", objectName: "survivors_line" });
  grain(s, 2.6, 2.8, 8.1, 1.2, "survivors_grain");
  T(s, "In memory of Virginia Giuffre (1983–2025), who spent years pushing for accountability.",
    { x: 0, y: 4.3, w: W, h: 0.4, fontSize: 13, italic: true, color: C.mute, align: "center", objectName: "giuffre_line" });
}

// ---- Slide 9: scorecard ----
{
  const s = slide(9, SEC[2]);
  header(s, 9, 3);
  title(s, "WHO HELD POWER TO ACCOUNT?");
  T(s, "INSIDE CHECKS AND OUTSIDE CHECKS  ·  GUILLERMO O'DONNELL", { x: 0.6, y: 1.55, w: 12, h: 0.28, fontSize: 11, bold: true, color: C.mute, objectName: "scorecard_sub" });
  const rows = [
    ["OUTSIDE", "Journalists", "Miami Herald reopened the case (2018)", "ok"],
    ["INSIDE", "Prosecutors", "New York arrest, July 2019, after the press", "ok"],
    ["INSIDE", "The government", "Labor Secretary Acosta resigned", "ok"],
    ["INSIDE", "Prisons", "Died in federal custody; Inspector General found staff failures", "fail"],
    ["INSIDE", "Courts", "Ghislaine Maxwell convicted, 20 years", "ok"],
    ["INSIDE", "Governments & regulators", "USVI v. JPMorgan: $75M  ·  Deutsche Bank fined $150M", "ok"],
    ["INSIDE", "Congress", "The most political chapter", "warn"],
  ];
  rows.forEach(([tag, who, what, sc], i) => {
    const y = 1.95 + i * 0.66, k = i + 1;
    R(s, { x: 0.6, y, w: 12.1, h: 0.58, fill: { color: C.cream, transparency: 15 }, line: { color: "CFC2AA", width: 0.75 }, objectName: `b${k}_row_${i}` });
    const tc = tag === "OUTSIDE" ? C.red : C.ink2;
    T(s, tag, { x: 0.78, y: y + 0.15, w: 1.0, h: 0.28, fontSize: 9.5, bold: true, color: tc, align: "center", valign: "middle", line: { color: tc, width: 1 }, objectName: `b${k}_tag_${i}` });
    T(s, who, { x: 2.0, y: y + 0.14, w: 3.2, h: 0.32, fontSize: 14, bold: true, objectName: `b${k}_who_${i}` });
    T(s, what, { x: 5.2, y: y + 0.16, w: 6.5, h: 0.3, fontSize: 12, color: C.ink2, objectName: `b${k}_what_${i}` });
    const fill = sc === "ok" ? C.green : sc === "fail" ? C.red : C.mustard;
    R(s, { oval: true, x: 11.98, y: y + 0.07, w: 0.44, h: 0.44, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: `b${k}_score_${i}` });
    img(s, sc === "ok" ? "ic_check" : sc === "fail" ? "ic_times" : "ic_excl", 12.08, y + 0.17, 0.24, 0.24, `b${k}_icon_${i}`);
  });
  footer(s, "Sources: Miami Herald (2018); DOJ Inspector General (2023); US v. Maxwell (2021–22); USVI v. JPMorgan (2023); NY Dept. of Financial Services (2020)");
}

// ---- Slide 10: 427 to 1 ----
{
  const s = slide(10, SEC[2]);
  header(s, 10, 3);
  title(s, "427 TO 1");
  string(s, 0.3, 2.05, 13.05, 2.05, "tl_axis");
  [[0.8, "JUL 2025", "DOJ and FBI: no “client list”"], [5.0, "NOV 2025", "Transparency Act becomes law"], [9.2, "NOV 2026", "Second act: 218 signatures"]]
    .forEach(([x, d, t], i) => {
      pin(s, x, 2.05, `tl_dot_${i}`, 0.36);
      T(s, d, { x: x + 0.3, y: 1.62, w: 2.5, h: 0.28, fontSize: 12, bold: true, color: C.red, objectName: `tl_date_${i}` });
      T(s, t, { x: x + 0.3, y: 2.2, w: 3.7, h: 0.3, fontSize: 12, bold: true, objectName: `tl_text_${i}` });
    });
  photo(s, "p_massie", 0.75, 2.95, 1.75, 2.1, "photo_massie", "pt", -3);
  photo(s, "p_khanna", 2.85, 2.95, 1.75, 2.1, "photo_khanna", "pt", 2.5);
  string(s, 1.62, 2.95, 3.72, 2.95, "string_bipartisan");
  pin(s, 1.62, 2.95, "pin_massie", 0.38);
  pin(s, 3.72, 2.95, "pin_khanna", 0.38);
  T(s, "A Republican and a Democrat forced a vote their party leaders didn't want", { x: 0.6, y: 5.3, w: 4.2, h: 0.6, fontSize: 11.5, bold: true, color: C.ink2, objectName: "forced_caption" });
  img(s, "redacted", 10.0, 2.85, 2.6, 3.25, "redacted_document", { rotate: 5 });
  img(s, "caution", 8.9, 4.55, 4.9, 0.24, "caution_tape", { rotate: -16 });
  T(s, "427–1", { x: 4.75, y: 2.85, w: 5.1, h: 1.9, fontFace: HEAD, fontSize: 130, color: C.red, align: "center", valign: "middle", objectName: "b1_vote" });
  grain(s, 5.0, 2.95, 4.6, 1.75, "b1_vote_grain");
  T(s, "HOUSE VOTE  ·  NOVEMBER 2025", { x: 4.75, y: 4.8, w: 5.1, h: 0.35, fontSize: 13, bold: true, color: C.ink2, align: "center", objectName: "b1_vote_sub" });
  footer(s, "Sources: US House roll call (Nov 2025); Epstein Files Transparency Act (2025); discharge petition reporting (Nov 2026)");
}

// =====================================================================
pres.addSection({ title: SEC[3] });

// ---- Slide 11: trust chart ----
{
  const s = slide(11, SEC[3]);
  header(s, 11, 3);
  title(s, "DID TRUST GO UP?");
  T(s, "Americans who think the government is hiding information about Epstein's clients", { x: 0.6, y: 1.62, w: 6.9, h: 0.5, fontSize: 12, bold: true, color: C.ink2, objectName: "chart_title" });
  const x0 = 1.35, x1 = 7.2, yTop = 2.4, yBot = 6.1, H = yBot - yTop;
  [0, 25, 50, 75, 100].forEach((v) => {
    const y = yBot - (v / 100) * H;
    s.addShape(pres.shapes.LINE, { x: x0, y, w: x1 - x0, h: 0, line: { color: v === 0 ? C.ink2 : C.grid, width: v === 0 ? 1.25 : 1, dashType: v === 0 ? "solid" : "dash" }, objectName: `grid_${v}` });
    T(s, `${v}%`, { x: 0.6, y: y - 0.12, w: 0.65, h: 0.25, fontSize: 10, color: C.mute, align: "right", objectName: `axis_${v}` });
  });
  s.addShape(pres.shapes.LINE, { x: 4.27, y: yTop + 0.55, w: 0, h: H - 0.55, line: { color: C.mustard, width: 1.5, dashType: "dash" }, objectName: "law_marker" });
  T(s, "LAW PASSED\nNOV 2025", { x: 3.55, y: yTop + 0.03, w: 1.45, h: 0.45, fontSize: 10, bold: true, color: C.mustard, align: "center", objectName: "law_label" });
  [[2.05, 69, C.bar, "JUL 2025", 1], [4.95, 75, C.red, "FEB 2026", 2]].forEach(([x, v, c, lab, k]) => {
    const h = (v / 100) * H;
    R(s, { x, y: yBot - h, w: 1.55, h, fill: { color: c }, line: { color: c, width: 0 }, objectName: `b${k}_bar_${lab.replace(" ", "")}` });
    T(s, `${v}%`, { x: x - 0.2, y: yBot - h - 0.66, w: 1.95, h: 0.6, fontFace: HEAD, fontSize: 34, align: "center", color: k === 2 ? C.red : C.ink, objectName: `b${k}_value_${lab.replace(" ", "")}` });
    T(s, lab, { x: x - 0.2, y: yBot + 0.08, w: 1.95, h: 0.28, fontSize: 12, bold: true, align: "center", objectName: `cat_${k}` });
  });
  img(s, "index_puzzle", 7.85, 1.6, 4.95, 2.1, "puzzle_card", { rotate: 1.5 });
  tape(s, 9.75, 1.45, 1.1, 4, "puzzle_tape");
  T(s, [{ text: "THE PUZZLE", options: { bold: true, color: C.red, fontSize: 12, breakLine: true } },
    { text: "Congress passed a law almost unanimously. Trust should have gone up.", options: { bold: true, fontSize: 14 } }],
    { x: 8.2, y: 1.88, w: 4.3, h: 1.6, rotate: 1.5, objectName: "puzzle" });
  T(s, "IT WENT UP.", { x: 7.95, y: 3.95, w: 4.8, h: 0.95, fontFace: HEAD, fontSize: 54, color: C.red, objectName: "b2_went_up" });
  T(s, "Epstein borrowed legitimacy from powerful friends. Now the system itself is losing it.",
    { x: 7.95, y: 4.95, w: 4.8, h: 1.3, fontSize: 15, bold: true, objectName: "b2_legitimacy" });
  footer(s, "Source: Reuters/Ipsos national polls, July 2025 (n=1,027) and February 2026 (n=1,117)");
}

// ---- Slide 12: same files, opposite stories ----
{
  const s = slide(12, SEC[3]);
  header(s, 12, 3);
  title(s, "SAME FILES. OPPOSITE STORIES.");
  const P = [
    [0.6, "DEMOCRATS", "tv", "160+", "Epstein-themed ads in the 2026 campaign, most of them Democratic"],
    [6.8, "REPUBLICANS", "file", "NO EVIDENCE", "implicating Trump, said the Republican-led Oversight Committee report (Nov 2026)"],
  ];
  P.forEach(([x, lab, ic, big, txt], i) => {
    img(s, "folder_b", x, 1.65, 5.9, 3.1, `party_card_${i}`);
    T(s, lab, { x: x + 0.3, y: 1.8, w: 2.4, h: 0.3, fontSize: 13, bold: true, color: "5A4524", objectName: `party_label_${i}` });
    img(s, "ic_" + ic, x + 4.95, 2.25, 0.5, 0.5, `party_icon_${i}`);
    T(s, big, { x: x + 0.35, y: 2.25, w: 4.6, h: 1.1, fontFace: HEAD, fontSize: i ? 50 : 66, color: C.ink, valign: "middle", objectName: `party_big_${i}` });
    T(s, txt, { x: x + 0.35, y: 3.45, w: 5.1, h: 0.9, fontSize: 14, bold: true, color: C.ink2, objectName: `party_text_${i}` });
  });
  // both agree (click 1): strings from each folder to the shared finding
  string(s, 3.55, 4.55, 6.67, 5.12, "b1_string_d");
  string(s, 9.75, 4.55, 6.67, 5.12, "b1_string_r");
  img(s, "ticket_wide", 0.55, 5.05, 12.2, 1.2, "b1_agree_box");
  img(s, "redacted", 0.95, 5.15, 0.8, 1.0, "b1_agree_doc", { rotate: -4 });
  T(s, "BOTH AGREE", { x: 2.05, y: 5.22, w: 4, h: 0.3, fontSize: 13, bold: true, color: C.yellow, objectName: "b1_agree_label" });
  T(s, "THE JUSTICE DEPARTMENT MISHANDLED THE FILES.", { x: 2.05, y: 5.5, w: 10.4, h: 0.6, fontFace: HEAD, fontSize: 28, color: C.cream, objectName: "b1_agree_text" });
  pin(s, 3.55, 4.55, "b1_pin_d", 0.38);
  pin(s, 9.75, 4.55, "b1_pin_r", 0.38);
  pin(s, 6.67, 5.12, "b1_pin_agree", 0.42);
  footer(s, "Sources: CNN analysis of campaign ads (Oct 2026); House Oversight Committee majority report (Nov 2026)");
}

// ---- Slide 13: countries ----
{
  const s = slide(13, SEC[3]);
  header(s, 13, 3);
  title(s, "SAME FILES, DIFFERENT COUNTRIES");
  const C3 = [[0.75, "flag_uk", "UNITED KINGDOM", -2], [4.885, "flag_no", "NORWAY", 1.5], [9.02, "flag_us", "UNITED STATES", -1]];
  string(s, 0.3, 1.8, 13.05, 1.8, "string_countries");
  C3.forEach(([x, f, nm, rot], i) => {
    photo(s, f, x, 1.95, 1.35, 0.9, `flag_${i}`, "flag", rot);
    pin(s, x + 0.67, 1.8, `pin_flag_${i}`, 0.36);
    T(s, nm, { x: x + 1.6, y: 2.25, w: 2.3, h: 0.32, fontSize: 14, bold: true, objectName: `country_${i}` });
  });
  photo(s, "p_mandelson", 0.75, 3.3, 1.05, 1.05, "b1_photo_mandelson", "sq", -2);
  photo(s, "p_andrew", 2.05, 3.3, 1.05, 1.05, "b1_photo_andrew", "sq", 2);
  T(s, "Mandelson and Andrew arrested. Neither charged; both deny wrongdoing.", { x: 0.6, y: 4.6, w: 3.9, h: 1.0, fontSize: 14, bold: true, objectName: "b1_uk_text" });
  photo(s, "p_jagland", 4.885, 3.3, 1.05, 1.05, "b1_photo_jagland", "sq", 1.5);
  T(s, "Former PM Jagland charged with corruption. He denies it.", { x: 4.735, y: 4.6, w: 3.9, h: 1.0, fontSize: 14, bold: true, objectName: "b1_no_text" });
  img(s, "ic_landmark", 9.1, 3.4, 0.9, 0.9, "b1_us_icon");
  T(s, "Resignations. No new criminal charges.", { x: 8.87, y: 4.6, w: 3.9, h: 1.0, fontSize: 14, bold: true, objectName: "b1_us_text" });
  img(s, "ticket_banner", 0.55, 5.62, 12.2, 0.9, "b2_banner");
  T(s, "CONVICTED: 2   ·   EPSTEIN AND MAXWELL", { x: 0.55, y: 5.66, w: 12.2, h: 0.82, fontFace: HEAD, fontSize: 32, color: C.cream, align: "center", valign: "middle", objectName: "b2_banner_text" });
  footer(s, "Sources: NPR, PBS and AP on the UK arrests (Feb 2026); RNZ and Al Jazeera on Norway (Feb 2026)");
}

// ---- Slide 14: what we found ----
{
  const s = slide(14, SEC[3]);
  header(s, 14, 4);
  title(s, "WHAT WE FOUND");
  const F = [
    ["landmark", "Officials are not for sale", "ACCESS", "Bought his way into the power elite; doors stayed open after his conviction", "POWER ELITE"],
    ["scale", "Equal before the law", "PROTECTION", "Wealth bought a different kind of justice, no bribe required", "RULE OF LAW"],
    ["gavel", "The powerful must answer", "RECKONING", "Came late, from outside, then became a partisan weapon", "ACCOUNTABILITY"],
  ];
  F.forEach(([ic, promise, head, txt, tag], i) => {
    const y = 1.7 + i * 1.3, k = i + 1;
    img(s, "folder_c", 0.6, y, 4.3, 1.15, `promise_card_${k}`);
    T(s, `PROMISE 0${k}`, { x: 0.85, y: y + 0.07, w: 1.6, h: 0.2, fontSize: 9.5, bold: true, color: "5A4524", objectName: `promise_num_${k}` });
    img(s, "ic_" + ic, 0.9, y + 0.47, 0.42, 0.42, `promise_icon_${k}`);
    T(s, promise, { x: 1.5, y: y + 0.42, w: 3.3, h: 0.5, fontFace: HEAD, fontSize: 19, valign: "middle", objectName: `promise_text_${k}` });
    string(s, 4.95, y + 0.68, 5.75, y + 0.68, `b${k}_arrow`, 2);
    pin(s, 5.75, y + 0.68, `b${k}_pin`, 0.36);
    R(s, { oval: true, x: 4.7, y: y + 0.47, w: 0.42, h: 0.42, fill: { color: C.red }, line: { color: C.cream, width: 1.5 }, objectName: `b${k}_num` });
    T(s, String(k), { x: 4.7, y: y + 0.47, w: 0.42, h: 0.42, fontSize: 14, bold: true, color: C.cream, align: "center", valign: "middle", objectName: `b${k}_numtxt` });
    T(s, head, { x: 6.1, y: y + 0.1, w: 3, h: 0.4, fontFace: HEAD, fontSize: 22, color: C.red, objectName: `b${k}_head` });
    T(s, txt, { x: 6.1, y: y + 0.52, w: 4.7, h: 0.62, fontSize: 13, bold: true, objectName: `b${k}_text` });
    stamp(s, tag, 10.95, y + 0.36, 1.75, 0.46, -4, `b${k}_tag`, { fontSize: 10, color: C.ink2, line: { color: C.ink2, width: 1.5 } });
  });
  img(s, "note_strip", 0.5, 5.65, 12.3, 0.95, "b4_limits_box");
  stamp(s, "LIMITS", 0.85, 5.88, 1.3, 0.48, -4, "b4_limits_label", { fontSize: 15, color: C.mustard, line: { color: C.mustard, width: 2 } });
  T(s, "We show access, not changed policy  ·  many claims are allegations  ·  files are still being released",
    { x: 2.45, y: 5.75, w: 10.1, h: 0.75, fontSize: 12.5, bold: true, valign: "middle", objectName: "b4_limits_text" });
}

// ---- Slide 15: what should change ----
{
  const s = slide(15, SEC[3]);
  header(s, 15, 4);
  title(s, "WHAT SHOULD CHANGE");
  ["Consult victims before any plea deal", "Officials disclose gifts and travel", "Make the law enforceable"].forEach((t, i) => {
    const y = 1.95 + i * 0.95;
    img(s, "ic_box", 0.65, y + 0.06, 0.42, 0.42, `fix_box_${i}`);
    T(s, t, { x: 1.3, y, w: 6.5, h: 0.55, fontSize: 19, bold: true, valign: "middle", objectName: `fix_text_${i}` });
  });
  img(s, "ticket_act2", 8.0, 1.75, 4.75, 2.85, "act2_card", { rotate: 1.5 });
  T(s, "SECOND TRANSPARENCY ACT · DEC 2026", { x: 8.35, y: 2.05, w: 4.2, h: 0.3, fontSize: 11, bold: true, color: C.yellow, rotate: 1.5, objectName: "act2_label" });
  T(s, "419–4", { x: 8.35, y: 2.4, w: 4.2, h: 1.0, fontFace: HEAD, fontSize: 64, color: C.cream, rotate: 1.5, objectName: "act2_vote" });
  T(s, "House vote. Senate: unanimous. Lets survivors sue if files stay hidden.", { x: 8.35, y: 3.5, w: 4.1, h: 0.85, fontSize: 12.5, bold: true, color: C.cream, rotate: 1.5, objectName: "act2_text" });
  pin(s, 10.4, 1.85, "pin_act2");
  img(s, "note_wide", 0.5, 5.0, 12.3, 1.15, "quote_strip");
  T(s, "“A law that can't be enforced against the powerful is only a promise.”",
    { x: 0.9, y: 5.08, w: 11.5, h: 1.0, fontSize: 21, bold: true, italic: true, valign: "middle", objectName: "promise_quote" });
  footer(s, "Source: Epstein Files Transparency Act II (House vote Dec 1, Senate Dec 2, 2026)");
  if (!process.env.QA) R(s, { x: 0, y: 0, w: W, h: 7.5, fill: { color: "000000" }, line: { color: "000000", width: 0 }, objectName: "b1_fade_to_black" });
}

// ---- Slide 16: sources ----
{
  const s = slide(16, SEC[3]);
  header(s, 16, 4);
  title(s, "SOURCES");
  T(s, "THANK YOU  ·  QUESTIONS?", { x: 7.0, y: 0.78, w: 5.73, h: 0.7, fontFace: HEAD, fontSize: 30, color: C.red, align: "right", valign: "middle", objectName: "thanks" });
  img(s, "note_sources", 0.5, 1.62, 12.3, 5.0, "sources_sheet");
  const L = [
    ["OFFICIAL RECORDS", [
      "DOJ Office of Professional Responsibility, report on the 2008 agreement (2020)",
      "DOJ Office of the Inspector General, report on Epstein's custody (2023)",
      "Doe v. United States (S.D. Fla., 2019); United States v. Maxwell (S.D.N.Y., 2021–22)",
      "Government of the US Virgin Islands v. JPMorgan Chase, court filings (2023)",
      "Epstein Files Transparency Act (2025) and Transparency Act II (2026)",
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
      "NPR, PBS, AP on the UK arrests; RNZ, Al Jazeera on Norway (2026)",
      "NBC News and Harvard Crimson on the Barak and Summers correspondence",
      "New York magazine (2002); flight records"]],
    ["PHOTOS", ["[Add a credit for each portrait you insert]"]],
  ];
  const col = (groups, x, name) => {
    const runs = [];
    groups.forEach(([h, items], gi) => {
      runs.push({ text: h, options: { bold: true, color: C.red, fontSize: 12.5, breakLine: true, paraSpaceBefore: gi ? 12 : 0 } });
      items.forEach((it) => runs.push({ text: it, options: { fontSize: 10.5, color: C.ink, breakLine: true, paraSpaceAfter: 4 } }));
    });
    runs[runs.length - 1].options.breakLine = false;
    T(s, runs, { x, y: 1.9, w: 5.75, h: 4.5, objectName: name });
  };
  col(L, 0.85, "sources_left");
  col(Rt, 6.85, "sources_right");
  stamp(s, "CASE STILL OPEN", 9.6, 5.75, 2.9, 0.6, -7, "case_open", { fontSize: 18 });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
