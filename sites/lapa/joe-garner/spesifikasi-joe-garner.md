# Spesifikasi Replika — Clearway 20 (#816)

- **Sumber:** Lapa
- **URL asli:** https://clearway20.example
- **Judul halaman (tab browser):** Clearway 20 | Web Designer, Art Director & Webflow Developer
- **Tanggal observasi:** 28 Nov 2026 (Agot, observasi visual langsung via browser + inspeksi terminal)
- **Slug folder:** `lapa/joe-garner/`

## 1. Gambaran umum

Situs portfolio Webflow untuk desainer web Clearway 20. Latar putih dominan, teks hitam pekat, aksen abu-abu gelap. Tipografi besar dan sangat rapat (heading-style-h1 fluid hingga 384px), seluruh halaman berupa aliran vertikal satu kolom dengan section yang terpisah rapi. Situs membuka dengan preloader layar hitam berisi "Clearway 20 / PORTFOLIO" dan counter persen, lalu hero video Gumlet yang berputar dan berulang "buffering". Semua copy di bawah ini ditulis dari laporan inspeksi visual; tidak ada copy yang diinventarisasi.

## 2. Struktur halaman (index)

1. **Header** (sticky di atas): teks "Clearway 20", pemisah "|", "PORTFOLIO", tombol "MENU", tombol "LET'S TALK".
2. **Hero**: display text "Clearway 20" dan "PORTFOLIO" (BUKAN heading H1 — keduanya div dengan class heading-style-h1; di HTML mentah tidak ada satu pun tag `<h1>`). Copy pendek: "Custom web design & development, where creativity meets strategy." dan "Your website should work as hard as you do." Tombol: "LET'S MAKE IT HAPPEN" dan "SCROLL DOWN TO EXPLORE". Video hero Gumlet 0:20 berputar, berulang "buffering" selama observasi (di semua cek terlihat "0:01", "0:05", "0:13", "0:17" lalu kembali).
3. **Stats**: 35+ PROJECTS DELIVERED; 12 SATISFIED CLIENTS; 6 YEARS OF EXPERIENCE; 2 AWARDS WON.
4. **About**: heading "(ABOUT ME)". Tombol "LEARN MORE" dan "LET'S CONNECT".
5. **Featured works** (H2 "Portfolio", "Featured", "WORKS"): 6 kartu proyek, masing-masing label "Web Design & Development":
   - (01) PORSCHE SPRINT CHALLENGE — 2026
   - (02) ACADEMY OF ROCK — 2025
   - (03) NAGGY'S — 2025
   - (04) PINEGOLD IRA — 2025
   - (05) ROVO — 2024
   - (06) JOMO — 2023
   Tombol "VIEW ALL PROJECTS".
6. **Testimonials**: nama saja — Matthew (Porsche Sprint Challenge), Jonathan (Academy of Rock), Sarah (Pinegold IRA), Emma (Rovo), James (Jomo). Teks kutipan TIDAK dibangun (quote text not verified).
7. **FAQ** (H2 "FAQ"): 8 pertanyaan — "What services do you offer?"; "What is the process of working with you?"; "How long does it take to build a website?"; "Can you redesign my existing website?"; "Do you work with international clients?"; "How much does a website cost?"; "What happens after my website goes live?"; "Do you offer hosting and domain services?" — intro "Got questions? We've got answers."; jawaban diringkas dari laporan, bukan kutipan verbatim.
8. **Information** (H2 "Information"): section form dengan field nama, email, dan pesan — field tercatat di struktur halaman tapi area tersebut tampak kosong secara visual selama observasi. Dibangun sebagai form dengan panel catatan.
9. **Footer**: "THANKS FOR VISITING", "Let's work together!", "REACH OUT", "LET'S CHAT", "SAY HELLO", "HOME", "ABOUT", "WORKS", "INSTAGRAM", "X", "BEHANCE", "( P )", "( S )".

## 3. Halaman sub (pricing / about / blog / contact / careers)

Kelima sub-path menampilkan template 404 yang IDENTIK: display "404", script "Page not found", tanpa H1 maupun H2. Header "Clearway 20 | PORTFOLIO" dan footer "( P )", "HOME PAGE", "ABOUT", "|", "( S )", "INSTAGRAM", "BEHANCE" tetap tampil. Di kelima file, halaman dibangun persis seperti itu — tanpa H1, sesuai observasi live.

## 4. H1 per halaman

| Halaman | H1 |
|---|---|
| index | — (tidak ada) |
| pricing | — (tidak ada, 404) |
| about | — (tidak ada, 404) |
| blog | — (tidak ada, 404) |
| contact | — (tidak ada, 404) |
| careers | — (tidak ada, 404) |

## 5. Warna, font, ukuran (terukur dari HTML/CSS mentah)

