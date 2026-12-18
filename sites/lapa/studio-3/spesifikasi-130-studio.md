# SPESIFIKASI REPLIKA — Monochrome Press West (#827, Lapa, batch 166)

## 1. IDENTITAS
- Situs: Monochrome Press West — https://monochromepresswest.example
- Nomor: #827 (fase 2 Lapa)
- Folder: `lapa/130-studio/`
- Judul tab homepage: "Monochrome Press West: Motion Design Video Studio"

## 2. RINGKASAN
Monochrome Press West adalah studio motion design video. Homepage: H1 "WE CRAFT MOTION THAT MOVES BRANDS FORWARD."; showreel card (cartoon boy, "Play Showreel", "WATCH THE FULL VIDEO ON VIMEO"); expertise; studio (2019, 350+ projects, 130 clients, 90% retention, angka "$40,000" tanpa label); work grid (10 klien); team carousel ("50+ experts"); testimonial (nama saja); client-logo section (pinned scroll-driven green 3D blob + "Skip"); contact form ("CHOOSE YOUR FIGHTER") + reCAPTCHA; footer jam live GMT+3; cookie pill hijau "Cookies" / "No Problemo". Kelima sub-path memakai template 404 hitam yang sama (H1 "404", "No Page Found"). TIDAK ADA harga. 9 &lt;video&gt; di HTML mentah.

## 3. STRUKTUR NAVIGASI
- Header: logo "Monochrome Press West"; "Work", "About us", "Contact", "Start Project", "PDF", "RU".
- Footer: giant "Monochrome Press West"; "CONTACT" hello@monochromepresswest.example + telegram; "FOLLOW" behance, vimeo, instagram, facebook; "KEEP TRACK OF TIME GMT+3" (jam live).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): hijau #66ff4d; pink #ff7fe5; merah #ff6868; hitam #000; abu #5d6c7b; latar #fafafa / #f3f3f3.
- Font (terminal): Skconcretica (display) + Tt Neoris (teks), fallback Tahoma/Arial.
- Ukuran teks (terminal): tidak tercatat spesifik di CSS yang diambil. Breakpoint: max-width 479 / 767 / 991; min-width 480 / 992. Radius: 50% (1×). prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): ease-in-out (20×), ease-out (5×), ease (2×); cubic-bezier(.4, 0, .2, 1) 1×.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "WE CRAFT MOTION THAT MOVES BRANDS FORWARD."; void hitam besar di bawah H1 sebelum gambar showreel; showreel card (cartoon boy) + "Play Showreel" + "WATCH THE FULL VIDEO ON VIMEO".
2. Expertise (H2 "OUR EXPERTISE: FROM EXPLAINERS TO PROMOS, SHOWREELS, ADS, AND MORE —"; H2 "WITH PRECISION AND PURPOSE."): production, pre-production, post-production, showreel, promo, explainer, product, motion design, 2D/3D animation, animated logos, infographics, AI motion video.
3. Studio (H2 "Monochrome Press West MAKES VIDEO PRODUCTION SIMPLE AND FUN."): didirikan 2019; 350+ projects; 130 clients; 90% retention; "$40,000" (tanpa label jelas — BUKAN harga).
4. Work (H2 "WHAT'S YOUR MOVE?"): Yandex Eda, Alfa-Bank, Yandex Delivery, SETTERS, FINAM, MILE·ON·AIR, SCARLETT, A101, MOEX, Dodo Pizza.
5. Team (H2 "TEAM IS THE HEART OF EVERYTHING"): "50+ experts"; peran "Papa", "Mama", "Director", "Senior Motion Designer"; carousel horizontal dengan kursor tangan hijau.
6. Testimonial (H2 "WHO SAYS GOOD VIDEO COSTS A FORTUNE?"; H2 "WE HEAR YOU, BUT..."): nama saja — Michael Dumchev, Maxim Altukhov, Olesya Novikova.
7. Client (H2 "EVERY CLIENT HOLDS A SPECIAL PLACE IN OUR HEARTS."; H2 "EACH PROJECT IS UNIQUE — A STORY WAITING TO BLOOM"): section pinned scroll-driven — green 3D blob berputar/mengganti logo (Yandex, hh, Wildberries, Alfa-Bank, FINAM, MOEX, SBER, drinkit, SCARLETT, DODO PIZZA, SETTERS, A101, MILE·ON·AIR, sensei) + "Skip".
8. Contact form (H2 "CHOOSE YOUR FIGHTER"): gaya "3D", "2D", "2D+3D", "Ai", "Other"; field Name/Email; "Send request"; reCAPTCHA "I'm not a robot".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.
- Stats: 2019 (didirikan); 350+ projects; 130 clients; 90% retention; "$40,000" (angka tanpa label — BUKAN harga).

