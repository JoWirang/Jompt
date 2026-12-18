#!/usr/bin/env python3
"""
Cek & bersihkan duplikat folder/file lama di C:\\RifalJo\\Kumpulan FAL\\FalWeb
terhadap 2.848 unique site di repo Jompt (sites/manifest.json).

Cara pakai (di Windows PowerShell):
  1. Dry-run (hanya cek laporan duplikat, tidak mengubah file):
     python scripts/dedupe-local-falweb.py "C:\\RifalJo\\Kumpulan FAL\\FalWeb"

  2. Pindahkan item yang duplikat ke folder backup _duplicates_backup:
     python scripts/dedupe-local-falweb.py "C:\\RifalJo\\Kumpulan FAL\\FalWeb" --apply
"""
import argparse
import json
import os
import re
import shutil
from urllib.parse import urlparse

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(SCRIPT_DIR)
MANIFEST_PATH = os.path.join(REPO_ROOT, "sites", "manifest.json")


def norm_url(u: str | None) -> str | None:
    if not u:
        return None
    u = u.strip().strip('`"\'<>()[].,;')
    if not u.startswith(("http://", "https://")):
        return None
    p = urlparse(u.lower())
    host = p.netloc[4:] if p.netloc.startswith("www.") else p.netloc
    if not host or "." not in host:
        return None
    path = p.path.rstrip("/")
    query = ("?" + p.query) if p.query else ""
    return f"{host}{path}{query}"


NON_SITE_MDS = {"readme.md", "prompt-umum-replika-1-1.md"}


def is_site_folder(fns: list[str]) -> bool:
    return any(
        f == "index.html" or (f.lower().endswith(".md") and f.lower() not in NON_SITE_MDS)
        for f in fns
    )


def extract_urls_from_folder(folder: str) -> list[str]:
    urls = []
    for fn in sorted(os.listdir(folder)):
        if not fn.lower().endswith(".md") or fn.lower() in NON_SITE_MDS:
            continue
        p = os.path.join(folder, fn)
        if not os.path.isfile(p):
            continue
        with open(p, encoding="utf-8", errors="replace") as fp:
            head = "\n".join(fp.read(8192).splitlines()[:45])
        for m in re.finditer(r"https?://[^\s\)\]>\"'`]+", head):
            nu = norm_url(m.group(0))
            if nu and nu not in urls:
                urls.append(nu)
    return urls


def extract_html_brand_tokens(folder: str) -> list[str]:
    tokens = []
    idx = os.path.join(folder, "index.html")
    if not os.path.isfile(idx):
        return tokens
    with open(idx, encoding="utf-8", errors="replace") as fp:
        txt = fp.read(16384).lower()
    for m in re.finditer(r"\b(?:https?://)?(?:www\.)?([a-z0-9-]+)\.[a-z]{2,10}\b", txt):
        tok = m.group(1)
        if tok not in tokens:
            tokens.append(tok)
    return tokens


def folder_slug_candidates(folder: str) -> tuple[list[str], list[str]]:
    name = os.path.basename(folder).lower()
    raw = name
    stripped = re.sub(r"^\d+-", "", name)
    paren_clean = re.sub(r"^\d+\s*-\s*", "", name).split("(")[0].strip()
    title_slug = re.sub(r"[^a-z0-9]+", "-", paren_clean).strip("-")
    compact = re.sub(r"[^a-z0-9]+", "", paren_clean)
    slugs = []
    for c in (raw, stripped, title_slug):
        if c and c not in slugs:
            slugs.append(c)
    compacts = [compact] if compact else []
    return slugs, compacts


