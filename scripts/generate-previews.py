#!/usr/bin/env python3
"""Generate Jompt v2 preview mockups (16:10, WebP) with PIL.

Each preview is a clean website-mockup illustration drawn to match the
record's own content (category + style + title) — NOT a screenshot of the
original site, and NOT a generic gradient. No real brand names, no fake
logos, no lorem text: all labels are short generic English words.

Usage:  python3 scripts/generate-previews.py
Output: public/previews/<slug>.webp (24) + public/hero-mockup.webp (1)
Requires: Pillow (pip install pillow). Fonts: DejaVu Sans.
"""
import json, glob, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "previews")
W, H = 1280, 800

def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size)

# Style palettes: (bg, ink, muted, accent, soft, line)
PALETTES = {
    "Modern":  ("#FFFFFF", "#171717", "#71717A", "#2563EB", "#EFF6FF", "#E4E4E7"),
    "Bold":    ("#FFFFFF", "#171717", "#52525B", "#EA580C", "#FFF7ED", "#E4E4E7"),
    "Minimal": ("#FAFAFA", "#171717", "#A1A1AA", "#71717A", "#F4F4F5", "#E4E4E7"),
    "Dark":    ("#171717", "#FAFAFA", "#A1A1AA", "#F59E0B", "#27272A", "#3F3F46"),
    "Light":   ("#FFFFFF", "#171717", "#71717A", "#0EA5E9", "#F0F9FF", "#E4E4E7"),
    "Retro":   ("#FFFBEB", "#292524", "#78716C", "#D97706", "#FEF3C7", "#E7E5E4"),
}

def rr(d, box, r, fill=None, outline=None, width=1):
    d.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=width)

def bar(d, x, y, w, h, fill, r=None):
    if r is None: r = h // 2
    rr(d, [x, y, x + w, y + h], r, fill=fill)

def txt(d, x, y, s, size=20, fill="#171717", bold=False):
    d.text((x, y), s, font=font(size, bold), fill=fill)

def img_block(d, box, tint, accent):
    """Abstract photo block: soft tint + sun + mountains glyph."""
    rr(d, box, 14, fill=tint)
    x0, y0, x1, y1 = box
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    d.ellipse([x0 + 26, y0 + 22, x0 + 62, y0 + 58], fill=accent)
    d.polygon([(x0 + 12, y1 - 12), (cx - 30, cy + 6), (cx + 10, y1 - 12)], fill=accent)
    d.polygon([(cx - 6, y1 - 12), (cx + 44, cy + 16), (x1 - 12, y1 - 12)], fill=accent)

def chrome(d, pal, title=""):
    bg, ink, muted, accent, soft, line = pal
    rr(d, [0, 0, W, 46], 0, fill=soft)
    for i, cx in enumerate((28, 52, 76)):
        d.ellipse([cx, 17, cx + 12, 29], fill="#D4D4D8" if i != 0 else "#FCA5A5")
    rr(d, [110, 11, 560, 35], 12, fill=bg, outline=line)
    txt(d, 126, 15, "https://", 14, muted)
    if title:
        txt(d, W - 300, 13, title, 14, muted)

def nav(d, pal, y=46, cta="Start"):
    bg, ink, muted, accent, soft, line = pal
    rr(d, [36, y + 14, 66, y + 44], 8, fill=ink)
    txt(d, 44, y + 19, "J", 20, bg, bold=True)
    for i, w in enumerate((64, 52, 70, 46)):
        bar(d, 92 + i * 92, y + 26, w, 9, line)
    rr(d, [W - 150, y + 14, W - 36, y + 44], 20, fill=accent)
    tw = d.textlength(cta, font=font(15, True))
    txt(d, W - 150 + (114 - tw) / 2, y + 20, cta, 15, "#FFFFFF", bold=True)
    d.line([0, y + 62, W, y + 62], fill=line, width=1)

def footer(d, pal):
    bg, ink, muted, accent, soft, line = pal
    d.line([0, H - 44, W, H - 44], fill=line, width=1)
    bar(d, 36, H - 28, 90, 9, line)
    bar(d, W - 260, H - 28, 224, 9, line)

