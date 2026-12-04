"""
M/S Natsol Consultant — Automated Client Logo Fetcher & Normalizer
==================================================================
Fetches official logos for all 37 clients listed in Natsol Consultant's profile
using a 3-tier pipeline:
  1. Direct website scrape (apple-touch-icon, og:image, header <img> logo)
  2. High-res domain favicon fallback (Google S2 / DuckDuckGo 256px PNG)
  3. Clean uniform typographic monogram PNG fallback for local/private entities
     without a public web logo, so every client card has a valid .png file.

Usage:
  pip install requests beautifulsoup4 pillow
  python fetch_client_logos.py

Outputs:
  - client-logos/<slug>.png   (240x120px normalized PNGs with transparent/clean canvas)
  - client-logos/manifest.json (Ready-to-use JSON mapping client names -> logo paths)
"""

import io
import json
import os
import re
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from PIL import Image, ImageDraw, ImageFont

OUTPUT_DIR = "client-logos"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    )
}

# All 37 clients from Natsol Consultant Profile (Pages 9-10) with verified domains where available
CLIENTS = [
    {"name": "BMW Industries Limited", "domain": "bmwindia.co.in", "category": "india"},
    {"name": "Society for Exploration & Testing", "domain": "", "category": "india"},
    {"name": "Jai Balaji Group of Industries", "domain": "jaibalajigroup.com", "category": "india"},
    {"name": "SRK Mining Services (India) Pvt. Ltd.", "domain": "srk.com", "category": "india"},
    {"name": "Supersmelt Ferro Alloys Pvt. Ltd.", "domain": "supersmelt.com", "category": "india"},
    {"name": "Orion Ispat Ltd.", "domain": "supersmelt.com", "category": "india"},
    {"name": "East India Spinning Pvt. Ltd.", "domain": "", "category": "india"},
    {"name": "SRMB Udyog Ltd.", "domain": "srmbsteel.com", "category": "india"},
    {"name": "Tycoons Industries Pvt. Ltd.", "domain": "", "category": "india"},
    {"name": "Poly Trade Pvt Ltd.", "domain": "", "category": "india"},
    {"name": "Zoom Developers Pvt. Ltd.", "domain": "", "category": "india"},
    {"name": "Gulf Business Development LLC, Muscat, Oman", "domain": "", "category": "intl"},
    {"name": "PT. Teledata Energy Services, Indonesia", "domain": "", "category": "intl"},
    {"name": "PT. Balaji Minerals Indonesia", "domain": "", "category": "intl"},
    {"name": "Black Gold, Indonesia", "domain": "", "category": "intl"},
    {"name": "Pioneer Group of Industries", "domain": "", "category": "india"},
    {"name": "Kyori Oremin Limited", "domain": "kyori.in", "category": "india"},
    {"name": "M/s Hari Om Minerals", "domain": "", "category": "india"},
    {"name": "Department of Metallurgical Engineering, J.U", "domain": "jadavpuruniversity.in", "category": "govt"},
    {"name": "Outlook Dealcom Pvt. Ltd.", "domain": "", "category": "india"},
    {"name": "CDE Asia", "domain": "cdeasia.com", "category": "india"},
    {"name": "Gaia Mining Corporation, Morocco", "domain": "", "category": "intl"},
    {"name": "Ali Resources Corporation, Morocco", "domain": "", "category": "intl"},
    {"name": "Africa Geophysical Services Ltd, Tanzania", "domain": "", "category": "intl"},
    {"name": "Amanda Asuncion, Peru", "domain": "", "category": "intl"},
    {"name": "M/s Kalkons", "domain": "", "category": "india"},
    {"name": "Mining & Geology Department, Govt. of Meghalaya", "domain": "megdmg.gov.in", "category": "govt"},
    {"name": "Laxmi Enterprises, Jharkhand", "domain": "", "category": "india"},
    {"name": "Global Lab, Kolkata", "domain": "", "category": "india"},
    {"name": "West Bengal Mineral Development and Trading Corporation Limited", "domain": "wbmdtc.com", "category": "govt"},
    {"name": "Maa Tara TPH Minerals, West Bengal", "domain": "", "category": "india"},
    {"name": "Public Health Engineering Department, Govt. of West Bengal", "domain": "wbphed.gov.in", "category": "govt"},
    {"name": "SP Mines and Minerals", "domain": "", "category": "india"},
    {"name": "Rajashree Minerals", "domain": "", "category": "india"},
    {"name": "Classic", "domain": "", "category": "india"},
    {"name": "Roa Mining Corporation", "domain": "", "category": "india"},
    {"name": "Tristan Mines Pvt. Ltd.", "domain": "", "category": "india"},
]


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug[:60]


def normalize_to_canvas(img_bytes: bytes, out_path: str, canvas_size=(240, 120)) -> bool:
    """Resizes any fetched image cleanly onto a centered transparent 240x120 PNG."""
    try:
        im = Image.open(io.BytesIO(img_bytes)).convert("RGBA")
        if im.width < 24 or im.height < 24:
            return False
        pad_w, pad_h = int(canvas_size[0] * 0.82), int(canvas_size[1] * 0.78)
        im.thumbnail((pad_w, pad_h), Image.Resampling.LANCZOS)
        canvas = Image.new("RGBA", canvas_size, (255, 255, 255, 0))
        x = (canvas_size[0] - im.width) // 2
        y = (canvas_size[1] - im.height) // 2
        canvas.paste(im, (x, y), im)
        canvas.save(out_path, "PNG", optimize=True)
        return True
    except Exception:
        return False


