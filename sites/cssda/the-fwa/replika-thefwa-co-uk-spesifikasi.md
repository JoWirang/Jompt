# Spesifikasi Replika 1:1 — The HCT — https://harborcrafttwo.example

Gabungan No. 625 (DPS batch 85, CSSDA; DPS #425). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload menampilkan wallpaper yang sama), tidak bisa scroll (satu wallpaper layar penuh), hover 2×, halaman kedua INDEX (overlay di URL yang sama, tanpa navigasi). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner terlihat.

## 1. Identitas

- Nama situs: Harbor Craft Two
- URL: https://harborcrafttwo.example — redirect (browser) ke https://harborcrafttwo.example (wallpaper № 028)
- Jenis: galeri wallpaper satu layar penuh + overlay INDEX (internal), satu halaman.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Satu wallpaper layar penuh mengisi seluruh viewport.
- Pita diagonal kiri atas, navigasi kanan atas, tombol play di tengah, judul/kredit di bawah.
- Overlay INDEX hitam layar penuh di atas wallpaper (dibuka dari nav, URL tetap sama).
- Tidak ada konten di bawah fold.
- Urutan halaman: pita — navigasi — tombol play — artwork wallpaper — judul/kredit bawah; overlay INDEX menutupi semuanya saat dibuka.

## 3. Warna

- Artwork abu-abu hijau redup dengan rambut hijau terang dan garis merah-putih.
- Teks overlay putih — sans-serif tebal sangat besar untuk judul, dan mono gaya mesin ketik abu-abu kecil untuk navigasi dan kredit.
- Pita biru di kiri atas.
- "SEE THE BOOK ↗" merah/oranye.
- Logo "HCT" emas tiga dimensi tergeletak di lantai di tengah bawah artwork.
- Overlay INDEX berlatar hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul "LICHEN HCT TRAIL" memakai huruf sans-serif tebal putih sangat besar, kiri bawah.
- Navigasi dan kredit memakai huruf mono gaya mesin ketik putih/abu-abu kecil, kapital.
- "028" di pita memakai huruf mono mesin ketik putih.
- Label tile INDEX memakai huruf kecil dengan warna bervariasi (biru gelap, merah, kuning) per grup baris.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Wallpaper satu layar penuh, tidak bisa di-scroll.
- Pita diagonal miring di kiri atas.
- Navigasi satu baris di kanan atas.
- Tombol play outline melingkar di tengah, di atas pistol dalam artwork.
- Judul kiri bawah, kredit kanan bawah.
- Overlay INDEX: header di atas, grid thumbnail 7 kolom, bisa di-scroll ke semua 100 tile.

## 6. Komponen

- Pita diagonal biru kiri atas, miring: logo "HCT" putih, dengan "TOP 100" dan "028" putih mono mesin ketik di bawahnya.
- Navigasi kanan atas, kapital mono mesin ketik putih kecil: "THE HCT — TOP 100 Harbor Craft Two", "✶", "SEE THE BOOK ↗" (merah/oranye), "ABOUT", "INDEX", "SOUND ON", "FIT", "NEXT ↦".
- Tengah: tombol outline melingkar dengan segitiga play putih "▶" di atas pistol dalam artwork.
- Kiri bawah: "LICHEN HCT TRAIL" (H1) / "2005" dan "COPY LINK" (mono abu-abu kecil, di bawah judul).
- Kanan bawah: "ROWAN | CANADA" (mono abu-abu kecil).
- Artwork wallpaper: ilustrasi gaya anime — gadis berambut hijau terang panjang, atasan garis merah-putih, berjongkok memegang pistol hitam, dengan background abu-abu hijau; logo "HCT" emas tiga dimensi tergeletak di lantai di tengah bawah.
- Overlay INDEX: header mono putih kecil "THE HCT — TOP 100 Harbor Craft Two · INDEX" / "· SEEN 0 OF 100" (kiri) dan "CLOSE ✕" (kanan); grid thumbnail wallpaper 7 kolom, masing-masing label kecil di sudut kiri atas ("№ 001", "№ 002", …) dan kotak merah dengan "★" putih di sudut kanan atas pada tile Editors' Pick; warna label bervariasi (biru gelap, merah, kuning) per grup baris; tile № 001–042 terlihat di tampilan pertama; setelah scroll di dalam grid, tile № 043–091 terlihat (baris bawah terpotong di tepi viewport).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Pita: "HCT" / "TOP 100" / "028"
- Navigasi: "THE HCT — TOP 100 Harbor Craft Two" / "✶" / "SEE THE BOOK ↗" / "ABOUT" / "INDEX" / "SOUND ON" / "FIT" / "NEXT ↦"
- Tombol tengah: "▶"
- H1: "LICHEN HCT TRAIL"
- Kiri bawah: "2005" / "COPY LINK"
- Kanan bawah: "ROWAN | CANADA"
- Judul halaman setelah reload: "Rowan | LICHEN HCT TRAIL — The HCT Top 100"
- Overlay INDEX: "THE HCT — TOP 100 Harbor Craft Two · INDEX" / "· SEEN 0 OF 100" / "CLOSE ✕"
- Label tile: "№ 001" sampai "№ 100" (pola penomoran; hanya judul tile № 066 yang terlihat — lihat §9)
- Judul tile № 066: "STITCHFIELD / 2007 · JAYEMVEE | USA"

## 8. Animasi

- Gambar wallpaper perlahan zoom dan pan (efek Ken Burns): antar screenshot framing-nya berubah dari figur penuh dengan pistol di tengah, ke crop lebih dekat dengan wajah gadis di tepi atas, dan kembali ke figur penuh. Navigasi dan judul tidak bergerak.
- Hover 1 — "NEXT ↦": tidak ada perubahan terlihat di screenshot — teks tetap mono putih/abu-abu; hanya kursor berubah jadi pointer.
- Hover 2 — "INDEX": tidak ada perubahan terlihat di screenshot — teks tetap mono putih; hanya kursor berubah jadi pointer.
- Overlay INDEX membuka tanpa slide/fade teramati.
- Tombol play ▶ dan SOUND ON tidak diaktifkan — statis.

### 8A. Daftar per-animasi

1. Load — wallpaper — Ken Burns zoom/pan — Terverifikasi — enter 2,2 detik cubic-bezier(.16,1,.3,1) + drift 42 detik linear delay 2,2 detik — Framing berubah antar screenshot; keyframe utama hanya scale (enter scale 1.045→1.012, drift scale 1.012→1.045); "pan" (translate) hanya ada di tdrift thumbnail (terminal-only, nilai acak via JS)
2. Hover — nav — "NEXT ↦" — BELUM — tidak tercatat — Tanpa perubahan terlihat
3. Hover — nav — "INDEX" — BELUM — tidak tercatat — Tanpa perubahan terlihat
4. Klik — nav — overlay INDEX — BELUM — tidak tercatat — Buka tanpa slide/fade teramati

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- INDEX — overlay internal; URL sama https://harborcrafttwo.example halaman tidak bernavigasi.
- Overlay hitam layar penuh di atas wallpaper. Header, mono putih kecil: "THE HCT — TOP 100 Harbor Craft Two · INDEX" / "· SEEN 0 OF 100" (kiri) dan "CLOSE ✕" (kanan).
- Grid thumbnail wallpaper, 7 kolom, masing-masing label kecil di sudut kiri atas ("№ 001", "№ 002", …) dan kotak merah dengan "★" putih di sudut kanan atas pada tile Editors' Pick. Warna label bervariasi (biru gelap, merah, kuning) per grup baris. Tile № 001–042 terlihat di tampilan pertama; setelah scroll di dalam grid, tile № 043–091 terlihat (baris bawah terpotong di tepi viewport). Grid bisa di-scroll ke semua 100 tile, tapi judul tile TIDAK terlihat di screenshot kecuali pada satu tile yang kursornya di atas: "STITCHFIELD / 2007 · JAYEMVEE | USA" (tile № 066), ditampilkan di bawah tile itu. Wallpaper saat ini, № 028 "LICHEN HCT TRAIL", ada di antara tile-tile itu. Tidak ada judul tile lain yang dikutip, karena tidak terlihat di screenshot.
- Overlay INDEX ini dibangun di build sebagai view kedua di file index.html yang sama (klik "INDEX" membuka overlay; "CLOSE ✕" menutupnya).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Redirect: URL https://harborcrafttwo.example redirect (browser) ke https://harborcrafttwo.example (wallpaper № 028). Perbedaan penomoran: ribbon "028" sementara URL-nya /w/37 — keduanya dicatat apa adanya. Catatan inspeksi terminal: curl -L TIDAK menemukan redirect HTTP (final URL tetap https://harborcrafttwo.example judul halaman "The HCT — Top 100 Harbor Craft Two of All Time", wallpaper yang tampil di HTML statis "№ 000 · Unlocked"); navigasi ke /w/37 tampaknya terjadi via JS setelah load, bukan redirect HTTP.
- Ken Burns (§8A baris 1, Terverifikasi): nilai TERUKUR dari inspeksi terminal — enter 2,2 detik cubic-bezier(.16,1,.3,1) + drift 42 detik linear delay 2,2 detik — build memakai nilai terukur ini langsung; TIDAK ada stand-in untuk situs ini.
- Tombol play ▶ dan SOUND ON tidak diaktifkan saat observasi — keduanya dibangun statis, tanpa suara dan tanpa pemutaran.
- Judul tile № 066 "STITCHFIELD / 2007 · JAYEMVEE | USA" tampil saat kursor di atas tile itu — build menampilkannya saat tile № 066 di-hover.
- "SEEN 0 OF 100" dibangun apa adanya sebagai teks statis.
- Warna label tile INDEX bervariasi (biru gelap, merah, kuning) per grup baris — penugasan warna ke tiap grup baris tidak tercatat di observasi, build memakai siklus ketiga warna itu per grup baris sebagai pendekatan terdekat.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Judul tile INDEX selain № 066 — tidak terlihat di screenshot — tidak dibangun; hanya label nomor "№ 001" sampai "№ 100" yang dibangun.
- Tile Editors' Pick yang mana saja — tidak tercatat per tile di observasi — kotak merah "★" tidak dibangun pada tile mana pun.
- Wallpaper "№ 000 · Unlocked" dari HTML statis (inspeksi terminal) — bukan yang teramati di browser — tidak dibangun; yang dibangun adalah wallpaper № 028 "LICHEN HCT TRAIL" seperti teramati.
- Tidak ada teks yang terpotong di situs ini — semua teks terlihat sepenuhnya terbaca.
- Tidak ada banner cookie/privacy di situs ini.
