# REPLICA PROMPT — Papertrail One (1:1)

Replicate the website https://papertrailone.example exactly, 1:1, from the verified live observation below. Do not invent facts that are not in this prompt. Anything not verified is marked "not verified" / "not recorded" — reproduce those marks honestly instead of filling them in.

- Site: Papertrail One — a design and development studio (established 2021, based in Poland, working worldwide, founded in Ukraine)
- Source of truth: live visual inspection by Agot, Thursday 26 Nov 2026, ~07:16–07:21 +03, desktop browser 1919×998
- Project: 2145 templates, site #36, batch 8
- No preview images are to be generated. Use labelled CSS placeholders for all imagery.

## 1. IDENTITY

- Name: Papertrail One (wordmark "Papertrail One", stylised "S" mark)
- Positioning: a design and development studio working on digital products and websites
- Established 2021. Based in Poland · Worldwide. Founded in Ukraine.
- Contact email: hello@papertrailone.example
- Social: LinkedIn, Behance, Dribbble
- There is no separate About page and no About link in the header.

## 2. SITE MAP

| Page | URL | Status |
|---|---|---|
| Homepage | https://papertrailone.example | Observed live, build it |
| Creative Space | https://papertrailone.example | Observed live (screenshots), build it as `creative-space.html` |
| Works | https://papertrailone.example | NOT a separate page — nav "Works" only scrolls to the section on the homepage |
| Team | https://papertrailone.example | NOT a separate page — nav "Team" only scrolls to the section on the homepage |
| Contact / form | https://papertrailone.example | NOT a separate page — nav "Contact" only scrolls to the form on the homepage |
| Case study SmartPlan AI | https://papertrailone.example | External Behance link — do NOT build it as a replica page; only link to it |
| Blog | — | NO blog page exists — clicking "Blog (Coming Soon)" opens nothing |

## 3. COLOURS

- Background: black (dominant across the whole site, including Creative Space)
- Text: white
- Accent: the loader "S" mark fills from grey to white; the Team background character is faint (dark grey)
- No hex colour codes were recorded — the palette above is a visual description, not measured values

## 4. TYPOGRAPHY

- Large headlines: modern geometric sans-serif, large and bold ("Design as balance between structure and emotion", "Team made visible")
- Body text: white sans-serif on black
- Giant footer wordmark: "Papertrail One"
- Exact font names: not recorded — do not guess

## 5. GENERAL LAYOUT

- Full-width black background, white text, desktop 1919×998
- Header: "Papertrail One" logo top left; centre nav in two columns ("Services", "Team", "Works" / "Blog (Coming Soon)", "Creative Space"); pill button "Contact" top right
- Homepage order: hero → intro/approach (3 steps) → featured case SmartPlan AI → Works list → core services → team → testimonials/credibility → contact form → footer
- Sections use pinned / scroll-linked behaviour: scrolling one screen at a time moves slowly through the intro; pressing End jumps to the footer
- Cookie banner: bottom right, on every page viewed

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (top to bottom)

1. Loader (full-screen black, "S"/"Papertrail One" mark + percentage) — on every load
2. Header/nav
3. Hero
4. Intro / approach ("Established in 2021…", three steps Observe / Distil. / Design.)
5. Featured case — SmartPlan AI ("Overview")
6. Works list (10 projects, large "2025" beside it)
7. Core services ("Our core disciplines — where thinking becomes design.")
8. Team ("Team made visible")
9. Testimonials ("What clients say about the experience", 001–007) + trust headings
10. Contact form ("1/2 Steps", "Let's start a conversation")
11. Footer (giant "Papertrail One" wordmark + columns + bottom links)
12. Cookie banner (bottom right, above content)

### 6.2 Creative Space — /creative-space

