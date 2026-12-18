# SPESIFIKASI REPLIKA — LedgerNorth Press (ledgernorthpress.example)
# URL layar Mobbin: https://ledgernorthpress.example
# URL situs: https://ledgernorthpress.example
# JENIS SITUS: Company profile / landing page — homepage LedgerNorth Press, layar onboarding "pilih cara memulai di crypto" (satu layar, bukan homepage panjang)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live homepage). Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas ledgernorthpress.example
# (dilaporkan di catatan Fase 1 Tole), BUKAN dari LedgerNorth Press dan BUKAN dari observasi visual. Nilai-nilai itu
# diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul. Hex lain adalah
# PERKIRAAN VISUAL dari capture Mobbin dan ditandai sebagai perkiraan.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/26-coinbase/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0, bagian LedgerNorth Press).
# PENTING: layar Mobbin yang direplika adalah SATU LAYAR onboarding "Select" (pilih cara memulai),
# BUKAN homepage live ledgernorthpress.example. Catatan Fase 1 Tole sebagian besar mendeskripsikan HOMEPAGE LIVE
# (hero "The best place to trade, grow, and use your money.", insentif "$2,000", section Explore,
# Learn, Portfolio CTA, legal footnotes) — konten itu BUKAN bagian layar ini dan TIDAK dibangun.
# Konflik Tole-vs-Fase 0 dicatat di section 12. Build mengikuti FASE 0.

---