def hero_text(d, pal, x, y, w, big="Main Headline", sub=True, cta="Start Free"):
    bg, ink, muted, accent, soft, line = pal
    size = 44
    while d.textlength(big, font=font(size, True)) > w and size > 26:
        size -= 2
    txt(d, x, y, big, size, ink, bold=True)
    bar(d, x, y + 62, int(w * 0.82), 12, line)
    if sub:
        bar(d, x, y + 84, int(w * 0.62), 12, line)
    rr(d, [x, y + 116, x + 150, y + 156], 22, fill=accent)
    tw = d.textlength(cta, font=font(16, True))
    txt(d, x + (150 - tw) / 2, y + 128, cta, 16, "#FFFFFF", bold=True)
    rr(d, [x + 166, y + 116, x + 296, y + 156], 22, outline=line, width=2)
    txt(d, x + 166 + 34, y + 128, "Learn more", 16, ink)

def feature_row(d, pal, y, n=3, labels=("Feature", "Feature", "Feature"), total_w=None):
    bg, ink, muted, accent, soft, line = pal
    total_w = total_w or W
    cw = (total_w - 72 - (n - 1) * 24) // n
    for i in range(n):
        x = 36 + i * (cw + 24)
        rr(d, [x, y, x + cw, y + 150], 14, fill=bg, outline=line, width=1)
        rr(d, [x + 22, y + 22, x + 62, y + 62], 10, fill=soft)
        d.ellipse([x + 33, y + 33, x + 51, y + 51], fill=accent)
        txt(d, x + 22, y + 78, labels[i], 20, ink, bold=True)
        bar(d, x + 22, y + 110, cw - 90, 9, line)
        bar(d, x + 22, y + 128, cw - 140, 9, line)

def kpi_row(d, pal, y, n=3, x0=36):
    bg, ink, muted, accent, soft, line = pal
    cw = (W - x0 - 36 - (n - 1) * 24) // n
    for i in range(n):
        x = x0 + i * (cw + 24)
        rr(d, [x, y, x + cw, y + 118], 14, fill=soft)
        txt(d, x + 22, y + 18, ["Total", "Active", "This month"][i], 16, muted)
        txt(d, x + 22, y + 44, ["Rp12.4M", "1,284", "+18.2%"][i], 30, ink, bold=True)
        bar(d, x + 22, y + 92, cw - 44, 8, line)

def chart_bars(d, pal, box, n=12):
    bg, ink, muted, accent, soft, line = pal
    x0, y0, x1, y1 = box
    rr(d, box, 14, fill=bg, outline=line, width=1)
    vals = [0.4, 0.65, 0.5, 0.8, 0.55, 0.9, 0.7, 1.0, 0.62, 0.85, 0.75, 0.95]
    bw = (x1 - x0 - 60) // n
    for i, v in enumerate(vals[:n]):
        h = int((y1 - y0 - 70) * v)
        rr(d, [x0 + 30 + i * bw, y1 - 30 - h, x0 + 30 + i * bw + bw - 12, y1 - 30], 6,
           fill=accent if i in (5, 7, 11) else soft)

def sidebar(d, pal):
    bg, ink, muted, accent, soft, line = pal
    rr(d, [0, 46, 220, H], 0, fill=soft)
    rr(d, [24, 66, 54, 96], 8, fill=ink)
    bar(d, 66, 78, 90, 10, line)
    for i, w in enumerate((140, 120, 150, 100, 130)):
        y = 130 + i * 46
        rr(d, [24, y, 196, y + 32], 8, fill=accent if i == 0 else bg, outline=line if i else None, width=1)
        bar(d, 40, y + 11, w - 40, 9, "#FFFFFF" if i == 0 else line)

def phone(d, pal, cx, y, h=560, title="App"):
    bg, ink, muted, accent, soft, line = pal
    w = int(h * 0.52)
    x0, y0 = cx - w // 2, y
    rr(d, [x0, y0, x0 + w, y0 + h], 36, fill=bg, outline=line, width=2)
    rr(d, [x0 + 14, y0 + 14, x0 + w - 14, y0 + 54], 12, fill=soft)
    txt(d, x0 + 26, y0 + 24, title, 17, ink, bold=True)
    return x0, y0, w, h

