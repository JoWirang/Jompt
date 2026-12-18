# SPESIFIKASI REPLIKA — Ridgeline 64 (#686, Godly, batch 138)

## 1. IDENTITAS
- Situs: Ridgeline 64 — https://ridgeline64.example (redirect ke https://ridgeline64.example)
- Nomor: #686 (fase 2 Godly)
- Folder: `godly/Ridgeline 64/`
- Judul tab homepage: "Ridgeline 64"
- Meta description (terminal): "Ridgeline 64 is the applied AI lab behind Devin, the first autonomous software engineer. We build agents and tools that expand human capacity."

## 2. RINGKASAN
Ridgeline 64 adalah lab AI terapan di balik Devin, software engineer AI pertama. Homepage menampilkan hero dengan H1 "Agentic systems that build themselves into your organization.", strip logo pelanggan, section FrontierCode, dan section "Join the team" + "Recent writing". Navigasi berupa sidebar kiri yang tetap (fixed) — TIDAK ada top bar. Tidak ada harga di mana pun; /pricing adalah halaman 404.

## 3. STRUKTUR NAVIGASI
- TIDAK ada top bar. Sidebar kiri fixed: logo Ridgeline 64 / asterisk mark; tautan "Home", "Careers", "Team", "Research", "Blog", "Get a Demo"; tombol kotak "Devin". Halaman aktif ditandai biru (mis. "Careers" di halaman Careers).
- Sidebar tetap terlihat di posisi yang sama saat konten utama di-scroll (berperilaku sticky/fixed di viewport).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #191919 (teks utama, 9×), #16a34a (hijau, 9×), #B9A07A (tan, 9×), #101828, #364153, #d1d5dc, #e5e7eb, #4a5565, #99a1af, #1a1a1a, #6a7282, #2A9FCB, #6EDCFA, #f3f3f3.
- Font (terminal): NB International Pro (heading, woff2 NBInternationalPro_Regular/Medium/Bold), STK Bureau Serif (body, woff2 STKBureauSerif_Book/Medium), Geist Mono Variable (mono).
- Ukuran teks tersering (terminal): 12px (9×), 15px (6×), 9px, 13px. Radius tersering: 2px. Breakpoint: 640px (40rem), 768px (48rem), 1024px (64rem), 1200px, 1280px (80rem), 1536px (96rem).
- H1 (terminal, HTML mentah): class `text-text-primary max-w-[490px] md:max-w-none font-heading font-normal text-[24px] leading-[1.2] tracking-[-.02em] md:text-[36px] md:leading-[1.1]` — 24px di HP / 36px di desktop.
- Container (terminal): max-w-[1440px]; grid grid-cols-12, grid-cols-6, md:grid-cols-10.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — "01" — H1 "Agentic systems that build themselves into your organization."; tombol "Get a Demo" dan "Read the FrontierCode paper"; di bawah hero ada gambar/screenshot produk statis besar.
2. Logo pelanggan — "02" — tanpa H2; baris pengantar "The best teams use Devin to build software faster."; logo/nama: "NVIDIA", "Ramp", "Bilt", "Johnson & Johnson", "Deutsche Bank", "Aon", "Citi", "The University of Texas at Austin", "KPMG", "Standard Chartered", "Goldman Sachs", "Finastra".
3. FrontierCode — "03" — H2 "FrontierCode"; tautan "Learn more about FrontierCode" dan "Read the research paper".
4. Join the team / recent writing — "04" — heading "Join the team" (ditampilkan sebagai level 1 di struktur halaman); tautan "View open roles" dan "More about the team"; H2 "Recent writing" + 5 kartu artikel.

## 6. HARGA
- TIDAK ADA harga di mana pun. Homepage tidak menampilkan harga; /pricing mengembalikan "Page not found", jadi tidak ada harga, mata uang, nama paket, atau syarat penagihan yang bisa dikutip.

