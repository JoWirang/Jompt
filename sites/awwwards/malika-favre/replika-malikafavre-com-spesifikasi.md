# Spesifikasi Replika 1:1 — Cairn Provisions — https://cairnprovisions.example

Gabungan No. 740 (DPS batch 108, Awwwards). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh atas–bawah, hover 2 elemen masing-masing 2×, halaman kedua dibuka lewat link asli. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login ("Login" tidak diklik), tidak ada kontrol cookie yang diklik (tidak ada cookie banner).

## 1. Identitas

- Nama situs: Cairn Provisions
- URL: https://cairnprovisions.example
- Jenis: Toko online + portofolio seniman — edisi seni terbatas/terbuka, karya untuk The Harbor Weekly, Bazaar kurasi, newsletter.
- Bahasa: Inggris.
- Observasi PENUH.

## 2. Struktur

- Banner sale biru terang di atas (marquee berjalan): "Enjoy 20% off all editions with code WINTER20." / "THE WINTER SALE IS OPEN."
- Navigasi putih: mark merah + "SHOP", "WORK", "BAZAAR", "ABOUT", "CONTACT", "Login".
- Hero full-screen: ilustrasi berani biru, hitam, merah, putih + teks hitam besar + tombol pill hitam.
- Section putih: "Limited Editions" / "The Shop" / "DISCOVER".
- Section putih: "Open Editions" / "The Harbor Weekly" / "DISCOVER".
- Section merah: "Portfolio" / "The Work" / "EXPLORE" + foto.
- Section putih Bazaar: "Curated by Cairn Provisions" / "The Bazaar" / "DISCOVER" + kolase produk warna-warni.
- Section newsletter krem pucat: "The Newsletter" + teks + "Enter your email" + "SUBMIT".
- FAQ putih: "Frequently asked questions" + daftar pertanyaan (jawaban collapsed).
- Footer putih: link + "Copyright © 2026 Cairn Provisions ." + "TOP".

## 3. Warna

- Banner sale biru terang dengan teks putih; navigasi putih dengan teks hitam dan mark merah.
- Hero: ilustrasi berani biru, hitam, merah, putih dengan teks hitam besar dan tombol pill hitam.
- Section putih dengan teks hitam besar dan artwork warna-warni; satu section merah dengan teks putih dan foto; section Bazaar putih dengan kolase produk warna-warni; section newsletter krem pucat; footer putih dengan teks hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero hitam besar tebal sans-serif; judul section hitam besar tebal.
- Teks banner sale putih sans-serif.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Banner marquee satu baris penuh di atas; navigasi satu baris di bawahnya (menu kiri, "Login" kanan).
- Hero full-screen satu kolom terpusat.
- Section-section satu kolom dengan judul besar, label kecil, dan tombol "DISCOVER"/"EXPLORE".
- Bazaar: kolase produk; newsletter: teks terpusat + kolom email; FAQ: daftar pertanyaan satu kolom; footer: link-link + copyright.

## 6. Komponen

- Banner sale: "Enjoy 20% off all editions with code WINTER20.", "THE WINTER SALE IS OPEN."
- Navigasi: "SHOP", "WORK", "BAZAAR", "ABOUT", "CONTACT", "Login".
- Dropdown SHOP: "All Limited Editions", "The Harbor Weekly", "Théâtre des Trois Rives", "The Literature Classics", "Collaborations", "Editions by theme ⌄".
- Dropdown WORK: "Women ⌄", "Geometry ⌄", "Society ⌄", "Erotica ⌄", "Travel", "Collaborations".
- Hero: "20% off with code WINTER20", "2026 Winter Sale", "EXPLORE".
- Section: "Limited Editions", "The Shop", "DISCOVER".
- Section: "Open Editions", "The Harbor Weekly", "DISCOVER".
- Section: "Portfolio", "The Work", "EXPLORE".
- Bazaar: "Curated by Cairn Provisions", "The Bazaar", "DISCOVER".
- Newsletter: "The Newsletter", "Sign up below and get 10% off all editions and books on your first order.", "A little welcome treat.", "Enter your email", "SUBMIT".
- FAQ: "Frequently asked questions", "Shipping & delivery", "Import & taxes", "Returns & exchanges", "Contacting us".
- Footer: "Photogram", "Animations by Mathis Maillard", "Shipping policy", "Returns Policy", "Privacy policy", "Copyright © 2026 Cairn Provisions .", "TOP".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (teks yang terpotong di tepi screenshot ditandai [terpotong] dan TIDAK dilengkapi):

