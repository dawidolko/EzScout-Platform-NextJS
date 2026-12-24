"""Cuts the text font of the site out of Libre Franklin (SIL OFL 1.1).

Usage: python3 scripts/fonts.py path/to/LibreFranklin[wght].ttf
Needs fonttools and brotli. Besley, the font of the headings, was cut in the same way.
"""
import sys
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

LETTERS = "".join(map(chr, range(0x20, 0x7F))) + (
    "\u00a0§©«°±²·»×½éÓóĄąĆćĘęŁłŃńŚśŹźŻż–—‘’“”„…\u202f−←↑→↓≈≤≥"
)
font = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": (400, 750)})
options = Options()
options.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark"]
options.flavor = "woff2"
cutter = Subsetter(options)
cutter.populate(text=LETTERS)
cutter.subset(font)
font.flavor = "woff2"
font.save("src/fonts/franklin-subset.woff2")