## 7. PER SECTION
- Hero: H1 "Agentic systems that build themselves into your organization."; copy (ringkasan observasi): Ridgeline 64 membangun sistem AI frontier yang memperkuat apa yang bisa dilakukan tim engineering kelas dunia. Devin digambarkan sebagai software engineer AI pertama yang menyelesaikan seluruh tugas dan proyek, dan FrontierCode digambarkan sebagai model barunya untuk riset AI, yang membawa kecerdasan itu ke sains. Tombol: "Get a Demo", "Read the FrontierCode paper". Di bawah hero: gambar/screenshot produk statis besar; TIDAK ada video player di hero.
- Logo pelanggan: baris "The best teams use Devin to build software faster." + 12 nama di atas.
- FrontierCode: H2 "FrontierCode"; copy (ringkasan): Devin kini lebih pintar dari sebelumnya, dibangun di atas model baru untuk software engineering agentic, mampu melakukan lebih banyak sendiri dan lebih memahami codebase; FrontierCode membawa kecerdasan itu ke sains, sebagai benchmark dan dataset baru untuk mengevaluasi sistem AI pada kode ilmiah dan penalaran nyata. Tautan: "Learn more about FrontierCode", "Read the research paper".
- Join the team: heading "Join the team"; copy (ringkasan): tim kecil, kelas dunia, terobsesi membangun masa depan software engineering, merekrut di bidang engineering, research, dan go-to-market. Tautan: "View open roles", "More about the team".
- Recent writing (H2): 5 kartu artikel, kiri ke kanan: "Ridgeline 64 appoints former Salesforce CIO Juan Perez to Board of Directors" — "Company News" — "Nov 20, 2025"; "FrontierCode: A new eval and dataset for scientific code and reasoning" — "Research" — "Nov 21, 2025"; "Devin 3.0: Smarter, faster, and designed for your codebase" — "Product" — "Dec 2, 2025"; "The new Devin is here" — "Product" — "Dec 1, 2025"; "Devin 2.5: More accurate, faster, and cheaper" — "Product" — "Oct 23, 2025".
- Footer: logo "Ridgeline 64"; tautan "About", "LinkedIn", "X [Twitter]", "Website Terms of Use", "Enterprise Terms of Service", "Platform Terms of Service", "Code of Conduct", "Service Level Agreement", "Data Processing Addendum", "Your Privacy Choices", "Privacy Policy", "Acceptable Use Policy", "Report Vulnerability", "Security", "Devin Security Supported Regions". TIDAK ada baris copyright, alamat, atau detail kontak yang terlihat di tampilan footer.
- Announcement bar: TIDAK ADA di homepage maupun di atas sub-halaman.
- Loader/spinner: TIDAK terlihat saat load awal homepage, saat reload, maupun saat load sub-halaman.
- Cookie dialog/pop-up: TIDAK ADA di homepage maupun di atas sub-halaman. Tidak ada teks cookie atau tombol accept/reject yang bisa dikutip. Tautan "Your Privacy Choices" ada di footer.
- Reload: homepage di-reload 1x; kembali ke posisi scroll yang sama (area "Recent writing" / footer), tanpa loader/spinner. Segera setelah reload, pemeriksaan gambar browser melaporkan kelima gambar thumbnail artikel sebagai tidak tersedia / belum ter-decode; teks halaman tidak berubah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Hero reveal (fusion-rise-in) | fusion-rise-in .6s ease-out .12s both ada di CSS | ease-out | terverifikasi |
| 3 | Caret blink | caret-blink 1.06s step-end infinite ada di CSS | step-end | terverifikasi |
| 4 | Step fade-in | step-fade-in .36s var(--ease-out-expo) both ada di CSS | cubic-bezier(.19, 1, .22, 1) | terverifikasi |
| 5 | Tombol / hover (transition) | --default-transition-duration:.25s; .4s (2× di CSS); .15s, .2s, .3s, .5s, .7s | ease (26× di CSS) | terverifikasi |
| 6 | Sidebar (sticky/fixed) | sticky/fixed ada di CSS (2× sticky, 1× position:fixed); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Video (Careers Vimeo 02:31) | 0 <video> di HTML mentah homepage; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Loader/spinner | 0 elemen loader/spinner di HTML mentah; 0 "loader/spinner" di CSS | tidak tercatat | terverifikasi |
| 9 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Ping/pulse | ping/pulse ada di CSS (var(--animate-ping), var(--animate-pulse)); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Sidebar kiri fixed: tetap di tempat saat konten utama di-scroll; halaman aktif ditandai biru.
- Hero: teks statis + gambar/screenshot produk statis besar; tidak ada video player.
- Logo pelanggan: baris nama/logo statis.
- Recent writing: 5 kartu artikel (judul + kategori + tanggal).
- TIDAK ada carousel, marquee, rotating hero, animated counter, atau gerakan kontinu lain yang terlihat di tampilan statis homepage maupun atas sub-halaman.
- Reload mengembalikan posisi scroll sebelumnya (bukan ke atas).

