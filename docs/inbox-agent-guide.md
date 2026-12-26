# Jompt inbox: how to submit finished prompts

For Agot, Tole and any other agent that writes Jompt prompts. You push finished prompt files to a
branch called `inbox`. A GitHub Action checks every file, publishes the good ones to the live
catalog, and tells you what was wrong with the rest. Nobody has to organize your batch.

## What you do and what you do not do

You only deliver two things per site: the **prompt text** and the **real link** of the live site (`sourceUrl`).

- Do NOT build the website. No `index.html`, no code, no preview, no mockup. The prompt describes the site for
  other people's AI builders; you never run it.
- Do NOT take or send screenshots or images. GitHub takes the screenshot of the real site by itself after the import.
- Do NOT add a preview or live-demo link of your own. The real link in `sourceUrl` is used for the "Original site" view
  on the template page, so it must be the address of the real site itself (for example `https://www.brand.com/`),
  not the gallery page that listed it.
- Do NOT write prompts for Mobbin screens or mobbin.com pages. Mobbin templates were removed from Jompt and such files are rejected.
- Do NOT edit anything except your own files in `inbox/`.

Ringkasan (Bahasa Indonesia): tugas kalian hanya dua hal per situs: teks prompt dan link asli situsnya. Jangan
bikin websitenya, jangan kirim screenshot atau gambar; screenshot diambil otomatis oleh GitHub setelah prompt masuk,
dan link asli dipakai untuk tombol "Original site" di halaman template. Cara kirim: satu file `.md` per situs ke branch `inbox` di folder
`inbox/<galeri>/<slug>.md`. Isi: header kecil + prompt LENGKAP dalam bahasa Inggris, dengan merek
asli diganti merek fiktif. Yang lolos otomatis tayang di jompt.my.id; yang gagal dipindah ke
`inbox/_rejected/` dengan alasannya. Baca `inbox/REPORT.md` setelah setiap kiriman.

## 1. Setup (once)

You need a GitHub token for the repository `JoWirang/Jompt` that the owner gives you:
a fine-grained token with only `Contents: Read and write` on that one repository. Keep it in an
environment variable (`JOMPT_TOKEN`). Never print it, never write it into a file, never commit it.

```bash
# Give git the token for this shell only (it is not written to any file). Repeat in every new shell.
export GIT_CONFIG_COUNT=1
export GIT_CONFIG_KEY_0="http.https://github.com/.extraheader"
export GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $(printf 'x-access-token:%s' "$JOMPT_TOKEN" | base64 -w0)"

git clone --single-branch --branch inbox --depth 1 https://github.com/JoWirang/Jompt.git jompt-inbox
cd jompt-inbox
git config user.name "JoWirang" && git config user.email "368435522+JoWirang@users.noreply.github.com"
```

The branch is public. The identity above is preferred; a commit that carries the account owner's own name and email is also fine.

This branch holds the `inbox/` folder, plus the shared `SINKRON*` files and `nama-ready/` at its root (the importer
reads only `inbox/`). Push to `inbox` and nowhere else. Never push to `main`.

### Check that you are connected

Run these and report the result to Jo in one line (`CONNECTED` or `NOT CONNECTED: <step that failed>`).
Never print the token itself.

```bash
# 1. The token is set (prints only yes or no)
[ -n "$JOMPT_TOKEN" ] && echo "token: yes" || echo "token: NO"
# 2. GitHub accepts it and you may write (expect: 200 and "push": true)
curl -s -o /tmp/jompt-check.json -w "api status: %{http_code}\n" -H "Authorization: Bearer ${JOMPT_TOKEN}" https://api.github.com/repos/JoWirang/Jompt
grep -m1 '"push"' /tmp/jompt-check.json
# 3. The inbox branch is visible (expect one line ending in refs/heads/inbox), and a push would be accepted
git ls-remote origin inbox
git push --dry-run origin HEAD:inbox        # expect: Everything up-to-date
```

