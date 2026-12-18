# PROMPT FINAL — Bramble Labs 99 (#880, SiteInspire, batch 176)

Replika 1:1 homepage Bramble Labs 99 (https://bramblelabs99.example) + 5 sub-halaman (/pricing, /about, /blog, /careers SEMUA 404 identik; /contact BUKAN 404 — homepage + form overlay), dari laporan inspeksi visual batch 176 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada testimoni di situs ini. Tidak ada harga di situs ini (budget ranges adalah opsi form, bukan harga).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs99.example — dicek terminal 28 Nov 2026, homepage 11.154 byte.
- TIDAK ada file CSS yang direferensikan di HTML mentah — BELUM TERAMATI untuk nilai CSS (durasi, easing, keyframes, font, token warna, breakpoint, radius, ukuran teks, class H1/container/grid).
- Inline &lt;style&gt; 3.679 karakter: @bramblelabs99-face font-family "s" dan "s26" (src /static/font/sh.woff2), body font-family "s"; #lo-bg background #ebebeb; teks preloader 14px/20px warna #1a1a1a; #_404 background #ebebeb; breakpoint 1024/850/480px.
- H1 mentah: 0 (JS-rendered); 0 &lt;video&gt;; 0 &lt;iframe&gt;; 1 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan dengan hero hitam; teks #1a1a1a; background abu-abu muda #ebebeb di halaman 404; footer dengan giant red "Z15" mark.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Bramble Labs 99 homepage (bramblelabs99.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Bramble Labs 99 Digital Studio | Web Design, Branding, 3D, Animation & Webflow Development Services"):
- Header: logo "Bramble Labs 99®" + "digital studio" + "los angeles, ca" + nav "work", "studio", "contact" + links "Twitter", "Instagram".
- Hero: H1 "Bramble Labs 99, Digital Design Studio" + note panel that it is structure-only in the navigation (only visible text is the "Bramble Labs 99®" logo + "digital studio"; no large visible H1 headline; hero is a black area with a white 3D camera-lens visual at the bottom and a "Watch Showreel 2015-26" control) + hero visual panel + "Watch Showreel 2015-26" button + note panel about the preloader (blank white screen with a large grey preloader number in the centre — "91" on first load, then "0" and "80" after the reload — for several seconds before the hero rendered; a loading gate, not a failure).
- "Work" (©2015-26) + summary paragraph + 5 project articles with H2s (Acquire, Evergreen, 8Finance, Gentlerain.ai, Brightmark) and their exact numbers, categories, scopes and award counts.
- "Studio" + summary paragraph + H3 "Services:" + services list + H3 "Stats:" + stats "Founded 2015", "Clients 300+", "Countries 12", "Awwwards 62", "Team 28".
- "Playground Z15™" + summary paragraph + 6 items (Motion.ed — 2023; The power of sound — 2019; TL/E — 2023; Bramble Labs 99 Grid — 2018; Playlists — 2020; Journey — Coming soon).
- Form "Let's collaborate!" (form title, not a heading in the structure) with 8 steps: "01 What can we do for you?" (Design, Development, 2D & 3D Art, Animation, Marketing Support, SEO, Sound Design); "02 Budget in US dollars" (Under $10k, $10k-$20k, $20k-$50k, $50k-$100k, $100k +) + note panel about the literal "USD" label recorded in the spec and diff report only; "03 Your Name"; "04 Your Email"; "05 Project Details (Your Project, Goals, Success Criteria)"; "06 When would you like to start? (Select Date...)"; "07 Do you have a deadline?" (Yes; No, I'm in no rush; No deadline, but asap please); "08 Where did you hear about us?" (Google, Awwwards, Dribbble, FWA, LinkedIn, Other); buttons "Send Request" / "Submit" + note panel that nothing was filled in or submitted and that the form options are radio-style option rows, not section headings.
- Footer: links "Bramble Labs 99 home", "Work", "Studio", "Contact" + "©Bramble Labs 99 2026" + socials (Instagram, Twitter, LinkedIn, Clutch, Dribbble, Behance) + giant red "Z15" + note panel "Note: no email address, street address or phone number is shown in the footer, or anywhere else observed. The only location shown on the site is in the header: 'los angeles, ca'."

SUB-PAGES:
- pricing.html / about.html / blog.html / careers.html (title "Error — 404 Not Found") — identical 404s. Header with only "Bramble Labs 99®" top left and "contact" top right + H1 "This page not found." + the exact body text ("There are no wrong turnings. Only paths we had not know we were meant to walk: this page is a good example. So what you have to do next? Since its inception in 2016, the company has been dedicated to making a positive impact through scientific advancements and strategic collaborations. Just sit, relax, look back, and go slowly to the homepage.") + link "Take me back" + note panel "Note: there are no H2s on this page, no prices and no testimonials. The large empty light-grey space below the heading is by design." + footer.
- contact.html (title "Contact Us | Bramble Labs 99 Digital Studio") — NOT a 404. Header as homepage + white form overlay section at the top with circular "×" close control + the same "Let's collaborate!" form + note panel "Note: this page does not load a separate contact page: it loads the homepage content, with the 'Let's collaborate!' form open as a white overlay at the top, over a dimmed homepage hero, with a circular '×' close control at top right. The H1 is the same structure-only homepage H1 ('Bramble Labs 99, Digital Design Studio'); there is no visible contact H1, and 'Let's collaborate!' is not a heading in the structure." + homepage content below (hero with H1 + visual panel + "Watch Showreel 2015-26" button; Work section with 5 projects; Studio with Services and Stats; Playground Z15™ with 6 items) + footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b176-base" exactly once in style.css. No preview images. The literal "USD" must NOT appear in any HTML/CSS/JS file — the build uses "Budget in US dollars"; the literal is recorded in the specification §12 and the diff report only.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Preloader angka counting (0→80/91→100) | preloader angka counting 0→80/91→100, loading gate beberapa detik sebelum hero render (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Scroll-linked change hero/project visuals + reveal sections | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Transisi CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 4 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 6 | 0 HTML image di semua halaman | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 7 | Hero hitam (by design, di atas lens visual) | hero hitam by design (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | 404 area kosong abu-abu muda besar | area kosong abu-abu muda besar di bawah heading 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Tidak ada gerakan teramati (no autoplay video/carousel) | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Form overlay /contact (overlay putih di atas hero yang di-dim) | tidak tercatat (durasi animasi overlay tidak terverifikasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 3. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
