// ---- Who he knew, in 3 slides: US → abroad and beyond → still in touch after 2008? ----
const WNOTES = JSON.parse(fs.readFileSync("notes_who3.json", "utf8"));
N = 3; // these slides sit at 4–6 in the main deck, so exhibit numbers continue from there
function wslide() {
  N++;
  const s = pres.addSlide({ masterName: "PAPER" });
  s.addNotes(WNOTES[N - 4]);
  return s;
}
{
  const P = {
    clinton: { ph: "p_clinton", name: "Bill Clinton", role: "Former US President (1993–2001)",
      facts: ["Flew on Epstein's jet several times, 2002–03", "His office: hasn't spoken to Epstein in over a decade (2019)"],
      status: "Denies knowing of his crimes · never charged", segs: [[2002, 2003.9, 0]], after: "NO, HE SAYS" },
    trump: { ph: "p_trump", name: "Donald Trump", role: "Now US President",
      facts: ["Socialised with him in the 1990s", "2002: called him a “terrific guy”", "Says they fell out around 2004"],
      status: "Denies knowing of his crimes · never charged", segs: [[1992, 2004.5, 0]], after: "NO, HE SAYS" },
    barak: { ph: "p_barak", name: "Ehud Barak", role: "Former Prime Minister of Israel",
      facts: ["Stayed at Epstein's New York home, 2015–19", "Now says he regrets knowing him"],
      status: "Denies wrongdoing · never charged", segs: [[2003, 2015, 1], [2015, 2019.6, 0]], after: "YES" },
    mandelson: { ph: "p_mandelson", name: "Peter Mandelson", role: "Later UK ambassador to the US",
      facts: ["Called him his “best pal” (2003)", "Backed him after the 2008 conviction"],
      status: "Sacked 2025 · arrested 2026, not charged", segs: [[2003, 2011, 0], [2011, 2016, 1]], after: "YES" },
    summers: { ph: "p_summers", name: "Larry Summers", role: "Former US Treasury Secretary",
      facts: ["Emailed him from 2013 into 2019", "Calls it “a major error of judgement”"],
      status: "Stepped back from public roles, 2025 · not charged", segs: [[2000, 2013, 1], [2013, 2019.6, 0]], after: "YES" },
  };
  const ORDER = ["clinton", "trump", "barak", "mandelson", "summers"];
  const face = (s, key, x, y, w, rot = 0) => {
    const m = (48 / 600) * w;
    img(s, "frame_sq", x - m, y - m, w + 2 * m, w + 2 * m, `!!fr_${key}`, { rotate: rot });
    img(s, P[key].ph, x, y, w, w, `!!ph_${key}`, { rotate: rot });
  };
  // mini contact timeline inside a card
  const mini = (s, key, x, y, w, wide) => {
    const MX = (yr) => x + ((yr - 1990) / 29.6) * w;
    s.addShape(pres.shapes.LINE, { x: MX(1990), y: y + 0.42, w: w, h: 0, line: { color: C.ink2, width: 1.25 }, objectName: `mini_axis_${key}` });
    P[key].segs.forEach(([a, b, faded], j) => {
      R(s, { x: MX(a), y: y + 0.12, w: MX(b) - MX(a), h: 0.26, fill: { color: C.bar, transparency: faded ? 65 : 0 },
        line: { color: C.bar, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `mini_seg_${key}_${j}` });
      if (b > 2008) {
        const a2 = Math.max(a, 2008);
        R(s, { x: MX(a2), y: y + 0.12, w: MX(b) - MX(a2), h: 0.26, fill: { color: C.red, transparency: faded ? 60 : 0 },
          line: { color: C.red, width: 1, dashType: faded ? "dash" : "solid" }, objectName: `mini_red_${key}_${j}` });
      }
    });
    s.addShape(pres.shapes.LINE, { x: MX(2008), y: y + 0.02, w: 0, h: 0.5, line: { color: C.red, width: 2.25 }, objectName: `mini_08_${key}` });
    T(s, "1990", { x: MX(1990) - 0.05, y: y + 0.47, w: 0.6, h: 0.24, fontSize: 10.5, color: C.mute, objectName: `mini_y0_${key}` });
    T(s, wide ? "2008 CONVICTED" : "2008", { x: MX(2008) + 0.06, y: y + 0.47, w: wide ? 1.6 : 0.6, h: 0.24, fontSize: 10.5, color: C.red, objectName: `mini_y1_${key}` });
    T(s, "2019", { x: MX(2019.6) - 0.55, y: y + 0.47, w: 0.6, h: 0.24, fontSize: 10.5, color: C.mute, align: "right", objectName: `mini_y2_${key}` });
  };
  // person card. wide = 2 per slide, narrow = 3 per slide
  const card = (s, key, x, w, wide, rot) => {
    const p = P[key], y = 1.65, h = 4.9, ph = wide ? 1.75 : 1.3;
    img(s, "note_big", x, y, w, h, `card_${key}`, { rotate: rot });
    face(s, key, x + 0.35, y + 0.38, ph, wide ? -2 : -2.5);
    pin(s, x + 0.35 + ph / 2, y + 0.36, `pin_${key}`, 0.4);
    const nx = x + 0.35 + ph + 0.3, nw = w - ph - 0.95;
    T(s, p.name.toUpperCase(), { x: nx, y: y + 0.4, w: nw, h: wide ? 0.7 : 0.95, fontFace: HEAD, fontSize: wide ? 34 : 24, color: C.red,
      valign: "top", lineSpacingMultiple: 0.9, objectName: `name_${key}` });
    T(s, p.role, { x: wide ? nx : x + 0.35, y: wide ? y + 1.12 : y + 1.9, w: wide ? nw : w - 0.7, h: 0.5, fontSize: wide ? 15 : 12.5, color: C.ink2, objectName: `role_${key}` });
    const fy = wide ? y + 2.35 : y + 2.42;
    T(s, "WHAT THE RECORD SHOWS", { x: x + 0.35, y: fy - 0.02, w: w - 0.7, h: 0.26, fontSize: wide ? 12 : 11, color: C.red, objectName: `label_${key}` });
    T(s, p.facts.map((f, k) => ({ text: f, options: { bullet: true, breakLine: k < p.facts.length - 1 } })),
      { x: x + 0.35, y: fy + 0.3, w: w - 0.7, h: wide ? 1.0 : 1.05, fontSize: wide ? 15 : 12.5, paraSpaceAfter: 2, objectName: `facts_${key}` });
    stamp(s, p.status, x + 0.35, y + 3.72, w - 0.7, wide ? 0.42 : 0.5, -1.2, `status_${key}`,
      { fontSize: wide ? 13 : 10.5, color: C.ink2, line: { color: C.ink2, width: 1.5 }, charSpacing: 0 });
    mini(s, key, x + 0.4, y + 4.2, w - 0.8, wide);
  };
  const SRC = "Sources: flight records; Clinton's office; New York magazine (2002); NBC News (2026); Harvard Crimson (2025); House Oversight email release (Nov 2025); NPR and PBS (2026)";

  // ---- 1: in the United States ----
  {
    const s = wslide();
    header(s, 1);
    title(s, "WHO HE KNEW");
    stamp(s, "IN THE UNITED STATES", 5.0, 0.86, 3.6, 0.52, -2, "section_tag", { fontSize: 16 });
    T(s, "5 well-documented relationships  ·  knowing Epstein is not proof of a crime", { x: 8.75, y: 0.88, w: 4.0, h: 0.5, fontSize: 11, color: C.mute, align: "right", valign: "middle", objectName: "ground_rule" });
    card(s, "clinton", 0.55, 6.0, true, -0.6);
    card(s, "trump", 6.8, 6.0, true, 0.6);
    footer(s, SRC);
  }
  // ---- 2: abroad, and a Treasury Secretary ----
  {
    const s = wslide();
    header(s, 1);
    title(s, "WHO HE KNEW");
    stamp(s, "ABROAD & BEYOND", 5.0, 0.86, 3.0, 0.52, -2, "section_tag", { fontSize: 16 });
    T(s, "Israel  ·  Britain  ·  the US Treasury", { x: 8.75, y: 0.88, w: 4.0, h: 0.5, fontSize: 12, color: C.mute, align: "right", valign: "middle", objectName: "ground_rule" });
    card(s, "barak", 0.5, 4.0, false, -0.6);
    card(s, "mandelson", 4.67, 4.0, false, 0.5);
    card(s, "summers", 8.83, 4.0, false, -0.4);
    footer(s, SRC);
  }
  // ---- 3: still in touch after 2008? ----
  {
    const s = wslide();
    header(s, 1);
    title(s, "STILL IN TOUCH AFTER 2008?");
    const TX = (yr) => 3.45 + ((yr - 1990) / 29.6) * 7.05, x08 = TX(2008), top = 1.62, bot = 6.12;
    R(s, { x: TX(1990), y: top, w: x08 - TX(1990), h: bot - top, fill: { color: C.cream, transparency: 55 }, line: { color: C.grid, width: 0.75 }, objectName: "zone_before" });
    R(s, { x: x08, y: top, w: TX(2019.6) - x08, h: bot - top, fill: { color: C.red, transparency: 86 }, line: { color: C.red, width: 0.75 }, objectName: "zone_after" });
    T(s, "BEFORE HIS CONVICTION", { x: TX(1990), y: top + 0.08, w: x08 - TX(1990), h: 0.3, fontSize: 13, color: C.mute, align: "center", objectName: "zone_before_label" });
    T(s, "AFTER HIS CONVICTION", { x: x08, y: top + 0.08, w: TX(2019.6) - x08, h: 0.3, fontSize: 13, color: C.red, align: "center", objectName: "zone_after_label" });
    T(s, "STILL IN TOUCH?", { x: 10.7, y: top + 0.08, w: 2.1, h: 0.3, fontSize: 13, align: "center", objectName: "answer_head" });
    ORDER.forEach((key, i) => {
      const p = P[key], y = 2.08 + i * 0.8;
      face(s, key, 0.78, y, 0.6, 0);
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
(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
