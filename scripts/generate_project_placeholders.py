from PIL import Image, ImageDraw, ImageFont
import math
import os

FONT_DIR = "/mnt/skills/examples/canvas-design/canvas-fonts"
DISPLAY_FONT = os.path.join(FONT_DIR, "BricolageGrotesque-Bold.ttf")

OUT_DIR = "public/images/projects"
os.makedirs(OUT_DIR, exist_ok=True)

W, H = 1200, 750

BASE = (250, 248, 243)
INK_MUTED = (140, 138, 145)
GRID_LINE = (23, 23, 27, 12)

ACCENTS = {
    "indigo": ((55, 51, 255), (107, 104, 255)),
    "violet": ((139, 92, 246), (183, 156, 250)),
    "coral": ((255, 90, 54), (255, 146, 112)),
}

PROJECTS = [
    {"file": "clinicmanagement.png", "monogram": "CM", "accent": "indigo"},
    {"file": "inventorymanagement.png", "monogram": "IM", "accent": "violet"},
    {"file": "vantaacademic.png", "monogram": "VA", "accent": "coral"},
    {"file": "talentbridge.png", "monogram": "TB", "accent": "indigo"},
    {"file": "techblitz.png", "monogram": "TZ", "accent": "violet"},
    {"file": "freshstart.png", "monogram": "FS", "accent": "coral"},
]


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make_diagonal_gradient(size, c1, c2):
    w, h = size
    base = Image.new("RGB", (w, h))
    px = base.load()
    max_d = w + h
    for y in range(h):
        for x in range(0, w, 2):
            t = (x + y) / max_d
            color = lerp(c1, c2, t)
            px[x, y] = color
            if x + 1 < w:
                px[x + 1, y] = color
    return base


def draw_grid(draw, w, h, spacing=24):
    for x in range(0, w, spacing):
        draw.line([(x, 0), (x, h)], fill=GRID_LINE, width=1)
    for y in range(0, h, spacing):
        draw.line([(0, y), (w, y)], fill=GRID_LINE, width=1)


def draw_gradient_text(canvas, text, font, center, c1, c2):
    mask = Image.new("L", canvas.size, 0)
    mdraw = ImageDraw.Draw(mask)
    bbox = mdraw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pos = (center[0] - tw / 2 - bbox[0], center[1] - th / 2 - bbox[1])
    mdraw.text(pos, text, font=font, fill=255)

    grad = make_diagonal_gradient(canvas.size, c1, c2)
    canvas.paste(grad, (0, 0), mask)


def generate(project):
    accent_from, accent_to = ACCENTS[project["accent"]]

    canvas = Image.new("RGB", (W, H), BASE)

    wash = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    wash_grad = make_diagonal_gradient((W, H), accent_from, accent_to).convert("RGBA")
    wash_alpha = Image.new("L", (W, H), 0)
    adraw = ImageDraw.Draw(wash_alpha)
    for y in range(H):
        t = y / H
        alpha = int(18 - 10 * t)
        adraw.line([(0, y), (W, y)], fill=max(alpha, 4))
    wash_grad.putalpha(wash_alpha)
    canvas = Image.alpha_composite(canvas.convert("RGBA"), wash_grad).convert("RGB")

    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    draw_grid(odraw, W, H, spacing=26)
    canvas = Image.alpha_composite(canvas.convert("RGBA"), overlay).convert("RGB")

    display_font = ImageFont.truetype(DISPLAY_FONT, 220)
    draw_gradient_text(canvas, project["monogram"], display_font, (W / 2, H / 2), accent_from, accent_to)

    path = os.path.join(OUT_DIR, project["file"])
    canvas.save(path, "PNG", optimize=True)
    print(f"generated {path}  ({canvas.size[0]}x{canvas.size[1]})")


for project in PROJECTS:
    generate(project)
