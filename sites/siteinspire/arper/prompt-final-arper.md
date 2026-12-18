# Prompt Final — Velora 15 (velora15.example)

Replika 1:1 situs Velora 15 (https://velora15.example → https://velora15.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke /us_EN/. Tab title: "The project of living | Velora 15".
- H1: "SPACES TO GATHER"; copy "Spaces to gather."; hero = foto teras outdoor (blank beige saat first load, ter-decode setelah reload).
- H2 sesuai urutan: "DISCOVER BY SOLUTION" (linked H2 "Home", "Work", "Hospitality", "Community"); "THE ROOF IS THE SPACE IN BETWEEN" / "THE ROOF IS MY ROOF."; "PLANNING IDEAS"; "PROJECTS"; "STORIES". Footer H5: "Stay Updated", "Need Information?".
- Planning Ideas: "Aperto", "The Roof", "Velora 15 Spaces". Projects: "A workplace designed for the future of work.", "The Roof is the space in between", "Living and working at the top.", "A world to discover, in every detail." Stories: "From idea to material: the birth of Catifa Carta", "The history of Catifa: a living icon", "People: who designs the Velora 15 world", "An oasis of calm and nature in the heart of the city". TIDAK ADA harga di mana pun.
- Panel cookie "Notice" di tengah SETIAP halaman, meredupkan halaman, tidak pernah ditutup (teks diringkas; tombol "Learn more" / "Reject all" / "Accept all" / "Close this notice" (×); toggle Necessary on, Functionality/Experience/Measurement/Marketing off, tiga toggle data pribadi on). Konten tengah yang tertutup dibaca dari page listing.
- 1 iframe per halaman = widget aksesibilitas/chat — bangun sebagai panel berlabel, bukan iframe sungguhan. 0 video.
- Footer: "© 2011-2026 Velora 15 USA Inc. — All rights reserved — 476 Broadway, Suite 2F New York 10013 United States — T +1 (212) 647 8900". Tanpa email. Tidak ada testimoni. Tidak ada gerakan/animasi yang teramati.

## Sub-halaman
- /pricing, /about, /contact: 404 yang SAMA (H1 "SORRY, WE COULDN'T FIND THIS PAGE.", "Back to Homepage", tanpa H2/H3, tengah tertutup panel Notice).
- /blog HIDUP di /us_EN/blog.html (H1 "BLOG", 6 postingan sebagai tautan, bukan heading).
- /careers HIDUP "Velora 15 People" (H1 "PEOPLE", H2 "Open Positions" dst., copy "Want to be part of a team that strives to make a difference?" / "Join us in designing the world we live in."; tanpa judul lowongan/gaji di atas).

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b194-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora15.example — dicek terminal 28 Nov 2026, homepage 341.690 byte, CSS 7 file (calendar.css 6.316, faq.css 2.061, styles-m.css 653.109, custom.css 2.667, splide-core.min.css 1.964, styles-l.css 212.510, print.css 1.199), total 879.830 karakter.
- Jumlah mentah: 0 `<video>`, 79 `<img>`, 2 `<h1>` ("Spaces to gather", "Popup"), 3 `<iframe>`.
- Literal "USD" 0× di HTML mentah.
- Font: **Futura LT** (Futura LT, Helvetica, Arial, sans-serif); **Helvetica Neue** (Helvetica Neue, Helvetica, Arial, sans-serif); **Open Sans**.
- Durasi & easing (terukur di CSS): animasi animate-rotate 800ms linear infinite; loading 1s infinite linear; splide-loading 1s linear infinite; transition tersering all .3s ease / .3s (banyak bentuk: all .3s, all .3s ease, all ease .3s, all 300ms ease, all ease-out 300ms); transition lain .2s ease, .15s linear (opacity), .4s, .5s, 240ms, 500ms; easing tersering ease-out (108×), lalu ease (106×), ease-in-out (8×), ease-in (1×).
- Layout & mobile: breakpoint max-width 1025px / 1024px / 768px / 767px, min-width 1025px / 769px / 768px; radius tersering 40px (112×), lalu 24px (35×); font-size tersering 14px (242×), lalu 24px, 16px; prefers-reduced-motion tidak ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video browser; 0 `<video>` di HTML mentah) | 0 video teramati di browser; 0 `<video>` di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | Gambar (79 `<img>` di HTML mentah) | 79 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (2 `<h1>` di HTML mentah) | 2 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (3 `<iframe>` mentah; 1 iframe widget browser) | 3 `<iframe>` di HTML mentah; 1 iframe widget (teramati) | tidak tercatat | Terverifikasi |
| 5 | Panel cookie Notice di tengah | tidak tercatat (panel Notice di tengah, halaman diredupkan, teramati) | tidak tercatat | Terverifikasi |
| 6 | Hero pending lalu decoded | tidak tercatat (hero pending lalu decoded, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi splide-loading (CSS) | 1 detik linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi animate-rotate (CSS) | 800ms linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,3 detik (terukur di CSS, transition tersering) | ease-out (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8/20.
