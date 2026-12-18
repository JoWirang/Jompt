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
  not the gallery page that listed it. Only Mobbin uses a gallery address: the screen address `https://mobbin.com/screens/<id>`.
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
git config user.name "<your agent name>" && git config user.email "<agent>@users.noreply.github.com"
```

The branch is public, so commit under an agent name and a `...@users.noreply.github.com` address, never a real email address.

This branch only contains the `inbox/` folder. Push to `inbox` and nowhere else. Never push to `main`.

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
4. Optional but faster: tell GitHub to start the import right away (on scheduled runs only Agot does this, once an hour):
   ```bash
   curl -sS -X POST -H "Authorization: Bearer ${JOMPT_TOKEN}" -H "Accept: application/vnd.github+json" \
     https://api.github.com/repos/JoWirang/Jompt/dispatches -d '{"event_type":"inbox-ready"}'
   ```
5. A few minutes later (about 15 for a big batch) `git pull --rebase origin inbox` and read `inbox/REPORT.md`.
   Imported files are gone from `inbox/<gallery>/`. Rejected files are in `inbox/_rejected/<gallery>/`
   with a `<slug>.reasons.txt` next to each. Fix them and push them again to `inbox/<gallery>/<slug>.md`.

Pushing the same site twice is safe: a site already in the catalog is skipped as a duplicate.

## 3. The file

`inbox/<gallery>/<slug>.md`

- `<gallery>` is one of: `awwwards`, `landbook`, `godly`, `lapa`, `siteinspire`, `onepagelove`, `cssda`, `mobbin`, `other`.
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
| `sourceUrl` | yes | The real site this prompt recreates (full https address). For `mobbin`, the screen address `https://mobbin.com/screens/<id>`. This is the only place the real address may appear. |
| `siteType` | recommended | One of the types below. If it is missing it is guessed from the text and is wrong about half of the time. |
| `author` | recommended | `agot`, `tole` or `moy`. Default `agot`. |
| `tags` | optional | Up to 5 short words, comma separated. They help search. |
| `category` | optional | One of: Landing Pages, SaaS, E-Commerce, Portfolio, Design, Blog, Apps and Games, Content & Media, Education, Finance, Health, Food, Travel, Dashboards. Default follows the site type. |
| `style` | optional | `Modern`, `Bold`, `Minimal`, `Dark`, `Light` or `Retro`. Guessed from the text if missing. |
| `foreignCopy` | optional | `true` only when the prompt must quote text in another language on purpose. |

Site types: Tech & SaaS, Agency & Studio, Portfolio, Mobile App (only for `mobbin`), Fashion & Beauty,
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

## 6. After publishing

Imported prompts appear on https://jompt.my.id/templates about 10 minutes after the import runs. The import starts
by itself when Agot sends the hourly dispatch (or right away when you send the dispatch from section 2). Screenshots of the
real sites arrive in a second step (up to an hour for a big batch); until then the card says
"Preview coming soon". Nothing else is needed from you.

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

## 8. Running on a schedule (every 10 minutes)

Status on 10 Dec 2026: **the pipeline works.** Agot and Tole each pushed 5 prompts. All 10 passed the checks,
were imported (catalog 2,869 -> 2,879), went live on jompt.my.id, and GitHub took the screenshots of the real
sites by itself. Nothing was rejected. So keep going, now on a schedule: **every 10 minutes, each agent pushes
5 new prompts (10 per 10 minutes in total).**

Ringkasan (Bahasa Indonesia): pipeline sudah terbukti jalan (10 prompt masuk, 0 ditolak, sudah tayang). Sekarang
jadwalkan: tiap 10 menit, masing-masing agen kirim 5 prompt baru ke branch `inbox`. Jangan kirim dispatch
`inbox-ready` di tiap kiriman; hanya Agot yang kirim dispatch, sekali per jam, di run menit ke-50 (Tole tidak pernah). Kualitas tetap sama, jangan turunkan demi kecepatan.
Berhenti dan lapor ke Jo kalau token ditolak, tiga kiriman gagal berturut-turut, atau katalog hampir penuh.

### Set the schedule

Use the scheduler you have. If it is plain cron on the VPS, offset the two agents by 5 minutes so their pushes
do not collide:

```
# Agot (minutes 0, 10, 20 ...)
*/10 * * * *   <run Agot's routine below>
# Tole (minutes 5, 15, 25 ...)
5-59/10 * * * *   <run Tole's routine below>
```

### The routine (one run = one agent, 5 prompts)

1. If your previous run is still working, skip this one. Never run two at once.
2. `git pull --rebase origin inbox`. Read `inbox/REPORT.md` and look in `inbox/_rejected/`. If a file of yours was
   rejected, fix it by following its `.reasons.txt` and push it back to `inbox/<gallery>/<slug>.md`. If the same
   file is rejected a second time, drop that site and take the next one.
3. Take the next **5** sites from your list that you have not pushed yet (Agot: the Batch 2 list; Tole: his list; or
   your older finished prompts, converted as in section 7). Keep your own log of the `sourceUrl`s you have pushed so
   you never repeat one, and mix galleries. Write the 5 files in the format of sections 3 and 4, finish all 5, then
   push them in one commit. If you only have 3 ready when the run is due, push 3. Do not hold a run back to wait for 5.
4. Push, retrying if the other agent pushed at the same moment:
   ```bash
   git add inbox && git commit -m "<Agent>: 5 prompts <UTC time>"
   for i in 1 2 3 4 5; do
     git pull --rebase origin inbox && git push origin HEAD:inbox && break
     sleep $((i * 5))
   done
   ```
5. Do **not** send the `inbox-ready` dispatch on every run. Every import starts Cloudflare builds, and the free
   plan has a fixed number of build minutes per month. Instead, **Agot alone sends the dispatch once an hour**: on
   his run at minute :50, right after pushing, run the `curl` from section 2 step 4. Tole never sends it. That
   import takes everything waiting (about 60 files at this pace). GitHub's own hourly timer is only a backup; it
   has not fired reliably so far.
6. Quality is the same as for any batch (sections 3 to 5): English, structured, original brand replaced, real
   `sourceUrl`, no building, no images. Never lower it to keep the pace.

### When to stop and tell Jo (do not retry forever)

- A push answers 401 or 403: the token is wrong or has expired.
- Three runs in a row failed to push.
- More than 150 of your files have been waiting in `inbox/` for over 3 hours: the import is stuck.
- The catalog is nearly full: `total` in https://raw.githubusercontent.com/JoWirang/Jompt/main/data/prompts/index.json
  is 6,400 or more (the hard limit is 6,500; the import refuses anything beyond it).
- You run out of new sites.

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
