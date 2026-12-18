# Spesifikasi Replika 1:1 — Sable Goods — https://sablegoods.example

Gabungan No. 1001 (DPS batch 161, Gelombang 33; Awwwards 200-Tambahan-2 #1). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× + scroll penuh + hover 2× + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Sable Goods
- URL: https://sablegoods.example
- Jenis: toko furnitur / desain interior (pendekatan arsitektural).
- Bahasa: Inggris.
- Homepage tanpa headline, tanpa section, tanpa footer — scroll hanya menggeser grid produk.

## 2. Struktur

- Header: "Sable Goods", "Home", jam live, "Port Solano".
- Homepage: grid foto-foto furnitur di latar pucat, tanpa headline.
- Bottom bar (tetap di bawah): "All / Sleep / Live / Eat / Work", "[ + | - ]", "50%".
- Loading screen (muncul di setiap load dan reload): "An architectural approach to design", "Port Solano", "(Loading)", "( 1 0 )".
- Urutan halaman: loading screen — header — grid produk — bottom bar.
- Halaman kedua: Products (https://sablegoods.example).

## 3. Warna

- Latar krem pucat dengan grid samar, teks cokelat tua, foto produk bernuansa cokelat hangat dan krem, kotak cokelat solid saat gambar masih dimuat, dan loading screen cokelat nyaris hitam dengan wordmark krem.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf serif tipis dan elegan untuk wordmark dan nama produk; serif miring untuk pill "Home" dan filter kategori; huruf kecil polos untuk jam dan indikator "50%".
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: wordmark di kiri, pill "Home" di tengah, jam + "Port Solano" di kanan.
- Grid produk memenuhi halaman; produk yang sama berulang beberapa kali di grid.
- Bottom bar satu baris di bawah viewport: filter kategori, kontrol "[ + | - ]", indikator "50%".

## 6. Komponen

- Header: "Sable Goods", "Home", jam "6:59" (load pertama) lalu "7:00", "7:01", "7:02" (load berikutnya), "Port Solano".
- Loading screen: "An architectural approach to design", "Port Solano", "(Loading)", "( 1 0 )".
- Bottom bar: "All / Sleep / Live / Eat / Work", "[ + | - ]", "50%".
- Grid produk: foto-foto furnitur; hover pada sebuah kursi menampilkan label "GroveArmless Chaise".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Sable Goods" / "Home" / "6:59" / "7:00" / "7:01" / "7:02" / "Port Solano"
- Loading screen: "An architectural approach to design" / "Port Solano" / "(Loading)" / "( 1 0 )"
- Bottom bar: "All" / "Sleep" / "Live" / "Eat" / "Work" / "[ + | - ]" / "50%"
- Hover produk: "GroveArmless Chaise"
- Halaman kedua Products: "Products" / "Filter +" / "(w.) (r.)" / "Feed | Grid" / "(34)" (terpotong di tepi atas) / "All Products" / "(01) RowanCocktail Tables" / "(02) GroveLounge Chair" / "(03) GroveArmless Sofa" / "(04) GroveArmless Chaise" / "(05) LarkLounge Chair" / "(06) Morland Dining Table" / "(07) Morland Dining Chair" / "(08) Morland Dining Side Chair" / "(09) Halden Coffee Table" / "(10) Halden Console Table" / "(11) GroveBench" / "(12) GroveBed" / "(13) GroveBedside Table" / "(14) GroveDresser" / "(15) Morland Console Table"

## 8. Animasi

- Jam live berubah menit demi menit dalam satu sesi (Terverifikasi).
- Intro/loading, geser grid saat scroll, label hover produk, dan hover filter "Live" — semuanya BELUM (lihat §8A).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu berjalan | Jam di samping "Port Solano" | Nilai berubah 6:59 → 7:00 → 7:01 → 7:02 antar screenshot dalam satu sesi | Terverifikasi | refresh tiap 5 detik (setInterval 5000 ms — interval baca ulang, bukan durasi perubahan menit) | Format jam:menit 2-digit zona waktu Port Solano; jam dibaca ulang tiap 5 detik |
| 2 | Load halaman | Bentuk cokelat tua dan grid produk | Bentuk membesar dan gambar grid muncul perlahan | BELUM | tidak tercatat | Loading indicator; hanya keadaan sebelum/sesudah yang tertangkap |
| 3 | Scroll | Grid produk | Grid bergeser, bukan menampilkan section baru | BELUM | tidak tercatat | Scroll-driven |
| 4 | Hover pada kursi | Tile produk | Nama "GroveArmless Chaise" muncul di bawah kursor | BELUM | tidak tercatat | Hover tanpa gerak yang tertangkap |
| 5 | Hover pada "Live" | Daftar filter bawah | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Tidak ada perubahan terlihat |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Products (https://sablegoods.example), dicapai lewat navigasi langsung (/products) karena link tertutup: "Products", "Filter +", "(w.) (r.)", "Feed | Grid", "(34)" (terpotong di tepi atas), "All Products", daftar produk "(01)" sampai "(15)" seperti dikutip di §7.
- Halaman kedua dibangun sebagai view terpisah di file `index.html` yang sama (beralih lewat link "Products" di header; "Home" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Homepage tidak punya headline, section, atau footer — scroll hanya menggeser grid produk; produk yang sama berulang beberapa kali di grid.
- Klik tombol menu tidak membuka menu yang terlihat di screenshot; klik link Products dilaporkan tertutup, sehingga halaman kedua dicapai navigasi langsung (/products).
- Loading screen muncul di setiap load dan reload.
- Jam live Terverifikasi dalam satu sesi: 6:59 → 7:00 → 7:01 → 7:02.
- Tidak ada stand-in di build situs ini. Jam live di build memakai interval terukur 5 detik; loading screen ditutup instan tanpa animasi (r2 BELUM); geser grid mengikuti scroll (r3 BELUM, scroll-driven); label hover muncul instan tanpa gerak (r4 BELUM).
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie/privacy yang terlihat di screenshot Sable Goods mana pun.
- Footer — tidak ada di homepage, tidak dibangun.
- Menu (klik tombol menu tidak membuka apa pun yang terlihat) — tidak dibangun.
- Foto produk asli — dibangun sebagai placeholder berlabel [GAMBAR ...].
