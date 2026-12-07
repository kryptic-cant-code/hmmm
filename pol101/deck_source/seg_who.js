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

