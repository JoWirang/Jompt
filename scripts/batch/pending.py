#!/usr/bin/env python3
"""Print the pending awwwards slugs in alphabetical order.

A slug is DONE when any of these hold:
  - "awwwards/<slug>" is in sites/build-progress.json "completed"
  - its sites/manifest.json entry has bespoke_rebuilt: true
  - its shard record has a previewSite AND a rebuiltRank
Protected slugs (Adcker) are never pending. Everything else is pending.

Usage:
  python scripts/batch/pending.py                      # all pending slugs
  python scripts/batch/pending.py --after hilden-kaira --count 50
  python scripts/batch/pending.py --exclude-claims --count 5
  python scripts/batch/pending.py --exclude-claims --count 50 \
      --claim 4 --owner thread-batch-4 [--date 2026-12-08]
  python scripts/batch/pending.py --status SLUG [SLUG ...]   # DONE / CLAIMED / PENDING per slug

--claim appends the printed slugs as a new claim to sites/batch-claims.json
(refused if that batch number is already claimed).
"""
import argparse
import datetime
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common  # noqa: E402


def done_slugs():
    progress, _ = common.load_json(common.PROGRESS)
    done = {common.bare_slug(s) for s in progress.get("completed", []) if s.startswith(common.GALLERY + "/")}
    for slug, entry in common.manifest_entries().items():
        if entry.get("bespoke_rebuilt") is True:
            done.add(slug)
    for slug, (_, item) in common.load_shard_items().items():
        if item.get("previewSite") and item.get("rebuiltRank") is not None:
            done.add(slug)
    return done


def claimed_slugs():
    """{slug: (batch, owner)} for every claim in sites/batch-claims.json."""
    out = {}
    for claim in common.load_claims()["claims"]:
        for s in claim.get("slugs", []):
            out[common.bare_slug(s)] = (claim.get("batch"), claim.get("owner"))
    return out


def all_slugs():
    return sorted(common.manifest_entries().keys())


def pending_slugs(after=None, exclude_claims=False):
    done = done_slugs()
    claims = claimed_slugs() if exclude_claims else {}
    out = []
    for slug in all_slugs():
        if slug in done or slug in common.PROTECTED or slug in claims:
            continue
        if after and slug <= after:
            continue
        out.append(slug)
    return out


def add_claim(batch, owner, date, slugs):
    data = common.load_claims()
    if any(str(c.get("batch")) == str(batch) for c in data["claims"]):
        sys.exit(f"batch {batch} is already claimed in sites/batch-claims.json; pick another number")
    taken = claimed_slugs()
    clash = [s for s in slugs if s in taken]
    if clash:
        sys.exit(f"already claimed: {', '.join(clash)}")
    crlf = False
    if os.path.exists(common.CLAIMS):
        _, crlf = common.load_json(common.CLAIMS)
    data["claims"].append({"batch": batch, "owner": owner, "date": date, "slugs": slugs})
    common.save_pretty_json(common.CLAIMS, data, crlf)
    print(f"claimed batch {batch} for {owner}: {len(slugs)} slugs ({slugs[0]} .. {slugs[-1]})", file=sys.stderr)


def print_status(slugs):
    done = done_slugs()
    claims = claimed_slugs()
    known = set(all_slugs())
    for raw in slugs:
        slug = common.bare_slug(raw)
        if slug not in known:
            state = "UNKNOWN (no awwwards manifest entry)"
        elif slug in common.PROTECTED:
            state = "PROTECTED (never regenerate)"
        elif slug in done:
            state = "DONE"
        elif slug in claims:
            batch, owner = claims[slug]
            state = f"CLAIMED by batch {batch} ({owner})"
        else:
            state = "PENDING"
        print(f"{slug}\t{state}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--after", help="only slugs that sort strictly after this slug")
    ap.add_argument("--count", type=int, help="print at most N slugs")
    ap.add_argument("--exclude-claims", action="store_true", help="skip slugs claimed in sites/batch-claims.json")
    ap.add_argument("--claim", type=int, metavar="BATCH", help="record the printed slugs as a claim for this batch number")
    ap.add_argument("--owner", help="claim owner, e.g. thread-batch-4 (required with --claim)")
    ap.add_argument("--date", default=datetime.date.today().isoformat(), help="claim date (default today)")
    ap.add_argument("--status", nargs="+", metavar="SLUG", help="print DONE/CLAIMED/PENDING for these slugs and exit")
    args = ap.parse_args()

    if args.status:
        print_status(args.status)
        return
    if args.claim is not None and not (args.owner and args.exclude_claims and args.count):
        sys.exit("--claim needs --owner, --exclude-claims and --count")

    slugs = pending_slugs(common.bare_slug(args.after) if args.after else None, args.exclude_claims)
    if args.count is not None:
        slugs = slugs[: args.count]
    for slug in slugs:
        print(slug)
    if args.claim is not None:
        if not slugs:
            sys.exit("nothing pending to claim")
        add_claim(args.claim, args.owner, args.date, slugs)


if __name__ == "__main__":
    main()
