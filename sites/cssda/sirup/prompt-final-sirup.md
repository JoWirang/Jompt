# Lumen Craft West — Musician Official Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a Japanese musician's official homepage as a faithful, self-contained static replica.

## Goal
Recreate the Lumen Craft West homepage: fixed header with turquoise script logo and section nav, black hero with a large turquoise script wordmark, sections NEWS, LIVE, MEDIA, MUSIC (5-release carousel), BIO, GOODS and VIDEO (three music-video panels), and a minimal footer with a teal back-to-top button.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts, iframes or requests.
- The homepage has no H1. Section titles use h2.
- NEWS, LIVE and MEDIA item titles were unreadable, so build them as clearly marked summaries, not invented headlines. Release names in MUSIC were unreadable: show unnamed covers.
- Video embeds become labelled panels. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Lumen Craft West — https://lumencraftwest.example. Title "Lumen Craft West Official Site".
- Type: official site of a Japanese solo artist.
- Palette: black #000, white #fff, muted #9b9b9b, turquoise #00d0bc (section titles, active pager, back-to-top) and #21ccbc (hover, logo). Animated background rows cycle #33baab → #e33b9e → #4961d7 → #2ea85c → #2bb8ed → #dd5135 over 30s.
- Type: a script face for the logo/wordmark; plain sans elsewhere (generic stacks).

## §2 Header (fixed)
- Script logo "Lumen Craft West"; nav "HOME NEWS LIVE MEDIA MUSIC BIO VIDEO GOODS CONTACT APP EN"; six social icons. Header opacity transitions over .2s.

## §3 Hero
- Black, with the large turquoise script wordmark "Lumen Craft West" right of centre, lower half. No other text.

## §4 NEWS
- Dated announcements with Japanese titles, including an item dated 2026.11.26 (summary).

## §5 LIVE
- Tour dates, venues and ticket status, including a sold-out item (summary). Hover on a live title turns it #21ccbc over .2s.

## §6 MEDIA
- Dated TV and radio appearances (summary).

## §7 MUSIC
- Carousel of 5 releases (names unreadable), pager "1 2 3 4 5", controls "‹" / "›".

## §8 BIO / GOODS
- Headings only; no readable sub-copy.

## §9 VIDEO
- Three video panels: "Lumen Craft West - TIRED (Official Music Video)", "Lumen Craft West - Not AI (Official Music Video)", "Lumen Craft West - 今夜 (Official Music Video)".

## §10 Footer
- "© Lumen Craft West" only; round teal back-to-top arrow bottom right.

## §11 Other pages (documented)
- /pricing, /blog, /careers: H1 "404", "Page not found.".
- /about: BIOGRAPHY page with a large portrait, no H1.
- /contact: H1 "CONTACT", H4 "お問い合わせ先", H1 "株式会社ルーメン", form お名前 / メール / 件名 / メッセージ / 送信する.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header fixed | not recorded | not recorded | Not verified |
| 2 | Banner carousel auto | not recorded | not recorded | Not verified |
| 3 | MUSIC carousel auto | not recorded | not recorded | Not verified |
| 4 | VIDEO carousel auto | not recorded | not recorded | Not verified |
| 5 | Animated background | 30s, infinite alternate | ease | Verified |
| 6 | Header opacity | .2s | ease | Verified |
| 7 | Live title hover | .2s | ease | Verified |

## Responsive
- Content width 1000px with 20px padding; breakpoints 440px, 767px and 870px.

## What Does Not Exist
- No homepage H1, no video element, no footer contact details, no cookie banner.

## Build
- Single `index.html`; the MUSIC carousel is driven by the pager and arrows.

## Verify
- No invented titles; pager works; back-to-top scrolls up; no network requests; reduced motion stops the background cycle.