# ---------------- layouts per category ----------------

def layout_landing(d, pal, rec):
    nav(d, pal)
    hero_text(d, pal, 60, 170, 560, rec.get("hero", "Build Your Dream Website"))
    img_block(d, [680, 150, 1220, 470], pal[4], pal[3])
    feature_row(d, pal, 520, 3, ("Fast", "Clean", "Secure"))
    footer(d, pal)

def topbar(d, pal, x0=256, y=46):
    """Top bar for sidebar layouts: search pill + avatar, no logo (sidebar has it)."""
    bg, ink, muted, accent, soft, line = pal
    rr(d, [x0, y + 14, x0 + 420, y + 44], 20, fill=bg, outline=line, width=1)
    txt(d, x0 + 18, y + 22, "Search…", 15, muted)
    d.ellipse([W - 72, y + 14, W - 36, y + 50], fill=accent)
    d.line([0, y + 62, W, y + 62], fill=line, width=1)

def layout_dashboard(d, pal, rec):
    sidebar(d, pal)
    topbar(d, pal)
    kpi_row(d, pal, 150, x0=256)
    chart_bars(d, pal, [256, 300, 900, 640])
    rr(d, [924, 300, 1244, 640], 14, fill=pal[0], outline=pal[5], width=1)
    txt(d, 948, 322, "Activity", 18, pal[1], bold=True)
    for i in range(5):
        y = 360 + i * 52
        d.ellipse([948, y + 4, 972, y + 28], fill=pal[4])
        bar(d, 984, y + 6, 190, 9, pal[5]); bar(d, 984, y + 22, 130, 9, pal[5])
    footer(d, pal)

def layout_ecommerce(d, pal, rec):
    nav(d, pal, cta="Cart")
    txt(d, 60, 150, rec.get("hero", "Latest Collection"), 34, pal[1], bold=True)
    bar(d, 60, 200, 300, 11, pal[5])
    prices = ["Rp149.000", "Rp89.000", "Rp199.000", "Rp129.000"]
    for i in range(4):
        x = 36 + i * 308
        rr(d, [x, 240, x + 284, 560], 14, fill=pal[0], outline=pal[5], width=1)
        img_block(d, [x + 14, 254, x + 270, 420], pal[4], pal[3])
        txt(d, x + 16, 436, ["Product " + chr(65 + i), "Product " + chr(65 + i), "Product " + chr(65 + i), "Product " + chr(65 + i)][i], 19, pal[1], bold=True)
        txt(d, x + 16, 468, prices[i], 19, pal[3], bold=True)
        rr(d, [x + 16, 500, x + 268, 540], 20, fill=pal[1])
        txt(d, x + 96, 512, "Buy", 15, pal[0], bold=True)
    feature_row(d, pal, 600, 3, ("Free Shipping", "Secure Payment", "Easy Returns"))
    footer(d, pal)