A separate image-led gallery page with a black background and almost no extractable text. No conventional header/nav was visible in the screenshots. Visible content order: Tokyo night-city image + blog text → "Discover stories through still frames…" → "Tokyo Streets 2025" → photographer text → "Contact Me / Services / Works" → "Neon Pulse" / "Tokyo 2025" / "Shot at 1:21 AM" → "Designed by Yurkovskyi" → "Let's work together" → "Instagram" → "Next →" → tablet image ("65+ / 12-18 / 94%") → laptop image of an interior-design website. Gallery content beyond the visible screenshots is not verified; whether the page scrolls horizontally is not verified.

### 6.3 Case study SmartPlan AI — Behance (external, not built)

Title: "SmartPlan AI - Real Estate SaaS Website Design". Owners: Daniel Druhov and Serhii Yurkovskyi ("Multiple Owners"). Published: September 19th 2025. 667 appreciations, 44 comments, views shown as "NaN views". Hero: iPhone with "Smarter Leasing Starts Here.", "Instant Space Planning", "Virtual Walkthroughs", "Data-Driven Decisions", "Your deals move faster — because your process does too." Text: "SmartPlan AI is a real estate SaaS solution that enables businesses to visualize, plan, and optimize". "Live Website: https://papertrailone.example". Credits: Danylo Druhov (Web Design) / Serhii Yurkovskyi (Webflow Development). Tools: Photoshop, Figma, Webflow. Tags include: artificial intelligence, real estate, Website Design, webflow development, UI/UX, Mobile app, visual design.

## 7. PER SECTION

### 7.1 Loader — PRESENT on every load

- Full-screen black screen
- Large stylised white "S" / "Papertrail One" mark in the centre, filling upwards from grey to white
- Percentage below it, lower-centre (captured examples: 48%, 65%, 88% on first load; 36%/70% and 64%/81% on two reloads — text values and screenshot captures do not always match because the number is rising)
- No spinner, no other text on the loader
- Appears on first load, reload 1, and reload 2 — the same loader each time
- Gone after waiting 5–6 seconds; exact duration not recorded (not measured with a stopwatch)
- The loader MUST be built in the replica.

### 7.2 Header / nav

- Top left: "Papertrail One" logo with stylised "S"
- Centre, in two columns: "Services", "Team", "Works" / "Blog (Coming Soon)", "Creative Space"
- Top right: pill button "Contact"
- No separate About link is visible
- "Works" → scrolls to https://papertrailone.example (not a separate page)
- "Team" → scrolls to https://papertrailone.example (not a separate page)
- "Contact" → scrolls to https://papertrailone.example (not a separate page)
- Clicking "Blog (Coming Soon)" does NOTHING; the URL does not change

### 7.3 Hero

- Left:
  - "Our design philosophy"
  - "We approach design through logic, systems, and human emotion."
  - "Every detail we craft carries clarity, intention, and quiet confidence. That's how we design and build websites that work — and feel right."
- Right:
  - "Based in Poland · Worldwide (5:18 AM, later 5:21 AM)" — a live clock, changing between observations
  - "Founded in Ukraine ♥"
  - "Available for new projects"
- Large headline: "Design as balance between structure and emotion"
- Subtext: "Let's build something that feels right"
- Button/link: "Start a project"
- Link: "Explore the last case" (visible near the hero; destination not verified)
- Image bottom left: a laptop showing "VISIO" with a large eye graphic
- ANOMALY: in one screenshot after the second reload, a portrait of a woman in a black dress on a grey background appeared top right; in the next top view the hero showed the VISIO laptop image and no portrait. Whether the hero is a rotating image, a scroll-linked change, or a one-off frame could not be confirmed. The replica uses the VISIO laptop image with an honest note (see §12).

### 7.4 Intro / approach

- "Established in 2021, Papertrail One is a design and development studio working on digital products and websites."
- Three steps:
  - "Observe" — "We approach design by first observing — the product, the context, and how things actually work."
  - "Distil." — "We remove noise, reduce complexity, and keep only what truly matters."
  - "Design." — "Form emerges from clarity — structure, rhythm, and carefully made decisions."

### 7.5 Featured case — SmartPlan AI