- Banner: "Enjoy 20% off all editions with code WINTER20.", "THE WINTER SALE IS OPEN."
- Navigasi: "SHOP", "WORK", "BAZAAR", "ABOUT", "CONTACT", "Login"
- Hero: "20% off with code WINTER20", "2026 Winter Sale", "EXPLORE"
- Section: "Limited Editions", "The Shop", "DISCOVER"
- Section: "TOP", "Open Editions", "The Harbor Weekly", "DISCOVER"
- Section: "Portfolio", "The Work", "EXPLORE"
- Bazaar: "Curated by Cairn Provisions", "The Bazaar", "DISCOVER"
- Newsletter: "The Newsletter", "Sign up below and get 10% off all editions and books on your first order.", "A little welcome treat.", "Enter your email", "SUBMIT"
- FAQ: "Frequently asked questions", "Shipping & delivery", "Import & taxes", "Returns & exchanges", "Contacting us" — jawaban collapsed, tidak terlihat di screenshot.
- Footer: "Photogram", "Animations by Mathis Maillard", "Shipping policy", "Returns Policy", "Privacy policy", "Copyright © 2026 Cairn Provisions .", "TOP"

## 8. Animasi

- Banner sale: teks berjalan sideways ke kiri, frasa sama di posisi horizontal berbeda di screenshot berurutan (Terverifikasi — marquee).
- Dropdown SHOP: panel putih muncul instant (BELUM).
- Dropdown WORK: panel putih muncul instant (BELUM).
- Navigasi: banner sale menjauh saat scroll sementara nav putih tetap di atas (BELUM — sticky header).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis | Banner sale biru di atas | Teks marquee berjalan sideways ke kiri; frasa sama di posisi horizontal berbeda | Terverifikasi | 30 detik per siklus | FILL dari inspeksi terminal: `data-scrolling-speed="30"` + `--animation-speed: 30s` — nilai TERUKUR, bukan stand-in |
| 2 | Hover | Dropdown SHOP | Panel putih muncul instant | BELUM | tidak tercatat | Panel muncul instant |
| 3 | Hover | Dropdown WORK | Panel putih muncul instant | BELUM | tidak tercatat | Panel muncul instant |
| 4 | Scroll | Bar navigasi | Banner sale menjauh, nav putih tetap di atas | BELUM | tidak tercatat | Sticky header |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

About, "The artist", https://cairnprovisions.example dibuka lewat link "ABOUT". Copy kunci dari screenshot:

- "Cairn Provisions"
- "I am a French artist based in Marisol. My bold, minimal style always springs from a strong" [terpotong]
- Halaman kedua dibangun sebagai view di file yang sama.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- §8A r1 (marquee banner sale, 30 detik per siklus) adalah nilai TERUKUR dari inspeksi terminal (`data-scrolling-speed="30"` + `--animation-speed: 30s`) — BUKAN stand-in lagi; stand-in 30 detik dari catatan parent (preseden 679 Quo) terkonfirmasi menjadi nilai terukur dan dihapus dari daftar stand-in.
- Tidak ada stand-in lain di build situs ini.
- Pop-up newsletter muncul setelah hover SHOP pertama dan ditutup pakai close-nya sendiri (bukan kontrol cookie) — lihat §12.
- "Login" tidak diklik. Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Pop-up newsletter — TIDAK dibangun. Teks yang terlihat di screenshot: "Get 10% off on your first order!", "Stay in the loop by signing up below and get 10% off your first order. A little welcome treat.", "Enter your email", "SUBMIT". Pop-up muncul setelah hover SHOP pertama dan ditutup pakai close-nya sendiri (bukan kontrol cookie).
- Jawaban FAQ — collapsed, tidak terlihat, tidak dibangun; hanya pertanyaan yang dibangun.
- Tidak ada cookie banner, dialog, atau strip yang terlihat di screenshot Cairn Provisions.
- "Login" — tidak diklik, halaman login tidak dibuka.
- Kalimat halaman The artist terpotong di screenshot ("...always springs from a strong") — dikutip verbatim sampai titik terpotongnya, tidak dilengkapi.