## 9. SUBPAGE
- /pricing → redirect ridgeline64.example H1 "Page not found"; copy "Devin can't find that page. It might have moved, or you might have mistyped the URL. Either way, this page is a dead end."; tautan "Back to homepage", "Explore Blog", "Browse the Docs". TIDAK ada harga — ini bukan halaman pricing di situs live yang teramati.
- /about → ridgeline64.example H1 "About"; copy (ringkasan): Ridgeline 64 membangun sistem yang memberi tim dan pelanggannya keunggulan asimetris; Devin digambarkan sebagai software engineer AI pertama, dan Ridgeline 64 sebagai perusahaan di baliknya, bekerja dengan tim terbaik di dunia. H2 "Our principles" dengan 4 prinsip bernomor: "01 It's fun being on the Avengers", "02 Go for it all", "03 Correctness over comfort", "04 Everyone is GTM" (isi ringkasan: peduli mendalam pada pekerjaan dan orangnya, memperluas frontier pada masalah sulit, mengambil keputusan yang benar meski berantakan, bekerja bersama pelanggan di sistem nyata dengan kendala nyata). H2 "Our Team" (terlihat sebagian di bawah viewport): diawali "We've built the best team in the world to build software engineering systems that think for themselves." — sisanya di bawah tampilan atas dan TIDAK teramati.
- /blog → ridgeline64.example H1 "Blog"; entri terlihat di atas, berurutan: "FrontierCode: a new eval and dataset for scientific code and reasoning" — "Research" — "Dec 9, 2025"; "Devin 3.0: Smarter, faster, and designed for your codebase" — "Product" — "Dec 2, 2025"; "The new Devin is here" — "Product" — "Dec 1, 2025"; "Devin 2.5: More accurate, faster, and cheaper" — "Product" — "Oct 23, 2025"; "Frontier: our new model for agentic coding" — "Product" — "Aug 26, 2025".
- /contact → redirect ke /demo (ridgeline64.example): H1 "See how Devin can work for your team"; copy (ringkasan): tim terbaik menggunakan Devin untuk membangun software lebih cepat, dan halaman mengundang pengunjung melihat cara Devin bekerja untuk organisasinya. TIDAK ada form yang terlihat di viewport atas; form apa pun di bawah lipatan TIDAK teramati.
- /careers → ridgeline64.example H1 "Join the team"; copy (ringkasan): undangan menyelesaikan beberapa masalah terbesar dunia dan membangun AI yang bisa bernalar, dengan tautan "apply to one of the roles below". H2 "US Benefits": ringkasan bahwa merawat tim adalah hal mendasar, dengan paket benefit komprehensif dan kompetitif. Daftar terlihat: di bawah "Health and Wellness": "Medical insurance", "Dental & vision insurance", "Primary care & virtual care", "Employee Assistance Program", "Fertility & family building support"; di bawah "Perks": "HSA/FSA options", "401(k)", "Unlimited PTO", "Meals in primary offices", "Wellness stipend", "Commuter benefits". Satu player Vimeo di atas: judul "Working at Ridgeline 64", caption "Working at Ridgeline 64: a tour of our San Francisco office and a look at life on the team", durasi "02:31", paused di awal (tombol Play + progress bar di 0, kontrol Mute, volume, captions, settings, speed, transcript, picture-in-picture, fullscreen, dan tautan "Watch on Vimeo").

## 10. FOOTER
- Logo "Ridgeline 64" + tautan: "About", "LinkedIn", "X [Twitter]", "Website Terms of Use", "Enterprise Terms of Service", "Platform Terms of Service", "Code of Conduct", "Service Level Agreement", "Data Processing Addendum", "Your Privacy Choices", "Privacy Policy", "Acceptable Use Policy", "Report Vulnerability", "Security", "Devin Security Supported Regions".
- TIDAK ada baris copyright, alamat, atau detail kontak yang terlihat.

## 11. ALUR PENGGUNA
- Homepage → hero → logo pelanggan → FrontierCode → Join the team / Recent writing → footer.
- /pricing adalah 404 (bukan halaman harga). /contact mengarah ke /demo. /careers memuat player Vimeo di atas.

## 12. YANG BELUM PASTI
- H1 di HTML mentah (terminal) adalah "Ridgeline 64 operates Devin, the first autonomous software engineer." — BERBEDA dari H1 observasi browser "Agentic systems that build themselves into your organization." Build mengikuti observasi browser; perbedaan dicatat untuk Moy.
- 0 <video> di HTML mentah homepage; player Vimeo di /careers hanya teramati di browser (paused, 02:31) — dibangun sebagai panel berlabel, bukan video. Autoplay/muted/loop TIDAK terverifikasi.
- Apakah sidebar kiri secara teknis `position: sticky` / fixed di CSS — di CSS ada 2× "sticky" dan 1× "position:fixed", tetapi pemetaan ke elemen sidebar tidak dipastikan dari inspeksi terminal; perilaku fixed terverifikasi dari observasi.
- Apakah hero image atau gambar homepage lain adalah animasi/video/gambar diam — tidak dapat dipastikan dari tampilan statis.
- Apakah loader/spinner/animasi singkat muncul sebelum first paint — hanya tampilan yang sudah settle yang teramati.
- Apakah kelima gambar thumbnail artikel termuat normal setelah reload — dilaporkan tidak tersedia / belum ter-decode pada capture segera setelah reload.
- Form /demo, field-nya, dan perilaku konfirmasinya — tidak ada form di viewport atas /demo.
- Section "Our Team" lengkap di /about, daftar blog lengkap di luar 5 entri pertama, daftar peran lengkap dan benefit di /careers di bawah tampilan atas, dan konten footer di bawah footer yang terlihat (termasuk ada/tidaknya baris copyright).
- Apakah announcement bar, cookie dialog, atau pop-up muncul di ukuran viewport lain, setelah jeda, atau setelah interaksi — tidak ada yang muncul di tampilan yang teramati.
- Wording persis paragraf panjang di luar ringkasan di atas; string pendek (headline, tombol, harga bila ada, nama, tanggal) dikutip persis seperti yang terlihat.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (6V/3B/1X); sel Durasi/Easing terisi: 12.
