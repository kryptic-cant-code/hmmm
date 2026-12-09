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
