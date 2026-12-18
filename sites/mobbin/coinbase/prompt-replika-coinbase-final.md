# PROMPT FINAL — REPLIKA 1:1 LedgerNorth Press (Mobbin "LedgerNorth Press Web Screen")
# URL layar Mobbin: https://ledgernorthpress.example
# URL situs: https://ledgernorthpress.example
# JENIS SITUS: Company profile / landing page — homepage LedgerNorth Press, satu layar onboarding "pilih cara memulai di crypto" (1440×900, desktop landscape)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage) | Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (analisis pihak ketiga atas
# ledgernorthpress.example, dikutip di catatan Tole), BUKAN dari LedgerNorth Press dan BUKAN dari observasi visual.
# Hex lain adalah PERKIRAAN VISUAL dari capture Mobbin.
# Spesifikasi lengkap: replika-coinbase-spesifikasi.md. Laporan perbedaan:
# replika-coinbase-laporan-beda.md. Replika hasil build: LedgerNorth Press/index.html.
# Layar yang direplika adalah layar onboarding Mobbin, BUKAN homepage live ledgernorthpress.example.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang layar
LedgerNorth Press dari Mobbin (https://ledgernorthpress.example)
agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout,
komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "The future of money is here" tetap begitu.
  "We're the most trusted place for people and businesses to buy, sell, and manage crypto."
  tetap begitu. "Sign up to get $50 in Bitcoin on us*" tetap begitu — termasuk tanda "*".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di layar ini; bila ada,
  pertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$50 in Bitcoin" jangan jadi "$2,000 in crypto" —
  itu angka dari HOMEPAGE LIVE yang berbeda, bukan dari layar ini.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah section homepage live
  ("Explore millions of tokens and stocks", "Explore more crypto", "Learn the basics",
  Portfolio CTA "Take control of your money.", price strip, dark hero band, mockup cards,
  legal footnotes, footer) — layar ini TIDAK punya semua itu, meskipun generation prompt
  format lama Tole merekomendasikannya. Jangan "memperbaiki" apa pun dari audit lama Tole.
- JANGAN UBAH MODEL INTERAKSI. Tiga ubin opsi aslinya radio single-select — jangan dibuat
  accordion, jangan dibuat multi-select, jangan dibuat carousel. Klik ubin memindahkan
  state terpilih; tidak ada navigasi lanjutan yang dibangun (langkah berikutnya tidak teramati).
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar 1440×900 tetap satu layar; jangan jadikan
  halaman panjang, jangan tambah halaman anak.
- JANGAN PINDAH ELEMEN. Tag "Recommended" tetap di ubin ketiga seperti tercatat; promo
  "$50 in Bitcoin on us*" tetap di bawah teks persetujuan, bukan di hero.
- JANGAN UBAH BERAT FONT. Headline aslinya serif berat modest (teramati) — jangan dibuat
  extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati di layar ini —
  jangan tambah animasi masuk/hover yang tidak teramati.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Tidak ada foto produk di layar ini. Logo "G" Google
  digambar ulang sederhana sebagai huruf "G" (stand-in); catat itu sebagai perbedaan di
  laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
LedgerNorth Press — layar Mobbin https://ledgernorthpress.example —
situs live https://ledgernorthpress.example — Company profile / landing page, satu layar onboarding
"pilih cara memulai di crypto" (1440×900, desktop landscape).
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch live homepage) + Fase 0 22 Nov 2026,
21:20–21:22 WIB (browser, capture Mobbin).

## 2. PETA SITUS
Satu layar dari homepage/flow onboarding LedgerNorth Press. Yang dibangun: satu layar 1440×900
sesuai capture Mobbin. Nav: "LedgerNorth Press", Cryptocurrencies, Individuals, Businesses,
Developers, Company, [Sign in], Get started. URL tiap tautan TIDAK tercatat.
Langkah sign-up setelah layar ini dan halaman di balik login TIDAK teramati, tidak dibangun.
Konten STATIS; tidak ada harga live/grafik/feed dinamis di layar ini; tidak ada video/audio/
peta/3D; bahasa Inggris saja; tema terang (latar putih); tanpa toggle gelap/terang.

