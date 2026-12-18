# Prompt Final — Solstice Works 43 (batch 206, #1030)

Replika website https://solsticeworks43.example (Solstice Works 43) — portofolio studio brand strategy & design, New York. Semua copy ditulis dari laporan inspeksi visual batch 206 bagian #1030; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 yang sama: H1 "Not Found", "Sorry, we couldn't find the page you are looking for.", "Email Us →".
- `contact.html` — halaman nyata: H1 "Contact", alamat, email, form inquiry.

## Struktur homepage
- Panel oranye first-load: wordmark "Solstice Works 43" sangat besar, "EST. 2014 NEW YORK" kanan atas (tidak muncul lagi setelah scroll/reload).
- Top bar fixed: "Solstice Works 43" kiri, "Information" tengah (abu-abu), lingkaran kosong kanan.
- H1 (satu-satunya heading, rata kanan): "Solstice Works 43 makes brands easy to understand." + "↓" oranye kiri bawah.
- Ringkasan studio (diringkas): didirikan 2014, mengintegrasikan strategy, identity, communications; setiap engagement dipimpin principal yang paham business, culture, design.
- Klien: "Selected clients include Bloomberg, Josh Greene Design, Macmillan, Neal Beckstedt, Rent the Runway, Susan Rothenberg Foundation, and The Met."
- Grid proyek: intro "An evolving selection of our most impactful work."; 5 tile SEEN (Moon House, The Met, Harvard, Cuyana 2026, Weruzo 2014) + panel catatan 69 tile total (full set listing-only).
- Footer: wordmark "Solstice Works 43®", tautan Index / Information / Contact / Privacy Policy, "© 2026 Solstice Works 43 Inc. All rights reserved.", "Scroll ↑".

## Struktur /contact
- H1 "Contact", "167 Madison Ave, New York, NY", hello@solsticeworks43.example, "@solsticeworks43", "Mon-Fri 10:00-6:00 By Appointment".
- "Inquiry Form": field Name, Email Address, Referral, Message; tombol oranye "Send →" (disabled sampai form terisi).
- Foto di bawah form: panel abu-abu berlabel (alt text listing-only: tanaman berdaun hijau di vas kaca; tidak ter-render di screenshot).

## Gaya
- Latar putih; teks hitam; aksen oranye.
- Font: Scto Grotesk A.
- Animasi terukur dari terminal: spin 0,8 detik linear infinite; transisi all 0,3/0,4 detik, opacity 0,2 detik, background-color/color 0,1 detik.
- Breakpoint 991px / 767px / 479px / 1920px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b206-base` tepat 1× di style.css.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi spin (spin) | 0,8 detik | linear infinite | Terverifikasi |
| 2 | Transisi all 0,3 detik | 0,3 detik | tidak tercatat | Terverifikasi |
| 3 | Transisi all 0,4 detik | 0,4 detik | tidak tercatat | Terverifikasi |
| 4 | Transisi opacity 0,2 detik | 0,2 detik | tidak tercatat | Terverifikasi |
| 5 | Transisi background-color/color 0,1 detik | 0,1 detik | tidak tercatat | Terverifikasi |
| 6 | Top bar fixed saat scroll | top bar fixed di atas saat scroll (tetap terlihat) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Panel oranye first-load berganti ke tampilan H1 | tidak tercatat (perubahan antar tampilan; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Reload kembali ke posisi scroll sebelumnya (dekat footer) | tidak tercatat (perilaku reload; durasi tidak berlaku) | tidak tercatat | Terverifikasi |
| 10 | Tile kosong (Moon House, Harley Street) | tidak tercatat (area kosong teramati; bukan animasi) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 10/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 140.850 byte. CSS: 1 file Webflow shared 85.155 karakter + 2 blok inline style; total 86.942 karakter.
- Font: "Scto Grotesk A".
- Nilai terukur: keyframes `spin` 0,8 detik linear infinite; transisi `all .3s`, `all .4s`, `background-color .1s` / `color .1s`, `opacity .2s`; tidak ada easing bernama lain yang terukur di CSS.
- Raw: H1 sama dengan browser; 69 `<img>`; 0 `<video>`; 0 `<iframe>`; literal "USD" 0×.
- Breakpoint: 991px, 767px, 479px, 1920px.