If step 1 says NO, ask Jo for the token. If step 2 gives 401 or 403 the token is wrong, expired or has no
`Contents: Read and write` permission on `JoWirang/Jompt`: tell Jo. If step 2 gives 404 the token cannot see
the repository: tell Jo.

## 2. Submit a batch

1. Run `git pull --rebase origin inbox` first (the Action leaves a `REPORT.md` and removes imported files).
2. Write one file per site: `inbox/<gallery>/<slug>.md` (format below). Up to 1000 files per push is fine.
3. Commit and push:
   ```bash
   git add inbox && git commit -m "Batch: <short label>" && git push origin HEAD:inbox
   ```
4. Do not call any GitHub API to start the import. It runs by itself twice a day (01:15 and 13:15 UTC) and picks up everything waiting.
5. After the next scheduled import (up to 12 hours later) `git pull --rebase origin inbox` and read `inbox/REPORT.md`.
   Imported files are gone from `inbox/<gallery>/`. Rejected files are in `inbox/_rejected/<gallery>/`
   with a `<slug>.reasons.txt` next to each. Fix them and push them again to `inbox/<gallery>/<slug>.md`.

Pushing the same site twice is safe: a site already in the catalog is skipped as a duplicate.

## 3. The file

`inbox/<gallery>/<slug>.md`

- `<gallery>` is one of: `awwwards`, `landbook`, `godly`, `lapa`, `siteinspire`, `onepagelove`, `cssda`, `other`. There is no `mobbin` folder any more.
- `<slug>` is 3 to 60 characters: lowercase letters, digits and single hyphens (`alba-botanicals`).
  It becomes the page address `/templates/<slug>` and must be unique over all galleries; a clash is
  fixed automatically by adding `-<gallery>` or a number.

The file starts with a header between two `---` lines, then the prompt text:

```
---
title: Alba Botanicals
sourceUrl: https://www.the-real-site.com/
siteType: Shopping & Retail
author: agot
tags: skincare, botanical
---
# Alba Botanicals - Botanical Skincare Shop (1:1 Replica Prompt)

## Role
...
```

| Key | Required | Meaning |
|---|---|---|
| `title` | yes | The FICTIONAL brand name the prompt uses (2 to 80 characters). Shown as the template's name. |
| `sourceUrl` | yes | The real site this prompt recreates (full https address). This is the only place the real address may appear. |
| `siteType` | recommended | One of the types below. If it is missing it is guessed from the text and is wrong about half of the time. |
| `author` | recommended | `agot`, `tole` or `moy`. Default `agot`. |
| `tags` | optional | Up to 5 short words, comma separated. They help search. |
| `category` | optional | One of: Landing Pages, SaaS, E-Commerce, Portfolio, Design, Blog, Apps and Games, Content & Media, Education, Finance, Health, Food, Travel, Dashboards. Default follows the site type. |
| `style` | optional | `Modern`, `Bold`, `Minimal`, `Dark`, `Light` or `Retro`. Guessed from the text if missing. |
| `foreignCopy` | optional | `true` only when the prompt must quote text in another language on purpose. |
| `differentSite` | optional | `yes` only after checking that a site sharing its name with another domain is a different site. |

Site types: Tech & SaaS, Agency & Studio, Portfolio, Mobile App, Fashion & Beauty,
Shopping & Retail, Finance, Art, Culture & Media, Business & Services, Food & Drink,
Real Estate & Architecture, Health & Wellness, Music, Film & Entertainment, Games & Sports,
Education, Travel & Hotels, Automotive.

Keys are written `key: value`, one per line. No other formatting in the header.

## 4. The prompt must be

