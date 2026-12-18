# Prompt Final — Alder Systems 54 (Batch 201)

## Informasi situs
- Nomor: #1003
- Situs: Alder Systems 54 (Peter Hinton Design) — aldersystems54.example
- Sumber: OnePageLove
- Judul tab: semua halaman "Peter Hinton Design".
- Lingkungan observasi: Environment 1.
- Redirect: aldersystems54.example → aldersystems54.example; /about + /contact tambah trailing slash.

## Struktur halaman
- index.html: homepage (H1; layanan; proyek; journal; footer kontak).
- pricing.html / blog.html / careers.html: 404 yang sama (H1 "PAGE NOT FOUND").
- about.html: halaman about LIVE (H1 "BESPOKE CREATIVE SOLUTIONS BUILT WITH PRIDE").
- contact.html: HANYA blok footer (TANPA H1, TANPA hero, TANPA form).
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 0, careers 1.

## Isi homepage
- Hero foto full-bleed gelap (orang di meja dengan 3 monitor), tanda merah "PH" kecil tengah atas, hamburger merah dalam kotak putih tengah bawah; TIDAK ada teks nav/menu terlihat.
- H1 "CUTTING-EDGE CREATIVE SOLUTIONS" (huruf kapital putih besar).
- Copy DIRINGKAS: Peter Hinton, desainer/developer freelance yang mengerjakan website, branding dan pekerjaan terkait, berpengalaman di banyak proyek, mengajak pengunjung melihat karyanya.
- H2: "CREATIVE SOLUTIONS", "PROJECTS", "JOURNAL", "SAY HELLO".
- H3: "GOT SOMETHING TO DISCUSS?".
- Layanan di bawah "CREATIVE SOLUTIONS": "Responsive Websites", "Ecommerce", "User Experience", "Graphic Design", "Branding", "Animation".
- Proyek (8 ubin foto): "ITGL", "FUJIFILM", "CITIZENS ADVICE", "RAVENCLAW MAP", "SIRRan", "BUNKER OPTICIANS", "BRONSON FITNESS" (marked "Coming Soon"), "ALBINO PIXEL"; panel samping DIRINGKAS (10+ tahun pengalaman, banyak website).
- Journal (2 artikel, teks saja TANPA thumbnail): "The Perfect Website" — "Apr 21 2026" — dan "When Is The Best Time To Contact A Web Design Agency?" — "Feb 13 2026".
- Tombol: "EXPLORE PROJECTS", "VIEW MORE", "START A PROJECT", "NEWSLETTER".
- Footer: email "hello@aldersystems54.example", telepon "07595 177 752", TANPA alamat; 5 ikon sosial bundar tanpa label (listing tanpa nama — ikon tanpa label + panel catatan); TANPA baris copyright terlihat.
- TANPA harga/testimoni/cookie banner. 0 video, 0 iframe di listing (foto tampak sebagai background — 0 gambar HTML decoded di cek browser).
- Loader: tiap load/reload awal layar putih kosong, lalu hanya tanda "PH" merah, lalu "PETER HINTON DESIGN" huruf merah pucat berjarak, lalu foto hero (setelah tunggu 10 detik post-reload hero muncul — durasi pasti tidak diklaim).
- Scroll 0,7-layar melompat langsung dari atas ke footer — scroll kecil 0,2-layar dipakai untuk melihat seksi tengah.

## Isi sub-halaman
- /pricing, /blog, /careers: 404 yang sama (foto meja gelap yang sama + anjing putih kanan bawah, H3 "404" + H1 "PAGE NOT FOUND" + ikon mouse-scroll merah + hamburger merah; teks "It's a little embarrasing but I can't find the page you're looking for." [ejaan seperti yang ditampilkan] + "You can either head to the home page or get in touch if there's anything I can help you with."; H2 "SAY HELLO" + H3 "OR SHOUT AT ME FOR THE BROKEN LINK").
- /about: LIVE — H3 "ABOUT" + H1 "BESPOKE CREATIVE SOLUTIONS BUILT WITH PRIDE" + H2 "SAY HELLO" + H3 "GOT SOMETHING TO DISCUSS?"; foto overhead meja (3 monitor, tangan di keyboard, ponsel, blok "PH"); copy DIRINGKAS (desainer/developer multidisiplin, 300+ proyek, termasuk judul PlayStation Vita, karya pemenang penghargaan).
- /contact: LIVE tapi HANYA blok footer — H2 "SAY HELLO" + H3 "GOT SOMETHING TO DISCUSS?" + email + telepon + tombol "START A PROJECT"/"NEWSLETTER" + 5 ikon sosial; TANPA H1, TANPA hero, TANPA form.