def main():
    parser = argparse.ArgumentParser(description="Cek & bersihkan duplikat FalWeb lokal vs Jompt/sites")
    parser.add_argument("target_dir", help="Path folder FalWeb lokal yang mau dicek")
    parser.add_argument("--apply", action="store_true", help="Pindahkan folder duplikat ke _duplicates_backup")
    args = parser.parse_args()

    manifest = json.load(open(MANIFEST_PATH, encoding="utf-8"))
    url_index: dict[str, dict] = {}
    base_url_index: dict[str, dict] = {}
    slug_index: dict[str, dict] = {}
    compact_index: dict[str, dict] = {}
    for s in manifest["sites"]:
        s_slug = s["slug"].lower()
        slug_index[s_slug] = s
        slug_no_num = re.sub(r"^\d+-", "", s_slug)
        slug_index.setdefault(slug_no_num, s)
        compact_index.setdefault(re.sub(r"[^a-z0-9]+", "", slug_no_num), s)
        if s.get("url"):
            host_label = s["url"].split("/")[0].split(".")[0].lower()
            compact_index.setdefault(re.sub(r"[^a-z0-9]+", "", host_label), s)
        for a in s.get("aliases", []):
            url_index[a] = s
            base_url_index.setdefault(a.split("?")[0], s)
        if s.get("url"):
            url_index[s["url"]] = s
            base_url_index.setdefault(s["url"].split("?")[0], s)

    target = os.path.abspath(args.target_dir)
    if not os.path.isdir(target):
        raise SystemExit(f"Folder tidak ditemukan: {target}")

    abs_repo = os.path.abspath(REPO_ROOT)
    abs_target_sites = os.path.abspath(os.path.join(target, "sites"))
    backup_dir = os.path.join(target, "_duplicates_backup")
    dupes = []
    unique_local = []

    for dp, dn, fns in os.walk(target):
        abs_dp = os.path.abspath(dp)
        if (
            abs_dp == abs_repo
            or abs_dp.startswith(abs_repo + os.sep)
            or abs_dp == abs_target_sites
            or abs_dp.startswith(abs_target_sites + os.sep)
            or "_duplicates_backup" in dp
            or ".git" in dp
            or "node_modules" in dp
        ):
            dn[:] = []
            continue
        if abs_dp == target:
            continue
        if not is_site_folder(fns):
            continue
        # Stop descending into nested HTML build subdirs once a site folder is identified
        dn[:] = []

        urls = extract_urls_from_folder(dp)
        matched_site = next((url_index[u] for u in urls if u in url_index), None)
        reason = "URL match" if matched_site else None
        if not matched_site:
            matched_site = next(
                (base_url_index[u.split("?")[0]] for u in urls if u.split("?")[0] in base_url_index),
                None,
            )
            if matched_site:
                reason = "Base URL match"
        if not matched_site:
            slug_cands, compact_cands = folder_slug_candidates(dp)
            matched_site = next((slug_index[c] for c in slug_cands if c in slug_index), None)
            if matched_site:
                reason = "Slug match"
            else:
                matched_site = next((compact_index[c] for c in compact_cands if c in compact_index), None)
                if matched_site:
                    reason = "Name/Domain match"
        if not matched_site and not urls:
            for tok in extract_html_brand_tokens(dp):
                if tok in slug_index:
                    matched_site = slug_index[tok]
                    reason = "HTML token match"
                    break
                if tok in compact_index:
                    matched_site = compact_index[tok]
                    reason = "HTML domain label match"
                    break
        if matched_site:
            dupes.append((dp, reason, matched_site["path"], matched_site["url"]))
        else:
            unique_local.append((dp, urls[:1]))

    print(f"Total folder situs lokal ditemukan : {len(dupes) + len(unique_local)}")
    print(f"Sudah ada di Jompt/sites (duplikat): {len(dupes)}")
    print(f"Belum ada di Jompt/sites (unik baru): {len(unique_local)}")

    for dp, reason, mpath, murl in dupes[:30]:
        print(f"  [DUPE - {reason}] {os.path.relpath(dp, target)}  ==>  {mpath} ({murl})")
    if len(dupes) > 30:
        print(f"  ... dan {len(dupes) - 30} duplikat lainnya.")

    if unique_local:
        print("\nContoh folder lokal yang BELUM ada di Jompt/sites:")
        for dp, u in unique_local[:20]:
            print(f"  [UNIK BARU] {os.path.relpath(dp, target)} ({u[0] if u else 'tanpa URL'})")

    if args.apply and dupes:
        os.makedirs(backup_dir, exist_ok=True)
        for dp, _, _, _ in dupes:
            rel = os.path.relpath(dp, target)
            dst = os.path.join(backup_dir, rel)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.move(dp, dst)
        print(f"\nSelesai! {len(dupes)} folder duplikat dipindahkan ke: {backup_dir}")
    elif dupes:
        print("\nMode dry-run: tidak ada file yang diubah. Jalankan dengan --apply untuk memindahkan duplikat.")


if __name__ == "__main__":
    main()
