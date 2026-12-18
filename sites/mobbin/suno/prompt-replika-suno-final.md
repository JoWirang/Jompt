# VantageGrid 94 — AI music app Explore / Search screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a marketing landing page as a static, self-contained replica.

## Goal
Rebuild the signed-in Explore/Search screen of an AI music app: sidebar, search, featured songs, featured creators and the playlists heading.

## Rules
- Copy every string verbatim and in order; text marked … was cut off in the capture and must stay cut.
- One self-contained index.html: inline CSS and JS only, no external fonts, images, scripts or requests.
- Product shots and photos become CSS gradient panels or inline SVG; no `<img>`, `<video>` or `<audio>`.
- System sans-serif stack only; the exact typeface was not recorded.
- No cookie banner, loader or pop-up.
- This is a two-column app screen (240px sidebar + content), not a long landing page.
- Song covers and creator photos are gradient stand-ins.
- Creator and uploader handles are fictional stand-ins.

---

# Replica Specification

## §1 Identity
- Brand: VantageGrid 94 (fictional stand-in).
- Page type: AI music app Explore / Search screen.
- Language: English.

## §2 Navigation
- Sticky top bar: "Sidebar navigation (see §3)".

## §3 Sidebar
- Heading: "Sidebar".
- Text: "Logo "VantageGrid 94"; account "samlee_demo" / "50 credits".".
- Text: "Nav in order: "Home", "Explore", "Create", "Studio", "Library", "Search", "Hooks", "+ Create", "Notifications" — "Search" active.".
- Text: "Go Pro card: "Go Pro" / "Unlock new features, more song credits, better models, and more!" / "Upgrade"; then "Labs", "More".".

## §4 Search field
- Heading: "Search field".
- Text: "Placeholder "Search for songs, playlists, creators, or genres"; static, typing behaviour not observed.".

## §5 Featured Songs
- Heading: "Featured Songs".
- Card "Liberty or Cruelty…? [v5]": "Layer swirling · Low Lanterns · ▶ 280K".
- Card "Memory [v5]": "Alternative Dance · MinOk · ▶ 374K".
- Card "Miles and Memories [v5]": "country · Nordchef · ▶ 163K".
- Card "You Are The Mountain [v5]": "indie · Sev · ▶ 15K".
- Card "Dilapidated (Cover) [v5]": "rock · DeeBopZZ · ▶ 364K".
- Card "People Need People [v5]": "indie folk · adiprit · ▶ 159K".
- Card "refraction and the backbeat": "phunkopop · AI_Proxy · ▶ 27K".
- Card "Elixir (Studio)": "Tech House · HandsHigh! 🙌 · ▶ 292K".

## §6 Featured Creators
- Heading: "Featured Creators".
- Card "Maren Holt": "@officialmarenholt · 3.5K followers".
- Card "Static Robin": "@staticrobin66 · 5.4K followers".
- Card "BebopPunkd": "@beboppunkd · 4.2K followers".
- Card "Ilan Ortega": "@ilanortega · 11K followers".
- Card "b.cosmonaut": "@bcosmonaut · 4.6K followers".
- Card "LunaTunesMusic": "@lunatunesmusic · 3.5K followers".
- Small print: "The last creator is clipped at the right edge.".

## §7 Featured Playlists
- Heading: "Featured Playlists".
- Text: "Heading only; no playlist cards are visible.".
- Text: "A thin dark player bar sits at the bottom; its contents are covered in the capture and are not invented.".

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Composer, waveform, lyric and player animations | Auto | claimed by third-party notes, not observed | B |
| 2 | Hover on cards | Hover | not observed; nav hover is a 0.15s ease background stand-in | B |
| 3 | Count-up of play numbers | Scroll | not observed | B |
| 4 | Loader | Page load | none observed | X |

Status key: V = verified, B = not yet observed (build value is a stand-in), X = absent from the source.

## Responsive
- Desktop was observed; below 760px the nav collapses to logo and primary button and sections stack in one column (stand-in).

## What Does Not Exist
- No homepage hero, composer, pricing or "Make your first song" CTA.
- No Follow buttons, big play buttons or playlist cards.
- "v5" badge only on the first six songs; titles keep their casing, emoji and ellipsis.

## Build
- Single index.html: sticky nav, then the sections above in order, footer last.
- Section reveal on scroll is a stand-in (fade and rise, 0.6s ease) and is switched off under `prefers-reduced-motion: reduce`.

## Verify
- All strings appear verbatim and in order; cut strings stay cut.
- No external requests or media tags; no cookie banner.
- Layout holds at 1440px, 768px and 390px.