- Latar: #f0f0ee (putih gading); teks utama: #1f1d1e (hampir hitam); sekunder: #222; abu: #807f7a; abu terang: #bfbfbb; putih: #fff.
- Font: "Right Grotesk Compact Dark" (variabel heading H1), "PP Right Grotesk Spatial", "Pp Right Didone", "Ppplayground". Font-size H1 (variabel CSS): clamp fluid 4.375rem (70px) hingga 24rem (384px). H2: clamp 3.125rem (50px) hingga 12rem (192px).
- Container: max-width 940px (default Webflow). Breakpoint: 479 / 767 / 991 (max-width); 768 / 1280 / 1440 / 1920 (min-width).
- Prefers-reduced-motion: tidak ada aturan di CSS.

## 6. Video / iframe / gambar

- 0 tag `<video>` di HTML mentah. 7 `<iframe>`: 1 video hero Gumlet (autoplay, loop, muted, controls=false) + 6 embed Vimeo untuk video proyek (autoplay, loop, muted, controls=0).
- Video hero: durasi 0:20, looping, berulang "buffering" selama observasi. Di build, video diganti panel berlabel (bukan elemen video).
- Gambar homepage: 0 pending, 0 unavailable di semua cek. Gambar dibangun sebagai panel berlabel / placeholder teks, bukan `<img>`.

## 7. Cookie / harga / form

- Tidak ada cookie banner di semua halaman. Tidak ada harga yang ditampilkan. Form "Information" (nama, email, pesan) ada di struktur halaman tapi tidak terlihat visual — dibangun dengan panel catatan.

## 8. Animasi

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Preloader counter (0→100) | 2 detik (+ delay 1 detik) | none | terverifikasi |
| 2 | Preloader layar hitam naik (0%→28%) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Video hero Gumlet 0:20 looping | 0:20 loop | tidak tercatat | terverifikasi |
| 4 | Video hero "buffering" berulang | buffering berulang (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Irisan gambar hero melebar saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Section reveal saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Embed video proyek Vimeo (6 iframe) | autoplay, loop (terverifikasi di HTML mentah) | tidak tercatat | terverifikasi |
| 8 | Animasi spin (CSS) | 0.8 detik | linear | terverifikasi |
| 9 | Transisi umum (CSS) | 0.3 detik | tidak tercatat | terverifikasi |
| 10 | Gambar homepage | 0 pending, 0 unavailable di semua cek | tidak tercatat | terverifikasi |

- **§8A: 7V / 3B / 0X — filled 9/20**
- Nilai terminal: counter preloader GSAP 0→100 dalam 2 detik, delay 1 detik, ease "none", hanya angka genap. Satu-satunya keyframe di CSS: `spin .8s linear infinite`. Transisi: `all .3s`; `background-color .1s, color .1s`. Tidak ada token easing di CSS bersama (animasi digerakkan GSAP; durasi inline JS: 0.25 / 0.3 / 2).

## 9. Perbedaan / catatan

- Tidak ada tag `<h1>` di HTML mentah (0) maupun di observasi browser — heading hero adalah div dengan class heading-style-h1. Build TIDAK memakai `<h1>` di halaman mana pun.
- Varian copy hero di HTML mentah: header paragraph berbunyi "Custom web design tailored to your brand." — berbeda dari copy yang terbaca di browser ("Custom web design & development, where creativity meets strategy."). Build mengikuti observasi browser; varian HTML mentah dicatat di sini saja.
- Testimoni: hanya nama yang dibangun; teks kutipan tidak pernah ditulis ulang.
- FAQ: jawaban diringkas dari laporan, bukan kutipan verbatim.

## 10. Aksesibilitas / catatan teknis

- Preloader dibangun sebagai overlay yang menghitung 0→100 dalam 2 detik (delay 1 detik, angka genap) lalu menghilang — sesuai nilai terukur GSAP.
- Semua gambar berupa panel berlabel; semua video berupa panel berlabel.

## 11. File yang dibangun

`spesifikasi-joe-garner.md`, `prompt-final-joe-garner.md`, `laporan-beda-joe-garner.md`, `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html`, `style.css`, `script.js`.

## 12. Sumber & konflik

- Laporan inspeksi visual batch 164 (observasi Agot, 28 Nov 2026).
- Inspeksi terminal: homepage 41,518 byte; CSS Webflow bersama 164,517 karakter; 0 `<h1>`, 0 `<video>`, 7 `<iframe>`, 43 "loader", 0 "cookie", 0 "USD" di HTML mentah.
- Konflik: copy hero HTML mentah vs browser (lihat §9). Video hero terlihat "buffering" berulang di browser; di HTML mentah video adalah iframe Gumlet dengan autoplay/loop/muted — tidak ada indikasi buffering di HTML mentah.
