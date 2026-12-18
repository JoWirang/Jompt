#!/usr/bin/env python3
"""Check rebuilt awwwards sites before committing them.

Usage:
  python scripts/batch/validate.py SLUG [SLUG ...]
  python scripts/batch/validate.py --preview PREVIEW.json SLUG   # check a previewSite file before finalize

Per slug (FAIL stops the batch, WARN is worth a look):
  FAIL  sites/awwwards/SLUG/index.html missing
  FAIL  <video> or <audio> tag in index.html
  FAIL  external http(s) resource (src, srcset, poster, <link href>, url(),
        @import, fetch/XHR/import(), <script src>, <iframe>, <object>, <embed>)
  FAIL  shard record missing, prompt empty, or prompt not in English
  FAIL  previewSite missing or a section lacks the fields lib/prompts.ts needs
  FAIL  shard record has no rebuiltRank
  WARN  prompt lacks one of the structured headings (Role, Goal, Rules, Replica Specification)
  WARN  any other http(s) URL in index.html (e.g. an <a href>)
Exit code 1 when any slug fails.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common  # noqa: E402

URL = r"""(?:https?:)?//[^\s"'()<>]+"""
RESOURCE_PATTERNS = [
    re.compile(r"""\b(?:src|srcset|poster|data-src|data-srcset|background)\s*=\s*["']?[^"'>]*?""" + URL, re.I),
    re.compile(r"""<link\b[^>]*\bhref\s*=\s*["']?""" + URL, re.I),
    re.compile(r"""url\(\s*["']?""" + URL, re.I),
    re.compile(r"""@import\s+(?:url\()?\s*["']?""" + URL, re.I),
    re.compile(r"""\b(?:fetch|import|open|EventSource|WebSocket|sendBeacon)\s*\(\s*(?:["'`]?\w*["'`]?\s*,\s*)?["'`]""" + URL, re.I),
    re.compile(r"""\bwss?://""", re.I),
]
ANY_URL = re.compile(r"""https?://[^\s"'()<>]+""", re.I)
ALLOWED_URL = re.compile(r"""^https?://www\.w3\.org/""", re.I)
MEDIA_TAG = re.compile(r"""<\s*(video|audio)\b""", re.I)
EMBED_TAG = re.compile(r"""<\s*(iframe|object|embed)\b[^>]*\b(?:src|data)\s*=\s*["']?(?:https?:)?//""", re.I)
HEADINGS = ("Role", "Goal", "Rules", "Replica Specification")


def check_html(slug):
    fails, warns = [], []
    path = os.path.join(common.SITES_DIR, slug, "index.html")
    if not os.path.exists(path):
        return [f"index.html missing ({os.path.relpath(path, common.ROOT)})"], warns
    html, _ = common.read_text(path)
    for m in MEDIA_TAG.finditer(html):
        fails.append(f"<{m.group(1).lower()}> tag at line {html.count(chr(10), 0, m.start()) + 1}")
    seen = set()
    for pat in RESOURCE_PATTERNS + [EMBED_TAG]:
        for m in pat.finditer(html):
            snippet = m.group(0)
            if ALLOWED_URL.search(snippet.split("=", 1)[-1].strip(" \"'(")):
                continue
            line = html.count("\n", 0, m.start()) + 1
            if line not in seen:
                seen.add(line)
                fails.append(f"external resource at line {line}: {snippet[:90]}")
    for m in ANY_URL.finditer(html):
        line = html.count("\n", 0, m.start()) + 1
        if line not in seen and not ALLOWED_URL.match(m.group(0)):
            seen.add(line)
            warns.append(f"URL at line {line}: {m.group(0)[:90]}")
    return fails, warns


def check_record(slug, item):
    fails, warns = [], []
    if item is None:
        return ["no record in data/prompts/shards/awwwards*.json"], warns
    prompt = item.get("prompt") or ""
    if not prompt.strip():
        fails.append("shard prompt is empty")
    elif common.INDONESIAN.search(prompt):
        fails.append(f"shard prompt is not English (found {common.INDONESIAN.search(prompt).group(0)!r})")
    missing = [h for h in HEADINGS if not re.search(r"^#+\s*" + re.escape(h) + r"\b", prompt, re.M | re.I)
               and h not in prompt]
    if prompt.strip() and missing:
        warns.append("prompt lacks heading(s): " + ", ".join(missing))
    fails.extend("previewSite " + p for p in common.check_preview_site(item.get("previewSite")))
    if item.get("rebuiltRank") is None:
        fails.append("shard record has no rebuiltRank (run finalize.py)")
    prompt_file = common.find_prompt_file(slug)
    if prompt_file:
        text, _ = common.read_text(prompt_file)
        if text.replace("\r\n", "\n").strip() != prompt.strip():
            warns.append(f"shard prompt differs from {os.path.basename(prompt_file)} (re-run finalize.py)")
    return fails, warns


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slugs", nargs="+")
    ap.add_argument("--preview", help="validate this previewSite JSON file instead of the shard record")
    args = ap.parse_args()

    items = common.load_shard_items()
    failed = 0
    for raw in args.slugs:
        slug = common.bare_slug(raw)
        fails, warns = check_html(slug)
        if args.preview:
            preview, _ = common.load_json(args.preview)
            preview = preview.get("previewSite", preview) if isinstance(preview, dict) else preview
            fails += ["previewSite " + p for p in common.check_preview_site(preview)]
        else:
            f2, w2 = check_record(slug, items.get(slug, (None, None))[1])
            fails += f2
            warns += w2
        status = "FAIL" if fails else "OK"
        failed += bool(fails)
        print(f"{status}  {slug}")
        for msg in fails:
            print(f"   FAIL {msg}")
        for msg in warns:
            print(f"   WARN {msg}")
    print(f"\n{len(args.slugs) - failed} passed, {failed} failed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
