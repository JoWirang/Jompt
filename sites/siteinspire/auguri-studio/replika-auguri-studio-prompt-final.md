# Final Replica Prompt — Monolith Atelier Prime

- **Website URL:** https://monolithatelierprime.example
- **Website name:** Monolith Atelier Prime
- **Site type:** Portfolio (Paris interior design / art direction studio)
- **Observation date:** Thursday, 26 November 2026, 12:52–12:55 +03 (09:52–09:55 UTC), live visual observation on desktop (viewport 1919×998)
- **Note:** hex values are visual estimates, not values taken from a stylesheet.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to match the original exactly 1:1.

# GOAL

Rebuild the website Monolith Atelier Prime (https://monolithatelierprime.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation.
3. Do NOT fix typos or spelling from the original.
4. Do NOT change numbers, prices, or dates.
5. Do NOT add anything: no extra sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, badges, labels, marquees, or decorations not in this specification.
6. Do NOT change the interaction model. The homepage carousel is a click-driven carousel, not scroll-pinned. All listed rows are shown at once; do not turn lists into accordions.
7. Do NOT change the page architecture. This is a TWO-page site (homepage + /about). Do not merge it into one page and do not add pages.
8. Do NOT move elements between sections.
9. Do NOT change font weights.
10. Do NOT freeze transient animations. The loader must appear and then disappear, as in the original.
11. If a detail is uncertain, pick the version closest to the original, do NOT invent, and note it honestly.

# 1. IDENTITY

- **Name:** Monolith Atelier Prime
- **URL:** https://monolithatelierprime.example
- **Site type:** Portfolio — a Paris-based interior design and art direction studio founded by Giovanna de Bosredon.
- **Observation date:** 26 November 2026.

# 2. SITEMAP

This is a **TWO-PAGE** site only:

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://monolithatelierprime.example | Centre "A" logo / direct URL |
| About | https://monolithatelierprime.example | "INFO" link in the header |

Pages that **DO NOT EXIST** (each silently redirects to the homepage, with no 404 page and no message):

| URL tried | Behaviour |
|---|---|
| https://monolithatelierprime.example | Silently redirects to https://monolithatelierprime.example |
| https://monolithatelierprime.example | Silently redirects to https://monolithatelierprime.example |
| https://monolithatelierprime.example | Silently redirects to https://monolithatelierprime.example |
| https://monolithatelierprime.example | Silently redirects to https://monolithatelierprime.example |

There are no individual project pages — homepage carousel slides are NOT links to project pages. There is no sign-in page, no jobs page, and no contact page (contact details appear only in the footer card on /about).

# 3. COLOUR PALETTE

Visual estimates from screenshots (hex values are visual estimates):

| Colour | Estimated hex | Used for |
|---|---|---|
| Off-white / cream | #F4EFE8 (estimate) | Full-screen loader background; /about page background |
| Black | #111111 (estimate) | "Monolith Atelier Prime" word on the loader; main text |
| White | #FFFFFF (estimate) | Overlay text over carousel photos on the homepage |
| Neutral grey | #8A8A8A (estimate) | Secondary text / captions |

No strong accent colour was observed. The site is dominated by project photography (replaced in the replica by labelled CSS blocks) with minimal overlay text.

# 4. TYPOGRAPHY

- **Display / headings:** serif (italic serif for slide captions; giant serif for the "Monolith Atelier Prime" loader word).
- **Body / labels:** sans-serif for nav labels, the slide counter, and /about body text.
- **Weight:** regular for body text; slide captions use italic serif.
- **Alignment:** slide captions below the image; nav overlay spread across the four corners plus top centre.
- **Relative size:** the "Monolith Atelier Prime" loader word is very large (filling the screen width); /about section headings are medium; /about body text is normal size.
- **Line-height:** not recorded.

# 5. GENERAL LAYOUT

- **Homepage:** full-bleed, a single full-screen image carousel; no container, no sections below the carousel, no footer.
- **/about:** a normal scrolling page with sections in order from top to bottom, ending in a large "Monolith Atelier Prime" footer card.
- **Header:** fixed overlay above the content (no conventional menu), elements spread out: top-left, top-centre, top-right, bottom-left, bottom-right.
- **Corner radius:** not recorded (no rounded elements observed).
- **Shadows:** not recorded.
- **Dividers:** not recorded.

# 6. SECTION ORDER PER PAGE

## Homepage (https://monolithatelierprime.example)
1. "Monolith Atelier Prime" loader (brief, on every navigation)
2. Full-screen image carousel (14 slides) + slide caption + "01/14" counter + "Previous slide" / "Next slide" buttons
3. Fixed header/nav overlay (four corners + centre logo)
4. (No other sections — scrolling does nothing; no footer.)

## /about (https://monolithatelierprime.example)
1. "Monolith Atelier Prime" loader (brief, on every navigation)
2. Intro "Monolith Atelier Prime"
3. "Mission"
4. "Services"
5. "Meet Giovanna"
6. "Clients"
7. "Collaborations"
8. "Press"
9. Large "Monolith Atelier Prime" footer card (contact)

# 7. PER SECTION

## 7.1 Homepage — Loader
- Every navigation (homepage load, reload, /about, and every redirect) first shows a full-screen off-white/cream screen with a single giant black serif word "Monolith Atelier Prime" in the centre, then it disappears to reveal the page.
- Duration: not recorded — it was already gone at the next observation a few seconds later on every occasion; its timing was not measured.

## 7.2 Homepage — Header / nav (fixed overlay)
- Top-left: "@AUGURI_AUGURI" (Instagram link).
- Top-centre: geometric oval "A" logo (link "Monolith Atelier Prime", leading home).
- Top-right: "INFO" (link to /about).
- Bottom-left: "@GIOVANNADEBOSREDON".
- Bottom-right: "NEWSLETTER" (external Substack link https://monolithatelierprime.example — opens a new tab to "Giovanna de Bosredon | Substack", which offers "Subscribe" / "Sign in" on Substack; NOT an on-site form).
- No conventional menu, no other CTA buttons.

## 7.3 Homepage — Full-screen carousel
- There is NO hero H1, subtext, or hero button.
- The whole page is a single full-screen image carousel: **14 slides**, counter **"01/14"**, buttons **"Previous slide"** / **"Next slide"**.
- Slide captions in italic serif + sans-serif, e.g. "Project Les Sources de Caudalie / Photographed by Alexis Narodetzky".
- Clicking "Next slide" changes the image + caption and updates the counter (observed: 01/14 → 02/14; Les Sources de Caudalie / Alexis Narodetzky → Les Sources de Caudalie / Clément Gérard).
- Scrolling does nothing — there are no sections below the carousel and no footer on the homepage.
- Slides are NOT links to project pages.
- No footer, email, phone, or copyright on the homepage.
- **5 projects / 14 slides:**
  - Les Sources de Caudalie ×5 (Alexis Narodetzky ×4, Clément Gérard ×1)
  - Hôtel Folie ×3 (Nolwenn Pernin)
  - Hôtel Dalila ×2 (Jeanne Perrotte)
  - Laouadie ×2 (Clément Gérard)
  - Chanzy ×2 (Nolwenn Pernin, Ludovic Balay)
- Slide list (exact order within each project not recorded; project order follows the observation):
  1. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  2. Les Sources de Caudalie — Photographed by Clément Gérard
  3. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  4. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  5. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  6. Hôtel Folie — Photographed by Nolwenn Pernin
  7. Hôtel Folie — Photographed by Nolwenn Pernin
  8. Hôtel Folie — Photographed by Nolwenn Pernin
  9. Hôtel Dalila — Photographed by Jeanne Perrotte
  10. Hôtel Dalila — Photographed by Jeanne Perrotte
  11. Laouadie — Photographed by Clément Gérard
  12. Laouadie — Photographed by Clément Gérard
  13. Chanzy — Photographed by Nolwenn Pernin
  14. Chanzy — Photographed by Ludovic Balay
- Honest note: the slide order within each project was not recorded during observation; the list above preserves the verified count and photographer per project, and the order of slides within the same project is the replica's arrangement, not a verified order.

## 7.4 /about — Intro "Monolith Atelier Prime"
- Page title: "About — Monolith Atelier Prime".
- Text: "Monolith Atelier Prime is a Paris-based interior design and art direction studio founded by Giovanna de Bosredon."
- Text: "Monolith Atelier Prime is a design studio where art direction and interior architecture converge."
- "Giovanna de Bosredon" (portrait, caption "Giovanna, at home in Paris").

## 7.5 /about — "Mission"
- Text: "Our mission is to turn every place into an experience — a living, breathing environment shaped by intention, guided by authenticity, and designed to spark emotion."

## 7.6 /about — "Services"
Service list (exact):
- Art Direction
- Architecture & Interior Design
- Branding & Graphic Design
- Graphic Identity
- Website Creation
- Artwork Direction / Curation
- Photography Direction
- Events
- Social Media
- Creative Consulting

## 7.7 /about — "Meet Giovanna"
- Text: "Giovanna de Bosredon, founder and artistic director of Monolith Atelier Prime, is an interior architect and art director."
- Bio (summarised from observation): born in Italy, based in Paris; studied fashion in Paris and London, interior design in Paris; worked in fashion/art direction in New York and Paris; founded Monolith Atelier Prime in 2019.

## 7.8 /about — "Clients"
Client list (exactly as observed):
- Les Sources de Caudalie
- Hôtel Folie
- Hôtel Dalila
- Mouture
- Marin Montagut
- Alfred Hôtel
- Sohoma
- Bienaimé
- Atalante Hôtels
- Grand Hôtel Richer
- Hôtel Le… / Biarritz (one entry truncated in the page text — do not invent it)
- Hôtel de l'Abbaye
- and others

## 7.9 /about — "Collaborations"
- Text: "We build long-term relationships with photographers, artists, and craftsmen who share our values."

## 7.10 /about — "Press"
- Year tabs: "2025", "2024", "2020" — only the 2025 tab was viewed; the 2024/2020 tabs are unverified.
- Outlets included (2025 tab): AD, The New York Times, Vogue, GQ, Elle Décoration, The Times, AD Germany, Vanity Fair, Harper's Bazaar, Casa Vogue, Architectural Digest, L'Officiel, MilK Magazine, T Magazine, Air France Magazine, The Telegraph, Wall Street Journal, Condé Nast Traveler, Financial Times, Le Figaro, Madame Figaro, Glamour, Grazia, Marie Claire, IDEAT, Elle, Monocle.

## 7.11 /about — Footer card (large "Monolith Atelier Prime")
- "Giovanna de Bosredon"
- "Founder & Artistic Director"
- "Monolith Atelier Prime"
- "Interior architecture, Art direction, Branding & Graphic design"
- "hello@monolithatelierprime.example"
- "+33 6 61 37 40 34"
- "10 rue Voltaire, 75011 Paris"
- "Instagram"
- There is no copyright line on either page.

# 8. COMPONENTS & INTERACTIONS

- **"Monolith Atelier Prime" loader:** appears on every first navigation, then disappears. Duration not recorded.
- **Homepage carousel:** manual, "Previous slide" / "Next slide" buttons; image + caption + counter change when a button is clicked. Autoplay is NOT confirmed (the counter was later seen at 12/14, which may suggest autoplay, but its timing was not measured or confirmed — the replica uses a manual carousel only).
- **Nav link "INFO":** leads to /about. **Centre logo:** leads home.
- **"NEWSLETTER":** external link to Substack (https://monolithatelierprime.example), NOT an on-site form.
- **"Press" year tabs:** "2025", "2024", "2020"; only 2025 was viewed — the 2024/2020 tabs are unverified.
- **Scroll:** homepage — scrolling does nothing; /about — normal scrolling reveals the sections.
- **Absent:** video, on-site forms, cookie banner, pop-ups, modals, sign-in, prices, plans.

### §8A — Tabel gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader "Monolith Atelier Prime" muncul lalu hilang | Setiap navigasi pertama (load, reload, /about, redirect) | Layar full-screen off-white/cream dengan satu kata serif hitam raksasa "Monolith Atelier Prime" di tengah, lalu hilang dan halaman tampil | tidak tercatat | V |
| 2 | Carousel berganti gambar + caption | Klik tombol "Next slide" / "Previous slide" | Gambar full-screen dan caption (italic serif + sans-serif) berganti ke slide berikutnya/sebelumnya | 1000ms cubic-bezier(.645,.045,.355,1) (transform .c-home-carousel_media); gambar 1200ms cubic-bezier(.455,.03,.515,.955) (transform img carousel, global.css) | V |
| 3 | Counter slide ter-update | Klik tombol "Next slide" / "Previous slide" | Counter berubah, teramati 01/14 → 02/14 | tidak tercatat | V |
| 4 | Section /about tampil saat scroll | Scroll halaman /about | Section-section tampil mengikuti scroll normal halaman | 600ms cubic-bezier(.215,.61,.355,1) (translateY 30px + opacity, class .u-anim; stagger 100ms per elemen, global.css) | V |
| 5 | Durasi / easing hilangnya loader | Setiap navigasi pertama | Waktu dan cara loader menghilang (fade atau potong langsung) | tidak tercatat | B |
| 6 | Jenis transisi antar-slide carousel | Klik tombol "Next slide" / "Previous slide" | Apakah slide berganti dengan fade, geser, atau potong langsung | Transform (geser), bukan fade — 1000ms cubic-bezier(.645,.045,.355,1) (media); gambar 1200ms cubic-bezier(.455,.03,.515,.955) | B |
| 7 | Autoplay carousel | Tidak ada pemicu yang dikonfirmasi | Counter belakangan terlihat di 12/14 — mungkin menyiratkan autoplay, tapi tidak diukur waktunya atau dikonfirmasi | tidak tercatat | B |
| 8 | Pergantian isi tab tahun "Press" (2024 / 2020) | Klik tab "2024" / "2020" | Hanya tab 2025 yang dilihat; isi dan perilaku tab 2024/2020 tidak terverifikasi | 600ms cubic-bezier(.215,.61,.355,1) (opacity, .c-about_press > *, global.css) | B |
| 9 | Hover state (link nav, tombol slide, slide) | Hover kursor | Perubahan visual saat hover tidak diuji | 600ms cubic-bezier(.215,.61,.355,1) (color/opacity — transisi umum hover, global.css) | B |
| 10 | Marquee / ticker teks berjalan | — | Tidak ada di situs | — | X |
| 11 | Animated counter (angka menghitung naik) | — | Tidak ada di situs; angka yang ada (counter slide, tahun, telepon) statis | — | X |
| 12 | Cookie banner / pop-up / modal muncul | — | Tidak ada di situs | — | X |
| 13 | Video autoplay / pemutaran video | — | Tidak ada elemen video di situs | — | X |

Documented: 4 movement(s). Not observed: 9 movements/elements.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://monolithatelierprime.example — dicek terminal 27 Nov 2026, homepage 41.570 byte, CSS 1 file, total 47.590 karakter (global.BbJQD37M.css) + 1 blok <style> inline, 538 karakter.
- Font: Garamond Premier Pro (serif), Neue Haas Grotesk Display Pro (sans), Le Beaune; woff2 GaramondPremrPro.woff2, NeueHaasDisplay-Roman.woff2 (preload).
- Warna token: #fff, #000, #222, #EBE7DF, #f8f7f4 (cream loader), #e7e7e7, #747474.
- Prompt box / elemen utama: TIDAK ada H1 hero di homepage (carousel full-screen, tanpa H1 — sesuai observasi); logo "A" oval tengah; header nav muncul setelah preloader dengan transition-delay 2.8s (logo) + transform/opacity 1s cubic-bezier(.215,.61,.355,1).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Media carousel (.c-home-carousel_media, transform) | 1000ms | cubic-bezier(.645,.045,.355,1) | global.css |
  | Gambar carousel (transform) | 1200ms | cubic-bezier(.455,.03,.515,.955) | global.css |
  | Scroll-reveal (.u-anim, translateY 30px + opacity) | 600ms | cubic-bezier(.215,.61,.355,1) | global.css (stagger 100ms per elemen) |
  | Item Press (.c-about_press > *, opacity) | 600ms | cubic-bezier(.215,.61,.355,1) | global.css |
  | Hover umum (color / opacity) | 600ms | cubic-bezier(.215,.61,.355,1) | global.css |
  | Kursor carousel (.c-home-carousel_cursor, opacity) | 600ms | cubic-bezier(.215,.61,.355,1) | global.css |
  | Spinner Swiper (swiper-preloader-spin) | 1s infinite | linear | global.css |
  | Layanan /about (.c-about_service-body, grid-template-rows) | 600ms | cubic-bezier(.215,.61,.355,1) | global.css |
- Layout & mobile: breakpoint width >=640/768/1024/1400/1680/1900/2100px; radius .25rem, 50%; font-size teks 10–18px.
- Yang BELUM TERAMATI: durasi hilangnya loader "Monolith Atelier Prime" (tidak ada durasi spesifik loader di CSS; logo header muncul dengan delay 2.8s setelah preloader selesai); durasi autoplay carousel (Swiper, kecepatan diatur JS, bukan CSS); durasi update counter slide. Tidak ada aturan prefers-reduced-motion di CSS.
# 9. FLOWS

There are no form, cart, checkout, or search flows on this site.
- Navigation: click "INFO" → /about; click the centre logo → home; click "NEWSLETTER" → a new Substack tab (external).
- Carousel: click "Next slide" → next slide + new caption + counter up; click "Previous slide" → previous slide + counter down.
- Redirects: visiting /pricing, /blog, /contact, or /careers → silently shows the homepage (no 404, no message).

# 10. RESPONSIVE

- Only the desktop viewport was verified (1919×998).
- Mobile and tablet layouts: unverified — do not guess, do not fill in assumptions.

# 11. WHAT DOES NOT EXIST

- No hero H1, subtext, or hero button on the homepage.
- No prices, plan names, billing toggles, free plans, or free trials anywhere.
- No /pricing, /blog, /contact, or /careers pages (all silently redirect to the homepage).
- No video (0 `<video>` elements).
- No on-site forms (including contact and newsletter forms).
- No cookie banner, pop-ups, or modals.
- No sign-in / account.
- No job listings or salaries.
- No footer on the homepage.
- No copyright line on either page.
- No marquee, animated counter, or verified autoplay.

# 12. WHAT IS UNCERTAIN

- Duration and easing of the "Monolith Atelier Prime" loader (not recorded; timing not measured).
- Whether the homepage carousel advances automatically (autoplay) — the counter was later seen at 12/14, but its timing was not measured or confirmed; the replica uses a manual carousel only.
- Type and duration of the transition between carousel slides.
- Content of the "Press" year tabs 2024 and 2020 (only 2025 was viewed).
- The full client list beyond the names quoted (one entry truncated in the page text: "Hôtel Le… / Biarritz").
- The slide order within each project (count and photographer per project verified; order of slides within the same project not recorded).
- Hover states for all links and buttons.
- Mobile / tablet layout.
- Any page other than /, /about, /pricing, /blog, /contact, /careers (the last four verified only as redirects).
- Hex colour estimates are visual estimates, not values from a stylesheet.

# BUILD

Build the site from this specification only, as `index.html` + `style.css` + `script.js` (external JS, no large inline script) + `about.html`. Original photos (project photos, Giovanna's portrait) are replaced by labelled CSS blocks, not the original photos. No preview images are generated. No `<video>` elements. No "USD" as a standalone word anywhere in the build.
