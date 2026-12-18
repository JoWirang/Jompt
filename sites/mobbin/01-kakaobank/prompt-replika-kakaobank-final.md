# SynthDrive Two — iOS Banking Home Screen (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds single mobile app screens faithfully, without redesigning or "improving" them.

## Goal
Rebuild ONE iOS app screen of SynthDrive Two, a fictional Korean internet bank: the Account Overview home that lists all accounts, savings boxes and investment boxes. Output one self-contained portrait `index.html` (phone-width layout, no device frame, inline CSS and JS only). This is a single app screen, not a website. Numbers are a snapshot from 22 Nov 2026.

## Rules
- Copy text verbatim. Korean labels stay Korean and are never translated: "내 계좌", "카드", "이체", "세이프박스", "저금통", "달러박스", "MMF박스".
- Do not change numbers or spacing: "153,295원", "$ 2달러 +7원 (0.25%)", "100,000원", "10,000원".
- Do not add sections, screens, popups, cookie banners, badges, tickers, arrows or decoration that the specification does not list.
- All cards are shown at once in a vertical stack: no accordion, no clickable carousel.
- Keep "세이프박스 100,000원" and "저금통 NEW" inside the mint account card, below the 카드/이체 buttons.
- Balance is bold; card labels medium/bold; secondary text regular. No extra-bold.
- The cartoon cat banner illustration is copyrighted: use a CSS/SVG stand-in with the same composition. The banner copy was not recorded, so show a marked placeholder instead of inventing Korean text.
- The corporate website (company nav, hero video, footer with company registration and phone number) is NOT part of this screen and must not be mixed in.
- If a detail is uncertain, choose the closest version and do not invent it.

---

# Replica Specification

## §1 Identity
SynthDrive Two — internet bank. Screen: Account Overview, the iOS home after login. Screen description: "Account cards displaying balances and options for card and transfer actions." Tags: Wallet & Balance, Home, Tab Bar, Top Navigation Bar, Divider, Status Dot. Screen language: Korean. All hex values are visual estimates.

## §2 Palette and Type
White screen `#FFFFFF`; primary text `#191919`; secondary grey `#8A8A8A`; mint account card `#C8F0DC`; orange dollar-box card `#FFE3B3`; light-blue MMF card `#D3E6FF`; brand yellow `#FEE500`; dark transfer button `#191919`; red bell dot `#FF3B30`; dividers `#E5E5E5`. One system sans-serif family (generic Korean-capable sans stack). Large rounded card corners (16–24 px), side padding 16–20 px, card gaps 10–16 px.

## §3 Status Bar
"9:41" at the left in iOS clock style.

## §4 Top Row
User name partly masked — render as "•••". Chip beside it: "내 계좌". Bell icon at the right with a red status dot (notification count not recorded).

## §5 Promo Banner
Rounded banner with a cartoon cat illustration (stand-in shape) and Korean copy about the benefits of recycling. Exact copy not recorded: show a marked placeholder line.

## §6 Mint Account Card
Main balance "153,295원". Two buttons: "카드" (light) and "이체" (dark). Below the buttons, inside the card: row "세이프박스 100,000원" and row "저금통" with a "NEW" badge.

## §7 Box Cards
- Orange card — title "달러박스", value "$ 2달러 +7원 (0.25%)".
- Blue card — title "MMF박스", value "10,000원".
- One further card is cut off at the bottom of the capture: show only its empty top edge, no text.
- The tab bar exists but is cut off; do not build it with invented contents.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Text scramble | load | None observed; all text static | Not observed |
| 2 | Balance count-up | load | Balances shown as final static numbers | Not observed |
| 3 | Banner movement | load | Banner is a static image | Not observed |
| 4 | 카드 / 이체 tap transition | tap | Destination not observed; buttons do not navigate | Not observed |
| 5 | Scroll effects | scroll | List scrolls; header behaviour not observed | Not observed |
| 6 | Bell animation | tap | Red dot static | Not observed |
No motion is verified; do not build animations from this table beyond a subtle press state.

## Responsive
Observed only as one portrait phone screen. On wider viewports centre a phone-width column (max ~430 px) on a neutral backdrop. Desktop/tablet layouts were not observed.

## What Does Not Exist
No forms, no CTAs besides 카드 and 이체, no popup, modal or cookie banner, no prices or checkout, no pagination, filters or search, no video, audio, map or 3D, no language switcher, no corporate nav or footer, no loan or investment figures.

## Build
One portrait HTML file built only from this specification. Numbers as a 22 Nov 2026 snapshot. Cat illustration as a CSS/SVG stand-in. Banner copy as a marked placeholder. Cut-off card as an empty top edge. Respect `prefers-reduced-motion`.

## Verify
Compare the replica with the source screen top to bottom. Report differences as: No. | Screen | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered by impact: architecture and interaction model first, then missing or invented elements, then altered text or numbers, then small spacing details.
