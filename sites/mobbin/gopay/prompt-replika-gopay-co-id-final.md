# Spesifikasi Replika 1:1 — Quarry Ledger Works — https://quarryledgerworks.example

Gabungan No. 649 (DPS batch 90, Mobbin; DPS #449). Diobservasi live 28 Nov 2026 ~08:14–08:35 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua /tentang-gopay. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Strip cookie kecil di bawah halaman, tidak menutupi halaman — observasi berjalan normal; teks strip dikutip terpisah di §12, tidak ada tombol cookie yang diklik.

## 1. Identitas

- Nama situs: Quarry Ledger Works
- URL: https://quarryledgerworks.example
- Jenis: aplikasi pembayaran / layanan keuangan (transfer, bayar, top up).
- Bahasa: Indonesia.
- Tidak ada login gate atau age gate; strip cookie kecil terlihat di bawah halaman.

## 2. Struktur

- Header atas dengan logo dan navigasi dropdown + tombol "Unduh".
- Hero biru terang layar lebar dengan judul, sub-teks, tombol "Unduh", dan ajakan scan QR.
- Section layanan, keamanan, promo, logo partner, ajakan unduh aplikasi, lalu footer.
- Halaman kedua /tentang-gopay (internal, dibangun sebagai view kedua).
- Urutan halaman: header — hero — "Layanan Kami" — keamanan — promo — "Semua bisa bayar pakai Quarry Ledger Works" (logo partner) — ajakan unduh — footer.

## 3. Warna

- Hero biru terang dengan huruf putih.
- Section badan putih, judul biru gelap-hitam.
- Tombol biru-ungu terang.
- Panel membulat (rounded).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf tebal dan membulat (bold, rounded) untuk judul dan teks utama.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris di atas, tetap terlihat saat scroll (fixed).
- Hero lebar penuh dengan teks di kiri dan gambar ponsel di kanan.
- Section layanan berupa kartu-kartu; section keamanan berupa daftar fitur; section promo berupa kartu promo.
- Grid logo partner dalam beberapa baris.
- Footer beberapa kolom di bawah.

## 6. Komponen

- Navigasi atas: logo "Quarry Ledger Works", "Produk ∨", "Merchant ∨", "Perusahaan ∨", "Bantuan ∨", tombol "Unduh" biru-ungu terang.
- Hero: H1 "Baru! Aplikasi Quarry Ledger Works" / "Aplikasi ringan untuk transfer & bayar apa saja. Tanpa biaya admin dan langsung cair" / tombol "Unduh" / "Scan QR untuk unduh aplikasi Quarry Ledger Works"; gambar ponsel (pending saat load pertama, ter-load penuh setelah reload).
- "Layanan Kami" / "Banyak pilihan layanan, bisa bayar ini itu" dengan kartu "Transfer & bayar": "Transfer ke bank mana pun tanpa biaya admin", "Transfer ke Quarry Ledger Works teman, tanpa biaya admin", "Bayar apa saja di aplikasi dan merchant favoritmu", "Kirim uang ke luar negeri" — dan "Transaksi Aman, Praktis & Cepat" / "Gak perlu khawatir lagi...".
- Keamanan: "Perlindungan untuk setiap transaksi" / "Keamanan data & dana terjamin", "Biometrik & OTP", "Transaksi terenkripsi", "Perlindungan data pribadi".
- Promo: "Cari tau info terbarunya di sini" dengan kartu promo "Dapatkan bonus 5% setiap kali top up lewat bank apa pun" / "Promo Quarry Ledger Works".
- "Semua bisa bayar pakai Quarry Ledger Works" dengan grid logo partner (21 nama — lihat §7).
- Ajakan unduh: "Unduh aplikasi Quarry Ledger Works sekarang!" / "Tersedia di App Store dan Google Play."
- Footer dengan kolom "Perusahaan" ("Tentang Quarry Ledger Works", "Karier", "Siaran Pers"), "Layanan & Produk", "Bantuan", "Tautan Terkait", dan baris izin Bank Indonesia (tertutup strip cookie — lihat §12).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi: "Quarry Ledger Works" / "Produk ∨" / "Merchant ∨" / "Perusahaan ∨" / "Bantuan ∨" / "Unduh"
- H1: "Baru! Aplikasi Quarry Ledger Works"
- Sub-teks hero: "Aplikasi ringan untuk transfer & bayar apa saja. Tanpa biaya admin dan langsung cair"
- Hero: "Unduh" / "Scan QR untuk unduh aplikasi Quarry Ledger Works"
- "Layanan Kami" / "Banyak pilihan layanan, bisa bayar ini itu"
- Kartu "Transfer & bayar": "Transfer ke bank mana pun tanpa biaya admin" / "Transfer ke Quarry Ledger Works teman, tanpa biaya admin" / "Bayar apa saja di aplikasi dan merchant favoritmu" / "Kirim uang ke luar negeri"
- "Transaksi Aman, Praktis & Cepat" / "Gak perlu khawatir lagi..."
- "Perlindungan untuk setiap transaksi" / "Keamanan data & dana terjamin" / "Biometrik & OTP" / "Transaksi terenkripsi" / "Perlindungan data pribadi"
- "Cari tau info terbarunya di sini" / "Dapatkan bonus 5% setiap kali top up lewat bank apa pun" / "Promo Quarry Ledger Works"
- "Semua bisa bayar pakai Quarry Ledger Works"
- Logo partner (21 nama, dibangun sebagai daftar/teks): Alfamart, App Store, BCA, Bluebird, BNI, BRI, BSI, CIMB, CODASHOP, gojek, Google Play, Indomaret, Jago, mandiri, McDonald's, PLN, Telkomsel, TIRTA DHARMA, tokopedia, XL, XXI
- "Unduh aplikasi Quarry Ledger Works sekarang!" / "Tersedia di App Store dan Google Play."
- Footer: "Perusahaan" ("Tentang Quarry Ledger Works", "Karier", "Siaran Pers") / "Layanan & Produk" / "Bantuan" / "Tautan Terkait"

## 8. Animasi

- Section muncul saat di-scroll ke tampilan (fade tidak dideskripsikan).
- Hover 1 — "Produk": hanya underline biru muncul di bawah "Produk"; tidak ada dropdown yang terbuka di screenshot.
- Hover 2 — tombol "Unduh" kanan atas: tidak ada perubahan warna atau bentuk terlihat di screenshot.
- Header dan strip cookie tetap terlihat saat scroll (fixed).
- Hero image pending saat load pertama, ter-load penuh setelah reload (loading state).
- Durasi animasi tidak terukur di layar; dicatat "tidak tercatat" di §8A.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll | Sections | Muncul saat scroll | BELUM | tidak tercatat | Fade tidak dideskripsikan |
| 2 | Hover | Nav "Produk" | Hanya underline biru | BELUM | tidak tercatat | Tanpa dropdown terbuka |
| 3 | Hover | Tombol "Unduh" | Tanpa perubahan | BELUM | tidak tercatat | Tanpa perubahan warna/bentuk terlihat |
| 4 | Load / scroll | Header + cookie strip | Fixed | BELUM | tidak tercatat | Tetap terlihat saat scroll |
| 5 | Reload | Hero image | Pending → ter-load setelah reload | BELUM | tidak tercatat | Loading state, bukan animasi |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- /tentang-gopay — https://quarryledgerworks.example
- "Quarry Ledger Works membuka akses layanan keuangan yang aman dan mudah untuk semua" / "Kontribusi kami untuk Indonesia", dengan foto seorang pria berkaos putih bertuliskan "MENJADI PENGUSAHA KECIL" / "DENGAN HARAPAN BESAR" / "Quarry Ledger Works" (dikutip verbatim).
- Strip cookie yang sama ada di bawah halaman ini.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Tentang Quarry Ledger Works" di footer membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Strip cookie KECIL di bawah halaman, tidak menutupi halaman — observasi berjalan normal. Teks strip hanya ada di §12, TIDAK dibangun di build. Strip tetap fixed di bawah saat scroll dan menutupi baris footer paling bawah (lihat §12).
- Hero image pending saat load pertama dan ter-load penuh setelah reload.
- Pada satu tampilan scroll, banyak gambar logo partner dilaporkan gagal decode, meskipun logo-logo itu terbaca di screenshot yang sama.
- TIDAK ADA stand-in untuk situs ini: §8A 0/5, semua baris BELUM, tidak ada fill terminal (semua nilai terminal adalah kandidat/terminal-only, bukan pemetaan).
- Tidak ada form yang diisi; tidak ada tombol cookie yang diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Teks strip cookie (hanya §12, TIDAK dibangun): "Kami Menghargai Privasi Anda" / "Situs web ini menyimpan cookies di komputer Anda. Cookies ini digunakan untuk mengumpulkan informasi tentang bagaimana Anda berinteraksi dengan situs web kami dan memungkinkan kami untuk mengingat Anda. Kami menggunakan informasi ini untuk meningkatkan dan menyesuaikan pengalaman penjelajahan Anda dan untuk analitik dan metrik tentang pengunjung kami baik di situs web ini maupun media lainnya. Untuk mengetahui lebih lanjut tentang cookies yang kami gunakan, lihat Kebijakan Cookie" / "Kelola Cookie" / "Terima Semua Cookie".
- Baris footer paling bawah tertutup strip cookie — TIDAK dibangun, JANGAN dilengkapi: "Quarry Ledger Works Indonesia berizin dan diawasi oleh Bank Indonesia. Quarry Ledger Works Pinjam oleh PT Mapan Global Reksa dan Quarry Ledger Works Later oleh PT Multifinance Anak Bangsa berizin dan diawasi oleh" — terpotong di screenshot oleh strip; baris copyright di bawahnya tidak terbaca di screenshot karena tertutup strip, jadi tidak dikutip.
- Isi kolom footer "Layanan & Produk", "Bantuan", dan "Tautan Terkait" — hanya judul kolom yang terbaca di screenshot — item di dalamnya tidak dibangun.
- Tidak ada banner cookie/privacy lain di situs ini selain strip kecil di atas.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~11:38 WIB (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 301.874 byte. Catatan cek silang curl: "Baru! Aplikasi Quarry Ledger Works" 4×; "Kami Menghargai Privasi Anda" 0× (JS — strip cookie JS-rendered, observasi browser tetap sah); "Layanan Kami" 0× (JS — observasi browser tetap sah). H1: `<h1 class="slide-title text-white" data-v-7d89b7f4>` (hero slider Swiper; `data-v-7d89b7f4` 71× di HTML). Inline `style=` 7 atribut, 0 mengandung durasi/animasi. Tidak ada `data-interval`/`autoplay` di HTML (Swiper dipakai — `swiper` 456× di HTML — tapi konfigurasi autoplay tidak ada di HTML statis).

- CSS: TIDAK ADA file CSS eksternal — semua inline `<style>` di HTML (220.136 B, termasuk Tailwind + Swiper). Total deklarasi `transition`: 12, `animation`: 2.
- Durasi (nilai persis): `0.2s` 16× (`transition-duration: 0.2s` — terbanyak), `0.25s` 10×, `0.3s` 4×, `0.15s` 3×, `0.1s` 2×, `3s` 1× (`animation: spinning 3s infinite both`, delay `0.15s`), `1s` 1× (`animation: swiper-preloader-spin 1s linear infinite`).
- Keyframes: `spinning` 1× (`rotate(0)→rotate(1turn)`, dipakai class `.spinner`: border `5px solid #00bfef`, `border-bottom-color: #0000000d`, ukuran 54px), `swiper-preloader-spin` 1×.
- Easing: `linear` 12×, `cubic-bezier(0.4, 0, 0.2, 1)` 12×, `ease-in` 3×, `cubic-bezier(0.4, 0, 1, 1)` 2×, `ease-out` 2×, `ease` 1×.
- Font: `Rupa Sans` 8× + `"Rupa Sans"` 6× (+ `Rupa Sans !important` 2×), `Rupa Serif` 5× + `"Rupa Serif"` 3×. `@font-face` 11× (termasuk `swiper-icons`, `bz-icon`).
- Warna (hex terbanyak): `#0000` 45×, `#fff` 22×, `#000` 8×, `#2563eb` 8×, `#79d3e9` 8×, `#6b7280` 7×, `#4127ff` 6× (ungu-biru brand), `#ededed` 5×, `#182430` 5×, `#f7eb5f` 5×, `#eeeff2` 5×, `#00880D` 4×, `#00abd6`/`#00abd5` 4×, `#ebf9fd` 4×.
- Breakpoint: `1024px` 60×, `768px` 32×, `480px` 21×, `1200px` 13×, `1536px` 2×.
- Border-radius: `32px` 12×, `40px` 9×, `0` 8×, `60px` 7×, `50px` 6×, `1.5rem` 5×, `10px` 3×, `24px` 3×, `48px` 3×, `56px` 3×.
- Ukuran teks: `1rem` 17×, `3rem` 16×, `2rem` 14×, `1.5rem` 12×, `1.25rem` 12×, `1.75rem` 11×, `1.125rem` 11×, `0.875rem` 9×, `16px` 7×, `20px` 7×, `2.25rem` 6×, `3.75rem` 5×, `28px` 5×, `64px` 5×.
- CATATAN PEMETAAN §8A: TIDAK ADA — §8A Quarry Ledger Works 0/5, semua baris BELUM. Semua nilai di atas terminal-only/kandidat: kandidat r1 (sections muncul saat scroll — BELUM): transisi umum `0.2s`/`0.25s`/`0.3s` ada di CSS tapi tidak terikat ke elemen section yang teramati — JANGAN dipetakan. Kandidat r5 (hero image pending → ter-load setelah reload — BELUM/loading): `.spinner` `spinning 3s infinite both` (delay `0.15s`) + `swiper-preloader-spin 1s linear infinite` — elemen loading, bukan animasi baris §8A.
