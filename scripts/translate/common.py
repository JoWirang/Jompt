"""Shared helpers for exporting / importing prompt translations."""
import glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHARDS = os.path.join(ROOT, "data", "prompts", "shards")

# Common Indonesian function words used to detect untranslated text.
ID = set("yang dan untuk dengan dari pada adalah tidak atau akan dalam sebagai oleh juga sudah saat harus jangan tanpa semua setiap lebih hanya bisa seperti antara setelah sebelum halaman tampilan warna teks tombol ukuran jarak".split())


def indonesian_lines(text):
    n = 0
    for line in text.split("\n"):
        w = re.findall(r"[a-zA-Z]+", line.lower())
        if len(w) >= 3 and sum(x in ID for x in w) / len(w) > 0.08:
            n += 1
    return n


def shard_files():
    return sorted(glob.glob(os.path.join(SHARDS, "*.json")))


def iter_items():
    for path in shard_files():
        with open(path, encoding="utf8") as fh:
            data = json.load(fh)
        for item in data["items"]:
            yield path, data, item


def save_shard(path, data):
    with open(path, "w", encoding="utf8") as fh:
        fh.write(json.dumps(data, ensure_ascii=False, separators=(",", ":")))


def excerpt_long(p):
    return re.sub(r"\s+", " ", re.sub(r"[#*`>]", "", p)).strip()[:400]


def excerpt_short(p):
    f = re.sub(r"\s+", " ", re.sub(r"[#*`>]", "", p)).strip()
    return f if len(f) <= 240 else f[:237] + "..."
