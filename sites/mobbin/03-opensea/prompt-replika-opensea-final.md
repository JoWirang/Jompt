# Velora 718 — NFT Marketplace Home Screen (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds a single captured web screen faithfully, without adding, changing or "improving" anything.

## Goal
Rebuild ONE desktop web screen of Velora 718, a fictional NFT and token marketplace: top bar, icon side rail, category chips, a hero carousel with stats, a trending list beside the hero, and Featured Collections below. Output one self-contained landscape `index.html` (inline CSS and JS, no external assets). Prices are a snapshot from 22 Nov 2026.

## Rules
- Copy text verbatim; keep numbers exactly: "$4,678.02", "$41.5K", "21,911", "(−1.4%)".
- Do not add the live-site top banner "Velora 718 Mobile is live…", the text menu Home/Explore/Feed/Activity/More, a "Trending Tokens" section, a "Discover" column or a footer — those exist only on the live-site snapshot, not on this screen.
- The hero is a carousel but only one slide was recorded: build it as a single static slide, no invented slides, arrows or dots.
- Category chips are filters with a selected state ("All"); the trending list is a static list, not a carousel.
- Headings bold (not heavy); labels regular to medium.
- Collection artwork is copyrighted: use gradient/silhouette stand-ins.
- No scramble, glitch or count-up animation. Respect `prefers-reduced-motion`.
- If a detail is uncertain, choose the closest version and do not invent it.

---

# Replica Specification

## §1 Identity
Velora 718 — NFT and token marketplace, single web screen. Description: "Velora 718 displaying featured collections, trending collections, and navigation elements." Signed-in state: user "deaf7a", balance "$0.00".

## §2 Palette and Type
Near-black page `#0E0E0E`; dark panels `#1C1C1E`; white text; secondary grey `#8A8A8E`; dividers `#2A2A2E`; blue logo accent `#2081E2`; green up `#00C853`; red down `#EB5757` (green/red only for price changes). One bold sans family (generic stack), small grey label style for stats, tabular numbers. Large radii on hero, chips and cards; thin lines between trending rows.

## §3 Top Bar
Velora 718 logo (blue sail mark). Search field "Search Velora 718". Balance "$0.00". Bell icon. User "deaf7a".

## §4 Side Rail
Narrow left rail of icons only; icon identities not recorded — use neutral generic icons.

## §5 Chips and Controls
Chips in order: All (selected), Gaming, Art, PFPs, Memberships, Music, Photography. Controls: "Top" / "Trending" and "1d". Clicking a chip moves the selected state only; list contents do not change.

## §6 Hero Carousel
Large rounded banner for "Lil Puffins", creator line "By TheBurrowCompany". Stats strip: "FLOOR PRICE $4,678.02", "ITEMS 21,911", "TOTAL VOLUME $362.8M", "LISTED 2.8%".

## §7 Trending List (right of hero)
1. Plump Puffins — $41.5K (−1.4%)
2. PixelRogues — $125.4K (+0.6%)
3. Lil Puffins — $4,678.02 (−5%)
4. Sleepy Lemur Sailing Club — $34.1K (+0.1%)
5. Kazeki — $6,033.39 (+5.9%)
No heading and no sixth row were recorded.

## §8 Featured Collections
Title "Featured Collections", subtitle "This week's curated collections". Three cards: "Ferraro & Wildfield Realm…" (truncated as recorded), "Wabi-Sabi Syntax by Ilan Doret", "Feed by DeltaGravy". No prices on the cards. Nothing below this section.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Text scramble | load | None observed | Not observed |
| 2 | Price count-up | load | Static snapshot values | Not observed |
| 3 | Hero slide change | auto | Only one slide recorded | Not observed |
| 4 | Loader | load | None observed | Not observed |
| 5 | Video | load | None | Not observed |
| 6 | Chip filter | click | Selected state moves | Spec only |
| 7 | Hover | hover | Not verified | Not observed |

## Responsive
Only a desktop landscape screen was captured. Under 900px stack the trending list below the hero and hide the rail; this is not verified behaviour.

## What Does Not Exist
No top promo banner, no text menu, no Trending Tokens, no Discover column, no footer, no forms, popups, cookie banner, cart, checkout, video, audio, map or 3D.

## Build
One HTML file from this specification only: top bar, icon rail, chips and controls, hero "Lil Puffins" with stats beside the trending list, Featured Collections below. Snapshot values dated 22 Nov 2026.

## Verify
Compare with the captured screen section by section and report: No. | Screen | Section | Source | Replica | Fix | Priority, ordered by impact (architecture and interaction first, then missing/invented elements, then text and numbers, then small details).
