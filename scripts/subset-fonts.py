"""Run from project root with the path to gensen-font/otf/TW as argument."""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.ttLib import TTFont

src = Path("src")
out = Path("src/assets/fonts/gensen")
out.mkdir(parents=True, exist_ok=True)
base = set(range(32, 127))
extra = set()
for path in src.rglob("*"):
    if path.suffix in {".tsx", ".ts", ".json"}:
        target = extra if "records" in path.parts else base
        target.update(map(ord, path.read_text()))
extra -= base

css = []
for weight, suffix in [("400", "R"), ("500 600", "M"), ("700 800", "B"), ("900", "H")]:
    for group, codes in [("ui", base), ("travel", extra)]:
        if group == "travel" and suffix == "H":
            continue
        font = TTFont(Path(sys.argv[1]) / f"GenSenRounded2TW-{suffix}.otf")
        points = sorted(codes.intersection(font.getBestCmap()))
        options = subset.Options()
        options.layout_features = ["kern", "liga"]
        builder = subset.Subsetter(options)
        builder.populate(unicodes=points)
        builder.subset(font)
        font.flavor = "woff2"
        filename = f"{group}-{suffix}.woff2"
        font.save(out / filename)
        ranges = ",".join(f"U+{n:X}" for n in points)
        css.append(f"""@font-face {{
  font-family: 'GenSen TW';
  font-weight: {weight};
  font-display: swap;
  src: url('./{filename}') format('woff2');
  unicode-range: {ranges};
}}
""")
(out / "fonts.css").write_text("\n".join(css))
