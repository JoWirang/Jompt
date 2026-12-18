#!/usr/bin/env python3
"""Builds lib/stats-head.ts: the Jompt cat's head and ears merged with the top edge of the home usage
card into ONE outline (components/SiteStats.tsx, lib/stats-blob.ts).

How: the cat (public/brand/jompt-cat.svg, outline only) and the card (everything below a flat line) are
rasterised as two shapes, turned into signed distance fields, and joined with a polynomial smooth-min.
That is a smooth union: the cheeks flow into the card's top edge through a wide concave fillet, with no
notch or seam. The contour is traced, smoothed, simplified and written as cubic Bezier curves.

Needs: python3 with numpy, scipy, scikit-image and pillow (not part of the app, run by hand).
Run from the repo root:  python3 scripts/make-stats-head.py
Optional arguments: CAT_W CARD_LINE K HALF SMOOTH   (defaults below are what is deployed)
  CAT_W      width the cat is drawn at, css px
  CARD_LINE  where the card's top edge cuts the cat, as a fraction of the cat's height from its top
  K          smooth-union radius, css px: bigger = wider, softer shoulders
  HALF       the piece spans x = -HALF .. +HALF around the cat's centre (must reach past the fillets)
  SMOOTH     smoothing of the traced contour, in raster px
Change CAT_W or CARD_LINE and the space reserved in components/SiteStats.tsx (HEAD_SPACE) must follow.
"""
import json
import os
import re
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.ndimage import gaussian_filter1d
from skimage import measure

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = sys.argv[1:]
CAT_W = float(a[0]) if len(a) > 0 else 88.0
CARD_LINE = float(a[1]) if len(a) > 1 else 0.84
K = float(a[2]) if len(a) > 2 else 30.0
HALF = float(a[3]) if len(a) > 3 else 76.0
SMOOTH = float(a[4]) if len(a) > 4 else 10.0
RES = 16  # raster pixels per css px

svg = open(os.path.join(ROOT, "public/brand/jompt-cat.svg")).read()
d = re.search(r' d="([^"]+)"', svg).group(1)
sub = [x for x in re.split(r"(?=M)", d) if x.strip()]  # 0 = body outline, 1 = nose, 2/3 = eyes


