# Prompt Final Replika 1:1 — SignalBoard

- **URL:** https://signalboard.example
- **JENIS SITUS:** Company profile / fintech Web3 (Ethereum treasury — homepage + halaman ETH Dashboard)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md) + replika-sharplink-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website SignalBoard (https://signalboard.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Isi disclaimer di spesifikasi adalah RINGKASAN (parafrase) — JANGAN sajikan sebagai kutipan verbatim; hanya baris tebal "Tooltips are an integral part of this dashboard and should be read in conjunction when evaluating these metrics." yang dikutip verbatim.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Semua nilai dashboard adalah snapshot observasi 26 Nov 2026 — tampilkan persis seperti di spesifikasi, jangan klaim masih berlaku sekarang.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. Pemberitahuan cookie ADA di spesifikasi (di ATAS homepage) — tampilkan apa adanya. TIDAK ADA popup, TIDAK ADA age gate — jangan tambahkan.
5. JANGAN TAMBAH PERTANYAAN FAQ. Seksi "FAQ" hanya heading — pertanyaan/jawaban tidak tertangkap; jangan karang pertanyaan FAQ.
6. JANGAN UBAH MODEL INTERAKSI. Teks hero dan tombol fade/slide masuk saat load; teks seksi fade masuk dari abu-abu ke putih saat scroll; objek 3D metalik di "Opportunity" tetap fixed/terlihat sementara teks scroll melewatinya; grafik dan angka dashboard tampil setelah status "LOADING...".
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini banyak halaman: homepage + halaman ETH Dashboard (https://signalboard.example) sebagai view terpisah dalam satu file. Jangan jadikan halaman lain; jangan tambah halaman.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build (fade/slide hero, fade seksi, objek 3D fixed, LOADING... dashboard).
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — SignalBoard

- **URL:** https://signalboard.example
- **JENIS SITUS:** Company profile / fintech Web3 (Ethereum treasury — homepage + halaman ETH Dashboard)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: SignalBoard
- URL: https://signalboard.example
- Judul tab: "SignalBoard : Home"
- Judul halaman kedua: "SignalBoard: ETH Dashboard"
- Jenis situs: Company profile / fintech Web3 (Ethereum treasury platform)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://signalboard.example)
- Halaman kedua: ETH Dashboard (https://signalboard.example judul "SignalBoard: ETH Dashboard").
- Link nav lain ("ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "Learn more about us →", "VIEW PRESS RELEASE", "PRIVACY POLICY", "TERMS OF USE", link sosial, "BACK TO TOP") TIDAK dibuka saat observasi — isinya BELUM TERAMATI.
- Halaman di balik login / paywall: tidak ada yang dibuka (tidak ada login di situs ini).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar biru gelap/hitam pekat, teks putih.
- Aksen biru terang (tombol, highlight, kata "ETH", garis grafik).
- Merah/pink dipakai untuk catatan "NOT LIVE OUTSIDE MARKET HOURS".
- Teks body lebih kecil sans-serif putih abu-abu muda.
- Kartu gelap dengan glow biru (kartu CTA "ETH Dashboard").
- Objek 3D perak metalik besar di seksi "Opportunity".
- Bentuk "S" biru menyala samar di tengah hero.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar, tebal, sans-serif polos ("Ethereum with an Edge", "ETH, the most promising asset class for the next decade").
- Teks body lebih kecil, sans-serif putih abu-abu muda.
- Heading "Key Metrics" ditampilkan di dokumen sebagai huruf berjarak; di layar terbaca "Key Metrics".
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Pemberitahuan cookie di ATAS homepage (bukan bawah): "THIS WEBSITE USES COOKIES TO IMPROVE YOUR EXPERIENCE. BY CONTINUING TO BROWSE THE SITE YOU AGREE TO OUR PRIVACY POLICY" + tombol "X" penutup di kanan; dibiarkan apa adanya — TIDAK diterima dan X TIDAK diklik.
- Header: biru gelap/hitam, teks putih; kiri logo "SignalBoard" (tanda chevron berlapis/garis bertumpuk + wordmark); kanan berurutan "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "ETH DASHBOARD" (item terakhir punya kotak/titik biru kecil di depannya dan tampak disorot/aktif). Header sticky.
- Hero: teks putih sangat besar di gradien biru gelap-hitam dengan bentuk "S" biru menyala samar di tengah; dua tombol; kiri bawah "PROUDLY LISTED ON" + logo "Nasdaq" putih; tengah bawah paragraf intro; kanan bawah kartu berita.
- Seksi "Opportunity": seksi panjang gradien biru gelap dengan objek 3D perak metalik besar yang tetap terlihat saat scroll.
- Footer: latar hitam, teks putih; atas sign-up email; blok Nasdaq/SBET; kolom "NAVIGATION" dan "SOCIAL"; tombol "BACK TO TOP"; baris bawah "© 2026 SignalBoard INC. ALL RIGHTS RESERVED".
- Tidak ada popup, tidak ada age gate.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://signalboard.example)
1. Pemberitahuan cookie di atas ("THIS WEBSITE USES COOKIES TO IMPROVE YOUR EXPERIENCE. BY CONTINUING TO BROWSE THE SITE YOU AGREE TO OUR PRIVACY POLICY" + tombol "X")
2. Header ("SignalBoard" + "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "ETH DASHBOARD")
3. Hero ("Ethereum with an Edge" + dua tombol + "PROUDLY LISTED ON" / "Nasdaq" + paragraf intro + kartu berita "COMPANY NEWS")
4. "Key Metrics" (tab "SBET" / "ETH" + kartu gelap grafik garis + "Data as of Nov 23, 2026 09:00 AM ET" + "Source: Etherscan" + tombol "Explore the ETH Dashboard")
5. Proposition "Ethereum with an edge" (3 kartu bernomor)
6. "ETH, the most promising asset class for the next decade"
7. "Leadership" (foto Joseph Lubin + teks + tombol "Learn more about us →")
8. "Opportunity" (objek 3D perak metalik + 3 kartu + metrik "4.16" / "ETH per 1,000 shares")
9. Kartu CTA "ETH Dashboard" (kartu gelap, glow biru)
10. "News" (6 press-release)
11. "FAQ" (heading SAJA — pertanyaan/jawaban tidak tertangkap)
12. Footer (sign-up + Nasdaq/SBET + "NAVIGATION" + "SOCIAL" + "BACK TO TOP" + "© 2026 SignalBoard INC. ALL RIGHTS RESERVED")

### Halaman kedua — ETH Dashboard (https://signalboard.example)
1. Header (sama)
2. Heading "Key Metrics" + status "LOADING..." lalu nilai live (12 metrik)
3. Baris "Securities market data last updated: November 25, 2026 7:59:34 PM ET"
4. Heading "Disclaimer" + baris tebal verbatim + ringkasan isi disclaimer (parafrase, BUKAN kutipan verbatim)
5. Footer (mengulang sign-up, blok Nasdaq/SBET, navigasi, link sosial, "© 2026 SignalBoard INC. ALL RIGHTS RESERVED")

## 7. PER SECTION

### 7.1 Pemberitahuan cookie (atas homepage)
- "THIS WEBSITE USES COOKIES TO IMPROVE YOUR EXPERIENCE. BY CONTINUING TO BROWSE THE SITE YOU AGREE TO OUR PRIVACY POLICY" dengan tombol "X" penutup di kanan.
- Dibiarkan apa adanya — TIDAK diterima dan X TIDAK diklik.

### 7.2 Header
- Header biru gelap/hitam, teks putih. Kiri: logo "SignalBoard" (tanda chevron berlapis/garis bertumpuk + wordmark). Kanan, berurutan: "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "ETH DASHBOARD" (item terakhir punya kotak/titik biru kecil di depannya dan tampak disorot/aktif).
- Tidak ada ikon search, cart, akun, atau bahasa.
- Header tetap terlihat saat scroll (sticky); saat scroll latar header tetap gelap dan menu tetap di atas.
- Layout mobile/menu tidak diuji.

### 7.3 Hero
- Teks putih sangat besar di gradien biru gelap-hitam dengan bentuk "S" biru menyala samar di tengah: "Ethereum with an Edge".
- Dua tombol: "EXPLORE THE DASHBOARD →" (latar putih, teks gelap, panah biru) dan "SEE INVESTOR INFORMATION →" (latar gelap tembus pandang, teks putih).
- Kiri bawah: "PROUDLY LISTED ON" + logo "Nasdaq" putih.
- Tengah bawah: "SignalBoard is the institutional-grade Ethereum treasury platform giving investors a smarter, more productive access vehicle to ETH."
- Kanan bawah, kartu berita: "COMPANY NEWS" / "OCT 27, 2026" / "SignalBoard to Host Q3 2026 Earnings Call November 9 at 8:30 AM ET" dengan panah "→".
- Pada load pertama halaman awalnya tampil sebagai layar putih kosong di screenshot sebelum hero gelap ter-render.

### 7.4 "Key Metrics" (homepage)
- "Key Metrics" (heading ditampilkan di dokumen sebagai huruf berjarak; di layar terbaca "Key Metrics").
- Tab: "SBET" dan "ETH" (SBET terpilih).
- Kartu gelap dengan grafik garis, label sumbu "$8", "$6", "$4", "$2", "$0", "TOTAL ETH HOLDINGS", "896,476", "STAKING REWARDS", "32,293 ETH".
- CATATAN: di satu screenshot angka holdings besar di kanan atas kartu grafik sebagian terpotong di tepi kartu dan tidak sepenuhnya terbaca di frame itu; nilai "896,476" dan "32,293 ETH" terkonfirmasi dari teks halaman.
- Di bawah grafik: "Data as of Nov 23, 2026 09:00 AM ET" dan "Source: Etherscan".
- Tombol: "Explore the ETH Dashboard".

### 7.5 Proposition — "Ethereum with an edge"
- Heading "Ethereum with an edge" dan baris intro, lalu tiga kartu bernomor:
  - "01. Secure Foundation" — "SignalBoard runs custody and governance to institutional standards across security, control, and risk."
  - "02. Nasdaq Listed" — "SignalBoard, a Nasdaq-listed company, provides a familiar, transparent vehicle for ETH exposure."
  - "03. Built with Consensys" — "We’re partners with Consensys, the leading Ethereum software company. SignalBoard has a strong relationship with its leadership team and is supported by Consensys leadership, including Chairman Joseph Lubin."

### 7.6 "ETH, the most promising asset class for the next decade"
- "ETH, the most promising asset class for the next decade" (heading besar, dengan "ETH" berwarna biru).
- Teks: "ETH emergence as global rails for digital finance is now undeniable, with stablecoins and tokenized assets becoming the infrastructure for global finance. SignalBoard is building the premier institutional-grade Ethereum treasury, positioned at the heart of this transformation."

### 7.7 "Leadership"
- Foto Joseph Lubin, pria berjanggut berjas gelap, latar gelap, tangan terkatup.
- "Joseph Lubin" / "Chairman".
- Teks: "SignalBoard is led by former BlackRock executive Joseph Chalom as Co-CEO, alongside Ethereum co-founder Joseph Lubin as Chairman of the Board and a world-class team of financial and crypto experts."
- Tombol: "Learn more about us →".

### 7.8 "Opportunity"
- Seksi panjang di gradien biru gelap dengan objek 3D perak metalik besar (bentuk reflektif, berputar/cairan-logam) yang tetap terlihat saat scroll.
- Tiga kartu:
  - "The Next-Gen Asset" — "By combining native protocol rewards with disciplined capital management, SignalBoard targets the growth of its ETH per share over time, aiming to deliver sustainable value creation."
  - "Built to Compound" — "ETH generates native yield from staking. SignalBoard takes a disciplined approach to this yield to grow its ETH per share, giving shareholders exposure to ETH while also increasing the amount of ETH behind every share over time."
  - "ETH Concentration" — "This is SignalBoard's key metric. It represents the amount of ETH each share commands. It measures the ETH concentration — the ETH backing each share — and we aim to grow this figure through disciplined strategy and management."
- Ada juga metrik "4.16" ditampilkan dengan "ETH per 1,000 shares" di seksi ini (label ditampilkan di teks sebagai "ETH per 1,000 shares" di samping angka 4.16).

### 7.9 Kartu CTA "ETH Dashboard"
- Kartu call-to-action "ETH Dashboard" (kartu gelap, glow biru): "ETH Dashboard" / "Discover our interactive ETH dashboard with real-time financial metrics, share price, and ETH holdings."
- Tombol: "EXPLORE THE DASHBOARD →" dan "SEE INVESTOR INFORMATION →".

### 7.10 "News"
- Heading "News" dengan daftar press-release:
  - "OCT 27, 2026" / "SignalBoard to Host Q3 2026 Earnings Call November 9 at 8:30 AM ET" / "VIEW PRESS RELEASE"
  - "OCT 24, 2026" / "SignalBoard Receives Nasdaq Noncompliance Notice Regarding Minimum Bid Price Requirement" / "VIEW PRESS RELEASE"
  - "OCT 23, 2026" / "SignalBoard Announces Leadership Appointments to Deepen Digital-Asset Expertise" / "VIEW PRESS RELEASE"
  - "OCT 22, 2026" / "SignalBoard Announces Management Changes" / "VIEW PRESS RELEASE"
  - "OCT 21, 2026" / "SignalBoard Appoints Joseph Chalom as Co-Chief Executive Officer" / "VIEW PRESS RELEASE"
  - "OCT 20, 2026" / "SignalBoard Reports $10.5M in Q2 2026 Revenue and $1.6B Cash and Cash Equivalents as of September 30, 2026" / "VIEW PRESS RELEASE"

### 7.11 "FAQ"
- "FAQ" (heading SAJA — pertanyaan/jawaban ada di struktur halaman tapi teks pertanyaan FAQ individual TIDAK tercantum di tampilan teks yang ditangkap, jadi TIDAK dikutip — ini celah, bukan tebakan; jangan karang pertanyaan FAQ).

### 7.12 Footer
- Latar hitam, teks putih. Atas: "Sign up to stay sharp:" dengan field "Enter your email" dan tombol "SIGN UP SIGN UP" (tidak diisi, tidak dikirim).
- "SignalBoard IS PROUDLY LISTED ON" / "NASDAQ" / "UNDER THE TRADING SYMBOL" / "SBET".
- Kolom: "NAVIGATION" — "Home", "About", "Contact", "Investors", "Opportunity", "ETH Dashboard", "PRIVACY POLICY", "TERMS OF USE"; "SOCIAL" — "Facebook", "Twitter", "LinkedIn".
- Tombol "BACK TO TOP".
- Baris bawah: "© 2026 SignalBoard INC. ALL RIGHTS RESERVED".
- Tidak ada alamat pos, email, atau telepon yang ditampilkan di teks footer yang ditangkap.

### 7.13 Halaman kedua — ETH Dashboard (https://signalboard.example)
- Judul: "SignalBoard: ETH Dashboard".
- Heading "Key Metrics". Awalnya menampilkan "LOADING..." lalu nilai live (semua nilai di bawah adalah snapshot saat observasi 26 Nov 2026 — data live, sudah berubah sejak saat itu; jangan klaim masih berlaku sekarang):
  - "SBET PRICE" "$4.63", "+$0.09 (+1.98%)", grafik Mei–Nov, sumbu 4–12
  - "ETH PRICE" "$1,686", "+$27.34 (1.65%)", grafik 1.5K–3K
  - "MARKET CAP" "$997.18M"
  - "AVG DAILY VOLUME (30D)" "$62.65M"
  - "TOTAL ETH HOLDINGS" "896,476" "*AS OF NOVEMBER 23, 2026 09:00 AM ET"
  - "STAKING REWARDS" "32,293 ETH" "*AS OF NOVEMBER 23, 2026 09:00 AM ET"
  - "ETH NAV" "$1.51B" "BASED ON CURRENT ETH PRICE"
  - "ETH CONCENTRATION (ETH PER 1,000 SHARES)" "4.16" "*AS OF NOVEMBER 23, 2026 09:00 AM ET"
  - "SignalBoard NAV" "$1.55B"
  - "BASIC-EQUIVALENT NAV PER SHARE" "$7.19"
  - "BASIC MNAV" "0.64x" "NOT LIVE OUTSIDE MARKET HOURS"
  - "FULLY DILUTED MNAV" "0.70x" "NOT LIVE OUTSIDE MARKET HOURS"
- Baris: "Securities market data last updated: November 25, 2026 7:59:34 PM ET".
- Tiap metrik punya kontrol "More information" (i).
- Heading "Disclaimer", dengan baris tebal verbatim: "Tooltips are an integral part of this dashboard and should be read in conjunction when evaluating these metrics."
- RINGKASAN ISI DISCLAIMER (parafrase — BUKAN kutipan verbatim kata-per-kata; hanya baris tebal di atas yang dikutip verbatim): informasi dan metrik diberikan hanya untuk tujuan informasi dan tidak boleh diandalkan untuk keputusan investasi; tidak ada yang terkandung di sini merupakan saran pajak, hukum, asuransi, atau investasi, rekomendasi atau penawaran untuk menjual, atau ajakan penawaran untuk membeli, sekuritas apa pun; tren pasar historis bukan indikator yang dapat diandalkan atas perilaku pasar masa depan atau kinerja masa depan yang sebenarnya; semua investasi mengandung risiko dan tidak ada jaminan kinerja positif; periode waktu dan kondisi pasar yang berbeda dapat menghasilkan hasil yang jauh berbeda; instrumen yang disertakan tidak diasuransikan FDIC, dapat kehilangan nilai, dan tidak dijamin oleh bank mana pun; informasi pihak ketiga diperoleh dari sumber yang diyakini dapat diandalkan tetapi tidak dijamin; metrik mungkin tidak sepenuhnya mutakhir; kinerja masa lalu ETH, staking rewards, atau harga saham tidak boleh diandalkan sebagai indikasi kinerja masa depan. Disebutkan juga bahwa investor tidak boleh terlalu mengandalkan informasi dan harus meninjau faktor risiko dalam pengajuan perusahaan ke U.S. Securities and Exchange Commission ("SEC"), dan bahwa ETH Concentration, ETH NAV, dan metrik tertentu lainnya dapat dianggap "key performance indicators" ("KPIs") yang dihitung seperti yang ditentukan di dashboard, bukan sesuai dengan U.S. generally accepted accounting principles ("GAAP"), dengan keterbatasan inheren termasuk tidak memperhitungkan liabilitas yang ada dan masa depan, dan bahwa metrik tersebut tidak boleh dipahami sebagai ukuran kinerja keuangan, valuasi, atau likuiditas.
- Footer dashboard mengulang sign-up, blok Nasdaq/SBET, navigasi, link sosial, dan "© 2026 SignalBoard INC. ALL RIGHTS RESERVED".

## 8. KOMPONEN & INTERAKSI

- Saat load, teks hero dan tombol fade/slide masuk.
- Saat scroll, teks seksi fade masuk dari abu-abu ke putih (teramati sebagai teks sebagian pudar saat scroll).
- Objek 3D metalik di seksi "Opportunity" tetap fixed/terlihat sementara teksnya scroll melewatinya.
- Grafik dan angka dashboard load setelah status "LOADING...".
- Pada load pertama screenshot putih kosong sebelum hero ter-render.
- Nilai countdown/market live adalah data, bukan animasi.
- Cookie notice di atas homepage dibiarkan apa adanya — TIDAK diterima dan X TIDAK diklik.
- Tab "SBET" / "ETH" di kartu "Key Metrics": SBET terpilih; tab "ETH" tidak diklik — BELUM TERAMATI.
- FAQ: pertanyaan/jawaban ada di struktur halaman tapi teksnya tidak tertangkap — BELUM TERAMATI (model interaksinya tidak diketahui: accordion atau tampil semua).
- Link yang tujuannya belum teramati (tidak diklik): "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "Learn more about us →", "VIEW PRESS RELEASE" (6 item), "PRIVACY POLICY", "TERMS OF USE", link sosial ("Facebook", "Twitter", "LinkedIn"), "BACK TO TOP", tombol "SEE INVESTOR INFORMATION →".
- Form sign-up "Enter your email" + tombol "SIGN UP SIGN UP" tidak diisi, tidak dikirim.
- Tidak ada popup, tidak ada age gate.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Teks hero dan tombol fade/slide masuk | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Teks seksi fade masuk dari abu-abu ke putih saat scroll | Scroll — seksi | Terverifikasi | tidak tercatat |
| 3 | Objek 3D metalik di "Opportunity" tetap fixed/terlihat sementara teks scroll melewatinya | Scroll — seksi "Opportunity" | Terverifikasi | tidak tercatat |
| 4 | Grafik dan angka dashboard tampil setelah status "LOADING..." | Load — halaman ETH Dashboard | Terverifikasi | tidak tercatat |
| 5 | Layar putih kosong sebelum hero gelap ter-render (load pertama) | Load — homepage | Terverifikasi | tidak tercatat |
| 6 | Animasi penggambaran garis grafik Key Metrics saat load | Load — kartu "Key Metrics" | BELUM TERAMATI | tidak tercatat |
| 7 | Tab "SBET" / "ETH" — pergantian grafik saat tab diklik | Klik tab — kartu "Key Metrics" | BELUM TERAMATI | tidak tercatat |
| 8 | FAQ — apakah pertanyaan/jawaban accordion atau tampil semua | Seksi "FAQ" | BELUM TERAMATI | tidak tercatat |
| 9 | Efek hover pada tombol/nav | Hover — header/tombol | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://signalboard.example) → pemberitahuan cookie di atas (dibiarkan, tidak diterima, X tidak diklik) → hero ("Ethereum with an Edge" + dua tombol + "PROUDLY LISTED ON" / "Nasdaq" + paragraf intro + kartu berita) → "Key Metrics" (tab "SBET" terpilih + grafik + "Data as of Nov 23, 2026 09:00 AM ET" + "Source: Etherscan") → proposition "Ethereum with an edge" (3 kartu) → "ETH, the most promising asset class for the next decade" → "Leadership" → "Opportunity" (objek 3D + 3 kartu + metrik "4.16") → kartu CTA "ETH Dashboard" → "News" (6 press-release) → "FAQ" (heading saja) → footer.
2. Buka https://signalboard.example → heading "Key Metrics" → status "LOADING..." → nilai live (12 metrik) → "Securities market data last updated: November 25, 2026 7:59:34 PM ET" → heading "Disclaimer" + baris tebal verbatim + ringkasan isi disclaimer → footer.
3. Alur "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "Learn more about us →", "VIEW PRESS RELEASE", "PRIVACY POLICY", "TERMS OF USE", link sosial, "BACK TO TOP", tombol "SEE INVESTOR INFORMATION →", form sign-up: BELUM TERAMATI (tidak diklik / tidak diisi / tidak dikirim).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified. Layout mobile/menu tidak diuji.

## 11. YANG TIDAK ADA

- TIDAK ADA popup, TIDAK ADA age gate.
- TIDAK ADA ikon search, cart, akun, atau bahasa di header.
- TIDAK ADA pertanyaan/jawaban FAQ yang dikutip (heading saja).
- TIDAK ADA alamat pos, email, atau telepon di teks footer yang ditangkap.
- TIDAK ADA form yang diisi atau dikirim.
- TIDAK ADA sign-in / login.
- TIDAK ADA transaksi / pembelian.

## 12. YANG BELUM PASTI

- Pertanyaan/jawaban FAQ ada di struktur halaman tapi teks pertanyaan individual tidak tercantum di tampilan teks yang ditangkap — jangan karang pertanyaan FAQ.
- Di satu frame scroll angka holdings besar kartu grafik sebagian terpotong di tepi kartu; nilai "896,476" dan "32,293 ETH" terkonfirmasi dari teks halaman.
- Seksi "Opportunity" sangat tinggi dengan area gradien biru kosong yang besar di screenshot antara heading dan kartu.
- Semua nilai dashboard adalah snapshot data live saat observasi 26 Nov 2026 (terakhir diperbarui "November 25, 2026 7:59:34 PM ET") — jangan klaim masih berlaku sekarang.
- Isi disclaimer di §7.13 adalah RINGKASAN (parafrase), bukan kutipan verbatim penuh — hanya baris tebal "Tooltips are an integral part of this dashboard and should be read in conjunction when evaluating these metrics." yang dikutip verbatim.
- Isi di balik link yang tidak dibuka ("ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "Learn more about us →", "VIEW PRESS RELEASE", "PRIVACY POLICY", "TERMS OF USE", link sosial, "BACK TO TOP") BELUM TERAMATI.
- Perilaku tab "ETH" di kartu "Key Metrics" (apakah grafik berubah saat diklik) BELUM TERAMATI.
- Fungsi kontrol "More information" (i) tiap metrik dashboard BELUM TERAMATI (tidak diklik).
- Layout mobile/menu tidak diuji — BELUM TERAMATI.
- Durasi semua animasi: tidak tercatat — jangan karang milidetik.

# INSTRUKSI BUILD

- Build: SATU file mandiri `index.html` (inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar) yang mereplika HOMEPAGE (https://signalboard.example) dengan halaman ETH Dashboard sebagai view terpisah dalam satu file (nav "ETH DASHBOARD" dan tombol "EXPLORE THE DASHBOARD →" membuka view dashboard; kembali ke homepage lewat nav/logo).
- Pemberitahuan cookie tampil di ATAS homepage (bukan bawah): "THIS WEBSITE USES COOKIES TO IMPROVE YOUR EXPERIENCE. BY CONTINUING TO BROWSE THE SITE YOU AGREE TO OUR PRIVACY POLICY" + tombol "X" (X tidak berfungsi — dibiarkan apa adanya saat observasi; jangan buat X menutup banner sebagai klaim perilaku asli — catat di laporan beda).
- Header sticky biru gelap/hitam: logo "SignalBoard" kiri, "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "ETH DASHBOARD" kanan (item terakhir dengan kotak/titik biru kecil di depannya, tampak disorot/aktif).
- Hero: gradien biru gelap-hitam dengan bentuk "S" biru menyala samar; "Ethereum with an Edge" sangat besar; dua tombol; "PROUDLY LISTED ON" + "Nasdaq"; paragraf intro; kartu berita "COMPANY NEWS" / "OCT 27, 2026" / "SignalBoard to Host Q3 2026 Earnings Call November 9 at 8:30 AM ET" + "→".
- Kartu "Key Metrics": tab "SBET" (terpilih) / "ETH" (data-dead — tidak diklik saat observasi); grafik garis diganti representasi garis sederhana dengan label sumbu "$8", "$6", "$4", "$2", "$0"; "TOTAL ETH HOLDINGS" "896,476"; "STAKING REWARDS" "32,293 ETH"; "Data as of Nov 23, 2026 09:00 AM ET"; "Source: Etherscan"; tombol "Explore the ETH Dashboard".
- Seksi "Opportunity": objek 3D perak metalik direpresentasikan sebagai bentuk reflektif statis yang tetap terlihat saat scroll (position sticky); 3 kartu + metrik "4.16" / "ETH per 1,000 shares".
- Seksi "FAQ": tampilkan heading "FAQ" SAJA — jangan tambah pertanyaan/jawaban.
- View dashboard: heading "Key Metrics" + status "LOADING..." sesaat lalu 12 metrik tampil + "Securities market data last updated: November 25, 2026 7:59:34 PM ET" + heading "Disclaimer" + baris tebal verbatim + ringkasan isi disclaimer dengan label jelas bahwa itu ringkasan (parafrase), BUKAN kutipan verbatim + footer yang sama.
- Form sign-up "Enter your email" + tombol "SIGN UP SIGN UP" tidak dikirim (tombol data-dead).
- Link yang tujuannya belum teramati ("ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "Learn more about us →", "VIEW PRESS RELEASE", "PRIVACY POLICY", "TERMS OF USE", link sosial, "BACK TO TOP", "SEE INVESTOR INFORMATION →") diberi data-dead.
- Warna hanya nama warna CSS deskriptif (midnightblue, darkblue, black, white, dodgerblue, deepskyblue, lightgrey, pink, silver, dll) — TANPA kode hex, TANPA rgba()/rgb(), TANPA nama font. Font: sans-serif generik.
- TIDAK ADA popup, TIDAK ADA age gate — jangan tambahkan.

# CATATAN VERIFIKASI

- §8A spek ↔ prompt final: IDENTIK (byte-per-byte).
- Verifikasi build terhadap spesifikasi: node --check pada JS inline, nol kode hex, nol rgba/rgb, nol nama font, verbatim spot-check di spek DAN build.
- Perbedaan yang diketahui (tanpa aset eksternal): foto Joseph Lubin dan objek 3D metalik diganti panel berwarna + deskripsi teks; grafik garis dashboard diganti representasi garis sederhana; jeda "LOADING..." di build adalah pilihan representasi (durasi tidak tercatat).
- Lihat replika-sharplink-com-laporan-beda.md untuk daftar perbedaan lengkap.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://signalboard.example — dicek terminal 27 Nov 2026.
- Homepage: 200  homepage: 1529724 byte.
- CSS eksternal: 8 href di homepage; 8 file, total 630837 karakter.
- Font: {'Archivo': 800, 'Archivo Narrow': 480, 'Archivo,"Archivo Fallback: Arial"': 106, 'Archivo Narrow,"Archivo Narrow Fallback: Arial"': 24, '"Archivo Narrow Fallback: Arial"': 8, '"Archivo Fallback: Arial"': 8, 'Archivo,"Archivo Fallback: Arial",sans-serif': 1}
- Token transisi: tidak ada token --default-transition-duration/--duration-transition di CSS yang terunduh
- Token warna --ds-*: tidak ada
- Hex tersering: {'#000': 5, '#00000080': 2, '#f7f7f5': 2, '#fff': 2, '#00000099': 1, '#676767': 1, '#a9a9a9': 1, '#f3f3f3': 1, '#f3f3f399': 1, '#eeeef01a': 1, '#eeeef00f': 1, '#eeeef00a': 1}
- Elemen utama / inline style transition di HTML: 0 ; H1 class: ['title', 'title', 'title']
- Durasi classes: tidak ada
- Durasi di deklarasi transition/animation (frekuensi): {'500ms': 7, '0ms': 4, '120ms': 3, '250ms': 2, '70ms': 2, '100ms': 1, '300ms': 1, '800ms': 1}
- Easing kata: {'ease-in-out': 18, 'ease-out': 9, 'ease-in': 8, 'ease': 2, 'linear': 1} ; cubic-bezier tersering: {'cubic-bezier(.47,0,.745,.715)': 1, 'cubic-bezier(.39,.575,.565,1)': 1, 'cubic-bezier(.445,.05,.55,.95)': 1, 'cubic-bezier(.55,.085,.68,.53)': 1, 'cubic-bezier(.25,.46,.45,.94)': 1, 'cubic-bezier(.455,.03,.515,.955)': 1, 'cubic-bezier(.55,.055,.675,.19)': 1, 'cubic-bezier(.215,.61,.355,1)': 1}
- @keyframes (0): tidak ada
- Keyframes + durasi pasangan: tidak ada
- Breakpoint min-width px: {'800': 28, '1920': 20} ; max-width px: {'799': 3}
- Border-radius tersering: {'4px': 1, '20px': 1} ; font-size tersering: {'13px': 24, '32px': 22, '24px': 22, '19px': 21, '16px': 21, '88px': 20, '68px': 20, '52px': 20, '44px': 20, '14px': 20}
- Container max-w-[...]: tidak ada ; grid: tidak ada
- File font *_Variable*.woff2: tidak ada
- Class responsif di HTML: tidak ada (sm/md/lg/xl/2xl tidak ditemukan) — mobile: tidak tercatat
- Judul <title>: SignalBoard : Home
- CATATAN TAMBAHAN: 0 @keyframes di 8 file CSS; file `TextReveal` TIDAK berisi satu pun deklarasi animation/transition. Durasi transisi terukur hanya nilai generik (500ms 7×, 120ms 3×, 250ms 2×, 70ms 2×, 100ms, 300ms, 800ms) tanpa nama animasi yang terikat ke baris §8A (hero fade, text reveal, dashboard). Tidak ada yang JELAS milik satu baris §8A.