def layout_mobile(d, pal, rec):
    nav(d, pal)
    x0, y0, w, h = phone(d, pal, 640, 150, 560, rec.get("hero", "App"))
    inner = pal[4]
    rr(d, [x0 + 18, y0 + 66, x0 + w - 18, y0 + 190], 14, fill=inner)
    txt(d, x0 + 34, y0 + 82, rec.get("stat1", "Today"), 16, pal[2])
    txt(d, x0 + 34, y0 + 108, rec.get("stat2", "1,284"), 34, pal[1], bold=True)
    for i in range(3):
        y = y0 + 210 + i * 72
        rr(d, [x0 + 18, y, x0 + w - 18, y + 56], 12, fill=pal[0], outline=pal[5], width=1)
        d.ellipse([x0 + 32, y + 14, x0 + 60, y + 42], fill=pal[3])
        bar(d, x0 + 74, y + 16, 130, 9, pal[5]); bar(d, x0 + 74, y + 34, 90, 9, pal[5])
    rr(d, [x0 + 18, y0 + h - 66, x0 + w - 18, y0 + h - 18], 24, fill=pal[1])
    txt(d, x0 + w // 2 - 40, y0 + h - 54, "+ Add", 16, pal[0], bold=True)
    footer(d, pal)

def layout_portfolio(d, pal, rec):
    nav(d, pal)
    img_block(d, [60, 140, 700, 540], pal[4], pal[3])
    txt(d, 740, 170, rec.get("hero", "Selected Work"), 40, pal[1], bold=True)
    bar(d, 740, 230, 380, 11, pal[5]); bar(d, 740, 252, 300, 11, pal[5])
    rr(d, [740, 290, 890, 330], 20, fill=pal[3])
    txt(d, 778, 300, "View Work", 15, "#FFFFFF", bold=True)
    for i in range(3):
        x = 60 + i * 400
        img_block(d, [x, 580, x + 376, 720], pal[4], pal[3])
    footer(d, pal)

def layout_blog(d, pal, rec):
    nav(d, pal)
    txt(d, 60, 140, rec.get("hero", "Latest Stories"), 40, pal[1], bold=True)
    bar(d, 60, 200, 420, 11, pal[5])
    img_block(d, [60, 240, 780, 520], pal[4], pal[3])
    txt(d, 60, 540, rec.get("sub", "Main article headline here"), 24, pal[1], bold=True)
    bar(d, 60, 580, 560, 10, pal[5])
    for i in range(3):
        y = 240 + i * 140
        img_block(d, [820, y, 980, y + 120], pal[4], pal[3])
        txt(d, 1000, y + 14, ["Article " + str(i + 1), "Article " + str(i + 1), "Article " + str(i + 1)][i], 19, pal[1], bold=True)
        bar(d, 1000, y + 48, 200, 9, pal[5]); bar(d, 1000, y + 68, 150, 9, pal[5])
    footer(d, pal)

def layout_saas(d, pal, rec):
    nav(d, pal)
    txt(d, 60, 140, rec.get("hero", "Start in 3 Steps"), 36, pal[1], bold=True)
    for i, lbl in enumerate(("Create Account", "Set Up Profile", "Ready to Go")):
        x = 60 + i * 400
        rr(d, [x, 220, x + 376, 420], 14, fill=pal[0], outline=pal[5], width=1)
        d.ellipse([x + 24, 244, x + 72, 292], fill=pal[3])
        txt(d, x + 40, 254, str(i + 1), 20, "#FFFFFF", bold=True)
        txt(d, x + 24, 310, lbl, 21, pal[1], bold=True)
        bar(d, x + 24, 348, 240, 9, pal[5])
    rr(d, [60, 460, 700, 700], 14, fill=pal[0], outline=pal[5], width=1)
    txt(d, 90, 486, "Sign Up Free", 22, pal[1], bold=True)
    for i, ph in enumerate(("Full name", "Email", "Password")):
        rr(d, [90, 530 + i * 54, 670, 530 + i * 54 + 40], 10, outline=pal[5], width=1)
        txt(d, 106, 542 + i * 54, ph, 15, pal[2])
    img_block(d, [740, 460, 1220, 700], pal[4], pal[3])
    footer(d, pal)

def layout_finance(d, pal, rec):
    sidebar(d, pal)
    topbar(d, pal)
    rr(d, [256, 150, 700, 300], 14, fill=pal[1])
    txt(d, 284, 172, "Total Balance", 16, pal[2])
    txt(d, 284, 200, "Rp24.750.000", 36, pal[0], bold=True)
    txt(d, 284, 250, "+ Rp1,250,000 this month", 16, pal[3], bold=True)
    chart_bars(d, pal, [724, 150, 1244, 300])
    txt(d, 284, 330, "Recent Transactions", 20, pal[1], bold=True)
    for i, (lbl, amt) in enumerate((("Daily Shopping", "- Rp125,000"), ("Salary In", "+ Rp8,500,000"), ("Subscription", "- Rp99,000"), ("Transfer", "- Rp500,000"))):
        y = 372 + i * 74
        rr(d, [256, y, 1244, y + 58], 12, fill=pal[0], outline=pal[5], width=1)
        d.ellipse([276, y + 14, 304, y + 42], fill=pal[4])
        txt(d, 320, y + 18, lbl, 17, pal[1], bold=True)
        tw = d.textlength(amt, font=font(17, True))
        txt(d, 1224 - tw, y + 18, amt, 17, pal[1], bold=True)
    footer(d, pal)

def layout_health(d, pal, rec):
    nav(d, pal)
    for i, (lbl, val) in enumerate((("Steps", "8,432"), ("Calories", "1,840 kcal"), ("Sleep", "7h 20m"))):
        x = 36 + i * 408
        rr(d, [x, 140, x + 384, 340], 14, fill=pal[0], outline=pal[5], width=1)
        d.ellipse([x + 24, 164, x + 104, 244], outline=pal[3], width=10)
        d.arc([x + 24, 164, x + 104, 244], start=200, end=60, fill=pal[3], width=10)
        txt(d, x + 130, 176, lbl, 18, pal[2])
        txt(d, x + 130, 206, val, 28, pal[1], bold=True)
    chart_bars(d, pal, [36, 380, 820, 700])
    txt(d, 60, 400, "7-Day Activity", 18, pal[1], bold=True)
    rr(d, [844, 380, 1244, 700], 14, fill=pal[4])
    txt(d, 872, 404, "Daily Goals", 18, pal[1], bold=True)
    for i, (lbl, pct) in enumerate((("Drink water", 0.7), ("Exercise", 0.45), ("Meditate", 0.9))):
        y = 448 + i * 70
        txt(d, 872, y, lbl, 16, pal[1])
        rr(d, [872, y + 28, 1216, y + 40], 6, fill=pal[5])
        rr(d, [872, y + 28, 872 + int(344 * pct), y + 40], 6, fill=pal[3])
    footer(d, pal)

def layout_education(d, pal, rec):
    nav(d, pal, cta="Sign in")
    txt(d, 60, 150, rec.get("hero", "Learn Your Way"), 36, pal[1], bold=True)
    bar(d, 60, 200, 320, 11, pal[5])
    for i, (t, pct) in enumerate((("Design Basics", 0.8), ("English", 0.45), ("Programming", 0.65))):
        x = 36 + i * 408
        rr(d, [x, 240, x + 384, 560], 14, fill=pal[0], outline=pal[5], width=1)
        img_block(d, [x + 14, 254, x + 370, 400], pal[4], pal[3])
        txt(d, x + 16, 420, t, 20, pal[1], bold=True)
        rr(d, [x + 16, 462, x + 368, 474], 6, fill=pal[5])
        rr(d, [x + 16, 462, x + 16 + int(352 * pct), 474], 6, fill=pal[3])
        txt(d, x + 16, 490, f"{int(pct*100)}% done", 15, pal[2])
    feature_row(d, pal, 600, 3, ("Expert Mentors", "Certificates", "Flexible Learning"))
    footer(d, pal)

def layout_travel(d, pal, rec):
    nav(d, pal)
    img_block(d, [36, 140, 1244, 430], pal[4], pal[3])
    rr(d, [48, 164, 700, 232], 14, fill="#FFFFFF")
    txt(d, 64, 178, rec.get("hero", "Explore the World"), 40, pal[1], bold=True)
    rr(d, [60, 250, 700, 300], 24, fill="#FFFFFF", outline=pal[5], width=1)
    txt(d, 84, 262, "Search destinations…", 16, pal[2])
    rr(d, [716, 250, 860, 300], 24, fill=pal[3])
    txt(d, 752, 262, "Search", 16, "#FFFFFF", bold=True)
    for i, t in enumerate(("Bali", "Yogyakarta", "Bandung")):
        x = 36 + i * 408
        rr(d, [x, 470, x + 384, 700], 14, fill=pal[0], outline=pal[5], width=1)
        img_block(d, [x + 14, 484, x + 370, 610], pal[4], pal[3])
        txt(d, x + 16, 626, t, 20, pal[1], bold=True)
        txt(d, x + 16, 656, "From Rp750,000", 16, pal[3], bold=True)
    footer(d, pal)

def layout_food(d, pal, rec):
    nav(d, pal, cta="Cook")
    txt(d, 60, 150, rec.get("hero", "Today's Recipes"), 36, pal[1], bold=True)
    img_block(d, [60, 210, 640, 560], pal[4], pal[3])
    txt(d, 680, 230, "Special Fried Rice", 28, pal[1], bold=True)
    bar(d, 680, 276, 420, 10, pal[5]); bar(d, 680, 296, 340, 10, pal[5])
    for i, lbl in enumerate(("30 min", "4 servings", "Easy")):
        x = 680 + i * 150
        rr(d, [x, 330, x + 130, 366], 18, fill=pal[4])
        txt(d, x + 28, 340, lbl, 15, pal[1], bold=True)
    rr(d, [680, 400, 830, 444], 22, fill=pal[3])
    txt(d, 716, 412, "View Recipe", 16, "#FFFFFF", bold=True)
    for i, t in enumerate(("Grilled Chicken", "Chicken Soup", "Gado-Gado")):
        x = 60 + i * 408
        img_block(d, [x, 600, x + 384, 700], pal[4], pal[3])
        txt(d, x + 8, 706, t, 17, pal[1], bold=True)
    footer(d, pal)

def layout_game(d, pal, rec):
    nav(d, pal, cta="Play")
    txt(d, 60, 140, rec.get("hero", "Daily Puzzle"), 36, pal[1], bold=True)
    rr(d, [60, 210, 640, 470], 14, fill=pal[4])
    for r in range(4):
        for c in range(4):
            x = 100 + c * 130; y = 228 + r * 58
            col = pal[3] if (r + c) % 3 == 0 else pal[0]
            rr(d, [x, y, x + 110, y + 46], 10, fill=col, outline=pal[5], width=1)
            if (r + c) % 3 == 0:
                txt(d, x + 44, y + 10, str(r * 4 + c + 1), 20, "#FFFFFF", bold=True)
    rr(d, [680, 210, 1244, 430], 14, fill=pal[0], outline=pal[5], width=1)
    txt(d, 710, 234, "Score", 18, pal[2])
    txt(d, 710, 264, "12.480", 40, pal[1], bold=True)
    txt(d, 710, 320, "Level 7 · 3 lives left", 16, pal[2])
    rr(d, [710, 360, 900, 404], 22, fill=pal[3])
    txt(d, 758, 372, "Play Again", 16, "#FFFFFF", bold=True)
    feature_row(d, pal, 480, 3, ("Leaderboard", "Challenges", "Rewards"))
    footer(d, pal)

def layout_components(d, pal, rec):
    nav(d, pal)
    txt(d, 60, 150, rec.get("hero", "Ready-to-Use Components"), 36, pal[1], bold=True)
    rr(d, [60, 220, 620, 560], 14, fill=pal[0], outline=pal[5], width=1)
    txt(d, 88, 244, "Buttons", 18, pal[1], bold=True)
    rr(d, [88, 280, 238, 324], 22, fill=pal[1]); txt(d, 128, 292, "Primary", 15, pal[0], bold=True)
    rr(d, [254, 280, 404, 324], 22, outline=pal[5], width=2); txt(d, 300, 292, "Secondary", 15, pal[1])
    rr(d, [88, 344, 238, 388], 22, fill=pal[3]); txt(d, 128, 356, "Accent", 15, "#FFFFFF", bold=True)
    txt(d, 88, 420, "Input", 18, pal[1], bold=True)
    rr(d, [88, 452, 592, 496], 10, outline=pal[5], width=1); txt(d, 104, 464, "Type here…", 15, pal[2])
    rr(d, [680, 220, 1244, 560], 14, fill=pal[4])
    for i, col in enumerate(("#171717", "#2563EB", "#EA580C", "#0EA5E9", "#D97706", "#A1A1AA")):
        x = 710 + (i % 3) * 170; y = 250 + (i // 3) * 130
        rr(d, [x, y, x + 140, y + 100], 12, fill=col)
        txt(d, x + 8, y + 112, col, 13, pal[1])
    txt(d, 710, 520, "Color palette", 16, pal[2])
    footer(d, pal)

def layout_design_gallery(d, pal, rec):
    nav(d, pal)
    txt(d, 60, 150, rec.get("hero", "Architecture Gallery"), 36, pal[1], bold=True)
    boxes = [(60, 220, 420, 560), (440, 220, 800, 440), (820, 220, 1220, 500),
             (440, 460, 800, 700), (820, 520, 1220, 700), (60, 580, 420, 700)]
    for b in boxes:
        img_block(d, list(b), pal[4], pal[3])
    footer(d, pal)

def layout_admin(d, pal, rec):
    sidebar(d, pal)
    topbar(d, pal)
    txt(d, 256, 140, rec.get("hero", "Store Orders"), 30, pal[1], bold=True)
    rr(d, [256, 190, 1244, 700], 14, fill=pal[0], outline=pal[5], width=1)
    for i, w in enumerate((260, 200, 180, 160)):
        bar(d, 286 + i * 240, 216, w, 10, pal[2])
    for i, (o, s, a) in enumerate((("#1024", "Done", "Rp320,000"), ("#1025", "Shipped", "Rp150,000"),
                                   ("#1026", "Processing", "Rp480,000"), ("#1027", "Done", "Rp210,000"),
                                   ("#1028", "Pending", "Rp95,000"))):
        y = 250 + i * 84
        d.line([256, y, 1244, y], fill=pal[5], width=1)
        txt(d, 286, y + 22, o, 17, pal[1], bold=True)
        txt(d, 526, y + 22, "Customer " + str(i + 1), 17, pal[1])
        rr(d, [766, y + 12, 926, y + 44], 16, fill=pal[4])
        txt(d, 786, y + 20, s, 15, pal[3], bold=True)
        tw = d.textlength(a, font=font(17, True))
        txt(d, 1224 - tw, y + 22, a, 17, pal[1], bold=True)
    footer(d, pal)

LAYOUTS = {
    "Landing Pages": layout_landing, "Dashboards": layout_dashboard,
    "E-Commerce": layout_ecommerce, "Mobile Sites": layout_mobile,
    "Portfolio": layout_portfolio, "Blog": layout_blog,
    "Content & Media": layout_blog, "SaaS": layout_saas,
    "Finance": layout_finance, "Health": layout_health,
    "Education": layout_education, "Travel": layout_travel,
    "Food": layout_food, "Apps and Games": layout_game,
    "Games": layout_game, "Components": layout_components,
    "Design": layout_design_gallery, "Admin": layout_admin,
}

# Per-record hero/sub copy (generic English, no brands)
COPY = {
    "studio-kreatif-landing-page-01": {"hero": "Creative Studio, Real Work"},
    "resep--dapur-food-09": {"hero": "Cook Something Great Every Day"},
    "butik-fashion-e-commerce-17": {"hero": "Latest Fashion Collection"},
    "dasbor-keuangan-pribadi-07": {"hero": "Personal Finance"},
    "agensi-branding-landing-15": {"hero": "Branding That Sticks"},
    "platform-saas-onboarding-23": {"hero": "Start in 3 Steps"},
    "toko-kopi-e-commerce-03": {"hero": "Today's Coffee Picks"},
    "kursus-online-education-11": {"hero": "Learn Your Way"},
    "aplikasi-habit-mobile-19": {"hero": "Habits", "stat1": "Streak", "stat2": "12 days"},
    "dasbor-analitik-saas-02": {},
    "pelacak-sehat-health-10": {},
    "portofolio-ilustrator-18": {"hero": "Illustration Work"},
    "portofolio-fotografer-04": {"hero": "Moments That Last"},
    "game-puzzle-mini-game-12": {"hero": "Daily Puzzle"},
    "jurnal-pribadi-blog-20": {"hero": "Daily Notes", "sub": "This week's latest writing"},
    "panduan-wisata-travel-08": {"hero": "Explore Indonesia"},
    "dasbor-toko-admin-16": {"hero": "Store Orders"},
    "galeri-arsitektur-24": {"hero": "Architecture Gallery"},
    "blog-desain-editorial-06": {"hero": "Design & Stories", "sub": "This week's editor's picks"},
    "majalah-digital-media-14": {"hero": "Today's News", "sub": "Today's top story"},
    "studio-yoga-landing-22": {"hero": "Calm, Healthy, Balanced"},
    "aplikasi-catatan-mobile-05": {"hero": "Notes", "stat1": "Notes", "stat2": "48"},
    "kit-komponen-ui-library-13": {"hero": "Ready-to-Use Components"},
    "kalkulator-anggaran-21": {"hero": "Budget Calculator"},
}

def render(rec):
    pal = PALETTES[rec["style"]]
    img = Image.new("RGB", (W, H), pal[0])
    d = ImageDraw.Draw(img)
    chrome(d, pal)
    fn = LAYOUTS.get(rec["category"], layout_landing)
    fn(d, pal, {**rec, **COPY.get(rec["slug"], {})})
    return img

def hero():
    img = Image.new("RGB", (1440, 900), "#FAFAFA")
    d = ImageDraw.Draw(img)
    pal = PALETTES["Modern"]
    # browser chrome
    rr(d, [0, 0, 1440, 52], 0, fill="#FFFFFF")
    for i, cx in enumerate((32, 58, 84)):
        d.ellipse([cx, 20, cx + 12, 32], fill="#D4D4D8")
    rr(d, [120, 13, 620, 39], 12, fill="#FAFAFA", outline="#E4E4E7")
    txt(d, 138, 18, "jompt.my.id", 15, "#71717A")
    # nav
    rr(d, [48, 76, 82, 110], 8, fill="#171717")
    txt(d, 58, 82, "J", 20, "#FAFAFA", bold=True)
    for i, w in enumerate((70, 58, 76, 52)):
        bar(d, 104 + i * 100, 90, w, 10, "#E4E4E7")
    rr(d, [1290, 76, 1392, 110], 20, fill="#171717")
    txt(d, 1312, 84, "Start", 15, "#FFFFFF", bold=True)
    # hero copy + visual
    txt(d, 64, 170, "What website", 64, "#171717", bold=True)
    txt(d, 64, 244, "do you want to build?", 64, "#171717", bold=True)
    bar(d, 64, 340, 460, 14, "#E4E4E7")
    bar(d, 64, 364, 360, 14, "#E4E4E7")
    rr(d, [64, 410, 240, 460], 24, fill="#2563EB")
    txt(d, 104, 424, "Start Free", 17, "#FFFFFF", bold=True)
    rr(d, [256, 410, 420, 460], 24, outline="#E4E4E7", width=2)
    txt(d, 292, 424, "Browse Templates", 17, "#171717")
    img_block(d, [560, 150, 1376, 560], "#EFF6FF", "#2563EB")
    txt(d, 600, 500, "Template preview — made from a prompt", 18, "#171717", bold=True)
    feature_row(d, pal, 620, 3, ("1:1 Prompts", "Auto-Adjust", "Copy in One Click"), total_w=1440)
    d.line([48, 830, 1392, 830], fill="#E4E4E7", width=1)
    txt(d, 48, 846, "Jompt — 1:1 website prompt collection", 16, "#A1A1AA")
    return img

def main():
    os.makedirs(OUT, exist_ok=True)
    records = []
    for f in sorted(glob.glob(os.path.join(ROOT, "data", "prompts", "shards", "*.json"))):
        records.extend(json.load(open(f))["items"])
    for rec in records:
        out = os.path.join(OUT, rec["slug"] + ".webp")
        render(rec).save(out, "WEBP", quality=85)
        print("wrote", out, os.path.getsize(out), "bytes")
    hero_path = os.path.join(ROOT, "public", "hero-mockup.webp")
    hero().save(hero_path, "WEBP", quality=85)
    print("wrote", hero_path, os.path.getsize(hero_path), "bytes")

if __name__ == "__main__":
    main()
