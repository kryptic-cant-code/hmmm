"""Final review edits -> memorisation doc (with highlighted optional cuts) + speaker notes."""
import json, re, shutil, subprocess, os, zipfile

SP = "/tmp/claude-0/-home-user-hmmm/e55ae1dc-c9e3-575f-a306-74b79cb1ae6d/scratchpad"
REPO = "/home/user/hmmm/pol101"
mem = open(f"{REPO}/POL101_Memorise_15min.md").read()
notes = json.load(open(f"{SP}/deck/notes_before_final.json"))  # untouched copy of the original notes

# 1. content fixes from the review (both files)
FIX = [
    ("Almost everyone.", "A striking number of powerful people."),
    ('Here\'s the question that matters. Not "did they know him?" but: did they', "The real question: did they"),
    ('Here\'s the question that matters. [BEAT] Not "did they know him?" but: did they', "The real question: [BEAT] did they"),
    ('Researchers call this "reputation laundering."', 'This is often called "reputation laundering."'),
    ("the deal stayed hidden for ten years", "the deal stayed largely hidden for ten years"),
    ("the people who paid for it weren't the powerful", "the people who paid for that gap weren't the powerful"),
    ("It went up.", "Suspicion went up."),
    ("you were right.", "the evidence is on your side."),
    ("Okay, hands down.", "Hands down."),
]
# 2. slide-description cues that still described the old dark deck (notes only)
CUES = [
    ("(Slide 2: research question, three promises, roadmap with speaker names)",
     "(Slide 2: research question and three promise folders. The roadmap and ground rule come in on the next click.)"),
    ('(Slide 4: three icons (Money · Favours · Hospitality) with arrows into "Power elite".',
     '(Slide 4: three pinned notes (Money · Favours · Hospitality) above a "Power elite" strip.'),
    ("(Slide 8: dark background, one line:", "(Slide 8: plain paper, one line:"),
    ("(the slide fades to black, mirroring Slide 1. Step to the centre.)", "(the slide fades to black. Step to the centre.)"),
]
# 3. optional cuts, wrapped in ⟦ ⟧. Each must stay grammatical when removed.
CUTS = [
    " Yet his files have since shaken governments in the US, Britain and Norway.",
    " I'll cover who he knew. [S2] shows how access became protection. [S3] covers who paid, and who answered. And [S4] looks at public trust and brings it together.",
    "It's like a VIP wristband. Once a few important people let you in, every bouncer waves you through. ",
    "Epstein hires a legal dream team, including Ken Starr, the man who investigated President Clinton. ",
    " They were up against a billionaire, private investigators, famous friends, and a justice system that made a deal behind their backs.",
    "In today's Congress, you can't get 427 people to agree on what day it is.",
    "Which government moved hardest against its own powerful people? Hands up for Britain… Norway… the United States. Hands down.",
    " So if you picked Britain or Norway, the evidence is on your side.",
    "At the start, [S1] asked whether the law treats everyone the same. I won't ask you to raise your hand. Just answer it in your head.",
]
NOTE_CUTS = [  # same cuts as they are written in the notes (stage directions differ)
    " Yet his files have since shaken governments in the US, Britain and Norway.",
    CUTS[1].replace(" I'll cover", " I'll cover"),
    CUTS[2], CUTS[3], CUTS[4], CUTS[5],
    "Which government moved hardest against its own powerful people? Hands up for Britain… Norway… the United States.\" (Raise your own hand briefly for each option. About 2 seconds each.) \"Hands down.",
    CUTS[7],
    "At the start, [S1] asked whether the law treats everyone the same. [BEAT] I won't ask you to raise your hand. Just answer it in your head.",
]


def apply(text, pairs, where, required=True):
    for a, b in pairs:
        n = text.count(a)
        if required:
            assert n == 1, f"{where}: {n}x {a[:60]}"
        text = text.replace(a, b)
    return text


def wrap(text, items, where):
    for c in items:
        assert text.count(c) == 1, f"{where}: cut not found once: {c[:60]}"
        text = text.replace(c, "⟦" + c + "⟧")
    return text


# ---------------- memorisation doc ----------------
mem = apply(mem, [p for p in FIX if "[BEAT]" not in p[0]], "mem")
mem = mem.replace("So: who did he know?\n\nA striking", "So: who did he know?\n\nA striking")
mem = wrap(mem, CUTS, "mem")
# S4's quick-vote opener goes with the vote cut
mem = mem.replace("Quick vote. The same files hit Britain, Norway and the United States. ⟦Which",
                  "⟦Quick vote.⟧ The same files hit Britain, Norway and the United States. ⟦Which")

