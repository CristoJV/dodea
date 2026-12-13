"""Build the Dodea font from outlines/ with uv run --locked python build_font.py.

The stroked SVGs in glyphs/ are used by the paper. Keep their filled counterparts
in outlines/ in sync when changing a glyph.
"""

import argparse
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.misc.timeTools import timestampSinceEpoch
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import SVGPath


TYPOGRAPHY = Path(__file__).resolve().parent
WEB_FONT = TYPOGRAPHY.parent / "src" / "assets" / "fonts" / "dodea.woff2"
DIGITS = "0123456789AB"
BASELINE = 800
ADVANCE_WIDTH = 700


def missing_glyph():
    pen = TTGlyphPen(None)
    for contour in (
        [(120, 100), (120, 700), (580, 700), (580, 100)],
        [(165, 145), (535, 145), (535, 655), (165, 655)],
    ):
        pen.moveTo(contour[0])
        for point in contour[1:]:
            pen.lineTo(point)
        pen.closePath()
    return pen.glyph()


def build_font(output: Path) -> None:
    glyphs = {".notdef": missing_glyph(), "space": TTGlyphPen(None).glyph()}
    cmap = {ord(" "): "space"}

    for value, digit in enumerate(DIGITS):
        name = f"dodea{value:02}"
        pen = TTGlyphPen(None)
        outline = TYPOGRAPHY / "outlines" / f"{value:02}.svg"
        # SVG y increases downward. TrueType y increases above the baseline.
        svg = SVGPath(outline, transform=(1, 0, 0, -1, 0, BASELINE))
        svg.draw(Cu2QuPen(pen, 1, reverse_direction=True))
        glyphs[name] = pen.glyph()
        cmap[ord(digit)] = cmap[0xE000 + value] = name

    font = FontBuilder(1000, isTTF=True)
    font.setupGlyphOrder(list(glyphs))
    font.setupCharacterMap(cmap)
    font.setupGlyf(glyphs)
    metrics = {
        name: (ADVANCE_WIDTH, glyph.xMin)
        for name, glyph in glyphs.items()
        if name != "space"
    }
    metrics["space"] = (350, 0)
    font.setupHorizontalMetrics(metrics)
    font.setupHorizontalHeader(ascent=800, descent=-200)
    font.setupNameTable({
        "familyName": "Dodea Profesional",
        "styleName": "Regular",
        "fullName": "Dodea Profesional Regular",
        "psName": "DodeaProfesional-Regular",
        "uniqueFontIdentifier": "DodeaProfesional-Regular-0.4",
        "version": "Version 0.4",
    })
    font.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800, usWinDescent=200)
    font.setupPost()
    font.font.recalcTimestamp = False
    font.font["head"].created = font.font["head"].modified = timestampSinceEpoch(0)
    font.font.flavor = "woff2" if output.suffix == ".woff2" else None
    output.parent.mkdir(parents=True, exist_ok=True)
    font.save(output)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=WEB_FONT, help="Output path (.woff2 or .ttf)")
    args = parser.parse_args()
    if args.output.suffix not in {".woff2", ".ttf"}:
        parser.error("--output must end in .woff2 or .ttf")
    build_font(args.output)


if __name__ == "__main__":
    main()