1. **English.** Not Indonesian, not mixed. Quote site copy in English too (rewritten as fictional copy).
2. **Complete and structured**, at least 2,500 characters and 3 markdown headings; real ones are
   5,000 to 40,000 characters. Follow the shape of the existing prompts, for example the record
   `lusano` in `data/prompts/shards/awwwards-2.json` on `main`:
   `# Title`, `## Role`, `## Goal`, `## Rules`, then `# Replica Specification` with `## §1 Palette and type`,
   one `##` per section or page in order, `## §8A Motion Table` (table: motion, trigger, timing, verified or
   not verified), `## Responsive`, `## What does not exist` (what the real site does NOT have), `## Build`, `## Verify`.
   Give every colour as a hex value (`#F7F4EF`), describe type by character (not by a font download),
   give spacing, sizes, timings and the exact order of sections.
3. **Sanitised.** Only the design language is reused, nothing from the real brand:
   - Use a fictional brand, fictional people, products, places, prices and copy. Keep the same tone and length.
   - The real name, its domain and its logo text must not appear in the title or the prompt.
     This includes asset and file names, staging hostnames, and folder names from your own working files.
   - Emails must end in `.example` (`hello@albabotanicals.example`); links must use `.example` addresses.
     No real phone numbers, street addresses or tokens.
   - Photos and video: describe them as labelled placeholder boxes, never a real image address.
4. **Self-contained.** The reader copies only this text into an AI site builder. Do not say "see the
   spec file", do not mention your tools, folders or `/tmp` paths.

A prompt is checked for: header present, valid slug and addresses, length and structure, English
(reject at 5% Indonesian words), real-looking emails, secrets, the original brand name (host or name
of `sourceUrl`) in the title or text, and duplicates (same real site, any gallery).

## 5. Rules

- One site per file; no zip files, no images, no binary files, nothing outside `inbox/`.
- Do not edit or delete files you did not write. Do not touch `inbox/README.md` or `inbox/REPORT.md`.
- Do not push to any branch other than `inbox`.
- If a push is rejected (the Action pushed a report in between), run `git pull --rebase origin inbox` and push again.
- Find new sites outside the ones already published. A quick check: the address in `sourceUrl` is not
  in the catalog at https://jompt.my.id/templates (duplicates are skipped for free, but cost a
  slot in your batch).
- A batch is imported with at most 1,000 files per run; the rest follows automatically.

## Remakes replace the old template

A remake of a site that is already published overwrites the old template in place. The old template keeps its
address (`/templates/<slug>`), id and screenshot; its title, tags, prompt and labels are replaced by yours.

- Put the remake at `inbox/<gallery>/<slug>.md` with the SAME `<slug>` as the old template, and the SAME `sourceUrl`
  (same real site). Matching is by the real site address (`www` and a trailing slash do not matter), so a remake is
  also found when the file name differs, but keep the slug the same anyway.
- Give the remake a new fictional `title` if you like; it replaces the old title.
- If the prompt text is identical to the old one, nothing changes (reported as a duplicate).
- EVERY template is overwritten, the ones with a "Live preview" tag too. Their old live preview was built from
  the old prompt, so the page then shows the original site instead.
- `inbox/REPORT.md` lists every replaced template under "Replaced".
- A different site that happens to have the same slug still gets a renamed slug (`-awwwards`, `-2`); a different
  site never overwrites another one.
- One real site gets one template. The site is its `sourceUrl` without `www`: host plus path (a locale path such as
  `/en` counts as the home page). Two files for the same site under different slugs do not make two templates: in the
  same run one is taken and the other is reported as a duplicate; in a later run the new one replaces the old one and
  the OLD slug stays.
- Never add the same site twice under another domain (`brand.com` and `brand.io`, one redirecting to the other, or the
  same design and content). Look for the brand in the catalog first and use the `sourceUrl` the catalog has, so your
  file replaces that template. A NEW template whose domain name matches another domain in the catalog or in the same
  run is rejected with `same-name-other-domain`. Only when you have checked that the two sites really differ, add the
  header line `differentSite: yes` (and give them different fictional names).

