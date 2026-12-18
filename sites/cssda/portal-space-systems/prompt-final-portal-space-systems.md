# Prompt Final — Alder Systems 30 (batch 247, #1234)

Situs: https://aldersystems30.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://aldersystems30.example — judul "Alder Systems 30 Space". Redirect ke www.
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang SEEN. Header TIDAK fixed — tidak ada elemen yang tetap fixed saat scrolling.
- Scrolling bekerja tetapi lambat/tidak merata (seksi layar penuh sangat tinggi; lag smooth-scroll). Home dan reload bekerja tanpa varian.
- DUA H1: "Faster. Farther. First." (SEEN) + "Let's move your mission." (SEEN, closing CTA).
- Hero: latar hitam, gambar wahana antariksa di orbit; video hero dinonaktifkan "Unable to play media." (panel berlabel).
- Heading lengkap (urutan halaman): H2 "The orbital express."; H2 "Alder Systems 30 IN MOTION"; H2 "What if …" (terpotong seperti terdaftar); H2 "The fastest path to any orbit"; H2 "THE SUPER Alder Systems 30" (listing-only); H2 "SUPERNOVA"; H2 "Supernova — detail"; H2 "STARBURST"; H2 "The Propulsion Revolution."; H3 "The Propulsion Revolution" (listing-only); H2 "Engineered for extreme performance in space." (SEEN sebagian); H2 "The next-generation satellite platform for low Earth orbit."; H3 "THE NEXT-GENERATION SATELLITE PLATFORM FOR LOW EARTH ORBIT"; H2 "Mini Nova — detail"; H2 "Spacecraft for every mission"; H2 "From cargo to cislunar."; H2 "Missions" (listing-only); H2 "From Earth to …" (terpotong seperti terdaftar); H2 "From the newsroom"; H2 "Leadership"; H2 "The people behind the mission"; H3 "Jeff Thornburg"; H3 "Lori Garver"; H3 "Ryan Harty" (sebagian terpotong); H2 "Careers at Alder Systems 30"; H2 "Mission Timeline" (listing-only); H3 "Mission Highlights" (listing-only); H2 "Join our team"; H2 "Our team" (listing-only).
- Produk: SUPERNOVA ("60 kW", "$5M", penerbangan pertama "2028", "Falcon 9", "Motus Via Sol"); STARBURST (detail penerbangan pertama sama — tampaknya terduplikasi, lihat §12); Mini Nova ("LEO", "2026").
- Kategori misi: "Earth observation", "Defense & intelligence", "Communications", "In-space servicing", "Debris removal", "Science".
- Label diagram orbital: "Signal lost", "Signal locked", "Signal found", "Hohmann transfer", "Plane change", "LEO", "GEO", "MEO", "Cislunar", "Lagrange points".
- Berita (diringkas): penerbangan Mini Nova Maret 2026 sukses; penghargaan pertahanan 2025; kemitraan 2024 dengan perusahaan antariksa Australia.
- Testimoni: tidak ada. Video/iframe listing: 1 video (dinonaktifkan), 1 iframe.
- Footer: "hello@aldersystems30.example", "Bothell, WA", "© 2026, Alder Systems 30", tautan "Home", "About", "Careers", "News", "Contact".
- /pricing /blog: halaman 404 polos (H1 "Page not found"). /about: H1 panjang + "Founded 2021", "HQ Bothell, WA", "Over $75M VC" + "Mission" + "Vision" + area hitam kosong + 1 iframe + footer "© 2025, Alder Systems 30". /contact: H1 "Get in touch with us via email." + "General inquiries" + "Press" + "Media Kit" + "Follow us on , ." + video dinonaktifkan + footer "© 2025, Alder Systems 30". /careers: H1 panjang + carousel 7 slide + "Engineering roles", "Operations roles", "View all roles" + "$75M+", "65k", "$45M+" + manifest (Mini Nova 30 Maret 2026 sukses; Starburst-1 Q4 2026; Motus Via Sol 2028).

