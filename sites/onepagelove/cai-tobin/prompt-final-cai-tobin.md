# ClearLedger 14 — Diver Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial one-page athlete portfolios with a navy split hero, condensed display type and clean result cards.

## Goal
Build a 1:1 replica of the ClearLedger 14 site (clearledger14.example), a one-page portfolio for a springboard and platform diver. One `index.html`; tab title "ClearLedger 14".

## Rules
- Copy text verbatim from this spec; never invent copy. The only heading is the H1 "ClearLedger 14"; section labels ("Personal bests", "Dive List", "Results", "Meet the Diver") are plain text, not headings.
- No visible navigation menu, no cookie banner, no pop-up, no loader.
- No video, audio, iframe or external image. Video panels and the hero photo are labelled placeholders (CSS gradients / inline SVG).
- Fonts: a condensed display sans (headings), a display serif and a neutral grotesk (body), all as generic stacks.
- Colours: navy #0f1f3d, navy2 #1a3260, navy-light #243b6e, red #d63c2a, gold #f0c040, muted #6b7a99, border #dde1ea, off-white #f4f5f7.

---

# Replica Specification

## §1 Identity
ClearLedger 14 — springboard & platform diver. One-page personal portfolio with a dark navy left panel, a large two-line name, a photo of the diver on a high indoor platform, personal bests, a dive list, competition results, an intro and a minimal footer. No products, prices or testimonials.

## §2 Hero
- Left navy panel (#0f1f3d): red eyebrow "SPRINGBOARD & PLATFORM DIVER"; H1 "ClearLedger 14" on two lines ("CL" in white above "ClearLedger 14" in red), with a load-in slide-up (heroSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards); links "PHOTOS →" and "CLIPS →".
- Right: photo panel of the diver standing on a high platform over an indoor pool (labelled placeholder). The source photo is the poster of an autoplaying muted looping hero video.
- The hero text was briefly blank/delayed on first paint in observation; the build uses the measured load-in instead.

## §3 Personal bests
Label "Personal bests" with three items: "10m platform", "3m springboard", "1m springboard".

## §4 Dive List
Label "Dive List" with two looping dive clip panels (labelled placeholders, no playback).

## §5 Results
Label "Results" and three cards:
- "World Diving Championships" / "Coralport" / "31st of 41 | 10m Platform"
- "Summer Games 2024" / "Lumenne" / "38th of 40 | 3m Springboard"
- "World Diving World Cup" / "Vallecida" / "11th of 13 | 3m Synchronised"
A small note panel lists the listing-only details: "World Diving Championships | Coralport | Feb 2024"; "National Open Championships | Bayreach | Jun 2024"; "National Diving Grand Prix 2 | 2023".

## §6 Meet the Diver
Label "Meet the Diver", line "My favourite dive is...", and a short intro summary: grew up in Harbourton, played in pools and at the beach from a young age, loved the water early, started diving around age 10 after trying gymnastics, and developed through club and squad training.

## §7 Footer
"@clearledger14", "@clearledger14", "2026". No email, address or phone.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero load-in (heroSlideUp, forwards) | 0.6s | cubic-bezier(0.22,1,0.36,1) | verified |
| 2 | heroFadeIn keyframe (opacity 0→1), defined but unused | not recorded | not recorded | verified |
| 3 | Ticker (tick, rule exists, no ticker element in markup) | 22s | linear infinite | verified |
| 4 | Most common transition | 0.2s | ease | verified |
| 5 | Opacity/transform transition | 0.5s | cubic-bezier(0.22,1,0.36,1) | verified |
| 6 | Opacity transition | 0.8s | ease | verified |
| 7 | Opacity transition | 1.2s | ease | verified |
| 8 | Transform transition | 0.45s | cubic-bezier(0.22,1,0.36,1) | verified |
`html { scroll-behavior: smooth }`.

## Responsive
Hero is a two-column grid; below 768px it stacks to one column. The origin block uses a 220px + 1fr grid. Only desktop was observed.

## What Does Not Exist
- No nav menu, cookie banner, newsletter, prices, testimonials, email, address or phone.
- The raw stat bar ("3× Regional Champion", Nationals placings, "215 PB · 3m Springboard") and detailed scores exist only in raw markup and are not built.
- Sub-paths (/pricing, /about, /blog, /contact, /careers) are static-host 404 pages ("404", "File not found"); not built.

## Build
One self-contained `index.html`: inline CSS and JS, generic font stacks, CSS-gradient placeholders, `prefers-reduced-motion` support, no external resources.

## Verify
- Exactly one H1; section labels are not headings.
- Three result cards with the exact copy above; footer shows only the two handles and "2026".
- No `<video>`, `<audio>`, `<iframe>`, external fonts or http(s) resources.
