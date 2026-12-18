# Final Replica Prompt — Halcyon Co Studio (1:1)

- Site URL: https://halcyoncostudio.example
- Site type: Company profile / long single-page landing page (personal-computer / robot startup)
- Observation date: Thursday, 26 November 2026, 11:42–11:44 +03 (08:42–08:44 UTC), desktop, viewport 1919×998, live visual observation in a browser
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md`, section "## Halcyon Co Studio" (the only source of visual truth)
- Guide: `~/workspace/replika-website/prompt-umum-replika-1-1.md` (replica guide v2)
- Note: hex values are visual estimates, not values from the stylesheet. There is no price or currency anywhere on this site. Anything not verified live is written as "tidak tercatat" (not recorded).

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the website Halcyon Co Studio (https://halcyoncostudio.example) so it is EXACTLY 1:1 with the original — look, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## 1. IDENTITY

- Site name: Halcyon Co Studio
- URL: https://halcyoncostudio.example
- Homepage title: "Halcyon Co Studio"
- Site type: Company profile / long single-page landing page for a startup building "a body for intelligence" — a personal computer in the form of a robot called Bingo.
- Observation date: 26 November 2026.

## 2. SITE MAP

In practice this site is ONE PAGE (the homepage) + a 404 page. There are no other internal pages observed: /pricing, /about, /blog, /contact, and /careers all return the same plain Next.js 404 page.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://halcyoncostudio.example | Main page |
| 404 page | https://halcyoncostudio.example /about, /blog, /contact, /careers | Direct URL (no links to these pages on the homepage) |
| External linked page: "Anatomy of Bingo" (Halcyon Co Studio Systems) | https://halcyoncostudio.example | "Halcyon Co Studio Systems" link in homepage block 8 |
| External linked page: Body Shop | https://halcyoncostudio.example | "We make things people love" link in homepage block 9 |
| External linked document: Technical Cofounder (Google Docs) | https://halcyoncostudio.example | "TECHNICAL COFOUNDER" link in the top banner |
| External linked document: logo document (Google Docs) | https://halcyoncostudio.example | Link on the large white line-art logo/robot image below block 10 |
| Instagram | https://halcyoncostudio.example | "INSTAGRAM" link in the footer |
| X / Twitter | https://halcyoncostudio.example | "X/TWITTER" link in the footer |

No sign-in was found or used; no page behind a login was observed.

## 3. COLOUR PALETTE

Visual estimates from screenshots (not stylesheet values):

- Main background: solid black — used in the hero and the whole long black page.
- Main text: white on black.
- Top banner: pale yellow — background of the "LOOKING FOR: TECHNICAL COFOUNDER" banner with dark/black text.
- 404 page: plain white (Next.js template) with dark/black text.
- Other accents: not recorded precisely (no other accent colour verified from the stylesheet).
- Separators: not recorded precisely.

## 4. TYPOGRAPHY

- Display font / hero H1: grotesque sans-serif, medium weight (observed) — do not guess extra-bold.
- Body font: sans-serif, regular, large text blocks centre-aligned (observed on the homepage text blocks).
- Top banner font: sans-serif, all caps for "LOOKING FOR:" and the underlined "TECHNICAL COFOUNDER" link.
- Footer font: sans-serif, all caps ("© 2026 Halcyon Co Studio … DESIGNED IN SAUSALITO, CA USA", "INSTAGRAM", "X/TWITTER").
- Alignment: hero H1 centred at the lower centre of the hero area; homepage text blocks centre-aligned; footer centre-aligned (observed).
- Exact sizes / line-height: not recorded (not measured from the stylesheet).

## 5. GENERAL LAYOUT

- Full-bleed, long black page with a single centred column of text.
- Pale yellow banner at the top of every page (including the 404 page).
- No conventional header/nav, no sidebar.
- Corner radius: not recorded precisely (no button/card radius verified).
- Shadows: not recorded precisely.
- Separators: not recorded precisely.

## 6. SECTION ORDER PER PAGE

### Homepage (https://halcyoncostudio.example)
Pale yellow "LOOKING FOR: TECHNICAL COFOUNDER" banner + "Dismiss" button → Hero (large black area, H1 "The most personal computer is a super toy", small metal gear image at the bottom right, video panel that failed to play) → Text block 1 (+ "Enclosure" image) → Text block 2 (+ "Internals" image) → Text block 3 → Text block 4 → Text block 5 → Text block 6 → Text block 7 → Text block 8 (+ "Halcyon Co Studio Systems" link) → Text block 9 (+ "We make things people love" link) → Text block 10 "BTS" + "Behind the scenes" button (+ large white line-art logo/robot image in a boxed frame, linked to Google Docs) → Footer (copyright + live clock + "DESIGNED IN SAUSALITO, CA USA" + "INSTAGRAM" / "X/TWITTER").

### 404 page (e.g. /pricing, /about, /blog, /contact, /careers)
Same yellow banner → "404" and "This page could not be found." centred on a plain white page → no footer visible. Page title: "404: This page could not be found."

## 7. PER SECTION

### 7.1 Top banner (every page)

- Pale yellow banner at the top of every page.
- Text: "LOOKING FOR:" followed by the underlined link "TECHNICAL COFOUNDER" (to a Google Docs document, https://halcyoncostudio.example — not opened).
- "Dismiss" button (×) on the right; not clicked during observation, behaviour not recorded.

### 7.2 Header / navigation

- There is NO conventional header/nav bar, logo, menu, search box, or sign-in button on this site.
- The only element at the top of the page is the yellow banner in §7.1.

### 7.3 Hero

- Large black area.
- H1 at the lower centre: "The most personal computer is a super toy"
- NO hero subtext and NO hero CTA button.
- Small round metal gear image attached at the bottom right (the mark "11686" visible when enlarged). Whether the gear rotates is not recorded.
- The hero area showed the browser message "Unable to play media" at the top left of the black area, and the area stayed black — consistent with a video element that failed to play here. No video controls, play button, title, or duration were visible, and no video was played. Whether the video is set to autoplay, how long it is, and what it contains are all not recorded.

### 7.4 Text block 1

- Verbatim text: "As children, we wanted our toys to come alive. We spoke for them and decided what happened next. In short, we were their intelligence."
- Followed by an image with alt text "Enclosure" (https://halcyoncostudio.example). The visual appearance of this image was not clearly visible as an image in the screenshots taken — not recorded.

### 7.5 Text block 2

- Verbatim text: "With computers, our imaginations found an application: feed them instructions, and they perform."
- Followed by an image with alt text "Internals" (https://halcyoncostudio.example). The visual appearance of this image was not clearly visible as an image in the screenshots taken — not recorded.

### 7.6 Text block 3

- Verbatim text: "And though we used to tell computers what to do, now we can tell them what we want, and they will work it out."

### 7.7 Text block 4

- Verbatim text: "One day, everything will be done, and there will still be time."

### 7.8 Text block 5

- Verbatim text: "So we're building a body for intelligence, where character is made visible and expression becomes the interface."

### 7.9 Text block 6

- Verbatim text: "This first one we're calling Bingo. An imaginary friend, IRL."

### 7.10 Text block 7

- Verbatim text: "When one thing pays attention, does another follow?"

### 7.11 Text block 8

- Verbatim text: "Engineering in collaboration with" + link "Halcyon Co Studio Systems" (https://halcyoncostudio.example).

### 7.12 Text block 9

- Verbatim text: "Come build with us." + link "We make things people love" (https://halcyoncostudio.example).

### 7.13 Text block 10 — "BTS"

- Text: "BTS" with a "Behind the scenes" button (listed twice in the accessibility tree, haspopup=dialog; not clicked, so the dialog contents are not recorded).
- Below it, a large white line-art logo/robot image in a boxed frame (https://halcyoncostudio.example) inside a link to a Google Docs document (https://halcyoncostudio.example — not opened, contents not recorded).

### 7.14 Footer (homepage)

- White text on black: "© 2026 Halcyon Co Studio [live clock, e.g. 11:44:08 AM] DESIGNED IN SAUSALITO, CA USA" + links "INSTAGRAM" (https://halcyoncostudio.example) and "X/TWITTER" (https://halcyoncostudio.example), separated by "/".
- The footer clock ticks live — read as "08:42:54 AM" on first load, "11:43:33 AM" and "11:44:08 AM" in later views.
- NO email address, phone number, postal address, or other contact details on the homepage. No other footer links.

### 7.15 404 page

- The same plain white Next.js template for /pricing, /about, /blog, /contact, and /careers: yellow banner on top, "404" and "This page could not be found." in the centre, no footer visible.
- Page title: "404: This page could not be found."
- No redirect and no replacement page.

### 7.16 External linked page — "Anatomy of Bingo" (Halcyon Co Studio Systems)

- This is NOT a halcyoncostudio.example page; it is documented here only because it is linked from the homepage.
- URL: https://halcyoncostudio.example — title: "Bingo Anatomy | Halcyon Co Studio Systems".
- Page headings: "Anatomy of Bingo" / "With Body Shop for Halcyon Co Studio, 2026".
- Verbatim summary: "Bingo, a robotic creature designed to perceive its surroundings, move through the world, remember what it encounters, and express a personality. Design by Body Shop, engineering by Halcyon Co Studio Systems."
- The four systems: "Mobility", "Sensing", "Expression", and "Memory".
- Sections: "Roaming about / Taking computing for a walk", "A sense of the world / Competing for millimeters to enable perception", "Showing feelings / Complex mechanics for simple gestures", "Remembering like we do / Designing for imperfect recall".
- Key verbatim facts: "Twelve custom actuators give each leg three axes of movement"; "Eight degrees of freedom turn small movements into a language of their own"; "Taste remains an unsolved problem."; "Learn more about Bingo on the Halcyon Co Studio website and follow its journey from lab to home."
- Non-money numbers on this page: "2026", "since 2006" (Halcyon Co Studio Systems studio, Berlin).
- This page also showed a large pending image at the top; no video element or play button was observed there, and no video was played.

### 7.17 External linked page — Body Shop

- URL: https://halcyoncostudio.example (design studio portfolio).
- It has a "Halcyon Co Studio" project tile among many projects and a newsletter "Email" field with a "Subscribe to newsletter" button (not filled in or submitted); its Halcyon Co Studio project page was not opened.
- Nothing further recorded.

### 7.18 Prices / currency

- NONE. No amount of money, price, salary, fee, or currency symbol on any halcyoncostudio.example page opened (homepage or the five 404 pages), or on the Halcyon Co Studio Systems "Anatomy of Bingo" page.
- NO pricing page. No price matrix, plan names, monthly/yearly prices, monthly/yearly toggle, free plan, or trial was found anywhere on the site.
- Numbers that appear are not money and are listed so they are not mistaken for prices: "© 2026", "2026" (Halcyon Co Studio page), "since 2006" (Halcyon Co Studio Systems studio, Berlin), "11686" (engraved on the gear image), "Twelve custom actuators", "three axes of movement", "Eight degrees of freedom".

## 8. COMPONENTS & INTERACTIONS

- Yellow banner with a "Dismiss" (×) button — not clicked; behaviour not recorded.
- "Behind the scenes" button (haspopup=dialog) — not clicked; dialog contents not recorded.
- Footer clock ticking live (see §8A).
- Homepage text blocks appear low in the viewport and move up as you scroll through the long black page (scroll-linked reveal).
- The hero video failed to play in the observation browser ("Unable to play media"); content, duration, and autoplay not recorded.
- No loader, cookie banner, pop-up/modal/form (no form at all on the site).
- No marquee, carousel, animated counter, rotating words, or other Halcyon Co Studio text observed.
- Hover effects not recorded (no hover tested).

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Jam footer berdetak live ("08:42:54 AM" → "11:43:33 AM" → "11:44:08 AM") | Selalu berjalan setelah halaman dimuat | Angka detik jam footer berubah tiap detik | tidak tercatat | V |
| 2 | Blok teks homepage muncul rendah di viewport dan bergerak naik saat scroll (scroll-linked reveal) | Scroll melewati halaman hitam panjang | Blok teks muncul rendah di viewport lalu naik ke posisi akhirnya saat di-scroll | tidak tercatat | V |
| 3 | Rotasi gambar gear logam bundar kecil di kanan bawah hero (tanda "11686") | Saat halaman dimuat / selalu berjalan (tidak terverifikasi) | Apakah gear berputar tidak tercatat — orientasinya tidak bisa dikonfirmasi berubah antar screenshot | tidak tercatat | B |
| 4 | Dismiss banner kuning "LOOKING FOR: TECHNICAL COFOUNDER" (tombol "Dismiss" ×) | Klik tombol "Dismiss" (tidak diklik saat observasi) | Perilaku setelah klik tidak teramati | tidak tercatat | B |
| 5 | Dialog "Behind the scenes" (tombol haspopup=dialog) | Klik tombol "Behind the scenes" (tidak diklik saat observasi) | Isi dialog dan perilakunya tidak teramati | tidak tercatat | B |
| 6 | Pemutaran video hero (area hitam, pesan "Unable to play media") | Load halaman / autoplay (tidak terverifikasi) | Video gagal diputar di browser observasi; konten, durasi, dan autoplay tidak tercatat | tidak tercatat | B |
| 7 | Efek hover pada link dan tombol (mis. "TECHNICAL COFOUNDER", "Halcyon Co Studio Systems", "Behind the scenes", link footer) | Hover (tidak diuji saat observasi) | Perilaku hover tidak teramati | tidak tercatat | B |
| 8 | Loader / preloader | Saat halaman dimuat | Tidak ada teks loader/preloader, spinner, atau indikator progress yang teramati; homepage langsung tampil ke area hero hitam | tidak tercatat | X |
| 9 | Marquee, carousel, counter animasi, atau kata berputar | — | Tidak ada marquee, carousel, counter animasi, kata berputar, atau teks bergerak lain yang teramati | tidak tercatat | X |
| 10 | Cookie banner / pop-up consent / modal promosi | — | Tidak ada banner cookie, pop-up consent, modal, atau form yang muncul selama observasi | tidak tercatat | X |

§8A summary: Documented: 2 movement(s). Not observed: 8 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncostudio.example — dicek terminal 27 Nov 2026, homepage 147.932 byte, CSS 1 file, total 34.828 karakter.
- Font: ABC Areal (`font-family:ABC Areal,Helvetica,Arial,sans-serif`; file `ABCAreal-Regular.woff2` 400, `ABCAreal-Medium.woff2` 500), Untitled Sans (file `test-untitled-sans-regular.woff2` 400), plus variabel Geist Sans/Mono.
- Warna token: #000, #fff, #FF4900 (oranye-merah), #00ff00, #0f0f0f, #e1e1e1, #FFD5C4.
- Prompt box / elemen utama: tidak ada form prompt; elemen video hero ada di HTML mentah sebagai `<video muted loop playsInline class="pointer-events-none absolute inset-0 h-full w-full object-cover"></video>` — KOSONG, tanpa `src`/`source` (konsisten dengan "Unable to play media" saat observasi browser; video beam hanya tercatat sebagai aset Mux `playbackId X2yi017500OqfFO36hWx023Cku3srufhNbybtsUWSX02QhQ` di data JSON, bukan `<source>`); overlay hero `hero-beam-wipe` + container hero `transition-opacity duration-700 ease-out motion-reduce:transition-none opacity-0`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero beam wipe — reveal (hole) | 1s, forwards | ease-in | `animation:1s ease-in forwards hero-beam-wipe-hole, .28s linear .78s forwards hero-beam-wipe-veil` di main.css |
  | Hero beam wipe — veil (tudung) | 0,28s (delay 0,78s), forwards | linear | sama — `@keyframes hero-beam-wipe-veil{0%{opacity:1;visibility:visible}to{opacity:0;visibility:hidden}}` |
  | Reveal hero (opacity) | 700ms | ease-out | class `transition-opacity duration-700 ease-out motion-reduce:transition-none` di homepage.html |
  | Default transition | 150ms | (default) | `--default-transition-duration:.15s` di main.css |
  | Transisi lain di CSS | 300ms / 500ms / 700ms | ease / ease-out | `transition-duration:.15s/.3s/.5s/.7s` di main.css; duration class 500/700 |
  | Easing tersering | — | ease (8×), ease-out (7×), ease-in (1×), cubic-bezier(0,0,.2,1), cubic-bezier(.4,0,.2,1) | hitungan di main.css |
- Layout & mobile: breakpoint 768px (`@media (min-width:48rem)` 5×), 1024px; container tercatat `max-w-[376px]`, `max-w-sm`, `max-w-lg`; class H1 dan ukuran teks H1 tidak tercatat di HTML mentah (teks H1 "The most personal computer is a super toy" hanya ada di payload JSON Sanity, tanpa tag `<h1>`); radius 18px; ukuran teks 12px, 14px, 17.5px, 23px, 47px; `prefers-reduced-motion: reduce` ada (3 aturan — `.hero-beam-wipe{display:none}` saat reduce).
- Yang BELUM TERAMATI: durasi putaran gear, durasi reveal blok teks saat scroll (transisi 700ms ease-out yang terukur menempel di container gambar hero, bukan blok teks), durasi video hero (elemen `<video>` kosong, tidak ada durasi di code), dan durasi dismiss banner / dialog "Behind the scenes" / hover tidak ditemukan di CSS — §8A baris 1–10 tetap "tidak tercatat".

## 9. FLOWS

- No form, cart, checkout, search, or sign-in flow exists on this site (no form at all).
- The only observed flow: open the homepage → scroll down through the 10 text blocks → footer. Clicks on external links (Halcyon Co Studio Systems, Body Shop, Google Docs, Instagram, X) were not made during observation, except opening the "Anatomy of Bingo" page on Halcyon Co Studio Systems.
- Opening /pricing, /about, /blog, /contact, or /careers → plain Next.js 404 page, no redirect.

## 10. RESPONSIVE

- Only desktop verified (viewport 1919×998).
- Mobile/tablet layout: not recorded (not verified — do not guess).

## 11. WHAT DOES NOT EXIST

- No pricing page (/pricing = 404) and no currency anywhere.
- No conventional header/nav, logo, menu, search, or sign-in.
- No hero subtext and no hero CTA button.
- No loader; no cookie banner/pop-up/modal/form (no form at all on the site).
- No email/phone/postal address on the homepage.
- No marquee, carousel, animated counter, or rotating words.
- No `<video>` element that played successfully; the hero video failed to play in the observation browser.
- No About, Blog, Contact, or Careers page on halcyoncostudio.example (all 404).
- No footer visible on the 404 page.

## 12. WHAT IS STILL UNCERTAIN

- Hero video content, duration, autoplay, and controls (not played in the observation browser).
- Whether the small gear image at the bottom right rotates (orientation could not be confirmed to change between screenshots).
- "Behind the scenes" dialog contents (button not clicked).
- Behaviour of the "Dismiss" button on the yellow banner (not clicked).
- Contents of both Google Docs documents (Technical Cofounder document and the document linked from the footer logo — not opened).
- Instagram (https://halcyoncostudio.example) and X/Twitter (https://halcyoncostudio.example) — URLs only, not opened.
- The "Halcyon Co Studio" project page on Body Shop (only its tile at https://halcyoncostudio.example was seen).
- Visual appearance of the "Enclosure" and "Internals" images (present on the page with alt text and those URLs, but not clearly visible as images in the screenshots taken).
- Hover effects on links and buttons.
- Mobile/tablet layout.
- Any page behind sign-in (no sign-in found or used).
- Duration of all animations.

## BUILD RULES (from the v2 replica guide)

- Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Text that is all caps in the original stays all caps.
- Do NOT "fix" original typos or spelling.
- Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT change the page architecture. One page stays one page; many pages stay many pages.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weight. If the original is medium, do not make it extra-bold.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text, matching its final state on the original site.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent, and write it under WHAT IS STILL UNCERTAIN.
- The hero video that failed to play is reproduced as a labelled panel, NOT a `<video>` element.
- The "Anatomy of Bingo" page is external linked content (Halcyon Co Studio Systems), not a halcyoncostudio.example page: any local summary of it must be clearly marked as external linked content, never presented as a halcyoncostudio.example page.
