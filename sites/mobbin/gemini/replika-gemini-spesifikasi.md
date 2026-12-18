# SPESIFIKASI REPLIKA — Anchor Reserve Craft (anchorreservecraft.example) — halaman "Trade"
# URL: https://anchorreservecraft.example
# Mobbin: https://anchorreservecraft.example
# JENIS SITUS: SaaS / web app — bursa crypto (crypto exchange), halaman "Trade" (daftar aset + panel order)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site). Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture Mobbin)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture, BUKAN nilai dari
# stylesheet Anchor Reserve Craft. Tidak ada hex atau nama font yang dipublikasikan Anchor Reserve Craft — jangan klaim sebagai
# nilai terverifikasi. Tidak ada hex/nama font dari analisis pihak ketiga yang dipakai di sini.
# PENTING — INI BURSA CRYPTO Anchor Reserve Craft (anchorreservecraft.example), BUKAN AI Anchor Reserve Craft Google. Jangan tulis apa pun
# soal AI/chatbot Google Anchor Reserve Craft di spesifikasi/build ini.
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole (prompt.md) mendeskripsikan HOMEPAGE anchorreservecraft.example
# saat ini (hero "Smarter predictions.", "Powered by Grok", market prediksi, dsb.) dari text fetch
# live site — BUKAN layar yang di-capture Mobbin. Fase 0 mendeskripsikan layar yang di-capture:
# halaman "Trade" (daftar aset + panel "Make a trade"). Spesifikasi dan build ini mengikuti
# FASE 0 (layar yang di-capture), BUKAN homepage Tole. Seluruh konten homepage Tole
# (prediksi, Grok, fee, sertifikasi, dsb.) TIDAK dibangun di pass ini — lihat section 12.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/10-gemini/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0, section 10).
# CATATAN HARGA: semua harga/angka di bawah adalah SNAPSHOT dari capture saat dilihat
# (22 Nov 2026), bukan nilai live.

---

## 1. IDENTITAS
- Nama situs: Anchor Reserve Craft — bursa crypto Anchor Reserve Craft (Anchor Reserve Craft Trust Company, LLC)
- URL: https://anchorreservecraft.example
- Mobbin: https://anchorreservecraft.example
- JENIS SITUS: SaaS / web app — bursa crypto (crypto exchange). Layar yang ditiru: halaman "Trade" — daftar aset crypto dengan panel "Make a trade" di kanan. BUKAN homepage marketing dan BUKAN AI Anchor Reserve Craft Google.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site anchorreservecraft.example (homepage, bukan layar Trade); Fase 0 dari pembukaan capture Mobbin di browser. Build mengikuti Fase 0.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (web app bursa crypto dengan banyak halaman di balik navigasi atas). Pada pass ini yang dibangun HANYA SATU LAYAR: halaman "Trade" seperti yang ter-capture.
- Navigasi atas (seperti teramati di Fase 0, dari kiri ke kanan): "Exchange", "Primary", "Home", "Trade" (terpilih), "Stake", "Portfolio", "Join Derivatives Leaderboard", "$ SGD", "Transfer", ikon bel, avatar.
  - URL tiap item nav TIDAK tercatat — lihat section 12. "Exchange" / "Primary" tampaknya pengalih mode/pengalih produk di kiri top bar; fungsi persisnya tidak tercatat.
  - Logo/wordmark Anchor Reserve Craft di top bar TIDAK tercatat di Fase 0 (tidak ada label logo yang dicatat) — lihat section 12.
