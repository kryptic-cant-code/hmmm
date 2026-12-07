// Builds POL101_Group4_Presentation.pptx (16 slides). Click builds are added afterwards by anim.py:
// any object whose name starts with "b<k>_" appears on click k of its slide.
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/b04d7934-3238-44d7-b62b-083d7dcb61e7_9c516fd4-d768-4238-98d0-9772e4cf70fa/pptx/scripts/apply_theme.js");

const NOTES = JSON.parse(fs.readFileSync("notes.json", "utf8"));
const OUT = process.argv[2] || "deck.pptx";

const COL = {
  bg: "0E1013", panel: "181B20", edge: "2A2E35", off: "F2EFE8", soft: "C9CED8",
  mute: "8A919C", dim: "6B7280", faint: "262A31", red: "D23A2E", redDark: "2A1414",
  amber: "D99A1E", green: "2E9C83", bar: "8A919C",
};
const THEME = {
  name: "Case File",
  headFontFace: "Cambria",
  bodyFontFace: "Arial",
  colors: {
    dk1: "0E1013", lt1: "F2EFE8", dk2: "181B20", lt2: "C9CED8",
    accent1: "D23A2E", accent2: "D99A1E", accent3: "2E9C83", accent4: "8A919C",
    accent5: "6B7280", accent6: "E7E0CF", hlink: "D99A1E", folHlink: "C9CED8",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.title = "Access, Protection, Reckoning";
pres.subject = "POL 101 Group 4: Jeffrey Epstein and the Limits of Democratic Accountability";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

pres.defineSlideMaster({
  title: "DARK",
  background: { path: "img/bg.png" },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.75, w: 12.1, h: 0.8,
      fontFace: "Cambria", fontSize: 34, bold: true, color: COL.off, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 12.23, y: 6.98, w: 0.5, h: 0.3, fontFace: "Courier New", fontSize: 10, color: COL.dim, align: "right" },
});
pres.defineSlideMaster({ title: "BLACK", background: { path: "img/bg_black.png" }, objects: [] });

const W = 13.333;
const IMG = (n) => `img/${n}.png`;

// ---------- helpers ----------
function T(s, text, o) {
  s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: "Arial", fontSize: 16, color: COL.off, valign: "top" }, o));
}
function R(s, o) {
  const opts = Object.assign({}, o);
  s.addShape(o.round ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.RECTANGLE, opts);
}
function card(s, x, y, w, h, name, extra) {
  R(s, Object.assign({ x, y, w, h, fill: { color: COL.panel }, line: { color: COL.edge, width: 0.75 }, objectName: name }, extra || {}));
}
const ACTS = ["Introduction", "Act 1 · Access", "Act 2 · Protection", "Act 3 · Reckoning", "Conclusion"];
function header(s, n, act) {
  T(s, `EXHIBIT ${String(n).padStart(2, "0")}   ·   ${ACTS[act].toUpperCase()}`,
    { x: 0.6, y: 0.32, w: 6.5, h: 0.3, fontFace: "Courier New", fontSize: 11, color: COL.mute, objectName: "hdr_label" });
  const names = ["ACCESS", "PROTECTION", "RECKONING"];
  const runs = [];
  names.forEach((nm, i) => {
    const on = act === i + 1, done = act === 4;
    runs.push({ text: nm, options: { color: on ? COL.red : done ? COL.soft : "4A505A", bold: on } });
    if (i < 2) runs.push({ text: "   ·   ", options: { color: "4A505A" } });
  });
  T(s, runs, { x: 7.2, y: 0.32, w: 5.53, h: 0.3, fontFace: "Courier New", fontSize: 11, align: "right", objectName: "hdr_tracker" });
}
function footer(s, text) {
  T(s, text, { x: 0.6, y: 6.98, w: 11.3, h: 0.3, fontFace: "Courier New", fontSize: 9, color: COL.dim, objectName: "source_footer" });
}
function img(s, name, x, y, w, h, objectName, extra) {
  s.addImage(Object.assign({ path: IMG(name), x, y, w, h, objectName, altText: objectName }, extra || {}));
}
function slide(layout, n, section) {
  const s = pres.addSlide({ masterName: layout, sectionTitle: section });
  s.addNotes(NOTES[String(n)] || "");
  return s;
}
const SEC = ["S1 · The question, and who he knew", "S2 · From access to protection",
  "S3 · Who paid, and who answered", "S4 · Trust, comparison, conclusion"];

// =====================================================================
// S1
// =====================================================================
pres.addSection({ title: SEC[0] });

// ---- Slide 1: the hook ----
{
  const s = slide("BLACK", 1, SEC[0]);
  T(s, "13 months", { x: 0, y: 2.15, w: W, h: 1.7, fontFace: "Cambria", fontSize: 110, bold: true, align: "center", objectName: "b1_13months" });
  T(s, "12 hours a day   ·   6 days a week", { x: 0, y: 3.9, w: W, h: 0.6, fontSize: 30, color: COL.soft, align: "center", objectName: "b2_workrelease" });
  T(s, "WORK RELEASE", { x: 0, y: 4.6, w: W, h: 0.35, fontFace: "Courier New", fontSize: 14, color: COL.red, bold: true, align: "center", objectName: "b2_tag" });
  R(s, { x: 0, y: 0, w: W, h: 7.5, fill: { color: "030304" }, line: { color: "030304", width: 0 }, objectName: "b3_cover" });
  img(s, "p_epstein", 7.55, 0.75, 5.0, 6.0, "b3_photo_epstein");
  T(s, "SUBJECT", { x: 0.9, y: 2.55, w: 6.0, h: 0.3, fontFace: "Courier New", fontSize: 13, color: COL.red, bold: true, objectName: "b3_subject" });
  T(s, "Jeffrey Epstein", { x: 0.9, y: 2.9, w: 6.5, h: 1.0, fontFace: "Cambria", fontSize: 56, bold: true, objectName: "b3_name" });
  T(s, "FINANCIER   ·   1953–2019", { x: 0.9, y: 4.0, w: 6.5, h: 0.4, fontFace: "Courier New", fontSize: 15, color: COL.mute, objectName: "b3_meta" });
}

