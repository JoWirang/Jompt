# Spesifikasi Replika 1:1 — syncharbor22.example — https://syncharbor22.example

Gabungan No. 601 (DPS batch 81, CSSDA; DPS #401). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner/modal di situs ini. Tidak ada halaman kedua internal.

## 1. Identitas

- Nama situs: syncharbor22.example
- URL: https://syncharbor22.example
- Jenis: situs satu halaman — taman berkabut interaktif di balik kaca (creative developer), satu layar taman + kontrol taman + tombol suara.
- Bahasa: Inggris (label kontrol taman).
- Tidak ada login gate atau age gate; tidak ada cookie banner/modal.

## 2. Struktur

- Layar hitam + garis titik tipis saat load, lalu taman muncul.
- Panel taman berkabut di tengah (gambar taman berkabut; kata kursif tipis tampaknya "SyncHarbor 22" — tidak terbaca).
- 4 kontrol taman bulat kanan atas.
- Dial dalam cincin titik-titik.
- Tombol suara kiri bawah.
- Tidak ada footer (End) — scroll sampai bawah tidak menampilkan footer.
- Tidak ada halaman kedua internal (hanya X, Instagram, email — eksternal, tidak diobservasi, hanya didokumentasikan).
- Urutan halaman: load — taman tengah — kontrol kanan atas — tombol suara kiri bawah.

## 3. Warna

- Hitam (layar load), putih dan abu-abu terang (kabut), hijau pucat dan biru pucat (bunga blur di balik kabut), gelap (panel hover).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Kata kursif tipis di tengah taman (tampaknya "SyncHarbor 22" — tidak terbaca).
- Label kontrol memakai huruf sans-serif kecil kapital.
- Angka dial memakai huruf mono kecil.
- Teks sudut kiri atas + kanan bawah kecil/berbintik, tidak terbaca.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar penuh, panel taman berkabut di tengah.
- Kontrol taman bulat di kanan atas.
- Dial dalam cincin titik-titik.
- Tombol suara di kiri bawah.
- Panel gelap muncul saat hover dial.

## 6. Komponen

- Loader: layar hitam + garis titik tipis, lalu taman muncul.
- Panel taman: gambar taman berkabut di tengah; kaca buram, bunga blur + tetesan di balik kabut, garis diagonal jernih.
- Kontrol taman bulat kanan atas: "FROSTING", "WIND", "SUN", "GARDEN".
- Dial: angka "75" dalam cincin titik-titik (terbaca "49" di load pertama, "75" kemudian).
- Tombol suara kiri bawah: "AMBIENCE OFF" (hover tanpa perubahan).
- Panel hover dial (gelap): "MIST" 75, "WIND" 25, "SUN" OFF, "NOCTURNE" 95 (heading panel TIDAK terbaca).
- Hover "Mist" → tidak ada perubahan lebih lanjut.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Kontrol taman: "FROSTING" / "WIND" / "SUN" / "GARDEN"
- Dial: "75" (load pertama: "49")
- Tombol suara: "AMBIENCE OFF"
- Panel hover dial: "MIST" 75 / "WIND" 25 / "SUN" OFF / "NOCTURNE" 95
- Kata kursif tipis di tengah taman tampaknya "SyncHarbor 22" — tidak terbaca, lihat §12.
- Teks sudut kiri atas + kanan bawah kecil/berbintik — tidak terbaca, lihat §12.

## 8. Animasi

- Load: layar hitam + garis titik tipis, lalu taman muncul.
- Scroll: panel taman berkabut di tengah mengecil selangkah demi selangkah; tidak ada footer (End); Home mengembalikan.
- Hover dial kontrol taman → panel gelap muncul (buka tanpa slide/fade).
- Hover "AMBIENCE OFF" → tanpa perubahan.
- Hover "Mist" → tidak ada perubahan lebih lanjut.
- Kabut melayang / wipe diagonal tidak tertangkap dua state.
- Nilai dial 49 → 75 antar load (konten beda antar load).
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat"; r2 hanya KANDIDAT terminal-only, bukan fill.

### 8A. Daftar per-animasi

1. Load — layar hitam + garis titik, lalu taman muncul — BELUM — tidak tercatat — Layar hitam + garis titik tipis saat load
2. Scroll — panel taman mengecil — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: tidak ada animation-timeline/scroll-timeline di CSS; penyusutan panel saat scroll digerakkan JS; nilai CSS terdekat (kartu kaca masuk/keluar .26s/.17s dan entrance dk-in .38s) adalah animasi buka/tutup kartu, bukan shrink saat scroll
3. Kabut melayang / wipe diagonal — BELUM — tidak tercatat — Tidak tertangkap dua state
4. Hover dial → panel mengembang — BELUM — tidak tercatat — Buka tanpa slide/fade
5. Hover AMBIENCE OFF — BELUM — tidak tercatat — Tanpa perubahan
6. Hover Mist — BELUM — tidak tercatat — Tanpa perubahan lebih lanjut
7. Nilai dial 49→75 antar load — BELUM — tidak tercatat — Konten beda antar load

Terverifikasi: 1 animasi. BELUM: 6 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua internal.
- Hanya tautan eksternal X, Instagram, dan email — tidak diobservasi, hanya didokumentasikan; tidak dibangun sebagai halaman.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Nilai dial 49 (load pertama) / 75 (kemudian) — catat dua-duanya, jangan direkonsiliasi; build tampilkan 75 (bacaan terakhir) dengan catatan ini.
- Panel hover: MIST/WIND/SUN/NOCTURNE = 75/25/OFF/95 (heading panel tidak terbaca → §12).
- Tidak ada H1 visual — tengah halaman adalah gambar; kata kursif tipis tampaknya "SyncHarbor 22" — tidak terbaca. H1 semantik di HTML (dari inspeksi terminal) berbunyi "SyncHarbor 22 fm, creative developer" — dicatat apa adanya; build memakai kata kursif "SyncHarbor 22" sebagai teks tengah yang tidak terbaca, bukan sebagai H1.
- Tombol suara "AMBIENCE OFF" — suara tidak diaktifkan; build tidak memutar suara apa pun.
- Scroll: panel mengecil selangkah demi selangkah — bangun sebagai shrink terkait scroll (JS scroll-linked, tanpa durasi).
- Hover dial → panel gelap: di build diimplementasikan sebagai tampil/sembunyi instan (tanpa slide/fade), sesuai §8A baris 4 (BELUM).
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Heading panel hover dial — TIDAK terbaca → tidak dibangun (hanya baris MIST/WIND/SUN/NOCTURNE + nilainya).
- Teks sudut kiri atas + kanan bawah kecil/berbintik — TIDAK terbaca → tidak dibangun.
- Kata kursif tipis di tengah taman (tampaknya "SyncHarbor 22") — tidak terbaca pasti → tidak dibangun sebagai teks pasti; build memakai placeholder gambar taman dengan label.
- Footer — tidak ada di situs ini (End tidak menampilkan footer) → tidak dibangun.
- Tidak ada cookie banner/modal di situs ini → tidak dibangun.
- Halaman kedua internal — tidak ada → tidak dibangun; tautan eksternal X, Instagram, email hanya didokumentasikan.