GUIDE = """## Optional cuts (highlighted in yellow)

Everything highlighted can be dropped **without breaking the sentence around it**. Only cut if your timed run is over 3:30. Cut in this order:

| # | Who | Cut | Saves |
|-----|-------|--------------------------------------------|---------|
| 1 | S1 | The roadmap sentence ("I'll cover who he knew…"). The slide already shows it. | ~10 s |
| 2 | S1 | "Yet his files have since shaken governments…". S4 covers the countries. | ~5 s |
| 3 | S2 | The Ken Starr sentence. Still visible on the slide. | ~7 s |
| 4 | S3 | "They were up against a billionaire…" | ~9 s |
| 5 | S2 | The VIP wristband analogy. "Reputation laundering" stays. | ~8 s |
| 6 | S3 | The "what day it is" joke | ~7 s |
| 7 | S4 | The silent question at the very end ("At the start, [S1] asked…") | ~15 s |
| 8 | S4 | The country hands-vote (keep "The same files hit Britain, Norway and the United States.") | ~25 s |

Cuts 1–4 lose no content. Cuts 5–6 lose a little colour. Cuts 7–8 remove S4's interaction, so use them only as a last resort. All eight together save about **1 min 25 s**.
"""
first = mem.index("# Speaker 1")
mem = mem[:first] + GUIDE + "\n" + mem[first:]


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def hl(m):
    return ('`<w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t xml:space="preserve">'
            + esc(m.group(1)) + "</w:t></w:r>`{=openxml}")


mem_hl = re.sub(r"⟦(.*?)⟧", hl, mem, flags=re.S)
open(f"{REPO}/POL101_Memorise_FINAL.md", "w").write(re.sub(r"(\S)⟦ ", r"\1 ⟦", mem).replace("⟦", "==").replace("⟧", "=="))

os.chdir(f"{SP}/docx")
PB = '\n```{=openxml}\n<w:p><w:r><w:br w:type="page"/></w:r></w:p>\n```\n'
parts = mem_hl.split("\n# ")
body = parts[0] + "".join(PB + "\n# " + p for p in parts[1:])
meta = ('---\ntitle: "Access, Protection, Reckoning"\nsubtitle: "Final memorisation text · 15-minute version"\n'
        'author: "POL 101 · Four Musketeers · Replace [S1]–[S4] with names"\n---\n\n')
open("final_mem.md", "w").write(meta + body.lstrip("\n"))
subprocess.run(["pandoc", "final_mem.md", "-f", "markdown+raw_attribute", "-o", "final_mem.docx", "--reference-doc=ref2.docx"], check=True)
if os.path.exists("fx"):
    shutil.rmtree("fx")
zipfile.ZipFile("final_mem.docx").extractall("fx")
st = open("fx/word/styles.xml").read()
for sid in ("BodyText", "FirstParagraph"):
    st = re.sub(r'(<w:style [^>]*w:styleId="%s"[^>]*>.*?<w:pPr>.*?)<w:spacing[^>]*/>' % sid,
                r'\1<w:spacing w:before="0" w:after="200" w:line="360" w:lineRule="auto" />', st, count=1, flags=re.S)
open("fx/word/styles.xml", "w").write(st)
out = f"{REPO}/POL101_Group4_Memorise_FINAL.docx"
if os.path.exists(out):
    os.remove(out)
subprocess.run(f"cd fx && zip -qXr {out} .", shell=True, check=True)

# ---------------- speaker notes ----------------
joined = "\n<<<SLIDE>>>\n".join(notes[str(k)] for k in range(1, 17))
joined = apply(joined, [p for p in FIX if not (p[0].startswith("Here's") and "[BEAT]" not in p[0])], "notes")
joined = apply(joined, CUES, "notes")
joined = wrap(joined, NOTE_CUTS, "notes")
joined = re.sub(r"(\S)⟦ ", r"\1 ⟦", joined).replace("⟦ ", "⟦")
joined = joined.replace("⟦", "[✂ OPTIONAL CUT: ").replace("⟧", " ✂]")
joined = joined.replace('S4: "Quick vote. The same files', 'S4: "[✂ OPTIONAL CUT: Quick vote. ✂] The same files')
# the fallback lines after the vote go with the vote
joined = joined.replace('Then one line: (most hands', '[✂ cut with the vote ✂] Then one line: (most hands')
new = joined.split("\n<<<SLIDE>>>\n")
assert len(new) == 16
legend = "✂ = optional cut. Only drop these if your timed run is over 3:30.\n"
json.dump({str(i + 1): (legend + t if i in (0, 3, 7, 10) else t) for i, t in enumerate(new)},
          open(f"{SP}/deck/notes.json", "w"), ensure_ascii=False, indent=1)
print("ok")
