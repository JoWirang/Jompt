# Spesifikasi Replika 1:1 — Elena Vance Works — https://elenavanceworks.example

Gabungan No. 1103 (DPS batch 181, SiteInspire; 200-Tambahan-2 #103). Diobservasi live 29 Nov 2026 ~22:17 Makkah, browser cloud Environment 1, desktop, load 2x + scroll penuh homepage + hover 2x + halaman kedua About (internal) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Elena Vance Works
- URL: https://elenavanceworks.example (alamat yang ditugaskan https://elenavanceworks.example mengarah ke sini — redirect situs sendiri, BUKAN substitusi; lihat §11).
- Jenis: situs portofolio fotografer / creative director (slideshow fullscreen + halaman About).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Homepage: satu viewport slideshow — layar hitam dengan spinner loading bersegmen di tengah, lalu foto fullscreen.
- Navigasi bawah: "COMMERCIAL" / "EDITORIAL" / "EXHIBITIONS" / "FILTER" / "PRESS" / "ABOUT" / "Elena Vance Works" (wordmark di kanan bawah).
- Scroll tidak membuka seksi baru — scroll mengganti foto fullscreen.
- Hover "COMMERCIAL": panel menu gelap muncul di kiri bawah berisi daftar klien; foto latar berubah.
- Halaman kedua About — https://elenavanceworks.example (internal, dibangun sebagai view kedua).
- Urutan halaman: loading hitam — foto fullscreen + navigasi bawah.

## 3. Warna

- Latar homepage hitam dengan huruf navigasi abu-abu pucat, kapital, spasi lebar di bawah.
- Wordmark huruf gelap spasi lebar dengan finishing kecil di kanan bawah.
- Foto-foto fullscreen berwarna atau hitam-putih.
- Halaman About membalik ke putih dengan teks hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Navigasi huruf kapital kecil, abu-abu pucat, spasi lebar.
- Wordmark huruf spasi lebar dengan finishing kecil.
- Halaman About: judul tebal polos dan teks isi reguler kecil dalam dua kolom.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Homepage satu viewport: foto fullscreen menutupi seluruh layar; navigasi di bawah.
- Scroll mengganti foto fullscreen, bukan membuka seksi baru.
- Panel menu klien muncul di kiri bawah saat hover "COMMERCIAL".
- Halaman About dua kolom teks isi.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Navigasi bawah: "COMMERCIAL" / "EDITORIAL" / "EXHIBITIONS" / "FILTER" / "PRESS" / "ABOUT" / "Elena Vance Works".
- Loading: layar hitam dengan spinner loading bersegmen di tengah.
- Foto fullscreen 1: kaktus di taman.
- Foto fullscreen 2: gurun dan lanskap berbatu dilihat melalui struktur beton melengkung.
- Foto fullscreen 3: buku-buku ditumpuk di kursi.
- Hover "COMMERCIAL": panel menu gelap di kiri bawah berisi "Baileys" / "Calvin Klein" / "Cesare Paciotti" / "Ciroc" / "Dior" / "Hennessy" / "Herman Miller" / "Jimmy Choo" (daftar terpotong di tepi bawah); foto latar berubah menjadi diptych hitam-putih wajah bertopeng.
- Hover "ABOUT": menu tertutup; foto berubah menjadi potret grup hitam-putih di depan mural Perjamuan Terakhir; navigasi tidak berubah.
- Halaman kedua About: "Biography" / "Contact" / biografi lengkap / "hello@elenavanceworks.example" / "917-328-1637" / navigasi bawah yang sama.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (teks terpotong di tepi screenshot dibiarkan terpotong, tidak dilengkapi):

- Navigasi: "COMMERCIAL" / "EDITORIAL" / "EXHIBITIONS" / "FILTER" / "PRESS" / "ABOUT" / "Elena Vance Works"
- Menu klien (hover "COMMERCIAL"): "Baileys" / "Calvin Klein" / "Cesare Paciotti" / "Ciroc" / "Dior" / "Hennessy" / "Herman Miller" / "Jimmy Choo" [terpotong]
- Halaman About: "Biography" / "Contact" / "Elena Vance Works is a New York-based creative director who works across many disciplines and media as an editorial stylist, exhibition and set designer, advertising director, curator and visual brand consultant and book editor." / "His wide-ranging editorial, commercial, publishing and museum projects are linked by a fundamental concern with the cultural role of design and its intersection with the worlds of fine art, fashion, pop culture and broader social trends." / "Frequently working in close collaboration with foremost contemporary artists, photographers, art directors and craftsmen, Elena Vance Works is renowned for the poignancy, wit and insight he brings to all his assignments, from large-scale environmental installations and compelling image-making to consultations on brand identity and renewal." / "His services have been enlisted by a wide range of high-profile clients, including Calvin Klein Home and Fragrance, Herman Miller, Vera Wang, Aerin Lauder, and many of the world's leading design, fashion and art publications. Recently, he has expanded his purview to include curating and exhibition design, with notable projects for the Albright-Knox Art Gallery in Buffalo and the influential New York decorative arts gallery R 20th Century. His first book, TOM HOUSE, for Rizzoli Publications comes out in Spring 2016." / "Born in Manhattan's East Village and educated at New York University, Elena Vance Works joined the editorial staff of Vogue magazine in 1990. He spent six years there before joining Condé Nast's revitalized House & Garden as a senior style editor." / "In the mid 1990s, Elena Vance Works became a key member of the team that conceived and launched Wallpaper, the award-winning, London-based magazine that pioneered an innovative, fully integrated approach to the subjects of art, architecture, design, fashion and travel." / "Today, he continues in his role as Wallpaper's US editor while also serving as a contributing editor to Architectural Digest, Condé Nast Traveler, and T Magazine." / "hello@elenavanceworks.example" / "917-328-1637"

## 8. Animasi

- Spinner loading: lingkaran bersegmen berputar di atas layar hitam (BELUM, r1 — preloader; layar hitam loading bertahan sekitar sepuluh detik sebelum foto muncul).
- Foto hero: foto berbeda pada setiap load (BELUM, r2 — foto kaktus versus foto gurun, perbedaan hanya antar load).
- Foto hero berganti ke foto fullscreen berikutnya saat scroll (BELUM, r3 — instant swap dalam satu load: gurun, lalu kaktus, lalu buku; scroll-linked, tanpa transisi bertahap tertangkap).
- Hover "COMMERCIAL": membuka menu klien dan mengganti foto (BELUM, r4 — menu tanpa slide atau fade; menu dan foto baru muncul sekaligus).
- Hover "ABOUT": menutup menu dan mengganti foto (BELUM, r5 — instant swap; tanpa transisi bertahap tertangkap).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Loading spinner | Segmented circle turning on black | BELUM | tidak tercatat | Preloader; the black loading screen persisted for about ten seconds before the photograph appeared. |
| 2 | Load | Hero photograph | A different photograph on each load | BELUM | tidak tercatat | Cactus photograph versus desert photograph — difference only between loads. |
| 3 | Scroll | Hero photograph | Swaps to the next full-screen photograph | BELUM | tidak tercatat | Instant swap within one load (desert, then cactus, then books); scroll-linked, no gradual transition captured. |
| 4 | Hover | "COMMERCIAL" | Opens a client menu and changes the photograph | BELUM | tidak tercatat | Menu without slide or fade; the menu and new photograph appear at once. |
| 5 | Hover | "ABOUT" | Closes the menu and changes the photograph | BELUM | tidak tercatat | Instant swap; no gradual transition captured. |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- About — https://elenavanceworks.example (internal).
- "Biography" / "Contact" / biografi lengkap (lihat §7) / "hello@elenavanceworks.example" / "917-328-1637" / "COMMERCIAL" / "EDITORIAL" / "EXHIBITIONS" / "FILTER" / "PRESS" / "ABOUT" / "Elena Vance Works".
- Reload akhir About: teks yang identik dengan load pertama About.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (dibuka lewat "ABOUT" di navigasi bawah; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Loading hitam ~10 detik (preloader, BELUM) — TIDAK dibangun sebagai animasi; build langsung menampilkan foto fullscreen settle + §11 ini (r1, BELUM).
- Homepage satu viewport slideshow: scroll tidak membuka seksi baru, melainkan mengganti foto fullscreen — build menampilkan foto fullscreen yang berganti (instant swap) saat scroll, tanpa transisi + §11 ini (r3, BELUM).
- Hover item navigasi juga mengganti foto latar — build menampilkan pergantian foto saat hover "COMMERCIAL"/"ABOUT" sebagai instant swap, tanpa transisi + §11 ini (r4–r5, BELUM).
- Biografi About kedaluwarsa: buku pertama "comes out in Spring 2016" — dikutip apa adanya, tanpa diperbarui + §11 ini.
- Alamat https://elenavanceworks.example mengarah ke https://elenavanceworks.example — redirect situs sendiri, BUKAN substitusi; build memakai domain tujuan redirect + §11 ini.
- Daftar klien pada menu hover "COMMERCIAL" terpotong di tepi bawah (berakhir di "Jimmy Choo") — dibangun persis seperti tertangkap, tanpa dilengkapi + §11 ini.
- Foto berbeda pada setiap load (r2, BELUM) — build menampilkan foto pertama (kaktus di taman) sebagai state settle + §11 ini.
- Tidak ada stand-in berangka di build ini: semua animasi BELUM dan dibangun sebagai state akhir/statis, §8A tetap "tidak tercatat" di semua baris.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Preloader hitam ~10 detik dengan spinner loading bersegmen (r1, BELUM): TIDAK dibangun sebagai animasi; build langsung menampilkan foto fullscreen settle.
- Foto hero berbeda tiap load (r2, BELUM): perbedaan hanya antar load — dibangun satu foto settle.
- Transisi pergantian foto saat scroll (r3, BELUM): instant swap, scroll-linked — dibangun pergantian foto instant tanpa transisi.
- Menu klien + pergantian foto saat hover "COMMERCIAL" (r4, BELUM): muncul sekaligus tanpa slide/fade — dibangun menu yang muncul sekaligus, tanpa animasi.
- Penutupan menu + pergantian foto saat hover "ABOUT" (r5, BELUM): instant swap — dibangun pergantian instant tanpa animasi.
- Isi halaman About di luar yang teramati di §9 — dibangun hanya yang teramati.
- Tidak ada banner cookie/privacy di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 30 Nov 2026 ~09:10 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 301 → 200 (redirect ke https://elenavanceworks.example), 26.898 byte. Cek silang curl parent: Elena Vance Works 200, 26.898 B, 4× — situs hidup.

- CSS dibedah: `style.css` (11.632 B, tanpa satu pun transition/animation), `supersized.css` (1.563 B), `supersized.shutter.css` (4.558 B). JS dibedah: `supersized.3.2.6.min.js` (18.536 B) + config inline di HTML + `supersized.shutter.js` (12.246 B) + blok inline menu (1.601 B).
- Slideshow Supersized 3.2.6, 17 slide. Config inline (menimpa default): `slide_interval: 3000`, `transition: 1` (Fade), `transition_speed: 700`. Default plugin (tidak dipakai): interval 5000, speed 750.
- Font: icomoon / Arial. Warna: #000, #0CF, #808080, #FFF. Tanpa breakpoint, tanpa keyframes.

### Pemetaan §8A (terminal-only untuk baris BELUM — TIDAK masuk §8A)

- **r1 (Load, spinner loading) — terminal-only.** `#supersized-loader` = GIF animasi (`progress.gif`, 60×60), tanpa animasi/durasi CSS. Layar hitam ~10 detik di observasi = waktu muat gambar, bukan durasi animasi terukur.
- **r2 (Load, foto hero berbeda tiap load) — KANDIDAT.** Slideshow autoplay `slide_interval: 3000` + fade `transition_speed: 700` menjelaskan foto berbeda tiap load (posisi autoplay saat load). Ragu-ragu: nilai yang sama juga mekanisme r3 — tidak jelas nilai ini "milik" baris r2 atau r3; r2 sendiri bukan transisi berdurasi, melainkan perbedaan antar load. Status §8A tetap BELUM.
- **r3 (Scroll, foto hero ganti ke foto fullscreen berikut) — TERPETAKAN.** Pergantian slide memakai `transition: 1` (Fade) dengan `transition_speed: 700` ms; autoplay `slide_interval: 3000` ms sebagai konteks. Nilai: **fade 700 ms (0,7 detik), interval autoplay 3.000 ms**. Catatan: tidak ada wheel/scroll handler di kode yang dibedah — pergantian saat scroll kemungkinan bertepatan dengan autoplay 3 detik; tapi fade 700 ms adalah mekanisme pergantian slide apa pun pemicunya. Status §8A tetap BELUM — nilai ini terminal-only.
- **r4 (Hover "COMMERCIAL", menu + ganti foto) — terminal-only.** Menu dibuka via jQuery `.css('display', 'block')` / `'none'` (blok inline) — instant, tanpa durasi. Tidak ada handler hover→ganti foto di kode yang dibedah; perubahan foto saat hover kemungkinan autoplay.
- **r5 (Hover "ABOUT", tutup menu + ganti foto) — terminal-only.** Sama dengan r4: display swap tanpa durasi.