## §8A — Durasi dan easing animasi (10 baris; filled 10/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 1 `<video>` di HTML mentah (hero-video autoplay loop muted, terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (0 `<img>` di HTML mentah — foto sebagai background) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Loader/preloader | tidak tercatat (layar putih → tanda "PH" → "PETER HINTON DESIGN" → foto hero, durasi tidak diukur, teramati; keyframes preloader ada di CSS tapi tidak ada deklarasi animation-nya) | tidak tercatat | Terverifikasi |
| 6 | Animasi hero (CSS) | 20 detik linear infinite (animHomeHero01–04, terukur di CSS); transisi crossfade 4 detik linear (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | Ikon scroll (CSS) | 3 detik ease-in-out infinite (animIconScroll, terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 8 | Animasi lain (CSS) | 50 detik ease-in-out infinite (animDevice) / 9 detik ease-in-out infinite (animAboutWhereBridge) / 2,5 detik ease-in-out, delay 3 detik (animProjectsBack) (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,3 detik (tersering, 14 kali, terukur di CSS) | ease-out (tersering, terukur di CSS) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 10/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 1 `<video>`, 0 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Video mentah: 1 video hero (`<video id="hero-video" autoplay loop muted>`, home-hero.mp4) — browser listing melaporkan 0 video dan foto hero tampak sebagai still di semua screenshot. Build mengikuti browser (tidak ada panel video); video mentah dicatat di sini.
- H1 mentah "Cutting-Edge…" (dengan `<br>` dan span) cocok dengan H1 browser "CUTTING-EDGE CREATIVE SOLUTIONS" (huruf kapital via CSS).
- Keyframes preloader (animPreloaderGridHorizontal, animPreloaderGridVertical, animLogoBgCircle) ada di CSS tapi tidak ada deklarasi animation yang memakainya — durasi loader tidak terukur dari CSS.
- Terminal: OK — homepage 41.675 byte; 2 file CSS (55.657 karakter) + inline `<style>` 10.189 karakter. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Scroll 0,7-layar melompat dari atas langsung ke footer (perilaku scroll situs, bukan gagal muat).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 41.675 byte; 2 file CSS (55.657 karakter) + inline `<style>` 10.189 karakter.
- Jumlah mentah: 1 `<video>` (hero-video autoplay loop muted), 0 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali.
- Keyframes terukur (17 nama), di antaranya: animHomeHero01–04 20 detik infinite linear; animIconScroll 3 detik infinite ease-in-out; animDevice 50 detik infinite ease-in-out; animAboutWhereBridge 9 detik infinite ease-in-out; animProjectsBack 2,5 detik forwards, delay 3 detik, ease-in-out; animProjectsFooterLinks 0,8 detik forwards, delay 0,3 detik, ease-in-out; crossfade hero: transition all 4 detik linear (delay 0/1/2,5/4/5,5 detik).
- Transition terukur: tersering 0,3 detik (14 kali); easing tersering linear (66 kali) / ease-out (46 kali).
- Font: Montserrat 300/400/700, Cinzel 400 (Google Fonts).
- Breakpoint: min-width 800/1240px; max-width 799/1239px; prefers-reduced-motion: 0 aturan.
- Yang BELUM TERAMATI: durasi loader/preloader (keyframes preloader ada di CSS tapi tidak ada deklarasi animation yang memakainya); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 1 video hero mentah (autoplay loop muted, home-hero.mp4) vs 0 video di listing browser — foto hero tampak sebagai still di semua screenshot. Build mengikuti browser (tidak ada panel video).
- Scroll 0,7-layar melompat dari atas langsung ke footer (perilaku scroll situs, bukan gagal muat).
