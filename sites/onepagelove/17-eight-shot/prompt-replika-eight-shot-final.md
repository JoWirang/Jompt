# NightRun 18 — One-page instant camera app landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, responsive design, accessibility). You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the NightRun 18 landing page (nightrun18.example) 1:1: same copy, numbers, colours, layout, components, motion and behaviour, without adding, changing or "improving" anything.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes.
- Keep the original typo: the final section says "Donwload NightRunn 18" — do not correct it.
- Do not change numbers ("8 shots", "2026 NightRun 18 App").
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges, eyebrows, marquees or arrows.
- Keep the interaction model: cards fade/slide in on scroll; the nav underline follows the scroll position.
- One page stays one page; the footer legal pages are not built.
- Replace all photographs with generated mockups or shapes in the same composition.
- If a detail is uncertain, choose the closest version and list it under What Does Not Exist / Verify — never invent.

---

# Replica Specification

## §1 Identity
NightRun 18 (by Hearthside Apps) — nightrun18.example. One-page landing page for an instant camera app for the FlipPhone Duo. Static content, English only, light/dark toggle.
Palette (visual estimates): page cream #FAF3E7, ink #111111, black "Download" button with white text, purple label #7B4FD0, thin four-colour bar above the wordmark (#7B4FD0 / #4CAF50 / #F2C200 / #E23B3B), active nav underline red #E23B3B.
Type: (1) large, heavy, tight display serif for the headlines; (2) plain sans-serif body; (3) small all-caps labels. Header wordmark is wide-tracked caps "N I G H T R U N".

## §2 Header (sticky)
Left: circular "C" logo, wordmark "NightRun 18" with the multi-colour bar above it. Nav in order: "Features", "Film Packs" (red underline in the reference screenshot), "Create", "About". Right: black "Download" button, then a "Toggle light and dark" button (moon icon) at the far right. The header gains a shadow after the first scroll.

## §3 Hero
Headline: "The instant camera you'll never run out of."
Subtext: "Shoot real 8 NightRun 18 film packs, collect memories together and create your own custom film."
Buttons: "Download on the App Market" and "Get it on Play Market".
Image: phone / instant-print collage (6 images) — use placeholder frames, never an empty area. The hero is usable immediately with no preloader and has no continuous motion.

## §4 3D section
Label: "MADE FOR THE FLIPPHONE DUO". Title: "Fold it shut. Shoot. Open it up."
Text: "Closed, the cover screen is an instant camera you can shoot with one hand."
A phone mockup pinned in the centre with "Scroll to open"; on further scroll it unfolds into two screens (left cover camera "8:14", red shutter, counter "8"; right inner screen "8:16", dark), then rotates to landscape (photo roll + viewfinder). Provide a static fallback at small widths.

## §5 Features (bento grid)
Label (purple): "SHOOT LIKE REAL FILM". Title: "Every pack starts with just 8 shots."
Paragraph: "Load a film pack, watch the counter tick down and think before you press the shutter. Just like shooting real instant film."
Checklist: "Real 8 NightRun 18 film packs", "Double exposure feature", "Vintage camera controls", "Beautiful instant frames", "Flash with photo", "Front & rear cameras".
Cards:
- "Collect Film packs." — "Load classic Colour 600, B&W and limited edition packs. New releases every season."
- "Create your own film." — "Design your own instant frames, adjust colours, grain, saturation and share your creations."
- "One camera. Everyone shoots." — "Create a shared album and invite friends. Everyone can add photos to the same album."
- PHOTO BOOTH — "Four shots. Endless personalities." — "Pose, laugh, pull faces and print your own classic photo booth strips."
- COLLAGE — "Nine frames. One memory." — "Take nine individual instant photos that combine into one large collage."
- LIMITED EDITION FILM — "New film drops to keep you going." — "From Halloween to Christmas and everything in between. Keep your collection fresh." (leopard-print, 80s "coming soon" and polka-dot packs as pattern placeholders)

## §6 Reviews (each "Rated 5 out of 5")
1. "Shared Albums!" — "I've been looking for a camera app like this for ages. My favourite part is the shared albums! I hav…" — Reviewer A (truncated in the source; do not complete it)
2. "Fun photos app" — "I find this app quite fun. I can't explain it. It's cute and I love the custom films." — Reviewer B
3. "Love the film packs" — "Great instant camera, really love the custom film packs. Make more please!" — Reviewer C

## §7 Final CTA and Footer
Title: "Your moments deserve to be instant."
Paragraph (original typo, keep it): "Donwload NightRunn 18 and start creating your instant memories today."
Buttons: "Download on the App Market", "Get it on Play Market".
Footer: wordmark "NightRun 18"; "2026 NightRun 18 App, All rights reserved."; links "Privacy Policy", "Terms of Service", "Cookies", "Contact"; "NightRun 18 on Photogram", "NightRun 18 on ClipTok".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Bento cards fade/slide in | scroll | cards fade and rise into place |
| 2 | Nav underline moves | scroll | red underline follows the active section |
| 3 | Header shadow | scroll | shadow appears after first scroll |
| 4 | Phone pinned, "Scroll to open" | scroll | phone stays centred |
| 5 | Phone unfolds | scroll | two screens side by side |
| 6 | Phone rotates to landscape | scroll | photo roll + viewfinder |
| 7 | Nav hover | hover | red underline on hover |
| 8 | Light/dark toggle | click | whole page switches instantly to dark: dark bg, white text, white "Download" button |
| 9 | Hero | rest | static, no autoplay or marquee |
Respect prefers-reduced-motion (show everything without transitions).

## Responsive
Hero collage must not overflow at mobile widths; the bento grid stacks to one column; the 3D section shows a static fallback on small screens; nav collapses to logo, Download and toggle.

## What Does Not Exist
No forms, popups, modals, cookie banner, newsletter, accounts, cart, prices, pagination, search, video, audio, map, language switcher, chat widget or back-to-top button.

## Build
One self-contained HTML file (inline CSS + JS), the sections above in order, imagery as CSS shapes/gradients or inline SVG, generic font stacks.

## Verify
Compare the replica with the reference section by section and list differences as: No. | Section | Reference | Replica | Fix | Priority (Critical/High/Medium/Low), ordered by impact: architecture/typography/interaction, then missing or invented elements, then paraphrased copy or changed numbers, then small details.
