# Prompt Final — Northbound 39 (Batch 201)

## Informasi situs
- Nomor: #1005
- Situs: Northbound 39 — northbound39.example
- Sumber: OnePageLove
- Judul tab: homepage "Northbound 39"; /pricing, /about, /blog, /contact, /careers "404: NOT_FOUND".
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada.

## Struktur halaman
- index.html: homepage satu halaman (H1 listing-only; strip proyek horizontal; karier; skills collapsed; Love and hate; footer marquee statis).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 error Vercel putih polos yang sama (H1 "This page doesn’t exist.").
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Latar merah-oranye terang full-screen; teks sangat besar "Northbound 39 Rac-" krem + "hello!" hitam di bawahnya; kiri atas kecil "Digital Product Design Lead", kanan atas kecil "Currently at Prophet Brand Strategy".
- H1 "Northbound 39 Rac- hello!" HANYA dari listing (panel catatan listing-only). TANPA menu nav/logo/kontrol header terlihat (hanya link "Skip to content" di listing).
- Teks intro + "Love and hate" DIRINGKAS: desainer visual dengan mindset produk, di persimpangan craft, research dan strategy, dari membentuk visi sampai melihatnya dibangun, saat ini bagian dari tim Experience & Innovation di Prophet London; suka pixels dan post-its, silence, good people, documentaries, hard-to-keep-alive plants; benci coriander, slow walkers, being late, clusters of small holes, racism, homophobia dan fascism.
- H2: "The places that shaped the designer I am today", "What I am good at", "Love and hate".
- Label seksi "Some things that I have designed" BUKAN heading (teks biasa).
- Strip proyek horizontal scroll-driven (8 kartu warna besar berurutan): "Cartier Atlas" (luxury retail associate app), "EQT" (global private markets firm website), "Vodafone Aduna" (network API platform), "Dental insights software" (CBCT diagnostic interface), "MedicAnimal" (pet care e-commerce experience), "Seamless" (number verification product), "Paws" (mobile savings banking app), "Sky" (responsive news media layouts). Scroll ke bawah menggerakkan strip ke samping (durasi TIDAK diukur).
- Karier: "2011 – 2017 / Milan — 1. Frog", "2017 – 2020 / London — 2. Code & Theory", "2020 – 2022 / London — 3. Paws", "2022 – Present / London — 4. Prophet".
- Skills (tombol "Expand skill" collapsed, TIDAK diklik — daftar collapsed tanpa isi): "Digital Product Design", "Visual Design", "Design Systems", "Strategic Thinking", "Research & Discovery", "Client Leadership", "AI-Assisted Design Practice".
- TANPA testimoni (tidak ada nama testimoni yang terbaca; pencarian "Some love" kosong — seksi testimoni TIDAK dibangun).
- Footer: area hitam dengan teks raksasa berulang "Thank you" / "Bye" (4×, kemungkinan marquee tapi gerakan TIDAK terkonfirmasi di still — dibangun STATIS + panel catatan) + "Don't be shy, say hi! →" + "Check my LinkedIn profile ↗" + "Download my CV ↓" + "© 2026 Northbound 39"; TANPA email/alamat/telepon.
- TANPA cookie banner. 0 video, 0 iframe.
- Satu gambar sempat pending di satu scroll view (900 × 527 px) + satu pita hitam di transisi strip→karier — transien, catat di §12.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 error Vercel putih polos yang sama — H1 "This page doesn’t exist." + teks undangan kembali ke home + link "Return Home" / "View Documentation" / "Learn More". Request ID berbeda tiap halaman dan BERUBAH tiap kunjungan — JANGAN dibangun sebagai konten.

## §8A — Durasi dan easing animasi (10 baris; filled 7/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (15 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Marquee footer (CSS) | 16 detik linear infinite (footer-marquee, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 6 | Strip proyek horizontal | terikat posisi scroll (teramati) | tidak tercatat | Terverifikasi |
| 7 | Transition (CSS) | 0,7 detik (var(--duration-medium), terukur di CSS) | cubic-bezier(0.33, 1, 0.68, 1) (var(--ease-smooth), terukur di CSS) | Terverifikasi |
| 8 | Carousel interval | tidak tercatat (token --carousel-interval: 5000ms ada di tokens.css, tapi tidak ada animasi carousel yang memakainya di CSS; strip proyek digerakkan scroll, teramati) | tidak tercatat | Terverifikasi |
| 9 | Gambar pending | tidak tercatat (1 gambar pending di satu view lalu decoded, transien, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 7/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 15 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- H1 mentah "Northbound 39 Rac-" + "hello!" (dua span) cocok dengan H1 listing "Northbound 39 Rac- hello!".
- H2 mentah 4 (termasuk "Some things" sebagai H2 di mentah — di listing itu label seksi, bukan heading); build mengikuti listing (3 H2 + label seksi sebagai teks biasa).
- Request ID Vercel berbeda tiap halaman dan berubah tiap kunjungan — dicatat di sini saja, TIDAK dibangun.
- Terminal: OK — homepage 18.228 byte; 9 file CSS (21.065 karakter), tanpa inline `<style>`. Token --carousel-interval: 5000ms ada di tokens.css tapi tidak dipakai animasi carousel apa pun di CSS. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Reload mengembalikan homepage yang sama.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 18.228 byte; 9 file CSS (21.065 karakter), tanpa inline `<style>`.
- Jumlah mentah: 0 `<video>`, 15 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali.
- Keyframes terukur (1 nama): footer-marquee 16 detik linear infinite.
- Transition terukur: opacity/transform var(--duration-medium) var(--ease-smooth) = 0,7 detik cubic-bezier(0.33, 1, 0.68, 1); transform var(--duration-fast) var(--ease-smooth) = 0,35 detik cubic-bezier(0.33, 1, 0.68, 1).
- Token: --duration-fast: 350ms; --duration-medium: 700ms; --ease-smooth: cubic-bezier(0.33, 1, 0.68, 1); --carousel-interval: 5000ms (ada di tokens.css, tidak dipakai animasi carousel apa pun di CSS); --page-max: 1440px. Warna: --color-red #e84025; --color-portfolio-beige #f2ede4; --color-charcoal #2a2a2a; --color-black #111111.
- Font: Averia Serif Libre, DM Sans (Google Fonts).
- Breakpoint: max-width 768/820px; min-width 769/821/1024px; prefers-reduced-motion: reduce (4 aturan).
- Yang BELUM TERAMATI: durasi animasi lain di luar yang di atas (tidak ada di CSS); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): H1 mentah "Northbound 39 Rac-" + "hello!" (dua span) cocok dengan H1 listing; "Some things" adalah H2 di mentah tapi label seksi di listing — build mengikuti listing. Request ID Vercel berubah tiap kunjungan — TIDAK dibangun.
- Reload mengembalikan homepage yang sama.
