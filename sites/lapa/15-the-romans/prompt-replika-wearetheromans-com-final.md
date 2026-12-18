# Kern & Measure Lab — Creative PR Agency Company Profile (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild Kern & Measure Lab (kernmeasurelab.example), a fictional creative PR agency site, exactly 1:1: copy, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
Build a self-contained replica: homepage (`index.html`) plus Work and About views sharing the same header and footer. English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim, all-caps stays all-caps. Keep the three dots after "PR" in "BYE BYE BORING PR...".
- Keep numbers exactly: "131,271", "© 2026 Kern & Measure Lab", "Agency of The Year 2018-2026" (gallery description).
- Add nothing: no extra sections, cookie banner, badges, tickers or arrows. Consumer, Join Us, Latest, Contact and Specialisms pages are not built (content not observed).
- The "Offices" dialog shows only the five office names from the footer. The hero video is a labelled placeholder. The newsletter form has no real submit.
- Keep the multi-page architecture; do not merge into one page or add pages.
- The Dubai office clock is a live clock (UTC+4); its placement next to Dubai in the footer is an assumption.
- Headlines are bold condensed caps; never so heavy that words break. No accent colour.
- Only the verified motion exists; add no other animation.
- Case and hero photos are copyrighted: use labelled gradient placeholders.

---

# Replica Specification

## §1 Identity
Kern & Measure Lab — kernmeasurelab.example — company profile for a creative PR agency, multi-page, no login. Gallery description (not live site copy): "Agency of The Year 2018-2026. The most awarded creative agency in the world. PR specialist in Consumer, Sports and Entertainment, Corporate, and Social. Part of the Harbour family." Colours: black hero and dark sections #000000–#111111, white sections #FFFFFF, white text on black, black text on white, small grey labels #8A8A8A. Type: a bold condensed grotesque in caps (generic condensed stack) for headlines, plain sans for body.

## §2 Header
Left: text wordmark "Kern & Measure Lab". Centre, all caps: "WORK" / "ABOUT" / "SPECIALISMS" / "JOIN US" / "CONTACT US" / "LATEST". Right: dialog button "Offices" (live capture showed "DXB 04:55"). No search, cart, account or language switcher.

## §3 Hero (black)
"BYE BYE BORING PR... HELLO Kern & Measure Lab". Dialog button "Play full video". Indicator "Scroll down". No other buttons, subtext or stats. The hero is heavily pinned and holds the scroll.

## §4 Specialisms and "THIS IS WHY"
Label "SPECIALISMS": "GLOBAL" / "CONSUMER" / "CORPORATE" / "SPORTS" / "SOCIAL" / "STUDIO" / "TECH" (static text).
"THIS IS WHY" — "There are approximately 131,271 PR agencies in the world. So why choose us?"

## §5 "ABOUT US"
Heading "CREATIVE PR FOR FAME HUNGRY BRANDS". "We are the world's most awarded PR agency, with offices in London, New York, Dubai, Berlin and Amsterdam. We are part of the Harbour family, and we work with the world's most ambitious brands." Button "Find out more" (→ About).

## §6 "WORK" — "GLOBAL CAMPAIGNS"
Six case cards with labelled placeholders:
1. "Larkmart — Trolley Bag"
2. "Velocar — Black Mambas"
3. "Biscora — Cake Wing"
4. "Crema Nova — Vertuo World — Lena Starr"
5. "Brouwer — First F1 Season Ticket"
6. "Riverside Athletic — Kern & Measure Lab FC — Pride Playbook"
Button "VIEW ALL WORK" (→ Work).

## §7 "GET IN TOUCH", newsletter, footer
- Heading "WORK WITH US". "We'd love to hear from you. Whether you're looking for a new agency, or just want to say hello, get in touch." Button "GET IN TOUCH" (inert).
- "Sign up to our newsletter" — one empty email textbox + "Subscribe" (no real submit).
- Footer socials: LinkedIn, Instagram, YouTube, WhatsApp (href "#"). Offices: Amsterdam, Berlin, Dubai, London, New York. Live Dubai clock ("16:07" at capture). "© 2026 Kern & Measure Lab".
Work view: header + six cards + footer. About view: header + heading + About paragraph + footer.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Dubai live clock | time | Ticks in UTC+4 |
| 2 | Preloader | load | None |
| 3 | Hero video | auto | Present but did not play; placeholder |
| 4 | Pinned hero | scroll | Holds the scroll |
| 5 | Hover "GLOBAL" | hover | No visible change |
| 6 | "Offices" dialog | click | Opens with five office names |
| 7 | "Play full video" dialog | click | Opens a labelled video placeholder |

## Responsive
Viewport not recorded; tablet/mobile unverified. Basic fallback: menu stacks, grid becomes one column under 800px.

## What Does Not Exist
No prices, contact form, search, login, cart or checkout, no popups other than the two dialogs, no cookie banner, no back-to-top, no pagination. Not observed: Offices dialog content, hero video content, other pages, social hrefs, header scroll behaviour, exact spacing.

## Build
HTML + CSS + JS, self-contained, no external requests. Live Dubai clock in JS. Labelled gradient placeholders for photos. Respect prefers-reduced-motion.

## Verify
Compare side by side, section by section and page by page. Report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low), ordered from wrong architecture/type, to missing or invented elements, to changed copy, to small details.