- "Overview"
- "SmartPlan AI is an AI-powered planning platform. We designed the product interface and built a high-" (text truncated in the source — copy it exactly as-is, do not complete it)
- "Tags: Product Design / WebFlow Development"
- "Industry: Artificial Intelligence / SaaS"
- "Client: SmartPlan AI"
- Link: "Explore the case" (external link to Behance)

### 7.6 Works list

Section heading "Works". In order:

1. SmartPlan AI
2. Mischka LLC
3. VISIO
4. SM Industry
5. ALTHEA
6. Creative HUB
7. Netability
8. Lunar Luxe
9. Mayerfeld
10. Madeby TV

- Large "2025" beside the list
- No separate Works page

### 7.7 Core services

- Heading: "Our core disciplines — where thinking becomes design."
- "We work across a focused set of disciplines shaping how digital products are structured, designed, and built."
- Three services:
  - "01 UI/UX & Web Design" — "Discuss design"
  - "02 Webflow Development" — "Discuss implementation"
  - "03 Full-Scope Creation" — "Discuss your product"
- Full description text for each service: NOT verified verbatim (truncated during extraction) — only the service names and "Discuss…" links above are quoted verbatim; do not invent the full descriptions

### 7.8 Team

- Heading: "Team made visible"
- "Small team. Clear intent."
- "An open view into a small design team."
- "Structure, rhythm, and emotion — expressed through clarity and control."
- "Observe how ideas take form." / "Touch the structure behind the visuals." / "See how thinking becomes interface."
- Four people:
  - Dima Strizhak — Vietnam — WebFlow Expert, Creative Designer
  - Serhii Yurkovskyi — Poland — Founder, WebFlow Expert, Creative Designer
  - Arman Osian — Ukraine — Motion Designer, Visual Storyteller
  - Arsen Igorev — Shri-Lanka [sic] — WebFlow Expert, Frontend Developer
- Visual: large faint Asian character in the background + pixelated 3D character bottom right

### 7.9 Testimonials / credibility

- Heading: "What clients say about the experience"
- Numbered 001–007:
  - 001 — Edvin, Denmark
  - 002 — Dmytro, Warsaw
  - 003 — Nikola, Czech Republic
  - 004 — Product team, UAE
  - 005 — Luca, Cyprus
  - 006 — Brian, USA
  - 007 — Michael, Germany
- Full text of each testimonial: NOT verified verbatim (truncated during extraction) — only the numbers, names, and locations above are quoted verbatim; do not invent testimonial bodies
- Trust headings:
  - "Certified Webflow Partners"
  - "Top Rated on Upwork"
  - "High rate of returning clients"
  - "Featured on curated design collections"
  - "Partners worldwide"
  - "Since 2019 on the market"

### 7.10 Contact form (before footer)

- "1/2 Steps"
- Heading: "Let's start a conversation"
- Fields:
  - "Your Name" (required)
  - "Email" (required)
  - "Company Name (Optional)"
- Link/button: "Next step"
- Step 2 was NOT opened — nothing was filled in or submitted during observation; do not build step 2 content, mark it not verified

### 7.11 Footer

- Giant "Papertrail One" wordmark below
- Contact column: hello@papertrailone.example, LinkedIn, Behance, Dribbble
- Navigation column: Services, Works, Team, Blog (Coming Soon), Creative Space
- Studio Note column: "This space brings together work we've done and work we're currently doing, along with conversations"
- Bottom links: Terms & Conditions, Privacy Policy, Cookies Policy, "@2026 Papertrail One. All rights reserved"

### 7.12 Cookie banner

- Present on every Papertrail One page viewed, bottom right, NOT clicked during observation
- Exact wording: "By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information."
- "Privacy Policy" is a link
- Buttons: "Preferences", "Reject", "Accept"

### 7.13 Creative Space — verified text

