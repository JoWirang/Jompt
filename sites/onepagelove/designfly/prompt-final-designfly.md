# Prompt Final — Folio System West (batch 217, #1081)

Replika website https://foliosystemwest.example (Folio System West — design studio). Semua copy ditulis dari laporan inspeksi visual batch 217 bagian #1081; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage Varian A: panel kiri intro (sticky) + galeri kerja kanan; TIDAK ADA heading (no H1–H6), semua baris display teks biasa.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "Page not found").

## Struktur homepage (Varian A)
- Logo "Folio System West™" + dark-mode switch; intro "We are a design studio focused on creating digital products and experiences."; tombol "Book a Call" / "Send Email".
- "Pricing" (teks biasa); "From $3,000/m"; "From $6,000/m"; "From $12,000/m"; "A monthly subscription for unlimited design requests."
- "The services we offer." (teks biasa); "Product Design"; "Webflow"; "Web Design"; "Branding" (deskripsi layanan listing-only, tidak tercatat).
- "What our clients say." (teks biasa); carousel testimoni 9 slide, nama saja: Jared Goeller (Co-founder, Maximus), Bryce Edwards, Alexander Jay, Patrick Tobler (Founder, NMKR), José Rodriguez (Founder, Creations), João Bernardo, Andrew Tiburca; slide 5 dan 8 tidak tertangkap — tidak dikarang.
- "Work with us" (teks biasa); "We're always happy to hear about new projects. Book a call and tell us about yours."
- Galeri kanan: 8 panel berlabel dari caption Varian A yang SEEN ("The ultimate AI chat app for iOS, Android and Web.", "Discover, create, and share family stories.", "Discover new music with an AI app.", "A Webflow website for an accounting software startup.", "The AI-generated website for the Webflow conference.", "The first crypto payment card in the UK.", "Your all-in-one solution for your crypto assets.", "The ultimate online casino for crypto enthusiasts.") + panel catatan galeri berisi 31 gambar; hero image panel (product dashboard / board "Projects" Allagi).
- Tombol "Back to top" (tanpa footer); TANPA email/alamat/telepon.

## Gaya
- Latar putih; teks #1a1a1a; aksen abu #f0f2f4.
- Font: Inter, Helvetica Neue, La Belle Aurore, Courier Prime.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b217-base` tepat 1× di style.css.
- TIDAK ADA heading di homepage (index H1 count 0).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://foliosystemwest.example — dicek terminal 29 Nov 2026, homepage 122.966 byte, CSS 1 file (Webflow shared, 103.895 karakter) + 4 blok inline `<style>` (6.791 karakter), total 110.691 karakter.
- Font: Inter, Helvetica Neue, La Belle Aurore (cursive), Courier Prime, Courier New, Arial.
- Warna token: latar #fff; teks #1a1a1a / #000; abu #f0f2f4.
- Durasi & easing: carousel testimoni auto-advance 10 detik (data-delay="10000", data-autoplay="true", data-easing="ease" di HTML mentah); spin .w-lightbox-spinner 0.8s linear infinite; theme-fade 500ms ease; theme-knob (dark-mode switch) 250ms cubic-bezier(0.65,0,0.35,1); .waitlist-container (fixed bawah) opacity 1.5s; transisi background-color .1s, all .3s/.2s, box-shadow .4s, border-color .3s, opacity 1s ease-in-out.
- Layout & mobile: .home__aside position:sticky; top:0; height:100vh (panel kiri); .home__to-top fixed bottom:24px right:45px; breakpoint max-width 479px / 767px / 991px; `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi kemunculan gambar galeri saat scroll; durasi perubahan varian antar load; durasi pending gambar first load.
- Raw: 0 H1 / 0 H2 / 0 H3; 0 tag `<video>`; 0 `<iframe>`; 45 `<img>`; 0 literal "USD". Homepage menampilkan dua varian dalam satu sesi — build mengikuti Varian A, Varian B dicatat lengkap di §12 spesifikasi saja.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Carousel testimoni auto-advance (data-delay="10000", data-autoplay="true") | 10 detik | ease | Terverifikasi |
| 2 | spin .w-lightbox-spinner 0.8s linear infinite | 0,8 detik | linear | Terverifikasi |
| 3 | theme-fade 500ms ease (view transition) | 0,5 detik | ease | Terverifikasi |
| 4 | theme-knob (dark-mode switch) 250ms cubic-bezier(0.65,0,0.35,1) | 0,25 detik | cubic-bezier(0.65,0,0.35,1) | Terverifikasi |
| 5 | .waitlist-container fixed bawah, opacity 1.5s | 1,5 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 6 | .home__aside position:sticky (panel kiri tetap terlihat saat scroll) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | Gambar galeri muncul saat scroll (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Varian B (konten berubah antar load, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Gambar pending saat first load (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 14/20.
