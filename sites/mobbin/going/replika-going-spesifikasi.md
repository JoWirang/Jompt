# SPESIFIKASI REPLIKA — Driftwood Stay (driftwoodstay.example)
# URL: https://driftwoodstay.example
# Mobbin: https://driftwoodstay.example
# JENIS SITUS: Blog / media — halaman discovery artikel travel ("Get Driftwood Stay"), bagian dari
# situs layanan travel/deal penerbangan (flight deal alerts / membership)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + review pihak ketiga).
# Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture layar Mobbin)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture layar Fase 0,
# BUKAN nilai dari stylesheet dan BUKAN nilai yang dipublikasikan Driftwood Stay. Tidak ada hex atau
# nama font yang dipublikasikan Driftwood Stay di situsnya (per catatan Tole). Deskripsi warna dari
# review pihak ketiga ("white page canvas, dark navy ink, warm saturated accent") dicatat
# terpisah sebagai "third-party reported" dan BUKAN dipakai sebagai hex.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/06-going/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0, section 6).
# PENTING: yang direplikasi pada pass ini HANYA SATU LAYAR yang di-capture Mobbin — section
# discovery artikel "Get Driftwood Stay" beserta header-nya. Catatan Fase 1 Tole mendeskripsikan
# homepage driftwoodstay.example SECARA KESELURUHAN lewat text fetch (FAQ, membership, deal feed, pricing)
# — konten-konten itu TIDAK ADA di layar yang di-capture dan TIDAK DIBANGUN pada pass ini.
# Konflik Tole-vs-Fase 0 dicatat di section 12; build mengikuti FASE 0 (capture visual).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