- Page title: "Creative Space | Papertrail One"
- "It's blog about me. Here i will post some information about me, different interesting events, and other."
- "Discover stories through still frames — quiet streets, soft light, and raw city energy."
- "Tokyo Streets 2025"
- "I am a little photographer, you can see my work on my instagram account or you can also order a photo shoot"
- "Contact Me / Services / Works"
- "Neon Pulse", "Tokyo 2025", "Shot at 1:21 AM"
- "Designed by Yurkovskyi"
- "Let's work together"
- "Instagram"
- "Next →"
- Tablet image shows: "65+ / 12-18 / 94%" (these numbers are NOT prices)
- Laptop image: an interior-design website (details not verified)
- No conventional header/nav was visible in the screenshots of this page
- Gallery content beyond the visible screenshots, and whether the page scrolls horizontally: not verified

### 7.14 Prices / currency

NONE. No price, $, €, £, ₴, PLN, or any other currency symbol/code was visible in the homepage text or screenshots, in Creative Space, or on the Behance case-study page. The only number-like figures are "65+", "12-18", "94%" on the tablet image in Creative Space and the Behance appreciation/view counts — none of them is a price. This is a studio site with no shop and no displayed prices.

### 7.15 Video

NONE. No video element, play/pause control, timeline, or duration was visible in the homepage text or screenshots, and no video was visible in Creative Space or on the Behance case-study page. The hero and case images are still images (VISIO laptop, project screenshots, iPhone). The Behance gallery contains two embedded iframes, but no video player or duration was visible.

## 8. COMPONENTS & INTERACTIONS

### §8A — Gerakan individual

