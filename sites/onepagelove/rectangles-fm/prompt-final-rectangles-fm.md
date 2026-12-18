# Beacon Labs 736 — Design Livestream & Community Site (1:1 Replica Prompt)

## Role
Rebuild the Beacon Labs 736 homepage (recorded as https://beaconlabs736.example — a weekly design livestream and community, "Design's Group Chat") as a faithful, self-contained replica. All copy comes from the visual inspection report; none is invented.

## Goal
One `index.html` reproducing the black homepage: header, hero with sponsor panel, horizontally scrolling livestream section, why-tune-in block, newsletter cards, takeaways, community names, join block, note from Chris, a floating beige newsletter card and the full footer.

## Rules
- Copy text verbatim; invent nothing. Where the report only lists something, show it as listed; do not write quote text that was not verified.
- Inline CSS and JS only; no video, audio, iframes, external images, fonts, scripts or network requests. Images as CSS / inline SVG placeholders.
- Generic grotesque / display / monospace system stacks only.
- No prices or products; no `USD` token.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Beacon Labs 736 — livestream and design community. Black background, light text, beige newsletter card, red `LIVE` label.

## §2 Header
Wordmark `Beacon Labs 736`; nav `Livestream`, `Newsletter`, `Takeaways`, `Community`, `From Chris`; `Menu` button.

## §3 Hero
Label `THE LATEST EPISODE`; H1 `Where designers get unstuck`; summary (weekly livestream for designers); `TUNE IN THURSDAYS AT 8AM PT`; buttons `Watch the livestream`, `Join the community`. Sponsor panel: `TOGETHER WITH`, `Probelab`, `The all-in-one UX research platform`, `Try Probelab free`, label `Sponsored`. Labelled image panel.

## §4 Livestream
H2 `THE Beacon Labs 736 LIVESTREAM` + red label `LIVE`; episode numbers `01`, `02`, `03`. Guests: `Dale Brixton` (fully legible), two partly legible names shown without surnames (`TOMAS G…`, `Ben`), card `AND MANY MORE`. The panel is pinned and slides horizontally as the page scrolls.

## §5 Why designers tune in
H2 `Why designers tune in`; H3s: `Tune in live, every Thursday`; `Meet the guests who build the world's best products`; `Real design talk, zero corporate fluff`.

## §6 Latest newsletters
H2 `LATEST NEWSLETTERS`. Cards:
- `VEX ARDEN + MARANZA = ?` / `MARANZA DROPPED THEIR FIRST EV` / `26th Feb 2026`
- `4 LESSONS FROM TUNEFY RECAP` / `227 MILLION PEOPLE USED RECAP` / `11th December 2025` / `Written by Christian Noor`
- `THE BIGGEST DESIGN LAYOFFS` / `10,000+ DESIGNERS LOST THEIR JOBS IN 2025` / `17th November 2025`
Listed-only titles: `Framewise's next move`, `Designing at the speed of AI`, `The future of design leadership`. Cards stack and tilt while scrolling.

## §7 Takeaways
H2 `Takeaways`. Cards with authors: `Expectations for the best designers` — `HARLAN TEAGUE`; `Measuring the ROI of design` — `RHYS SCOBIE`; `Writing engaging case studies` — `ANYA BOGDAN`. Card body copy was summarised, not quoted — keep it short and neutral. Cards slide in on scroll.

## §8 Community, join, note
- H2 `FROM OUR COMMUNITY` — names only: Nicole, Eugenia, Nick, Franco, Samantha, Cristina, Nicholas, Noman, Meng-Chieh; a note panel `quote text not verified`.
- H2 `JOIN THE Beacon Labs 736 COMMUNITY`.
- H2 `A NOTE FROM CHRIS` — H3 `Chris` (founder); email `hello@beaconlabs736.example` in this section only.

## §9 Floating newsletter card
Beige card fixed bottom-right: `Get design takeaways in your inbox`, field `Your email address`, button `Count me in`, `No spam. Unsubscribe anytime.`

## §10 Footer
Columns `Listen`, `Social`, `Resources`, `Company`; `© Beacon Labs 736 2026. All Rights Reserved.`; `Site By Arlo`; large wordmark `Beacon Labs 736®`. No email, address or phone in the footer.

## §11 Sub-pages
`/pricing`, `/about`, `/blog`, `/contact`, `/careers` are the same builder 404 page: white background, H1 `Page not found`, `This page doesn’t exist or has moved.`, link `Back to home`; tab title `Page Not Found | Sitebuilder`.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Livestream panel slides horizontally (pinned section) | tied to scroll position | not recorded | Verified |
| 2 | Newsletter cards stack / tilt on scroll | tied to scroll position | not recorded | Verified |
| 3 | Takeaway cards slide in | not measured (on scroll) | not recorded | Verified |
| 4 | Floating newsletter card | fixed bottom-right | no motion | Verified |
| 5 | Smooth scroll | JS-driven, duration not stated | not recorded | Verified |
| 6 | Builder animations | JS-driven; no keyframes or `transition:` in CSS | — | Verified |
| 7 | Reload restores scroll position | n/a | — | Verified |
| 8 | Images pending then decoded | loading, not animation | — | Verified |
| 9 | `LIVE` label | static | — | Verified |
| 10 | Autoplay video / other moving media | none | — | Verified |

## Responsive
Breakpoints 810 px, 1200 px, 1920 px, 2560 px. Below 810 px collapse nav into the Menu button, stack hero columns and turn the horizontal livestream track into a swipeable row.

## What Does Not Exist
No prices or products, no video, no iframes, no cookie banner, no verified community quote text.

## Build
Single `index.html` with a sticky horizontal-scroll livestream section driven by scroll progress, tilt/stack newsletter cards, slide-in takeaways, a dismissible floating newsletter card with an inert form, and a hash route `#404` showing the not-found state.

## Verify
Copy matches verbatim; horizontal section follows scroll; floating card stays bottom-right; no external requests; reduced motion turns the horizontal track into a static row.
