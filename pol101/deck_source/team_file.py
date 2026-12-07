"""Builds a vector 'released case file' with the team name and members.
All text is converted to outlines, so the SVG looks the same in Canva, PowerPoint or a browser
without needing the fonts installed."""
import random
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

MONO_B = TTFont("/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf")
MONO = TTFont("/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf")
ANTON = TTFont("/root/.fonts/Anton-Regular.ttf")

INK, RED, GREY, PAPER = "#2A2522", "#A51D24", "#A39C8E", "#FBF9F3"


def text_width(font, text, size, spacing=0):
    cmap, hmtx, upm = font.getBestCmap(), font["hmtx"], font["head"].unitsPerEm
    return sum(hmtx[cmap[ord(c)]][0] for c in text) * size / upm + spacing * (len(text) - 1)


def text(font, s, x, y, size, fill, anchor="start", spacing=0, max_w=None):
    """Return an SVG <path> for string s with baseline at y."""
    w = text_width(font, s, size, spacing)
    if max_w and w > max_w:
        size *= max_w / w
        spacing *= max_w / w
        w = max_w
    if anchor == "end":
        x -= w
    elif anchor == "middle":
        x -= w / 2
    cmap, hmtx, upm, gs = font.getBestCmap(), font["hmtx"], font["head"].unitsPerEm, font.getGlyphSet()
    k = size / upm
    pen = SVGPathPen(gs)
    cx = x
    for c in s:
        g = cmap[ord(c)]
        gs[g].draw(TransformPen(pen, (k, 0, 0, -k, cx, y)))
        cx += hmtx[g][0] * k + spacing
    return f'<path fill="{fill}" d="{pen.getCommands()}"/>'


random.seed(4)
W, H = 900, 1180
L, R, T, B = 60, 840, 40, 1110


def torn_bottom():
    pts = [(L, T), (R, T), (R, B)]
    x, w = R, 0.0
    while x > L:
        x -= 7
        w = max(-9, min(9, w * 0.8 + random.uniform(-4, 4)))
        pts.append((max(x, L), B + w))
    pts.append((L, B))
    return "M" + " L".join(f"{a:.1f},{b:.1f}" for a, b in pts) + " Z"


paper = torn_bottom()
parts = []
# shadow, sheet, edge
parts.append(f'<path d="{paper}" fill="#000" fill-opacity="0.16" transform="translate(9,13)"/>')
parts.append(f'<path d="{paper}" fill="{PAPER}" stroke="#E3DCCB" stroke-width="2"/>')

# header
parts.append(text(MONO_B, "CASE FILE · RELEASED", 120, 140, 32, INK))
parts.append(text(MONO, "FILE NO. POL101-G4", 780, 140, 18, "#7A6F65", anchor="end"))
parts.append(f'<rect x="120" y="168" width="430" height="10" fill="{GREY}"/>')
parts.append(f'<rect x="120" y="198" width="300" height="10" fill="{GREY}"/>')

# team name
parts.append(text(MONO_B, "TEAM", 120, 300, 22, RED, spacing=4))
parts.append(text(ANTON, "FOUR MUSKETEERS", 120, 405, 96, RED, spacing=2, max_w=660))
parts.append(f'<rect x="120" y="432" width="660" height="5" fill="{INK}"/>')
parts.append(f'<rect x="120" y="444" width="660" height="2" fill="{INK}"/>')

# members
parts.append(text(MONO_B, "MEMBERS", 120, 520, 22, RED, spacing=4))
names = ["Md Ruhul Amin Raiyan", "Shaila Zerin", "Jariful Hasan Jisan", "Farin Fatima Islam"]
for i, n in enumerate(names):
    y = 590 + i * 82
    parts.append(text(MONO_B, f"0{i + 1}", 120, y, 22, "#7A6F65"))
    parts.append(text(MONO_B, n, 180, y, 34, INK, max_w=600))
    parts.append(f'<line x1="180" y1="{y + 20}" x2="780" y2="{y + 20}" stroke="{GREY}" stroke-width="2" stroke-dasharray="6 6"/>')

# filler text lines with redactions
y = 940
for i in range(4):
    ln = random.randint(520, 640)
    parts.append(f'<rect x="120" y="{y}" width="{ln}" height="11" fill="{GREY}"/>')
    if i in (0, 2, 3):
        bx, bw = 120 + random.randint(30, 220), random.randint(150, 300)
        parts.append(f'<rect x="{bx}" y="{y - 9}" width="{bw}" height="29" fill="#111"/>')
    y += 42

# REDACTED stamp
stamp = [f'<rect x="-190" y="-48" width="380" height="96" fill="none" stroke="{RED}" stroke-width="7"/>',
         text(MONO_B, "REDACTED", 0, 20, 56, RED, anchor="middle")]
parts.append(f'<g transform="translate(640 1010) rotate(-14)" opacity="0.9">{"".join(stamp)}</g>')

# push pin (separate group: delete it if you don't want it)
pin = """<g id="pin" transform="translate(450 58)">
  <ellipse cx="10" cy="30" rx="26" ry="10" fill="#000" fill-opacity="0.22"/>
  <ellipse cx="0" cy="22" rx="24" ry="17" fill="#9A0E19"/>
  <rect x="-10" y="-2" width="20" height="24" rx="5" fill="#B8121F"/>
  <ellipse cx="0" cy="-4" rx="27" ry="23" fill="url(#pinG)"/>
  <ellipse cx="-9" cy="-13" rx="8" ry="5" fill="#fff" fill-opacity="0.55" transform="rotate(-25 -9 -13)"/></g>"""

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<title>Four Musketeers · Case File</title>
<defs><radialGradient id="pinG" cx="38%" cy="32%" r="70%">
  <stop offset="0%" stop-color="#FF6B6B"/><stop offset="55%" stop-color="#D7192A"/><stop offset="100%" stop-color="#7E0A14"/></radialGradient></defs>
{chr(10).join(parts)}
{pin}
</svg>"""
open("/home/user/hmmm/pol101/Four_Musketeers_Case_File.svg", "w").write(svg)
print(len(svg), "bytes")