Ringkasan §8A: Documented: 15 movements. Not observed: 13 movements/elements. Not on the site: 10 elements.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Loader — mark "S"/"Papertrail One" terisi ke atas dari abu-abu menjadi putih + persentase naik | Setiap load halaman | Mark terisi putih dari bawah ke atas; persentase naik (mis. 48%, 65%, 88%) | 1,1 dtk power2.out, lalu 1,6 dtk power1.out (progress palsu ke 88%) | V |
| V2 | Loader menghilang | Menunggu setelah load | Loader sudah hilang setelah menunggu 5–6 detik | UI fade 0,55 dtk power2.inOut; slice naik 0,9 dtk power4.inOut (stagger 0,07) | V |
| V3 | Paragraf intro — kata-kata menyebar / spacing berubah | Scroll halaman | Kata-kata paragraf intro menyebar dan spacing berubah saat halaman di-scroll | tidak tercatat (durasi); easing power4.inOut, scroll-linked (scrub) | V |
| V4 | Heading besar dan gambar proyek bergerak/muncul | Scroll halaman | Heading besar dan gambar proyek bergerak/muncul saat memasuki view (scroll-reveal) | 0,75 dtk (default), power3.out; varian lines 0,95 dtk | V |
| V5 | Section pinned / scroll-linked | Scroll satu layar | Scroll satu layar demi satu layar bergerak lambat melewati intro | tidak tercatat (durasi); scroll-linked (scrub) | V |
| V6 | Menekan End melompat ke footer | Tekan tombol End | Halaman melompat langsung ke footer | tidak tercatat | V |
| V7 | Team — grafik karakter latar besar samar | Terlihat di section Team | Karakter Asia besar samar di latar + karakter 3D pixelated di kanan bawah | tidak tercatat | V |
| V8 | Cookie banner tampil kanan bawah | Setiap halaman dimuat | Banner cookie tampil di kanan bawah dengan teks dan tiga tombol | tidak tercatat | V |
| V9 | Nav "Works" scroll ke #Works-Section | Klik "Works" | Halaman scroll ke section Works di homepage, bukan halaman terpisah | tidak tercatat | V |
| V10 | Nav "Team" scroll ke #Team-Section | Klik "Team" | Halaman scroll ke section Team di homepage, bukan halaman terpisah | tidak tercatat | V |
| V11 | Nav "Contact" scroll ke #form-cta | Klik "Contact" | Halaman scroll ke form kontak di homepage, bukan halaman terpisah | tidak tercatat | V |
| V12 | "Blog (Coming Soon)" diklik tidak membuka apa-apa | Klik "Blog (Coming Soon)" | Tidak ada yang terjadi; URL tidak berubah, tidak ada halaman blog terbuka | tidak tercatat | V |
| V13 | Gambar hero berubah antar load | Reload halaman | Di satu load: potret wanita bergaun hitam di latar abu-abu; di load lain: laptop VISIO tanpa potret | tidak tercatat | V |
| V14 | Jam live "Based in Poland · Worldwide" berubah | Waktu berlalu | Waktu berubah antar observasi (5:18 AM, kemudian 5:21 AM) | tidak tercatat | V |
| V15 | "Explore the case" membuka Behance (eksternal) | Klik "Explore the case" | Membuka case study SmartPlan AI di Behance (link eksternal) | tidak tercatat | V |
| B1 | Testimoni 001–007 auto-rotate | Waktu berlalu | Apakah daftar testimoni berputar otomatis — tidak teramati | tidak tercatat | B |
| B2 | Hover effect pada link proyek/layanan | Hover | Efek hover — tidak diuji saat observasi | media preview 0,5 dtk power4; media baru 0,6 dtk expo.inOut | B |
| B3 | Form kontak — Step 2 setelah "Next step" | Klik "Next step" | Isi step 2 dan apa yang terjadi setelahnya — tidak dibuka (tidak ada form yang diisi/dikirim) | tidak tercatat | B |
| B4 | Cookie banner — tombol "Preferences" / "Reject" / "Accept" | Klik tombol | Perilaku tiap tombol — tidak diklik saat observasi | tidak tercatat | B |
| B5 | Creative Space — scroll horizontal atau vertikal | Scroll halaman Creative Space | Apakah halaman scroll horizontal — tidak terverifikasi | tidak tercatat | B |
| B6 | Mekanisme perubahan gambar hero | Reload / scroll | Apakah rotasi, scroll-linked, atau satu frame sekali pakai — tidak bisa dikonfirmasi | tidak tercatat | B |
| B7 | Timing scroll-reveal / pinned section | Scroll halaman | Durasi dan easing reveal/pinned — tidak diukur | reveal default 0,75 dtk power3.out; pinned scroll-linked (scrub) | B |
| B8 | Perilaku header saat scroll | Scroll halaman | Apakah header fixed/menyusut — tidak terverifikasi | tidak tercatat | B |
| B9 | Tombol "Start a project" — tujuan | Klik "Start a project" | Tujuan tombol — tidak diklik saat observasi | tidak tercatat | B |
| B10 | Link "Explore the last case" — tujuan | Klik "Explore the last case" | Tujuan link — tidak terverifikasi saat observasi | tidak tercatat | B |
| B11 | Creative Space — "Contact Me" / "Services" / "Works" / "Next →" / "Let's work together" | Klik link | Tujuan tiap link — tidak diklik saat observasi | tidak tercatat | B |
| B12 | Layout mobile / tablet | Viewport sempit | Layout dan perilaku responsif — tidak dicek (hanya desktop 1919×998) | tidak tercatat | B |
| B13 | Validasi form kontak (field wajib) | Submit form | Perilaku validasi "Your Name" / "Email" wajib — tidak diuji (form tidak diisi/dikirim) | tidak tercatat | B |
| X1 | Harga / mata uang di mana pun | — | Tidak ada harga, $, €, £, ₴, PLN, atau kode mata uang di homepage, Creative Space, atau Behance | — | X |
| X2 | Elemen video / play / durasi | — | Tidak ada elemen video, kontrol play/pause, timeline, atau durasi di mana pun | — | X |
| X3 | Form newsletter / sign-up | — | Tidak ada form newsletter atau sign-up di halaman mana pun yang dikunjungi | — | X |
| X4 | Pop-up / modal selain cookie banner | — | Tidak ada pop-up atau modal lain yang terlihat | — | X |
| X5 | Halaman About terpisah | — | Tidak ada halaman About terpisah; tidak ada link About | — | X |
| X6 | Halaman Works terpisah | — | Nav "Works" hanya anchor #Works-Section di homepage | — | X |
| X7 | Halaman Contact terpisah | — | Nav "Contact" hanya anchor #form-cta di homepage | — | X |
| X8 | Sign-in / akun | — | Tidak ada sign-in di Papertrail One sendiri (sign-in hanya muncul di Behance, tidak digunakan) | — | X |
| X9 | Currency selector | — | Tidak ada currency selector di halaman mana pun | — | X |
| X10 | Halaman Blog | — | Mengklik "Blog (Coming Soon)" tidak membuka apa-apa; tidak ada halaman blog | — | X |

