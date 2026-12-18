# PROMPT FINAL — Kestrel Works North (#805, Lapa, batch 161)

Replika 1:1 homepage Kestrel Works North (https://kestrelworksnorth.example) + 5 sub-halaman, dari laporan inspeksi visual batch 161 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;h1&gt; di homepage atau /pricing (keduanya TIDAK ADA H1).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworksnorth.example — dicek terminal 28 Nov 2026, homepage 70.435 byte, 1 file CSS 189.801 byte + 4 blok &lt;style&gt; inline (7.390 karakter).
- Font: "Grtsk", "GrtsPeta", "FKGroteskMono".
- Warna token: #fafafa, #c8c8c0, #ccc, #ddd, #e2e2e2, #999, #000, #222, #333, #3898ec, #0082f3, #ff0, #ffdede, #fff.
- Durasi & easing: main-image-cycle 750ms infinite; hover-image-1-cycle 750ms infinite; hover-image-2-cycle 750ms infinite; spin .8s linear infinite; transition all .2s cubic-bezier(.25,.46,.45,.94); transition all .35s; transition all .3s; transition margin-left .5s cubic-bezier(.48,.04,.52,.96); transition opacity .5s; transition transform .3s ease, opacity .3s ease; easing tersering ease (4×), cubic-bezier(.25,.46,.45,.94) (3×). Keyframes: hover-image-1-cycle, hover-image-2-cycle, main-image-cycle, spin. Tanpa duration classes.
- Layout & mobile: container max-width tidak tercatat di CSS; breakpoint Webflow 991/767/479 (max-width) + 768 (min-width); radius tidak tercatat di CSS; ukuran teks tidak tercatat di CSS; prefers-reduced-motion 0 aturan.
- 0 H1 di HTML mentah (konsisten dengan observasi browser). 1 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, Webflow; poster "further-hero-video-final-poster-00001.jpg") — hero tampak sebagai foto di browser, tidak ada kontrol player teramati; tidak dibangun sebagai video. 53 "cookie"; 1 "loader" (hanya komentar JS "// kill/skip loader"); 0 iframe; 0 "USD".
- Raw HTML H2 berbentuk sentence case ("A bet on the future.") vs tampil browser ALL-CAPS — build memakai bentuk tampil browser. Daftar work raw HTML menyertakan "Royal Ballet & Opera" yang tidak ada di daftar work yang teramati browser — tidak dibangun.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem pucat #fafafa, teks hitam #000, footer hitam; aksen biru #3898ec; link cookie oranye. Font Grtsk untuk display, FKGroteskMono untuk label.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Kestrel Works North homepage (kestrelworksnorth.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Kestrel Works North"; links "WORK", "ABOUT", "NEWS", "COLLECTIONS", "CAREERS", "CONTACT"; button "View Dark Mode".
- Hero: labelled panel: "Full-screen photograph: a sun over the sea with a bird in flight." — NO headline text in the hero, NO video player controls. Note panel: "The hero appeared as a full-screen photograph; from the visible page alone it could not be confirmed whether it was a still image, video or canvas."
- Pinned headline (H2, sticky, centred): "A BET ON THE FUTURE." — with the note panel: "The pinned headline later changed/crossfaded to 'A BELIEF IN HUMAN CREATIVITY.' while scrolling." Second H2 "A BELIEF IN HUMAN CREATIVITY." below the work list.
- Work list (each "BRAND, GLOBAL" except where noted): "UFC", "TRUSTPILOT", "ROYAL COMMISSION FOR ALULA", "EUROSTAR", "AIRBNB", "RAINBOW 6 SIEGE X" ("CAMPAIGN, GLOBAL"), "XBOX" ("CAMPAIGN, GLOBAL"), "SEE ALL WORK". Each work item is built as a labelled empty panel: "Work image panel — image never loaded during observation (blank pale-cream area)." A centred "VIEW WORK" button between Airbnb and Rainbow 6 Siege X.
- Footer (black): LDN — "1st Floor, 12-16 Clerkenwell Road,", "London,", "EC1M 5PQ,", "United Kingdom", "hello@kestrelworksnorth.example", "+44 (0)203 882 7872", "GOOGLE MAP"; NYC — "The Refinery at Domino Offices", "300 Kent Avenue,", "Suite 610", "Brooklyn, NY 11249", "hello@kestrelworksnorth.example", "GOOGLE MAP" (no telephone shown in the footer); DXB — "Office 202B Building 7, D3 - Dubai Design District", "Dubai,", "UAE", "hello@kestrelworksnorth.example", "+971 4 580 3738", "GOOGLE MAP"; "INSTAGRAM", "LINKEDIN", "PRIVACY"; "A private limited company incorporated in England and Wales under company number 10063271."; "Registered at 1st Floor, 12-16 Clerkenwell Road,", "London, EC1M 5PQ".
- Cookie banner (all pages except /pricing): "This website uses cookies to enhance your experience when viewing our site. Learn more by reading our privacy policy." ("privacy policy" is an orange link.) Buttons "ACCEPT" and "DENY" in two outlined boxes at bottom right.

