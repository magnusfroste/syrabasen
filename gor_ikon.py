#!/usr/bin/env python3
"""Ikoner för Syrabasen: en pH-remsa med tre färgblock på mörkblå botten. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BLA = (43, 110, 140)
PAPER = (251, 247, 239)
ROD = (192, 57, 43)
GRON = (127, 176, 105)
LJUS = (127, 182, 207)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLA)
    d = ImageDraw.Draw(im)
    # pH-remsa: vit rundad stapel med tre färgblock
    w = int(S * 0.30)
    h = int(S * 0.62)
    x = (S - w) // 2
    y = (S - h) // 2
    d.rounded_rectangle([x, y, x + w, y + h], radius=int(S * 0.07), fill=PAPER)
    block = h // 3
    d.rounded_rectangle([x, y, x + w, y + block], radius=int(S * 0.06), fill=ROD)
    d.rectangle([x, y + block // 2, x + w, y + block * 2], fill=GRON)
    d.rounded_rectangle([x, y + block * 2, x + w, y + h], radius=int(S * 0.06), fill=LJUS)
    d.rectangle([x, y + block // 2, x + w, y + block * 2], fill=GRON)
    # droppe till höger om remsan
    dx = x + w + int(S * 0.11)
    dy = y + int(h * 0.28)
    r = int(S * 0.07)
    d.ellipse([dx - r, dy - r, dx + r, dy + r], fill=PAPER)
    d.polygon([(dx - r, dy), (dx, dy - int(r * 2.1)), (dx + r, dy)], fill=PAPER)
    if not maskable:
        rq = int(S * 0.05)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), BLA)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
