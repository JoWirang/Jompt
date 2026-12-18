# Beacon Labs 78 — Web3 Gaming Ecosystem Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful game-studio landing pages: light hero with a giant bubble-letter wordmark, neon green pills, dark immersive bands, a live price ticker and card rows.

## Goal
Build a 1:1 replica of the Beacon Labs 78 homepage (beaconlabs78.example), a fictional gaming and interactive Web3 entertainment ecosystem with the slogan "Fun Comes First." One `index.html` with the home view and a bare 404 view for `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` (title "Beacon Labs 78 Official Website"). English copy verbatim.

## Rules
- There is no H1 anywhere. The giant wordmark is an H2 shown uppercase via CSS.
- Ticker values are a first-observation snapshot: BLX about $0.0385 (−0.9%), BTC about $90,410, ETH about $3,031.10, SOL about $139.18, USDC $1.00 (0.0%). Values change live on the source; in the replica they may wobble slightly but start from these.
- Step texts 01–04, game titles on cards, news titles and exchange names were image-rendered or not recorded: show labelled placeholders, do not invent copy.
- Measured tokens: ink #070707, hero #f8f8f8, neon green #24f351 (hover #1dc241), dark #2a2a2a, violet #4d48f1. Radii 20px, 100px (pills), 10px. Text sizes 16–30px, display 64px. Transitions all .3s, transform .2s; background image cycle 8s step-start infinite. Fonts: a rounded bold display and a pixel mono, generic stacks.
- The source shows a persistent dark cookie dialog bottom-left from first load; build it. No video, no loader.

---

# Replica Specification

## §1 Header
"Skip Navigation" link first. Logo "Beacon Labs 78" left; pill buttons "HOME" (dark, active), "ABOUT", "FUN", "CONNECT".

## §2 Hero
Giant black bubble-letter "Beacon Labs 78" wordmark (H2), with an illustration: a bright green coin with a sparkle resting on a letter and a cartoon character in a white hooded outfit with green hands and feet climbing a ladder against the last letter (CSS/SVG stand-in). H2 "Beacon Labs 78, Where Fun Comes First!"; paragraphs "Beacon Labs 78 is building a next-generation gaming and interactive ecosystem under the slogan "Fun Comes First."" and "With experts from both the gaming and blockchain industries, we deliver an immersive Web3 Entertainment Experience for users."; green pill "FUN COMES FIRST".

## §3 Dark visual band and token
Full-width dark immersive visual (gradient stand-in, background cycles every 8s with step-start). H3 "$BLX" and "YOUR GATEWAY TO $BLX". Ticker strip: BLX, BTC, ETH, SOL, USDC with the values above.

## §4 How to play (bright green)
H3 "HOW TO PLAY"; "Experience the thrill of gaming, the rewards of earning, and the excitement of collecting—there's endless fun to explore!"; "Limitless FUN awaits."; "Which one will you choose?"; steps 01, 02, 03, 04 each "Step text not recorded."

## §5 Games, news, exchanges
H3 "Games": five cards "Meta Town: My Block", "Pocket Pals", "Pocket Pals: Idle RPG", "THE CROWN OF BRAWLERS ARENA", "Meta Toy WyrmZ SAGA" (titles were images on the source). H3 "News": image-rendered article cards with titles not recorded. Exchange logo strip, names not recorded.

## §6 Footer (black)
"share"; "Terms of Use / Privacy Policy / Customer service / Cookie Settings"; "Copyright © Beacon Labs 78 Corp. All Rights Reserved."; "twitter · discord · telegram · medium · facebook · DocBook · Docs · Family site".

## §7 Cookie dialog
Dark box bottom-left: "We require consent from our site visitors to store data in the form of cookies and make your experience on our site smoother. By accepting, you are giving your consent to this data storage. For more information, please see our cookies policy page (Privacy Policy)." Buttons "Cookie Settings", "All Accept", "All Decline".

## §8 404 view
Plain white page with only "404" and "This page could not be found." No header, nav, footer or cookie dialog.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Background image cycle in the dark band | continuous | 8s step-start infinite | verified |
| 2 | Carousel spinner | while loading | 1s linear infinite | verified (CSS) |
| 3 | Button / pill hover | hover | all .3s | verified |
| 4 | Ticker values change | live | interval not recorded | verified |
| 5 | Persistent cookie dialog | load | — | verified |
| 6 | Hero and header motion | — | not recorded | unverified |

## Responsive
Only one large breakpoint (min-width 2100px) exists; let cards wrap naturally on small screens.

## What Does Not Exist
H1, video, iframe, loader, pricing, sub-page content (all sub-pages are 404).

## Build
One `index.html`, inline CSS and JS, hash routing for the 404 view, step-start background cycle, small ticker jitter, cookie dialog dismissed per session; `prefers-reduced-motion` freezes the cycle and ticker.

## Verify
- No H1; ticker starts at the recorded values; placeholders label unrecorded text.
- 404 view is bare; no external requests or media tags.