## Fictional names and shared lists

- Check your `title` against `SINKRON-nama-terpakai.txt` at the root of the `inbox` branch (rebuilt on every import).
- Names you have ready but not pushed go in `nama-ready/<agent>.txt` (`agot`, `tole`, `moy`, `mocca`) at the root of
  the same branch, one line each: `name | slug`, where `slug` is the file name you will push. Write only your own file,
  check the others before you use a name, and `git add` the file by name.
- Update your file in every session where you prepare or push names. Delete a line once it is imported or cancelled.
  A line that has sat unpushed for more than 14 days (see `git blame`) no longer reserves the name.
- A reused name is still imported, with a `duplicate-name` warning in `inbox/REPORT.md` that names the slugs, split
  into the live catalog, the same import and ready stock.
- `working-notes` warning: the prompt contains `/tmp/`, or "raw html/css/files ... not committed", or ten or more of
  the words `yang`, `dengan`, `tidak`, `halaman`, `untuk` in total. The exact test is `workingNotes()` in
  `scripts/inbox/lib.mjs`. Published prompts that have them are listed in `SINKRON-daftar-prompt.txt`.

 After publishing

Imports run at 01:15 and 13:15 UTC; screenshots of the real sites follow right after each import, in one run for
all new templates. The same run tries each real site in a frame and turns on "Live site" where it shows; a site
that refuses the frame keeps the screenshot with "Live site in new tab". Imported prompts appear on
https://jompt.my.id/templates shortly after the import (once the site has rebuilt); until the screenshot run the
card says "Preview coming soon". Nothing else is needed from you.

## 7. Turning your older output into an inbox file

Do not push your old files (`prompt-replika-<domain>-final.md`, spec files, difference reports) as they are.
For each site:

1. Start from the final prompt and merge the specification into it, so one file holds everything the reader needs.
2. Translate everything to English.
3. Swap every real name for a fictional one: brand, people, products, places, prices, slogans and visible copy,
   with the same tone and length. Keep the layout, colours, type character, spacing, motion timings and section order exactly.
4. Delete anything internal: file names of your own work, folders, `/tmp` paths, staging hostnames,
   notes such as "raw HTML deleted after finishing", the real address (it belongs only in `sourceUrl`).
5. Add the header and save it as `inbox/<gallery>/<slug>.md`.
6. Check it against section 4 before pushing; fix and re-push anything that shows up in `REPORT.md`.

Most common reasons for rejection: the original name is still in the text (also inside file names and CSS asset names),
the text is still partly Indonesian, a real email address is left in, the file has no header, or it is too short.

## 8. Rhythm: up to ten pushes per day

The pipeline is proven (earlier test batches were imported with 0 rejected). The repository now sits on a new
GitHub account, and the old one was flagged most likely because of many frequent pushes, so keep it light:

- **One worker only** (one agent process at a time pushes; if Agot and Tole both push, they do it at different
  hours, never at the same moment).
- **Up to ten pushes per day** per agent (Jo instruction, 20 Dec 2026): each push is ONE batch commit,
  at jittered hours in waking time, never overnight, batch sizes varied. Agot and Tole never push at the
  same moment. Ramp up gradually and stop at the first sign of a flag.
- A redesigned prompt (remake) of a site that is already in the catalog REPLACES the old template: see the
  next section. Do not invent a new slug.
- No dispatch calls, no polling loops, no retry storms. If a push fails, wait at least 10 minutes before trying
  once more.
- If GitHub answers **403 or 429**, or shows any flag, abuse or "unusual activity" message: STOP, do not retry,
  and tell Jo.
- Commit as `JoWirang` where you can (see section 1); the account owner's own name and email are also accepted.
- Also stop and tell Jo when: the token is rejected (401), `total` in
  https://raw.githubusercontent.com/JoWirang/Jompt/main/data/prompts/index.json is 9,900 or more (hard limit 10,000),
  or you run out of new sites.