Note on §8A: V = documented (observed in the inspection report), B = not observed, X = not on the site. Durations/Easings for V1, V2, V3, V4, V5, B2, B7 were filled from the terminal inspection of 27 Nov 2026 (see the "INSPEKSI TERMINAL — NILAI CSS TERUKUR" section below); all other rows stay "tidak tercatat" because no value for them exists in the CSS/HTML. The §8A table above is IDENTICAL to the one in the specification (same rows, triggers, behaviour, durations, and statuses) — it was intentionally not translated.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailone.example — dicek terminal 27 Nov 2026, homepage 181.162 byte, CSS 1 file, total 92.749 karakter.
- Font: Generalsans Variable (weight 200–700, font-display:swap; file `GeneralSans-Variable.ttf`, bukan woff2); fallback sans-serif (stack Arial/Helvetica bawaan Webflow).
- Warna token: latar #0a0a0a, teks #fff, teks preloader #8a8a8a; #3898ec adalah biru default Webflow, bukan token situs.
- Prompt box / elemen utama: tidak ada prompt box; preloader fixed inset 0, z-index 99999, 5 slice grid; H1 `.h1.is-hero` font-size 7rem desktop / 3rem ≤991px, letter-spacing -.03em, line-height 85%; preloader-percent 1.5rem.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Preloader — progress persentase (palsu) | 1,1 dtk lalu 1,6 dtk (dua fase, ke 88%) | power2.out lalu power1.out | HTML inline (GSAP, startPreloaderFake, HOLD_AT=88) |
| Preloader — UI fade-out | 0,55 dtk | power2.inOut | HTML inline (GSAP finish) |
| Preloader — slice naik (yPercent -120) | 0,9 dtk, stagger 0,07 | power4.inOut | HTML inline (GSAP finish) |
| Scroll-reveal (data-anim) | 0,75 dtk (default; per elemen via data-anim-duration) | power3.out | HTML inline (GSAP reveal) |
| Scroll-reveal — lines split | 0,95 dtk (default), stagger 0,06 | power3.out | HTML inline (GSAP) |
| Intro — kata paragraf (section_about) | tidak tercatat (durasi) — scroll-linked (scrub) | power4.inOut, stagger 0,02 | HTML inline (GSAP ScrollTrigger) |
| Hero intro | 0,6–0,95 dtk per elemen | power3.out (default timeline) | HTML inline (GSAP playHeroIntro) |
| Works — preview media ikut hover | 0,5 dtk (quickTo y) | power4 | HTML inline (GSAP) |
| Works — media baru masuk | 0,6 dtk | expo.inOut | HTML inline (GSAP) |
| Mobile menu — buka | 0,45–0,7 dtk | power3.out (default timeline) | HTML inline (GSAP) |
| Transisi CSS (base Webflow) | 0,1 / 0,2 / 0,3 dtk (all, background-color, border-color, opacity, transform) | tidak tercatat (tidak ada kata easing di CSS) | Papertrail One.shared.fdf702690.min.css |
| Animasi CSS | spin 0,8 dtk linear infinite (satu-satunya keyframes) | linear | Papertrail One.shared.fdf702690.min.css |
- Layout & mobile: container class `.container-global` (max-width tidak tercatat di CSS yang diambil); H1 7rem desktop / 3rem ≤991px; breakpoint max-width 991/767/479px, min-width 1280/1440/1920px; radius tersering .25rem (6x), lalu 500rem/pill (5x), .5rem (4x); font-size tersering 1rem, 1.125rem, .875rem.
- Yang BELUM TERAMATI: durasi loader sebagai waktu nyata (progress dipalsukan via GSAP — angka % bukan progres load nyata; loader hilang setelah 5–6 detik di observasi browser, tidak ada nilai ms di CSS/HTML untuk totalnya); durasi scroll-reveal per elemen individual (hanya default 0,75 dtk yang tercatat; override via data-anim-duration tidak dibaca satu per satu); durasi pinned section (scroll-linked/scrub — terikat posisi scroll, bukan ms); easing transisi CSS (tidak ada kata easing / transition-timing-function di CSS); grid/container max-width (tidak ada aturan max-width `.container-global` di CSS yang diambil).

