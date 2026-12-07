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
    const max = big ? 5.4 : 1.9, h = big ? 0.62 : 0.34, gap = big ? 1.0 : 0.55, lw = big ? 2.0 : 1.15;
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
      T(s, "paid by billionaire Leon Black, for tax advice", { x: 1.05, y: 4.25, w: 7.6, h: 0.45, fontSize: 21, objectName: "detail_f" });
      T(s, "“In politics, a favour creates a debt.”", { x: 1.05, y: 4.85, w: 7.6, h: 0.5, fontSize: 21, italic: true, color: C.red, objectName: "quote_f" });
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
  ], { x: 3.35, y: 2.45, w: 6.6, h: 3.1, fontSize: 22, paraSpaceAfter: 8, objectName: "deal_terms" });
  stamp(s, "SECRET", 9.85, 3.55, 2.6, 0.95, -12, "deal_secret", { fontSize: 40, charSpacing: 6, line: { color: C.red, width: 4 } });
  R(s, { x: 2.85, y: 6.0, w: 9.9, h: 0.6, fill: { color: C.ink }, line: { color: C.ink, width: 0 }, objectName: "vote_bar" });
  img(s, "ic_hand", 3.0, 6.06, 0.46, 0.46, "vote_icon");
  T(s, "VOTE:  thumbs up = fair  ·  down = unequal justice  ·  sideways = not sure", { x: 3.6, y: 6.0, w: 9.05, h: 0.6, fontSize: 15, color: C.cream, valign: "middle", objectName: "vote_text" });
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