// ---- Slide 2: the question ----
{
  const s = slide("DARK", 2, SEC[0]);
  header(s, 2, 0);
  s.addText("The question", { placeholder: "title" });
  T(s, "How did one rich man turn his money into political access, and how well did democratic institutions hold him, and the system around him, accountable?",
    { x: 0.6, y: 1.65, w: 12.1, h: 1.0, fontFace: "Cambria", fontSize: 22, italic: true, color: COL.off, objectName: "research_question" });
  const P = [["landmark", "Officials are not for sale"], ["scale", "Equal before the law"], ["gavel", "The powerful must answer"]];
  P.forEach(([ic, txt], i) => {
    const x = 0.6 + i * 4.135, y = 2.9, w = 3.83, h = 1.75;
    card(s, x, y, w, h, `promise_card_${i + 1}`);
    img(s, "ic_" + ic, x + 0.3, y + 0.3, 0.5, 0.5, `promise_icon_${i + 1}`);
    T(s, `PROMISE 0${i + 1}`, { x: x + 1.0, y: y + 0.4, w: 2.5, h: 0.3, fontFace: "Courier New", fontSize: 12, color: COL.red, bold: true, objectName: `promise_num_${i + 1}` });
    T(s, txt, { x: x + 0.3, y: y + 0.98, w: w - 0.6, h: 0.6, fontFace: "Cambria", fontSize: 21, bold: true, objectName: `promise_text_${i + 1}` });
  });
  const RM = [["[S1]", "Who he knew"], ["[S2]", "Access to protection"], ["[S3]", "Who paid, who answered"], ["[S4]", "Trust and conclusion"]];
  RM.forEach(([sp, t], i) => {
    const x = 0.6 + i * 3.08, y = 4.95, w = 2.85, h = 0.85;
    R(s, { x, y, w, h, fill: { color: "101215" }, line: { color: "3A3F48", width: 0.75 }, objectName: `b1_road_box_${i + 1}` });
    T(s, [{ text: `0${i + 1}  ${sp}`, options: { fontFace: "Courier New", fontSize: 11, color: COL.mute, breakLine: true } },
      { text: t, options: { fontSize: 15, bold: true, color: COL.off } }],
      { x: x + 0.2, y: y + 0.13, w: w - 0.4, h: h - 0.2, objectName: `b1_road_text_${i + 1}` });
  });
  T(s, "Ground rule: appearing in Epstein's records is not proof of a crime.",
    { x: 0.6, y: 6.05, w: 12.1, h: 0.4, fontSize: 15, italic: true, color: COL.amber, objectName: "b1_ground_rule" });
}

// ---- Slide 3: contact timeline ----
{
  const s = slide("DARK", 3, SEC[0]);
  header(s, 3, 1);
  s.addText("Who he knew", { placeholder: "title" });
  const X = (yr) => 4.0 + ((yr - 1990) / 30) * 8.7;
  const top = 1.62, bottom = 6.35;
  for (let yr = 1990; yr <= 2020; yr += 5) {
    s.addShape(pres.shapes.LINE, { x: X(yr), y: top, w: 0, h: bottom - top, line: { color: COL.faint, width: 1 }, objectName: `grid_${yr}` });
    T(s, String(yr), { x: X(yr) - 0.4, y: bottom + 0.06, w: 0.8, h: 0.25, fontFace: "Courier New", fontSize: 10, color: COL.dim, align: "center", objectName: `year_${yr}` });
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
    const y = 1.7 + i * 0.92;
    img(s, ph, 0.6, y + 0.04, 0.78, 0.78, `photo_${nm.split(" ")[1].toLowerCase()}`);
    T(s, nm, { x: 1.55, y: y + 0.12, w: 2.35, h: 0.3, fontSize: 15, bold: true, objectName: `name_${i}` });
    T(s, role, { x: 1.55, y: y + 0.44, w: 2.35, h: 0.3, fontSize: 11, color: COL.mute, objectName: `role_${i}` });
    T(s, lab, { x: 4.0, y: y + 0.1, w: 5.0, h: 0.26, fontSize: 11, color: COL.soft, objectName: `bar_label_${i}` });
    bars.forEach(([a, b, faded], j) => R(s, { x: X(a), y: y + 0.44, w: X(b) - X(a), h: 0.26,
      fill: { color: COL.bar, transparency: faded ? 70 : 0 }, line: { color: COL.bar, width: 0.75, transparency: faded ? 40 : 0, dashType: faded ? "dash" : "solid" }, objectName: `bar_${i}_${j}` }));
    reds.forEach(([a, b, faded], j) => redParts.push({ x: X(a), y: y + 0.44, w: X(b) - X(a), h: 0.26, faded, name: `b1_red_${i}_${j}` }));
  });
  s.addShape(pres.shapes.LINE, { x: X(2008), y: top - 0.05, w: 0, h: bottom - top + 0.05, line: { color: COL.red, width: 2.5 }, objectName: "b1_line_2008" });
  T(s, "2008 · CONVICTED", { x: X(2008) + 0.1, y: top - 0.08, w: 2.2, h: 0.25, fontFace: "Courier New", fontSize: 11, bold: true, color: COL.red, objectName: "b1_label_2008" });
  redParts.forEach((p) => R(s, { x: p.x, y: p.y, w: p.w, h: p.h, fill: { color: COL.red, transparency: p.faded ? 60 : 0 },
    line: { color: COL.red, width: 0.75, dashType: p.faded ? "dash" : "solid" }, objectName: p.name }));
  T(s, "Solid = documented\nFaded = reported, dates vary", { x: 0.6, y: 6.3, w: 2.9, h: 0.38, fontSize: 9, color: COL.mute, objectName: "legend" });
  footer(s, "Sources: flight records and Clinton's office; New York magazine (2002); NBC News (2019, 2026); House Oversight Committee email release (Nov 2025); Harvard Crimson (2025)");
}

