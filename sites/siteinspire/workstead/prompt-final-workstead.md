# Prompt Final — Lumen Craft 949 (Batch 196)

## Informasi situs
- Nomor: #979
- Situs: Lumen Craft 949 — lumencraft949.example
- Sumber: SiteInspire
- Judul tab: "Lumen Craft 949 | Designer Brooklyn NY" (homepage); "This is an error" (/pricing, /blog, /contact); "Lumen Craft 949 is a design studio that focuses on building, interiors, and products." (/about, /careers).
- Lingkungan observasi: Environment 1.
- /about redirect ke /about/ (trailing slash); /careers redirect ke /about/#careers.

## Struktur halaman
- index.html: homepage (H1 logo listing-only "workstead_controllers" + H1 "JOIN OUR COMMUNITY"; tanpa footer terlihat). pricing.html / blog.html / contact.html: halaman error situs (H1 logo + H1 "ERROR PAGE"). about.html: halaman About (H1 logo + "WHO WE ARE" + "WHAT WE DO"). careers.html: /about/#careers (bagian Careers di halaman About).
- Jumlah H1 per halaman: index 2, pricing 2, about 3, blog 2, contact 2, careers 3.

## Isi homepage
- Header hitam: "Lumen Craft 949" kiri; navigasi "SUBSCRIBE", "BUILDINGS AND INTERIORS", "LIGHTING", "ABOUT", "PUBLICATIONS", "CART".
- Area atas putih kosong besar, tanpa hero image/headline yang terlihat; tiga ubin hitam berdampingan dengan teks putih kapital: H2 "BUILDINGS AND INTERIORS", H2 "LIGHTING", H2 "THE Lumen Craft 949 BOOKS" (ubin tampak hitam polos, tanpa detail foto).
- Panel subscribe: H1 "JOIN OUR COMMUNITY", field placeholder "EMAIL ADDRESS", tombol "SUBSCRIBE"; undangan bergabung untuk update proyek dan peluncuran produk.
- Bar aksesibilitas hitam tipis fixed di bawah setiap halaman: "WE ARE COMMITTED TO AN ACCESSIBLE EXPERIENCE FOR ALL VISITORS." + link "VIEW ACCESSIBILITY STATEMENT" + "×"; tidak memblokir scroll.
- TIDAK ADA footer terlihat — scroll berakhir di panel "JOIN OUR COMMUNITY". Tanpa produk/harga/testimoni. Tanpa cookie banner. 0 video, 0 iframe.
- Setelah reload, browser mengembalikan posisi scroll (tampilan "JOIN OUR COMMUNITY", bukan atas halaman).

## Isi sub-halaman
- /pricing, /blog, /contact: halaman error situs (H1 "ERROR PAGE", H2 "Page not found", "GO BACK TO HOME PAGE OR CLICK HERE TO GO BACK." dengan link "HOME PAGE" dan "CLICK HERE").
- /about: strip foto horizontal sempit di atas (interior, lampu, tanaman, meja kayu), lalu area putih kosong besar; H1 "WHO WE ARE" (baru terlihat di tepi bawah viewport atas), H1 "WHAT WE DO", H3 "TEAM" (H4 "ROBERT HIGHSMITH", "STEFANIE BRECHBUEHLER", "RYAN MAHONEY"), H3 "FEATURED PRESS", H3 "CAREERS", H3 "ACCOLADES AND AWARDS", H3 "CONTACT", H5 "BUILDINGS & INTERIORS", H5 "LIGHTING". Ringkasan: studio multidisiplin, pemimpin desain global, lebih dari 15 profesional di kantor Brooklyn; pekerjaan meliputi residensi, destinasi hospitality, dan pengembangan real-estate, plus studio lighting di Charleston.
- Kontak (HANYA dari listing About, tidak terverifikasi visual): Buildings & Interiors, 232 Third Street, C201, Brooklyn, NY 11215; Lighting, PO Box 38, Charleston, SC 29401; telepon (347) 618-6096; hello@lumencraft949.example (lighting), hello@lumencraft949.example (buildings and interiors), hello@lumencraft949.example (press), hello@lumencraft949.example (portfolio), hello@lumencraft949.example (vendor); Instagram @lumencraft949.
- /careers: redirect ke /about/#careers — H3 "CAREERS" dengan 4 peran (link bergaris bawah): "Project Manager", "Project Designer", "Junior Designer", "Designer"; garis horizontal; H3 "ACCOLADES AND AWARDS" dengan kartu logo pers (Architectural Digest, New York Times, Forbes Top Hospitality Designers 2026, Wallpaper*, T Magazine, Surface, Elle Decoration). Tanpa halaman careers terpisah, deskripsi pekerjaan, atau form lamaran.

## §8A — Durasi dan easing animasi (10 baris; filled 5/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 video teramati di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Bar aksesibilitas | tidak tercatat (bar fixed di bawah, scroll tidak terhalang, teramati) | tidak tercatat | Terverifikasi |
| 6 | Area atas putih kosong | tidak tercatat (area putih kosong, gambar tetap ter-decode, teramati) | tidak tercatat | Terverifikasi |
| 7 | Halaman error | tidak tercatat (halaman error, bukan fakta timing, teramati) | tidak tercatat | Terverifikasi |
| 8 | Transition (CSS) | 0,25 detik (terukur di CSS, transition tersering) | ease-in-out (terukur di CSS, tersering) | Terverifikasi |
| 9 | Animasi (CSS) | tidak ada @lumencraft949 di CSS situs (hanya library Plyr) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 5/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 95.532 byte; 7 file CSS, 452.134 karakter (CSS situs 195.319 karakter; sisanya library Plyr 34.636 + font-face 222.085 + fonts.css 91 byte).
- Jumlah mentah: 0 `<video>`, 6 `<img>`, 1 `<h1>` ("workstead_controllers" + "Lumen Craft 949", sama dengan browser), 2 `<iframe>` (GTM noscript + Vimeo background autoplay loop muted, video 1204555271). Literal "USD": 0 kali.
- Keyframes: tidak ada @lumencraft949 di CSS situs; hanya library Plyr (plyr-fade-in 0,3 detik ease; plyr-popup 0,2 detik ease; plyr-progress 1 detik linear infinite) — situs tidak memakai video player.
- Transition tersering (CSS situs): 0,25 detik linear (20 kali); lalu opacity 0,3 detik ease-in-out (15 kali). Easing tersering: ease-in-out (34 kali).
- Font: Gotham Narrow (SSm A/B, Medium).

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>` di HTML mentah; 6 `<img>` mentah; 1 `<h1>` mentah ("workstead_controllers" + "Lumen Craft 949", sama dengan browser); 2 `<iframe>` mentah (GTM noscript + Vimeo background autoplay loop muted, video 1204555271) vs 0 iframe di browser.
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Kontak About hanya dari listing — dibangun + panel catatan listing-only.
- Bagian About di bawah lipatan tidak di-scroll (sesuai penugasan) — dibangun dari listing + catatan.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
- Literal "USD": 0 kali di HTML mentah.