def parse(sp, n=40):
    """Flatten an M/L/C path to a polyline."""
    toks = re.findall(r"[MCLZ]|-?\d+\.?\d*", sp)
    pts, i, cmd, cur = [], 0, None, None
    while i < len(toks):
        t = toks[i]
        if t in "MCLZ":
            cmd = t
            i += 1
        elif cmd in ("M", "L"):
            cur = (float(toks[i]), float(toks[i + 1]))
            pts.append(cur)
            i += 2
            cmd = "L"
        elif cmd == "C":
            p1, p2, p3 = [(float(toks[i + k]), float(toks[i + k + 1])) for k in (0, 2, 4)]
            for k in range(1, n + 1):
                u = k / n
                m = 1 - u
                pts.append((m**3 * cur[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u**3 * p3[0],
                            m**3 * cur[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u**3 * p3[1]))
            cur = p3
            i += 6
        else:
            i += 1
    return pts


outline = parse(sub[0])
xs = [p[0] for p in outline]
CXV = (min(xs) + max(xs)) / 2  # the cat's centre, svg units
s = CAT_W / 209.0  # svg unit -> css px
cat_h = 214 * s
line = CARD_LINE * cat_h  # the card's top edge, measured from the cat's top


def to_css(p):  # x from the cat's centre, y from the card's top edge (up is negative)
    return ((p[0] - CXV) * s, p[1] * s - line)


X0, X1, Y0, Y1 = -HALF - 10, HALF + 10, -cat_h - 6, 40
W, H = int((X1 - X0) * RES), int((Y1 - Y0) * RES)
img = Image.new("L", (W, H), 0)
ImageDraw.Draw(img).polygon([((x - X0) * RES, (y - Y0) * RES) for x, y in map(to_css, outline)], fill=255)
cat = np.array(img) > 0
yy = (np.arange(H) / RES + Y0)[:, None] * np.ones((1, W))
card = yy >= 0


def sdf(mask):  # negative inside, in css px
    return (ndimage.distance_transform_edt(~mask) - ndimage.distance_transform_edt(mask)) / RES


da, db = sdf(cat), sdf(card)
h = np.maximum(K - np.abs(da - db), 0) / K
union = np.minimum(da, db) - h * h * K * 0.25  # smooth union
c = np.array(max(measure.find_contours(union, 0.0), key=len))
mode = "wrap" if np.allclose(c[0], c[-1]) else "nearest"
c = np.stack([gaussian_filter1d(c[:, 0], SMOOTH, mode=mode), gaussian_filter1d(c[:, 1], SMOOTH, mode=mode)], axis=1)
pts = np.array([[X0 + col / RES, Y0 + row / RES] for row, col in c])

# the run of the contour that goes over the top, between x = -HALF and +HALF
top = int(np.argmin(pts[:, 1]))
n = len(pts)


def run(step):
    i, out = top, [top]
    while True:
        j = (i + step) % n
        if j == top or not (pts[j, 1] < 0.3 and abs(pts[j, 0]) <= HALF):
            return out
        out.append(j)
        i = j


seq = np.array([pts[i] for i in reversed(run(-1)[1:])] + [pts[top]] + [pts[i] for i in run(1)[1:]])
if seq[0, 0] > seq[-1, 0]:
    seq = seq[::-1]
seq = np.vstack([[-HALF, 0.0], seq, [HALF, 0.0]])


def rdp(P, eps):  # Douglas-Peucker simplification
    if len(P) < 3:
        return P
    ab = P[-1] - P[0]
    L = np.hypot(*ab)
    dv = P - P[0]
    dist = np.abs(ab[0] * dv[:, 1] - ab[1] * dv[:, 0]) / L if L else np.hypot(dv[:, 0], dv[:, 1])
    i = int(np.argmax(dist))
    if dist[i] > eps:
        return np.vstack([rdp(P[: i + 1], eps)[:-1], rdp(P[i:], eps)])
    return np.vstack([P[0], P[-1]])


simp = rdp(seq, 0.07)
flat = []
for i in range(len(simp) - 1):  # Catmull-Rom through the points, as cubic Beziers
    p0 = simp[i - 1] if i > 0 else simp[i]
    p1, p2 = simp[i], simp[i + 1]
    p3 = simp[i + 2] if i + 2 < len(simp) else simp[i + 1]
    flat += [*(p1 + (p2 - p0) / 6), *(p2 - (p3 - p1) / 6), *p2]
flat = [round(float(v), 1) + 0.0 for v in flat]


def hole(sp):  # a hole's path in the same coordinates
    out, nums = [], []

    def flush():
        for i in range(0, len(nums), 2):
            out.append(f"{(nums[i] - CXV) * s:.2f} {nums[i + 1] * s - line:.2f}")
        nums.clear()

    for t in re.findall(r"[MCLZ]|-?\d+\.?\d*", sp):
        if t in "MCLZ":
            flush()
            out.append(t)
        else:
            nums.append(float(t))
    flush()
    return re.sub(r"([MCLZ]) ", r"\1", " ".join(out))


lids = [  # the logo's two eye ovals (svg units), a little bigger than the holes so they cover them
    {"cx": round((ex - CXV) * s, 2), "cy": round(ey * s - line, 2), "rx": round(rx * s, 2), "ry": round(ry * s, 2)}
    for ex, ey, rx, ry in [(58.6, 117.4, 14.5, 20.0), (156.6, 109.6, 14.5, 19.5)]
]
ts = f"""// GENERATED by scripts/make-stats-head.py from public/brand/jompt-cat.svg. Do not edit by hand.
// The Jompt cat's head and ears, merged with the top edge of the home usage card into one outline
// (see lib/stats-blob.ts). Coordinates are css px: x from the cat's centre, y from the card's top edge
// (negative = above it). The cat is drawn {CAT_W:g} px wide and its ears reach {line:.1f} px above the edge.
export const HEAD = {{
  half: {HALF:g}, // the outline leaves the flat top edge at x = -half and rejoins it at x = +half
  rise: {line:.1f}, // how far the ears reach above the top edge
  // cubic curves, 6 numbers each (two control points, then the end point), from (-half, 0) to (half, 0)
  curves: [{",".join(f"{v:g}" for v in flat)}],
  // the nose and the eyes: holes the page colour shows through (fill-rule evenodd)
  holes: {json.dumps([hole(sp) for sp in sub[1:]])},
  // the eyelids that blink over the eye holes
  lids: {json.dumps(lids)},
}} as const;
"""
out_path = os.path.join(ROOT, "lib/stats-head.ts")
open(out_path, "w").write(ts)
print(f"wrote {out_path}: {len(simp) - 1} curves, cat {CAT_W:g}px, rise {line:.1f}px, {len(ts)} bytes")
