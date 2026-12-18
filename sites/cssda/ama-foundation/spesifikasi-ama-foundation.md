# Spesifikasi — Harbor Craft Digital (batch 253, #1262)

Situs: https://harborcraftdigital.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (OK).

## §1 Ringkasan
- Yayasan NPA (National Physicians Association) — program beasiswa kedokteran, penghargaan, dan area dampak kesehatan. Beranda: carousel hero 8 slide + "Latest News" + "Upcoming" + carousel kedua 4 slide + "Program Highlights" + footer hijau "Our Impact Areas:" + newsletter.
- Beranda TIDAK PUNYA H1 dan TIDAK PUNYA H3 (hero adalah H2). /pricing, /about, /blog, /careers adalah 404 dengan TIGA H1 bertumpuk "Page" / "Not" / "Found". /contact halaman nyata (H1 "Contact us.", email + alamat Chicago + formulir).
- Tidak ada harga, tidak ada testimoni, tidak ada telepon. Header TIDAK fixed. Banner cookie di beranda saat load pertama (ditutup dengan "Decline all").

## §2 Struktur halaman
- `index.html` — beranda (header tidak fixed + banner cookie + carousel hero + Latest News + Upcoming + carousel kedua + Program Highlights + footer hijau + newsletter + panel iframe captcha).
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 identik (tiga H1 "Page" / "Not" / "Found" + teks body + H2 "Our Impact Areas:" + H4 + footer hijau).
- `contact.html` — H1 "Contact us." + email hello@harborcraftdigital.example + alamat "100 Harbor Ave." / "Lakeview, ST 00000" + tautan sosial + formulir (First Name (required), Last Name (required), Email (required), Message (required), tombol "Send") + H2 "Our Impact Areas:" + H4 + footer hijau.
- Navigasi header: logo "The Harbor Craft Digital", dropdown "About Us", "Our Work", "Updates", "Get Involved", sosial "LinkedIn", "Instagram", "X", "Facebook", pemilih bahasa "English", tombol ungu "Donate Now". Tautan "Skip to Content" ada.

