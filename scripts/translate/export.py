"""Write every prompt that still contains Indonesian to <out>/<gallery>/<slug>.md.

usage: python scripts/translate/export.py <out-dir>
Only the prompt text is exported (the exact string users copy), one file per prompt.
"""
import os, sys
from common import iter_items, indonesian_lines

out = sys.argv[1]
count = 0
for _, _, item in iter_items():
    if indonesian_lines(item["prompt"]) == 0:
        continue
    d = os.path.join(out, item["gallery"])
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, item["slug"] + ".md"), "w", encoding="utf8", newline="\n") as fh:
        fh.write(item["prompt"])
    count += 1
print(count, "files written to", out)
