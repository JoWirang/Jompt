# Final Replica Prompt — Terra & Clay Craft (terraclaycraft.example)

- Website URL: https://terraclaycraft.example
- SITE TYPE: Web-design / ecommerce / email-marketing agency (multi-page company profile, service portfolio)
- Observation date: Thursday, 26 November 2026, 09:52–09:57 UTC, live visual desktop observation (1919×998)
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, "Terra & Clay Craft" section
- Note: all hex values are visual estimates from screenshots, not values from the site's stylesheet.
- Batch: 28, site #139, 2145-template project

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to match the original exactly 1:1.

# GOAL

Rebuild the Terra & Clay Craft website (https://terraclaycraft.example) to be EXACTLY 1:1 with the original site — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. This site is a multi-page agency site, not a single long landing page. Do not assume a hero, features, and pricing layout.
4. Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Do not "fix" typos. Do not change numbers, prices, or dates.
5. Do NOT add anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
6. Do NOT change the interaction model. The homepage is a HORIZONTAL-SCROLL page driven by vertical scroll — do not turn it into a normal vertical stack.
7. Do NOT change the page architecture. Multi-page stays multi-page.
8. Do NOT move elements. A date or label that belongs to one section stays in that section.
9. Do NOT freeze transient animation. The giant repeated word is a static repetition that shifts on scroll, not a rotating headline.
10. Copyrighted photos must be replaced with labelled CSS blocks, and the replacement recorded in the diff report.
11. If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it under UNCERTAIN.

# §1 — IDENTITY

- Site name: Terra & Clay Craft
- URL: https://terraclaycraft.example
- Type: Baltimore-based web-design / ecommerce / email-marketing agency serving "product-driven DTC brands" through ecommerce and retention marketing.
- Homepage page title: "Terra & Clay Craft | Web Design & Development, Ecommerce, Email Marketing"
- No pricing, plans, free trial, or money figures anywhere observed.

# §2 — SITE MAP

Multi-page site. Pages observed live:

| Page | URL | Live status |
|---|---|---|
| Homepage | https://terraclaycraft.example | Live |
| Work | https://terraclaycraft.example | Live ("Works Archive") |
| Studio | https://terraclaycraft.example | Live (the /about equivalent) |
| Approach | https://terraclaycraft.example | Live |
| Journal | https://terraclaycraft.example | Live (the /blog redirect target) |
| 404 | https://terraclaycraft.example /about, /careers | Site 404 ("Error 404: The page you are looking for cannot be found.") |
| Contact | https://terraclaycraft.example | NO live contact page observed (see §12) |

- /blog redirects to /journal/ (live).
- /pricing, /about, /careers all return the site 404 with no redirect; browser title "Page not found - Terra & Clay Craft"; link "Go to the homepage."
- The nav "Contact ↗" is a mailto:hello@terraclaycraft.example?subject=New%20Business — not a page.
- Main pages to replicate first: homepage + Work + Studio + Approach + Journal + 404 page.
- No login/paywall pages observed; no sign-in.

# §3 — COLOUR PALETTE

All hex values are visual estimates.

| Colour | Estimated hex | Used for |
|---|---|---|
| Black | #0d0d0d | Homepage and 404 page background |
| White | #ffffff | Main text on black background; text on coloured pages |
| Pink (flat) | #f0a8b8 | Studio page background |
| Mint green (flat) | #bfe0c3 | Approach page background |
| Mustard / gold (flat) | #d9a441 | Journal page background |
| Black | #111111 | Text on pink / mint / mustard backgrounds |

- Each page uses ONE different flat background colour (homepage black, Studio pink, Approach mint green, Journal mustard/gold).
- No gradients observed; backgrounds are flat colours.

# §4 — TYPOGRAPHY

- Display font: bold grotesque / sans-serif for the giant repeated word ("Terra & Clay Craft", "Studio…", "Approach…", "Journal…") — very large type that overflows the screen.
- Body font: regular sans-serif for subtext, nav, and page content.
- Weight: display extra-bold (observed); body regular (observed).
- Alignment: left-aligned for most text; the giant word fills the full screen width and is cut off at the edges.
- The "Terra & Clay Craft" wordmark at centre-left is underlined.
- No serif observed as a main font.

# §5 — GENERAL LAYOUT

- Full-bleed: the giant word and the image collage overflow the screen, with no narrow container.
- Header/nav stacked at top-left (not one row): "Work", "Studio", "Approach", "Journal", "Contact ↗".
- Top-right: "16—26".
- Wordmark "Terra & Clay Craft" at centre-left, underlined.
- Bottom-left: "New Business? Contact Chris Walbert, hello@terraclaycraft.example".
- Bottom-right tagline: "A few skilled humans doing the work of many.™"
- Fixed bottom footer bar on the homepage.
- Corner radius: not recorded (no rounded elements observed).
- Shadows: none observed.

# §6 — SECTION ORDER PER PAGE

## Homepage (https://terraclaycraft.example) — HORIZONTAL-SCROLL, not a vertical stack
1. Nav/tagline/hero (nav top-left, "16—26" top-right, wordmark, subtext, "What We Do" label)
2. Giant repeated "Terra & Clay Craft" heading (26 times in the extracted text) + image collage that shifts sideways as vertical scroll moves
3. Fixed bottom footer bar (Connect + HQ + "Cookie Settings")
4. Cookie banner at the bottom of the page

## Work (/work/)
1. Header/nav (same as homepage)
2. "Works Archive" + view toggle "Z-Scroll" / "Grid"
3. Case-study list (named: "eero", "cue", "ceremony")
4. Footer (same as homepage)
5. Cookie banner

## Studio (/studio/)
1. Header/nav
2. Giant repeated "Studio…" word across the whole screen
3. "Since 2009, we’ve been creating digital platforms for clients of all sizes"
4. "Based in Baltimore" + HQ "4339 Harford Road, Baltimore, Maryland 21214" + "[Map]" link
5. Awards list
6. "Team" heading (no individual team member names shown)
7. Studio quote (see §7)
8. Footer + cookie banner

## Approach (/approach/)
1. Header/nav
2. Giant repeated "Approach…" word across the whole screen
3. Web / Email / Beyond service groups
4. Process "01 Research", "02 Strategy", "03 Visual", "04 Implementation"
5. "Design is at the center of everything we do."
6. Footer + cookie banner

## Journal (/journal/)
1. Header/nav
2. Giant repeated "Journal…" word across the whole screen
3. "Recent Articles" — 21 titles (7 recorded, 14 not recorded)
4. "Load More" button
5. Footer + cookie banner

## 404 page (/pricing, /about, /careers)
1. "Error 404: The page you are looking for cannot be found."
2. Link "Go to the homepage."
3. Browser title: "Page not found - Terra & Clay Craft"

# §7 — PER SECTION (verbatim text)

## Homepage
- Hero subtext: "We help product-driven DTC brands grow through ecommerce and retention marketing."
- Label after the subtext: "What We Do"
- No hero button observed.
- Giant heading: the word "Terra & Clay Craft" repeated (26 times in the extracted text, overflowing the screen).
- Image collage that pans, driven by vertical scroll — seen in turn: a small white device (eero) with a hand, a hand holding a yellow can, and a runner's feet.
- No separate About, Services, Pricing, Testimonials, Stats, or case-study section observed on the homepage.
- No prices, statistics, or people's names on the homepage except Chris Walbert.
- Footer: "Connect [→] Instagram (@terraclaycraft), LinkedIn (/Terra & Clay Craft), Email (hello@terraclaycraft.example), or Call us at 410-929-1981" and "Terra & Clay Craft HQ [→] 4339 Harford Road, Baltimore, MD 21214", plus a "Cookie Settings" link.
- No copyright line on the homepage or any page visited.

## Work (/work/)
- Heading: "Works Archive"
- View toggle: "Z-Scroll" / "Grid"
- Named case studies: "eero", "cue" (Cue Health), "ceremony" (Ceremony Coffee).
- Links listed but not clicked: "View Case Study: eero / Cue Health / Ceremony Coffee", "View our work".

## Studio (/studio/)
- Page title: "Terra & Clay Craft | Uncommon Strategies, Innovative Design, New Technologies"
- "Since 2009, we’ve been creating digital platforms for clients of all sizes"
- "Based in Baltimore"
- HQ: "4339 Harford Road, Baltimore, Maryland 21214", "[Map]" link
- Awards list (links not clicked): Awwwards, Communication Arts, CSS Design Awards, Type Directors Club (62).
- "Team" heading — NO individual team member names shown in the extracted text.
- Studio quote: "From day one Terra & Clay Craft has been such an integral part of Cue's marketing team and successes." — "Rebecca Mendoza, Email Marketing Manager"

## Approach (/approach/)
- Page title: "Terra & Clay Craft | Strategically Led and Creatively Driven"
- Web: "Ecommerce", "Content Managed Platforms", "Product UI/UX", "Campaign Microsites", "Interactive Experiences", "Landing Pages"; "We use" — "Shopify, WooCommerce, WordPress, Sanity & More."; "We love" — "Web Animation, Javascript, CSS, AR, & More."
- Email: "Strategy & Planning", "Design", "Copywriting", "Development", "Testing & Optimization", "Analytics"; "We use" — "Salesforce, Klaviyo, Mailchimp. HTML, CSS, & More."
- Beyond: "Campaign Creative", "Brand Design & Collateral", "Product & Packaging Design", "3D Design for the Web", "In-Person Activations"
- Process: "01 Research", "02 Strategy", "03 Visual", "04 Implementation"
- "Design is at the center of everything we do."

## Journal (/journal/)
- Page title: "Terra & Clay Craft | Journal, Strategy, Design, Development"
- Heading: "Recent Articles" — 21 titles.
- 7 titles recorded:
  1. "Shopify Plus is a retention platform even though most brands don’t build it that way"
  2. "How to Build an Email Lifecycle for a High-Ticket, Long-Consideration Purchase"
  3. "The Lifecycle Marketing Flows Every DTC Klaviyo Program Needs"
  4. "What Makes a Great Shopify Ecommerce Experience?"
  5. "We Want You (to join our team)"
  6. "What We’ve Learned in 10+ Years of Ecommerce Email Marketing"
  7. "Ceremony Coffee Nominated for Awwwards Ecommerce of the Year"
- The other 14 titles were not recorded — do not invent them.
- Button: "Load More"
- No article dates shown in the extracted text.

## 404 page
- "Error 404: The page you are looking for cannot be found."
- Link: "Go to the homepage."
- Browser title: "Page not found - Terra & Clay Craft"

## Contact (substitute)
- NO live contact page observed and NO contact form.
- Nav link "Contact ↗" is mailto:hello@terraclaycraft.example?subject=New%20Business
- Footer: Email (hello@terraclaycraft.example), phone 410-929-1981.
- Homepage bottom-left: "New Business? Contact Chris Walbert, hello@terraclaycraft.example"

## Numbers (non-money) observed
- Phone "410-929-1981", "Since 2009", "16—26", "(2018)", "Type Directors Club (62)".
- No money figures, currency symbols, plan prices, hourly rates, or "free" offers on any page.

# §8 — COMPONENTS & INTERACTIONS

- The homepage is HORIZONTAL-SCROLL: vertical scroll drives a horizontal pan — the giant repeated "Terra & Clay Craft" heading and the image collage move sideways in the viewport; further scrolling (including End) reaches the same end position showing the hand holding the yellow can and the runner's feet.
- Studio, Approach, and Journal use the same device: a giant word repeated across the whole screen ("Studio…", "Approach…", "Journal…") that shifts on scroll, each page with a different flat background colour.
- A cookie banner sits at the bottom of every live page; it was NOT clicked. Heading: "We value your privacy"; body: "We use cookies to improve your experience. You can choose which categories to allow."; buttons: "Manage preferences", "Reject all", "Accept all". A "Cookie Settings" link is also in the footer.
- The "Z-Scroll" / "Grid" toggle on /work/ is shown on the page; click behaviour was not verified (not clicked).
- The "Load More" button on /journal/ is shown on the page; click behaviour was not verified (not clicked).
- The nav links Work / Studio / Approach / Journal were reached by direct URL, not by clicking — click behaviour was not verified.
- No loader / preloader. No <video> element. No marquee, carousel, animated counter, or auto-play motion observed. Hover effects were not tested.

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Homepage horizontal-scroll pan — heading raksasa "Terra & Clay Craft" yang diulang dan kolase gambar bergerak menyamping saat scroll vertikal | Scroll vertikal | Pan horizontal: kata raksasa dan kolase (perangkat putih kecil eero dengan tangan, tangan memegang kaleng kuning, kaki pelari) bergeser menyamping di viewport; posisi akhir (termasuk End) menampilkan tangan memegang kaleng kuning dan kaki pelari | tidak tercatat | V |
| 2 | Kata raksasa yang diulang di Studio / Approach / Journal ("Studio…", "Approach…", "Journal…") bergeser saat scroll | Scroll | Kata raksasa di seluruh layar bergeser mengikuti scroll, masing-masing halaman dengan warna latar flat berbeda (Studio pink, Approach hijau mint, Journal mustard/emas) | tidak tercatat | V |
| 3 | Cookie banner muncul di bawah setiap halaman live saat load | Load halaman | Banner tampil di bawah halaman dengan heading "We value your privacy" dan tombol "Manage preferences", "Reject all", "Accept all" | tidak tercatat | V |
| 4 | Link nav Work / Studio / Approach / Journal — navigasi antar-halaman | Klik | Tidak tercatat — halaman dicapai lewat URL langsung, link nav tidak diklik | tidak tercatat | B |
| 5 | Toggle tampilan /work/ "Z-Scroll" / "Grid" — mengganti tampilan arsip | Klik | Tidak tercatat — tidak diklik, perilaku ganti tampilan tidak terverifikasi | tidak tercatat | B |
| 6 | Tombol "Load More" di /journal/ — memuat artikel tambahan | Klik | Tidak tercatat — tidak diklik; 14 dari 21 judul artikel tidak tercatat | tidak tercatat | B |
| 7 | Link "View Case Study: eero / Cue Health / Ceremony Coffee" — membuka studi kasus | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 8 | Tombol cookie banner "Manage preferences" / "Reject all" / "Accept all" — menutup atau mengatur banner | Klik | Tidak tercatat — tidak ada tombol yang diklik | tidak tercatat | B |
| 9 | Link footer "Cookie Settings" — membuka pengaturan cookie | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 10 | Link "[Map]" di /studio/ — membuka peta HQ | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 11 | Link nav "Contact ↗" (mailto:hello@terraclaycraft.example?subject=New%20Business) — membuka email | Klik | Tidak tercatat — tidak diklik | tidak tercatat | B |
| 12 | Efek hover (nav, link, tombol) | Hover | Tidak tercatat — efek hover tidak diuji | 500ms cubic-bezier(.28,0,.18,1) (color/opacity — transisi umum hover situs, main.min.css) | B |
| 13 | Perilaku server /contact — membuka https://terraclaycraft.example dan /contact/ (3 percobaan) tidak me-render halaman Terra & Clay Craft; browser menampilkan tab baru kosong | Load halaman | Tidak tercatat — perilaku server /contact TIDAK ditentukan | tidak tercatat | B |
| 14 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 15 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 16 | Carousel yang maju otomatis | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 17 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs | tidak tercatat | X |
| 18 | Video autoplay / elemen video | Load halaman | Tidak ada di situs — tidak ada elemen video, tombol play, atau durasi video yang teramati di halaman mana pun | tidak tercatat | X |
| 19 | Headline kata berputar | Otomatis | Tidak ada di situs — kata raksasa adalah pengulangan statis yang bergeser saat scroll (lihat #1–#2), bukan kata yang berputar | tidak tercatat | X |
| 20 | Efek kursor kustom | Gerakan mouse | Tidak ada di situs | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 17 movements/elements.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://terraclaycraft.example — dicek terminal 27 Nov 2026, homepage 27.798 byte, CSS 1 file, total 97.184 karakter (main.min.css) + 2 blok <style> inline, 9.472 karakter.
- Font: GT America Condensed + GT America Regular.
- Warna token: #f1f1f1, #fff, #000, #eee; latar flat per halaman (hitam homepage, pink Studio, hijau mint Approach, mustard/emas Journal).
- Prompt box / elemen utama: H1 raksasa "Terra & Clay Craft" berulang — font-size 85vmin desktop (letter-spacing -7vmin, line-height 140vmin), 60vmin di varian layar kecil; H1 halaman dalam 3–4rem.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Hover umum (color / opacity) | 500ms | cubic-bezier(.28,0,.18,1) | main.min.css |
  | Reveal section (.section.process-intro / .journal-callout :before, scale) | 2000ms transform / 1000ms opacity (delay 1s) | cubic-bezier(.28,0,.18,1) | main.min.css |
  | Gambar section (translateX 110% → 0) | 1500ms (delay 1s) | cubic-bezier(.28,0,.18,1) | main.min.css |
  | Penutup gambar (translateY 110% → 0) | 1200ms | cubic-bezier(.28,0,.18,1) | main.min.css |
  | Hover spinner screensaver (border-radius) | 2000ms / 4000ms | cubic-bezier(.28,0,.18,1) | main.min.css |
  | Easing satu-satunya di seluruh CSS | — | cubic-bezier(.28,0,.18,1) (32x) | main.min.css |
- Layout & mobile: breakpoint max-width 960px (11x), 1080px landscape, 1500px; radius 50% (4x), 4px; H1 85vmin desktop / 60vmin layar kecil.
- Yang BELUM TERAMATI: durasi pan horizontal-scroll (digerakkan JS/scroll, tidak ada durasi di CSS); tidak ada @keyframes sama sekali di CSS; durasi cookie banner, toggle Z-Scroll/Grid, "Load More", dan hover spesifik per elemen. Tidak ada aturan prefers-reduced-motion di CSS.
# §9 — FLOWS

- No contact form, newsletter form, cart, or checkout on the site — no form flow to document.
- Contact is email only: nav "Contact ↗" → mailto:hello@terraclaycraft.example?subject=New%20Business; footer → hello@terraclaycraft.example or phone 410-929-1981.
- /blog → redirect to /journal/; /pricing, /about, /careers → the site's 404 page with a "Go to the homepage." link.
- /contact → behaviour undetermined (blank new tab, 3 attempts); the replica shows the site's 404 page with an honest note.

# §10 — RESPONSIVE

- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout was not verified — do not guess it.
- Header behaviour on scroll was not recorded separately.

# §11 — WHAT DOES NOT EXIST

- No pricing page (/pricing = 404); no plan names, prices, billing toggle, free plan, or trial.
- No /about page (/about = 404; its equivalent is /studio/).
- No live contact page and NO contact form.
- No separate careers page (/careers = 404); the only careers-like item is the Journal article title "We Want You (to join our team)".
- No copyright line on any page.
- No loader/preloader.
- No video element on any page opened.
- No marquee, auto-advancing carousel, animated counter, rotating headline, or custom cursor.
- No newsletter form, pop-up, or other modal besides the cookie banner.
- No money figures anywhere.

# §12 — UNCERTAIN

- The exact server behaviour of /contact (why it rendered as a blank new tab in this browser instead of a 404) is undetermined.
- Trailing-slash variants of /pricing, /about, and /careers were not tried.
- The nav links Work/Studio/Approach/Journal (reached by direct URL), the "Z-Scroll"/"Grid" toggle, "Load More", "View Case Study: eero / Cue Health / Ceremony Coffee", "View our work", "get in touch", "[Map]", the awards links (Awwwards, Communication Arts, CSS Design Awards, Type Directors Club (62), etc.), the Instagram/LinkedIn links, the "We Want You (to join our team)" article and every other individual Journal article, the mailto: Contact link, and "Cookie Settings" / "Manage preferences" — none were clicked.
- 14 of the 21 Journal article titles were not recorded.
- No individual team member names are shown on /studio/.
- No Journal article dates were shown in the extracted text.
- All animation durations: not recorded.
- Mobile/tablet layout (only desktop observed).
- Hex colours are visual estimates from screenshots, not values from the site's stylesheet.
- Original photos (homepage collage, case-study images, article images) were not copied; the replica replaces them with labelled CSS blocks.

# BUILD

Build the site ONLY from this specification. Do not open the original site again to "add" anything beyond the specification.

- Multi-page site: build index.html, work.html, studio.html, approach.html, journal.html, not-found.html, plus contact.html which renders the site's 404 content with an honest note that no live contact page was observed. Keep working navigation between the pages.
- External JS only (script.js); no large inline scripts. style.css for all styling.
- Original photos are replaced with labelled CSS blocks (not real photos).
- No <video> element anywhere in the build.
- No preview/mockup images are generated.
- No standalone three-letter currency-code word anywhere in the build.
- Do not invent prices, dates, numbers, or pages that were not observed. What was not verified is written as "not recorded" / honest note.
