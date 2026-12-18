# Spesifikasi Replika 1:1 — Meridian Studio 19

- **URL:** https://meridianstudio19.example
- **JENIS SITUS:** Company profile / landing page (Web3 / DeFi — DEX aggregator)
- **Tanggal observasi:** 26 Nov 2026, 04:19–04:23 +03 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-02-landbook (laporan-inspeksi-batch-02.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Meridian Studio 19
- URL: https://meridianstudio19.example
- Jenis situs: Company profile / landing page (Web3 / DeFi — DEX aggregator)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://meridianstudio19.example)
- Halaman kedua: Security (https://meridianstudio19.example) — dicapai dari tautan "Learn more about security →" (terbuka di tab baru).
- Tujuan tautan nav "Trade" (dropdown), "Perps", "Portfolio", "Wallet", "Card", "Relay+", "Developers", "How it works", "Learn more about Relay+ →", dan kartu Products: BELUM TERAMATI (tidak diklik).
- Isi di balik "Connect wallet": BELUM TERAMATI (tanpa connect wallet).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero: latar abu-abu pucat; headline hitam sangat besar.
- Header: putih, sticky.
- Tombol CTA hero: pill hitam ("Swap crypto"); tombol "Swap" widget hitam full-width; tombol "Swap" bundar hitam besar di tengah carousel.
- Kartu swap widget: putih di atas latar pucat; skeleton loading pucat sebelum terisi.
- Section cross-chain: kartu lebar pucat dengan kotak gelap besar berisi angka "1" putih.
- Footer: gelap (hampir hitam) dengan teks terang.
- Bar / pill tab terpilih: hitam; tab tidak terpilih: pucat.
- Teks isi: gelap di atas terang.

## 4. TIPOGRAFI

(described, no font names published)

- Headline: sans-serif tebal, sangat besar ("DeFi, done right").
- Body: sans-serif.
- Angka widget swap: sans-serif besar.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header sticky putih: logo kiri, nav tengah, "Connect wallet" + ikon gear kanan.
- Hero terpusat dengan pill harga kecil, headline sangat besar, body, CTA, lalu kartu swap widget di bawahnya.
- Section isi bergantian: teks kiri / visual kanan (cross-chain), tab di tengah (DeFi security), carousel horizontal (Compare rates), grid kartu (Products), daftar FAQ, footer gelap.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://meridianstudio19.example)
1. Header
2. Hero + swap widget
3. Cross-chain swaps — "Swap tokens across chains"
4. DeFi security — "The safest place to swap"
5. Compare rates — "Meridian Studio 19 searches hundreds of DEXs for the best rate"
6. Products — "Everything you need for DeFi"
7. FAQ — "Frequently asked questions"
8. Footer

### Halaman Security (https://meridianstudio19.example)
1. Header (tidak dideskripsikan terpisah di laporan — BELUM TERAMATI)
2. Hero Security
3. MEV Protection
4. Scam Protection
5. Full Custody
6. CTA
7. Footer halaman Security tidak dideskripsikan terpisah di laporan — BELUM TERAMATI.

## 7. PER SECTION

### 7.1 Header (homepage)
- Logo "Meridian Studio 19" kiri (mark lingkaran kecil).
- Nav: "Trade" (dropdown), "Perps", "Portfolio", "Wallet", "Card", "Relay+", "Developers".
- Kanan: pill hitam "Connect wallet" dan ikon gear / pengaturan.

### 7.2 Hero
- Pill kecil: "Meridian Studio 19 $0.104" (chip harga live — angka snapshot saat observasi, bukan harga tetap).
- Headline verbatim (sangat besar, hitam, sans-serif tebal): "DeFi, done right".
- Body verbatim: "Meridian Studio 19 is the DEX aggregator for faster, smarter, and safer swaps."
- CTA: pill hitam "Swap crypto" dan tautan teks "How it works".
- Di bawahnya: kartu swap widget — "Pay on Etherline" dengan pemilih token yang menampilkan "13,538.74 USDC ~$13,540" (nilai berputar — demo, bukan angka tetap), "Receive on Etherline" dengan "SELECT TOKEN", ikon arah swap, dan tombol hitam full-width "Swap"; ikon dompet kecil di kiri kartu.
- Catatan observasi: nilai widget berubah sendiri seiring waktu — pertama teramati "13,538.74 USDC ~$13,540", kemudian "2.54 ETH ~$13,540" sebagai yang dibayar dan "51.735.62 SCAM" sebagai yang diterima (penulisan "51.735.62" persis seperti tampil — bukan typo penyalinan). Ini demo berputar, bukan angka tetap.

### 7.3 Cross-chain swaps
- Kolom kiri: pemilih slide "01 / 02 / 03" (01 adalah "Multi-chain swaps" — teks terpotong di tampilan sebagai "Multi-chain swap"), headline "Swap tokens across chains" dan body verbatim: "Cross-chain swaps with Relay+ are fully self-custodial, MEV-protected, and always optimized for the best rates. No bridges. No wrapped tokens." CTA link "Learn more about Relay+ →".
- Kanan: kartu lebar pucat dengan kotak gelap besar membulat berisi angka "1" putih, pill pucat "Select the pair", dan ikon token kecil (Solace, BNB, ETH) — area slide.
- Klik "02" membuat 02 aktif (bergaris bawah); tidak ada perubahan headline yang terlihat di viewport saat itu. Slide "03" tidak diklik.

### 7.4 DeFi security
- Eyebrow "DeFi security". Headline "The safest place to swap" (hitam, tebal, besar). Body verbatim: "Meridian Studio 19 protects you from scams, MEV attacks, and other risks — without locking you in."
- Tab: "Full custody" / "Scam protection" / "MEV protection". Klik "Scam protection" memilihnya (pill hitam) dan menampilkan: "Transaction simulation and malicious transaction alerts let you know exactly what you're dealing with." dengan logo "Shieldgate" dalam lingkaran pucat di kanan.
- Isi tab "Full custody" dan "MEV protection" di homepage: BELUM TERAMATI (tidak diklik).
- CTA link "Learn more about security →" (membuka halaman Security di tab baru).

### 7.5 Compare rates
- Eyebrow "Cross-chain". Headline "Meridian Studio 19 searches hundreds of DEXs for the best rate". Body verbatim: "We find the best rate for your trade, no matter the size — across all major chains and DEXs."
- Carousel horizontal kartu rate: "SOL → ETH — ETH", "WBTC → ETH — ETH", "LTC → USDT — USDT", "BNB → USDC — USDC", "AVAX → USDT — USDT", masing-masing dengan sparkline kecil; nilai rate tampil sebagai strip ("— ETH") saat observasi.
- Tombol bundar hitam besar "Swap" menumpuk di tengah carousel.
- Di bawahnya: strip "Popular chains" dan catatan "All rates are shown as a comparison of the best available prices."

### 7.6 Products
- Eyebrow "Products". Headline "Everything you need for DeFi". Body verbatim: "Whether you're swapping, trading, or holding — Meridian Studio 19 gives you the tools to do it better."
- Kartu:
  - "Swap" — "Swap any token at the best rate across 20+ chains."
  - "Perps" — "Trade perpetual futures with leverage, directly from your wallet."
  - "Portfolio" — "Track, manage, and optimize your DeFi portfolio."
  - "Wallet" — "The wallet built for DeFi. Swap, bridge, and hold crypto with full control."
  - "Card" — "Spend your crypto anywhere with the Meridian Studio 19 Card."
  - "Relay+" — "Cross-chain swaps with zero slippage and no gas fees."
  - "Developers" — "Build on Meridian Studio 19 with the most powerful DeFi APIs."
- Setiap kartu memiliki tautan "Learn more".

### 7.7 FAQ
- Heading "Frequently asked questions". Pertanyaan:
  - "What is DeFi?"
  - "What is Meridian Studio 19?"
  - "Is Meridian Studio 19 safe?"
  - "What are the fees for using Meridian Studio 19?"
  - "Which blockchains does Meridian Studio 19 support?"
  - "What is the Meridian Studio 19 token?"
  - "Where can I buy the Meridian Studio 19 token?"
  - "Does Meridian Studio 19 support cross-chain swaps?"
  - "Is Meridian Studio 19 an exchange?"
  - "What is Relay+?"
- Tombol "Show more" di bawahnya (tidak diklik — daftar di atas sudah terlihat). Jawaban FAQ: BELUM TERAMATI (tidak dibuka).

### 7.8 Footer (homepage)
- Footer gelap (hampir hitam) dengan kolom: "Products" (Swap, Perps, Portfolio, Wallet, Card, Relay+), "Developers" (Developer Portal, API, Documentation), "About" (Blog, Brand, Careers, Press), "Legal" (Terms of Service, Privacy Policy, Cookie Policy), "Community" (Chatroom, X, Telegram, YouTube, Reddit).
- Baris bawah: "© 2025 Meridian Studio 19. All rights reserved." ditambah badge "App Market" dan "Play Market".

### 7.9 Halaman Security
- Title: "DeFi Security & MEV Protection for Safer Swaps | Meridian Studio 19".
- Headline "DeFi security and MEV protection for safer swaps". Body verbatim: "Every Meridian Studio 19 swap is protected from front-running and MEV attacks, so you always get the best price."
- Section:
  - "MEV Protection" — "Your transactions are shielded from frontrunning and sandwich attacks."
  - "Scam Protection" — "Spot scams before you swap with transaction simulation and malicious transaction alerts."
  - "Full Custody" — "You keep your keys. No one else can touch your funds."
- CTA: "Swap securely" dan "Read the docs".

## 8. KOMPONEN & INTERAKSI

- Header: nav statis; "Trade" adalah dropdown (isinya BELUM TERAMATI); "Connect wallet" tidak diklik.
- Swap widget: tampil skeleton loading pucat lalu terisi; nilai demo berputar otomatis seiring waktu (bukan angka tetap).
- Cross-chain: klik slide "02" membuatnya aktif (bergaris bawah); tidak ada perubahan headline yang terlihat saat itu; slide "03" tidak diklik.
- DeFi security: klik tab "Scam protection" memilihnya dan menampilkan kontennya; tab "Full custody" dan "MEV protection" tidak diklik.
- Compare rates: carousel dapat di-scroll horizontal; tombol "Swap" bundar besar di tengah.
- FAQ: tombol "Show more" tidak diklik; jawaban tidak dibuka.
- "Learn more about security" membuka halaman Security di tab baru.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Skeleton loading widget swap terisi setelah load | Load — hero / swap widget | Terverifikasi | tidak tercatat |
| 2 | Nilai demo widget swap berputar otomatis | Interval otomatis — swap widget | Terverifikasi | tidak tercatat |
| 3 | Konten section fade in saat scroll | Scroll — section isi | Terverifikasi | tidak tercatat |
| 4 | Carousel kartu rate dapat di-scroll horizontal | Scroll / drag horizontal — section Compare rates | Terverifikasi | tidak tercatat |
| 5 | Transisi pergantian slide cross-chain (01 / 02 / 03) | Klik 01 / 02 / 03 — section Cross-chain swaps | BELUM TERAMATI | tidak tercatat |
| 6 | Transisi pergantian tab DeFi security | Klik tab — section DeFi security | BELUM TERAMATI | tidak tercatat |
| 7 | Expand FAQ / tombol "Show more" | Klik — section FAQ | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Load homepage → widget swap menampilkan skeleton pucat lalu terisi dengan nilai demo yang berputar.
2. Klik slide "02" di section Cross-chain → 02 menjadi aktif (bergaris bawah); headline tidak berubah di viewport saat itu.
3. Klik tab "Scam protection" → tab terpilih (pill hitam) dan kontennya tampil dengan logo "Shieldgate".
4. Klik "Learn more about security →" → halaman Security terbuka di tab baru.
5. Alur "Swap crypto" / tombol "Swap" / "Connect wallet" / "How it works" / "Learn more about Relay+ →" / tautan kartu Products / "Show more" FAQ: BELUM TERAMATI (tidak diklik / tidak dilakukan).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Klaim "across 20+ chains" dan sejenisnya adalah teks situs, bukan hasil pengujian.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader halaman (hero langsung muncul; hanya widget swap yang menampilkan skeleton sebelum terisi).
- Tidak ada harga produk (angka kripto di widget adalah nilai demo berputar, bukan harga produk).
- Tidak ada banner cookie / popup / newsletter di halaman yang dikunjungi.
- Tidak ada video di halaman yang dikunjungi.

## 12. YANG BELUM PASTI

- Isi tab "Full custody" dan "MEV protection" di homepage: BELUM TERAMATI (tidak diklik).
- Perilaku scroll carousel saat digeser dan apakah carousel berputar otomatis: gerakan scroll tidak diuji mendalam saat observasi.
- Transisi pergantian slide cross-chain dan tab DeFi security: BELUM TERAMATI (perubahan state teramati, gerakannya tidak tercatat).
- Jawaban FAQ dan perilaku tombol "Show more": BELUM TERAMATI.
- Tujuan tautan nav, "How it works", "Learn more about Relay+ →", dan kartu Products: BELUM TERAMATI.
- Isi di balik "Connect wallet": BELUM TERAMATI.
- Header dan footer halaman Security: BELUM TERAMATI terpisah.
- Teks lengkap slide 01 ("Multi-chain swaps" terpotong sebagai "Multi-chain swap" di tampilan) dan isi slide 03: BELUM TERAMATI.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