## Struktur halaman
- `index.html` — beranda (header TIDAK fixed + hero + The orbital express. + SUPERNOVA + STARBURST + The Propulsion Revolution. + Mini Nova + Spacecraft for every mission + From the newsroom + Leadership + Careers at Alder Systems 30 + closing CTA + footer).
- `pricing.html` — halaman 404 putih polos (H1 "Page not found", tanpa navigasi/footer).
- `about.html` — H1 panjang + "Founded 2021" + "HQ Bothell, WA" + "Over $75M VC" + "Mission" + "Vision" + area hitam kosong + panel iframe + footer "© 2025, Alder Systems 30".
- `blog.html` — halaman 404 putih polos (H1 "Page not found", tanpa navigasi/footer).
- `contact.html` — H1 "Get in touch with us via email." + "General inquiries" + "Press" + "Media Kit" + "Follow us on , ." + panel video dinonaktifkan + footer "© 2025, Alder Systems 30".
- `careers.html` — H1 panjang + panel carousel 7 slide + "Engineering roles" + "Operations roles" + "View all roles" + fakta kunci + manifest.
- `style.css` — gaya (latar hitam; header tidak fixed; panel video/iframe/carousel berlabel).
- `script.js` — catatan.

## Homepage
- Header TIDAK fixed + hero (panel video dinonaktifkan + H1 + ringkasan) + "The orbital express." + "Alder Systems 30 IN MOTION" (label diagram orbital) + "What if …" + "The fastest path to any orbit" + "THE SUPER Alder Systems 30" + "SUPERNOVA" (angka wahana) + "Supernova — detail" + "STARBURST" (catatan duplikasi) + "The Propulsion Revolution." + "Engineered for extreme performance in space." + "The next-generation satellite platform for low Earth orbit." + "Mini Nova — detail" + "Spacecraft for every mission" + "From cargo to cislunar." + "Missions" (6 kategori) + "From Earth to …" + "From the newsroom" (ringkasan berita) + "Leadership" + "The people behind the mission" (3 nama) + "Careers at Alder Systems 30" + "Mission Timeline" + "Mission Highlights" + "Join our team" + "Our team" + closing CTA (H1 kedua) + footer.
- Ringkasan: pembangun wahana antariksa cepat untuk transfer orbit yang cepat — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /blog: masing-masing halaman 404 putih polos (H1 "Page not found" + teks halaman tidak ada/dipindahkan + tanpa navigasi/footer).
- /about: H1 "Alder Systems 30 develops advanced spacecraft that redefine what’s possible in space." + "Founded 2021" + "HQ Bothell, WA" + "Over $75M VC" + "Mission" + "Vision" + area hitam kosong + panel iframe + footer "© 2025, Alder Systems 30".
- /contact: H1 "Get in touch with us via email." ("email" sebagai tautan) + "General inquiries" — "hello@aldersystems30.example" + "Press" — "hello@aldersystems30.example" + "Media Kit" — "Download" + "Follow us on , ." + panel video dinonaktifkan + footer "© 2025, Alder Systems 30".
- /careers: H1 "We go faster, farther, and win firsts; on orbit and in Washington." + panel carousel 7 slide + "Engineering roles", "Operations roles", "View all roles" + "$75M+" + "65k" + "$45M+" + manifest (Mini Nova 30 Maret 2026 "Mission successful", Vandenberg Space Force Base; Starburst-1 Q4 2026, Bandwagon-5, Cape Canaveral; Motus Via Sol 2028, Falcon-9 khusus) + catatan 1 gambar pending.