// =====================================================================
// S2
// =====================================================================
pres.addSection({ title: SEC[1] });

// ---- Slide 4: three tools ----
{
  const s = slide("DARK", 4, SEC[1]);
  header(s, 4, 1);
  s.addText("Three tools", { placeholder: "title" });
  const cols = [0.6, 4.735, 8.87], y = 1.7, w = 3.83, h = 3.75;
  const heads = [["dollar", "MONEY"], ["handshake", "FAVOURS"], ["plane", "HOSPITALITY"]];
  cols.forEach((x, i) => {
    card(s, x, y, w, h, `tool_card_${i + 1}`);
    img(s, "ic_" + heads[i][0], x + 0.3, y + 0.3, 0.5, 0.5, `tool_icon_${i + 1}`);
    T(s, heads[i][1], { x: x + 1.0, y: y + 0.4, w: 2.6, h: 0.3, fontFace: "Courier New", fontSize: 14, bold: true, color: COL.red, objectName: `tool_head_${i + 1}` });
  });
  // Money: native chart
  s.addChart(pres.charts.BAR, [{ name: "Federal donations", labels: ["Democrats", "Republicans"], values: [139000, 18000] }], {
    x: cols[0] + 0.15, y: y + 0.95, w: w - 0.3, h: 1.9, barDir: "bar", catAxisOrientation: "maxMin",
    chartColors: ["E8E2D4"], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '$#,##0,"K"',
    dataLabelColor: COL.off, dataLabelFontSize: 13, dataLabelFontFace: "Arial", dataLabelFontBold: true,
    catAxisLabelColor: COL.soft, catAxisLabelFontSize: 12, catAxisLabelFontFace: "Arial", catAxisLineShow: false,
    valAxisHidden: true, valAxisMaxVal: 190000, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: false, barGapWidthPct: 55, objectName: "chart_donations",
  });
  T(s, "Federal donations, 1989–2003, including Bill Clinton and Senator Chuck Schumer",
    { x: cols[0] + 0.3, y: y + 2.95, w: w - 0.6, h: 0.6, fontSize: 12, color: COL.mute, objectName: "money_caption" });
  // Favours
  T(s, "$158M", { x: cols[1] + 0.3, y: y + 1.0, w: w - 0.6, h: 1.05, fontFace: "Cambria", fontSize: 60, bold: true, color: COL.red, objectName: "favours_number" });
  T(s, "paid by billionaire Leon Black for tax advice", { x: cols[1] + 0.3, y: y + 2.15, w: w - 0.6, h: 0.6, fontSize: 15, color: COL.soft, objectName: "favours_text" });
  T(s, "A favour creates a debt.", { x: cols[1] + 0.3, y: y + 2.95, w: w - 0.6, h: 0.45, fontFace: "Cambria", fontSize: 18, italic: true, objectName: "favours_quote" });
  // Hospitality
  [["plane", "Jet"], ["home", "Mansions"], ["island", "Island"]].forEach(([ic, lab], j) => {
    const cx = cols[2] + 0.35 + j * 1.12;
    img(s, "ic_" + ic, cx + 0.12, y + 1.25, 0.7, 0.7, `hosp_icon_${j}`);
    T(s, lab, { x: cx - 0.1, y: y + 2.1, w: 1.15, h: 0.35, fontSize: 14, color: COL.soft, align: "center", objectName: `hosp_label_${j}` });
  });
  T(s, "Where the powerful meet, as guests.", { x: cols[2] + 0.3, y: y + 2.95, w: w - 0.6, h: 0.45, fontFace: "Cambria", fontSize: 18, italic: true, objectName: "hosp_quote" });
  // Power elite strip
  card(s, 0.6, 5.65, 12.1, 0.95, "elite_box");
  T(s, [{ text: "POWER ELITE", options: { fontFace: "Courier New", bold: true, color: COL.red, fontSize: 15, breakLine: true } },
    { text: "C. Wright Mills, 1956", options: { fontSize: 12, color: COL.mute } }],
    { x: 0.9, y: 5.8, w: 3.2, h: 0.7, objectName: "elite_label" });
  T(s, "Reputation laundering: once a few important people let you in, every bouncer waves you through.",
    { x: 4.2, y: 5.83, w: 8.3, h: 0.65, fontFace: "Cambria", fontSize: 17, italic: true, color: COL.soft, valign: "middle", objectName: "elite_quote" });
  footer(s, "Sources: Center for Responsive Politics (donations 1989–2003); Dechert LLP review for Apollo Global Management (2021)");
}

