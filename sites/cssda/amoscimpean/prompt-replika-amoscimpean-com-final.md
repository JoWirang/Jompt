# Oakhaven Studio Works — Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Oakhaven Studio Works portfolio (https://oakhavenstudioworks.example), a long, scroll-driven designer portfolio with a second /work page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim.
2. Only the Quartz Imaging case study is fully known; the other projects appear only as names in the list.
3. The "Style" area of small "a" glyphs is not built.
4. No cookie banner, forms submitted or sign-in.
5. Generic font stacks only; images become neutral placeholders.

---

# Replica Specification

## §1 Identity
- Name: Oakhaven Studio Works. English. Designer portfolio.

## §2 Palette
- Black page (#000 / #0d0d0d) with white text; white collage panel with grey side bands (#e7e7e7); bright blue monogram "A"; green live dot (#34c759); rainbow bar gradient #11206a → #2f63e7 → #6bd7ff → #ffe679 → #ff991e → #ff4c00.

## §3 Typography
- Plain sans body; large serif headings. H1 50px (48px / 32px on smaller breakpoints). Radius 11px.

## §4 Homepage sections (in order)
1. Header: "Oakhaven Studio Works" left; "Oakhaven Studio Works Design Oakhaven Studio Works" centre; nav "Work, About, Moodboard, Contact".
2. Hero: big bright-blue monogram "A"; H1 "Designer working at the intersection of design and technology, crafting brands and products that last."; pill button "More about me".
3. "Selected projects": "Quartz Imaging", "CRÈME", "VEXA", "Pantera", "Euro Motorwerk", "TenGlow", "Amara".
4. Quartz Imaging collage (white panel expanding to full width on scroll, grey bands shrinking): "TRACKING", "QUARTZ SAT-2 TWIN GLASS", "BEYOND OBSERVATION", "QUARTZ IMAGING®", floating card "Quartz Imaging / Website, 2026" with "View".
5. Contact: "Taking on new projects", "Write to Oakhaven Studio Works" with "Send", "hello@oakhavenstudioworks.example", "Instagram", "LinkedIn", "X", "Read.cv".
6. Footer bar: "Designed & Built in Framer. Typeset in Bureau Serif by an independent foundry", "Open for new enquiries", live clock "Valmara 06:40" (ticks each minute), button "Style".

## §5 /work page
- Heading "Work", same header, grid of case-study images (satellite over Earth, laptop with "6.080 €" / "+3.200 €", blue sedan front, molecule monitor "Power needs precision", laptop on a pink chair); bottom-centre toggle "Grid" / "List"; bottom-right "+" and "Filter".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Collage expands to full width, side bands shrink | Scroll | Verified | scroll-linked |
| 2 | Black-to-white transition frame | Scroll | Verified | scroll-linked |
| 3 | "More about me" hover | Hover | Not verified | no visible change |
| 4 | Header "Work" hover | Hover | Not verified | no visible change |
| 5 | Live footer clock | Time | Verified | every 60 s |
- Code notes: case text entrance archive-rise .8s cubic-bezier(.16,1,.3,1); link roll transform 0.45s cubic-bezier(0.16,1,0.3,1).

## Responsive
- Desktop observed. Breakpoints 810 / 1200 / 1920 px.

## What Does Not Exist
- No cookie banner, no video playback, no other case-study sections built.

## Build
- One self-contained index.html: homepage and /work view, scroll-linked collage expansion with sticky section, live clock. Honour prefers-reduced-motion.

## Verify
- Strings match, collage expands on scroll, clock ticks, Work link swaps views.
