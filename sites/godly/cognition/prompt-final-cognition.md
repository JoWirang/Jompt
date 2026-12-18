# PROMPT FINAL — Ridgeline 64 (#686, Godly, batch 138)

Replika 1:1 situs Ridgeline 64 (https://ridgeline64.example → https://ridgeline64.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-cognition.md`; jangan mengarang teks apa pun.

## STRUKTUR
- TIDAK ada top bar. Sidebar kiri FIXED: logo Ridgeline 64 / asterisk mark; tautan "Home", "Careers", "Team", "Research", "Blog", "Get a Demo"; tombol kotak "Devin". Halaman aktif ditandai biru.
- Hero ("01"): H1 "Agentic systems that build themselves into your organization."; copy ringkasan spesifikasi §7; tombol "Get a Demo" dan "Read the FrontierCode paper"; di bawah hero panel berlabel gambar/screenshot produk statis besar (bukan video).
- Logo pelanggan ("02"): tanpa H2; baris "The best teams use Devin to build software faster."; nama: "NVIDIA", "Ramp", "Bilt", "Johnson & Johnson", "Deutsche Bank", "Aon", "Citi", "The University of Texas at Austin", "KPMG", "Standard Chartered", "Goldman Sachs", "Finastra".
- FrontierCode ("03"): H2 "FrontierCode"; copy ringkasan spesifikasi §7; tautan "Learn more about FrontierCode" dan "Read the research paper".
- Join the team / Recent writing ("04"): heading "Join the team" (level 1 di struktur halaman); copy ringkasan spesifikasi §7; tautan "View open roles" dan "More about the team"; H2 "Recent writing" + 5 kartu artikel (judul + kategori + tanggal sesuai spesifikasi §7).
- Footer: logo "Ridgeline 64" + tautan sesuai spesifikasi §10; TIDAK ada baris copyright.

## SUB-HALAMAN
- pricing.html: redirect ridgeline64.example H1 "Page not found"; copy "Devin can't find that page. It might have moved, or you might have mistyped the URL. Either way, this page is a dead end."; tautan "Back to homepage", "Explore Blog", "Browse the Docs". TIDAK ada harga.
- about.html: H1 "About"; copy ringkasan spesifikasi §9; H2 "Our principles" + 4 prinsip bernomor ("01 It's fun being on the Avengers", "02 Go for it all", "03 Correctness over comfort", "04 Everyone is GTM"); H2 "Our Team" diawali "We've built the best team in the world to build software engineering systems that think for themselves." (sisa TIDAK teramati — catat di laporan beda).
- blog.html: H1 "Blog"; 5 entri sesuai spesifikasi §9 (judul + kategori + tanggal).
- contact.html: redirect ke /demo; H1 "See how Devin can work for your team"; copy ringkasan spesifikasi §9; TIDAK ada form (tidak teramati di viewport atas — catat di laporan beda).
- careers.html: H1 "Join the team"; copy ringkasan spesifikasi §9; tautan "apply to one of the roles below"; H2 "US Benefits" + daftar "Health and Wellness" dan "Perks" sesuai spesifikasi §9; player Vimeo sebagai PANEL BERLABEL: "Working at Ridgeline 64", caption "Working at Ridgeline 64: a tour of our San Francisco office and a look at life on the team", durasi "02:31", paused di awal — BUKAN video.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Gambar/screenshot diganti panel berlabel.
- JANGAN membangun H1 di halaman yang tidak punya H1 live (semua halaman batch ini punya H1 kecuali — tidak ada; semua 6 halaman punya H1 sesuai laporan).
- JANGAN mengarang testimoni (tidak ada testimoni di laporan).
- H1 homepage mengikuti observasi browser ("Agentic systems that build themselves into your organization."), BUKAN H1 HTML mentah ("Ridgeline 64 operates Devin, the first autonomous software engineer.") — perbedaan dicatat di spesifikasi §12.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline64.example (redirect ke https://ridgeline64.example) — dicek terminal 28 Nov 2026, homepage 555,693 byte, CSS 2 file, total 142,105 karakter.
- Font: NB International Pro (heading; woff2 NBInternationalPro_Regular/Medium/Bold), STK Bureau Serif (body; woff2 STKBureauSerif_Book/Medium), Geist Mono Variable (mono).
- Warna token: #191919, #16a34a, #B9A07A, #101828, #364153, #d1d5dc, #e5e7eb, #4a5565, #99a1af, #1a1a1a, #6a7282, #2A9FCB, #6EDCFA, #f3f3f3.
- H1 (HTML mentah): "Ridgeline 64 operates Devin, the first autonomous software engineer." — class text-[24px] md:text-[36px], max-w-[490px], font-heading. BERBEDA dari H1 observasi browser; build mengikuti observasi browser.
- Container: max-w-[1440px]; grid grid-cols-12, grid-cols-6, md:grid-cols-10.
- Durasi: --default-transition-duration:.25s; transition-duration .25s (2×), .4s (2×), 0s, .1s, .15s, .2s, .3s, .5s, .7s; duration classes 0/100/150/200/250/300/400/500/700.
- Keyframe: fusion-rise-in .6s ease-out .12s both, caret-blink 1.06s step-end infinite, step-fade-in .36s var(--ease-out-expo) both, ping, pulse.
- Easing tersering: ease (26×), ease-out (8×), ease-in-out (7×), cubic-bezier(0, 0, .2, 1) (2×), cubic-bezier(.4, 0, .2, 1) (2×), cubic-bezier(.2,0,0,1) (2×), --ease-out-expo cubic-bezier(.19, 1, .22, 1).
- Breakpoint: 640px (40rem), 768px (48rem), 1024px (64rem), 1200px, 1280px (80rem), 1536px (96rem). Radius tersering: 2px. Ukuran teks tersering: 12px, 15px. prefers-reduced-motion: 3 aturan @ridgeline64.
- Elemen mentah: 0 <video>, 0 <iframe>, 22 <img> di HTML mentah homepage; 0 "loader/spinner" di CSS; sticky 2× dan position:fixed 1× di CSS.
- Yang BELUM TERAMATI: durasi H1 hero; autoplay/muted/loop player Vimeo di /careers; form /demo; pemetaan pasti class sticky/fixed ke elemen sidebar.
