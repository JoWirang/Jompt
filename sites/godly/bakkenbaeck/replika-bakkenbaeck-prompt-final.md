# Final Prompt — Replica of Margin Works House (#95)

- **URL:** https://marginworkshouse.example
- **SITE TYPE:** Company profile / multi-page studio site (design and technology studio)
- **Observation date:** 26 Nov 2026, 10:20–10:22 +03 (live visual observation by Agot; desktop)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), Margin Works House section. No opening of the original site, no web fetch, no invention. Anything unverified is written as "not recorded".

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild the website Margin Works House (https://marginworkshouse.example) to be EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## Ground rules

1. The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.
5. COPY TEXT VERBATIM. Do not paraphrase, summarize, or change capitalization or punctuation.
6. DO NOT FIX ORIGINAL TYPOS/SPELLING. Do not change numbers, prices, or dates.
7. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
8. DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
9. DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
10. DO NOT MOVE ELEMENTS. A date that originally sits in a section stays in that section, not in the footer.
11. DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
12. DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
13. If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it in the NOT YET CERTAIN section.

## 1. IDENTITY

- **Site name:** Margin Works House
- **URL:** https://marginworkshouse.example
- **Homepage title:** "Margin Works House is a design and technology studio. We build digital products, from zero to launch. – Margin Works House & Baeck"
- **SITE TYPE:** Company profile / multi-page studio site — design and technology studio
- **Observation date:** 26 Nov 2026
- **Content nature:** mostly static; no live prices, stock, or dynamic feeds were observed. Language: English. Dark/light mode: not recorded.
- **Prices:** There are NO money amounts anywhere on the site. No pricing page, no price matrix, no salaries, fees, or example prices on any visited page. Do not invent prices.

## 2. SITE MAP

Multi-page site.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://marginworkshouse.example | logo / home |
| Work (case index) | https://marginworkshouse.example | header "Work", homepage link "All projects" |
| About | https://marginworkshouse.example | header "About" |
| Clients | https://marginworkshouse.example | header "Clients" |
| Join us | https://marginworkshouse.example (redirect from /careers) | header "Join us" |
| A-Z | https://marginworkshouse.example | header "A-Z", footer "A-Z", Join us page ("Dive in") |
| Journal (blog index) | https://marginworkshouse.example | footer "Journal" |
| 404 (Page not found) | used for /pricing, /blog, /contact | direct URL (no Pricing/Blog/Contact links in header/footer) |

- **NO pricing page:** /pricing = 404. DO NOT create pricing.html.
- **NO standalone blog page:** /blog = 404; its counterpart is Journal (/journal). DO NOT create blog.html.
- **NO contact page:** /contact = 404; there is no contact page and no contact form. DO NOT create contact.html. Replacement: the "Get in touch" button copies hello@marginworkshouse.example, and the footer lists three email addresses.
- **NO standalone careers page:** /careers redirects to /join. DO NOT create careers.html.
- **Individual case-study pages were not opened:** only the Work index and the Sierra link URL (https://marginworkshouse.example) were checked. DO NOT create invented individual case pages — case cards in the replica link to a labelled "#".
- **Pages not opened / not verified:** individual Journal articles, individual A-Z entries, footer pages Team / Tech blog / AI, the Privacy page, and external social links (X, Bluesky, Instagram, Github, LinkedIn). Only their names/URLs from the footer are recorded; their contents are not recorded. In the replica, those links use a labelled "#".
- **Pages replicated:** index (homepage), work, about, clients, journal, join, a-z, not-found.

## 3. COLOR PALETTE

Hex values are visual estimates.

| Color | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | main background of all pages except A-Z |
| Black / main text | #111111 | main text, headings |
| Black (button) | #000000 | "Get in touch" button (black) |
| Grey secondary text | #6B7280 | secondary text, labels, meta (visual estimate) |
| Grey lines | #E5E5E5 | section dividers, card/panel borders (visual estimate) |
| Light grey (placeholder panel) | #F5F5F5 | photo/video placeholder panels (build choice, not an original color) |
| Lime yellow | #D9F24F | A-Z page background (visual estimate) |

- Overall theme: white/bright, black text, black buttons, one lime-yellow page (A-Z).
- Exact accent colors not recorded — not recorded.

## 4. TYPOGRAPHY

- **Font:** grotesque sans-serif (exact font name not recorded — not recorded).
- **Weight:** large headings medium–bold (observed); body regular; small labels regular–medium. Do not make it extra-bold.
- **H1 homepage:** "Margin Works House is a design and technology studio. We build digital products, from zero to launch." — large, left-aligned (observed).
- **H1 Work:** "Our work. An overview of recent case studies, as well as a selection of our self-initiated projects."
- **H1 About:** "About. Using tech and design as our tools, we help companies break new grounds."
- **H1 Clients:** "Clients. We team up with ambitious founders and companies across the globe."
- **H1 Journal:** "Journal. An evolving snapshot of perspectives and ideas taking shape within BB."
- **H1 Join us:** "Join us. We believe the best teams are driven by people with small egos and huge hearts."
- **H1 A-Z:** "A–Z. An overview of our culture, values, and guiding principles. Everything you need to know about BB can be found here."
- **H1 404:** "404. The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved."
- **Alignment:** generally left-aligned.

## 5. GENERAL LAYOUT

- Container layout with a maximum width (exact value not recorded — not recorded), side padding, spacing between sections.
- Thin dividers between sections; small corner radius on cards/panels (exact value not recorded).
- One-row header: logo left, menu center, black "Get in touch" button right. A "Skip to content" link exists.
- Multi-column footer: contact groups (3 emails), five offices, copyright line, footer link row.
- Mobile/tablet layout not verified (desktop only).

## 6. SECTION ORDER PER PAGE

### Homepage (index.html)
1. Header/nav (logo, Work, About, Clients, Join us, A-Z, "Get in touch" button) + "Skip to content" link
2. Hero — H1 (no separate subtext, no second hero button)
3. Client logo strip (logos as images; names not readable as text)
4. Featured work — Sierra, Parallel, Lassie, Google Deepmind + "All projects" link
5. "Capabilities. Strategy, design, and code — all under one roof." — three columns + "Learn more" link
6. Testimonial by Clay Bavor (Sierra)
7. Closing CTA — "Want to work with us? We'd love to hear from you!" + wide black "Get in touch" button
8. Footer

### Work (work.html)
1. Header/nav
2. H1 "Our work. An overview of recent case studies, as well as a selection of our self-initiated projects."
3. List of 20 cases (see §7)
4. Footer

### About (about.html)
1. Header/nav
2. H1 "About. Using tech and design as our tools, we help companies break new grounds."
3. Large office photo (labelled placeholder in the replica)
4. Capabilities (same list as homepage)
5. "Who we are. We're a team of designers and developers with a solid understanding of how to build, position and ship products." + 4 statistics
6. "Artificial Intelligence. Combining PhDs with practical know-how, we've been working with AI for the last 10+ years." + "Read more" link
7. Footer

### Clients (clients.html)
1. Header/nav
2. H1 "Clients. We team up with ambitious founders and companies across the globe."
3. Testimonial by Chris Kalani (Phantom)
4. "Our role. We can act as your in-house team or strengthen your existing one. Wherever you are in your journey, we got you covered." — "Guide your team", "Be your team", "Boost your team"
5. Dotted globe image (labelled placeholder in the replica)
6. Footer

### Journal (journal.html)
1. Header/nav
2. H1 "Journal. An evolving snapshot of perspectives and ideas taking shape within BB."
3. List of Journal entries (see §7)
4. "Tech" block — "A deep dive into our unapologetically technical reflections." + "Read more" link
5. Footer

### Join us (join.html)
1. Header/nav
2. H1 "Join us. We believe the best teams are driven by people with small egos and huge hearts."
3. Roles table (Role / Contract / Team / Location), 8 rows
4. Photo collage (labelled placeholder in the replica)
5. "Guiding principles. What we stand for, simply put." — 3 principles
6. "A-Z. Explore our culture, values, and fundamentals." + "Dive in" link
7. Footer

### A-Z (a-z.html)
1. Header/nav
2. H1 "A–Z. An overview of our culture, values, and guiding principles. Everything you need to know about BB can be found here."
3. 4 groups: Core, DEI, Perks, Working Together (see §7)
4. Footer

### 404 (not-found.html)
1. Header/nav
2. H1 "404. The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved."
3. Footer

## 7. PER SECTION

### 7.1 Header / navigation (all pages)
- Logo "Margin Works House & Baeck" (home).
- Menu: Work, About, Clients, Join us, A-Z.
- Black "Get in touch" button — labelled on the page as Copy "hello@marginworkshouse.example" to clipboard. The button was not clicked during observation.
- A "Skip to content" link exists on the page.
- No dropdowns, no search field, no cart/account icons, no language picker.

### 7.2 Homepage — Hero
- H1: "Margin Works House is a design and technology studio. We build digital products, from zero to launch."
- No separate hero subtext or second hero button is visible; "Get in touch" in the header is the only CTA in the hero area.

### 7.3 Homepage — Client logo strip
- Client logos are shown as images; names are not readable as text — not recorded verbatim.
- In the replica: a labelled panel "Client logos — shown as images on the original; names not recorded".

### 7.4 Homepage — Featured work
- Cards: "Sierra" (Brand / Web / Product), "Parallel" (Brand / Web / Product), "Lassie" (Brand / Web / Product), "Google Deepmind" (Brand).
- The Sierra, Parallel, and Lassie cards contain video (a `<video>` element on the original site, with a visible "Pause video" button; some media reported as "Unable to play media"). In the replica: a labelled panel with a "Pause video" button, WITHOUT a `<video>` tag.
- The Google Deepmind card contains an image — in the replica a labelled placeholder panel.
- "All projects" link goes to work.html.
- Labels visible inside the Sierra case image (not prices): "0s / 500s / 1000s" and "242ms / 231ms".

### 7.5 Homepage & About — Capabilities
- Heading: "Capabilities. Strategy, design, and code — all under one roof."
- Three columns:
  - **Strategy:** "Brand Narrative", "Positioning Strategy", "Tone of Voice", "Product Vision", "Rapid Prototyping".
  - **Design:** "Creative Direction", "Visual Identity", "Motion Systems", "Design Systems", "Micro Interactions".
  - **Code:** "Creative Coding", "Full-Stack Development", "CMS Implementation", "Deployment", "QA", "Model Integration".
- The heading repeats the words "Strategy Strategy Strategy", "Design Design Design", "Code Code Code" as stacked text; no movement of those words was observed.
- "Learn more" link (destination not opened — labelled "#" in the replica).

### 7.6 Homepage — Testimonial
- Quote: "The challenge we gave to BB was: how do we express the power of conversational AI for sophisticated enterprises? BB nailed it." — "Clay Bavor, co-founder of Sierra".

### 7.7 Homepage — Closing CTA
- Text: "Want to work with us? We'd love to hear from you!"
- Wide black "Get in touch" button (copies hello@marginworkshouse.example — not clicked during observation).

### 7.8 Footer (same on all visited pages)
- Contact groups: "General — hello@marginworkshouse.example", "New Business — hello@marginworkshouse.example", "Press & Media — hello@marginworkshouse.example".
- Five offices:
  - "(oslo) Trondheimsveien 135, 0570 Oslo, Norway"
  - "(amsterdam) Korte Prinsengracht 42H, 1013 GT Amsterdam, The Netherlands"
  - "(bonn) Bornheimer Str. 35A, 53111 Bonn, Germany"
  - "(london) 23 Englefield RD, London N1 4JX, United Kingdom"
  - "(barcelona) C. De Pamplona 59, 08005 Barcelona, Spain"
- Copyright line: "© 2011–2026 Margin Works House".
- Footer links: "A-Z", "Team", "Journal", "Tech blog", "AI", "X", "Bluesky", "Instagram", "Github", "LinkedIn", "Privacy". A-Z goes to a-z.html; Journal goes to journal.html; the rest are labelled "#" (pages not opened).

### 7.9 Work page (work.html)
- Title: "Our work — Margin Works House & Baeck". H1: "Our work. An overview of recent case studies, as well as a selection of our self-initiated projects."
- 20 cases (name + tags exactly as shown):
  1. Sierra — Brand, Web, Product
  2. Parallel — Brand, Web, Product
  3. n8n — Brand, Web
  4. Wysp — Brand, Web, Product
  5. Legora — Product
  6. Google Deepmind — Brand
  7. IKEA Voice — Brand, Product
  8. IKEA Studio — Brand, Product
  9. Ramp — Brand
  10. Lassie — Brand, Web, Product
  11. World Labs — Product
  12. Phantom — Brand, Web
  13. CoinTracker — Brand, Web
  14. Photonycle — Brand, Web
  15. Sanity — Product
  16. Pio — Web, Product
  17. Carbon Banks — Brand
  18. Carbo Culture — Brand, Web, Product
  19. På(fyll) — Brand, Web, Product
  20. Starline — Brand
- The Sierra, Parallel, and Lassie cards contain video on the original site — in the replica labelled panels with a "Pause video" button, WITHOUT a `<video>` tag. Other cards contain images — in the replica labelled placeholder panels.
- The first case link was verified as https://marginworkshouse.example Individual case-study pages were not opened — case cards in the replica link to a labelled "#".
- Labels visible inside the Sierra case image (not prices): "0s / 500s / 1000s" and "242ms / 231ms".

### 7.10 About page (about.html)
- Title: "About — Margin Works House & Baeck". H1: "About. Using tech and design as our tools, we help companies break new grounds."
- Large office photo — in the replica a labelled placeholder panel.
- Capabilities (same list as §7.5).
- "Who we are. We're a team of designers and developers with a solid understanding of how to build, position and ship products." with 4 statistics (NOT prices — label as statistics):
  - "60+ people, 5 offices"
  - "3 disciplines, 1 roof"
  - "15 years, 500+ clients"
  - "100% independent"
- "Artificial Intelligence. Combining PhDs with practical know-how, we've been working with AI for the last 10+ years." with a "Read more" link (destination not opened — labelled "#" in the replica).

### 7.11 Clients page (clients.html)
- Title: "Clients — Margin Works House & Baeck". H1: "Clients. We team up with ambitious founders and companies across the globe."
- Testimonial: "What started as a rebrand became the foundation for Phantom's expanding product universe. BB helped us shape a brand built for growth" — "Chris Kalani, CPO + Co-founder".
- "Our role. We can act as your in-house team or strengthen your existing one. Wherever you are in your journey, we got you covered." with "Guide your team", "Be your team", "Boost your team" (summary in the page text, no prices).
- Dotted globe image — in the replica a labelled placeholder panel; it showed no movement in the views taken.

### 7.12 Journal page (journal.html)
- Title: "BB Journal". H1: "Journal. An evolving snapshot of perspectives and ideas taking shape within BB."
- Entries observed, newest first:
  - "June 25, 2026 — Design at Margin Works House"
  - "January 15, 2026 — Optimising a delivery process"
  - "December 18, 2025 — Q&A: Sanity"
  - "November 19, 2025 — New Generation's Logo"
  - "June 18, 2025 — Q&A: On Voice"
  - "April 9, 2025 — Q&A: CoinTracker"
  - "March 26, 2025 — CoinTracker on TBI"
  - "April 16, 2024 — AI: Notions + Narratives"
  - December 2023: "Carbo Culture on TBI", "Q&A: Carbo Culture", "G.O.A.T.", "Q&A: Looking at AI", "On Spatial Computing" (exact day within the month not recorded)
  - "December 12, 2022 — Machine Windows"
- Individual articles were not opened — entry titles in the replica link to a labelled "#".
- "Tech" block: "A deep dive into our unapologetically technical reflections." / "Read more" link (destination not opened — labelled "#" in the replica).

### 7.13 Join us page (join.html)
- Title: "Join us". H1: "Join us. We believe the best teams are driven by people with small egos and huge hearts."
- Roles table (Role / Contract / Team / Location), 8 rows, WITHOUT salaries:
  1. "Lead Product Designer — Permanent — Product — (amsterdam) (barcelona) (berlin) (bonn) (london) (oslo)"
  2. "Senior Brand Designer — Permanent — Brand — (amsterdam) (barcelona) (berlin) (bonn) (london) (oslo)"
  3. "Strategists and Copywriters — Freelance — Brand, Web — (remote)"
  4. "Product Designers — Freelance — Product — (remote)"
  5. "Product Managers — Freelance — Brand, Web, Product — (remote)"
  6. "Senior Art Director — Freelance — Brand, Web — (amsterdam) (barcelona) (berlin) (bonn) (london) (oslo)"
  7. "Senior Digital Designer — Freelance — Web — (remote)"
  8. "Senior Motion Designer — Freelance — Brand, Web, Product — (remote)"
- Photo collage — in the replica a labelled placeholder panel.
- "Guiding principles. What we stand for, simply put." — "We trust and deliver", "We are better together", "We nerd over craft".
- "A-Z. Explore our culture, values, and fundamentals." / "Dive in" link to a-z.html.

### 7.14 A-Z page (a-z.html)
- Title: "A–Z — Margin Works House & Baeck". H1: "A–Z. An overview of our culture, values, and guiding principles. Everything you need to know about BB can be found here."
- Lime-yellow background.
- 4 groups:
  - **Core:** "Accessibility", "Deep sea divers", "Independence", "New grounds", "One BB", "Technology-driven", "Transdisciplinary", "Zig zag"
  - **DEI:** "Blind spots", "Differences", "Diversity", "Equity", "Inclusion", "Intersectionality", "Subtle blows"
  - **Perks:** "BBBees", "Food", "Hobby fund", "Learning", "Mental health", "Offices", "Parental kit", "Power-ups", "Relocation", "Staying active", "Tools"
  - **Working Together:** "Connections", "Flexibility", "Hanging out", "Hybrid work", "Language", "Listen up", "Lucidity", "Making space", "Messiness", "Tight-knit"
- Individual entries were not opened — entries in the replica link to a labelled "#".

### 7.15 404 page (not-found.html)
- Title: "404 - Not Found". H1: "404. The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved."
- The same 404 text appears for /pricing, /blog, and /contact.

## 8. COMPONENTS & INTERACTIONS

- "Get in touch" button: labelled as copying hello@marginworkshouse.example to the clipboard; not clicked during observation. In the replica the button copies the email and shows a brief "Copied to clipboard" feedback.
- "Pause video" button on work cards (Sierra, Parallel, Lassie): visible on the original site; not clicked during observation. In the replica the button sits on a labelled panel and switches its label to "Play video" when clicked (no original video is played — honest labelled panel).
- "Learn more" link (Capabilities) and "Read more" links (AI on About, Tech on Journal): destinations not opened; labelled "#" in the replica.
- Journal entry links, A-Z entry links, and individual case card links: not opened; labelled "#" in the replica.
- Footer links Team / Tech blog / AI / Privacy / social (X, Bluesky, Instagram, Github, LinkedIn): not opened; labelled "#" in the replica.
- "Skip to content" link: goes to the main content.
- Prices: There are NO money amounts on the site — do not write prices anywhere in the build. The statistics "60+ people, 5 offices" and "15 years, 500+ clients" are not prices — label them as statistics.
- Loader: NOT seen — do not build a preloader.
- Cookie banner / pop-up / modal / form: NONE — do not build any.
- Video: a `<video>` element EXISTS in the homepage/Work grid on the original site, but the replica MUST NOT contain any `<video>` tag — replace it with a labelled panel with a "Pause video" button and an honest note.
- No marquee, carousel, rotating word, or animated counter was verified. The client logo strip and the dotted globe image on Clients showed no movement. The Capabilities heading repeats words as static stacked text.
- Hover effects, scroll effects, and any movement on controls that were not clicked are not recorded — not tested.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Konten video bergerak di kartu work (Sierra, Parallel, Lassie) | Load halaman | Konten video bergerak di kartu work, dengan kontrol "Pause video" yang terlihat | tidak tercatat | V |
| 2 | Tombol "Pause video" di kartu work | Klik tombol "Pause video" | Menjeda video di kartu work | tidak tercatat | B |
| 3 | Tombol "Get in touch" menyalin email ke clipboard | Klik "Get in touch" | Menyalin hello@marginworkshouse.example ke clipboard | tidak tercatat | B |
| 4 | Autoplay / durasi video | Load halaman | Status autoplay tidak bisa diverifikasi (sebagian media dilaporkan "Unable to play media"); durasi video tidak tercatat | tidak tercatat | B |
| 5 | Efek hover / efek scroll | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 6 | Link "Learn more" (Capabilities) / "Read more" (AI di About, Tech di Journal) | Klik link | Membuka halaman tujuan | tidak tercatat | B |
| 7 | Link entri Journal / entri A-Z / kartu case individual | Klik entri / kartu | Membuka artikel, entri, atau case-study individual | tidak tercatat | B |
| 8 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati | tidak tercatat | X |
| 9 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang terverifikasi; heading Capabilities mengulang kata "Strategy Strategy Strategy", "Design Design Design", "Code Code Code" sebagai teks bertumpuk statis; strip logo klien dan gambar globe bertitik di Clients tidak menunjukkan gerakan | 50s linear infinite (marquee-2 — strip logo klien memakai class animate-[marquee-2_50s_linear_infinite] di HTML mentah; gerakan tidak terverifikasi live saat observasi) | X |
| 10 | Cookie banner / pop-up / modal / form | Load halaman | Tidak ada cookie banner, pop-up, modal, atau form yang teramati | tidak tercatat | X |
| 11 | Elemen `<video>` di luar grid Work (About, Clients, Journal, Join us) | Load halaman | Tidak ada elemen `<video>` yang terkonfirmasi di halaman-halaman tersebut | tidak tercatat | X |

Documented: 1 movement. Not observed: 10 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://marginworkshouse.example — dicek terminal 27 Nov 2026, homepage 194.575 byte, CSS 2 file, total 64.909 karakter (VisualEditing-BMWI88a1.css 7.688; _slug_.C_oTCZDH.css 57.221).
- Font: bbSans (BBSans.C0nQvkqp.woff2), jetBrainsMono (JetBrainsMono.DPoHxtaP.woff2); --default-font-family fallback system.
- Warna token: #fff, #000, #f5f5f5, #ededed, #e5e5e5; aksen #e8f64f (lime-kuning, latar halaman A-Z), #ffc4ec, #c6d4fa, #ed561d, #41bd62, #33a0f9.
- Prompt box / elemen utama: tidak ada prompt box. H1 inline class `text-[28px] leading-[112%] font-medium tracking-[-1px] text-balance @min-[736px]:text-[36px] @min-[1248px]:text-[50px]` — 28px (HP) / 36px (≥736px) / 50px (≥1248px). HTML mentah berisi 12 tag <video>; 2 di antaranya loop + muted + playsinline; tidak ada atribut autoplay di tag video; kata "autoplay" hanya 1× di JSON tertanam (videoType "autoplay").
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Marquee strip logo klien | 50s | linear infinite | _slug_ CSS — class animate-[marquee-2_50s_linear_infinite] dipakai 2× di HTML mentah (ul logo + duplikat aria-hidden); varian 25s ada di CSS tapi tidak dipakai di homepage |
  | FadeIn | 0.15s | ease-out | _slug_ CSS |
  | Drawer | 0.22s | var(--drawer-ease-out) both | _slug_ CSS |
  | Transisi default | 0.3s | --default-transition-duration:.3s | _slug_ CSS |
  | Video kartu work (durasi / autoplay) | tidak tercatat | — | tidak ada durasi video di CSS |
  | Tombol Pause video, copy email "Get in touch", hover/scroll | tidak tercatat | — | tidak ada durasi khusus elemen-elemen itu di CSS |
- Layout & mobile: breakpoint 40 / 48 / 64 / 80 / 96rem (640 / 768 / 1024 / 1280 / 1536px); container max-w-[494px] / [712px] / [846px] di HTML; grid grid-cols-12 / grid-cols-3; radius 3px; `prefers-reduced-motion` 4× di CSS.
- Yang BELUM TERAMATI: durasi dan status autoplay video kartu work; tombol Pause video, aksi copy email, dan hover/scroll — tidak ada nilainya di CSS/HTML mentah.

## 9. FLOWS

- **Browse the site:** header/footer → Homepage / Work / About / Clients / Journal / Join us / A-Z / 404 for /pricing, /blog, /contact.
- **Get in touch:** click the "Get in touch" button → copies hello@marginworkshouse.example to the clipboard (not clicked during observation; in the replica it copies and shows "Copied to clipboard").
- **Pause video:** click "Pause video" on a work card → the video pauses (not clicked during observation; in the replica the button switches its label to "Play video").
- **Careers:** /careers redirects to /join.
- No form, cart/checkout/purchase, or sign-in flow.

## 10. RESPONSIVE

- Observation was desktop only. Mobile/tablet layout NOT verified — do not guess.
- The replica uses a basic responsive layout (columns stacking on narrow screens) as a build choice, not as an observed fact.

## 11. WHAT DOES NOT EXIST

- No pricing page (NO prices anywhere on the site); /pricing = 404.
- No standalone blog page (/blog = 404; its counterpart is Journal); no contact page (/contact = 404); no standalone careers page (/careers redirects to /join).
- No contact form, no form of any kind.
- No separate hero subtext or second hero button on the homepage.
- No loader/preloader.
- No cookie/consent banner, pop-up, or modal.
- No marquee, carousel, rotating word, or animated counter verified.
- No sign-in.
- No money amounts, currency symbols, or currency codes on any page.

## 12. NOT YET CERTAIN & ANOMALIES

### Anomalies (verified during observation — recorded honestly)
- NO pricing page (/pricing = 404).
- /blog and /contact = 404 (Blog counterpart = Journal /journal; no Contact — only the "Get in touch" button that copies hello@marginworkshouse.example).
- /careers redirects to /join (8 roles, no salaries).
- NO cookie banner/pop-up/modal/form; NO loader.
- Video EXISTS in the homepage/Work grid (Sierra, Parallel, Lassie cards with a "Pause video" button, some media "Unable to play media") — replica as labelled panels with a "Pause video" button, without a `<video>` tag.
- The A-Z page has a lime-yellow background with 4 groups (Core, DEI, Perks, Working Together).
- 5 offices (Oslo, Amsterdam, Bonn, London, Barcelona) + 3 emails (hello@ / partnerships@ / hello@marginworkshouse.example).
- 20 cases in the Work index (Sierra, Parallel, n8n, Wysp, Legora, Google Deepmind, IKEA Voice, IKEA Studio, Ramp, Lassie, World Labs, Phantom, CoinTracker, Photonycle, Sanity, Pio, Carbon Banks, Carbo Culture, På(fyll), Starline).

### Not yet certain
- Mobile/tablet layout.
- Individual case-study pages (only the Work index and the Sierra link URL were checked).
- Individual Journal articles, individual A-Z entries, footer pages Team / Tech blog / AI / Privacy, and external social links (X, Bluesky, Instagram, Github, LinkedIn) — none opened.
- The "Read more" AI link on About and "Learn more" on Capabilities.
- Hover state, the "Pause video" control, and the "Get in touch" copy action (not clicked during observation).
- Exact client logo names (shown as images without readable alt text).
- Video autoplay/duration; any loader duration.
- Anything behind sign-in (none encountered — the site shows no sign-in).
- Exact font name; exact hex values; exact container width; exact font sizes/line-heights.
- Content behind images (About office photo, Join us photo collage, Clients dotted globe image, case images) — only a short description is recorded.
- Long paragraph text summarized in the inspection report rather than quoted in full (e.g. the "Our role" description on Clients).
