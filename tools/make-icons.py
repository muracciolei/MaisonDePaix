"""Genera los íconos PWA de MaisonLingo (diseño original, sin assets externos)."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "icons"
OUT.mkdir(exist_ok=True)

BLUE = "#1cb0f6"
BLUE_DARK = "#0d8fcf"
CREAM = "#ffffff"
INK = "#37474f"
ORANGE = "#ff9600"
RED = "#ef5350"


def rounded(draw, box, radius, fill):
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def mascot(size, maskable=False):
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Fondo. En maskable, el color llega hasta los bordes y el dibujo es más chico.
    if not maskable:
        rounded(d, (0, 0, s - 1, s - 1), int(s * 0.22), BLUE)
    else:
        d.rectangle((0, 0, s - 1, s - 1), fill=BLUE)
    d.ellipse((s * 0.10, s * 0.72, s * 0.90, s * 1.24), fill=BLUE_DARK)

    k = 0.78 if maskable else 1.0
    cx = s / 2

    # Orejas / copetes.
    for sign in (-1, 1):
        x = cx + sign * s * 0.19 * k
        d.polygon(
            [
                (x - s * 0.075 * k, s * (0.34 if maskable else 0.26) * k + s * 0.06),
                (x, s * 0.12 * k + s * 0.06),
                (x + s * 0.075 * k, s * (0.34 if maskable else 0.26) * k + s * 0.06),
            ],
            fill=CREAM,
        )

    # Cara blanca con forma de gorda simpática.
    face_top = s * (0.26 * k + 0.05)
    face_bottom = s * (0.79 * k + 0.05)
    d.ellipse((cx - s * 0.31 * k, face_top, cx + s * 0.31 * k, face_bottom), fill=CREAM)

    # Ojos.
    eye_y = s * (0.44 * k + 0.05)
    for sign in (-1, 1):
        ex = cx + sign * s * 0.125 * k
        d.ellipse((ex - s * 0.062 * k, eye_y - s * 0.075 * k,
                   ex + s * 0.062 * k, eye_y + s * 0.075 * k), fill=INK)
        d.ellipse((ex - s * 0.022 * k, eye_y - s * 0.042 * k,
                   ex - s * 0.002 * k, eye_y - s * 0.012 * k), fill=CREAM)

    # Pico naranja.
    pico_y = s * (0.58 * k + 0.05)
    d.polygon([
        (cx - s * 0.07 * k, pico_y),
        (cx + s * 0.07 * k, pico_y),
        (cx, pico_y + s * 0.11 * k),
    ], fill=ORANGE)
    d.polygon([
        (cx - s * 0.07 * k, pico_y),
        (cx + s * 0.07 * k, pico_y),
        (cx, pico_y + s * 0.055 * k),
    ], fill="#ffb740")

    # Mejillas y banda tricolor francesa (detalle, no texto).
    d.ellipse((cx - s * 0.245 * k, pico_y + s * 0.01 * k,
               cx - s * 0.185 * k, pico_y + s * 0.07 * k), fill="#ffccbc")
    d.ellipse((cx + s * 0.185 * k, pico_y + s * 0.01 * k,
               cx + s * 0.245 * k, pico_y + s * 0.07 * k), fill="#ffccbc")

    band_y = s * (0.735 * k + 0.03)
    band_w = s * 0.15 * k
    band_h = s * 0.024 * k
    for i, color in enumerate(("#1cb0f6", CREAM, "#ef5350")):
        x0 = cx - band_w / 2 + i * band_w / 3
        d.rectangle((x0, band_y, x0 + band_w / 3, band_y + band_h), fill=color,
                    outline=BLUE_DARK if color == CREAM else None, width=max(1, s // 400))

    return img.resize((size, size), Image.Resampling.LANCZOS)


for name, size, maskable in [
    ("icon-192.png", 192, False),
    ("icon-512.png", 512, False),
    ("icon-maskable-192.png", 192, True),
    ("icon-maskable-512.png", 512, True),
    ("apple-touch-icon.png", 180, False),
]:
    mascot(size, maskable).save(OUT / name, optimize=True)

print("Íconos generados en", OUT)
