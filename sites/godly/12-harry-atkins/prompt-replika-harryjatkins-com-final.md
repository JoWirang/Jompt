# Cinder Press West — Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sparse typographic portfolios exactly, without adding or "improving" anything.

## Goal
Rebuild the Cinder Press West homepage (cinderpresswest.example): an independent developer's portfolio with huge split monogram type, a 4-column project index of 26 numbered projects and display toggles. One self-contained `index.html`, inline CSS and JS, project screenshots replaced by flat colour blocks and CSS mockups, no external assets.

## Rules
- Copy text verbatim, including accents ("Galería Morén") and two-digit numbers "01"–"26".
- "© 2026" stays bottom left; "Designed by / QX—B" stays bottom centre.
- Project names are plain, very large sans-serif — never extra-bold or serif.
- The grid is 4 columns — never a carousel or list. Toggles are click toggles, not dropdowns.
- The viewport/OS readout is live (example "1919x998 / Linux"), never static text.
- Add nothing: no CTA, form, popup, cookie banner, newsletter, search, filters, pagination or loader.
- No scramble or glitch effects exist on this site.

---

# Replica Specification

## §1 Identity
Cinder Press West — portfolio, multi-page (home + Information + 26 project pages). Gallery note: "A sparse portfolio showcasing large typography, project indexes, and an understated personal introduction, with a monochrome toggle for project previews." Style: typographic, minimal, clean, large type, editorial, light. English only, static.

## §2 Palette & Type
Background `#FFFFFF`, text `#000000`, grey labels `#888888`. Placeholder preview blocks: dusky grey-blue `#8A94A6`, grey `#808080`, bright red `#E53935`, teal `#00838F`. Monochrome mode turns previews greyscale. Two sizes only: huge plain sans display (monogram and project names) and small grey sans labels (type and number). No radius, no shadows; a hairline divider above the footer.

## §3 Header
Giant split monogram: "C" at the far left, "W" at the far right. Left, stacked: "Cinder Press West" and "Independent / Developer". Centre links: "Information" and "Projects". Right toggles: "Text mode ( N )", "Dark mode ( N )", "Monochrome ( Y )". Far right: live readout such as "1919x998 / Linux". Nothing else (no logo, CTA, search, cart, language switch, hamburger, clock).

## §4 Project grid (26 → 01)
4 columns; each card is a tall image block with name, type and two-digit number below:
26 KIRUHO (Website), 25 Gunnar Vellberg (Website), 24 TwoBench (Website), 23 This is Meridia (Studio website), 22 SkinSystem (Theme), 21 Nils-Ottos Konsthall (Website), 20 Bearings (Website), 19 Free Makers Collective (Studio website), 18 Northern Conduct Group (Website), 17 Re-Shelf (Digital product), 16 FindSystem (Website), 15 Lead Vessel (Studio website), 14 Formula Nova (Website), 13 QR Type (Type foundry), 12 PL Studios (Studio website), 11 Vorne (Website), 10 Spirited Rye (Website), 09 Galería Morén (Website), 08 Ledgerly (Website), 07 Crown (Studio website), 06 Austin Gbg (Studio website), 05 Hector Valmeda (Portfolio), 04 QRX (Website), 03 The Levelup Company (Website), 02 Iker Zabala (Portfolio), 01 Novelette Film Festival (Website).
Images mostly load late (flat grey/black blocks first). KIRUHO shows a dark photo of a person on hover.

## §5 Footer
Hairline rule. Left "© 2026". Centre "Designed by / QX—B". Nothing else.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Card hover reveal (KIRUHO) | hover | Screenshot appears inside the colour block | Conflicting observations |
| 2 | Monochrome toggle | click | Label flips, previews go greyscale | Verified |
| 3 | Live viewport/OS readout | resize | Shows current size and OS | Verified |
| 4 | Dark mode toggle | click | Instant swap to near-black background, white text, label "( Y )"; click again reverts | Verified |
| 5 | Load | auto | Instant, no preloader | Verified |
| 6 | Card images | in view | Appear fully formed, no fade or parallax | Verified |
| 7 | Monogram on scroll | scroll | Wordmark slides away leaving "C" top-left and "W" top-right | Verified |
| 8 | Text mode toggle | click | Not tested | Not observed |
No measured durations; transitions read as instant cuts.

## Responsive
Desktop only was observed (1919×998). Fallback: 2 columns under 900px, 1 under 520px; toggles wrap.

## What Does Not Exist
No forms, CTA buttons, popups, cookie banner, newsletter, account, cart, prices, filters, search, pagination, load-more, video, audio, maps, 3D, language switch, clock, address or contact in header/footer. Information page content was not captured and must not be invented.

## Build
Single `index.html`: header (monogram, name block, links, toggles, live readout) → 26-card grid → footer. JS: live readout from `innerWidth`/`innerHeight` and platform; Monochrome and Dark mode toggles (also keys M / D); scroll hides the monogram; `prefers-reduced-motion` respected.

## Verify
Compare side by side, section by section. Report as No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), architecture and type first, then missing/invented elements, then copy, then small details.