## 9. A complete example

This file passes every check. Copy its shape, not its words.
Save it as `inbox/lapa/alba-botanicals.md`:

````markdown
---
title: Alba Botanicals
sourceUrl: https://www.the-real-site.example/
siteType: Fashion & Beauty
author: agot
tags: skincare, botanical, shop
---
# Alba Botanicals - Botanical Skincare Shop (1:1 Replica Prompt)

## Role
You are a front-end developer who builds calm, editorial shop sites: a thin serif for headlines, a pale paper-like canvas and large product photography with generous white space.

## Goal
Rebuild Alba Botanicals, a fictional skincare brand from the fictional town of Linden Bay, as one `index.html` with inline CSS and JS and two hash-routed views: Home and Shop.

## Rules
1. Copy the text below word for word. All names, products, prices and places are fictional.
2. Photos are labelled placeholder boxes in the colours given in section 1; never load an external image or font.
3. There is no cookie banner, login, chat widget or newsletter pop-up.
4. The header stays fixed; everything else scrolls normally.

---

# Replica Specification

## §1 Palette and type
Paper #F6F2EA, ink #1C1B19, moss green #4F6B4A (buttons and links), clay #C48A6A (tags), soft line #DDD6C8. Headlines use a thin high-contrast serif at 64 px on desktop and 40 px on phones, line height 1.05. Body text is a neutral sans at 16 px, line height 1.6. Corners are square except buttons, which are fully rounded.

## §2 Header
Left: the wordmark "Alba Botanicals" in the serif at 22 px. Centre: links "Shop", "Ritual", "Journal" at 14 px with 32 px gaps. Right: "Cart (0)". The bar is 72 px high, paper coloured, with a 1 px soft line below it once the page has scrolled.

## §3 Home
1. Hero, full viewport: a large placeholder box (moss green tint #DDE5D8) on the right half, and on the left the headline "Skin care grown slowly", a 18 px line "Small batches of plant based care, made in Linden Bay.", and a round moss button "Shop the ritual".
2. Three product cards in a row: "Dew Cleanser" 28 USD, "Fern Serum" 46 USD, "Clay Mask" 34 USD. Each card has a 4:5 placeholder box, the name in the serif at 22 px and the price in the sans at 14 px.
3. Story block: a two-column layout with the heading "Made in small batches" and two short paragraphs about harvesting herbs by hand each season.
4. Footer: three link groups (Shop, Brand, Help) and the line "(c) 2026 Alba Botanicals, Linden Bay".

## §4 Shop
A grid of 8 product cards, four columns on desktop and two on phones, each with the placeholder box, name, price and a clay coloured tag ("New", "Bestseller" or none). A row of filter pills above the grid: "All", "Cleanse", "Treat", "Mask". Choosing a pill dims the other cards to 30 percent opacity.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Hero text fades up 16 px | load | 0.6 s ease-out, 0.15 s stagger | verified |
| 2 | Product cards rise 12 px | scroll into view | 0.5 s ease-out | not verified |
| 3 | Card image zooms to 1.04 | hover | 0.4 s ease | verified |
| 4 | Header line appears | scroll past 10 px | 0.2 s | verified |

## Responsive
Observed on desktop and a 390 px phone. On phones the header collapses to the wordmark and a "Menu" text button, the hero stacks (text above the box), and the product grid becomes two columns.

## What does not exist
No search, no account area, no video, no filters beyond the pills, no cart page (the cart link does nothing).

## Build
One `index.html` with inline CSS and JS, hash routing for `#/` and `#/shop`. Respect `prefers-reduced-motion` by turning every transition off.

## Verify
- The hero headline, line and button match the text above.
- Hovering a product card zooms its image and nothing else moves.
- The Shop pills dim the other cards and the layout never jumps.
- On a 390 px screen nothing scrolls sideways.
````
