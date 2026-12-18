# Spesifikasi Replika 1:1 — VantageGrid Lab — https://vantagegridlab.example

Gabungan No. 922 (DPS batch 145, OnePageLove; DPS #722). Diobservasi live 29 Nov 2026 ~15:03–15:23 Makkah, browser cloud Environment 1, desktop (1919×998), homepage dimuat 2×, scroll atas-bawah-kembali, hover 2×, halaman kedua Privacy Policy (internal), reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner, strip, atau modal di homepage; Privacy Policy menyatakan cookie minimal dipakai, tanpa consent UI terlihat.

## 1. Identitas

- Nama situs: VantageGrid Lab
- URL: https://vantagegridlab.example
- Jenis: layanan AI mengubah foto menjadi kartun (cartoon portraits, order per foto).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Header: logo "VantageGrid Lab" + pill hitam "Transform photos" (sticky).
- Hero: headline, subhead, "166 photos transformed" + avatar row, strip enam gambar kartun.
- Kartu upload: instruksi drag-and-drop, "Choose a style" (empat thumbnail), tombol "Order images" DISABLED (abu-abu), catatan donasi CO₂.
- "Examples 👇" — grid potret kartun.
- FAQ (pertanyaan + fragmen jawaban yang sebagian terlihat).
- "Join happy users who've received their cartoons ✨" + testimoni + pill "Transform your photos".
- Footer: giant wordmark "VantageGrid Lab", "© 2026 DCNY, Inc.", "Terms of Service", "Privacy Policy", pill hitam fixed "Made by DCNY" di kanan bawah.
- Halaman kedua Privacy Policy (internal, dibangun sebagai view kedua).
- Urutan halaman: header — hero — kartu upload — Examples — FAQ — ajakan + testimoni — footer.

## 3. Warna

- Latar putih, tombol pill hitam, kartu abu-abu pucat, judul sans tebal membulat.
- Tombol "Order images" abu-abu (disabled).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul besar sans tebal membulat, teks isi sans.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris di atas, menempel saat scroll.
- Hero di tengah dengan strip enam gambar kartun.
- Kartu upload di bawah hero.
- Grid contoh potret kartun.
- FAQ satu kolom.
- Footer dengan giant wordmark + pill "Made by DCNY" fixed di kanan bawah.

## 6. Komponen

- Header: logo "VantageGrid Lab", pill hitam "Transform photos".
- Hero: "Transform your photos into stunning cartoons ✨", "Simply add your photos, choose one of the viral styles, and let our AI do the magic.", "166 photos transformed" + avatar row, strip enam gambar kartun.
- Kartu upload: "Click to add or drag and drop up to 10 photos", "JPG, PNG, WEBP files up to 10MB each", "Choose a style" (empat thumbnail), tombol abu-abu disabled "Order images", "We'll donate 5% of your purchase to help remove CO₂ from the atmosphere."
- "Examples 👇" — grid potret kartun.
- FAQ: tujuh pertanyaan, jawaban sebagian terlihat (fragmen terpotong).
- "Join happy users who've received their cartoons ✨", "“Can't stop smiling looking at these.” — Luke Miler", pill hitam "Transform your photos".
- Footer: giant wordmark "VantageGrid Lab", "© 2026 DCNY, Inc.", "Terms of Service", "Privacy Policy", pill hitam fixed "Made by DCNY".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "VantageGrid Lab" / "Transform photos"
- Hero: "Transform your photos into stunning cartoons ✨" / "Simply add your photos, choose one of the viral styles, and let our AI do the magic." / "166 photos transformed"
- Kartu upload: "Click to add or drag and drop up to 10 photos" / "JPG, PNG, WEBP files up to 10MB each" / "Choose a style" / "Order images" / "We'll donate 5% of your purchase to help remove CO₂ from the atmosphere."
- "Examples 👇"
- FAQ: "How fast will I receive my cartoons?" / "What's your pricing?" ("It's $4 per photo for up to 5 photos, and $3 per photo for more…") / "What if I want to add more photos?" ("hello@vantagegridlab.example") / "Do you have an affiliate program?" ("apply here") / "What is your refund policy?" ("All payments are non-refundable…") / "Do you store my added photos?" ("stored temporarily on secure servers and are deleted after your cartoon image is delivered") / "How secure is my data?" (SSL, Stripe, PCI)
- "Join happy users who've received their cartoons ✨" / "“Can't stop smiling looking at these.” — Luke Miler" / "Transform your photos"
- Footer: "VantageGrid Lab" / "© 2026 DCNY, Inc." / "Terms of Service" / "Privacy Policy" / "Made by DCNY"

## 8. Animasi

- Header sticky (logo + "Transform photos" tetap di atas saat scroll) — gerak tidak terverifikasi (BELUM).
- Badge fixed "Made by DCNY" — tidak terverifikasi sebagai animasi (BELUM).
- Hover border pada thumbnail style — border gelap muncul instan, tanpa gerak (BELUM).
- Loader/video/slideshow/jam/mouse-follow — tidak ada yang terlihat di screenshot (BELUM). Catatan: kode situs menunjukkan galeri hero adalah slideshow (siklus 1 detik + crossfade 80 ms), tetapi di screenshot galeri tampak sebagai strip statis — nilai ini TIDAK mengisi §8A (keputusan parent) dan hanya dicatat di section INSPEKSI TERMINAL prompt final.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll | Header (logo + "Transform photos") | Tetap menempel di atas saat scroll | BELUM | tidak tercatat | Tidak ada durasi transisi yang terpetakan ke header (terminal) |
| 2 | — | Badge "Made by DCNY" fixed | Tetap menempel di kanan bawah | BELUM | tidak tercatat | Tidak ada durasi yang terpetakan ke badge (terminal) |
| 3 | Hover | Thumbnail style | Border gelap muncul di sekitar thumbnail | BELUM | tidak tercatat | Dikonfirmasi instan: thumbnail tidak punya class transition apa pun (terminal) |
| 4 | — | Loader/video/slideshow/jam/mouse-follow | Tidak ada yang terlihat di screenshot | BELUM | tidak tercatat | Galeri hero adalah slideshow di kode (siklus 1 detik + crossfade 80 ms) tetapi tampak statis di screenshot; DITOLAK sebagai fill oleh parent — baris r4 adalah catch-all "none seen", bukan baris slideshow Terverifikasi |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Privacy Policy — https://vantagegridlab.example
- "Privacy Policy", "Last updated: 17 Apr 2025", "We do not collect personal information…", "We may use minimal cookies to support the functionality of our site."
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Privacy Policy" membuka view kedua; kembali ke homepage dari view kedua). Hanya bagian atas (top view) yang teramati.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Tombol "Order images" DISABLED (abu-abu) → dibangun disabled apa adanya.
- "166 photos transformed" = angka statis teramati → dibangun statis + §11 ini (angka bisa berubah — data live).
- Jawaban FAQ sebagian terlihat (fragmen terpotong) → dibangun pertanyaan + fragmen jawaban teramati verbatim + §11 ini.
- Galeri hero dibangun sebagai strip 6 gambar seperti teramati + §11 ini mencatat kode menunjukkan slideshow 1 detik + crossfade 80 ms yang tidak teramati sebagai gerak; §8A r4 tetap BELUM dan durasi tetap "tidak tercatat" (keputusan parent).
- Hover thumbnail style: border gelap muncul instan — build memakai border instan tanpa transisi, sesuai §8A r3 BELUM.
- Anomali observasi: di load pertama avatar hero dan gambar galeri sempat kosong/pending di capture pertama dan baru ter-render setelah scroll; setelah load kedua, scroll kembali ke atas membuat baris pertama heading hero terpotong di tepi atas viewport ("stunning cartoons ✨" saja); border style terpilih yang terlihat di load 1 tidak jelas terlihat di screenshot hover load 2.
- Reload akhir mengembalikan posisi scroll di FAQ/footer, bukan ke atas — perilaku browser, bukan elemen situs; tidak dibangun.
- Tidak ada cookie banner, strip, atau modal di homepage; Privacy Policy menyatakan cookie minimal dipakai, tanpa consent UI terlihat.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Jawaban FAQ di luar fragmen yang terlihat ("It's $4 per photo for up to 5 photos, and $3 per photo for more…" [terpotong], "All payments are non-refundable…" [terpotong], dan fragmen lain) — dibangun hanya fragmen teramati verbatim, JANGAN dilengkapi.
- Isi Privacy Policy di luar yang teramati di §9 ("We do not collect personal information…" [terpotong], "We may use minimal cookies to support the functionality of our site.") — dibangun hanya yang teramati.
- Tidak ada banner cookie/privacy di homepage situs ini.
