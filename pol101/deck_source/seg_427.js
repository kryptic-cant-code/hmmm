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
  img(s, "redacted", 10.85, 3.0, 2.0, 2.5, "redacted_document", { rotate: 5 });
  img(s, "caution", 10.05, 4.35, 3.4, 0.22, "caution_tape", { rotate: -16 });
  footer(s, "Sources: US House roll call (Nov 2025); Epstein Files Transparency Act (2025); discharge petition reporting (Nov 2026)");
}

