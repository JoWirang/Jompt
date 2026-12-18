# Spesifikasi Replika 1:1 — Cinder Press 47 (cinderpress47.example)

- Nomor gabungan: 477 (DPS-500 #277)
- Sumber: SiteInspire
- Jenis: Portofolio Creative Studio
- URL: https://cinderpress47.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:35 +03 (Asia/Riyadh, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2×, halaman About dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Cinder Press 47
- Deskripsi: creative studio berbasis di New York, Copenhagen, dan Paris; membantu bisnis, brand, dan institusi menumbuhkan dampaknya lewat desain strategis.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://cinderpress47.example
- Halaman kedua yang dibuka: About — https://cinderpress47.example
- Navigasi hamburger: "Work", "About", "Contact".

## 3. Header & Navigasi

- Header di atas halaman: "Cinder Press 47" hitam di kiri atas, tombol hamburger di kanan atas.
- Klik hamburger menampilkan "Work" / "About" / "Contact" di kanan atas — tampil tanpa gerakan teramati.
- Filter di bawah headline: "Featured" (hitam), "Brand Identity", "Product & Packaging", "Image", "Grid", "List".

## 4. Hero / Cover

- Headline di atas halaman:
  - "We are a creative studio based in New York, Copenhagen, and Paris."
- Tidak ada gambar hero besar: halaman langsung menampilkan grid proyek dua kolom di bawah headline dan filter.

## 5. Bagian Homepage

- Grid dua kolom berisi gambar-gambar proyek besar dengan caption kecil di bawahnya, di atas latar putih dengan tipografi hitam polos.
- Gambar proyek dimuat sangat blur lalu menajam hingga jelas, satu demi satu (staggered) saat load dan saat scroll masuk tampilan — pada kedua kali load, gambar ketiga masih blur sementara dua gambar pertama sudah tajam.

## 6. Daftar Work

- Proyek yang caption-nya terlihat, sesuai urutan di halaman:
  - "NR2889 Victoria's Secret Bare"
  - "NR2957 Hennessy Brand Identity"
  - "NR3022 Moët & Chandon x Pharrell Williams"
  - "NR2975 Victoria's Secret Fragrance Range"
  - "Reinvigorating a Fragrance Range for Today"
  - "Rika Studios Paper NR3333"
  - "The Garment NR3308"
  - "Schedoni Modena NR2943"
- Versi tajam dari gambar-gambar proyek di tengah halaman tidak tertangkap jelas di screenshot pertama; hanya caption di atas yang dicatat.

## 7. Footer

- Footer di bawah grid proyek:
  - "Cinder Press 47 NYC 100 Lafayette St New York NY 10013 USA"
  - "Cinder Press 47 CPH Gammel Kongevej 131B 1850 Frederiksberg C Denmark"
  - "Cinder Press 47 PARIS 69 rue Saint Antoine 75004 Paris France"
  - "hello@cinderpress47.example"
  - "Instagram →"
  - "LinkedIn →"
  - "© 2026 Cinder Press 47 Privacy policy"
  - "Enter your email"
- Hover di atas tautan proyek footer tidak menghasilkan perubahan yang terlihat di screenshot.

## 8. Animasi & Interaksi

- Gambar proyek dimuat blur lalu menajam (blur-to-sharp), staggered satu demi satu, saat load dan saat scroll masuk tampilan. Efek ini bukan filter blur: situs memakai placeholder gambar resolusi sangat rendah (LQIP) yang direntangkan, lalu gambar tajam masuk lewat crossfade opacity.
- Saat navigasi ke About, halaman tertutup hitam selama beberapa detik sebelum teks putih muncul (transisi wipe/fade hitam antar halaman).
- Klik hamburger menampilkan menu "Work" / "About" / "Contact" — tampil tanpa gerakan teramati.
- Hover di atas tautan footer tidak menghasilkan perubahan yang terlihat.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Gambar proyek blur-to-sharp (LQIP + crossfade) | Load/scroll, grid proyek | Terverifikasi | 350 ms, ease-out |
| 2 | Transisi halaman About: wipe/fade hitam | Navigasi ke About | Terverifikasi | 1000 ms, cubic-bezier(0.45,0,0.55,1) |
| 3 | Menu hamburger menampilkan Work / About / Contact | Klik hamburger | BELUM TERAMATI | tidak tercatat |
| 4 | Hover tautan footer | Hover, footer | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 2. Belum teramati: 2 (No. 3, 4).

## 9. Warna & Tipografi

- Latar homepage putih; teks hitam; tipografi sans-serif polos.
- Halaman About berlatar hitam dengan teks putih/abu-abu.
- Palet praktis hitam/putih/abu-abu; tidak ada warna aksen yang teramati.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — About

- URL: https://cinderpress47.example
- Halaman About berlatar hitam dengan teks putih/abu-abu:
  - "Cinder Press 47 is a creative studio based in New York, Paris, and Copenhagen."
  - "We help ambitious businesses, brands, and institutions grow their impact through strategic design."
  - "We are experts at identifying and highlighting the unique qualities of a brand. From this foundation, our multidisciplinary team works as one to create powerful stories across mediums."
  - "Leadership"
  - "Jacob Wildschiødtz Executive Creative Director, Co-Founder"
  - "Rana Kardestuncer Managing Director"
  - "Troels Faber Design Director, Co-Founder"
  - "Elina Asanti Creative Director"
- Baris-baris Leadership ditandai "+" (expandable) — dibangun sebagai baris; isi di bawah baris Leadership tidak terbaca secara legibel di screenshot dan tidak dilengkapi.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Semua gambar proyek direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).
- Transisi hitam antar halaman dibangun sebagai wipe/fade hitam (terverifikasi, 1000 ms).
- Tidak ada pesan error saat pemuatan; kedua kali muat identik.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Daftar Services/Clients di halaman About di bawah baris Leadership tidak tertangkap secara legibel — tidak dilengkapi.
- Urutan kota berbeda antara homepage ("New York, Copenhagen, and Paris") dan halaman About ("New York, Paris, and Copenhagen") — keduanya dicatat apa adanya sesuai tampilannya, tidak diseragamkan.
- Tidak ada banner cookie/consent yang terlihat di homepage maupun halaman About.
- Blur-to-sharp bukan filter blur: tidak ada `filter: blur(...)` di CSS maupun bundle JS situs; yang ada adalah placeholder JPEG resolusi sangat rendah (LQIP, 240 data-URI base64 di page-data) yang digantikan gambar tajam lewat crossfade opacity 350 ms — durasi blur-nya sendiri tidak tercatat karena bukan animasi dengan nilai waktu.
- Hamburger: kandidat transisi di CSS hanya `transform` 100–200 ms ease-out, tetapi pemetaan 1:1 ke elemen menu tidak tercatat — §8A No. 3 tetap "tidak tercatat".
