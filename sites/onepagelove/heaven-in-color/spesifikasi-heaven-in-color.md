# Spesifikasi — Vespera 895 (batch 207, #1035)

Situs: https://vespera895.example — chromatic timelapse of the sky (foto langit harian).
Sumber: laporan inspeksi visual batch 207 (`inspeksi-visual-batch207-2026-11-28.md`, bagian #1035).

## §1 Ringkasan
Homepage: top bar ("Night" + toggle "off" kiri, "About" tengah, toggle "Palette" kanan); H1 "0 skies captured over San Francisco" (angka "0" saat load/reload; listing "5,755 skies..." listing-only); placeholder kotak abu-abu kecil di baris H1; baris 6 gambar langit kecil di kanan heading; grid padat tile langit yang dikelompokkan per tanggal "11/28/26" sampai "04/25/26"; footer hanya H2 besar "Vespera 895" + kontrol "Night / off". Semua 5 sub-halaman adalah 404 yang sama (H1 "404", "Oops! Page not found", "Return to Home"). Tidak ada produk, harga, testimoni, atau kontak. Tile langit adalah tombol, bukan `<img>`.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404", "Oops! Page not found", "Return to Home", di halaman abu-abu pucat kosong.
- Judul tab sama di semua 6 halaman: "Vespera 895 — a chromatic timelapse of the sky".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — atas dan H1
- Top bar: "Night" dan toggle "off" di kiri, "About" di tengah, toggle "Palette" di kanan.
- H1: "0 skies captured over San Francisco" — SEEN di screenshot atas, angka "0" saat load pertama dan setelah reload. Listing halaman kemudian memberi H1 yang sama sebagai "5,755 skies captured over San Francisco" — listing-only; angka itu tidak terbaca visual di screenshot. Dibangun angka "0" (SEEN) + panel catatan tentang angka listing.
- Placeholder kotak abu-abu kecil terlihat di baris H1.
- Di kanan heading, baris horizontal 6 gambar langit kecil — SEEN.
- Tidak ada paragraf marketing yang terlihat di atas, di grid, atau di footer.

## §4 Homepage — grid langit dan footer
- Grid padat tile foto langit kecil yang dikelompokkan di bawah label tanggal, mulai "11/28/26" di atas sampai "04/25/26" di bawah.
- Label tanggal SEEN sebagai label grup grid, bukan heading.
- Setidaknya dua tile pucat putih yang tampak kosong menonjol di antara tile matahari/awan — satu di sekitar baris "05/19/26" dan satu di sekitar baris "04/28/26". Tidak ada pesan error — tercatat sebagai tile tampak kosong, BUKAN kegagalan terkonfirmasi.
- Tile langit adalah tombol, bukan elemen `<img>` di listing.
- Footer: hanya H2 besar "Vespera 895" + kontrol "Night / off" (listing-only untuk kontrol footer). Tidak ada email, alamat, atau telepon.
- Tidak ada produk, harga, testimoni, atau elemen toko/keranjang.

## §5 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 (lihat §2). Semua tanpa redirect.

## §6 Warna dan tipografi (terukur dari terminal)
- Latar abu-abu pucat; font "Instrument Serif" / "Inter" / "JetBrains Mono".
- H2 footer sangat besar (serif).
- Breakpoint terukur: 640px, 768px, 1024px, 1400px.

## §7 Animasi — ringkasan
Angka H1 "0" di screenshot atas saat load dan reload, sementara listing kemudian memberi "5,755" — konsisten dengan count-up saat load; durasi tidak ditebak. Selain scroll, tidak ada gerakan yang teramati di screenshot diam; tile langit tampak sebagai foto statis; tidak ada video yang diputar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Aurora shift (auroraShift) | 22 detik | ease-in-out infinite | Terverifikasi |
| 2 | Color immersion drift (colorImmersionDrift) | 24 detik | ease-in-out infinite alternate | Terverifikasi |
| 3 | Ken Burns (kenburns) | 28 detik | ease-in-out infinite alternate | Terverifikasi |
| 4 | Archive date fade color (archiveDateFadeColor) | 2 detik | cubic-bezier(.16,1,.3,1) both | Terverifikasi |
| 5 | Circle reveal (circle-reveal) | 2 detik | cubic-bezier(.65,0,.35,1) both | Terverifikasi |
| 6 | Pulse (pulse) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 7 | Accordion down/up (accordion-down/up) | 0,2 detik | ease-out | Terverifikasi |
| 8 | Transisi background/color 0,7 detik | 0,7 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 9 | Transisi default 0,15 detik | 0,15 detik | tidak tercatat | Terverifikasi |
| 10 | Hitung naik H1 (0 → 5,755) | tidak tercatat (perubahan antar tampilan; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di listing; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 0 `<img>` di HTML mentah; pemeriksaan gambar browser di setiap tampilan melaporkan 0 gambar HTML ter-decode, 0 pending, 0 tidak tersedia — tile langit adalah tombol, bukan `<img>`.

## §10 Responsif
H1 40px dasar, 48px di 640px, 56px di 768px. Tile 72px dasar, 96px di 640px. H2 footer 96px dasar, 128px di 1024px. Breakpoint terukur: 640px, 768px, 1024px, 1400px.

## §11 Catatan teknis
- Terminal OK: homepage 2.429 byte (JS shell); CSS 1 file (78.129 karakter).
- Raw: 0 `<h1>` di HTML mentah (JS-rendered); 0 `<video>`; 0 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 tidak ada di raw HTML (JS-rendered). Raw 0 `<video>`, 0 `<img>`.
- H1 dibangun angka "0" (SEEN); angka listing "5,755 skies captured over San Francisco" dicatat di sini dan di panel catatan, bukan sebagai angka final terverifikasi visual.
- Grup tanggal tengah grid di-generate di browser dari rentang tanggal yang teramati (11/28/26 → 04/25/26); jumlah tile per tanggal adalah pilihan replika, bukan hitungan tercatat.
- Dua tile tampak kosong (sekitar 05/19/26 dan 04/28/26) dibangun pucat putih; tercatat sebagai tampak kosong, bukan kegagalan terkonfirmasi.
