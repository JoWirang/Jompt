"""Write translated prompt files back into the shards.

usage: python scripts/translate/import_translations.py <dir> [--dry-run] [--force]
--force skips the "still looks Indonesian" check (use only for files a human reviewed;
quoted site copy and person names such as "Dan" can trigger it).
<dir> holds <gallery>/<slug>.md files (same layout as export.py). Each file replaces
that prompt's text. Files are checked first; a failing file is skipped and reported.
Checks: not empty, no Indonesian left, same hex colours, same URLs, same line count (+-15%).
Idempotent: re-running with the same files changes nothing.
"""
import os, re, sys
from common import iter_items, save_shard, indonesian_lines, excerpt_long, excerpt_short

src = sys.argv[1]
dry = "--dry-run" in sys.argv
force = "--force" in sys.argv
EXCERPT_ID = re.compile(r"\b(yang|dengan|untuk|dari|tidak|adalah|atau|halaman|replika|replikakan|situs|sebagai|semua|dan|bangun|ulang)\b", re.I)
HEX = re.compile(r"#[0-9a-fA-F]{3,8}\b")
URL = re.compile(r"https?://[^\s)\]>\"'`]+")


def check(old, new):
    problems = []
    if not new.strip():
        return ["empty"]
    if indonesian_lines(new) and not force:
        problems.append(f"{indonesian_lines(new)} lines still look Indonesian")
    if sorted(HEX.findall(old.lower())) != sorted(HEX.findall(new.lower())):
        problems.append("hex colours differ")
    if sorted(URL.findall(old)) != sorted(URL.findall(new)):
        problems.append("URLs differ")
    a, b = old.count("\n"), new.count("\n")
    if a and abs(a - b) / a > 0.15:
        problems.append(f"line count {a} -> {b}")
    return problems


applied = skipped = missing = 0
touched = {}
for path, data, item in iter_items():
    f = os.path.join(src, item["gallery"], item["slug"] + ".md")
    if not os.path.exists(f):
        continue
    with open(f, encoding="utf8", newline="") as fh:
        new = fh.read().replace("\r\n", "\n")
    old = item["prompt"]
    if new == old:
        continue
    problems = check(old, new)
    if problems:
        print("SKIP", item["gallery"] + "/" + item["slug"], "-", "; ".join(problems))
        skipped += 1
        continue
    ex = item["promptExcerpt"]
    short = ex.endswith("...")
    if ex == (excerpt_short(old) if short else excerpt_long(old)):
        item["promptExcerpt"] = excerpt_short(new) if short else excerpt_long(new)
    elif indonesian_lines(ex) or len(EXCERPT_ID.findall(ex)) >= 2:
        # excerpt was not derived from the prompt the usual way and is still Indonesian
        item["promptExcerpt"] = excerpt_short(new) if short else excerpt_long(new)
        print("NOTE excerpt regenerated:", item["gallery"] + "/" + item["slug"])
    item["prompt"] = new
    applied += 1
    touched[path] = data
if not dry:
    for path, data in touched.items():
        save_shard(path, data)
print("applied", applied, "skipped", skipped, "(dry run)" if dry else "")
