#!/usr/bin/env python3
"""Ikoner för Känslokortet: ett runt pratbubbls-hjärta på appens gröna botten.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

ACCENT = (46, 125, 110)
PAPER = (251, 247, 239)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACCENT)
    d = ImageDraw.Draw(im)
    m = int(S * 0.24) if not maskable else int(S * 0.30)
    box = [m, m, S - m, S - m]
    # pratbubbla i papper med svans
    d.rounded_rectangle(box, radius=int(S * 0.14), fill=PAPER)
    d.polygon([(S * 0.38, S - m - 2), (S * 0.36, S * 0.92), (S * 0.56, S - m - 2)], fill=PAPER)
    # hjärta i mitten
    cx, cy, r = S / 2, S / 2 - S * 0.02, S * 0.15
    d.ellipse([cx - r, cy - r * 0.9, cx, cy + r * 0.1], fill=ACCENT)
    d.ellipse([cx, cy - r * 0.9, cx + r, cy + r * 0.1], fill=ACCENT)
    d.polygon([(cx - r * 0.98, cy - r * 0.05), (cx + r * 0.98, cy - r * 0.05), (cx, cy + r * 1.1)], fill=ACCENT)
    im = im.resize((size, size), Image.LANCZOS)
    return im


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), ACCENT)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