## 7. DETAIL HOMEPAGE
- H1: "WE CRAFT MOTION THAT MOVES BRANDS FORWARD."
- H2 (urutan): "OUR EXPERTISE: FROM EXPLAINERS TO PROMOS, SHOWREELS, ADS, AND MORE —"; "WITH PRECISION AND PURPOSE."; "Monochrome Press West MAKES VIDEO PRODUCTION SIMPLE AND FUN."; "WHAT'S YOUR MOVE?"; "TEAM IS THE HEART OF EVERYTHING"; "WHO SAYS GOOD VIDEO COSTS A FORTUNE?"; "WE HEAR YOU, BUT..."; "EVERY CLIENT HOLDS A SPECIAL PLACE IN OUR HEARTS."; "EACH PROJECT IS UNIQUE — A STORY WAITING TO BLOOM".
- Catatan heading: di tampilan scroll, section kedua juga menampilkan teks besar "WE MOVE PIXELS WITH PRECISION AND PURPOSE." — daftar heading DOM hanya memberi bagian "WITH PRECISION AND PURPOSE.".
- Loading: 0 pending, 0 unavailable di semua tampilan (decoded 0–7 per viewport). Area blank: void hitam besar di bawah H1 hero; gap hitam besar antar section (di atas blok testimonial pink dan di atas footer); halaman 404 sebagian besar hitam. Satu gambar kecil di area kontak membawa tag "low memory warning".
- Animasi/gerakan: client section pinned scroll-driven (green 3D blob berputar/ganti logo); team carousel horizontal; jam footer live (2:06 PM → 2:07 PM → 2:08 PM setelah reload); intro loader pucat fullscreen "CORY GROSSMAN" + "© 2025" menutupi halaman sebentar lalu terangkat (saat load pertama dan reload).
- Reload: satu reload dari footer; posisi scroll tertahan di footer; jam maju ke 2:08 PM; cookie pill tetap ada.
- Cookie banner: pill hijau persistent di kanan bawah di semua halaman termasuk 404 — "Cookies" + pill hitam "No Problemo" + ikon cookie. TIDAK ditutup.
- Video/iframe: tidak ada video yang diputar; showreel berupa still image + tombol "Play Showreel" (tidak diklik) + label "WATCH THE FULL VIDEO ON VIMEO". Satu-satunya iframe yang terlihat adalah kotak Google reCAPTCHA "I'm not a robot" di form kontak ("protected by reCAPTCHA", "Privacy", "Terms"). 9 &lt;video&gt; di HTML mentah.
- Testimonial: nama saja (3 nama); quote text tidak diverifikasi.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro loader pucat fullscreen | loader menutupi halaman sebentar lalu terangkat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Client section pinned scroll-driven (green 3D blob) | scroll-driven, logo berganti saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Team carousel horizontal | carousel horizontal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Jam footer live GMT+3 | jam live, maju 1 menit per tick (2:06→2:07→2:08, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Spin (CSS) | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 6 | Blink (CSS) | animation blink 1s step-start infinite ada di CSS | step-start | terverifikasi |
| 7 | Heartbeat (CSS) | animation heartbeat 1.3s infinite ada di CSS | tidak tercatat | terverifikasi |
| 8 | Transition (CSS) | transition .3s (13×), .5s (6×), .7s (6×), .2s (5×) ada di CSS | ease-in-out (20×, tersering) | terverifikasi |
| 9 | Video di HTML mentah | 9 <video> di HTML mentah; tidak ada video yang diputar di browser — tidak dibangun sebagai video | tidak tercatat | terverifikasi |
| 10 | Cookie pill | kehadiran banner cookie, bukan sel timing (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Jam footer live GMT+3 (interaksi replika — JS).
- Cookie pill: tombol "No Problemo" menutup pill (interaksi replika).
- Tombol "Skip" di section klien (statis).
- Form kontak (statis; reCAPTCHA TIDAK dibangun sebagai widget aktif — panel catatan).
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUA 404, tanpa redirect, template hitam yang sama. Title "Not Found". H1 "404"; teks "No Page Found"; tombol hijau "Back to Home Page"; wajah kartun hijau (panel); header (Work / About us / Contact, "Start Project", "PDF", "RU") + cookie pill tetap terlihat. TIDAK ADA harga, heading selain "404", atau konten halaman.
- Catatan: navigasi homepage memakai label "About us" dan "Contact", bukan "/about" / "/contact" — rute asli section itu evidently berbeda; tidak diikuti (hanya URL langsung, tanpa klik).

## 10. FOOTER
- Lihat §3. Giant "Monochrome Press West"; hello@monochromepresswest.example; telegram; behance, vimeo, instagram, facebook; jam live GMT+3.

## 11. ALUR PENGGUNA
- / → homepage. /pricing, /about, /blog, /contact, /careers → template 404 hitam yang sama.

## 12. YANG BELUM PASTI
- H1 di HTML mentah: "motion design studio that brings still to life" — BERBEDA dengan H1 browser "WE CRAFT MOTION THAT MOVES BRANDS FORWARD." Build mengikuti H1 browser; varian mentah dicatat di sini.
- 9 &lt;video&gt; di HTML mentah; 62 &lt;img&gt;; 7 iframe; 0 "USD"; 7 "loader"; 24 "cookie".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 10.