// ---- Slide 5: access vs influence ----
{
  const s = slide("DARK", 5, SEC[1]);
  header(s, 5, 1);
  s.addText("Access vs. influence", { placeholder: "title" });
  card(s, 0.6, 1.7, 5.9, 4.75, "national_card");
  T(s, "NATIONALLY", { x: 0.95, y: 2.0, w: 4, h: 0.3, fontFace: "Courier New", fontSize: 14, bold: true, color: COL.mute, objectName: "national_label" });
  T(s, "0", { x: 0.95, y: 2.4, w: 2.5, h: 2.0, fontFace: "Cambria", fontSize: 130, bold: true, objectName: "national_zero" });
  T(s, "federal policies we could show changed because of Epstein", { x: 0.95, y: 4.55, w: 5.2, h: 1.0, fontSize: 21, color: COL.soft, objectName: "national_text" });
  card(s, 6.8, 1.7, 5.9, 4.75, "local_card", { line: { color: COL.amber, width: 1.25 } });
  img(s, "ic_pin", 7.15, 2.0, 0.45, 0.45, "local_icon");
  T(s, "LOCALLY · US VIRGIN ISLANDS", { x: 7.75, y: 2.07, w: 4.6, h: 0.3, fontFace: "Courier New", fontSize: 14, bold: true, color: COL.amber, objectName: "local_label" });
  T(s, "Epstein employed the governor's wife. Court filings allege she contacted officials about the territory's sex-offender rules.",
    { x: 7.15, y: 2.8, w: 5.2, h: 1.9, fontSize: 21, objectName: "local_text" });
  R(s, { x: 7.15, y: 5.15, w: 1.6, h: 0.48, fill: { color: COL.amber }, line: { color: COL.amber, width: 0 }, objectName: "alleged_tag" });
  T(s, "ALLEGED", { x: 7.15, y: 5.15, w: 1.6, h: 0.48, fontFace: "Courier New", fontSize: 14, bold: true, color: "111317", align: "center", valign: "middle", objectName: "alleged_text" });
  T(s, "From a lawsuit. Not a court finding.", { x: 8.95, y: 5.2, w: 3.5, h: 0.4, fontSize: 14, color: COL.mute, objectName: "alleged_note" });
  footer(s, "Source: court filings, Government of the US Virgin Islands v. JPMorgan Chase (2023). Allegations, not court findings.");
}

// ---- Slide 6: the deal ----
{
  const s = slide("DARK", 6, SEC[1]);
  header(s, 6, 2);
  s.addText("The deal", { placeholder: "title" });
  img(s, "p_acosta", 0.6, 1.7, 2.9, 3.48, "photo_acosta");
  T(s, [{ text: "Alexander Acosta", options: { bold: true, fontSize: 14, breakLine: true } }, { text: "US Attorney, South Florida", options: { fontSize: 12, color: COL.mute } }],
    { x: 0.6, y: 5.3, w: 2.9, h: 0.6, objectName: "acosta_caption" });
  s.addShape(pres.shapes.LINE, { x: 4.1, y: 2.62, w: 8.6, h: 0, line: { color: "4A505A", width: 2 }, objectName: "timeline_axis" });
  // 2005
  s.addShape(pres.shapes.OVAL, { x: 4.28, y: 2.5, w: 0.24, h: 0.24, fill: { color: COL.off }, line: { color: COL.off, width: 0 }, objectName: "b1_dot_2005" });
  T(s, "2005", { x: 4.1, y: 1.78, w: 2.5, h: 0.6, fontFace: "Cambria", fontSize: 34, bold: true, objectName: "b1_year_2005" });
  T(s, "Palm Beach police: a 14-year-old girl, then many more", { x: 4.1, y: 3.0, w: 3.9, h: 0.9, fontSize: 17, objectName: "b1_text_2005" });
  T(s, "Defence team includes Ken Starr, who investigated President Clinton", { x: 4.1, y: 4.05, w: 3.9, h: 0.8, fontSize: 14, color: COL.mute, objectName: "b1_starr" });
  // 2008
  s.addShape(pres.shapes.OVAL, { x: 8.63, y: 2.5, w: 0.24, h: 0.24, fill: { color: COL.red }, line: { color: COL.red, width: 0 }, objectName: "b2_dot_2008" });
  T(s, "2008", { x: 8.45, y: 1.78, w: 2.5, h: 0.6, fontFace: "Cambria", fontSize: 34, bold: true, color: COL.red, objectName: "b2_year_2008" });
  R(s, { x: 8.45, y: 3.0, w: 4.25, h: 2.3, fill: { color: COL.redDark }, line: { color: COL.red, width: 1.25 }, objectName: "b2_deal_box" });
  T(s, [
    { text: "Secret non-prosecution deal", options: { bullet: true, breakLine: true } },
    { text: "No federal charges", options: { bullet: true, breakLine: true } },
    { text: "13 months, with work release", options: { bullet: true, breakLine: true } },
    { text: "“Potential co-conspirators” protected", options: { bullet: true } },
  ], { x: 8.7, y: 3.2, w: 3.85, h: 1.95, fontSize: 17, paraSpaceAfter: 6, objectName: "b2_deal_terms" });
  T(s, "VOTE   ·   thumbs up = fair   ·   down = unequal justice   ·   sideways = not sure",
    { x: 4.1, y: 5.75, w: 8.6, h: 0.35, fontFace: "Courier New", fontSize: 12, color: COL.amber, objectName: "b2_vote_hint" });
  footer(s, "Sources: Miami Herald, “Perversion of Justice” (2018); DOJ Office of Professional Responsibility (2020)");
}