## 3. PALET WARNA (third-party reported + perkiraan visual — BUKAN nilai observasi)
Latar putih (perkiraan visual). Headline serif biru gelap/navy besar (perkiraan visual —
nilai hex tidak tercatat; pendekatan visual #0a2540). Teks utama near-black #0a0b0d
(third-party reported); teks sekunder abu #5b616e (third-party reported). Satu biru jenuh
#0052ff "LedgerNorth Press Blue" (third-party reported) untuk wordmark, tombol "Get started",
dan ubin terpilih; press state #003ecc (third-party reported). Ubin tidak terpilih biru
muda/pale (perkiraan visual; hex tidak tercatat). Tombol Google putih ber-border.
Permukaan pucat #eef0f3 / #f2f4f6 (third-party reported, dari analisis homepage live).

## 4. TIPOGRAFI
Headline SERIF, biru gelap, besar, berat modest (teramati di Fase 0) — nama font serif
TIDAK tercatat; pakai serif generik. Isi/nav/tombol/ubin: sans-serif. Dilaporkan pihak
ketiga: "CoinbaseDisplay" (display), "CoinbaseSans" (body/nav/tombol), "CoinbaseMono"
(angka tabular) — nilai THIRD-PARTY REPORTED, bukan dipublikasikan LedgerNorth Press; headline
teramati SERIF, jadi kecocokan nama display family tidak diklaim. Tombol dan ubin
membulat (pill dilaporkan pihak ketiga radius 100px, kartu 24px — third-party reported).

## 5. LAYOUT UMUM
Satu layar desktop 1440×900, landscape, latar putih. Header satu baris: wordmark kiri,
tautan nav, "Sign in" + tombol "Get started" kanan. Konten dua kolom — kiri: headline,
sub-copy, form email, pembagi "Or", tombol Google, teks persetujuan, promo "$50 in
Bitcoin"; kanan: heading "How would you like to get started?" + tiga ubin opsi bertumpuk
vertikal. (Susunan dua kolom adalah pendekatan dari urutan baca Fase 0 — lihat §12.)
Ubin ketiga sebagian terlihat di bawah frame capture. Container ~1200px, padding sisi
(pendekatan; nilai persis tidak tercatat).

## 6. URUTAN SECTION (satu layar, atas ke bawah)
Header/nav → Headline + sub-copy → Form email → Pembagi "Or" + "Continue with Google" →
Teks persetujuan kecil → Promo "$50 in Bitcoin on us*" → Heading "How would you like to
get started?" → Tiga ubin opsi (radio). Tidak ada footer yang terlihat di layar ini.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "LedgerNorth Press" (huruf kecil semua, biru). Tengah, urutan persis:
"Cryptocurrencies", "Individuals", "Businesses", "Developers", "Company". Kanan:
"[Sign in]" dan tombol biru "Get started". Tidak ada dropdown, kolom pencarian,
ikon keranjang/akun, pengalih bahasa, atau toggle gelap/terang.

### Headline + sub-copy
"The future of money is here" (serif biru gelap besar).
"We're the most trusted place for people and businesses to buy, sell, and manage crypto."

### Form email
Field placeholder/label: "Email address". Tombol biru: "Get started". Pesan error/
validasi TIDAK tercatat — jangan dibuat. Form tidak mengirim ke mana pun (tidak ada backend).

### Pembagi + tombol Google
Pembagi: "Or". Tombol putih dengan "G" Google: "Continue with Google".

### Teks persetujuan
"By proceeding, you agree to LedgerNorth Press's Terms of Use and Privacy Policy."

### Promo
"Sign up to get $50 in Bitcoin on us*" — arti "*" TIDAK tercatat; jangan dikarang penjelasannya.

### Heading pilihan + tiga ubin opsi
"How would you like to get started?"
- Ubin 1 (terpilih — biru gelap, teks putih): "Buy, sell, and store crypto" — radio.
- Ubin 2 (biru muda): "Earn crypto rewards" — radio.
- Ubin 3 (biru muda): "Build with LedgerNorth Press Cloud" — radio, tag kecil "Recommended".
- Isi ubin selain judul TIDAK terbaca rinci (teks sangat kecil) — jangan dikarang.
- Ubin ketiga sebagian terpotong di bawah frame capture.

## 8. KOMPONEN & INTERAKSI
- Tombol pill biru "Get started" (nav dan form); tombol putih ber-border "Continue with Google".
- Field email dengan placeholder "Email address".
- Ubin opsi radio: single-select — klik ubin lain memindahkan pilihan (dan warna biru gelap)
  ke ubin itu; ubin 1 terpilih seperti teramati. Tidak ada navigasi lanjutan (langkah
  berikutnya tidak teramati).
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Price strip tick/update | waktu | Nilai strip harga berdetak dan berubah halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Charts draw-in saat scroll | scroll | Grafik tergambar masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Mockup cards float + parallax di hero band gelap | scroll | Kartu mockup UI produk melayang dengan parallax lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Pill CTAs darken on press | klik | CTA pill menggelap saat ditekan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Sections fade-in saat scroll | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Pola onboarding "Select" (tile/radio) | klik | Kartu opsi tile/radio dengan selected state yang jelas saat memilih | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |

- Hover/focus/empty/loading/error state TIDAK tercatat.

## 9. ALUR
(1) Baca headline → (2) masukkan email + klik "Get started" ATAU klik "Continue with Google" →
(3) pilih satu dari tiga cara memulai via ubin radio. Urutan persis email-vs-ubin TIDAK
tercatat (keduanya tampil di satu layar). Langkah setelah layar ini TIDAK teramati — tidak
dibangun. Tidak ada transaksi/pembayaran di layar ini.

## 10. RESPONSIF
Diamati hanya di DESKTOP 1440×900. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Fallback responsif dasar di replika (kolom menumpuk di bawah ~900px) adalah
ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada di layar ini (dan TIDAK dibangun): section "Explore millions of tokens and stocks",
"Explore more crypto", "Learn the basics", Portfolio CTA "Take control of your money.",
price strip / tabel harga live, grafik/chart, blok legal footnotes panjang (¹, ², FINRA/SIPC,
NMLS# 1163082), app-download section, customer stories, pricing/fees section, footer link
columns — semua itu dari catatan Fase 1 Tole tentang HOMEPAGE LIVE, bukan layar Mobbin ini.
Generation prompt format lama Tole menyuruh MENAMBAH sebagian elemen itu (price strip,
plain-language terms line, dark hero band, mockup cards, collapsible legal headings) — itu
instruksi format audit lama, BUKAN layar yang direplika. Aturan Moy melarang menambah:
replika TIDAK menambahkannya. Tidak ada video, audio, peta, penampil 3D, embed, pengalih
bahasa, toggle gelap/terang, kolom pencarian, keranjang, checkout, popup, modal, banner
cookie, atau newsletter di layar ini. Halaman di balik login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK LAYAR vs HOMEPAGE: Tole (homepage live): "The best place to trade, grow, and use
  your money.", "up to $2,000 in crypto" (footnote ¹, pembelian $50+, rata-rata ~$25),
  "Explore millions of tokens and stocks, all in one place.", "Take control of your money.",
  footnotes ¹/², NMLS# 1163082, FINRA/SIPC. Fase 0 (layar Mobbin): "The future of money is
  here", "$50 in Bitcoin on us*", tiga ubin pilihan. Dua layar berbeda (atau homepage berubah
  sejak fetch Tole). Build mengikuti FASE 0.
- KONFLIK NAV: analisis pihak ketiga di catatan Tole menyebut "Individuals, Businesses,
  Institutions, Developers"; nav layar Mobbin: "Cryptocurrencies, Individuals, Businesses,
  Developers, Company". Build mengikuti Fase 0.
- KONFLIK INSENTIF: "$2,000 in crypto" (Tole, homepage live) vs "$50 in Bitcoin on us*"
  (Fase 0, layar Mobbin). Layar ini memakai "$50 in Bitcoin on us*".
- KONFLIK FONT: headline teramati SERIF (Fase 0) vs "CoinbaseDisplay" dilaporkan pihak ketiga
  (tidak jelas serif/sans). Build memakai serif generik untuk headline.
- Susunan dua kolom (kiri headline/form, kanan ubin): pendekatan dari urutan baca Fase 0 —
  Fase 0 TIDAK menyatakan eksplisit kiri/kanan.
- Posisi field email vs tombol "Get started" (bersebelahan/bertumpuk): TIDAK tercatat rinci.
- Tag "Recommended": disebut setelah ubin ketiga di Fase 0, tapi teks sangat kecil — ubin mana
  yang persis membawa tag belum 100% pasti.
- Isi ubin selain judul: tidak terbaca rinci — jangan dikarang.
- Ubin ketiga sebagian terpotong di bawah frame; apa pun di bawahnya TIDAK terlihat.
- URL tiap tautan nav, "Sign in", "Terms of Use"/"Privacy Policy": TIDAK tercatat — tautan di
  replika memakai href "#".
- Arti tanda "*" pada "on us*": TIDAK tercatat di layar ini.
- Judul halaman (title tag), perilaku header saat scroll, loader/preloader: tidak tercatat.
- Semua hex dan nama font — third-party reported, bukan dari LedgerNorth Press. Hex lain (navy headline)
  adalah perkiraan visual.
- Layout tablet/mobile — belum terverifikasi. Halaman di balik login dan langkah sign-up
  lanjutan — tidak teramati.
- reference.webp di folder handoff Tole adalah preview GENERATED format lama, bukan screenshot
  live — tidak dipakai sebagai sumber fakta.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Satu layar 1440×900: LedgerNorth Press/index.html, self-contained (inline CSS+JS).
- Header/nav, headline + sub-copy, form email, pembagi "Or", tombol Google, teks persetujuan,
  promo "$50", heading pilihan, tiga ubin radio — sesuai urutan section di atas.
- Ubin radio: single-select, ubin 1 terpilih (biru gelap) seperti teramati; klik memindahkan
  pilihan. Form tidak mengirim ke mana pun.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Logo "G" Google: huruf "G" sederhana sebagai stand-in; catat sebagai perbedaan di laporan
  verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan layar Mobbin berdampingan, scroll keduanya dari atas sampai bawah, section
demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-coinbase-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-coinbase-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-coinbase-final.md` — file ini.
4. Replika hasil build: `LedgerNorth Press/index.html`.
