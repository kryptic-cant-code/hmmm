// ---- S3 · Who paid for the gap: what the survivors did, stamped one by one ----
{
  const s = slide(SEC[2]);
  T(s, "WHO PAID FOR THE GAP?", { x: 0, y: 1.2, w: W, h: 1.4, fontFace: HEAD, fontSize: 72, color: C.red, align: "center", valign: "middle", objectName: "survivors_line" });
  grain(s, 2.4, 1.25, 8.5, 1.3, "survivors_grain");
  stamp(s, "THEY SUED", 0.95, 3.05, 3.4, 0.95, -5, "b1_sued", { fontSize: 30, line: { color: C.red, width: 3.5 } });
  stamp(s, "THEY TESTIFIED", 4.7, 3.2, 3.85, 0.95, 3, "b2_testified", { fontSize: 28, color: C.ink2, line: { color: C.ink2, width: 3.5 } });
  stamp(s, "THEY PRESSED CONGRESS", 8.75, 3.0, 3.85, 1.2, -3, "b3_pressed", { fontSize: 25, charSpacing: 1, line: { color: C.red, width: 3.5 } });
  T(s, "POLITICAL ACTORS", { x: 0, y: 4.55, w: W, h: 0.95, fontFace: HEAD, fontSize: 58, color: C.ink, align: "center", valign: "middle", objectName: "b4_actors" });
  T(s, "the people who kept forcing the powerful to answer", { x: 0, y: 5.45, w: W, h: 0.45, fontSize: 19, color: C.ink2, align: "center", objectName: "b4_actors_sub" });
  T(s, "In memory of Virginia Giuffre (1983–2025), who spent years pushing for accountability.",
    { x: 0.8, y: 6.2, w: W - 1.6, h: 0.4, fontSize: 15, italic: true, color: C.mute, align: "center", objectName: "giuffre_line" });
}