- Halaman lain yang disebut nav (Home, Stake, Portfolio, Derivatives Leaderboard): isi TIDAK tercatat dan TIDAK dibangun pada pass ini.
- Halaman di balik login: halaman Trade ini sendiri adalah halaman aplikasi yang umumnya memerlukan akun/login — isi di balik login TIDAK dimasuki saat observasi; yang ditiru hanya tampilan layar yang ter-capture.
- Sifat konten: konten DINAMIS — harga, perubahan 24 jam, dan saldo adalah data live yang berubah; nilai yang ditampilkan di sini adalah snapshot observasi 22 Nov 2026, bukan live. Tidak ada video, audio, peta, atau embed 3D yang teramati di layar ini. Bahasa: Inggris (mata uang tampilan: SGD — "$ SGD"). Mode gelap/terang: tidak ada toggle yang teramati; halaman putih dengan top bar hitam.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Top bar: hitam (perkiraan visual: #000000–#111111).
- Halaman: putih (perkiraan visual: #ffffff).
- Teks utama: hitam/near-black (perkiraan visual: #111111–#1a1a1a).
- Teks sekunder/label: abu-abu (perkiraan visual: #6b7280–#8a8f98).
- Chip filter terpilih "All": hitam dengan teks putih (perkiraan visual: #000000).
- Chip filter lain: latar abu terang/putih dengan teks gelap (perkiraan visual: #f3f4f6).
- Kenaikan harga: hijau (perkiraan visual: #16a34a–#22c55e).
- Penurunan harga: merah (perkiraan visual: #dc2626–#ef4444).
- Garis pemisah baris tabel: abu sangat terang (perkiraan visual: #e5e7eb–#f0f0f0).
- Tombol "Review order": abu, nonaktif (perkiraan visual: #e5e7eb dengan teks #9ca3af).
- Tab "Buy" terpilih: teks gelap dengan garis bawah/penanda aktif (detail penanda tidak tercatat — lihat section 12).
- Ikon koin: berwarna per aset (oranye Bitcoin, abu-ungu Ether, ungu-hijau Solana, dst.) — warna persis tiap ikon tidak tercatat; di replika dipakai lingkaran berwarna sebagai stand-in.
- Tidak ada warna aksen merek lain yang teramati di layar ini. Tidak ada gradien yang teramati.

## 4. TIPOGRAFI
- Satu keluarga sans-serif bersih di seluruh layar (nama font TIDAK tercatat — tidak ada nama font yang dipublikasikan Anchor Reserve Craft dan tidak ada analisis pihak ketiga yang dipakai; jangan karang nama font).
- Judul halaman "Trade": besar, tebal (bold, teramati).
- Nama aset: medium/bold; simbol ticker (BTC, ETH, dst.): teks sekunder abu-abu, lebih kecil.
- Harga dan angka: angka tabular, ukuran body; perubahan 24 jam dan % change seukuran harga atau sedikit lebih kecil.
- Label kecil ("Frequency", "Amount", "SGD balance"): teks sekunder abu-abu, ukuran kecil.
- Chip filter: teks kecil, medium weight; chip terpilih "All" teks putih di latar hitam.
- Tombol "Review order": teks medium, abu-abu (nonaktif).
- Berat font: seperti teramati — judul dan nama aset lebih tebal dari teks sekunder. Jangan dibuat extra-bold.
- Radius sudut: chip filter dan tombol jumlah ($50/$100/...) membulat kecil; panel "Make a trade" dan input amount sudut membulat kecil; tidak ada sudut membulat besar yang teramati.
- Bayangan: tidak ada bayangan menonjol yang teramati; panel kanan tampak datar dengan garis pemisah tipis.

## 5. LAYOUT UMUM
- Desktop landscape, lebar viewport replika 1440×900.
- Top bar hitam satu baris penuh lebar (full-bleed), tinggi sekitar 56 px.
- Di bawah top bar: halaman putih dua kolom — kolom kiri lebar (daftar aset: judul "Trade", pencarian, chip filter, tabel) dan panel kanan sempit (~340–360 px) "Make a trade".
- Padding sisi konten sekitar 24–32 px (perkiraan visual).
- Tabel: 4 kolom — "Asset", "Price", "24hr Change", "% Change" — dengan garis pemisah tipis antar baris.
- Panel kanan: kartu/panel vertikal dengan tab Buy/Sell/Convert di atas, lalu Frequency, Amount, pilihan jumlah cepat, pemilih aset, saldo, "Instant >", dan tombol "Review order" di bawah.
- Tidak ada footer yang terlihat di capture (halaman terpotong di bawah baris Chainlink) — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Halaman "Trade" (atas ke bawah):
1. Top bar hitam (nav)
2. Judul halaman "Trade" + pencarian "Search for assets"
3. Chip filter (All, Watchlist, Top movers, Top traded, Recently launched, Meme, Metaverse, DeFi, Stablecoins)
4. Tabel aset — header kolom: "Asset", "Price", "24hr Change", "% Change"
5. Baris aset (yang terlihat): Bitcoin, Ether, Solana, XRP, Tether, Dogecoin, Chainlink — baris di bawah Chainlink terpotong di bawah capture
6. Panel kanan "Make a trade" (sejajar dengan tabel, dari atas ke bawah):
   - Judul "Make a trade"
   - Tab: "Buy" (terpilih) / "Sell" / "Convert"
   - "Frequency" — "Once"
   - "Amount" — "$ 0 / SGD"
   - Tombol jumlah cepat: "$50", "$100", "$500", "$1000"
   - Pemilih aset: "BTC / Bitcoin"
   - "SGD balance / $10.00 SGD"
   - "Instant >"
   - Tombol "Review order" (abu, nonaktif)

## 7. PER SECTION
### 7.1 Top bar (hitam)
- Item dari kiri ke kanan (verbatim, sesuai urutan tercatat di Fase 0): "Exchange", "Primary", "Home", "Trade" (terpilih), "Stake", "Portfolio", "Join Derivatives Leaderboard", "$ SGD", "Transfer", ikon bel, avatar.
- "Trade" terpilih — ditandai sebagai item aktif (gaya penanda persis tidak tercatat — lihat section 12).
- "$ SGD" adalah pemilih mata uang tampilan (SGD). "Transfer" adalah tombol/aksi.
- Ikon bel (notifikasi) dan avatar pengguna di ujung kanan; isi/detail avatar tidak tercatat.
- Logo/wordmark Anchor Reserve Craft: tidak tercatat di Fase 0 — lihat section 12.

### 7.2 Judul halaman + pencarian
- Judul (verbatim): "Trade"
- Pencarian (verbatim): "Search for assets" — tercatat sebagai teks pencarian di bawah/bersebelahan judul. Apakah ini placeholder input atau label tidak tercatat pasti — di replika dibangun sebagai kolom input pencarian dengan placeholder "Search for assets" (lihat section 12).
- Tidak ada tombol lain di baris judul yang tercatat.

### 7.3 Chip filter
- Chip (verbatim, sesuai urutan): "All" (terpilih, hitam), "Watchlist", "Top movers", "Top traded", "Recently launched", "Meme", "Metaverse", "DeFi", "Stablecoins".
- "All" terpilih: latar hitam, teks putih. Chip lain tidak terpilih.
- Perilaku klik chip (apakah memfilter tabel) TIDAK teramati secara langsung — diasumsikan sebagai filter daftar aset (model interaksi standar filter), tetapi perilaku hasil filter TIDAK tercatat; di replika chip "All" aktif dan chip lain tidak mengubah isi (lihat section 8 dan 12).

### 7.4 Tabel aset — header kolom
- Header kolom (verbatim): "Asset", "Price", "24hr Change", "% Change".
- Urutan kolom: Asset | Price | 24hr Change | % Change.

### 7.5 Tabel aset — baris (snapshot 22 Nov 2026, BUKAN nilai live)
Pola tiap baris: ikon koin berwarna + nama aset + simbol ticker | harga | perubahan 24 jam (mata uang) | % change. Kenaikan hijau, penurunan merah. Baris (verbatim):
1. "Bitcoin" / "BTC" / "$141,772.32" / "+$3,141.04" / "+2.27%"
2. "Ether" / "ETH" / "$4,302.95" / "+$43.97" / "+1.03%"
3. "Solana" / "SOL" / "$322.740" / "+$6.460" / "+2.04%"
4. "XRP" / "XRP" / "$4.18877" / "-$0.01773" / "-0.42%" — bintang terisi (ikon bintang/watchlist terisi pada baris ini)
5. "Tether" / "USDT" / "$1.349" / "+$0.000" / "+0.03%"
6. "Dogecoin" / "DOGE" / "$0.44567" / "-$0.00173" / "-0.39%"
7. "Chainlink" / "LINK" / "$32.81888" / "+$1.13480" / "% Change" TIDAK TERVERIFIKASI — tersembunyi di balik tombol "See similar" Mobbin (bukan bagian layar); TIDAK dikarang, ditandai sebagai belum terverifikasi.
- Baris di bawah Chainlink terpotong di bawah capture — jumlah total aset dan isi baris selanjutnya TIDAK tercatat.
- Status bintang (watchlist) pada baris selain XRP TIDAK tercatat — hanya XRP yang dicatat berbintang terisi.
- Format angka dipertahankan persis seperti tercatat, termasuk jumlah desimal yang berbeda-beda ("$322.740" tiga desimal, "$4.18877" lima desimal, "$1.349" tiga desimal).

### 7.6 Panel kanan — "Make a trade"
- Judul (verbatim): "Make a trade"
- Tab (verbatim): "Buy" (terpilih) / "Sell" / "Convert".
- Label (verbatim): "Frequency" — nilai: "Once".
- Label (verbatim): "Amount" — field: "$ 0" / "SGD" (angka 0 dengan mata uang SGD).
- Tombol jumlah cepat (verbatim): "$50", "$100", "$500", "$1000".
- Pemilih aset (verbatim): "BTC" / "Bitcoin".
- Saldo (verbatim): "SGD balance" / "$10.00 SGD".
- Baris (verbatim): "Instant >" — label dengan chevron kanan.
- Tombol (verbatim): "Review order" — abu-abu, NONAKTIF (karena amount $0).
- Tidak ada teks, field, atau tombol lain yang tercatat di panel ini.

## 8. KOMPONEN & INTERAKSI
- Top bar: navigasi statis; item "Trade" aktif. Perilaku hover/dropdown TIDAK tercatat.
- Pencarian "Search for assets": kolom pencarian; perilaku hasil pencarian TIDAK tercatat (tidak diamati mengetik).
- Chip filter: "All" aktif (hitam). Perilaku klik chip lain TIDAK teramati — di replika chip tidak mengubah isi tabel (hanya keadaan aktif "All" yang direplikasi); jangan membangun logika filter yang tidak terverifikasi.
- Tabel aset: daftar statis (snapshot). Tidak ada sort yang teramati (klik header kolom tidak diamati). Tidak ada pagination/load more yang terlihat — baris berlanjut di bawah capture (terpotong).
- Bintang watchlist: XRP berbintang terisi. Keadaan bintang baris lain dan perilaku klik bintang TIDAK tercatat.
- Panel "Make a trade": tab Buy terpilih; Sell/Convert tidak terpilih. Perilaku ganti tab TIDAK diamati — di replika tab ditampilkan statis dengan Buy aktif (jangan membangun alur Sell/Convert yang isinya tidak tercatat).
- "Frequency" = "Once": nilai tunggal yang teramati; opsi frequency lain TIDAK tercatat.
- "Amount": "$ 0 / SGD". Tombol jumlah cepat $50/$100/$500/$1000 teramati; perilaku kliknya TIDAK diamati — di replika tombol ditampilkan statis.
- "Instant >": baris dengan chevron; tujuan/isi di baliknya TIDAK tercatat.
- "Review order": NONAKTIF (abu-abu) karena amount $0. Alur order TIDAK diamati sampai selesai; tidak ada transaksi yang dilakukan saat observasi.
- Warna harga: kenaikan hijau, penurunan merah — keadaan akhir statis (snapshot), bukan animasi live.
- Animasi: tidak ada animasi yang teramati/dicatat di layar ini (tidak ada loader, tidak ada scramble/glitch, tidak ada ticker bergerak yang tercatat).

### §8A ANIMASI — PER GERAKAN (detail)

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
- State: empty/loading/error state TIDAK tercatat. Hover state TIDAK tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout yang teramati sampai selesai di layar ini.
- Alur yang terlihat sebagian (tidak diselesaikan): pilih aset (BTC/Bitcoin) → isi Amount ($0) → "Review order" (nonaktif). Langkah setelah "Review order" TIDAK tercatat — jangan dibangun.
- Navigasi: klik item top bar → halaman terkait (isi halaman lain tidak tercatat, tidak dibangun).
- Tidak ada transaksi yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture Mobbin, viewport replika 1440×900).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom menumpuk di viewport sempit) — itu ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA konten homepage anchorreservecraft.example (hero "Smarter predictions.", "Powered by Grok", "Monitoring Live", market prediksi Sports/Culture/Economics/Politics, "How to make a prediction", "Built for Advanced Traders", sertifikasi ISO/SOC, "A safe place for your crypto", produk Earn/Custody/Credit Card, footer) — semua itu dari catatan Fase 1 Tole tentang homepage, BUKAN dari layar Trade yang di-capture. Replika TIDAK membangunnya.
- TIDAK ADA fee strip, TIDAK ADA "Download the app" CTA, TIDAK ADA jalur "Trade crypto / Predict outcomes" di layar ini.
- TIDAK ADA footer yang terlihat di capture.
- TIDAK ADA logo/wordmark yang tercatat di top bar (lihat section 12) — bukan berarti tidak ada di aslinya; hanya tidak tercatat.
- TIDAK ADA tombol CTA di area tabel selain panel "Make a trade".
- TIDAK ADA form lain, kolom pencarian kedua, keranjang, checkout, popup, modal, banner cookie, atau newsletter yang teramati di layar ini.
- TIDAK ADA loader/preloader yang teramati.
- TIDAK ADA grafik/chart harga di layar ini (hanya tabel angka).
- TIDAK ADA pemutar video/audio, peta, atau 3D.
- TIDAK ADA toggle gelap/terang se-situs yang teramati.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan MENAMBAH fee strip, jalur hero dua arah, teks risiko prediksi, dan "memperbaiki" fokus homepage — itu instruksi format audit lama, BUKAN layar yang di-capture. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan apa pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole mendeskripsikan homepage anchorreservecraft.example (prediksi + Grok + trust/regulasi) dari text fetch live site; Fase 0 mendeskripsikan layar "Trade" dari capture Mobbin. Keduanya adalah halaman yang BERBEDA dari situs yang sama. Build mengikuti Fase 0 (layar yang di-capture). Homepage Tole tidak dibangun di pass ini; bila homepage juga mau direplikasi, perlu observasi terpisah.
- "% Change" Chainlink (LINK): TIDAK TERVERIFIKASI — tersembunyi di balik tombol "See similar" Mobbin (chrome Mobbin, bukan bagian layar). TIDAK dikarang; di replika ditandai sebagai belum terverifikasi.
- Baris aset di bawah Chainlink: terpotong di bawah capture — jumlah total aset, nama, dan harga baris selanjutnya TIDAK tercatat.
- Logo/wordmark Anchor Reserve Craft di top bar: tidak tercatat di Fase 0 — bentuk/teks/posisinya tidak terverifikasi. Di replika, top bar dimulai dari item "Exchange" seperti urutan tercatat; tidak ada wordmark yang dikarang.
- "Search for assets": tidak tercatat pasti apakah ini placeholder kolom input atau label/teks lain. Di replika dibangun sebagai input pencarian dengan placeholder tersebut.
- Status bintang watchlist pada baris selain XRP: tidak tercatat (hanya XRP yang dicatat berbintang terisi).
- Penanda aktif nav "Trade" dan tab "Buy": gaya penanda persis (garis bawah? latar? warna?) tidak tercatat — replika memakai penanda yang wajar (teks putih/tebal + garis bawah) dan menandainya sebagai pendekatan.
- URL tiap item nav (Home, Stake, Portfolio, Join Derivatives Leaderboard, Transfer) TIDAK tercatat.
- Fungsi persis "Exchange" / "Primary" di kiri top bar TIDAK tercatat.
- Detail ikon bel dan avatar (ada badge? foto?) TIDAK tercatat.
- Isi di balik "Instant >" TIDAK tercatat.
- Opsi "Frequency" selain "Once" TIDAK tercatat.
- Perilaku klik chip filter, header kolom (sort), bintang, tombol jumlah cepat, dan tab Sell/Convert TIDAK diamati — jangan diasumsikan.
- Footer halaman Trade (di bawah area terpotong) TIDAK tercatat — tidak dibangun.
- Semua harga/angka adalah snapshot 22 Nov 2026 (capture Mobbin), bukan nilai live — harga live akan berbeda.
- Semua nilai hex adalah perkiraan visual dari capture, bukan nilai stylesheet Anchor Reserve Craft. Tidak ada nama font yang terverifikasi.
- Perilaku tablet/mobile: belum terverifikasi.
- Loader/preloader: tidak teramati di layar ini — tidak terverifikasi apakah ada.
- Judul halaman (title tag): tidak tercatat.
- Ikon koin: warna persis tiap ikon tidak tercatat — replika memakai lingkaran berwarna + simbol sebagai stand-in, dicatat sebagai perbedaan di laporan verifikasi.
- Chrome Mobbin (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian dari layar yang di-capture — tidak dibangun, kecuali penanda bahwa "See similar" menutupi "% Change" Chainlink.