// ---- Slide 7: three facts ----
{
  const s = slide("DARK", 7, SEC[1]);
  header(s, 7, 2);
  s.addText("Was it unequal justice?", { placeholder: "title" });
  const F = [
    ["Victims weren't told", "Federal judge, 2019: prosecutors broke the Crime Victims' Rights Act"],
    ["Hidden for 10 years", "until Miami Herald reporter Julie K. Brown found the survivors (2018)"],
    ["“Poor judgment”", "the Justice Department's own review (2020), but not misconduct"],
  ];
  F.forEach(([h, d], i) => {
    const y = 1.8 + i * 1.12;
    T(s, `0${i + 1}`, { x: 0.6, y, w: 1.1, h: 0.85, fontFace: "Cambria", fontSize: 46, bold: true, color: COL.red, objectName: `fact_num_${i + 1}` });
    T(s, h, { x: 1.8, y: y + 0.05, w: 7.0, h: 0.42, fontSize: 21, bold: true, objectName: `fact_head_${i + 1}` });
    T(s, d, { x: 1.8, y: y + 0.5, w: 7.2, h: 0.4, fontSize: 15, color: COL.soft, objectName: `fact_detail_${i + 1}` });
  });
  img(s, "redacted", 9.75, 1.65, 2.75, 3.44, "redacted_document", { rotate: 4 });
  R(s, { x: 0.6, y: 5.35, w: 12.1, h: 1.05, fill: { color: COL.redDark }, line: { color: COL.red, width: 1.25 }, objectName: "rule_box" });
  T(s, [{ text: "Rule of law: the same rules for everyone.  ", options: { color: COL.off } }, { text: "Here, it bent.", options: { color: COL.red } }],
    { x: 0.9, y: 5.35, w: 11.6, h: 1.05, fontFace: "Cambria", fontSize: 26, bold: true, valign: "middle", objectName: "rule_text" });
  footer(s, "Sources: Doe v. United States (S.D. Fla., 2019); Miami Herald (2018); DOJ Office of Professional Responsibility (2020)");
}

// =====================================================================
// S3
// =====================================================================
pres.addSection({ title: SEC[2] });

// ---- Slide 8: survivors ----
{
  const s = slide("BLACK", 8, SEC[2]);
  T(s, "Who paid for the gap?", { x: 0, y: 3.0, w: W, h: 1.0, fontFace: "Cambria", fontSize: 50, bold: true, align: "center", objectName: "survivors_line" });
  T(s, "In memory of Virginia Giuffre (1983–2025), who spent years pushing for accountability.",
    { x: 0, y: 4.25, w: W, h: 0.4, fontSize: 14, italic: true, color: COL.dim, align: "center", objectName: "giuffre_line" });
}

// ---- Slide 9: scorecard ----
{
  const s = slide("DARK", 9, SEC[2]);
  header(s, 9, 3);
  s.addText("Who held power to account?", { placeholder: "title" });
  T(s, "INSIDE CHECKS AND OUTSIDE CHECKS   ·   GUILLERMO O'DONNELL", { x: 0.6, y: 1.5, w: 12, h: 0.3, fontFace: "Courier New", fontSize: 11, color: COL.mute, objectName: "scorecard_sub" });
  const rows = [
    ["OUTSIDE", "Journalists", "Miami Herald reopened the case (2018)", "ok"],
    ["INSIDE", "Prosecutors", "New York arrest, July 2019, after the press", "ok"],
    ["INSIDE", "The government", "Labor Secretary Acosta resigned", "ok"],
    ["INSIDE", "Prisons", "Died in federal custody; Inspector General found staff failures", "fail"],
    ["INSIDE", "Courts", "Ghislaine Maxwell convicted, 20 years", "ok"],
    ["INSIDE", "Governments & regulators", "USVI v. JPMorgan: $75M   ·   Deutsche Bank fined $150M", "ok"],
    ["INSIDE", "Congress", "The most political chapter", "warn"],
  ];
  rows.forEach(([tag, who, what, sc], i) => {
    const y = 1.95 + i * 0.66, k = i + 1;
    R(s, { x: 0.6, y, w: 12.1, h: 0.58, fill: { color: COL.panel }, line: { color: COL.edge, width: 0.75 }, objectName: `b${k}_row_${i}` });
    T(s, tag, { x: 0.8, y: y + 0.17, w: 1.1, h: 0.25, fontFace: "Courier New", fontSize: 10, color: tag === "OUTSIDE" ? COL.amber : COL.dim, objectName: `b${k}_tag_${i}` });
    T(s, who, { x: 2.0, y: y + 0.13, w: 3.1, h: 0.34, fontSize: 16, bold: true, objectName: `b${k}_who_${i}` });
    T(s, what, { x: 5.2, y: y + 0.14, w: 6.5, h: 0.32, fontSize: 14, color: COL.soft, objectName: `b${k}_what_${i}` });
    const fill = sc === "ok" ? COL.green : sc === "fail" ? COL.red : COL.amber;
    s.addShape(pres.shapes.OVAL, { x: 11.98, y: y + 0.07, w: 0.44, h: 0.44, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: `b${k}_score_${i}` });
    img(s, sc === "ok" ? "ic_check" : sc === "fail" ? "ic_times" : "ic_excl", 12.08, y + 0.17, 0.24, 0.24, `b${k}_icon_${i}`);
  });
  footer(s, "Sources: Miami Herald (2018); DOJ Inspector General (2023); US v. Maxwell (2021–22); USVI v. JPMorgan (2023); NY Dept. of Financial Services (2020)");
}

