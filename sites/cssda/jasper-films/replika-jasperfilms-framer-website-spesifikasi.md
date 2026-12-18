# Spesifikasi Replika 1:1 — Mateo Cruz Prime — https://mateocruzprime.example

Gabungan No. 945 (DPS batch 149, CSSDA; DPS #745). Diobservasi live 29 Nov 2026 ~16:02 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. Situs ini adalah template Mateo Cruz Prime.

## 1. Identitas

- Nama situs: Mateo Cruz Prime (Template)
- URL: https://mateocruzprime.example
- Jenis: template portofolio duo fotografer (Mateo Cruz Prime).
- Bahasa: Inggris.
- Setiap load dimulai di layar preloader hitam dan hero baru muncul setelah sekitar 10 detik — lihat §11.
- Homepage satu layar; scroll tidak membuka halaman panjang atau footer, hanya menggerakkan crossfade foto hero dan skala wordmark — lihat §11.

## 2. Struktur

- Preloader (intro view): layar hitam dengan huruf putih raksasa dan tumpukan foto di tengah yang berganti.
- Hero (satu layar): header "LONDON, UK" + jam live + "WORK" + "INFO" di atas; wordmark raksasa "Mateo Cruz Prime™" di tengah; foto hero besar; teks "Mateo Cruz Prime™ Mateo Cruz Prime is a Photographer Duo", "Mason Branham and Jordan Johnson.", "Based out of London. Available for hire.", "Worldwide. ©2024"; label kursor "DISCOVER" di atas foto hero.
- Tidak ada footer di homepage.
- Urutan halaman: preloader hitam — hero satu layar (header — wordmark "Mateo Cruz Prime™" — foto hero — teks duo fotografer). Scroll hanya menggerakkan crossfade foto + skala wordmark.

## 3. Warna

- Preloader hitam dengan huruf putih raksasa; halaman hero putih dengan huruf hitam raksasa; foto-foto fashion vivid (potret duo biru, potret oranye dengan kacamata merah, close-up mata).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sangat besar, polos dan tebal; teks navigasi kecil kapital polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Homepage satu layar penuh: header satu baris di atas, wordmark "Mateo Cruz Prime™" raksasa di tengah, foto hero besar di bawahnya, teks duo fotografer di bawah foto.
- Preloader: layar hitam penuh dengan tumpukan foto di tengah.
- Halaman kedua Work: header "Mateo Cruz Prime™" + "WORK" + "INFO", filter "ALL", "CONCEPT", "DESIGN", "EXPERIENTIAL", "VFX", "SCROLL".

## 6. Komponen

- Header: "LONDON, UK", jam live "1:00 PM" (lalu "1:01 PM", lalu "1:02 PM" seiring waktu London asli), "WORK", "INFO". Warna header putih di atas hitam (preloader), lalu hitam di atas putih (hero).
- Preloader: layar hitam, huruf putih raksasa, tumpukan foto di tengah yang berganti (mata di atas potret duo, lalu mata di atas potret jaket oranye).
- Hero: wordmark "Mateo Cruz Prime™", foto hero (potret duo biru lalu potret oranye saat scroll), teks "Mateo Cruz Prime™ Mateo Cruz Prime is a Photographer Duo", "Mason Branham and Jordan Johnson.", "Based out of London. Available for hire.", "Worldwide. ©2024".
- Label kursor: "DISCOVER" dalam pil putih di atas foto hero, mengikuti posisi kursor.
- Halaman kedua Work: "Mateo Cruz Prime™", "WORK", "INFO", "ALL", "CONCEPT", "DESIGN", "EXPERIENTIAL", "VFX", "SCROLL".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "LONDON, UK" / "1:00 PM" (lalu "1:01 PM", lalu "1:02 PM") / "WORK" / "INFO"
- Hero: "Mateo Cruz Prime™" / "Mateo Cruz Prime™ Mateo Cruz Prime is a Photographer Duo" / "Mason Branham and Jordan Johnson." / "Based out of London. Available for hire." / "Worldwide. ©2024"
- Label kursor: "DISCOVER"
- Halaman kedua Work: "Mateo Cruz Prime™" / "WORK" / "INFO" / "ALL" / "CONCEPT" / "DESIGN" / "EXPERIENTIAL" / "VFX" / "SCROLL"

## 8. Animasi

- Jam London berdetak tiap menit (Terverifikasi, §8A r1).
- Tumpukan foto preloader berganti tiap capture (Terverifikasi, §8A r2).
- Transisi halaman ke Work: wipe bar hitam + fragmen teks bergeser, tertangkap mid-flight (Terverifikasi, §8A r3).
- Foto hero crossfade dan wordmark "Mateo Cruz Prime™" berskala saat scroll (BELUM — scroll-driven).
- Label "DISCOVER" mengikuti kursor / muncul dalam pil putih (BELUM — tanpa perubahan posisi dan tanpa mid-transition yang tertangkap).
- Hover "WORK": tidak ada perubahan terlihat (BELUM).
- Hover "INFO": teks masuk ke dalam cakram hitam (BELUM — instant swap).
- Foto hero berubah hanya via scroll, bukan otomatis (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis, jam live | Jam "LONDON, UK" | Waktu berdetak | Terverifikasi | refresh internal 1000 ms (1 detik); tampilan jam:menit saja sehingga tick terlihat = 1 menit; zona Europe/London, format 12-jam | Waktu terlihat berubah 1:00 PM → 1:01 PM → 1:02 PM seiring waktu London asli |
| 2 | Otomatis, saat load | Tumpukan foto preloader di tengah layar hitam | Foto bertumpuk berganti | Terverifikasi | ganti varian 4500 ms (4,5 detik) Loading→Final, lalu 1000 ms (1 detik) Final→Right; transisi antar varian 1 detik, ease [.165,.84,.44,1] | Foto bertumpuk yang berbeda terlihat di setiap capture (mata di atas potret duo, lalu mata di atas potret jaket oranye); slideshow foto — BUKAN spinner |
| 3 | Klik "WORK" | Seluruh halaman | Transisi wipe halaman dengan bar hitam + fragmen teks bergeser | Terverifikasi | tidak tercatat | Transisi tertangkap mid-flight sesaat setelah klik (fragmen "CEPT", "N", "PIENTIAL" terlihat di tepi kiri); halaman Work sudah settled 8 detik kemudian |
| 4 | Scroll | Foto hero dan wordmark "Mateo Cruz Prime™" | Foto crossfade (potret duo ke potret oranye dan kembali) dan wordmark berskala | BELUM | tidak tercatat | Scroll-driven |
| 5 | Mouse di atas foto hero | Label kursor "DISCOVER" | Label mengikuti kursor / muncul dalam pil putih | BELUM | tidak tercatat | Label tetap di posisi kursor dan pil muncul-hilang antar screenshot, tanpa perubahan posisi dan tanpa mid-transition yang tertangkap |
| 6 | Hover | Link "WORK" | Perubahan warna | BELUM | tidak tercatat | Tidak ada perubahan terlihat saat hover |
| 7 | Hover | Link "INFO" | Teks masuk ke dalam cakram hitam | BELUM | tidak tercatat | Instant swap, tanpa gerak |
| 8 | Otomatis | Foto hero | Foto berubah sendiri | BELUM | tidak tercatat | Tidak ada perubahan dalam 8 detik di posisi scroll tetap; perubahan bersifat scroll-driven |

Terverifikasi: 3 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Work (internal): https://mateocruzprime.example — "Mateo Cruz Prime™", "WORK", "INFO", "ALL", "CONCEPT", "DESIGN", "EXPERIENTIAL", "VFX", "SCROLL". Dicapai lewat transisi wipe (§8A r3).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Jam London dibangun JS ASLI (format 12-jam, tick 1 menit terlihat; refresh internal 1 detik) + §11. Waktu page data "6:14 PM" BUKAN waktu screenshot — JANGAN dipakai; itu waktu render server, bukan waktu observasi. Jam yang dibangun memakai waktu London live saat build dibuka.
- Preloader hitam dibangun sebagai intro view dengan tumpukan foto yang berganti + §11 (hero muncul setelah sekitar 10 detik). Pergantian varian memakai nilai terukur §8A r2 (4500 ms lalu 1000 ms, transisi 1 detik).
- Transisi wipe ke Work dibangun (bar hitam + fragmen teks bergeser) + §11. Durasi wipe "tidak tercatat" — durasi wipe di build adalah stand-in 0,8 detik.
- Label "DISCOVER" dibangun sebagai label kursor STATIS di atas foto hero + §11 (mouse-follow TIDAK terverifikasi; §8A r5 BELUM).
- Badge Mateo Cruz Prime ("Buy $49 USD" / "Made in Mateo Cruz Prime") adalah chrome platform → TIDAK dibangun, §11.
- Homepage satu layar — scroll hanya menggerakkan crossfade foto + skala wordmark → §11. Build memberi ruang scroll agar crossfade + skala wordmark bisa digerakkan scroll; tidak ada halaman panjang atau footer di bawah hero.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada yang diklik di badge Mateo Cruz Prime.

## 12. Yang TIDAK direplika / tidak teramati

- Badge Mateo Cruz Prime di kanan-bawah — TIDAK dibangun (chrome platform, bukan konten situs). Teks yang terlihat di screenshot: "Buy $49 USD", "Made in Mateo Cruz Prime".
- Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun, dan tidak ada link privacy yang terlihat — homepage satu layar tanpa footer.
- Waktu page data "6:14 PM" — BUKAN waktu observasi (waktu render server); tidak dipakai.
- Hover (link "WORK", "INFO") — tidak ada gerak terukur yang teramati, tidak dibangun sebagai animasi.
- Foto hero berubah otomatis — tidak teramati; perubahan foto hanya via scroll.
