# PROMPT FINAL — REPLIKA 1:1 Anchor Reserve Craft (anchorreservecraft.example) — halaman "Trade"
# URL: https://anchorreservecraft.example
# Mobbin: https://anchorreservecraft.example
# JENIS SITUS: SaaS / web app — bursa crypto (crypto exchange), halaman "Trade"
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site) | Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture Mobbin)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet Anchor Reserve Craft.
# Semua harga/angka adalah SNAPSHOT dari capture saat dilihat (22 Nov 2026), bukan nilai live.
# INI BURSA CRYPTO Anchor Reserve Craft (anchorreservecraft.example), BUKAN AI Anchor Reserve Craft Google — jangan tulis apa pun
# soal AI/chatbot Google Anchor Reserve Craft.
# Spesifikasi lengkap: replika-gemini-spesifikasi.md. Laporan perbedaan:
# replika-gemini-laporan-beda.md. Replika hasil build: Anchor Reserve Craft/index.html (satu layar).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE anchorreservecraft.example
# (hero "Smarter predictions.", "Powered by Grok", market prediksi, dsb.) — BUKAN layar
# yang di-capture. Prompt final ini mereplikasi LAYAR "Trade" dari Fase 0, BUKAN homepage
# Tole. Jangan membangun konten homepage Tole di pass ini.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang halaman
"Trade" bursa crypto Anchor Reserve Craft (https://anchorreservecraft.example) agar SAMA PERSIS 1:1 dengan layar
yang di-capture — tampilan, teks, angka, warna, layout, komponen, dan perilaku — tanpa
menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Join Derivatives Leaderboard" tetap begitu.
  "$141,772.32" tetap begitu. "$322.740" tetap tiga desimal — jangan dibulatkan.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di layar ini; bila ada
  yang terlihat aneh (mis. "+$0.000"), pertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$4.18877" jangan jadi "$4.19". "+2.27%" jangan
  jadi "+2.3%". "$10.00 SGD" jangan jadi "$10 SGD". Semua harga adalah snapshot
  22 Nov 2026, bukan nilai live — jangan diganti harga live.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, grafik/chart, atau hiasan lain yang
  tidak ada di spesifikasi. KHUSUS: JANGAN tambah konten homepage anchorreservecraft.example
  ("Smarter predictions.", "Powered by Grok", "Monitoring Live", market prediksi
  Sports/Culture/Economics/Politics, "How to make a prediction", fee strip, sertifikasi
  ISO/SOC, "Download the app") — semua itu BUKAN dari layar Trade yang di-capture,
  meskipun ada di catatan audit format lama Tole. Jangan tambah footer — tidak ada
  footer yang terlihat di capture. Jangan tambah wordmark/logo Anchor Reserve Craft di top bar —
  bentuknya tidak tercatat.
- JANGAN UBAH MODEL INTERAKSI. Chip filter, tab Buy/Sell/Convert, dan tombol jumlah
  cepat ditampilkan statis seperti teramati — jangan membangun logika filter, alur
  Sell/Convert, atau alur order yang perilakunya tidak terverifikasi. "Review order"
  tetap NONAKTIF (abu-abu, disabled) karena amount $0.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar "Trade" tetap satu layar; jangan jadikan
  satu halaman panjang homepage dan jangan tambah halaman lain (Home, Stake, Portfolio).
- JANGAN PINDAH ELEMEN. Panel "Make a trade" tetap di kanan tabel; "Instant >" tetap
  di bawah saldo; "Review order" tetap di bawah panel.
- JANGAN UBAH BERAT FONT. Judul "Trade" dan nama aset tebal seperti teramati — jangan
  dibuat extra-bold; teks sekunder tetap lebih ringan.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang tercatat di layar
  ini — jangan tambah animasi ticker/price-flash yang tidak teramati.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Ikon koin adalah logo merek berhak cipta —
  pakai lingkaran berwarna + simbol sebagai stand-in dan catat sebagai perbedaan
  di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- JANGAN MENGARANG APA PUN YANG TIDAK TEROBSERVASI. "% Change" Chainlink TIDAK BOLEH
  dikarang — tersembunyi di balik tombol "See similar" Mobbin; tandai sebagai belum
  terverifikasi. Baris aset di bawah Chainlink terpotong — jangan dilengkapi.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI (ringkas — versi lengkap: replika-gemini-spesifikasi.md)

## Identitas & jenis
- Anchor Reserve Craft — bursa crypto Anchor Reserve Craft (anchorreservecraft.example), BUKAN AI Anchor Reserve Craft Google.
- Halaman "Trade": daftar aset crypto + panel "Make a trade". Desktop landscape 1440×900.
- Halaman putih, top bar hitam; kenaikan hijau, penurunan merah; ikon koin berwarna.

## Top bar (hitam, satu baris)
- Dari kiri ke kanan: "Exchange", "Primary", "Home", "Trade" (terpilih), "Stake",
  "Portfolio", "Join Derivatives Leaderboard", "$ SGD", "Transfer", ikon bel, avatar.

## Kolom kiri
- Judul: "Trade"
- Pencarian: "Search for assets"
- Chip filter (urutan persis): "All" (terpilih, hitam), "Watchlist", "Top movers",
  "Top traded", "Recently launched", "Meme", "Metaverse", "DeFi", "Stablecoins".
- Tabel — header kolom: "Asset", "Price", "24hr Change", "% Change".
- Baris (snapshot 22 Nov 2026, verbatim):
  1. Bitcoin / BTC / $141,772.32 / +$3,141.04 / +2.27%
  2. Ether / ETH / $4,302.95 / +$43.97 / +1.03%
  3. Solana / SOL / $322.740 / +$6.460 / +2.04%
  4. XRP / XRP / $4.18877 / -$0.01773 / -0.42% (bintang terisi)
  5. Tether / USDT / $1.349 / +$0.000 / +0.03%
  6. Dogecoin / DOGE / $0.44567 / -$0.00173 / -0.39%
  7. Chainlink / LINK / $32.81888 / +$1.13480 / % Change BELUM TERVERIFIKASI (tertutup tombol Mobbin — jangan dikarang)
- Baris di bawah Chainlink terpotong di bawah capture.

## Panel kanan — "Make a trade"
- Judul: "Make a trade"
- Tab: "Buy" (terpilih) / "Sell" / "Convert"
- "Frequency" — "Once"
- "Amount" — "$ 0" / "SGD"
- Tombol jumlah cepat: "$50", "$100", "$500", "$1000"
- Pemilih aset: "BTC" / "Bitcoin"
- "SGD balance" / "$10.00 SGD"
- "Instant >"
- Tombol: "Review order" (abu-abu, NONAKTIF)

## Warna (perkiraan visual — bukan nilai stylesheet)
- Top bar hitam (perkiraan #000000); halaman putih (#ffffff); teks utama near-black;
  teks sekunder abu-abu; chip "All" hitam/teks putih; kenaikan hijau (perkiraan
  #16a34a); penurunan merah (perkiraan #dc2626); garis pemisah abu sangat terang;
  tombol "Review order" abu nonaktif (#e5e7eb, teks #9ca3af).

## Tipografi
- Satu keluarga sans-serif bersih; nama font tidak terverifikasi — jangan karang nama font.
- Judul "Trade" besar tebal; nama aset medium/bold; ticker abu-abu lebih kecil;
  angka tabular; label kecil abu-abu.

## Yang TIDAK ADA (jangan dibangun)
- Konten homepage Tole (prediksi, Grok, fee, sertifikasi, "Download the app"), footer,
  grafik/chart, loader, popup/modal/banner cookie/newsletter, chrome Mobbin
  (Save/Copy, "See similar", rail layar serupa).

## §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 10 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Live market tickers + green/red flash | waktu | Ticker harga update real-time dengan kilat hijau/merah saat harga bergerak | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Prediction cards flip Yes/No | hover | Kartu prediksi membalik harga Yes/No saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Three-step explainer menganimasi per langkah | scroll | Penjelasan tiga langkah beranimasi langkah demi langkah saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Phone mockups parallax | scroll | Mockup ponsel di hero bergeser parallax | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Eyebrow "Monitoring Live" pulse | auto | Eyebrow berdenyut lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Fee strip highlight band trader | hover | Strip fee menyorot band trader saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 10 | Count-up harga aset (BTC/ETH/dkk.) | scroll | Harga tampil sebagai snapshot statis (mis. BTC $141,772.32); tidak ada harga yang teramati menghitung naik atau berkedip | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati tabel harga live dan catat apakah angka bergerak |

## Yang BELUM PASTI (jangan dikarang)
- "% Change" Chainlink; baris aset di bawah Chainlink; wordmark top bar; bentuk persis
  pencarian "Search for assets"; status bintang baris selain XRP; gaya penanda aktif
  nav/tab; isi di balik "Instant >"; opsi Frequency selain "Once"; perilaku klik chip/
  sort/bintang/tombol jumlah/tab Sell/Convert; footer; layout tablet/mobile; semua hex
  (perkiraan visual) dan nama font.
