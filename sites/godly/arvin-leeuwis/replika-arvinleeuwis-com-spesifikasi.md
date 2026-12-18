# Spesifikasi Replika 1:1 — Tessa Mercer North — https://tessamercernorth.example

Gabungan No. 1066 (DPS batch 174, Godly; 200-Tambahan-2 #66). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh + hover 2x + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Durasi visual tidak diukur di observasi browser; nilai terukur hanya dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md).

## 1. Identitas

- Nama situs: Tessa Mercer North (Studio Tessa Mercer North)
- URL: https://tessamercernorth.example
- Jenis: situs studio / portofolio (daftar proyek).
- Bahasa: Inggris.

## 2. Struktur

- Header: nama studio "Studio Tessa Mercer North" dan tombol "Info" di kiri atas, keduanya bergaya bar seperti bar nama proyek.
- Homepage: daftar nama proyek pada bar horizontal hitam yang panjang, tersebar dalam tiga kolom longgar; beberapa bar diakhiri tanda bintang kecil.
- Tidak ada footer yang ditemukan saat scroll (lihat §11).
- Halaman kedua: RKTIC (https://tessamercernorth.example).
- Urutan halaman: header — daftar bar nama proyek.

## 3. Warna

- Latar homepage abu-abu gelap polos di semua screenshot.
- Bar nama proyek berwarna hitam dengan teks putih.
- Nama studio dan dua tombol kecil di kiri atas memakai gaya bar yang sama (putih di atas hitam).
- Halaman RKTIC: foto gunung bernuansa pucat dan terang di dalam panel pucat besar, dengan heading kapital besar berwarna gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt.md.

## 4. Tipografi

- Nama proyek berupa teks kecil, tebal, putih, campuran huruf besar dan kecil.
- Heading halaman RKTIC berupa huruf kapital besar, tebal, gelap.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt.md.

## 5. Layout

- Bar nama proyek tersebar dalam tiga kolom longgar di atas latar abu-abu gelap.
- Halaman RKTIC: panel pucat besar berisi foto gunung, diikuti heading besar dan daftar lokasi.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "Studio Tessa Mercer North", "Info".
- Daftar proyek homepage: "In Another World", "RKTIC", "Hannan Hussain", "GLOBAL FANDOM", "See You Later", "Oliver Millar", "Spatial Intelligens", "Waterworks", "Eric McNeal", "GREATEST", "Arturistic", "sub", "UNVEIL", "Micaiah Carter", "Audemars Piguet", "adidas Originals", "Kohler x SR_A".
- Hover "RKTIC" mengganti labelnya dengan bar lebar berisi "Exploring human resilience in extreme conditions".
- Halaman kedua RKTIC: "RKTIC • TRANSUIT •", "EXTREME NORMALS.", "HOW GLACIERS CAN BE BUILT BY HAND.", "YOSEMITE [US]", "YELLOWSTONE [US]", "ANTARCTICA [AE]", "NORTH SEA [DE]", "Antarctica", lalu daftar proyek "Hannan Hussain", "GLOBAL FANDOM", "See You Later", "Oliver Millar", "Spatial Intelligens", "Eric McNeal", "Waterworks", "GREATEST".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Homepage: "Studio Tessa Mercer North" / "Info" / "In Another World" / "RKTIC" / "Hannan Hussain" / "GLOBAL FANDOM" / "See You Later" / "Oliver Millar" / "Spatial Intelligens" / "Waterworks" / "Eric McNeal" / "GREATEST" / "Arturistic" / "sub" / "UNVEIL" / "Micaiah Carter" / "Audemars Piguet" / "adidas Originals" / "Kohler x SR_A"
- Tanda bintang kecil ada di ujung kanan beberapa bar: "RKTIC", "Hannan Hussain", "Spatial Intelligens", "sub", "UNVEIL".
- Hover "RKTIC": "Exploring human resilience in extreme conditions"
- Halaman kedua RKTIC: "Studio Tessa Mercer North" / "Info" / "In Another World" / "Exploring human resilience in extreme conditions" / "Info" / "RKTIC • TRANSUIT •" / "EXTREME NORMALS." / "HOW GLACIERS CAN BE BUILT BY HAND." / "YOSEMITE [US]" / "YELLOWSTONE [US]" / "ANTARCTICA [AE]" / "NORTH SEA [DE]" / "Antarctica" / "Hannan Hussain" / "GLOBAL FANDOM" / "See You Later" / "Oliver Millar" / "Spatial Intelligens" / "Eric McNeal" / "Waterworks" / "GREATEST"

## 8. Animasi

- Load / reload: bar nama proyek muncul dari layar abu-abu kosong (BELUM, r1).
- Hover "RKTIC": label berubah menjadi bar deskripsi (BELUM, r2).
- Hover tombol "Info": tidak ada perubahan terlihat (BELUM, r3).
- Scroll daftar homepage: tidak ada perubahan terlihat; halaman tidak bergerak ke konten baru (BELUM, r4).
- Hover visual proyek: tidak ada gambar atau video yang muncul (BELUM, r5).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / reload | Bar nama proyek | Muncul dari layar abu-abu kosong (blank grey → semua bar nama tampil) | BELUM | tidak tercatat | Blank abu-abu → bar nama muncul, tanpa mid-transition; demote parent |
| 2 | Hover | Label "RKTIC" | Label berubah menjadi bar lebar "Exploring human resilience in extreme conditions" | BELUM | tidak tercatat | Hover content swap — dua state statis; demote parent |
| 3 | Hover | Tombol "Info" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | — |
| 4 | Scroll | Daftar homepage | Tidak ada perubahan terlihat; halaman tidak bergerak ke konten baru | BELUM | tidak tercatat | — |
| 5 | Hover | Visual proyek | Tidak ada gambar atau video yang muncul saat hover | BELUM | tidak tercatat | — |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Halaman kedua: RKTIC (https://tessamercernorth.example), teks tercantum di §7.
- Halaman kedua dibangun sebagai view terpisah di file `index.html` yang sama (beralih lewat bar "RKTIC" di homepage; kembali lewat "Studio Tessa Mercer North").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Homepage TIDAK menampilkan gambar atau video proyek di screenshot mana pun: latar tetap abu-abu gelap polos di balik bar nama hitam. Build dibangun apa adanya — tanpa gambar/video proyek di homepage.
- Scroll tidak menemukan footer atau section lanjutan apa pun di homepage; build tidak punya footer.
- Halaman kedua RKTIC menampilkan foto gunung di dalam panel pucat besar; foto itu dibangun sebagai placeholder gambar (lihat laporan-beda).
- Tidak ada stand-in berangka di build ini; semua durasi §8A "tidak tercatat".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie atau privasi yang terlihat di screenshot mana pun.
- Tidak ada gambar/video proyek di homepage yang bisa direplika — tidak ada yang terlihat di screenshot mana pun (lihat §11).
- Footer homepage tidak teramati — tidak dibangun.