def scrape_homepage_logo(domain: str) -> bytes | None:
    """Scrapes apple-touch-icon, header logo <img>, or og:image from a company domain."""
    if not domain:
        return None
    for scheme in ("https://", "http://"):
        base_url = f"{scheme}{domain}"
        try:
            resp = requests.get(base_url, headers=HEADERS, timeout=10, allow_redirects=True)
            if resp.status_code != 200:
                continue
            soup = BeautifulSoup(resp.text, "html.parser")
            candidates = []

            # 1. Header/navbar <img> tags containing 'logo'
            for img in soup.find_all("img"):
                src = img.get("src") or img.get("data-src") or ""
                alt = " ".join(img.get("alt", "").split()).lower()
                cls = " ".join(img.get("class", [])).lower()
                if any(k in (src.lower() + " " + alt + " " + cls) for k in ("logo", "brand", "emblem")):
                    if not src.lower().endswith(".svg"):
                        candidates.append(urljoin(resp.url, src))

            # 2. Apple touch icons / high-res icons
            for link in soup.find_all("link", rel=True):
                rels = " ".join(link.get("rel", [])).lower()
                href = link.get("href", "")
                if any(k in rels for k in ("apple-touch-icon", "icon")) and href:
                    if not href.lower().endswith(".svg"):
                        candidates.append(urljoin(resp.url, href))

            # 3. OpenGraph image fallback
            og = soup.find("meta", property="og:image")
            if og and og.get("content"):
                candidates.append(urljoin(resp.url, og["content"]))

            for cand_url in candidates:
                try:
                    img_resp = requests.get(cand_url, headers=HEADERS, timeout=8)
                    if img_resp.status_code == 200 and "image" in img_resp.headers.get("Content-Type", ""):
                        return img_resp.content
                except Exception:
                    continue
        except Exception:
            continue
    return None


def fetch_domain_icon(domain: str) -> bytes | None:
    """Fetches high-res domain icon from Google S2 / DuckDuckGo icon services."""
    if not domain:
        return None
    endpoints = [
        f"https://www.google.com/s2/favicons?domain={domain}&sz=256",
        f"https://icons.duckduckgo.com/ip3/{domain}.ico",
    ]
    for url in endpoints:
        try:
            r = requests.get(url, headers=HEADERS, timeout=8)
            if r.status_code == 200 and len(r.content) > 400:
                return r.content
        except Exception:
            continue
    return None


def generate_monogram_badge(name: str, category: str, out_path: str):
    """Generates a clean vector-like monogram PNG for companies without a public web logo."""
    w, h = 240, 120
    palette = {
        "govt": ((194, 89, 26), (255, 244, 237)),     # Burnished Ochre
        "intl": ((13, 110, 110), (240, 253, 250)),    # Deep Mineral Teal
        "india": ((11, 31, 58), (241, 245, 249)),     # Deep Strata Navy
    }
    fg, bg = palette.get(category, ((11, 31, 58), (241, 245, 249)))

    img = Image.new("RGBA", (w, h), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)
    # Rounded pill badge
    draw.rounded_rectangle([16, 18, w - 16, h - 18], radius=14, fill=bg, outline=fg, width=2)

    # Extract up to 3 meaningful initials
    clean = re.sub(r"\b(M/s|Pvt|Ltd|Limited|LLC|PT|Corp|Corporation|of|and|the|Dept|Department)\b\.?", "", name, flags=re.I)
    words = [w_tok for w_tok in re.findall(r"[A-Za-z0-9]+", clean) if len(w_tok) > 1]
    initials = "".join(word[0].upper() for word in words[:3]) or name[:2].upper()

    try:
        font = ImageFont.truetype("arial.ttf", 30)
    except Exception:
        font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), initials, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((w - tw) / 2, (h - th) / 2 - 2), initials, fill=fg, font=font)
    img.save(out_path, "PNG", optimize=True)


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    manifest = []

    for item in CLIENTS:
        name = item["name"]
        domain = item["domain"]
        category = item["category"]
        slug = slugify(name)
        out_path = os.path.join(OUTPUT_DIR, f"{slug}.png")

        source_used = "monogram-fallback"
        raw_bytes = scrape_homepage_logo(domain)
        if raw_bytes and normalize_to_canvas(raw_bytes, out_path):
            source_used = f"scraped:{domain}"
        else:
            icon_bytes = fetch_domain_icon(domain)
            if icon_bytes and normalize_to_canvas(icon_bytes, out_path):
                source_used = f"icon-api:{domain}"
            else:
                generate_monogram_badge(name, category, out_path)

        print(f"[OK] {name:<58} -> {out_path} ({source_used})")
        manifest.append({
            "name": name,
            "category": category,
            "domain": domain,
            "logo": f"{OUTPUT_DIR}/{slug}.png",
            "source": source_used,
        })

    manifest_path = os.path.join(OUTPUT_DIR, "manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print(f"\nDone! Saved {len(manifest)} logos and manifest to '{OUTPUT_DIR}/'.")


if __name__ == "__main__":
    main()
