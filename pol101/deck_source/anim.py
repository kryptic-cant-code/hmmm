"""Add on-click Fade entrance animations and a Fade slide transition to a pptxgenjs deck.

Any shape or picture whose name starts with "b<k>_" appears on click k of its slide;
"x<k>_" fades out on click k.
Everything that shares a k appears together (first one "on click", the rest "with previous").
Usage: python3 anim.py in.pptx out.pptx
"""
import re, sys, zipfile
from lxml import etree

NS = {"p": "http://schemas.openxmlformats.org/presentationml/2006/main",
      "a": "http://schemas.openxmlformats.org/drawingml/2006/main"}

src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED)
report = {}
morphs = set()

for item in zin.infolist():
    data = zin.read(item.filename)
    if re.match(r"ppt/slides/slide\d+\.xml$", item.filename):
        root = etree.fromstring(data)
        builds = {}
        for c in root.iter("{%s}cNvPr" % NS["p"]):
            m = re.match(r"([bx])(\d+)_", c.get("name", ""))
            if not m:
                continue
            owner = c.getparent().getparent()  # nvSpPr / nvPicPr -> sp / pic
            kind = etree.QName(owner).localname
            builds.setdefault(int(m.group(2)), []).append((c.get("id"), kind, c.get("name"), m.group(1)))
        xml = data.decode("utf-8")
        trans = '<p:transition spd="med"><p:fade/></p:transition>'
        # Slides with "!!"-named objects use Morph (PowerPoint 2019/365); older apps fall back to a fade.
        if any(c.get("name", "").startswith("!!") for c in root.iter("{%s}cNvPr" % NS["p"])):
            trans = ('<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">'
                     '<mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">'
                     '<p:transition xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" spd="slow" p14:dur="1100">'
                     '<p159:morph option="byObject"/></p:transition></mc:Choice>'
                     '<mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')
        timing = ""
        if builds:
            nid = [2]
            def new():
                nid[0] += 1
                return nid[0]
            clicks = []
            bld = []
            for k in sorted(builds):
                effects = []
                for i, (spid, kind, nm, mode) in enumerate(sorted(builds[k], key=lambda t: t[3] == "x")):
                    node = "clickEffect" if i == 0 else "withEffect"
                    grp = ' grpId="0"' if kind == "sp" else ""
                    if kind == "sp":
                        bld.append(f'<p:bldP spid="{spid}" grpId="0" animBg="1"/>')
                    if mode == "x":
                        effects.append(
                            f'<p:par><p:cTn id="{new()}" presetID="10" presetClass="exit" presetSubtype="0" fill="hold" nodeType="{node}">'
                            f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
                            f'<p:animEffect transition="out" filter="fade"><p:cBhvr><p:cTn id="{new()}" dur="400"/>'
                            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
                            f'<p:set><p:cBhvr><p:cTn id="{new()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="399"/></p:stCondLst></p:cTn>'
                            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
                            f'<p:to><p:strVal val="hidden"/></p:to></p:set></p:childTnLst></p:cTn></p:par>')
                        continue
                    effects.append(
                        f'<p:par><p:cTn id="{new()}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold"{grp} nodeType="{node}">'
                        f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
                        f'<p:set><p:cBhvr><p:cTn id="{new()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
                        f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
                        f'<p:to><p:strVal val="visible"/></p:to></p:set>'
                        f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{new()}" dur="{1000 if "fade_to_black" in nm else 400}"/>'
                        f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
                        f'</p:childTnLst></p:cTn></p:par>')
                outer, inner = new(), new()
                clicks.append(
                    f'<p:par><p:cTn id="{outer}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>'
                    f'<p:par><p:cTn id="{inner}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
                    + "".join(effects) +
                    '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>')
            timing = (
                '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
                '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
                + "".join(clicks) +
                '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
                '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
                '</p:childTnLst></p:cTn></p:par></p:tnLst>'
                + (f'<p:bldLst>{"".join(bld)}</p:bldLst>' if bld else "") +
                '</p:timing>')
        assert "<p:timing" not in xml and "<p:transition" not in xml
        anchor = "</p:clrMapOvr>"
        assert xml.count(anchor) == 1, item.filename
        xml = xml.replace(anchor, anchor + trans + timing)
        data = xml.encode("utf-8")
        n = int(re.search(r"(\d+)", item.filename.split("/")[-1]).group(1))
        if "p159:morph" in trans:
            morphs.add(n)
        report[n] = {k: len(v) for k, v in sorted(builds.items())}
    zout.writestr(item, data)
zout.close()
for n in sorted(report):
    print(f"slide {n:2d}: {len(report[n])} click(s)", report[n] if report[n] else "", "MORPH" if n in morphs else "")
