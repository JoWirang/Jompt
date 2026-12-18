# FINAL PROMPT — Replica of HarborVault

- Website URL: https://harborvault.example
- SITE TYPE: Informational multi-page company/landing site (European payment system — iDEAL becomes HarborVault, Netherlands)
- Observation date: 26 Nov 2026 (live observation by Agot; visual inspection report batch 3, section 15)
- Note: hex values are visual estimates, not values from the stylesheet.
- Project: 2145 templates, batch 3, site #15

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the website HarborVault (https://harborvault.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## GROUND RULES

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Record facts, then rebuild from those records.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.

## 1. IDENTITY

- Site name: HarborVault
- URL: https://harborvault.example (root redirects to the Dutch homepage /nl)
- Site type: informational multi-page site for a European payment system (iDEAL becomes HarborVault), Netherlands. NOT an online store: there is NO price, NO currency, NO shop, and NO cart anywhere on the site.
- Observation date: 26 Nov 2026
- Languages: Dutch (default, /nl) and English (gateway /nl-en). The English consumer/merchant pages were NOT opened during observation — do not invent their content.

## 2. SITEMAP

A MULTI-PAGE site (not one long page). Main pages:

| Page | URL | Reached from |
|---|---|---|
| Gateway (Dutch homepage) | /nl | Root redirect from / |
| English gateway | /nl-en | "EN" language switch on the gateway |
| Consumer | /nl/consument | "IK BEN EEN CONSUMENT" button on the gateway |
| Entrepreneur | /nl/ondernemer | "IK BEN EEN ONDERNEMER" button on the gateway |
| English consumer | /nl-en/consumer | "I'M A CONSUMER" link on the English gateway — only the link was confirmed, the page was NOT opened |
| English merchant | /nl-en/merchant | "I'M A MERCHANT" link on the English gateway — only the link was confirmed, the page was NOT opened |
| Terms of use (PDF) | NL-TC-Wero-Wallet-Website-2024.pdf on harborvault.example | "Gebruiksvoorwaarden van de website" footer link — NOT opened, do not invent its content |

- Consumer page title: "HarborVault - B2C"
- Entrepreneur page title: "HarborVault - B2B"
- No pages behind login / paywall were observed.

## 3. COLOUR PALETTE

All hex values are VISUAL ESTIMATES from observation, not stylesheet values.

| Colour | Estimated hex | Used for |
|---|---|---|
| Bright pink-to-yellow gradient | bright pink ~#FFB6D5 → bright yellow ~#FFE98A (visual estimate) | Background of the whole site, first frame |
| Black | ~#000000 | Oversized typography, main text |
| Bright green (highlight) | ~#7CFC9A (visual estimate) | Highlight of the "IK BEN EEN CONSUMENT" choice, circular "NU IN FASE 2" badge |
| Bright cyan (highlight) | ~#7FE7F5 (visual estimate) | Highlight of the "IK BEN EEN ONDERNEMER" choice |
| White | ~#FFFFFF | Cookie modal, pill nav, pill buttons |
| Red / purple | visual estimate, hex not recorded | Large hand illustration on the entrepreneur page |

## 4. TYPOGRAPHY

- Display font: bold grotesque sans-serif, all-caps headlines (observed: "MAAK KENNIS MET HarborVault", "iDEAL WORDT HarborVault").
- Body font: regular sans-serif.
- Hero headlines are very large (oversized), centred on the gateway; on consumer/entrepreneur pages headlines are large (exact alignment of middle sections NOT verified — see §12).
- Font weight: bold for headlines, regular for body. Exact weights were not verified from the stylesheet — do not use extra-bold.
- All Dutch text is copied verbatim, preserving capitalisation.

## 5. GENERAL LAYOUT

- Bright pink-to-yellow gradient background, full-bleed, on all pages.
- Gateway: one screen, content centred vertically and horizontally; no scroll, no sections below the fold.
- Consumer/entrepreneur pages: long scrolling pages, with a floating pill nav at the bottom and a floating "FAQ" pill at the bottom left that stay visible while scrolling.
- The cookie modal covers the middle of the viewport on every page and stays in place while the page scrolls behind it.
- Corner radius: full pill rounding for buttons and nav; other radius details not recorded.
- Maximum container width, side padding, and spacing between sections: not recorded (middle layout was covered by the cookie modal — see §12).

## 6. SECTION ORDER PER PAGE

### 6.1 Gateway (/nl) — one screen

1. Logo "iDEAL | HarborVault" (top centre)
2. Headline "MAAK KENNIS MET HarborVault"
3. Two large choices: "IK BEN EEN CONSUMENT" (green highlight) and "IK BEN EEN ONDERNEMER" (cyan highlight)
4. Language switch "NL" / "EN" (bottom right)

No nav menu, no sections below the fold, no footer on the gateway.

### 6.2 Consumer (/nl/consument)

1. Hero: headline "iDEAL WORDT HarborVault", sub-line "Vertel me meer over HarborVault.", pill button "Scroll en ontdek wat dit betekent"; paper-plane illustration
2. "WAT IS HarborVault?"
3. "iDEAL WORDT HarborVault: DE EUROPESE MANIER VAN BETALEN"
4. "WAT BETEKENT DIT VOOR JOU" (three steps)
5. "IS HarborVault NET ZO BETROUWBAAR?"
6. "BLIJFT HET VOOR JOU EVEN GEMAKKELIJK?"
7. "DOEN ALLE NEDERLANDSE BANKEN MEE?" (13 banks)
8. "WANNEER GEBEURT WAT?"
9. FAQ — "Frequently Asked Questions" (13 questions)
10. Footer: "© 2026 EPI Company SE |" + link "Gebruiksvoorwaarden van de website" + link "BIJ ALLE NEDERLANDSE BANKEN BESCHIKBAAR"

Floating pill nav at the bottom: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Banken", plus "NL" / "EN"; floating "FAQ" pill at the bottom left.

### 6.3 Entrepreneur (/nl/ondernemer)

1. Hero: headline "iDEAL WORDT HarborVault", sub-line "Maar wat is het eigenlijk?", circular green badge "NU IN FASE 2"; large red/purple hand illustration
2. "iDEAL WORDT HarborVault: DE EUROPESE MANIER VAN BETALEN"
3. "WAT BETEKENT DIT VOOR ONDERNEMERS" ("FASE 1: HERKENBARE OVERGANG EN TECHNISCHE TRANSITIE", "FASE 2: DE UITROL VAN HarborVault")
4. Three reassurance headings: "IS HarborVault NET ZO BETROUWBAAR?", "BLIJFT HET VOOR MIJN KLANTEN EVEN GEMAKKELIJK?", "DOEN ALLE NEDERLANDSE BANKEN MEE?"
5. Video/Q&A block: "BENIEUWD NAAR DE OVERGANG VAN iDEAL NAAR HarborVault?", "Onze HarborVault Q&A-serie" (video player)
6. "KLAAR VOOR EEN MOOIE TOEKOMST" / "MAAR DAN WEL MET DE BACKING VAN ALLE GROTE SPELERS" (77 named PSP/bank logos)
7. FAQ (13 questions)
8. Footnote: "*Wanneer iDEAL precies stopt, wordt bepaald in overleg met de markt."
9. Footer: "© 2026 EPI Company SE |" + link "Gebruiksvoorwaarden van de website"

Floating nav: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Jouw PSP Partners".

### 6.4 English gateway (/nl-en) — one screen

1. Logo "iDEAL | HarborVault"
2. Headline "SAY HELLO TO HarborVault"
3. Links "I'M A CONSUMER" (/nl-en/consumer) and "I'M A MERCHANT" (/nl-en/merchant)
4. Language switch with "EN" selected

## 7. PER SECTION

### 7.1 Gateway (/nl)

- Logo top centre: "iDEAL | HarborVault".
- Headline, verbatim: "MAAK KENNIS MET HarborVault".
- Choice 1: "IK BEN EEN CONSUMENT" — green highlight — links to /nl/consument.
- Choice 2: "IK BEN EEN ONDERNEMER" — cyan highlight — links to /nl/ondernemer.
- Bottom right: language switch "NL" / "EN".
- No nav menu, no sections below the fold, no footer, no price/currency/shop/cart.

### 7.2 Consumer — hero

- Headline, verbatim: "iDEAL WORDT HarborVault".
- Sub-line, verbatim: "Vertel me meer over HarborVault."
- Pill button, verbatim: "Scroll en ontdek wat dit betekent".
- Illustration: a paper plane.
- NO video element on this page.

### 7.3 Consumer — "WAT IS HarborVault?" and "iDEAL WORDT HarborVault: DE EUROPESE MANIER VAN BETALEN"

- Section titles verbatim as above. The body paragraphs of these sections were NOT recorded verbatim in the inspection report — only the section titles are verified. Do not invent paragraph content; in the replica, show the section titles with an honest note that the paragraph content was not recorded.

### 7.4 Consumer — "WAT BETEKENT DIT VOOR JOU"

- Three steps, verbatim:
  1. "1 BETAAL ZOALS JE GEWEND BENT"
  2. "2 KIES JE BANK"
  3. "3 BEVESTIG IN DE APP VAN JE BANK"

### 7.5 Consumer — reassurance and banks

- Headings, verbatim: "IS HarborVault NET ZO BETROUWBAAR?", "BLIJFT HET VOOR JOU EVEN GEMAKKELIJK?", "DOEN ALLE NEDERLANDSE BANKEN MEE?".
- Bank section: 13 named banks. Examples recorded in the report: "ABN AMRO", "ING", "Rabobank", "Revolut". The other nine banks are named on the original site but their names were NOT recorded in the inspection report — do not invent their names.
- Footer link: "BIJ ALLE NEDERLANDSE BANKEN BESCHIKBAAR".

### 7.6 Consumer — key dates and FAQ

- Key dates, as written on the site:
  - "op 26 oktober is de volgende fase van de migratie van iDEAL naar HarborVault gestart" (no year is stated in that sentence — do not add a year).
  - iDEAL is expected to be fully discontinued "eind 2027".
  - "Vanaf 1 januari 2028 is HarborVault's aankoopbescherming van kracht voor alle reguliere betalingen in Nederland."
- FAQ: 13 questions, heading "Frequently Asked Questions". The content of the 13 questions was NOT recorded verbatim in the inspection report — do not invent the questions.

### 7.7 Entrepreneur — hero

- Headline, verbatim (same as consumer): "iDEAL WORDT HarborVault".
- Sub-line, verbatim: "Maar wat is het eigenlijk?"
- Circular green badge, verbatim: "NU IN FASE 2".
- Illustration: a large red/purple hand.

### 7.8 Entrepreneur — "WAT BETEKENT DIT VOOR ONDERNEMERS"

- Sub-headings, verbatim: "FASE 1: HERKENBARE OVERGANG EN TECHNISCHE TRANSITIE" and "FASE 2: DE UITROL VAN HarborVault".
- Reassurance headings, verbatim: "IS HarborVault NET ZO BETROUWBAAR?", "BLIJFT HET VOOR MIJN KLANTEN EVEN GEMAKKELIJK?", "DOEN ALLE NEDERLANDSE BANKEN MEE?".

### 7.9 Entrepreneur — video/Q&A block

- Heading, verbatim: "BENIEUWD NAAR DE OVERGANG VAN iDEAL NAAR HarborVault?"
- Sub-heading, verbatim: "Onze HarborVault Q&A-serie".
- Video player controls: "Play", "Seek" slider at 0, "00:00", "Mute".
- Clickable thumbnails: "Q&A", "Aankoopbescherming", "Transactiekosten".
- NO autoplay in the observed session. The video element itself reported "Unable to play media." (disabled). NO duration was displayed — autoplay, duration, and playback could NOT be verified. In the replica, show the player in the "Unable to play media." state with an honest note; do not invent a duration or video content.

### 7.10 Entrepreneur — PSP/banks and dates

- Headings, verbatim: "KLAAR VOOR EEN MOOIE TOEKOMST" / "MAAR DAN WEL MET DE BACKING VAN ALLE GROTE SPELERS".
- 77 named PSP/bank logos. Examples recorded in the report: "Adyen", "Mollie", "Stripe", "Worldline". The other logos are named on the original site but their names were NOT recorded in the inspection report — do not invent their names.
- FAQ: 13 questions (question content NOT recorded verbatim — do not invent).
- Footnote, verbatim: "*Wanneer iDEAL precies stopt, wordt bepaald in overleg met de markt."
- New payment dates, as written: subscriptions and event-dependent payments are planned "voor 1 april 2027".

### 7.11 Footer (consumer/merchant pages only)

- Line, verbatim: "© 2026 EPI Company SE |" plus the link "Gebruiksvoorwaarden van de website" (PDF NL-TC-Wero-Wallet-Website-2024.pdf — NOT opened, do not invent its content).

### 7.12 English gateway (/nl-en)

- Headline, verbatim: "SAY HELLO TO HarborVault".
- Links, verbatim: "I'M A CONSUMER" (/nl-en/consumer) and "I'M A MERCHANT" (/nl-en/merchant).
- "EN" selected in the language switch.
- The English consumer/merchant pages were NOT opened — do not invent their content.

## 8. COMPONENTS & INTERACTIONS

- Gateway: two large choices as navigation links to the consumer/entrepreneur pages; language switch "NL"/"EN" (bottom right).
- Floating pill nav at the bottom (consumer: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Banken" + "NL"/"EN"; entrepreneur: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Jouw PSP Partners") — stays visible while scrolling.
- Floating "FAQ" pill at the bottom left — stays visible while scrolling; opens the FAQ as an on-page accordion/panel ("Sluit FAQ" / "Sluiten"), not a separate page.
- FAQ: on-page accordion/panel. Question content not recorded; open/close animation not observed.
- Entrepreneur video player: "Play", "Seek" slider at 0, "00:00", "Mute" controls; thumbnails "Q&A", "Aankoopbescherming", "Transactiekosten" are clickable; observed state "Unable to play media." (disabled), no autoplay.
- Cookie modal (see below) — appears on EVERY page.
- Round smiley-face button at the bottom right of the consumer/merchant pages: visible, but its PURPOSE is NOT verified (no accessible label was shown) — do not invent its function.
- No scroll-reveal, carousel, or measurable hover timing was observed in this session.

### Cookie modal (Cookiebot by Usercentrics) — on every page

- Modal title: "Cookiebot by Usercentrics".
- Tabs: "Consent" / "Details" / "About".
- Heading: "This website uses cookies".
- Text starting: "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic."
- Toggles: "Necessary" (checked, disabled), "Preferences", "Statistics", "Marketing".
- Buttons: "Deny", "Allow selection", "Allow all".
- NO close (X) button.
- The modal stays centred in the viewport; the page scrolls behind the fixed modal.
- The on/off state of the Preferences/Statistics/Marketing cookie switches was NOT verified (only Necessary was visibly checked and disabled).
- NO other pop-up, modal, or form was observed.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Paint awal: latar gradient pink-ke-kuning + logo "iDEAL \| HarborVault" | Load halaman | Frame pertama hanya gradient dan logo, lalu halaman dan modal cookie muncul | tidak tercatat | V |
| 2 | Modal cookie muncul di setiap halaman | Load halaman | Modal "Cookiebot by Usercentrics" muncul menutupi tengah viewport | tidak tercatat | V |
| 3 | Halaman scroll di belakang modal cookie yang tetap | Scroll | Konten halaman bergeser di belakang modal yang tidak ikut bergerak | tidak tercatat | V |
| 4 | Nav pill bawah tetap terlihat saat scroll | Scroll | Nav pill mengambang tetap di bawah viewport selama scroll | tidak tercatat | V |
| 5 | Pill "FAQ" mengambang kiri bawah tetap terlihat saat scroll | Scroll | Pill "FAQ" tetap di kiri bawah viewport selama scroll | tidak tercatat | V |
| 6 | Scroll-reveal section | Scroll, saat masuk viewport | Tidak ada scroll-reveal yang bisa diukur di sesi ini | tidak tercatat | B |
| 7 | Carousel | Otomatis / klik | Tidak ada carousel yang bisa diukur di sesi ini | tidak tercatat | B |
| 8 | Timing hover (semua elemen) | Hover | Tidak dites / tidak bisa diukur selama observasi | tidak tercatat | B |
| 9 | Transisi gerbang ke halaman consumer/entrepreneur | Klik pilihan gerbang | Navigasi terjadi; animasi transisinya tidak teramati | tidak tercatat | B |
| 10 | FAQ accordion buka/tutup | Klik pill "FAQ" / pertanyaan | Panel on-page terbuka ("Sluit FAQ" / "Sluiten"); animasi buka/tutup tidak teramati | tidak tercatat | B |
| 11 | Pemutaran video entrepreneur | Klik "Play" | Player melaporkan "Unable to play media." (disabled); autoplay, durasi, dan playback tidak bisa diverifikasi | tidak tercatat | B |
| 12 | Switch bahasa NL/EN | Klik "NL" / "EN" | Hanya gerbang Inggris yang dicek; perilaku di halaman consumer/merchant tidak teramati | tidak tercatat | B |
| 13 | Tombol bundar berwajah smiley kanan bawah | Klik | Tombol terlihat; tujuannya tidak terverifikasi (tidak ada label accessible) | tidak tercatat | B |
| 14 | Loader | Load halaman | Tidak ada loader yang teramati di load pertama maupun di kedua reload | tidak tercatat | X |
| 15 | Video di halaman consumer | — | Tidak ada elemen video di halaman consumer | tidak tercatat | X |
| 16 | Autoplay video entrepreneur | Load halaman | Tidak autoplay di sesi observasi | tidak tercatat | X |
| 17 | Pop-up / modal / form lain selain cookie | — | Tidak ada pop-up, modal, atau form lain yang teramati | tidak tercatat | X |
| 18 | Tombol close (X) modal cookie | — | Tidak ada tombol close (X) yang terlihat di modal cookie | tidak tercatat | X |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborvault.example (redirect ke /nl) — dicek terminal 27 Nov 2026, homepage 39.310 byte, CSS 3 file, total 81.580 karakter (entry.kElzUg7h.css 76.927 byte = stylesheet homepage; error-404 2.701 + error-500 1.951 byte = CSS halaman error yang ikut ter-referensi di HTML).
- Font: GT Walsheim HarborVault (font-family di entry CSS); file woff2 tidak tercatat di HTML mentah.
- Warna token: #1d1c1c (teks), #fff, #00b2ff, #fff48d (hex tersering di entry CSS).
- Prompt box / elemen utama: tidak ada prompt box; H1 "MAAK KENNIS MET HarborVault" tidak ada di HTML mentah (Nuxt SPA, konten di-render JS); tidak ada inline style="transition..." di HTML mentah (0).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Plyr popup (video player) | 0,2s | tidak tercatat | entry CSS (plyr-popup) |
  | Plyr fade-in (video player) | 0,3s | tidak tercatat | entry CSS (plyr-fade-in) |
  | Plyr progress | 1s linear infinite | linear | entry CSS (plyr-progress) |
  | Swiper preloader spin | 1s | tidak tercatat | entry CSS |
  | Transition-duration | 1ms | tidak tercatat | entry CSS (1x) |
  Easing tersering: ease-in-out (4x), cubic-bezier(.65, 0, .35, 1) (4x), cubic-bezier(.83, 0, .17, 1) (3x). Keyframes: plyr-fade-in, plyr-popup, plyr-progress, swiper-preloader-spin.
- Layout & mobile: breakpoint width>=1440px (23 aturan), >=768px (17), >=1024px (15), >=1920px (7), >=1200px (6); radius tersering 50% (10), 2,5px/5px (6), 100px (4); font-size tersering 13px (5), 2.9375rem (47px), 2.5rem (40px), 56px, 72px; prefers-reduced-motion: tidak ada di CSS (0).
- Yang BELUM TERAMATI: durasi kemunculan modal cookie (tidak ada animasi modal di CSS); durasi buka/tutup FAQ accordion (tidak ada animasi accordion di CSS); durasi pemutaran video entrepreneur (player "Unable to play media"; nilai plyr di atas hanya animasi UI player, bukan durasi playback); durasi scroll-reveal, carousel, hover; ukuran H1 persis (tidak ada di HTML mentah).

Terdokumentasi: 5 gerakan. Belum teramati: 13 gerakan.

## 9. FLOWS

- Gateway flow: choose "IK BEN EEN CONSUMENT" → /nl/consument; choose "IK BEN EEN ONDERNEMER" → /nl/ondernemer; switch "EN" → English gateway /nl-en.
- Consumer flow: click the pill button "Scroll en ontdek wat dit betekent" → scroll to the sections below; click the bottom pill nav → jump to the related section ("Wat is het?", "Wanneer?", "Veelgestelde vragen", "Banken"); click the "FAQ" pill → the on-page FAQ panel opens.
- Entrepreneur flow: same via the pill nav ("Wat is het?", "Wanneer?", "Veelgestelde vragen", "Jouw PSP Partners"); click a video thumbnail ("Q&A", "Aankoopbescherming", "Transactiekosten") → select a video (playback not verified).
- Cookie flow: click "Deny" / "Allow selection" / "Allow all" in the modal; there is no close button.
- There is no form, cart, checkout, or purchase flow on this site.

## 10. RESPONSIVE

- Only the desktop screen size was observed (live observation session). Tablet and mobile behaviour is NOT verified — do not guess.
- The gateway is one screen with no scroll on desktop; behaviour on small screens is not recorded.

## 11. WHAT DOES NOT EXIST

- NO loader (first load + 2 reloads).
- NO price, NO currency, NO shop, and NO cart anywhere on the site.
- NO nav menu on the gateway; NO sections below the fold on the gateway; NO footer on the gateway.
- NO video element on the consumer page.
- NO close (X) button on the cookie modal.
- NO other pop-up, modal, or form besides the cookie modal.
- NO newsletter, NO contact form observed.
- NO Add to Cart / Buy button (it is not a store).

## 12. WHAT IS STILL UNCERTAIN

- The exact visual layout of the middle sections of the consumer/merchant pages is verified ONLY from text/DOM, not from sight — because the unclosed cookie modal covered the middle of the viewport on every page during observation. Exact positions, container widths, padding, spacing between sections, and illustration placement in the middle sections are NOT visually verified.
- Whether the entrepreneur video can play, and its duration — NOT verified (the player reported "Unable to play media.").
- Any loader duration or percentage — no loader was visible; the initial paint duration is not recorded.
- The content of the terms PDF (NL-TC-Wero-Wallet-Website-2024.pdf) — not opened.
- The English consumer/merchant pages — only their links were confirmed.
- The purpose of the round smiley-face button at the bottom right of the consumer/merchant pages — no accessible label.
- The on/off state of the Preferences/Statistics/Marketing cookie switches — only Necessary was visibly checked and disabled.
- The body paragraphs of each section (beyond the titles and verbatim text recorded in §7), the content of the 13 FAQ questions on each page, the names of the other 9 banks in the bank section, and the names of the other 73 PSP/bank logos — NOT recorded verbatim in the inspection report; none of them are invented in this specification.
- All animation durations: not recorded, except as explicitly stated above (none).
- Tablet/mobile behaviour: not verified.

## BUILD RULES (from the replica guide v2)

- COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX ORIGINAL TYPOS OR SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make it an accordion. If the original is scroll-pinned, do not make it a clickable carousel.
- DO NOT CHANGE THE PAGE ARCHITECTURE. One page stays one page; many pages stay many pages.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. The task is to copy, not to redesign.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it in the UNCERTAIN section.
- All external scripts via src=, NO inline script. No preview images are generated for this replica.