## 1. IDENTITAS
- Nama situs: Driftwood Stay (dahulu Scott's Cheap Flights, rebranding 2023)
- URL: https://driftwoodstay.example
- Mobbin: https://driftwoodstay.example
- JENIS SITUS: Blog / media — halaman discovery artikel travel ("Get Driftwood Stay"), bagian dari situs layanan travel/deal penerbangan (flight deal alerts, mistake fares, membership). Layanan intinya adalah alert deal penerbangan (bukan booking engine): member menerima alert deal lalu booking langsung ke maskapai/OTA.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (yang hanya mengembalikan badan FAQ/SEO homepage, bukan header nav, hero, atau footer) ditambah review pihak ketiga; Fase 0 dari pembukaan layar Mobbin di browser (capture desktop landscape).

## 2. PETA SITUS
- Arsitektur situs driftwoodstay.example secara keseluruhan: BANYAK HALAMAN (multi-page) — homepage, deal feed, halaman membership/pricing, halaman artikel, FAQ. Peta lengkap TIDAK tercatat di kedua sumber (Fase 1 Tole tidak mengembalikan daftar halaman; Fase 0 hanya membuka satu layar Mobbin).
- Yang direplikasi pada pass ini: SATU LAYAR — section "Get Driftwood Stay" beserta header yang tampak di capture. Bukan homepage utuh, bukan halaman artikel.
- Halaman/artikel yang ditautkan dari ketiga kartu (artikel Montana, Lisbon, "18 Underrated US Destinations") TIDAK dibuka saat observasi — isi halaman artikel tidak tercatat, tidak dibangun.
- Halaman di balik login/paywall: area member ("User (Premium)" di header menunjukkan state sudah login/premium) — isi area member TIDAK teramati, tidak dibangun. State login itu sendiri hanya dicatat sebagai label header yang tampak di capture.
- Sifat konten: konten artikel STATIS (judul, tanggal, waktu baca tetap seperti tercatat); tanggal/waktu baca adalah SNAPSHOT saat observasi (22 Nov 2026), bukan nilai live. Tidak ada video, audio, peta, atau embed 3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Mode gelap/terang: tidak teramati di layar ini.

## 3. PALET WARNA (perkiraan visual dari capture Fase 0 — BUKAN nilai stylesheet)
- Header: peach/oranye — perkiraan visual #F2A06B (perkiraan).
- Latar section: krem — perkiraan visual #FBF3E4 (perkiraan).
- Lingkaran besar latar: biru pucat — perkiraan visual #C6DEF2 (perkiraan).
- Teks utama: dark-teal — perkiraan visual #10494B (perkiraan).
- Teks sekunder/meta kartu: dark-teal yang sama, tampak lebih redup — perkiraan visual, nilai pasti tidak tercatat.
- Tombol "VIEW ALL →": outline (garis tepi dark-teal, latar transparan) — perkiraan visual.
- Kartu artikel: latar kartu tidak tercatat terpisah dari latar krem (kartu tampak sebagai foto + teks di atas latar krem) — lihat section 12.
- Catatan third-party reported (review independen, BUKAN dari Driftwood Stay, BUKAN dari capture ini): situs Driftwood Stay secara umum dideskripsikan "white page canvas, dark navy ink for headings, and a warm, saturated accent used for deal prices and CTAs" — deskripsi ini TIDAK dipakai sebagai nilai hex di mana pun, dan TIDAK menimpa warna yang teramati di capture (peach/krem/biru pucat/dark-teal).
- Tidak ada warna lain yang tercatat di layar ini. Tidak ada gradien yang tercatat kecuali di dalam foto kartu (foto asli, bukan gradien UI).

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh layar yang teramati. Catatan Tole mendeskripsikan situs Driftwood Stay sebagai "clean, rounded geometric sans-serif in headlines with a regular sans for body copy" — DESKRIPSI, bukan nama font; tidak ada nama font yang dipublikasikan Driftwood Stay dan tidak ada nama font yang terverifikasi. Jangan karang nama font.
- Heading "Get Driftwood Stay": tampak besar dan tebal (bold) — berat persis TIDAK terverifikasi; jangan klaim angka weight.
- Judul kartu artikel: tampak medium-tebal, ukuran lebih kecil dari heading — berat persis TIDAK terverifikasi.
- Label kartu "Destinations": tampak kecil, huruf kapital semua (seperti tercatat) — berat persis TIDAK terverifikasi.
- Meta kartu ("Aug 11, 2023 / 7 min read →"): tampak kecil, regular — berat persis TIDAK terverifikasi.
- Nav header ("DEALS", "ON THE FLY", "User (Premium)"): "DEALS" dan "ON THE FLY" huruf kapital semua seperti tercatat; "User (Premium)" campuran huruf besar/kecil seperti tercatat.
- Logo "Driftwood Stay™": wordmark dengan tanda ™ — bentuk logo (font/glyph) TIDAK tercatat rinci.
- Ukuran relatif persis (px), line-height, letter-spacing: TIDAK tercatat di kedua sumber — lihat section 12.
- Radius sudut: kartu/foto tampak bersudut membulat ringan (perkiraan visual) — nilai pasti tidak tercatat. Bayangan: tidak tercatat ada/tidak. Garis pemisah: tidak tercatat di layar ini.

## 5. LAYOUT UMUM
- Satu layar desktop landscape (1440×900 pada build), satu kolom konten di atas latar krem.
- Header pita peach/oranye penuh lebar di atas; konten section di bawahnya.
- Latar krem dengan satu lingkaran besar biru pucat sebagai elemen latar di belakang konten (posisi persis tidak tercatat rinci — tampak sebagai lingkaran besar di area konten; lihat section 12).
- Tiga kartu artikel dalam satu baris horizontal, masing-masing berisi foto di atas, label "Destinations", judul, dan baris meta tanggal/waktu baca.
- Tombol outline "VIEW ALL →" di bawah deretan kartu.
- Ilustrasi kecil di kiri-bawah layar: seseorang memegang peta.
- Lebar maksimum container, padding sisi, jarak antar-section, dan jarak antar-kartu persis TIDAK tercatat — nilai di build adalah pendekatan dari proporsi capture, bukan pengukuran; lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Layar yang di-capture (atas ke bawah) — hanya ini yang dibangun:
1. Header — pita peach/oranye: "Driftwood Stay™", "DEALS", "ON THE FLY", "User (Premium)"
2. Section "Get Driftwood Stay" — heading "Get Driftwood Stay", tiga kartu artikel "Destinations", tombol outline "VIEW ALL →", lingkaran besar biru pucat di latar krem, ilustrasi kecil kiri-bawah (seseorang memegang peta)
3. (Di bawah capture) Ilustrasi bawah (figur kedua/anjing) TERPOTONG di bawah capture — bukan section baru yang terverifikasi; lihat section 12.
- TIDAK ADA section lain yang terlihat di layar ini. TIDAK ADA footer yang terlihat di capture.

## 7. PER SECTION
### 7.1 Header
- Pita penuh lebar, latar peach/oranye (perkiraan visual #F2A06B).
- Kiri: logo/wordmark "Driftwood Stay™" (dengan tanda ™ seperti tercatat).
- Tengah/kiri setelah logo: tautan nav "DEALS" dan "ON THE FLY" (huruf kapital semua, urutan seperti tercatat).
- Kanan: "User (Premium)" — label akun/state pengguna seperti tercatat di Fase 0.
- Urutan horizontal persis (jarak antar-item, posisi "User (Premium)" di kanan) mengikuti urutan tercantum Fase 0; jarak persis TIDAK tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — layar ini adalah capture statis satu viewport.
- Tidak ada: kolom pencarian, ikon keranjang, pengalih bahasa, tombol CTA "Sign up" — TIDAK ADA di layar ini (berbeda dengan generation prompt lama Tole yang menyuruh memakai nav "Flight Deals, Trips, Price Drop, Pricing" + CTA "Sign up free" — label-label itu TIDAK terverifikasi dan TIDAK dipakai; lihat section 12).

### 7.2 Section "Get Driftwood Stay"
- Latar krem (perkiraan visual #FBF3E4) dengan lingkaran besar biru pucat (perkiraan visual #C6DEF2) sebagai elemen latar di belakang konten.
- Heading (verbatim): "Get Driftwood Stay"
- Teks heading lain (subhead, deskripsi section): TIDAK ADA yang tercatat — jangan ditambah.
- Tiga kartu artikel dalam satu baris, masing-masing berlabel "Destinations" (verbatim, huruf kapital D saja seperti tercatat).

#### Kartu 1 — Montana
- Label (verbatim): "Destinations"
- Foto: danau-gunung (foto pemandangan danau dengan pegunungan) — foto berhak cipta, diganti stand-in (lihat section 12 dan laporan verifikasi).
- Judul (verbatim): "Montana: The US State Known by Locals As the 'Last Best Place'"
- Meta (verbatim): "Aug 11, 2023 / 7 min read →"

#### Kartu 2 — Lisbon
- Label (verbatim): "Destinations"
- Foto: kota saat senja (foto kota di waktu senja) — foto berhak cipta, diganti stand-in.
- Judul (verbatim): "Lisbon: The Seaside City That's the Second-Oldest Capital in Europe"
- Meta (verbatim): "Aug 11, 2023 / 7 min read →"

#### Kartu 3 — 18 Underrated US Destinations
- Label (verbatim): "Destinations"
- Foto: bangunan dermaga merah (foto bangunan dermaga berwarna merah) — foto berhak cipta, diganti stand-in.
- Judul (verbatim): "18 Underrated US Destinations for a Summer Trip"
- Meta (verbatim): "Aug 9, 2023 / 7 min read →"

#### Tombol
- Tombol outline (verbatim): "VIEW ALL →"
- Posisi: di bawah deretan tiga kartu (posisi horizontal persis TIDAK tercatat — lihat section 12).
- Tidak ada tombol lain di section ini.

#### Ilustrasi
- Ilustrasi kecil di kiri-bawah layar: seseorang memegang peta (deskripsi Fase 0). Gaya ilustrasi, warna, dan ukuran persis TIDAK tercatat rinci.
- Ilustrasi bawah (figur kedua/anjing) TERPOTONG di bawah capture — hanya sebagian yang tampak; bentuk lengkapnya TIDAK terverifikasi (lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Kartu artikel: foto + label + judul + meta tanggal/waktu baca + panah "→". Model interaksi kartu (klik → halaman artikel) TIDAK terverifikasi dari capture statis — halaman artikel tidak dibuka; di replika kartu dibuat sebagai tautan statis tanpa halaman tujuan yang dibangun (href "#" dengan komentar penjelas).
- Tombol "VIEW ALL →": outline button; tujuan/aksi klik TIDAK tercatat (kemungkinan menuju arsip artikel — TIDAK terverifikasi); di replika dibuat sebagai tombol/tautan statis tanpa halaman tujuan yang dibangun.
- Nav header ("DEALS", "ON THE FLY", "User (Premium)"): tautan/label; tujuan klik TIDAK tercatat; di replika dibuat sebagai tautan statis tanpa halaman tujuan yang dibangun.
- Tidak ada: accordion, carousel, filter/sort, pagination, "load more", form, kolom pencarian, counter animasi, teks scramble/glitch di layar ini.
- Animasi/hover: TIDAK tercatat di kedua sumber (capture statis; text fetch Tole tidak mengamati interaksi). Di replika TIDAK ditambahkan animasi apa pun (tidak ada fade-up kartu, tidak ada count-up angka, tidak ada accordion — semua itu berasal dari generation prompt lama Tole, BUKAN dari observasi layar ini).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Deal cards staggered fade-up | scroll | Kartu deal muncul berurutan dengan fade-up saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Price badges pop | scroll | Badge harga muncul dengan pop halus saat kartu masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | FAQ accordion buka/tutup + chevron berputar | klik | Accordion FAQ membuka/menutup dengan chevron berputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Airport picker autocomplete | klik | Picker bandara melengkapi otomatis saat mengetik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Savings numbers count-up | scroll | Angka penghematan menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Sticky nav + bayangan lembut saat scroll | scroll | Nav menempel dan mendapat bayangan lembut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 9 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Satu-satunya alur yang tersirat: klik kartu artikel → halaman artikel (tidak dibuka saat observasi); klik "VIEW ALL →" → arsip artikel (tidak terverifikasi); klik nav → halaman terkait (tidak terverifikasi).
- Alur membership/signup Driftwood Stay secara umum (per catatan Tole, third-party reported + FAQ yang ter-fetch): sign up (pilih home airports) → terima deal alert via email/app → klik dan booking langsung ke maskapai/OTA. Alur ini BUKAN bagian dari layar yang di-capture dan TIDAK dibangun — dicatat di sini hanya sebagai konteks jenis situs.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture layar Mobbin). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Build dibuat untuk viewport desktop 1440×900 sesuai instruksi pass ini (satu layar, desktop landscape). Fallback responsif dasar di build (kartu menumpuk di layar sempit) adalah ASUMSI, bukan hasil observasi — lihat laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA hero dengan headline "Never overpay for a flight again" atau sejenisnya di layar ini — headline itu adalah KARANGAN generation prompt lama Tole (teks hero TIDAK tercatat di fetch Tole) dan TIDAK dibangun.
- TIDAK ADA trust strip ("trusted by more than 10 million travelers since 2015", "200+ US airports", "500+ destinations") di layar ini — angka-angka itu berasal dari badan FAQ yang ter-fetch Tole, BUKAN dari layar yang di-capture; TIDAK dibangun di layar ini.
- TIDAK ADA kartu deal contoh (harga deal, harga tipikal dicoret, badge "40–90% off") di layar ini — TIDAK dibangun.
- TIDAK ADA section FAQ, tabel membership (Limited/Premium/Elite), harga ($49/year, $199/year), atau CTA signup di layar ini — semua itu berasal dari catatan Fase 1 Tole tentang homepage secara umum, BUKAN dari layar yang di-capture; TIDAK dibangun.
- TIDAK ADA form signup / airport picker ("Where do you fly from?") di layar ini — TIDAK dibangun.
- TIDAK ADA footer yang terlihat di capture — TIDAK dibangun.
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di layar ini.
- TIDAK ADA pengalih bahasa, toggle gelap/terang, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter di layar ini.
- TIDAK ADA elemen Chrome Mobbin (tombol Save/Copy, "See similar", rail layar serupa) — itu bukan bagian dari layar yang di-capture dan TIDAK dibangun.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan MENAMBAH hero, deal cards, savings band, pricing, FAQ, final CTA, dan animasi (staggered fade-up, count-up, accordion, airport autocomplete) — itu instruksi format audit lama, BUKAN situs yang di-capture. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan satu pun dari daftar itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK TOLE-vs-FASE 0 (paling penting): catatan Fase 1 Tole mendeskripsikan homepage driftwoodstay.example lewat text fetch (FAQ lengkap, membership tiers, alur deal alert) dan generation prompt-nya membangun ulang homepage utuh (hero, deal cards, pricing, FAQ). Fase 0 (capture visual Mobbin, 22 Nov 2026) menunjukkan SATU LAYAR BERBEDA: section "Get Driftwood Stay" dengan tiga kartu artikel + header "Driftwood Stay™ / DEALS / ON THE FLY / User (Premium)". Kedua sumber tidak bertentangan secara logis (section "Get Driftwood Stay" bisa jadi salah satu section homepage), TAPI tidak ada satu pun elemen Tole (hero, deal cards, FAQ, pricing) yang tampak di capture — jadi TIDAK ADA yang bisa dipastikan tentang posisi section "Get Driftwood Stay" di dalam homepage utuh, atau tentang apakah nav capture ("DEALS", "ON THE FLY") sama dengan nav homepage. Build mengikuti FASE 0 (capture visual) dan HANYA membangun layar yang di-capture.
- KONFLIK NAV: generation prompt Tole memakai label nav "Flight Deals, Trips, Price Drop, Pricing" + CTA "Sign up free" — label itu TIDAK terverifikasi (Tole sendiri menulis "Nav labels are therefore not verified"). Fase 0 mengamati "DEALS", "ON THE FLY", "User (Premium)". Build mengikuti Fase 0.
- Ilustrasi bawah (figur kedua/anjing) TERPOTONG di bawah capture — bentuk lengkap, jumlah figur, dan warna TIDAK terverifikasi. Di replika hanya ditampilkan sebagai bentuk sebagian yang terpotong di tepi bawah viewport (pendekatan dari yang tampak), dan dicatat sebagai perbedaan.
- Posisi persis lingkaran besar biru pucat (pusat, diameter, apakah di belakang heading atau di belakang kartu) TIDAK tercatat rinci — penempatan di build adalah pendekatan dari deskripsi Fase 0.
- Posisi horizontal persis tombol "VIEW ALL →" (kiri/tengah/kanan), jarak antar-kartu, lebar maksimum container, dan padding sisi TIDAK tercatat — nilai di build adalah pendekatan proporsi capture.
- Latar kartu (apakah kartu berlatar putih/krem/transparan), radius sudut foto/kartu, dan bayangan kartu TIDAK tercatat.
- Gaya ilustrasi kiri-bawah (seseorang memegang peta): warna, garis, ukuran persis TIDAK tercatat rinci — ilustrasi di build adalah pendekatan SVG dari deskripsi satu baris Fase 0.
- Foto ketiga kartu (danau-gunung, kota senja, dermaga merah) adalah foto berhak cipta — replika memakai stand-in SVG/gradien yang paling mirip, dicatat sebagai perbedaan di laporan verifikasi.
- Semua nilai hex di section 3 adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet. Nama font TIDAK terverifikasi (hanya deskripsi "clean, rounded geometric sans-serif" dari Tole). Berat font TIDAK terverifikasi.
- Judul halaman (title tag), perilaku header saat scroll, tujuan klik kartu/nav/"VIEW ALL →", dan isi halaman artikel yang ditautkan — TIDAK tercatat.
- Tanggal/waktu baca kartu ("Aug 11, 2023 / 7 min read", "Aug 9, 2023 / 7 min read") adalah SNAPSHOT saat observasi (22 Nov 2026), bukan nilai live — artikel yang sama bisa menampilkan tanggal/waktu baca yang sama (statis), tapi dicatat sebagai snapshot sesuai aturan.
- Layout tablet/mobile: belum terverifikasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Area member di balik "User (Premium)": isi tidak teramati, tidak dibangun.
- Isi homepage driftwoodstay.example di luar layar yang di-capture (hero, deal feed, FAQ, pricing, footer): tercatat sebagian di catatan Tole (FAQ verbatim, membership third-party reported) TAPI tidak terverifikasi secara visual dan BUKAN bagian dari layar ini — tidak dibangun pada pass ini.
- Detail halaman Mobbin (Tole: "Mobbin detail page opened 22 Nov 2026 but returned only the 'Explore similar screens' list — no screen image, caption, or gallery score was captured"): skor galeri dan caption Mobbin TIDAK tercatat.