## §3 Homepage
- Teks hero: H2 "Bringing together physicians and communities to improve the nation's health", tombol "About Harbor Craft Digital". Overlay slide hero: "Harbor Craft Digital funding supported student-led community service initiatives" + "Read more"; banner "PHYSICIANS OF tomorrow SCHOLARSHIPS" + "Read the 2026 Scholarship Recipient Announcement".
- Semua heading, semuanya SEEN: H2 "Bringing together physicians and communities to improve the nation's health"; H2 "Latest News"; H2 "Upcoming"; H2 "Program Highlights"; H2 "Our Impact Areas:"; H4 "Supporting Physicians"; H4 "Advancing Medical Education"; H4 "Promoting Optimal Health Outcomes". TIDAK ADA H1 dan TIDAK ADA H3 di beranda.
- Latest News: "Beyond the Exam Room: Dr. Lena Ortiz on Leadership, Advocacy and the Future of Medicine" — "November 13, 2026"; "Meet the Harbor Craft Digital's 2026-27 Leadership Development Institute Cohort" — "November 6, 2026"; "Harbor Craft Digital Welcomes Dana Whitcombe as Director of Advancement" — "October 21, 2026"; tautan "More Harbor Craft Digital News".
- Upcoming: "Excellence in Medicine Nominations Open" — "September 14, 2026 – February 22, 2027"; "Physicians of Tomorrow Scholarship Applications Open" — "September 28, 2026 – January 18, 2027"; "2027 Annual Convening on LGBTQ+ Health" — "March 23, 2027 – March 24, 2027"; tautan "More Harbor Craft Digital Important Dates". Grafik tulisan tangan: "GIVE BACK, pay it forward".
- Program Highlights: "Medical School Scholarships 2027 | Harbor Craft Digital Physicians of Tomorrow Applications Now Open"; "2027 Excellence in Medicine Award Nominations Now Open"; "Partners in Impact: Harbor Craft Digital and NPA Alliance Celebrate Three Scholarship Recipients"; "Meet our 2026 Physicians of Tomorrow Scholarship Recipients" — masing-masing dengan "Read more →".
- Footer dampak: di bawah "Supporting Physicians" — "Excellence in Medicine Awards", "Disaster Recovery"; di bawah "Advancing Medical Education" — "Leadership Development Institute", "Physicians of Tomorrow"; di bawah "Promoting Optimal Health Outcomes" — "LGBTQ+ Health Program".
- Newsletter: "Sign up for our informative Harbor Craft Digital monthly newsletter.", field "∗ Email", tombol "SUBMIT", "Emails are serviced by a mailing service." / "Our Privacy Policy."
- Footer kontak: "Harbor Craft Digital", "100 Harbor Ave. Ste. 300", "Lakeview, ST 00000-0000"; "EIN: 00-0000000"; telepon TIDAK ADA; email TIDAK ADA di footer. Copyright: "Harbor Craft Digital Copyright 2026". Tautan footer: "Contact Us", "Search the Website", "Media Contact", "Legal and Financial", "Accessibility Statement", "Copyright Policy", "National Physicians Association", "NPA Alliance", di bawah "Harbor Craft Digital Affiliated Organizations".

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: halaman 404 — H1 "Page" / "Not" / "Found" (tiga baris H1 bertumpuk), H2 "Our Impact Areas:", H4 "Supporting Physicians", "Advancing Medical Education", "Promoting Optimal Health Outcomes". Teks body: "We're sorry — the page you're looking for can't be found." dan "It might have been moved, updated, or no longer exists. Please use the navigation at the top of the page to find what you need, or return to our home page to continue exploring the Harbor Craft Digital." Tidak ada konten pricing/about/blog/careers.
- /contact: halaman nyata — H1 "Contact us.", email "hello@harborcraftdigital.example", alamat "100 Harbor Ave." / "Lakeview, ST 00000", tautan sosial, formulir "Name", "First Name (required)", "Last Name (required)", "Email (required)", "Message (required)", tombol "Send". Tidak ada telepon. H2 "Our Impact Areas:" + H4 yang sama.
- Judul tab: beranda "The Harbor Craft Digital | Join Us to Improve Health Care"; /pricing, /about, /blog, /careers "Page Not Found — The Harbor Craft Digital"; /contact "Contact — The Harbor Craft Digital".

## §5 Media dan animasi — ringkasan
- Video: 0 di halaman mana pun. Iframe: 1 di beranda (captcha); 0 `<iframe>` di HTML mentah. Gambar: 52 `<img>` di HTML mentah.
- Gerakan: tidak ada loader/splash; halaman dimuat langsung. Carousel hero 8 slide ("Slide 1"–"Slide 8") + carousel kedua 4 slide; konten slide hero BERUBAH antar tampilan (kolase beasiswa setelah Home, lalu foto community-service) — interval tidak di-timing. Tidak ada counter beranimasi. Tidak ada scroll-triggered reveal yang teramati jelas. Tidak ada marquee.
- Kegagalan: load pertama — area gambar hero besar kosong abu-abu pucat/putih (pending) + 2 gambar lebih kecil pending; setelah Home semua ter-decode.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: (nama font disamarkan: slab serif, serif display, sans humanis, grotesk), Arial, sans-serif.
- Warna (custom.css): latar dropdown nav #f2f2f2; tautan nav #9073a6, hover #46166b; outline fokus #ffd500.
- Ukuran teks: tidak tercatat per elemen (CSS framework Squarespace).