## Media dan animasi — ringkasan
- Video: 1 di listing (dinonaktifkan); 8 mentah (1 hero + 7 lazy Vimeo). Iframe: 1 di listing; 0 mentah. Gambar: 21 `<img>` mentah.
- Gerakan: label diagram orbital berubah antar screenshot; grafis "Alder Systems 30 IN MOTION" / orbital tampak bergeser saat scrolling berjalan; tidak ada video autoplay yang diputar. Tidak ada durasi yang dinyatakan.
- Loading: video hero gagal diputar; area gelap besar di seksi orbital dan propulsi ter-render sebagai ruang hitam yang sebagian besar kosong; area hitam besar /about di bawah intro ter-render kosong.

## Warna dan tipografi (terukur dari terminal)
- Font: stack sistem — "Helvetica Neue", Helvetica, Ubuntu, "Segoe UI", Verdana, sans-serif.
- Warna: latar hitam #000; teks putih #fff; seksi putih #fff dengan teks gelap.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header TIDAK fixed | tidak berlaku (header tidak fixed, teramati di browser; tidak ada aturan position di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Lenis smooth scroll (JS-driven) | tidak tercatat (Lenis smooth scroll, JS-driven, terverifikasi di HTML mentah) | tidak tercatat (Lenis, JS-driven) | Terverifikasi |
| 3 | GSAP timelines (JS-driven) | tidak tercatat (GSAP timelines, JS-driven, terverifikasi di HTML mentah) | tidak tercatat (GSAP, JS-driven) | Terverifikasi |
| 4 | Animasi spin .8s linear infinite | 0,8 detik (animation:.8s linear infinite spin, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Transisi background-color .2s ease-out | 0,2 detik (transition:background-color .2s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 6 | Transisi height .3s cubic-bezier(.075,.82,.165,1) | 0,3 detik (transition:height .3s cubic-bezier(.075, .82, .165, 1), terverifikasi di CSS) | cubic-bezier(.075, .82, .165, 1) | Terverifikasi |
| 7 | 8 `<video>` di HTML mentah vs 1 di listing (hero dinonaktifkan) | tidak berlaku (video hero dinonaktifkan "Unable to play media.", terverifikasi di browser; 7 video lazy Vimeo di HTML mentah) | tidak berlaku (tidak ada video autoplay) | Terverifikasi |
| 8 | 1 `<iframe>` di listing vs 0 di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Diagram orbital / grafis Alder Systems 30 IN MOTION (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, teramati di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS dan inline) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems30.example — dicek terminal 29 Nov 2026, homepage 239.174 byte (Webflow, last published 24 Nov 2026), CSS 2 file (368.053 karakter; Webflow shared 367.727 + Lenis 326) + 24 blok inline `<style>` (39.841 karakter).
- Font: stack sistem — "Helvetica Neue", Helvetica, Ubuntu, "Segoe UI", Verdana, sans-serif.
- Warna token: latar hitam #000; teks putih #fff.
- Elemen utama: TIDAK ada aturan position:fixed/sticky di CSS yang diambil (header TIDAK fixed, konsisten dengan observasi); Lenis smooth scroll + GSAP (JS-driven, 13 penyebutan lenis + 16 penyebutan gsap di HTML mentah); H1 mentah ×2 (sama dengan listing); video mentah 8 (1 hero muted playsinline + 7 lazy Vimeo data-lazy-video); iframe mentah 0; img mentah 21; literal "USD" ×0 di HTML mentah.
- Durasi & easing: spin .8s linear infinite (satu-satunya @aldersystems30); transisi background-color .1s/.2s/.3s/.4s, color .2s/.25s/.3s ease-out, opacity .2s/.25s/.35s ease-out, height .3s cubic-bezier(.075, .82, .165, 1) / cubic-bezier(.86, 0, .07, 1), max-height .3s/.35s ease-out; easing tersering ease-out ×38, linear ×22.
- Layout & mobile: container max-width 1280px, padding samping 16px.
- Yang BELUM TERAMATI: durasi animasi Lenis/GSAP (diatur di JS, bukan di CSS); tidak ada prefers-reduced-motion di CSS.
