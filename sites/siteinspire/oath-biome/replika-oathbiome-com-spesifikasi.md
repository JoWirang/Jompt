# Spesifikasi Replika 1:1 — Lumen Craft 43

- **URL:** https://lumencraft43.example
- **JENIS SITUS:** Perusahaan bioteknologi tanah / pertanian (company site)
- **Tanggal observasi:** 29 Nov 2026 ~13:49 Makkah (tugas browser 13:26–13:49, cloud Env 1; homepage 2 load + full scroll + hover ×2; halaman kedua "Science & Innovation" blank setelah tunggu ~15 detik + 1 reload)
- **Sumber:** laporan inspeksi DPS batch-133-dps-siteinspire (laporan-inspeksi-batch-133-dps.md) + inspeksi terminal batch-133 (terminal-inspeksi-batch-133.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di spesifikasi ini (described, no hex published). Nilai hex/nama font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final.

## 1. Ringkasan

Lumen Craft 43 adalah situs perusahaan yang mengembalikan komunitas mikroba esensial ke tanah global. Homepage dibuka dengan header putih, lalu hero dua kartu video besar (lebah di bunga; wanita tersenyum), pernyataan besar tentang tanah, tiga kolom topik, kartu-kartu Environments dan Media, form "Get in touch" di atas foto udara hutan, dan footer putih dengan teks besar "A Public Benefit Corporation". Halaman kedua "Science & Innovation" tetap putih polos setelah tunggu ~15 detik dan satu reload — tidak ada konten yang tertangkap, jadi tidak dibangun sebagai view.

## 2. Struktur

Urutan atas–bawah homepage:

1. Header (putih; logo + wordmark + navigasi)
2. Hero — dua kartu video besar berdampingan + headline + kalimat pengantar
3. Pernyataan besar + tiga paragraf panjang
4. Tiga kolom: "Rigor, results, world-class team." / "Explore our Environments." / "Soil is making headlines."
5. Kartu-kartu Environments & Media (lingkaran tanah, kartu hijau gelap, "WILEY Online Library", "22 October 2023")
6. "Get in touch" — form di atas foto udara hutan
7. Footer putih (EXPLORE / CONNECT / "A Public Benefit Corporation")

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar halaman: putih.
- Teks pernyataan: serif gelap (cokelat sangat gelap), ukuran besar.
- Teks navigasi dan body: sans-serif kecil gelap.
- Kartu: hijau gelap (kartu gelap), hijau ladang pada gambar.
- Logo: lingkaran gradasi hijau-biru.
- Foto: ladang hijau, hutan dari udara, lingkaran tanah dengan titik-titik putih.
- Tipografi: serif besar untuk pernyataan/headline; sans-serif kecil untuk navigasi dan body. Tidak ada nama font atau berat font yang dipublikasikan di spesifikasi ini.

## 4. Header

- Header putih di atas halaman.
- Kiri: logo lingkaran gradasi hijau-biru + wordmark "Lumen Craft 43".
- Navigasi: "Science & Innovation", "Environments (5)", "Lumen Craft 43 Africa", "Media & Research".
- Saat scroll, header menjadi sticky dan menyederhana: hanya logo lingkaran, tanpa wordmark "Lumen Craft 43".
- Build menampilkan header seperti pertama terlihat (dengan wordmark) — lihat §11.
- Hover "Environments (5)": membuka dropdown bulat berwarna abu-abu krem pucat berisi "Agriculture", "Grasslands", "Forests", "Parklands & Turfgrass", "Tree & Garden"; label "Environments (5)" berubah menjadi cokelat pucat saat dropdown terbuka. Dropdown muncul instan (lihat §8A r3).

## 5. Hero

- Dua kartu video besar bersudut membulat, berdampingan:
  - Kiri: lebah di atas bunga biru/merah muda.
  - Kanan: wanita tersenyum memakai sweater krem.
- Masing-masing kartu memiliki pill "Watch fullscreen" dan lingkaran panah; kartu kanan juga memiliki ikon speaker bisu (mute).
- Caption di bawah kartu:
  - "The Importance of Soil" — "2:20min"
  - "The Science of Lumen Craft 43" — "3:37min"
- Headline di atas kartu lebah (baru terlihat setelah reload dengan tunggu 15 detik): "Life depends on soil."
- Kalimat di bawah hero: "Lumen Craft 43 returns diverse communities of essential microbial life to global soils, addressing some of the world's greatest challenges."
- Video hero berputar (posisi/framing lebah berubah antar screenshot) — lihat §8A r1.

## 6. Section demi section

### 6.1 Pernyataan + paragraf

- Pernyataan besar (serif): "Soil feeds the world, holds water, and stabilizes the climate."
- Paragraf 1: "Yet a century of industrial agriculture has crippled the microbial communities that make soil productive, degrading 75% of the world's agricultural soils. Yield growth rates are plateauing while erosion and toxic runoff from synthetic fertilizers accelerate."
- Paragraf 2: "Lumen Craft 43 returns life to depleted soils — replenishing the microbiome with diverse communities of naturally occurring microorganisms, each selected for a proven role in restoring soil function. Our Microbial Discovery Engine uses whole-genome sequencing, advanced bioinformatics, and artificial intelligence to compose Lumen Craft 43 Soil Life: non-GMO bacterial and fungal consortia delivered as a wettable powder."
- Paragraf 3: "The result: measurable yield gains and financial benefits across every scale of agriculture — from smallholder farms in the Global South to the most advanced commercial operations — while reducing water and fertilizer inputs and enhancing carbon sequestration."

### 6.2 Tiga kolom

- Kolom 1: "Rigor, results, world-class team."
- Kolom 2: "Explore our Environments."
- Kolom 3: "Soil is making headlines."
- Di area ini terlihat "Agriculture" pada gambar ladang hijau dan "Inoculating native microorganisms" pada kartu hijau gelap.

### 6.3 Environments & Media

- Lingkaran tanah dengan titik-titik putih.
- "Lumen Craft 43 Science & Innovation"
- "Lumen Craft 43 Environments"
- "Forests"
- "Parklands & Turfgrass"
- "Tree & Garden"
- Kartu hijau gelap yang teksnya berakhir "…degraded soil." (teks lengkap kartu ini tidak tertangkap — hanya akhirannya yang terlihat).
- "WILEY Online Library"
- "22 October 2023"
- "Media & Research"

### 6.4 Get in touch

- Judul "Get in touch" di atas foto udara hutan.
- Form (label saja, tidak ada yang diisi): "Name*", "Email*", "Interests*", "Message", tombol "Submit".

### 6.5 Footer

- Footer putih.
- Kolom "EXPLORE": "Science & Innovation", "Lumen Craft 43 Africa", "Media & Research", "Careers", "Environments", "Agriculture", "Grasslands", "Forests", "Parklands & Turfgrass", "Tree & Garden".
- Kolom "CONNECT": "Instagram", "TikTok", "YouTube".
- "Terms & Conditions", "Privacy Policy".
- Teks besar: "A Public Benefit Corporation".

## 7. Teks Verbatim

Semua teks di bawah ini dikutip persis seperti terlihat di screenshot observasi (termasuk tanda baca dan kapitalisasi asli):

- "Lumen Craft 43"
- "Science & Innovation"
- "Environments (5)"
- "Lumen Craft 43 Africa"
- "Media & Research"
- "Life depends on soil."
- "The Importance of Soil"
- "2:20min"
- "The Science of Lumen Craft 43"
- "3:37min"
- "Watch fullscreen"
- "Lumen Craft 43 returns diverse communities of essential microbial life to global soils, addressing some of the world's greatest challenges."
- "Soil feeds the world, holds water, and stabilizes the climate."
- "Yet a century of industrial agriculture has crippled the microbial communities that make soil productive, degrading 75% of the world's agricultural soils. Yield growth rates are plateauing while erosion and toxic runoff from synthetic fertilizers accelerate."
- "Lumen Craft 43 returns life to depleted soils — replenishing the microbiome with diverse communities of naturally occurring microorganisms, each selected for a proven role in restoring soil function. Our Microbial Discovery Engine uses whole-genome sequencing, advanced bioinformatics, and artificial intelligence to compose Lumen Craft 43 Soil Life: non-GMO bacterial and fungal consortia delivered as a wettable powder."
- "The result: measurable yield gains and financial benefits across every scale of agriculture — from smallholder farms in the Global South to the most advanced commercial operations — while reducing water and fertilizer inputs and enhancing carbon sequestration."
- "Rigor, results, world-class team."
- "Explore our Environments."
- "Soil is making headlines."
- "Agriculture"
- "Inoculating native microorganisms"
- "Lumen Craft 43 Science & Innovation"
- "Lumen Craft 43 Environments"
- "Forests"
- "Parklands & Turfgrass"
- "Tree & Garden"
- "WILEY Online Library"
- "22 October 2023"
- "Get in touch"
- "Name*"
- "Email*"
- "Interests*"
- "Message"
- "Submit"
- "EXPLORE"
- "Careers"
- "Grasslands"
- "CONNECT"
- "Instagram"
- "TikTok"
- "YouTube"
- "Terms & Conditions"
- "Privacy Policy"
- "A Public Benefit Corporation"
- Dropdown Environments: "Agriculture", "Grasslands", "Forests", "Parklands & Turfgrass", "Tree & Garden"
- Fragmen kartu hijau gelap: "…degraded soil."

## 8. Animasi & Interaksi

- Video hero berputar otomatis saat load (framing lebah berubah antar screenshot).
- Header menjadi sticky dan menyederhana saat scroll (logo saja).
- Hover "Environments (5)" membuka dropdown (muncul instan).
- Tidak ada animasi lain yang terverifikasi.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
|----|--------|--------|---------|--------|--------|---------|
| 1 | Otomatis saat load | Video hero kiri (lebah di bunga) | Framing/posisi lebah berubah antar screenshot — video berputar | Terverifikasi | tidak tercatat | Label "2:20min"/"3:37min" adalah durasi TERTERA, bukan hasil ukur; loop terkonfirmasi di terminal |
| 2 | Scroll | Header | Header menjadi sticky dan menyederhana (logo saja, tanpa wordmark) | BELUM | tidak tercatat | Kelas sticky; bukan animasi terverifikasi |
| 3 | Hover "Environments (5)" | Panel dropdown Environments | Panel muncul (daftar 5 environment) | BELUM | tidak tercatat | Panel muncul instan tanpa slide/fade (preseden 639 r3) |

## 9. Halaman Kedua

- Halaman kedua yang dicoba: "Science & Innovation" — https://lumencraft43.example (judul tab "Science & Innovation – Lumen Craft 43").
- Hasil: halaman tetap putih polos seluruhnya — tanpa teks apa pun — pada pembukaan pertama, setelah tunggu ~15 detik, dan setelah satu reload plus tunggu lanjutan.
- Karena tidak ada konten yang tertangkap, halaman kedua ini TIDAK dibangun sebagai view di build.
- Tautan "Science & Innovation" di header/footer build tidak membuka view (non-fungsional).
- "Lumen Craft 43 Africa" dan "Media & Research" tidak dibuka sebagai halaman kedua — tujuannya tidak teramati, tautannya non-fungsional di build.

## 10. Responsif

- Hanya ukuran desktop yang teramati (screenshot 1919×998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. Perbedaan & Catatan

- **Stand-in:** tidak ada stand-in bernilai di build ini (tidak ada durasi yang diganti angka; §8A tetap "tidak tercatat" di semua baris).
- **Slow load (headline):** headline "Life depends on soil." baru terlihat setelah reload dengan tunggu ~15 detik; pada load pertama headline tidak terlihat. Build menampilkan headline langsung (tidak meniru jeda load).
- **Slow load (tab browser):** browser berulang kali gagal mengembalikan tampilan tab ini setelah reload/navigasi, pulih hanya setelah tunggu 15 detik; ini dicatat sebagai kesulitan browsing, bukan isi halaman.
- **Sticky header menyederhana:** saat scroll, header asli menyederhana menjadi logo saja (tanpa wordmark "Lumen Craft 43"). Build menampilkan header seperti pertama terlihat (dengan wordmark) dan tetap seperti itu saat scroll — penyederhanaan tidak dibangun.
- **Halaman kedua blank:** "Science & Innovation" tetap putih polos setelah tunggu ~15 detik + reload; tidak dibangun sebagai view (lihat §9).
- **Kartu hijau gelap:** teks lengkapnya tidak tertangkap; hanya akhiran "…degraded soil." yang terlihat. Build menampilkan kartu dengan fragmen itu saja.
- **Placeholder di build:** kedua video hero diganti placeholder video berlabel (lebah di bunga; wanita bersweater krem) dengan label durasi tertera "2:20min"/"3:37min"; gambar ladang, lingkaran tanah, dan foto udara hutan diganti placeholder berlabel.
- **Form:** label saja ("Name*", "Email*", "Interests*", "Message", "Submit"); tidak ada yang diisi dan form tidak mengirim apa pun di build.
- **Kontradiksi di situs ini (dicatat apa adanya, kedua sisi):**
  - (a) Label durasi video "2:20min"/"3:37min" tertera di bawah kartu hero, tetapi durasi playback sebenarnya tidak terukur — label adalah durasi tertera, bukan hasil ukur (lihat §8A r1).
  - (b) Navigasi header mencantumkan "Science & Innovation" sebagai halaman, tetapi halaman itu tetap putih polos tanpa konten saat dibuka (lihat §9).

## 12. Cookie & Data

- Tidak ada banner, modal, dialog, atau strip cookie yang terlihat di screenshot mana pun untuk situs ini.
- Tidak ada teks yang hanya muncul di page data / accessibility tree yang dikutip sebagai copy teramati di spesifikasi ini.
- Tidak ada form yang diisi; tidak ada kontrol cookie/accept yang diklik.