## 9. FLOWS

- Page load → black loader ("S" mark filling + rising percentage) → loader gone after ~5–6 seconds → homepage
- Nav "Services" → scrolls to the services section (exact anchor name not recorded — the replica uses #Services-Section following the pattern of #Works-Section / #Team-Section)
- Nav "Works" → scrolls to #Works-Section
- Nav "Team" → scrolls to #Team-Section
- Nav "Creative Space" → /creative-space page
- Nav "Blog (Coming Soon)" → does nothing
- "Contact" button → scrolls to #form-cta
- "Explore the case" → Behance external (https://papertrailone.example)
- Contact form: fill "Your Name" (required), "Email" (required), "Company Name (Optional)" → click "Next step" → step 2 not verified (not opened)
- Cookie banner: appears bottom right; "Preferences" / "Reject" / "Accept" buttons not clicked — behaviour not verified
- Checkout, cart, payment: none — a studio site with no shop

## 10. RESPONSIVE

- Only the desktop viewport 1919×998 was observed
- Mobile/tablet layout and responsive behaviour: not verified — do not guess, do not fill in assumptions

## 11. WHAT DOES NOT EXIST

- No prices/currency anywhere
- No video on the homepage, Creative Space, or the Behance case-study page
- No newsletter/sign-up form
- No pop-up/modal other than the cookie banner
- No separate About, Works, Contact, or Blog page
- No sign-in on Papertrail One itself
- No currency selector

## 12. §12 — ANOMALIES / NOT YET CERTAIN

- The text "Verification failed / Troubleshoot / Cloudflare / Privacy • Help" appears in the extracted homepage footer data — a Cloudflare verification element in the page data. It was not visible as a blocking modal in the screenshots, and the site remained usable. Its exact meaning is not verified. The replica does NOT show this element as a modal; it is only noted here.
- The hero image changes between loads: a portrait of a woman in a black dress on a grey background in one screenshot vs the VISIO laptop in another view — it could not be confirmed whether this is rotation, a scroll-linked change, or a one-off frame. The replica uses the VISIO laptop image (labelled placeholder) with this honest note.
- Loader duration (exact seconds): not recorded; only that the loader was gone after waiting 5–6 seconds on each of three loads. The replica hides the loader after ~5.5 seconds — a replica choice, not a measured fact (see the diff report).
- Full service descriptions and testimonial texts were truncated during extraction — only the headings/openings quoted in §7 are verified verbatim; full bodies are not invented.
- Contact form step 2 was not opened; its content is not built.
- Gallery content in Creative Space beyond the visible screenshots, and whether that page scrolls horizontally: not verified.
- Whether the testimonial list (001–007) auto-rotates, and hover effects on project/service links: not tested/observed while moving.
- Mobile/tablet layout and anything behind sign-in: not checked.
- The exact "Services" anchor name was not recorded in the report (only #Works-Section, #Team-Section, #form-cta were recorded); the replica uses #Services-Section following the same pattern — noted as an assumption.
- The numbers "65+", "12-18", "94%" in Creative Space are NOT prices.
- Behance views are shown as "NaN views" on the original site — copied as-is, not a replica error.
- The name "Arsen Igorev — Shri-Lanka [sic]" is copied as-is from the report (spelling "Shri-Lanka" as on the site).
