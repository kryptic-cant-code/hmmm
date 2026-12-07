// ---- Thank you: echoes the title slide, with the case stamped "still open" ----
{
  const s = slide(SEC[3]);
  R(s, { oval: true, x: 0.75, y: 0.68, w: 0.26, h: 0.26, fill: { color: C.red }, line: { color: C.red, width: 0 }, objectName: "dot" });
  T(s, "POL 101  ·  GROUP 4", { x: 1.1, y: 0.64, w: 5, h: 0.34, fontSize: 17, objectName: "group" });
  img(s, "team_file_s", 0.45, 1.12, 3.5, 4.59, "team_file");
  T(s, "THANK\nYOU", { x: 4.25, y: 1.3, w: 5.2, h: 2.65, fontFace: HEAD, fontSize: 104, color: C.red, lineSpacingMultiple: 0.84, objectName: "thanks" });
  grain(s, 4.25, 1.35, 4.6, 2.55, "thanks_grain");
  T(s, "QUESTIONS?", { x: 4.32, y: 4.05, w: 5.0, h: 0.6, fontSize: 34, objectName: "questions" });
  T(s, "Appearing in Epstein's records is not proof of a crime. The files are still being released.",
    { x: 4.32, y: 4.85, w: 4.9, h: 0.95, fontSize: 15, color: C.ink2, objectName: "reminder" });
  const k = 3.0 / 600, fx = 9.3, fy = 0.55, rot = 3;
  img(s, "frame_polaroid", fx, fy, 696 * k, 946 * k, "photo_frame", { rotate: rot });
  img(s, "p_epstein_ref.jpg", fx + 48 * k + 0.017, fy + 48 * k, 3.0, 3.6, "photo_epstein", { rotate: rot });
  T(s, "SUBJECT: FINANCIER  ·  1953–2019", { x: fx - 0.09, y: fy + 785 * k, w: 696 * k, h: 0.45, fontSize: 12.5, align: "center", valign: "middle", rotate: rot, objectName: "photo_caption" });
  string(s, 2.2, 1.35, 9.72, 0.74, "string");
  pin(s, 9.72, 0.74, "pin_photo", 0.5);
  stamp(s, "CASE STILL OPEN", 8.95, 2.55, 4.2, 0.95, -12, "case_open", { fontSize: 30, line: { color: C.red, width: 4 }, fill: { color: C.cream, transparency: 25 } });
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

