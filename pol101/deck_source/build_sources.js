// Standalone APA 7 sources slides (same evidence-board style) to paste into the main deck.
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const OUT = process.argv[2] || "sources.pptx";
const C = { ink: "2A2522", ink2: "4A423B", mute: "6E645B", red: "A51D24", cream: "FBF7EE" };
const HEAD = "Impact", TYPE = "Courier New";

const refs = fs.readFileSync("/home/user/hmmm/pol101/POL101_References_APA7.md", "utf8").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
// "*italic*" spans -> text runs
const runs = (entry, last) => {
  const parts = entry.split(/(\*[^*]+\*)/).filter(Boolean);
  return parts.map((p, i) => ({
    text: p.startsWith("*") ? p.slice(1, -1) : p,
    options: Object.assign({ italic: p.startsWith("*") }, i === parts.length - 1 ? { breakLine: !last } : {}),
  }));
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Sources (APA 7)";
pres.defineSlideMaster({ title: "PAPER_SOURCES", background: { path: "img2/bg_paper.jpg" }, objects: [] });

const PER = 12, pages = Math.ceil(refs.length / PER);
for (let p = 0; p < pages; p++) {
  const s = pres.addSlide({ masterName: "PAPER_SOURCES" });
  s.addShape(pres.shapes.OVAL, { x: 0.62, y: 0.37, w: 0.22, h: 0.22, fill: { color: C.red }, line: { color: C.red, width: 0 } });
  s.addText("REFERENCES  ·  APA 7th EDITION", { x: 0.95, y: 0.32, w: 7, h: 0.32, fontFace: TYPE, fontSize: 13, bold: true, color: C.ink, margin: 0 });
  s.addText(`${p + 1} / ${pages}`, { x: 10.7, y: 0.32, w: 2.03, h: 0.32, fontFace: TYPE, fontSize: 13, bold: true, color: C.mute, align: "right", margin: 0 });
  s.addText("SOURCES", { x: 0.6, y: 0.72, w: 6, h: 0.85, fontFace: HEAD, fontSize: 42, color: C.red, valign: "middle", margin: 0 });
  s.addImage({ path: "img2/speckle.png", x: 0.6, y: 0.72, w: 2.6, h: 0.85, sizing: { type: "cover", w: 2.6, h: 0.85 } });
  s.addImage({ path: "img2/note_sources.png", x: 0.45, y: 1.6, w: 12.4, h: 5.3 });
  const chunk = refs.slice(p * PER, (p + 1) * PER);
  const half = Math.ceil(chunk.length / 2);
  [chunk.slice(0, half), chunk.slice(half)].forEach((col, ci) => {
    if (!col.length) return;
    const textRuns = col.flatMap((e, i) => runs(e, i === col.length - 1));
    s.addText(textRuns, { x: 0.85 + ci * 6.0, y: 1.85, w: 5.75, h: 4.85, fontFace: "Arial", fontSize: 11.5, color: C.ink,
      valign: "top", margin: 0, paraSpaceAfter: 5, objectName: `sources_col_${ci}` });
  });
}
pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT, pages, "slides,", refs.length, "refs"));