// ---- Slide 10: 427 to 1 ----
{
  const s = slide("DARK", 10, SEC[2]);
  header(s, 10, 3);
  s.addText("427 to 1", { placeholder: "title" });
  s.addShape(pres.shapes.LINE, { x: 0.7, y: 2.07, w: 11.9, h: 0, line: { color: "4A505A", width: 1.5 }, objectName: "tl_axis" });
  [[0.7, "JUL 2025", "DOJ and FBI: no “client list”"], [5.0, "NOV 2025", "Transparency Act becomes law"], [9.3, "NOV 2026", "Second act: 218 signatures"]]
    .forEach(([x, d, t], i) => {
      s.addShape(pres.shapes.OVAL, { x, y: 1.97, w: 0.2, h: 0.2, fill: { color: COL.red }, line: { color: COL.red, width: 0 }, objectName: `tl_dot_${i}` });
      T(s, d, { x: x + 0.3, y: 1.62, w: 2.5, h: 0.28, fontFace: "Courier New", fontSize: 12, bold: true, color: COL.red, objectName: `tl_date_${i}` });
      T(s, t, { x: x + 0.3, y: 2.22, w: 3.6, h: 0.3, fontSize: 14, color: COL.soft, objectName: `tl_text_${i}` });
    });
  img(s, "p_massie", 0.6, 2.95, 1.9, 2.28, "photo_massie");
  img(s, "p_khanna", 2.7, 2.95, 1.9, 2.28, "photo_khanna");
  T(s, "A Republican and a Democrat forced a vote their party leaders didn't want", { x: 0.6, y: 5.35, w: 4.0, h: 0.6, fontSize: 13, color: COL.mute, objectName: "forced_caption" });
  img(s, "redacted", 10.05, 2.9, 2.6, 3.25, "redacted_document", { rotate: 5 });
  T(s, "427–1", { x: 4.75, y: 3.05, w: 5.1, h: 1.7, fontFace: "Cambria", fontSize: 108, bold: true, align: "center", objectName: "b1_vote" });
  T(s, "HOUSE VOTE   ·   NOVEMBER 2025", { x: 4.75, y: 4.8, w: 5.1, h: 0.35, fontFace: "Courier New", fontSize: 13, color: COL.mute, align: "center", objectName: "b1_vote_sub" });
  footer(s, "Sources: US House roll call (Nov 2025); Epstein Files Transparency Act (2025); discharge petition reporting (Nov 2026)");
}

// =====================================================================
// S4
// =====================================================================
pres.addSection({ title: SEC[3] });

// ---- Slide 11: trust chart ----
{
  const s = slide("DARK", 11, SEC[3]);
  header(s, 11, 3);
  s.addText("Did trust go up?", { placeholder: "title" });
  T(s, "Americans who think the government is hiding information about Epstein's clients", { x: 0.6, y: 1.62, w: 7.0, h: 0.5, fontSize: 14, color: COL.soft, objectName: "chart_title" });
  const x0 = 1.35, x1 = 7.2, yTop = 2.35, yBot = 6.1, H = yBot - yTop;
  [0, 25, 50, 75, 100].forEach((v) => {
    const y = yBot - (v / 100) * H;
    s.addShape(pres.shapes.LINE, { x: x0, y, w: x1 - x0, h: 0, line: { color: v === 0 ? "4A505A" : COL.faint, width: 1 }, objectName: `grid_${v}` });
    T(s, `${v}%`, { x: 0.6, y: y - 0.12, w: 0.65, h: 0.25, fontFace: "Courier New", fontSize: 10, color: COL.dim, align: "right", objectName: `axis_${v}` });
  });
  s.addShape(pres.shapes.LINE, { x: 4.27, y: yTop + 0.55, w: 0, h: H - 0.55, line: { color: COL.amber, width: 1.25, dashType: "dash" }, objectName: "law_marker" });
  T(s, "LAW PASSED\nNOV 2025", { x: 3.55, y: yTop + 0.05, w: 1.45, h: 0.45, fontFace: "Courier New", fontSize: 10, color: COL.amber, align: "center", objectName: "law_label" });
  [[2.05, 69, COL.bar, "JUL 2025", 1], [4.95, 75, COL.red, "FEB 2026", 2]].forEach(([x, v, c, lab, k]) => {
    const h = (v / 100) * H;
    R(s, { x, y: yBot - h, w: 1.55, h, fill: { color: c }, line: { color: c, width: 0 }, objectName: `b${k}_bar_${lab.replace(" ", "")}` });
    T(s, `${v}%`, { x: x - 0.2, y: yBot - h - 0.62, w: 1.95, h: 0.55, fontFace: "Cambria", fontSize: 32, bold: true, align: "center", color: k === 2 ? COL.red : COL.off, objectName: `b${k}_value_${lab.replace(" ", "")}` });
    T(s, lab, { x: x - 0.2, y: yBot + 0.08, w: 1.95, h: 0.28, fontFace: "Courier New", fontSize: 12, color: COL.soft, align: "center", objectName: `cat_${k}` });
  });
  T(s, "THE PUZZLE: Congress passed a law almost unanimously. Trust should have gone up.",
    { x: 8.0, y: 1.75, w: 4.7, h: 0.8, fontFace: "Courier New", fontSize: 12, color: COL.mute, objectName: "puzzle" });
  T(s, "It went up.", { x: 8.0, y: 2.85, w: 4.7, h: 0.9, fontFace: "Cambria", fontSize: 46, bold: true, italic: true, objectName: "b2_went_up" });
  T(s, "Epstein borrowed legitimacy from powerful friends. Now the system itself is losing it.",
    { x: 8.0, y: 3.9, w: 4.7, h: 1.4, fontSize: 19, color: COL.soft, objectName: "b2_legitimacy" });
  footer(s, "Source: Reuters/Ipsos national polls, July 2025 (n=1,027) and February 2026 (n=1,117)");
}