SUB-PAGES:
- pricing.html — 404. NO H1/H2. Scattered/overlapping text on a pale background: "THIS LINK APPEARS TO BE BROKEN", "PAGE NOT FOUND", "SOMETIMES IT TAKES A WRONG TURN TO GET YOU IN THE RIGHT PLACE", "SORRY WE CAN'T FIND THE PAGE YOU'RE LOOKING FOR", "YOU APPEAR TO BE LOST". Note panel: "A full-screen image (1919 × 998) was reported pending at (0, 0) and the background appeared plain pale-cream." No cookie banner. Standard header and footer.
- about.html — H1 "THE DEFINING MOMENTS THAT TURN BRANDS INTO CULTURAL FORCES"; eyebrow "OUR FOCUS". Summary: "The page introduces work from creative ideas and strategic implementation "to IPOs and beyond", working with leaders to turn critical moments into company momentum." Bottom-edge words: "EA", "TUI", "AIRBNB". Headings: "OUR CAPABILITIES", "MEET THE TEAMS". Standard footer + cookie banner.
- blog.html — the /blog URL redirects to /news. H1 "THE LATEST FROM Kestrel Works North"; eyebrow "NEWS". H2 article titles in order: "ONE VOICE, MILLIONS STRONG: EVOLVING THE TRUSTPILOT BRAND", "BRAND IS THE AMPLIFIER. GTA 6 IS PROOF.", "WE'RE PROUD TO BE A B CORP", "Kestrel Works North'S NEW GLOBAL LEADERSHIP TEAM TAKES THE HELM", "THE UNIVERSE IN A SINGLE SPIN: THE POWER OF A SIMPLE, BOLD IDEA", "THE RENAISSANCE OF REINVENTION: WHEN BRANDS DARE TO CHANGE", "Kestrel Works North ACQUIRES INFLAMMABLE", "DESIGNSTUDIO IS NOW Kestrel Works North". Note panel: "A large blank pale-cream area below the H1, with one pending image at (32, 554), size 1840 × 846 — the first article image had not loaded in the view." Standard footer + cookie banner.
- contact.html — H1 "WHAT'S YOUR NEXT DEFINING MOMENT?"; eyebrow "CONTACT". H2 "LDN", "NYC", "DXB". Studio details: LDN "1st Floor, 12-16 Clerkenwell Road,", "London,", "EC1M 5PQ,", "United Kingdom", "hello@kestrelworksnorth.example", "+44 (0)203 882 7872", "GOOGLE MAP"; NYC "The Refinery at Domino Offices", "300 Kent Avenue,", "Suite 610", "Brooklyn, NY 11249", "hello@kestrelworksnorth.example", "+1 917 261 6121", "GOOGLE MAP"; DXB "Office 202B Building 7, D3 - Dubai Design District", "Dubai,", "UAE", "hello@kestrelworksnorth.example", "+971 4 580 3738", "GOOGLE MAP". Note panel: "No contact form was visible at the top of the page. A large empty pale-cream space between the H1 and the studio headings, and one pending image at (960, 589), size 912 × 31." Standard footer + cookie banner.
- careers.html — H1 "CREATE WHAT'S NEXT"; eyebrow "CAREERS". Copy: "Kestrel Works North is a bet on the future, and a belief in human creativity." Summary: "People should shape how others interact with the world and explore creativity; "If you feel the same, now's the time to show it."; diverse perspectives improve everything and applications from non-traditional backgrounds are actively welcomed." H2 job titles (all "Kestrel Works North"): "MARKETING MANAGER" — "London"; "CLIENT MANAGER" — "London"; "SENIOR CLIENT MANAGER" — "New York"; "DESIGN DIRECTOR" — "London"; "SENIOR STRATEGIST" — "London"; "SENIOR DESIGNER" — "New York"; "MIDWEIGHT DESIGNER" — "New York". Control "FILTER". No salaries. Note panel: "The top of the page was largely blank pale-cream above the H1; one pending image at (798, 754), size 307 × 0." Standard footer + cookie banner.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b161-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Pinned headline crossfade | headline pinned berubah/crossfade saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Hover/main image cycles | animation main-image-cycle 750ms infinite; hover-image-1/2-cycle 750ms infinite ada di CSS | tidak tercatat | terverifikasi |
| 3 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Transitions (all .2s) | transition all .2s cubic-bezier(.25,.46,.45,.94) ada di CSS | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 5 | Margin-left transition | transition margin-left .5s cubic-bezier(.48,.04,.52,.96) ada di CSS | cubic-bezier(.48,.04,.52,.96) | terverifikasi |
| 6 | Loader | 1 "loader" di HTML mentah hanya komentar JS "// kill/skip loader"; tidak ada elemen loader teramati di browser | tidak tercatat | terverifikasi |
| 7 | Video | 1 <video> di HTML mentah (autoplay, loop, muted, playsinline); hero tampak sebagai foto, tidak ada kontrol player teramati di browser | tidak tercatat | terverifikasi |
| 8 | Gambar homepage | 0 decoded, 1–2 pending di hampir semua langkah scroll homepage; gambar work tidak pernah tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar /news & /contact | gambar utama /news 1840×846 pending; gambar /contact 912×31 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Scroll-driven pinned layout | headline tetap pinned sementara baris work bergerak ke atas (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 11. H1 counts: 0/0/1/1/1/1 (index/pricing/about/blog/contact/careers).
