# Final Replica Prompt — Northbound 671

- URL: https://northbound671.example
- Site type: Company profile / multi-page landing page — modular playground product (modular play tower / treehouse)
- Observation date: Thursday, 26 November 2026, 08:42–08:49 UTC (11:42–11:49 +03), desktop, live visual observation in a browser
- Source: `~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md`, section "## Northbound 671" (the only source of visual truth)
- Guide: `~/workspace/replika-website/prompt-umum-replika-1-1.md` (replica guide v2)
- Note: hex values are visual estimates, not values from the stylesheet. There is no price anywhere on the site — do not add any currency. Anything not verified live is written as "tidak tercatat" (not recorded).

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website exactly 1:1.

## Goal

Rebuild the website Northbound 671 (https://northbound671.example) so it is EXACTLY 1:1 with the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## 1. IDENTITY

- Site name: Northbound 671
- URL: https://northbound671.example
- Homepage title: "Northbound 671 - Play beautiful."
- Site type: Company profile / multi-page landing page for a modular playground product (modular play tower).
- Observation date: 26 November 2026.

## 2. SITE MAP

This is a MULTI-PAGE site (Shopify). Main pages to replicate: homepage (and /shop, which loads the same content), /products, /collections/frontpage, the branded black 404 page (for /pricing, /about, /blog, /careers), and /contact (generic white error page).

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://northbound671.example | Logo / main page |
| Shop | https://northbound671.example | Direct URL — loads the homepage content itself (same title) |
| Collections | https://northbound671.example | Direct URL — title "Collections – Northbound 671" |
| Product modules | https://northbound671.example | "Product modules" link on /products |
| Pricing | https://northbound671.example | Direct URL = branded black 404 "Page not found" |
| About | https://northbound671.example | Direct URL = same branded black 404 |
| Blog | https://northbound671.example | Direct URL = same branded black 404 |
| Careers | https://northbound671.example | Direct URL = same branded black 404 |
| Contact | https://northbound671.example | Direct URL = generic white error page "Something went wrong." / "404 Not Found", no form |
| 404 page | (any non-existent URL, e.g. /pricing, /about, /blog, /careers) | — |

There is no Pricing/About/Blog/Contact/Careers link in any header or footer. There is no About, Blog, Contact, or Careers page with content at those URLs. /sitemap.xml exists (a Shopify sitemap index listing sitemap_agentic_discovery.xml, sitemap_products_1.xml, sitemap_pages_1.xml, sitemap_collections_1.xml, sitemap_blogs_1.xml); product/page sub-sitemaps opened without their query parameters returned Chrome "This page isn't working / HTTP ERROR 400", so individual product URLs are not verified.

## 3. COLOUR PALETTE

Visual estimates from screenshots (not stylesheet values):

- Hero background: sand / warm cream — used in the full-screen hero.
- Main page background: black — used in the sticky header, the 404 page, /products, and /collections/frontpage.
- Main text: white on black backgrounds; black on the sand background.
- Accent: bright yellow — used on the 3D hero tower and the pill "Get updates" button.
- Accessory colour variants: Yellow, Blue, Green, Sand — used on the swatches and System accessory variants.
- Footer photo: orange — photo of two children on the tower under the "Play beautiful" heading.
- Divider lines: thin, exact value not recorded.

## 4. TYPOGRAPHY

- Display / large headings: grotesque sans-serif, medium weight (observed) — the giant white "Northbound 671" wordmark in the hero, H1 "A new way to play.", the giant footer heading "Play beautiful". Do not guess extra-bold.
- Body font: sans-serif, regular, relatively smaller than headings, left-aligned (observed).
- Mono/label font: not recorded exactly.
- Alignment: hero and section headings left-aligned (observed); the hero wordmark spans the screen width.
- Exact line-height / sizes: not recorded (not measured from the stylesheet).

## 5. GENERAL LAYOUT

- Full-bleed; a full-screen hero (sand colour) on top, then content below.
- No conventional nav menu. A black sticky header appears after scrolling.
- Sections in order from top to bottom (see §6).
- Horizontal carousels in the Features, "Take a look around.", and System sections.
- Corner radius: the "Get updates" button is pill-shaped; the signup field is pill-shaped; other radii not recorded exactly.
- Shadows: not recorded exactly.

## 6. SECTION ORDER PER PAGE

### Homepage (https://northbound671.example and /shop — the same content)
Hero (full-screen sand scene + giant wordmark + yellow 3D tower) → day/night toggle + colour swatches → H1 "A new way to play." + H2 "Designed for imagination. Built for real life." + hero subtext → Features (8 horizontal cards) → "Take a look around." (photo viewer) → "The Northbound 671 System." (5 accessories) → "Big enough for adventure." / "Small enough for real gardens." (text + dimension diagram) → "Want one?" (email signup form) → Footer ("@myplayfolly", "Email us", trademark paragraph, giant heading "Play beautiful").

### Collections (/products)
Header → heading "Collections" → a single link "Product modules" (/collections/frontpage) → black page with a giant white arrow.

### Product modules (/collections/frontpage)
A completely EMPTY black page — title "Product modules – Northbound 671", zero interactive elements.

### Branded black 404 page (/pricing, /about, /blog, /careers)
Header (logo + "Get updates") → H1 "Page not found" → "404". Page title: "404 Not Found – Northbound 671".

### Contact (/contact)
Generic plain white error page: "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / link "Return to the previous page." — still a 404, with no contact form.

## 7. PER SECTION

### 7.1 Sticky header (appears after scrolling)

- Left logo: "Northbound 671®" (link to "/").
- Right: yellow pill button "Get updates".
- Black sticky header; no Pricing/About/Blog/Contact/Careers links in the header.
- Two unnamed buttons with haspopup=dialog exist on the homepage (related to header/dialog controls, e.g. "Get updates") — not clicked, so the dialog contents are not verified.

### 7.2 Hero (homepage)

- Full-screen sand-coloured scene with a giant white "Northbound 671" wordmark above a yellow 3D toy tower.
- No conventional nav menu above the hero.
- Hero subtext (verbatim): "Northbound 671 is what happens when architecture meets a treehouse. Modular, customisable, and built to last. Designed for beautiful play."
- H1: "A new way to play."
- H2: "Designed for imagination. Built for real life."
- Below the hero there is a sun/moon day/night toggle icon and colour swatches labelled "Yellow", "Blue", "Green", "Sand" plus a rainbow swatch. The toggle and swatches were not clicked — their effects are not verified.

### 7.3 Features — eight horizontal cards

Pattern: horizontal cards with a title + paragraph. Each card:

1. "A treehouse, without a tree." — "Lifted off the ground to create the feeling of climbing high, with a tall, slender form that fits neatly into real gardens."
2. "Dangerously safe." — "An inherently stable conical form and broad stance resist toppling by design, with ground anchors for added assurance — designed to ISO 8124-4, with New Zealand certification pending."
3. "Match your mood. Or your moodboard." — "Choose almost any colour to complement your home or express your child's personality — then configure your layout and swap accessories…"
4. "Weather the weather, whatever the weather." — "Made from powder-coated aluminium and marine-grade ply, wrapped in a macrocarpa rainscreen, Northbound 671 is built for life outdoors — built to last"
5. "Grows with your family." — "Designed for ages three and up — a place to climb and imagine, and later to sit, read, and escape. From little adventures to bigger ones."
6. "Good for your kids. Good for the planet." — "Made with sustainably sourced timber and some of the world's lowest-carbon aluminium — no plastic, no screens, just real-world play"
7. "Mow with the flow." — "Aluminium legs provide clearance for mowing and trimming, allowing sunlight and rain to reach the grass below. Your lawn never looked better."
8. "Play today. Pass it on tomorrow." — "Designed for over a decade outdoors, with a modular system that can evolve, be repurposed, or be passed on."

### 7.4 "Take a look around." — photo viewer

- A wide photo viewer (showing a night photo of a house and the lit Northbound 671 tower) with a "Run" button, eight dot indicators, and prev/next arrows.
- The "Run" button was not clicked, so its exact behaviour is not verified. The "Run" button belongs to the photo carousel, not to a video.
- The first prev arrow is disabled at the start (observed for the carousels in general).

### 7.5 "The Northbound 671 System."

- Title: "The Northbound 671 System."
- Subtitle: "One adapter, endless ways to play."
- Text: "Available now, with more to come — built to keep evolving."
- Five accessories, each "Coming soon." in Yellow/Blue/Green/Sand variants:
  1. "Adapter." — "A precision-engineered aluminium connection point that allows accessories to attach and swap securely"
  2. "Hoop." — "A robust hoop attachment set at an ideal height for shooting practice and active outdoor play."
  3. "Canopy." — "A powder-coated aluminium roof that provides shade and directs rain away, while keeping Northbound 671 open"
  4. "Pulley." — "A durable pulley attachment designed for lifting, hauling, and inventive play."
  5. "Mast." — "A powder-coated aluminium mast for flags, signals, and markers."

### 7.6 "Big enough for adventure." / "Small enough for real gardens."

- Titles: "Big enough for adventure." / "Small enough for real gardens."
- Text: "At over 2.4m high, Northbound 671 is tall and slender, with a compact footprint and elevated platform. Powder-coated aluminium, marine-grade ply, and macrocarpa timber form a durable structure built for life outdoors. Supplied with ground anchors for secure installation."
- Text: "Delivered flat-packed as a modular system, it can be assembled by two adults in a morning."
- Dimension diagram labelled "2450 mm", "1000 mm", "500 mm", "1200 mm", "1700 mm" (plus one vertical label cut off at the edge of the viewport, not fully recorded).

### 7.7 "Want one?" — email signup form

- Title: "Want one?"
- Text: "Northbound 671 is released in limited production runs. Join the list to hear when the next release opens."
- Field: "Your email" (required) and a "Submit" button (with a black circular arrow button in the pill field).
- The form was not filled in or submitted during observation; the success message is not verified. In the build, the form does not send anywhere (recorded honestly).

### 7.8 Footer

- No link columns, no copyright line, no address or telephone.
- Only "@myplayfolly" (href https://northbound671.example), "Email us" (href mailto:hello@northbound671.example?subject=A question about Northbound 671), the trademark paragraph "The Northbound 671 design and Northbound 671® trade mark are registered in New Zealand, Australia, the United Kingdom and the European Union. The Northbound 671 trade mark is also registered in the United States, where design protection is pending." and the giant heading "Play beautiful" above an orange photo of two children on the tower.

### 7.9 Pricing — DOES NOT EXIST

- There is NO pricing page. https://northbound671.example returns a branded black 404 page: H1 "Page not found", "404", only the header logo and "Get updates".
- No price matrix, monthly/yearly toggle, free plan, or trial was found anywhere on the site. No price at all is shown on any page that was opened — do not add any currency.
- Non-money numbers seen: "over 2.4m high", "ages three and up", "over a decade outdoors", diagram labels "2450 mm", "1000 mm", "500 mm", "1200 mm", "1700 mm", and "ISO 8124-4". No salaries, statistics, or example prices are shown.

### 7.10 Product / content pages

- No product page is linked from the header or footer.
- /shop loads the homepage content itself (same title "Northbound 671 - Play beautiful.", the same 93 page elements) at the /shop URL.
- /products is titled "Collections – Northbound 671", showing only the heading "Collections" and a single link "Product modules" (/collections/frontpage) on a black page with a giant white arrow.
- /collections/frontpage is titled "Product modules – Northbound 671" but displays as a completely empty black page with zero interactive elements, even after being observed again.

## 8. COMPONENTS & INTERACTIONS

- A black sticky header appears after scrolling (logo "Northbound 671®" + yellow pill "Get updates" button).
- Horizontal carousels in the Features, "Take a look around.", and System sections, with prev/next arrows (the first prev arrow disabled at the start) and dot indicators (8 dots in the photo viewer).
- The hero has day/night and colour swatch controls (not clicked, effects not verified).
- A "Run" button in the photo viewer (not clicked, exact behaviour not verified).
- Two haspopup=dialog buttons related to "Get updates" (not clicked, dialog contents not verified).
- Email signup form "Want one?" — "Your email" field (required) + "Submit" button (not filled in/submitted; success message not verified).
- No marquee, counter, rotating words, or scroll/hover effect was observed, and no animation duration was measured — duration: not recorded.

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel horizontal section Features (8 kartu) — geser / panah prev/next | Klik panah / geser | Kartu bergeser horizontal; panah prev pertama disabled di awal | tidak tercatat | V |
| 2 | Photo viewer "Take a look around." — carousel foto, 8 dot, panah prev/next | Klik panah / dot | Foto berganti; dot aktif berpindah mengikuti foto yang tampil | tidak tercatat | V |
| 3 | Carousel horizontal section System (5 aksesori) — geser / panah prev/next | Klik panah / geser | Kartu aksesori bergeser horizontal | tidak tercatat | V |
| 4 | Header hitam sticky muncul setelah scroll | Scroll ke bawah melewati hero | Header hitam dengan logo "Northbound 671®" dan tombol "Get updates" muncul dan menempel di atas | tidak tercatat | V |
| 5 | Toggle siang/malam (ikon matahari/bulan) di bawah hero | Klik toggle (tidak diklik saat observasi) | Efek perubahan tampilan siang/malam tidak terverifikasi | tidak tercatat | B |
| 6 | Colour swatch "Yellow", "Blue", "Green", "Sand" + swatch pelangi | Klik swatch (tidak diklik saat observasi) | Efek perubahan warna tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol "Run" di photo viewer "Take a look around." | Klik "Run" (tidak diklik saat observasi) | Perilaku persisnya tidak terverifikasi; bukan tombol video | tidak tercatat | B |
| 8 | Dialog "Get updates" (dua tombol haspopup=dialog) | Klik tombol (tidak diklik saat observasi) | Isi dialog tidak terverifikasi | tidak tercatat | B |
| 9 | Umpan balik submit form signup "Want one?" (field "Your email" + "Submit") | Submit form (tidak diisi/dikirim saat observasi) | Pesan sukses / perilaku setelah submit tidak terverifikasi | tidak tercatat | B |
| 10 | Loader / preloader | Saat halaman dimuat | Tidak ada loader yang teramati; homepage langsung tampil ke hero | tidak tercatat | X |
| 11 | Pemutaran video | — | Tidak ada elemen video di situs; tidak ada video yang diputar | tidak tercatat | X |
| 12 | Marquee / kata berputar / counter animasi | — | Tidak ada marquee, counter, atau kata berputar yang teramati | tidak tercatat | X |
| 13 | Efek reveal saat scroll / efek hover | Scroll / hover | Tidak ada efek scroll/hover yang teramati bergerak; tidak ada durasi yang diukur | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 9 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound671.example — dicek terminal 27 Nov 2026, homepage 88.910 byte, CSS 3 file, total 67.154 karakter.
- Font: Geograph (`--font-geograph:"Geograph","Century Gothic","Futura","Helvetica Neue",Helvetica,Arial,sans-serif` di main-Bk5oOgM3.css); file woff2 tidak tercatat di HTML mentah.
- Warna token: #000, #fff, #dedede, #222433, #130200, #121212; tidak ada variabel warna kustom bernama di CSS tema (Shopify).
- Prompt box / elemen utama: tidak ada form prompt di situs; carousel memakai library Swiper (224 referensi `.swiper` di CSS); tidak ada inline `style="transition-..."` di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Default transition (semua transisi) | 150ms | (default) | `--default-transition-duration:.15s` di main-Bk5oOgM3.css |
  | Transisi umum | 200ms / 300ms | ease-in-out / cubic-bezier(.2,.9,.3,1.5) | `transition:background .2s ease-in-out`, `transition:all .3s cubic-bezier(.2,.9,.3,1.5)` di main-Bk5oOgM3.css |
  | Animasi appear (Down / Left) | 500ms | ease-out | `--animate-appearDown:appearDown .5s ease-out 1`, `--animate-appearLeft:appearLeft .5s ease-out 1` |
  | Animasi appear (Right / Up) | 750ms | ease-out | `--animate-appearRight:appearRight .75s ease-out 1 forwards`, `--animate-appearUp:appearUp .75s ease-out 1 forwards` |
  | Fade in | 750ms (delay 500ms) | ease-out | `--animate-fadeIn:fadeIn .75s .5s ease-out 1 forwards` |
  | Spin (loader Swiper) | 1s, infinite | linear | `animation:swiper-preloader-spin 1s infinite linear` |
  | Pulse | 2s, infinite | cubic-bezier(.4,0,.6,1) | `--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1) infinite` |
  | Skeleton checkout (Shopify) | 4s, infinite | ease | `animation:acceleratedCheckoutLoadingSkeleton var(--shopify-accelerated-checkout-skeleton-animation-duration,4s) ... ease infinite` di accelerated-checkout.css |
  | Easing tersering | — | ease (19×), ease-out (13×), ease-in-out (2×) | hitungan di 3 file CSS |
- Layout & mobile: breakpoint 640 / 768 / 1024 / 1280 / 1536 px (`@media(min-width:40rem/48rem/64rem/80rem/96rem)`); grid `grid-cols-3` tercatat di HTML; class container/max-w dan class H1 tidak tercatat di HTML mentah (H1 "A new way to play." hanya ada di JSON props section Shopify, tanpa tag `<h1>` di HTML mentah); radius tersering 4px, lalu 50%; ukuran teks 16px, 18px (1.125rem), 28px (1.75rem), 40px (2.5rem), 54px (3.375rem), 64px (4rem), 268px (16.75rem).
- Yang BELUM TERAMATI: durasi transisi slide carousel (Swiper) per elemen tidak ditemukan di CSS; class H1/container tidak ada di HTML mentah; file font woff2 tidak tercatat; `prefers-reduced-motion` tidak ada di CSS; nilai durasi spesifik untuk toggle siang/malam, colour swatch, tombol "Run", dialog "Get updates", dan submit form tidak ditemukan di CSS — §8A baris 1–9 tetap "tidak tercatat".

## 9. FLOWS

- Enter the homepage: it shows the hero directly (no loader, no entry gate).
- Scroll down: the black sticky header appears.
- Features / photo viewer / System: swipe or click arrows/dots to move between cards/photos.
- Signup: fill in "Your email" → "Submit" — submission and success message not recorded (not filled in/submitted).
- "Get updates": click the button (not clicked) — dialog contents not recorded.
- /products → click "Product modules" → /collections/frontpage (empty black page).
- /pricing, /about, /blog, /careers → branded black 404 page. /contact → generic white error page, no form.

## 10. RESPONSIVE

- Only desktop was verified.
- Mobile/tablet layout: not recorded (not yet verified — do not guess).

## 11. WHAT DOES NOT EXIST

- No pricing page (/pricing = branded black 404).
- No price anywhere on the site; no price matrix, monthly/yearly toggle, free plan, or trial.
- No About, Blog, or Careers page with content (/about, /blog, /careers = branded black 404).
- No contact form on /contact (generic white error page, still a 404).
- No loader / preloader.
- No `<video>` element on any page that was opened.
- No cookie banner / pop-up / modal appeared; no cookie/consent button was clicked.
- No marquee, counter, rotating words, or scroll/hover effect was observed.
- No link columns, copyright line, address, or telephone in the footer.
- No conventional nav menu; no Pricing/About/Blog/Contact/Careers links in the header or footer.

## 12. WHAT IS STILL UNCERTAIN

- Mobile layout.
- The "Get updates" dialog and its contents.
- The effects of the day/night toggle and colour swatches.
- The "Run" button and the carousel/viewer interaction.
- The email signup success message.
- The contents of the sitemap sub-files and any individual product/blog URLs.
- Pages behind sign-in (no sign-in was found or used).
- The dimension label cut off at the edge of the "Big enough" diagram.
- Anything on the empty /collections/frontpage beyond its title and empty black appearance.
- Any animation duration (none was measured).

## BUILD RULES (from replica guide v2)

- Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation.
- Do not "fix" typos or spelling in the original.
- Do not change numbers, prices, or dates.
- Do not ADD anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- Do not change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do not change the page architecture. A one-page site stays one page; a multi-page site stays multi-page.
- Do not move elements. A date that originally sits in one section stays in that section, not in the footer.
- Do not change font weight. If the original is medium, do not make it extra-bold.
- Do not freeze transient animations. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- Do not replace photos carelessly. Describe the original photo in as much detail as possible; if a substitute must be used, record it as a difference in the verification report.
- Do not "beautify" or "improve" the design. The task is to imitate, not to redesign.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent anything, and write it under WHAT IS STILL UNCERTAIN.