// ---- Slide 12: same files, opposite stories ----
{
  const s = slide("DARK", 12, SEC[3]);
  header(s, 12, 3);
  s.addText("Same files. Opposite stories.", { placeholder: "title" });
  const P = [
    [0.6, "DEMOCRATS", "tv", "160+", "Epstein-themed ads in the 2026 campaign, most of them Democratic"],
    [6.8, "REPUBLICANS", "file", "No evidence", "implicating Trump, said the Republican-led Oversight Committee report (Nov 2026)"],
  ];
  P.forEach(([x, lab, ic, big, txt], i) => {
    card(s, x, 1.7, 5.9, 3.0, `party_card_${i}`);
    T(s, lab, { x: x + 0.35, y: 2.0, w: 4, h: 0.3, fontFace: "Courier New", fontSize: 14, bold: true, objectName: `party_label_${i}` });
    img(s, "ic_" + ic, x + 5.0, 1.95, 0.55, 0.55, `party_icon_${i}`);
    T(s, big, { x: x + 0.35, y: 2.5, w: 5.2, h: 1.0, fontFace: "Cambria", fontSize: i ? 44 : 60, bold: true, valign: "middle", objectName: `party_big_${i}` });
    T(s, txt, { x: x + 0.35, y: 3.6, w: 5.2, h: 0.9, fontSize: 16, color: COL.soft, objectName: `party_text_${i}` });
  });
  R(s, { x: 0.6, y: 4.95, w: 12.1, h: 1.4, fill: { color: COL.redDark }, line: { color: COL.red, width: 1.25 }, objectName: "b1_agree_box" });
  img(s, "redacted", 0.9, 5.07, 0.92, 1.15, "b1_agree_doc");
  T(s, "BOTH AGREE", { x: 2.15, y: 5.2, w: 4, h: 0.3, fontFace: "Courier New", fontSize: 13, bold: true, color: COL.red, objectName: "b1_agree_label" });
  T(s, "The Justice Department mishandled the files.", { x: 2.15, y: 5.55, w: 10.3, h: 0.6, fontFace: "Cambria", fontSize: 26, bold: true, objectName: "b1_agree_text" });
  footer(s, "Sources: CNN analysis of campaign ads (Oct 2026); House Oversight Committee majority report (Nov 2026)");
}

// ---- Slide 13: countries ----
{
  const s = slide("DARK", 13, SEC[3]);
  header(s, 13, 3);
  s.addText("Same files, different countries", { placeholder: "title" });
  const C3 = [
    [0.6, "flag_uk", 1.8, "UNITED KINGDOM"],
    [4.735, "flag_no", 1.24, "NORWAY"],
    [8.87, "flag_us", 1.32, "UNITED STATES"],
  ];
  C3.forEach(([x, f, fw, nm], i) => {
    img(s, f, x, 1.72, fw, 0.9, `flag_${i}`);
    T(s, nm, { x, y: 2.75, w: 3.83, h: 0.32, fontFace: "Courier New", fontSize: 14, bold: true, objectName: `country_${i}` });
  });
  // outcomes (build 1)
  img(s, "p_mandelson", 0.6, 3.25, 1.15, 1.15, "b1_photo_mandelson");
  img(s, "p_andrew", 1.9, 3.25, 1.15, 1.15, "b1_photo_andrew");
  T(s, "Mandelson and Andrew arrested. Neither charged; both deny wrongdoing.", { x: 0.6, y: 4.55, w: 3.83, h: 1.0, fontSize: 16, objectName: "b1_uk_text" });
  img(s, "p_jagland", 4.735, 3.25, 1.15, 1.15, "b1_photo_jagland");
  T(s, "Former PM Jagland charged with corruption. He denies it.", { x: 4.735, y: 4.55, w: 3.83, h: 1.0, fontSize: 16, objectName: "b1_no_text" });
  img(s, "ic_landmark_mute", 8.95, 3.35, 0.95, 0.95, "b1_us_icon");
  T(s, "Resignations. No new criminal charges.", { x: 8.87, y: 4.55, w: 3.83, h: 1.0, fontSize: 16, objectName: "b1_us_text" });
  // convicted banner (build 2)
  R(s, { x: 0.6, y: 5.85, w: 12.1, h: 0.8, fill: { color: "B3261E" }, line: { color: "B3261E", width: 0 }, objectName: "b2_banner" });
  T(s, "Convicted: 2   ·   Epstein and Maxwell", { x: 0.6, y: 5.85, w: 12.1, h: 0.8, fontFace: "Cambria", fontSize: 28, bold: true, color: "FFFFFF", align: "center", valign: "middle", objectName: "b2_banner_text" });
  footer(s, "Sources: NPR, PBS and AP on the UK arrests (Feb 2026); RNZ and Al Jazeera on Norway (Feb 2026)");
}

