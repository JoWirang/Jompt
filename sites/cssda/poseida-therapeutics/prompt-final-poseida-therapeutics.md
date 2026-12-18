# Prompt Final — Kestrel Works 65 (batch 242, #1209)

Situs: https://kestrelworks65.example → https://kestrelworks65.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://kestrelworks65.example redirect ke https://kestrelworks65.example — judul "Genentech: Kestrel Works 65".
- Banner Privacy "Privacy / We would like to collect your personal information" fixed bawah di SEMUA tampilan, tidak pernah ditutup, meredupkan seluruh halaman; tombol "Your Privacy Choices", "Reject All", "Accept All".
- Header Genentech TIDAK fixed (ikut ter-scroll). H1 "Kestrel Works 65" SEEN.
- TIDAK ADA harga, produk, testimoni, telepon/email/alamat kontak, video, atau iframe yang dapat diamati. Footer: "© 2026 Genentech, Inc. All rights reserved. This site is intended for US residents only." Video/iframe: 0 dan 0 di listing; 0 video, 1 iframe di HTML mentah.
- /pricing /about /blog /contact /careers semuanya redirect ke https://kestrelworks65.example Halaman pendek (footer dalam 2 scroll).

## Struktur halaman
- `index.html` — halaman Genentech/Kestrel Works 65 (header tidak fixed + H1 "Kestrel Works 65" + salinan press release/pipeline + kartu "Join the Genentech Team" + footer + banner Privacy).
- `pricing.html` — halaman yang sama (H1 + panel catatan redirect).
- `about.html` — halaman yang sama (H1 + panel catatan redirect).
- `blog.html` — halaman yang sama (H1 + panel catatan redirect).
- `contact.html` — halaman yang sama (H1 + panel catatan redirect).
- `careers.html` — halaman yang sama (H1 + panel catatan redirect).
- `style.css` — gaya (aksen #485cc7; Gene-Sans).
- `script.js` — catatan + banner Privacy sengaja tidak ditutup.

## Homepage
- Header Genentech (tidak fixed) + H1 "Kestrel Works 65" + salinan Roche mengakuisisi Kestrel Works 65 + kartu "Join the Genentech Team" (H4) + "Explore Jobs" + footer kolom lengkap + banner Privacy fixed bawah dengan lapisan redup.
- Ringkasan: Roche mengakuisisi Kestrel Works 65 (terapi sel + teknologi platform); pengunjung diundang melihat pipeline Genentech dan bergabung dengan tim Genentech.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman yang sama seperti beranda + panel catatan redirect (tidak ada halaman terpisah).

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript, tersembunyi) — tidak dibangun sebagai elemen terlihat. Gambar: 1 `<img>` mentah.
- Animasi teramati browser: tidak ada; halaman statis sebelum dan sesudah scrolling dan setelah reload.

## Warna dan tipografi (terukur dari terminal)
- Token: aksen #485cc7. Font: Gene-Sans / Gene-Condensed.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner Privacy tetap di bawah + meredupkan halaman | tidak tercatat (widget OneTrust; tidak ada aturan position fixed untuk banner di CSS situs) | tidak tercatat | Belum terverifikasi |
| 2 | Header TIDAK fixed (ikut ter-scroll) | tidak berlaku (header tidak fixed, terverifikasi: tidak ada aturan position di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 4 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 5 | Animasi Cycle (180s) | 180 detik (Cycle 180s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Animasi GradientSlide | 2 detik (GradientSlide 2s ease infinite, terverifikasi di CSS) | ease | Terverifikasi |
| 7 | Animasi masuk (splash / slide1 / slide2 / drop-in) | 1 detik (splash) / 0,5 detik (slide1, slide2, drop-in) (terverifikasi di CSS) | ease-in-out / ease-in | Terverifikasi |
| 8 | Transisi umum (tersering di CSS) | 0,15 detik (transition color .15s, tersering di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 9 | Halaman statis (tidak ada gerakan teramati) | tidak berlaku (tidak ada gerakan teramati, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks65.example — dicek terminal 29 Nov 2026, homepage 34.640 byte, CSS 5 file, total 693.748 karakter.
- Font: Gene-Sans / Gene-Condensed ("Gene-Sans-Regular", "Gene-Sans-Bold", "Gene-Sans-Light", "Gene-Condensed-Bold", dan varian lain).
- Warna token: aksen #485cc7 (privacy notice container).
- Elemen utama: header `#gene-header{z-index:20000}` tanpa aturan position; H1 mentah ×1 "Kestrel Works 65"; video mentah 0; iframe mentah ×1 (GTM noscript, display:none); img mentah 1.
- Durasi & easing: Cycle 180s linear infinite; GradientSlide 2s ease infinite; splash 1s normal forwards ease-in-out; slide1/slide2 0.5s ease-in; drop-in 0.5s/0.3s forwards; fadeIn 0.4s; plyr-fade-in .3s ease; plyr-popup .2s ease; plyr-progress 1s linear infinite; splide-loading 1s linear infinite; transisi tersering color .15s (18×), background-color .15s (13×), fill .15s (12×), box-shadow .3s ease (10×), all 1s ease (10×); ease tersering di CSS (114×), ease-out 41×; keyframes: Cycle, GradientSlide, animate, drop-in, fadeIn, plyr-fade-in, plyr-popup, plyr-progress, slide1, slide2, splash, splide-loading.
- Layout & mobile: breakpoint tidak dominan tercatat dari CSS situs; prefers-reduced-motion TIDAK ADA (0 penyebutan di CSS).
- Yang BELUM TERAMATI: tidak ada aturan position fixed untuk banner Privacy di CSS situs; durasi banner tidak tercatat; iframe GTM tersembunyi tidak dibangun sebagai elemen terlihat.

## GENERATION PROMPT
Bangun replika statis Kestrel Works 65 dari prompt-final ini: 6 halaman HTML + style.css + script.js sesuai struktur di atas. Tulis semua copy dari teks di atas. Jangan mengarang teks testimoni — tidak ada testimoni di situs ini. Keenam halaman memakai konten halaman https://kestrelworks65.example yang sama; sub-halaman ditambah panel catatan redirect. Banner Privacy fixed bawah dan tidak pernah ditutup. Marker "b242-base" tepat 1× di style.css. Tanpa `<img>`, tanpa `<video>`, tanpa inline `<script>`.
