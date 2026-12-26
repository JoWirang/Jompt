# Inbox import pipeline

New prompts reach the catalog without anyone organizing them by hand. An agent (Agot, Tole, any
author with a token) pushes finished prompt files to a branch called `inbox`; a GitHub Action
checks them, writes the good ones into the catalog on `main`, and reports the rest. Cloudflare then
deploys `main` as usual, and the capture-originals workflow takes screenshots of the real sites.

What an agent has to do is written in [inbox-agent-guide.md](inbox-agent-guide.md) (a copy lives at
`inbox/README.md` on the inbox branch and is refreshed on every run).

## Flow

```
agent ──push inbox/<gallery>/<slug>.md──▶ branch `inbox` (orphan, only inbox/)
      (one push per day)         .github/workflows/import-inbox.yml   (timer at 01:15 and 13:15 UTC, or by hand)
                                            1. peek       any files waiting?
                                            2. import     scripts/inbox/import.mjs --apply  (writes data/ in the runner)
                                            3. build gate npm ci && npm run cf:build  (what Cloudflare runs)
                                            4. publish    commit "Import N prompts from the inbox", push main
                                            5. tidy       delete imported files, move rejects to inbox/_rejected/,
                                                          write inbox/REPORT.md, push inbox
                                            (screenshots: capture-originals.yml runs right after each import, and at 02:00 and
                                             14:00 UTC; it also tries each real site in the page's frame, one commit per run)
```

Nothing reaches `main` unless the build gate passes. A failed run leaves the inbox untouched and writes a
short note into `inbox/REPORT.md`. Re-running is safe: the import is idempotent (an imported site is a
duplicate the second time).

## What is checked (scripts/inbox/lib.mjs, import.mjs)

| Check | Result |
|---|---|
| header (`title`, `sourceUrl`), slug, URL shape | reject |
| same real site already in the catalog as a normal record (host + path, `www` and `/en` ignored), or the same file name on another page of that host | remake: the old record is replaced in place (id, slug, price kept; title, tags, prompt, labels, `updatedAt` new; an old live rebuild is taken off the record, its files stay); listed under "Replaced" in the report |
| same remake with an unchanged prompt, or a bare gallery home page as `sourceUrl` | duplicate: removed, old record kept |
| same real site in `sites/manifest.json` aliases, or earlier in the batch | duplicate: removed, not an error |
| length 2,500 to 120,000 characters, at least 3 markdown headings | reject |
| English: 5% or more common Indonesian words, or under 10% common English words | reject (`foreignCopy: true` makes it a warning) |
| real-looking email, API keys or tokens | reject |
| the original brand (host or name of `sourceUrl`) in the title or the text | reject; names that are ordinary words (found in over 1% of existing prompts) are ignored |
| no hex colours, real links, phone number | warning, imported anyway |

Run against the existing catalog, 2,344 of 2,845 prompts would pass (342 mention their original name, 143 are
still partly Indonesian); `npm run inbox:test -- --catalog` prints the numbers.

Derived fields: `siteType` from the header, else a keyword model (`site-type-model.json`, about 48% right, the
report lists low-confidence guesses); `category` from the site type; `style` from the header or the text;
`id` = `inb-<hash of slug>`; `previewSite` is `null` (these templates show a screenshot, not a rebuild).

New shards are written append-only (`shards/<gallery>-N.json`, 100 records each). Records are listed without a
`sites/<gallery>/<slug>/` folder; only the 24 seed mockups (`fp-` ids) are hidden.

## Switches and limits

- `MAX_PER_RUN` (ci.sh, default 1000) and the workflow's `timeout-minutes`: a bigger inbox is imported in several runs;
  the workflow starts itself again while files remain.
- `MAX_CATALOG` (import.mjs, 10,000 records): each record costs about 1 Cloudflare static file (screenshots are served
  by a second Worker, see cloudflare.md) and the free plan allows 20,000 per deploy. `cf:build` enforces the real limit.
- Card index: `thumb` is only stored for rebuilt templates, which shrank `cards.generated.json` from 1.8 MB to 1.1 MB and
  pays for the extra rows (CPU per request on the free plan is tight, see cloudflare.md).

## Setup (done once by the owner)

1. The orphan branch `inbox` exists (created with `inbox/README.md`).
2. Create a fine-grained personal access token: Resource owner JoWirang, only repository `Jompt`, permission
   `Contents: Read and write` (nothing else), 90-day expiry. Give it to the VPS as `JOMPT_TOKEN`.
3. Nothing else: the workflow uses the built-in `GITHUB_TOKEN` with `contents: write`.
   The ruleset "protect main" (no deletions, no force pushes) does not block it.

A token holder can also push to `main`; the guide tells agents not to. Use a short expiry and rotate it.

## Operating it

- Look at a run: Actions tab, "Import inbox"; the report is in the job summary and in `inbox/REPORT.md`.
- Check files before pushing: `npm run inbox:check -- <folder with <gallery>/<slug>.md files>` (writes `import-report.md`, imports nothing).
- Change a rule: `scripts/inbox/lib.mjs` (thresholds in `LIMITS`), then `npm run inbox:test`.
- Retrain the site type guesser after a big import: `npm run inbox:train`.
- Stop imports: disable the workflow in the Actions tab, or delete the `inbox` branch.

## Not built (options)

- An AI step that rewrites rejected files (translate, swap the brand) before checking again. It needs an API key
  stored as a repository secret and costs money per file; today the agents are expected to deliver finished files.
- Accepting pull requests from outside contributors. The branch design keeps the pipeline closed to anyone without write access.