// ---- Slide 14: what we found ----
{
  const s = slide("DARK", 14, SEC[3]);
  header(s, 14, 4);
  s.addText("What we found", { placeholder: "title" });
  const F = [
    ["landmark", "Officials are not for sale", "ACCESS", "Bought his way into the power elite; doors stayed open after his conviction", "POWER ELITE"],
    ["scale", "Equal before the law", "PROTECTION", "Wealth bought a different kind of justice, no bribe required", "RULE OF LAW"],
    ["gavel", "The powerful must answer", "RECKONING", "Came late, from outside, then became a partisan weapon", "ACCOUNTABILITY"],
  ];
  F.forEach(([ic, promise, head, txt, tag], i) => {
    const y = 1.75 + i * 1.3, k = i + 1;
    card(s, 0.6, y, 4.3, 1.1, `promise_card_${k}`);
    img(s, "ic_" + ic, 0.85, y + 0.32, 0.45, 0.45, `promise_icon_${k}`);
    T(s, `PROMISE 0${k}`, { x: 1.5, y: y + 0.2, w: 3, h: 0.28, fontFace: "Courier New", fontSize: 11, bold: true, color: COL.red, objectName: `promise_num_${k}` });
    T(s, promise, { x: 1.5, y: y + 0.5, w: 3.3, h: 0.45, fontFace: "Cambria", fontSize: 18, bold: true, objectName: `promise_text_${k}` });
    img(s, "ic_arrow", 5.1, y + 0.33, 0.55, 0.44, `b${k}_arrow`);
    T(s, head, { x: 5.9, y: y + 0.12, w: 3, h: 0.32, fontFace: "Courier New", fontSize: 15, bold: true, color: COL.red, objectName: `b${k}_head` });
    T(s, txt, { x: 5.9, y: y + 0.48, w: 4.9, h: 0.6, fontSize: 16, objectName: `b${k}_text` });
    R(s, { x: 10.95, y: y + 0.32, w: 1.75, h: 0.46, round: true, rectRadius: 0.1, fill: { color: COL.bg, transparency: 100 }, line: { color: COL.mute, width: 1 }, objectName: `b${k}_tagbox` });
    T(s, tag, { x: 10.95, y: y + 0.32, w: 1.75, h: 0.46, fontFace: "Courier New", fontSize: 10, bold: true, color: COL.soft, align: "center", valign: "middle", objectName: `b${k}_tag` });
  });
  R(s, { x: 0.6, y: 5.75, w: 12.1, h: 0.8, fill: { color: COL.bg, transparency: 100 }, line: { color: COL.amber, width: 1.25 }, objectName: "b4_limits_box" });
  T(s, "LIMITS", { x: 0.9, y: 5.75, w: 1.3, h: 0.8, fontFace: "Courier New", fontSize: 14, bold: true, color: COL.amber, valign: "middle", objectName: "b4_limits_label" });
  T(s, "We show access, not changed policy   ·   many claims are allegations   ·   files are still being released",
    { x: 2.25, y: 5.75, w: 10.3, h: 0.8, fontSize: 15, color: COL.soft, valign: "middle", objectName: "b4_limits_text" });
}

// ---- Slide 15: what should change ----
{
  const s = slide("DARK", 15, SEC[3]);
  header(s, 15, 4);
  s.addText("What should change", { placeholder: "title" });
  ["Consult victims before any plea deal", "Officials disclose gifts and travel", "Make the law enforceable"].forEach((t, i) => {
    const y = 1.95 + i * 0.95;
    img(s, "ic_box", 0.6, y + 0.04, 0.45, 0.45, `fix_box_${i}`);
    T(s, t, { x: 1.3, y, w: 6.3, h: 0.55, fontSize: 22, bold: true, valign: "middle", objectName: `fix_text_${i}` });
  });
  card(s, 8.05, 1.8, 4.65, 2.75, "act2_card", { line: { color: COL.amber, width: 1.25 } });
  T(s, "SECOND TRANSPARENCY ACT · DEC 2026", { x: 8.35, y: 2.05, w: 4.2, h: 0.3, fontFace: "Courier New", fontSize: 11, bold: true, color: COL.amber, objectName: "act2_label" });
  T(s, "419–4", { x: 8.35, y: 2.45, w: 4.2, h: 0.95, fontFace: "Cambria", fontSize: 58, bold: true, objectName: "act2_vote" });
  T(s, "House vote. Senate: unanimous. Lets survivors sue if files stay hidden.", { x: 8.35, y: 3.5, w: 4.1, h: 0.85, fontSize: 14, color: COL.soft, objectName: "act2_text" });
  T(s, "A law that can't be enforced against the powerful is only a promise.",
    { x: 0.6, y: 5.0, w: 12.1, h: 0.9, fontFace: "Cambria", fontSize: 30, italic: true, objectName: "promise_quote" });
  footer(s, "Source: Epstein Files Transparency Act II (House vote Dec 1, Senate Dec 2, 2026)");
  R(s, { x: 0, y: 0, w: W, h: 7.5, fill: { color: "000000" }, line: { color: "000000", width: 0 }, objectName: "b1_fade_to_black" });
}

// ---- Slide 16: sources ----
{
  const s = slide("DARK", 16, SEC[3]);
  header(s, 16, 4);
  s.addText("Sources", { placeholder: "title" });
  T(s, "Thank you   ·   Questions?", { x: 7.2, y: 0.85, w: 5.53, h: 0.5, fontFace: "Cambria", fontSize: 22, italic: true, color: COL.red, align: "right", objectName: "thanks" });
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
      runs.push({ text: h, options: { fontFace: "Courier New", bold: true, color: COL.red, fontSize: 12, breakLine: true, paraSpaceBefore: gi ? 10 : 0 } });
      items.forEach((it) => runs.push({ text: it, options: { fontSize: 12, color: COL.soft, breakLine: true, paraSpaceAfter: 3 } }));
    });
    runs[runs.length - 1].options.breakLine = false;
    T(s, runs, { x, y: 1.75, w: 5.9, h: 4.9, objectName: name });
  };
  col(L, 0.6, "sources_left");
  col(Rt, 6.8, "sources_right");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
