#!/usr/bin/env python3
"""Record one rebuilt awwwards site in the shard, manifest and build progress.

Run it after the site's prompt file, index.html and sanitised md files are
written. It is idempotent: running it again for the same slug updates the
same records and never duplicates a list entry or bumps rebuiltRank.

Usage:
  python scripts/batch/finalize.py SLUG PREVIEW.json [--batch 3] [--date 2026-12-07] [--requested 50]

PREVIEW.json holds the previewSite object: {brand, palette, nav, sections}.
--batch defaults to the batch in sites/batch-claims.json that claims SLUG.
--requested defaults to the size of that claim (used only when the batch
entry is created in build-progress.json).

What it changes:
  data/prompts/shards/awwwards*.json  record: prompt (the site's prompt file,
      stripped), promptExcerpt, previewSite, updatedAt, title (= brand),
      sanitised, rebuiltRank (max over all shards + 1, kept if already set)
  sites/manifest.json  entry: generic_brand (= brand), bespoke_rebuilt,
      english_prompt, sanitised, has_html / files (index.html)
  sites/build-progress.json  completed list + the batch entry
      (batch_index, date, requested, passed, failed, slugs)
"""
import argparse
import datetime
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common  # noqa: E402


def claim_for(slug):
    for claim in common.load_claims()["claims"]:
        if slug in {common.bare_slug(s) for s in claim.get("slugs", [])}:
            return claim
    return None


def update_shard(slug, preview, date):
    shard_items = common.load_shard_items()
    if slug not in shard_items:
        sys.exit(f"{slug}: no record in data/prompts/shards/awwwards*.json")
    path = shard_items[slug][0]
    prompt_file = common.find_prompt_file(slug)
    if not prompt_file:
        sys.exit(f"{slug}: no prompt*.md file in sites/awwwards/{slug}")
    prompt, _ = common.read_text(prompt_file)
    prompt = prompt.replace("\r\n", "\n").strip()
    word = common.INDONESIAN.search(prompt)
    if word:
        sys.exit(f"{slug}: {os.path.basename(prompt_file)} is not rewritten in English yet (found {word.group(0)!r})")

    data, crlf = common.load_json(path)
    item = next(i for i in data["items"] if i["slug"] == slug)
    rank = item.get("rebuiltRank")
    if not isinstance(rank, int):
        rank = common.max_rebuilt_rank() + 1
    item["title"] = preview["brand"]
    item["promptExcerpt"] = common.make_excerpt(prompt)
    item["prompt"] = prompt
    item["previewSite"] = preview
    item["updatedAt"] = date
    item["sanitised"] = True
    item["rebuiltRank"] = rank
    common.save_shard(path, data, crlf)
    return os.path.relpath(path, common.ROOT), rank, os.path.basename(prompt_file)


def update_manifest(slug, brand):
    data, crlf = common.load_json(common.MANIFEST)
    entry = next((e for e in data["sites"] if e.get("gallery") == common.GALLERY and e["slug"] == slug), None)
    if entry is None:
        sys.exit(f"{slug}: no awwwards entry in sites/manifest.json")
    if os.path.exists(os.path.join(common.SITES_DIR, slug, "index.html")):
        files = entry.setdefault("files", [])
        if "index.html" not in files:
            files.insert(0, "index.html")
        entry["has_html"] = True
    entry["sanitised"] = True
    entry["generic_brand"] = brand
    entry["bespoke_rebuilt"] = True
    entry["english_prompt"] = True
    common.save_pretty_json(common.MANIFEST, data, crlf)


def update_progress(slug, batch, date, requested):
    data, crlf = common.load_json(common.PROGRESS)
    key = f"{common.GALLERY}/{slug}"
    completed = data.setdefault("completed", [])
    if key not in completed:
        completed.append(key)
    batches = data.setdefault("batches", [])
    entry = next((b for b in batches if str(b.get("batch_index")) == str(batch)), None)
    if entry is None:
        entry = {"batch_index": batch, "date": date, "requested": requested, "passed": 0, "failed": 0, "slugs": []}
        batches.append(entry)
    slugs = entry.setdefault("slugs", [])
    if key not in slugs:
        slugs.append(key)
    entry["passed"] = len(slugs)
    common.save_pretty_json(common.PROGRESS, data, crlf)
    return entry


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug")
    ap.add_argument("preview_json", help="path to the previewSite JSON file")
    ap.add_argument("--batch", help="batch number or label, e.g. 3 or 2c (default: the claim that holds the slug)")
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    ap.add_argument("--requested", type=int, help="batch size when the batch entry is created")
    args = ap.parse_args()

    slug = common.bare_slug(args.slug)
    if slug in common.PROTECTED:
        sys.exit(f"{slug} is protected and must never be regenerated")
    if not os.path.isdir(os.path.join(common.SITES_DIR, slug)):
        sys.exit(f"{slug}: folder sites/awwwards/{slug} not found")

    preview, _ = common.load_json(args.preview_json)
    if isinstance(preview, dict) and "previewSite" in preview:
        preview = preview["previewSite"]
    problems = common.check_preview_site(preview)
    if problems:
        sys.exit(f"{slug}: previewSite is invalid:\n  " + "\n  ".join(problems))
    preview = {k: preview[k] for k in ("brand", "palette", "nav", "sections")}
    preview["palette"] = {k: preview["palette"][k] for k in common.PALETTE_KEYS}

    claim = claim_for(slug)
    batch = args.batch if args.batch is not None else (claim or {}).get("batch")
    if batch is None:
        sys.exit(f"{slug}: not in any claim; pass --batch N")
    if isinstance(batch, str) and batch.isdigit():
        batch = int(batch)
    requested = args.requested or (len(claim["slugs"]) if claim else 1)

    shard, rank, prompt_name = update_shard(slug, preview, args.date)
    update_manifest(slug, preview["brand"])
    entry = update_progress(slug, batch, args.date, requested)
    print(f"{slug}: shard {shard} rank {rank} (prompt {prompt_name}); "
          f"manifest flags set; batch {batch} passed {entry['passed']}/{entry['requested']}")


if __name__ == "__main__":
    main()
