import os
import math
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "flags")
os.makedirs(OUT, exist_ok=True)

SCALE = 4
W, H = 160 * SCALE, 108 * SCALE


def finalize_flag(img, out_path):
    small = img.resize((160, 108), Image.Resampling.LANCZOS)
    draw = ImageDraw.Draw(small, "RGBA")
    draw.rectangle([0, 0, 159, 107], outline=(203, 213, 225, 140), width=1)
    small.save(out_path, "PNG", optimize=True)


def make_indonesia():
    img = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, H // 2], fill=(206, 17, 38, 255))
    d.rectangle([0, H // 2, W, H], fill=(255, 255, 255, 255))
    finalize_flag(img, os.path.join(OUT, "id.png"))


def make_peru():
    img = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    d = ImageDraw.Draw(img)
    third = W // 3
    d.rectangle([0, 0, third, H], fill=(217, 16, 35, 255))
    d.rectangle([third, 0, 2 * third, H], fill=(255, 255, 255, 255))
    d.rectangle([2 * third, 0, W, H], fill=(217, 16, 35, 255))
    finalize_flag(img, os.path.join(OUT, "pe.png"))


def make_tanzania():
    img = Image.new("RGBA", (W, H), (30, 181, 58, 255))
    d = ImageDraw.Draw(img)
    d.polygon([(0, H), (W, 0), (W, H)], fill=(0, 163, 221, 255))
    yw = int(0.36 * H)
    d.line([(0, H), (W, 0)], fill=(252, 209, 22, 255), width=yw)
    bw = int(0.26 * H)
    d.line([(0, H), (W, 0)], fill=(0, 0, 0, 255), width=bw)
    finalize_flag(img, os.path.join(OUT, "tz.png"))


def make_morocco():
    img = Image.new("RGBA", (W, H), (193, 39, 45, 255))
    d = ImageDraw.Draw(img)
    cx, cy = W / 2.0, H / 2.0
    R = H * 0.25
    pts = []
    for i in range(5):
        angle = math.radians(-90 + i * 72)
        pts.append((cx + R * math.cos(angle), cy + R * math.sin(angle)))
    order = [0, 2, 4, 1, 3, 0]
    stroke_w = int(H * 0.036)
    for idx in range(5):
        p1 = pts[order[idx]]
        p2 = pts[order[idx + 1]]
        d.line([p1, p2], fill=(0, 98, 51, 255), width=stroke_w)
        r_cap = stroke_w / 2.0
        d.ellipse(
            [p1[0] - r_cap, p1[1] - r_cap, p1[0] + r_cap, p1[1] + r_cap],
            fill=(0, 98, 51, 255),
        )
    finalize_flag(img, os.path.join(OUT, "ma.png"))


def make_zambia():
    img = Image.new("RGBA", (W, H), (25, 138, 0, 255))
    d = ImageDraw.Draw(img)
    block_x0 = int(W * 0.65)
    block_y0 = int(H * 0.42)
    sw = (W - block_x0) // 3
    d.rectangle([block_x0, block_y0, block_x0 + sw, H], fill=(222, 32, 16, 255))
    d.rectangle([block_x0 + sw, block_y0, block_x0 + 2 * sw, H], fill=(0, 0, 0, 255))
    d.rectangle([block_x0 + 2 * sw, block_y0, W, H], fill=(239, 125, 0, 255))

    ex = block_x0 + (W - block_x0) * 0.5
    ey = int(H * 0.25)
    eagle_color = (239, 125, 0, 255)
    left_wing = [
        (ex, ey),
        (ex - W * 0.13, ey - H * 0.11),
        (ex - W * 0.11, ey - H * 0.02),
        (ex - W * 0.08, ey + H * 0.03),
        (ex - W * 0.02, ey + H * 0.04),
    ]
    right_wing = [
        (ex, ey),
        (ex + W * 0.13, ey - H * 0.11),
        (ex + W * 0.11, ey - H * 0.02),
        (ex + W * 0.08, ey + H * 0.03),
        (ex + W * 0.02, ey + H * 0.04),
    ]
    d.polygon(left_wing, fill=eagle_color)
    d.polygon(right_wing, fill=eagle_color)
    d.ellipse(
        [ex - W * 0.018, ey - H * 0.04, ex + W * 0.018, ey + H * 0.07],
        fill=eagle_color,
    )
    d.polygon(
        [
            (ex - W * 0.022, ey + H * 0.09),
            (ex + W * 0.022, ey + H * 0.09),
            (ex, ey + H * 0.04),
        ],
        fill=eagle_color,
    )
    finalize_flag(img, os.path.join(OUT, "zm.png"))


def make_oman():
    img = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    d = ImageDraw.Draw(img)
    hoist_w = int(W * 0.26)
    third_h = H // 3
    d.rectangle([hoist_w, 0, W, third_h], fill=(255, 255, 255, 255))
    d.rectangle([hoist_w, third_h, W, 2 * third_h], fill=(219, 22, 27, 255))
    d.rectangle([hoist_w, 2 * third_h, W, H], fill=(0, 128, 0, 255))
    d.rectangle([0, 0, hoist_w, H], fill=(219, 22, 27, 255))

    cx = hoist_w * 0.5
    cy = third_h * 0.52
    r = hoist_w * 0.30
    sw = max(2, int(SCALE * 1.4))
    white = (255, 255, 255, 255)
    d.line([(cx - r, cy - r * 0.8), (cx + r, cy + r * 0.8)], fill=white, width=sw)
    d.line([(cx + r, cy - r * 0.8), (cx - r, cy + r * 0.8)], fill=white, width=sw)
    d.line([(cx, cy - r * 0.95), (cx, cy + r * 0.45)], fill=white, width=int(sw * 1.5))
    d.line(
        [(cx - r * 0.35, cy - r * 0.55), (cx + r * 0.35, cy - r * 0.55)],
        fill=white,
        width=sw,
    )
    d.arc(
        [cx - r * 0.15, cy + r * 0.15, cx + r * 0.65, cy + r * 0.85],
        start=90,
        end=230,
        fill=white,
        width=int(sw * 1.4),
    )
    d.ellipse(
        [cx - r * 0.45, cy - r * 0.25, cx + r * 0.45, cy + r * 0.35],
        outline=white,
        width=max(1, sw // 2),
    )
    finalize_flag(img, os.path.join(OUT, "om.png"))


make_indonesia()
make_peru()
make_tanzania()
make_morocco()
make_zambia()
make_oman()

print("Generated flags:", sorted(os.listdir(OUT)))
