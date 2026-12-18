# Spesifikasi Replika 1:1 — Clearway — https://clearway.example

Gabungan No. 721 (DPS batch 105, Awwwards; DPS 300-Tambahan #21). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 3× (load pertama dan reload; load 2 dan 3 identik setelah settle), scroll atas-bawah, hover 2×, halaman kedua di URL yang sama (klik "Start exploring"). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login yang diklik. Tidak ada cookie banner, pop-up, atau modal terlihat.

## 1. Identitas

- Nama situs: Clearway
- URL: https://clearway.example
- Jenis: situs pameran / art prize — satu tampilan tetap full-screen, tanpa konten scroll.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Satu tampilan tetap full-screen, tidak ada konten scroll: wordmark kecil kiri atas, kubah berkisi bundar besar di tengah, judul utama sangat besar di tengah, tombol pill putih di tengah bawah, teks kecil di bawah tombol.
- Header kiri atas: "Clearway" dan "GALERIE SOLEN".
- Judul utama: "20" "Art Clearway" "25" — angka pertama dan terakhir lebih kecil dari kata tengah.
- Tombol: "Start exploring" — pill putih dengan teks biru gelap dan tanda berlian kecil di tiap ujung.
- Teks kecil di bawah tombol: "Best enjoyed with sound on".
- Halaman kedua (view di URL yang sama, klik "Start exploring"): "The Clearway Art Prize" + "About the Theme" + "Scroll to know more" — scroll di view ini juga tidak menggerakkan tampilan.
- Urutan halaman: wordmark — kubah — judul "20 Art Clearway 25" — tombol "Start exploring" — "Best enjoyed with sound on".

## 3. Warna

- Latar krem pucat, kubah berkisi warna krem dan abu-abu dengan blok arsitektur pucat dan bayangan lembut, judul dan teks biru gelap, tombol pill putih dengan teks biru gelap.
- Warna dideskripsikan dengan kata-kata saja, described, no hex published; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul utama sangat besar, huruf sans-serif, biru gelap; angka "20" dan "25" lebih kecil dari kata "Art Clearway"; teks kecil di bawah tombol berukuran kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu tampilan tetap full-screen, tidak ada scroll.
- Kubah bundar besar di tengah sebagai latar visual utama.
- Judul sangat besar melintang di tengah, menimpa area kubah.
- Tombol pill putih di tengah bawah, teks kecil di bawahnya.

## 6. Komponen

- Header: "Clearway" / "GALERIE SOLEN" (wordmark dan emblem kecil, kiri atas).
- Judul: "20" / "Art Clearway" / "25".
- Tombol: "Start exploring".
- Teks bawah tombol: "Best enjoyed with sound on".
- Halaman kedua (view, URL sama): "The Clearway Art Prize" / "Art Clearway 25 presented by GALERIE SOLEN in partnership with Clearway, celebrates the vibrant dialogue across the GCC, MENA region, and for the first time Japan. The exhibition invites six visionary artists to explore shadow as both presence and metaphor." / "About the Theme" / "The theme Shadows, curated by Lena Moreau, reflects on the beauty of darkness as a space for contemplation and renewal. Across cultures, shadows reveal the invisible. Within this exhibition, shadow becomes material, metaphor, and memory, a reminder that through shade, we find form, through darkness, we invite discovery, and through the fleeting, we encounter what is timeless." / "Scroll to know more".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "Clearway" / "GALERIE SOLEN" / "20" / "Art Clearway" / "25" / "Start exploring" / "Best enjoyed with sound on"
- Halaman kedua: "The Clearway Art Prize" / "Art Clearway 25 presented by GALERIE SOLEN in partnership with Clearway, celebrates the vibrant dialogue across the GCC, MENA region, and for the first time Japan. The exhibition invites six visionary artists to explore shadow as both presence and metaphor." / "About the Theme" / "The theme Shadows, curated by Lena Moreau, reflects on the beauty of darkness as a space for contemplation and renewal. Across cultures, shadows reveal the invisible. Within this exhibition, shadow becomes material, metaphor, and memory, a reminder that through shade, we find form, through darkness, we invite discovery, and through the fleeting, we encounter what is timeless." / "Scroll to know more"

## 8. Animasi

- Load 1 dimulai hitam lalu settle dengan judul sebagian pudar; load 2 dimulai hanya "Ar" terlihat lalu settle ke judul penuh biru gelap; load 3 settle identik dengan load 2.
- Scroll ke bawah tidak menggerakkan tampilan.
- Hover "Start exploring" 2× — tidak ada perubahan terlihat pada kedua kesempatan.
- Hover judul "Art Clearway" 2× — tidak ada perubahan terlihat pada kedua kesempatan.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Judul hero "20 Art Clearway 25" | Huruf muncul satu demi satu, tertangkap sebagian sebagai "Ar" lalu penuh | Terverifikasi | tidak tercatat | Load 1 berbeda keadaan intro dari load 2/3; load 3 identik dengan load 2 |
| 2 | Load halaman | Seluruh halaman | Layar hitam memudar ke adegan kubah | BELUM | tidak tercatat | Loading — hanya satu keadaan transisi yang teramati, bukan dua keadaan gerak yang terverifikasi |
| 3 | Waktu di halaman | Cahaya dan bayangan kubah | Pergeseran lambat kilau cahaya dan bayangan | BELUM | tidak tercatat | Tidak ada dua keadaan jelas yang tertangkap |
| 4 | Scroll | Homepage | Tidak ada gerakan terlihat | BELUM | tidak tercatat | Tampilan tetap, tidak bergerak saat scroll |
| 5 | Hover "Start exploring" 2× | Tombol "Start exploring" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Tanpa perubahan pada kedua hover |
| 6 | Hover judul "Art Clearway" 2× | Judul "Art Clearway" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Tanpa perubahan pada kedua hover |

Terverifikasi: 1 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Klik "Start exploring", tetap di https://clearway.example (tidak ada alamat baru).
- "The Clearway Art Prize" / "Art Clearway 25 presented by GALERIE SOLEN in partnership with Clearway, celebrates the vibrant dialogue across the GCC, MENA region, and for the first time Japan. The exhibition invites six visionary artists to explore shadow as both presence and metaphor." / "About the Theme" / "The theme Shadows, curated by Lena Moreau, reflects on the beauty of darkness as a space for contemplation and renewal. Across cultures, shadows reveal the invisible. Within this exhibition, shadow becomes material, metaphor, and memory, a reminder that through shade, we find form, through darkness, we invite discovery, and through the fleeting, we encounter what is timeless." / "Scroll to know more".
- Scroll di view ini tidak menggerakkan tampilan.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Start exploring" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Reveal judul (§8A baris 1, Terverifikasi): huruf muncul satu demi satu, tertangkap "Ar" lalu penuh. Durasi TIDAK TERUKUR dari observasi maupun terminal (`.intro-title` opacity 0 tanpa transition; aturan stagger di CSS milik kursor custom, bukan judul; reveal digerakkan JS). STAND-IN build: reveal judul 1,2 detik (preseden 704 r1) — nilai ini hanya stand-in, bukan nilai terukur, dan §8A tetap "tidak tercatat".
- Black fade saat load (§8A baris 2, BELUM): layar hitam di awal load; tidak dibangun sebagai animasi fade terukur — build menampilkan tampilan yang sudah settle; §11.
- Drift cahaya kubah (§8A baris 3, BELUM): tidak ada dua keadaan jelas — tidak dibangun sebagai animasi; kubah dibangun sebagai gambar placeholder statis + §11.
- Scroll (§8A baris 4, BELUM): tampilan tidak bergerak saat scroll — build satu view tetap full-screen tanpa scroll; view kedua juga tidak bergerak saat scroll + §11.
- "Best enjoyed with sound on" (§7): suara TIDAK dibangun — tidak ada elemen audio di build; teks dicatat di §12.
- Halaman kedua (§9): dibangun sebagai view di URL yang sama + §11; teks "Scroll to know more" dibangun apa adanya meski scroll tidak menggerakkan tampilan.
- Tidak ada cookie banner, pop-up, atau modal yang terlihat di situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Suara — "Best enjoyed with sound on" — suara tidak dibangun; tidak ada elemen audio di build.
- Tidak ada banner cookie/privacy di situs ini.
- Animasi loading hitam, drift cahaya kubah, dan hover (baris §8A 2, 3, 5, 6 — BELUM) — tidak ada perubahan gerak yang terverifikasi, tidak dibangun sebagai animasi.