## §7 Animasi — ringkasan
- Keyframes (site.css): image-fade-in (600ms cubic-bezier(.4,0,.2,1)), no-image-fade-in (1s ease), site-spin (1s linear infinite), loading-indicator-dash (1.5s ease-in-out infinite), loading-indicator-rotate-spinner (2s linear infinite), underlineSlideIn/Out (.6s cubic-bezier(.19,1,.22,1)), tmpl-anim-fade-up (cubic-bezier(.4,0,.2,1)), portfolio-index-background-image-mask (600ms).
- Easing tersering: cubic-bezier(.4,0,.2,1) (59×), cubic-bezier(.2,.6,.3,1) (30×), cubic-bezier(.19,1,.22,1) (19×).
- Transisi: .1s/.2s/.3s/.5s ease variants; clip-path 800ms cubic-bezier(.4,0,.2,1).
- Header: CSS memuat aturan .header position:absolute DAN .header position:fixed (framework Squarespace) — observasi browser: header TIDAK fixed (hilang saat scroll). Build mengikuti observasi browser.
- prefers-reduced-motion: ADA (9 aturan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Carousel hero 8 slide (konten berubah antar tampilan, interval tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Carousel kedua 4 slide (interval tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Animasi image-fade-in (terverifikasi di CSS) | 0,6 detik (animation: image-fade-in 600ms cubic-bezier(.4,0,.2,1) forwards) | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | Animasi underlineSlideIn/Out (terverifikasi di CSS) | 0,6 detik (animation: underlineSlideIn .6s cubic-bezier(.19,1,.22,1) forwards) | cubic-bezier(.19,1,.22,1) | Terverifikasi |
| 5 | Animasi spinner site-spin / loading-indicator-rotate-spinner (terverifikasi di CSS) | 1 detik (animation: site-spin 1s infinite linear) / 2 detik (loading-indicator-rotate-spinner 2s linear infinite) | linear | Terverifikasi |
| 6 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Header TIDAK fixed (teramati di browser; CSS memuat aturan absolute dan fixed — lihat §12) | tidak berlaku (header tidak fixed, teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (ADA — 9 aturan, terverifikasi) | tidak berlaku (9 aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (animasi diredam untuk setting itu) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di halaman mana pun. Iframe: 1 di beranda (captcha); 0 `<iframe>` di HTML mentah. Gambar: 52 `<img>` di HTML mentah.
- Iframe captcha dibangun sebagai panel berlabel.

## §10 Testimoni
- Tidak ada testimoni yang terlihat di halaman mana pun.

## §11 Harga
- Tidak ada harga di mana pun. "Donate Now" adalah tombol tanpa jumlah yang ditampilkan.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — iframe: mentah 0 vs listing 1 (captcha di-inject JS) — build memakai panel berlabel; menunggu Moy.
- Header: CSS framework memuat .header position:absolute DAN .header position:fixed; observasi browser menunjukkan header hilang saat scroll (TIDAK fixed) — build mengikuti observasi browser; menunggu Moy.
- Beranda TIDAK PUNYA H1 — index.html dibangun tanpa `<h1>` sama sekali.
- Banner cookie hanya di beranda saat load pertama; tombol kecil "Cookie Preferences" tetap ada di kiri bawah setelah ditutup.
- Pemberitahuan captcha di footer beranda: "protected by captcha" / "This site is exceeding the captcha service free quota." — badge kecil, bukan tantangan.
- Judul artikel/kartu (berita, program) adalah tautan, bukan heading — dibangun sebagai teks daftar, bukan heading.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraftdigital.example — dicek terminal 30 Nov 2026, homepage 3.107.801 byte, CSS 3 file, total 1.779.322 karakter (site.css 1.289.453 + static.css 489.094 + custom.css 775).
- Font: (nama font disamarkan: slab serif, serif display, sans humanis, grotesk).
- Warna token: nav folder #f2f2f2, tautan #9073a6 / hover #46166b, outline fokus #ffd500.
- Durasi & easing: image-fade-in 600ms cubic-bezier(.4,0,.2,1); underlineSlideIn/Out .6s cubic-bezier(.19,1,.22,1); site-spin 1s linear infinite; loading-indicator-rotate-spinner 2s linear infinite; loading-indicator-dash 1.5s ease-in-out infinite; no-image-fade-in 1s ease; clip-path 800ms cubic-bezier(.4,0,.2,1); transisi .1s–.5s ease.
- Layout & mobile: header .header position:absolute (aturan aktif per observasi) — aturan .header position:fixed juga ada di framework CSS; font-size tidak tercatat per elemen.
- Yang BELUM TERAMATI: interval rotasi carousel hero dan carousel kedua; 0 `<video>` dan 0 `<iframe>` di HTML mentah (captcha di-inject JS); durasi scroll-triggered reveal (tidak ada di CSS).