## 1. IDENTITAS
- Nama situs: LedgerNorth Press
- URL layar Mobbin: https://ledgernorthpress.example
- URL situs live: https://ledgernorthpress.example
- JENIS SITUS: Company profile / landing page — homepage LedgerNorth Press, satu layar onboarding "pilih cara memulai di crypto" (Mobbin: "LedgerNorth Press Web Screen", Web, 1440×900, desktop landscape). Layar ini adalah langkah awal sign-up: headline + form email di satu sisi, tiga ubin pilihan cara memulai di sisi lain.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live homepage (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan layar Mobbin di browser. Layar Mobbin itu sendiri adalah capture, bukan live site — capture terpotong di bawah frame 1440×900.

## 2. PETA SITUS
- Arsitektur: layar ini adalah SATU LAYAR dari homepage/flow onboarding LedgerNorth Press — bukan satu halaman panjang dan bukan situs multi-halaman yang direplika di sini. Yang dibangun pada pass ini: satu layar 1440×900 sesuai capture Mobbin.
- Nav atas (terverifikasi di Fase 0, browser): logo "LedgerNorth Press" (biru), tautan "Cryptocurrencies, Individuals, Businesses, Developers, Company", "[Sign in]", tombol "Get started".
  - URL tiap tautan nav TIDAK tercatat — lihat section 12.
  - Catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. Analisis pihak ketiga dalam catatan Tole menyebut audience tabs "Individuals, Businesses, Institutions, Developers" — "Institutions" TIDAK muncul di nav layar Mobbin; build mengikuti Fase 0.
- Halaman lain / alur lanjutan: setelah memilih ubin dan memasukkan email, alur berlanjut ke langkah sign-up berikutnya — langkah itu TIDAK teramati dan TIDAK dibangun. Halaman di balik login ("Sign in") tidak dimasuki, tidak dibangun.
- Sifat konten: konten STATIS (teks, form, ubin pilihan) — tidak ada harga live, grafik, atau feed dinamis yang terlihat di layar ini. Tidak ada video, audio, peta, atau embed 3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (latar putih); tidak ditemukan toggle gelap/terang.
- Catatan: catatan Fase 1 Tole menyebut layar Mobbin ini "single onboarding 'Select' screen (tile/radio-button selection), not the homepage" — konsisten dengan Fase 0.

## 3. PALET WARNA
- Latar halaman: putih (perkiraan visual).
- Headline: serif biru gelap/navy, besar (perkiraan visual — nilai hex tidak tercatat; perkiraan visual: #0a2540 dipakai di replika HANYA sebagai pendekatan visual, bukan nilai terverifikasi).
- Teks isi: near-black untuk teks utama (dilaporkan pihak ketiga sebagai #0a0b0d — third-party reported); abu untuk teks sekunder (dilaporkan pihak ketiga sebagai #5b616e — third-party reported).
- Aksen / tombol utama: satu biru jenuh, dipakai pada wordmark "LedgerNorth Press", tombol "Get started" (nav dan form), dan ubin terpilih (dilaporkan pihak ketiga sebagai #0052ff "LedgerNorth Press Blue" — third-party reported; press state dilaporkan #003ecc — third-party reported).
- Ubin opsi: ubin terpilih biru gelap (teks putih), ubin tidak terpilih biru muda/pale (teks gelap) — perkiraan visual; nilai hex ubin TIDAK tercatat.
- Tombol "Continue with Google": putih dengan border, huruf "G" Google (perkiraan visual).
- Permukaan panel pucat: dilaporkan pihak ketiga sebagai #eef0f3 / #f2f4f6 — third-party reported (nilai ini dari analisis homepage live, bukan teramati di layar ini — lihat section 12).
- Tidak ada warna lain yang teramati di layar ini; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Headline "The future of money is here": SERIF, biru gelap, besar, berat modest (bukan extra-bold) — teramati di Fase 0. Nama font serif TIDAK tercatat; jangan karang nama font serif tertentu.
- Teks isi, nav, tombol, dan label ubin: sans-serif. Analisis pihak ketiga melaporkan keluarga custom "CoinbaseDisplay" untuk headline display, "CoinbaseSans" untuk body/nav/tombol, dan "CoinbaseMono" untuk harga/angka tabular — nilai-nilai ini DILAPORKAN PIHAK KETIGA (bukan dipublikasikan LedgerNorth Press), dan headline di layar ini teramati SERIF, sehingga "CoinbaseDisplay" (yang dilaporkan sebagai display) tidak serta-merta cocok dengan yang teramati — lihat section 12.
- Ukuran relatif: headline jauh lebih besar dari teks isi; teks kecil persetujuan ("By proceeding…") sangat kecil; isi ubin sangat kecil (sulit dibaca di capture — lihat section 12).
- Berat font: headline modest (teramati); berat persis nav/tombol/ubin TIDAK tercatat — jangan ditebak.
- Radius sudut: tombol dan ubin membulat — tombol pill (dilaporkan pihak ketiga radius pill 100px, kartu 24px — third-party reported), ubin opsi sudut membulat (radius persis tidak tercatat).
- Bayangan: tidak ada bayangan yang tercatat di layar ini.

## 5. LAYOUT UMUM
- Satu layar desktop 1440×900, landscape. Latar putih penuh.
- Header satu baris di atas: wordmark kiri, tautan nav, "Sign in" dan tombol "Get started" kanan.
- Area konten di bawah header: dua kolom — kolom kiri berisi headline, sub-copy, form email, pembagi "Or", tombol Google, teks persetujuan, dan promo "$50 in Bitcoin"; kolom kanan berisi heading "How would you like to get started?" dan tiga ubin opsi bertumpuk vertikal.
  - CATATAN: susunan dua kolom ini adalah pendekatan layout dari urutan baca Fase 0 (headline/form dulu, lalu ubin) dan format layar 1440×900 landscape — Fase 0 TIDAK menyatakan eksplisit kiri/kanan. Lihat section 12.
- Ubin ketiga sebagian terlihat di bawah frame capture (terpotong) — lihat section 12.
- Padding sisi dan lebar maksimum TIDAK tercatat persis — replika memakai container ~1200px dengan padding sisi sebagai pendekatan.

## 6. URUTAN SECTION PER HALAMAN
Satu layar (atas ke bawah):
1. Header / nav ("LedgerNorth Press", Cryptocurrencies, Individuals, Businesses, Developers, Company, [Sign in], Get started)
2. Headline + sub-copy ("The future of money is here" / "We're the most trusted place for people and businesses to buy, sell, and manage crypto.")
3. Form email ("Email address" + tombol "Get started")
4. Pembagi "Or" + tombol "Continue with Google"
5. Teks persetujuan kecil ("By proceeding, you agree to LedgerNorth Press's Terms of Use and Privacy Policy.")
6. Promo ("Sign up to get $50 in Bitcoin on us*")
7. Heading pilihan ("How would you like to get started?")
8. Tiga ubin opsi (radio): "Buy, sell, and store crypto" (biru gelap) / "Earn crypto rewards" (biru muda) / "Build with LedgerNorth Press Cloud" (biru muda, tag "Recommended") — ubin ketiga sebagian terpotong di bawah frame.
- Tidak ada footer yang terlihat di layar ini (terpotong / tidak ada di capture) — lihat section 12.

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark "LedgerNorth Press" (huruf kecil semua, biru).
- Tengah: lima tautan teks, urutan persis: "Cryptocurrencies", "Individuals", "Businesses", "Developers", "Company".
- Kanan: tautan "[Sign in]" dan tombol biru "Get started".
- Dropdown/mega-menu: TIDAK tercatat — jangan dibuat.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Headline + sub-copy
- Headline (verbatim, serif biru gelap besar): "The future of money is here"
- Sub-copy (verbatim): "We're the most trusted place for people and businesses to buy, sell, and manage crypto."

### 7.3 Form email
- Field input dengan placeholder/label (verbatim): "Email address"
- Tombol biru di samping/di bawah field (verbatim): "Get started"
- Urutan field dan tombol TIDAK tercatat rinci (bersebelahan atau bertumpuk) — replika menaruh field lalu tombol di bawahnya sebagai pendekatan; lihat section 12.
- Pesan error/validasi: TIDAK tercatat — jangan dibuat.
- Perilaku submit: TIDAK teramati — form di replika tidak mengirim ke mana pun (tidak ada backend); klik "Get started" tidak menavigasi.

### 7.4 Pembagi + tombol Google
- Pembagi (verbatim): "Or"
- Tombol putih dengan "G" Google (verbatim): "Continue with Google"

### 7.5 Teks persetujuan
- Teks kecil (verbatim): "By proceeding, you agree to LedgerNorth Press's Terms of Use and Privacy Policy."
- Tautan "Terms of Use" dan "Privacy Policy" di dalam kalimat TIDAK terverifikasi sebagai tautan terpisah — ditampilkan sebagai teks yang sama; jangan tambah URL.

### 7.6 Promo
- Teks (verbatim): "Sign up to get $50 in Bitcoin on us*"
- Arti tanda "*" (footnote/syarat): TIDAK tercatat di layar ini — jangan dikarang penjelasannya.

### 7.7 Heading pilihan + tiga ubin opsi
- Heading (verbatim): "How would you like to get started?"
- Ubin 1 (terpilih — biru gelap, teks putih): "Buy, sell, and store crypto" — dengan radio button.
- Ubin 2 (biru muda): "Earn crypto rewards" — dengan radio button.
- Ubin 3 (biru muda): "Build with LedgerNorth Press Cloud" — dengan radio button, dan tag kecil "Recommended".
  - CATATAN: penempatan tag "Recommended" mengikuti kalimat Fase 0 (disebut setelah ubin ketiga); ubin mana yang persis membawa tag TIDAK 100% pasti karena teks sangat kecil — lihat section 12.
- Isi/detail tambahan di dalam tiap ubin (deskripsi panjang): TIDAK tercatat — teks ubin sangat kecil di capture dan tidak terbaca rinci; jangan dikarang.
- Ubin ketiga sebagian terlihat di bawah frame capture (terpotong); apa pun di bawah ubin ketiga TIDAK terlihat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Tombol pill biru: "Get started" (nav dan form). Tombol putih ber-border: "Continue with Google".
- Field email: input teks dengan placeholder "Email address".
- Ubin opsi radio: tiga ubin, satu terpilih (ubin 1, biru gelap). Model interaksi: radio single-select — klik ubin lain memindahkan pilihan (dan warna biru gelap) ke ubin itu. Perilaku klik persisnya TIDAK teramati di capture statis — model radio adalah yang terdokumentasi Mobbin ("tile/radio-button selection", per catatan Tole). Di replika, klik ubin memindahkan state terpilih; tidak ada navigasi lanjutan yang dibangun (langkah berikutnya tidak teramati).
- Tidak ada: accordion, carousel, scroll-pinned, odometer, scramble/glitch, filter/sort, pagination, "load more", infinite scroll di layar ini.
- Animasi: TIDAK tercatat di layar ini — jangan tambah animasi masuk/hover yang tidak teramati. (Catatan Tole soal "price strip ticking / charts draw in / parallax" adalah rekomendasi generation prompt format lama untuk HOMEPAGE LIVE, bukan observasi layar ini — TIDAK dibangun.)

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
- Hover state, focus state, empty/loading/error state: TIDAK tercatat — jangan dikarang.
- State terpilih ubin: ubin 1 biru gelap (terpilih), ubin 2–3 biru muda (tidak terpilih) — seperti teramati di capture.
## 9. ALUR (jika ada)
- Alur yang teramati di layar ini: (1) pengguna membaca headline → (2) memasukkan email dan klik "Get started" ATAU klik "Continue with Google" → (3) memilih satu dari tiga cara memulai via ubin radio.
- Urutan persis antara memasukkan email dan memilih ubin TIDAK tercatat (keduanya tampil di satu layar) — jangan dipaksakan menjadi alur langkah berurutan.
- Langkah setelah layar ini (verifikasi email, pembuatan akun, dst.) TIDAK teramati — tidak dibangun.
- Tidak ada transaksi/pembayaran di layar ini; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP 1440×900 (capture Mobbin). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Replika punya fallback responsif dasar (kolom menumpuk di bawah ~900px) — layout ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA di layar ini (dan TIDAK dibangun): section "Explore millions of tokens and stocks", "Explore more crypto", "Learn the basics", Portfolio CTA "Take control of your money.", price strip / tabel harga live, grafik/chart, blok legal footnotes panjang (¹, ², FINRA/SIPC, NMLS# 1163082), app-download section, customer stories, pricing/fees section, footer link columns — semua itu berasal dari catatan Fase 1 Tole tentang HOMEPAGE LIVE, bukan dari layar Mobbin ini. Generation prompt format lama Tole menyuruh MENAMBAH sebagian dari elemen-elemen itu (price strip, plain-language terms line, dark hero band, mockup cards, collapsible legal headings) — itu instruksi format audit lama, BUKAN situs/layar yang direplika. Aturan Moy melarang menambah: replika TIDAK menambahkannya. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Tidak ada video, audio, peta, penampil 3D, atau embed di layar ini.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada kolom pencarian, keranjang, atau checkout di layar ini.
- Tidak ada popup, modal, atau banner cookie yang teramati di layar ini.
- Tidak ada newsletter signup terpisah di layar ini (form email adalah form sign-up, bukan newsletter).
- Tidak ada footer yang terlihat di layar ini.
- Halaman di balik login ("Sign in") tidak dibangun; hanya dicatat sebagai batasan.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER — LAYAR vs HOMEPAGE: catatan Fase 1 Tole mendeskripsikan homepage live ledgernorthpress.example (headline "The best place to trade, grow, and use your money.", insentif "Sign up and get up to $2,000 in crypto.¹", "Explore millions of tokens and stocks, all in one place.", "Take control of your money.", legal footnotes ¹/², NMLS# 1163082, FINRA/SIPC). Fase 0 mendeskripsikan layar Mobbin yang BERBEDA: headline "The future of money is here", promo "$50 in Bitcoin on us*", tiga ubin pilihan. Ini dua halaman/layar yang berbeda (atau homepage yang sudah berubah sejak fetch Tole). Build mengikuti FASE 0 (layar Mobbin yang ditugaskan). Konten homepage live Tole dicatat di sini sebagai referensi saja, bukan dibangun. Perlu cek ulang live bila kedua layar harus direkonsiliasi.
- KONFLIK NAV: analisis pihak ketiga di catatan Tole menyebut audience tabs "Individuals, Businesses, Institutions, Developers"; nav layar Mobbin (Fase 0) adalah "Cryptocurrencies, Individuals, Businesses, Developers, Company". Build mengikuti Fase 0. "Institutions" tidak ada di nav layar ini.
- KONFLIK INSENTIF: Tole (homepage live): "up to $2,000 in crypto" dengan footnote ¹ (pembelian $50+, rata-rata ~$25). Fase 0 (layar Mobbin): "Sign up to get $50 in Bitcoin on us*". Keduanya dipertahankan apa adanya di sumber masing-masing; layar ini memakai "$50 in Bitcoin on us*".
- KONFLIK FONT: headline layar ini teramati SERIF (Fase 0), sementara analisis pihak ketiga melaporkan "CoinbaseDisplay" sebagai display family — tidak jelas apakah display family itu serif atau sans. Build memakai serif generik untuk headline (sesuai observasi visual) dan sans generik untuk isi; nama font third-party reported dicatat, bukan diklaim terverifikasi.
- Susunan kolom (kiri: headline/form; kanan: ubin pilihan): pendekatan dari urutan baca Fase 0 dan format landscape 1440×900 — Fase 0 TIDAK menyatakan eksplisit kiri/kanan. Perlu cek ulang capture Mobbin untuk memastikan posisi kolom.
- Posisi field email vs tombol "Get started" (bersebelahan atau bertumpuk): TIDAK tercatat rinci.
- Tag "Recommended": disebut setelah ubin ketiga di Fase 0, tapi teks sangat kecil — ubin mana yang persis membawa tag belum 100% pasti; perlu cek ulang.
- Isi ubin (deskripsi di dalam tiap ubin selain judul): teks sangat kecil di capture, tidak terbaca rinci — JANGAN dikarang; di replika hanya judul ubin yang dibangun.
- Ubin ketiga sebagian terpotong di bawah frame capture; ubin bawah dan apa pun di bawahnya TIDAK terlihat — tidak ada footer, tidak ada section lanjutan yang bisa dicatat.
- URL tiap tautan nav, "Sign in", dan tautan "Terms of Use"/"Privacy Policy": TIDAK tercatat — tautan di replika memakai href "#" dengan komentar penjelas.
- Arti tanda "*" pada "on us*": TIDAK tercatat di layar ini.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll: tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Semua nilai hex dan nama font: third-party reported (analisis pihak ketiga atas ledgernorthpress.example, dikutip di catatan Tole), bukan dari LedgerNorth Press dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi. Hex lain (mis. navy headline) adalah perkiraan visual.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: alur sign-up lanjutan dan aplikasi LedgerNorth Press di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati di layar ini; tidak ada snapshot harga.
- Foto/gambar berhak cipta: tidak ada foto produk di layar ini; logo "G" Google di tombol digambar ulang sederhana sebagai huruf "G" (stand-in), dicatat sebagai perbedaan di laporan verifikasi.
- File reference.webp di folder handoff Tole (~/workspace/handoff-tole-98-sites/mobbin/26-coinbase/reference.webp) adalah preview GENERATED format lama, bukan screenshot live — tidak dipakai sebagai sumber fakta.
