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
      T(s, c.name, { x: COLS[i], y: 2.3 + h + 0.25, w: 3.4, h: 0.4, fontSize: 19, align: "center", objectName: `!!cname_${c.k}` });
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

