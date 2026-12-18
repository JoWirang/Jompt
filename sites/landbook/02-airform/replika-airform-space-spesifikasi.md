# SPESIFIKASI REPLIKA — Solstice Works 31 (Solstice Works 31)
# URL: https://solsticeworks31.example
# JENIS SITUS: Company profile / landing page untuk satu produk (pompa panas liquid-cooling Solstice Works 31), dengan niat e-commerce (harga + Order)
# Tanggal observasi: 22 Nov 2026 — research 15:08–15:18 WIB; Fase 0 22 Nov 2026, 19:31–19:34 WIB (browser, Environment 2)
# Catatan: hex yang dipublikasikan Pagefolio adalah VERBATIM dari halaman detail Pagefolio; semua hex lain adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/pagefolio-research-2026-11-22.md (§ "2. Solstice Works 31" + AT-A-GLANCE baris 2) dan pagefolio-fase-0-batch1-2026-11-22.md (§ "02. Solstice Works 31").

---

## 1. IDENTITAS
- Nama situs: Solstice Works 31 (produk: Solstice Works 31; perusahaan: Solstice Works Industries)
- URL: https://solsticeworks31.example
- JENIS SITUS: Company profile / landing page untuk satu produk (pompa panas liquid-cooling Solstice Works 31), dengan niat e-commerce (harga + Order). Pada dasarnya satu halaman panjang + Privacy Policy (/privacy-policy). Bukan toko katalog, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat verbatim dalam observasi — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: pada dasarnya SATU HALAMAN utama (homepage = Residential) + halaman-halaman kecil. Tidak ada keranjang/checkout terpisah yang teramati; niat e-commerce tampak lewat harga on-page dan tombol Order.
- Halaman utama (ditiru dulu): Homepage — https://solsticeworks31.example (Residential, terverifikasi /).
- Halaman lain yang tercatat dari header/footer (path persis tidak semuanya dicek satu per satu dalam pass Fase 0):
  - Compare heat pumps — /compare (terverifikasi dari tautan footer)
  - About — /about (terverifikasi dari tautan footer)
  - Multihome — path tidak terverifikasi
  - Order — path tidak terverifikasi
  - Privacy Policy — /privacy-policy (tercatat di research sebagai halaman yang ada; isi TIDAK tercatat verbatim — lihat section 12)
  - Terms, Warranty — path tidak terverifikasi
- Header (menurut Fase 0): Residential, Multihome, Sign in, Order.
- Footer — Product: Residential (= homepage, terverifikasi /), Multihome, Compare heat pumps (terverifikasi /compare), Order. Company: About (terverifikasi /about), Careers, Your account, Contact. Legal: Privacy, Terms, Warranty.
- Di balik login: Sign in / Your account — TIDAK dibangun; catat sebagai batasan.
- Hierarki: homepage halaman primer; Compare dan About halaman sekunder (replikasi dulu menurut Fase 0: homepage + Compare + About — namun dalam pass ini hanya homepage yang dibangun; Compare/About tidak dibangun karena isinya tidak tercatat dalam research/Fase 0 — lihat section 12).
- Sifat konten: sebagian besar STATIS; harga tetap $4,200 ditampilkan, form email waitlist. Tidak ada harga live, stok, atau feed. Tanpa video/audio/peta. Presentasi produk animasi/gaya 3D yang berat: kontrol "Play handle animation" dan spinner loading — di browser Fase 0 visual tetap di spinner sementara teks halaman ada di DOM. Pemilih bahasa "EN" di header. Tanpa toggle gelap/terang.

## 3. PALET WARNA
- Palet yang dipublikasikan Pagefolio (VERBATIM dari halaman detail Pagefolio — bukan perkiraan): #E8EDF2, #B9BEC5, #565F68, #636C75, #969DA4, #4A5766, #3A3E42, #A7B5C7, #626E7D, #A3AEBE (cool blue-greys).
- Latar halaman: sangat terang, hampir putih kebiruan — sesuai #E8EDF2 (verbatim Pagefolio).
- Wordmark "Solstice Works 31": gradien besar warna biru-abu pucat memudar ke putih (sesuai palet di atas; nilai gradien persis tidak tercatat — perkiraan visual).
- Teks utama: abu gelap — sesuai #3A3E42 / #565F68 (verbatim Pagefolio).
- Teks sekunder: abu sedang — sesuai #969DA4 / #636C75 (verbatim Pagefolio).
- Aksen: tidak ada warna aksen kuat yang tercatat; desain sangat minimal, Apple-style, dominan putih/biru-abu pucat.
- Semua hex di luar daftar Pagefolio di atas adalah PERKIRAAN VISUAL.

## 4. TIPOGRAFI
- Sans Serif (klasifikasi Pagefolio). Nama font tidak dipublikasikan dan tidak tercatat — jangan karang nama font; pakai grotesque/sans sistem yang mirip.
- Display: wordmark "Solstice Works 31" raksasa, gradien, berat tidak tercatat secara spesifik (tampil ringan–medium, Apple-style) — jangan ditebak sebagai extra-bold; tulis "medium (teramati)" bila perlu.
- Heading section: sans besar, ringan–medium, huruf kapital di awal kalimat (bukan kapital semua) — sesuai judul yang tercatat ("One system. Two parts.", "Just add water", "The smallest system ever", "Impossibly thin", "Installed in an afternoon", "Designed in Hawaii", "Take a closer look").
- Teks isi: sans regular, ukuran kecil–sedang.
- Radius sudut: membulat — nav berbentuk pill (rounded-full), tombol membulat; radius persis tidak tercatat.
- Bayangan: nav pill kaca mengambang (glassy) — ada efek kaca/buram ringan; bayangan keras tidak tercatat.
- Divider/garis pemisah: tidak tercatat secara spesifik.

## 5. LAYOUT UMUM
- Satu halaman panjang, sangat minimal, Apple-style, latar terang.
- Header: nav pill kaca mengambang (floating glassy pill nav) — logo Solstice Works 31 kiri, tombol Order kanan; tautan Residential, Multihome, Sign in di antaranya; pemilih bahasa "EN".
- Hero: wordmark gradien raksasa "Solstice Works 31" di tengah, render 3D fotoreal unit produk yang tinggi dan ramping (silver) di tengah halaman.
- Pengalaman scroll-driven: saat scroll, produk 3D berputar dan terpisah jadi dua bagian (unit indoor horizontal, unit outdoor vertikal ber-rib) sementara wordmark memudar — scroll-jacked parallax/rotasi 3D, BUKAN scroll biasa.
- Jarak antar-section dan lebar container maksimum: tidak tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah — urutan mengikuti urutan pencatatan dalam research; urutan persis antar section tidak diverifikasi satu per satu — lihat section 12):
1. Header (nav pill kaca mengambang, fixed)
2. Hero — wordmark "Solstice Works 31" + render 3D produk (scroll-driven)
3. "One system. Two parts." (grid 5 foto)
4. Fitur bernomor: 01 Easy to install / 02 The smallest system ever / 03 Liquid Cooling
5. "Just add water"
6. "The smallest system ever" (dengan harga on-page)
7. Thermostat — "Machine intelligence" (dial)
8. "Take a closer look" (7 tombol accordion fitur)
9. "Impossibly thin"
10. "Installed in an afternoon" (tab Photo / Play animation)
11. Technical Specs (tabel lengkap)
12. "Designed in Hawaii"
13. Form email join-the-waitlist
14. Footer — signup email STAY UP TO DATE + kolom Product/Company/Legal + © 2026 Solstice Works Industries

## 7. PER SECTION
### 7.1 Header (nav pill kaca mengambang)
- Bentuk: pill kaca mengambang (floating glassy pill nav), membulat penuh.
- Kiri: logo Solstice Works 31. Kanan: tombol Order.
- Tautan header (menurut Fase 0): Residential, Multihome, Sign in, Order.
- Pemilih bahasa "EN" di header.
- Teks/ikon lain di header: tidak tercatat — lihat section 12.

### 7.2 Hero
- Wordmark gradien besar "Solstice Works 31" (pale blue-grey memudar ke putih), sangat besar, di tengah.
- Render 3D fotoreal unit produk: unit tinggi, ramping, silver, di tengah halaman.
- Saat scroll: produk 3D berputar dan terpisah jadi dua bagian — unit indoor horizontal dan unit outdoor vertikal ber-rib — sementara wordmark memudar. Scroll-jacked parallax/rotasi 3D, bukan scroll biasa.
- Kontrol "Play handle animation" tercatat di Fase 0 (letak persisnya tidak tercatat — lihat section 12).
- Perilaku loading: saat observasi pertama, load pertama hanya menampilkan logo starburst di latar putih kosong dan DOM tanpa visual; setelah satu reload dan ~20 detik, hero 3D tampil penuh. Di sesi Fase 0, visual tetap di spinner sementara teks halaman ada di DOM.
- Teks lain di hero (tagline, sub-teks, CTA): tidak tercatat verbatim — lihat section 12. JANGAN dikarang.

### 7.3 "One system. Two parts."
- Judul persis: "One system. Two parts."
- Isi: grid 5 foto (foto produk/sistem; isi tiap foto tidak tercatat satu per satu — lihat section 12).
- Teks isi lain: tidak tercatat verbatim — lihat section 12.

### 7.4 Fitur bernomor
- Tiga fitur bernomor, judul persis:
  - 01 Easy to install
  - 02 The smallest system ever
  - 03 Liquid Cooling
- Teks isi tiap fitur: tidak tercatat verbatim — lihat section 12.

### 7.5 "Just add water"
- Judul persis: "Just add water"
- Isi yang tercatat: water-cooled, no refrigerant (didinginkan air, tanpa refrigeran).
- Teks isi lengkap: tidak tercatat verbatim — lihat section 12.

### 7.6 "The smallest system ever" (harga on-page)
- Judul persis: "The smallest system ever"
- Harga on-page (verbatim): Solstice Works 31 $4,200 vs kompetitor $8,400+
- Tidak ada halaman pricing terpisah — harga $4,200 ada di landing page itu sendiri.
- Teks isi lengkap: tidak tercatat verbatim — lihat section 12.

### 7.7 Thermostat — "Machine intelligence"
- Judul/label yang tercatat: "Machine intelligence" (dial thermostat).
- Harga thermostat (verbatim): thermostat $750, termasuk harga unit (included in unit price).
- Teks isi lengkap: tidak tercatat verbatim — lihat section 12.

### 7.8 "Take a closer look"
- Judul persis: "Take a closer look"
- Komponen: 7 tombol accordion fitur, label persis:
  1. Dark Blue/Color
  2. Wing Panel
  3. Ambient Lighting
  4. Smart Sensor
  5. Liquid Cooling
  6. Silent Operation
  7. Smart Control
- Model interaksi: accordion (klik tombol untuk membuka detail fitur; detail/isi tiap accordion tidak tercatat verbatim — lihat section 12).
- Catatan: label pertama tercatat sebagai "Dark Blue/Color" — apakah tombolnya berbunyi "Dark Blue", "Color", atau "Dark Blue/Color" tidak sepenuhnya pasti (lihat section 12); spesifikasi ini memakai string verbatim "Dark Blue/Color".

### 7.9 "Impossibly thin"
- Judul persis: "Impossibly thin"
- Fakta yang tercatat (verbatim): slat grille 1 mm, kedalaman 10.2 cm (1 mm grille slats, 10.2 cm depth).
- Teks isi lengkap: tidak tercatat verbatim — lihat section 12.

### 7.10 "Installed in an afternoon"
- Judul persis: "Installed in an afternoon"
- Komponen: tab Photo / Play animation (dua tab; label persis "Photo" dan "Play animation").
- Isi tiap tab: tidak tercatat verbatim — lihat section 12.

### 7.11 Technical Specs (tabel)
- Judul persis: "Technical Specs" (nama tabel tercatat sebagai "Technical Specs"; judul section persisnya tidak tercatat terpisah — lihat section 12).
- Kategori kolom/grup yang tercatat: Performance / Size / Power / Sensing / Features / Controls; perbandingan indoor vs outdoor.
- Nilai yang tercatat (verbatim):
  - Cakupan: 1,700 sq ft
  - Power: 240V/20A
  - Suara: 60 dBA indoor / 57 dBA outdoor
  - EER 25.6
  - HSPF 16
  - SEER2 30.1
- Baris tabel lainnya: tidak tercatat verbatim — lihat section 12. Pemetaan tiap nilai ke kategori (Performance/Size/Power/Sensing/Features/Controls) tidak tercatat — JANGAN ditebak.

### 7.12 "Designed in Hawaii"
- Judul persis: "Designed in Hawaii"
- Teks isi lengkap: tidak tercatat verbatim — lihat section 12.

### 7.13 Form email join-the-waitlist
- Form email join-the-waitlist (satu field email; label/placeholder/pesan tidak tercatat verbatim — lihat section 12).
- Teks pengantar form: tidak tercatat verbatim — lihat section 12.

### 7.14 Footer
- Signup email: label persis "STAY UP TO DATE" (email signup di footer).
- Kolom tautan:
  - Product: Residential, Multihome, Compare heat pumps, Order
  - Company: About, Careers, Your account, Contact
  - Legal: Privacy, Terms, Warranty
- Baris copyright persis: "© 2026 Solstice Works Industries"
- Teks/tautan lain di footer: tidak tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Scroll-driven 3D: produk berputar dan terpisah jadi dua bagian (unit indoor horizontal, unit outdoor vertikal ber-rib) mengikuti scroll; wordmark memudar saat scroll. BUKAN scroll biasa, BUKAN carousel klik.
- Accordion "Take a closer look": 7 tombol; klik membuka detail fitur (isi detail tidak tercatat). Model interaksi accordion dipertahankan — jangan diubah jadi semua tampil sekaligus.
- Tab "Installed in an afternoon": dua tab "Photo" dan "Play animation"; tab tetap tab — jangan diubah jadi accordion atau carousel.
- Kontrol "Play handle animation": tercatat di Fase 0; fungsi persisnya (memutar animasi handle produk) tidak dirinci — lihat section 12.
- Form: dua form email (join-the-waitlist di badan halaman; STAY UP TO DATE di footer). Field, label, placeholder, dan pesan sukses/error tidak tercatat.
- Loading state: spinner loading teramati (visual produk tetap di spinner di sesi Fase 0; load pertama observasi research hanya logo starburst di latar putih kosong, lalu render penuh setelah reload + ~20 detik).
- State kosong/error/hover/aktif: tidak tercatat sistematis — lihat section 12.
- Filter/sort/search/pagination/load more/infinite scroll: tidak tercatat ada — jangan ditambahkan.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll-driven 3D produk (hero pinned/scroll-jacked) | scroll | Hero sangat pinned/scroll-jacked — unit berputar dan membesar saat scroll (tampilan samping → tampilan depan); wordmark memudar saat scroll; bukan scroll biasa, bukan carousel klik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 2 | Preloader putih + intro visual tertahan / scroll-gated | load | Preloader putih dengan logo Solstice Works 31 abu kecil di tengah; DOM termuat tetapi intro visual tertahan; setelah 5 detik halaman masih menunjukkan wordmark raksasa "Solstice Works 31" dan unit, dengan heading hero "Solstice Works 31 — The world's most advanced liquid cooling heat pump" belum terlihat; konten scroll-gated; load pertama di riset hanya logo starburst di latar putih kosong, setelah reload + ~20 detik visual 3D render penuh; di sesi Fase 0 visual tetap di spinner | ~20 detik hingga render penuh (teramati di riset) | Terverifikasi (sumber: observasi live 23 Nov 2026 + riset + Fase 0) |
| 3 | Transisi blob beige blur + statement intro fade-in | scroll | Setelah hero, transisi blob beige blur dengan pernyataan "Comfort shouldn't mean compromise. No refrigerants between devices, no ductwork and no special labor needed." yang fade-in dengan opacity abu rendah di tengah reveal | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 4 | Reveal on scroll: "One system, two parts." + fitur bernomor | scroll | "One system, two parts.", lalu "01 Architectural by design.", "02 Effortless install. Every time.", "03 No refrigerants between devices." muncul saat scroll; beberapa screenful scroll hanya mencapai pernyataan intro — judul fitur bernomor live ini berbeda dari judul Fase 0 (§7.4), lihat §12 | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 5 | Hero diam — tanpa autoplay | — (diam) | Saat diam (5 detik): tidak ada gerakan sama sekali; hero tidak autoplay — semua gerakan digerakkan scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 6 | Accordion "Take a closer look" | klik | Klik panel "Dark Blue" mengembang dengan latar "Dark Blue" tercentang; 7 tombol accordion (Dark Blue/Color, Wing Panel, Ambient Lighting, Smart Sensor, Liquid Cooling, Silent Operation, Smart Control); isi detail tiap fitur tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 + riset) |
| 7 | Hover tombol "Order" | hover | Tombol "Order" sedikit menggelap (hitam → abu gelap) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 8 | Form email (waitlist + footer) | klik | Dua form email (join-the-waitlist di badan halaman; STAY UP TO DATE di footer); field, label, placeholder, dan pesan sukses/error tidak tercatat; order/waitlist tidak diklik di observasi live 23 Nov (di luar cakupan) | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Kontrol "Play handle animation" | klik | Tab "Play handle animation" menjadi terpilih saat diklik, tetapi area gambar instalasi tetap panel gelap kosong selama lebih dari 3 detik — tidak ada animasi yang ter-render secara terlihat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026 — kontrol berlabel "Play handle animation" tidak menampilkan animasi; lihat §12) |
| 10 | Tab "Installed in an afternoon" | klik | Tab "Photo" dan "Play animation" bertukar tampilan; isi tiap tab tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 11 | Hasil visual konfigurator (perubahan warna) | klik | Perubahan warna (mis. memilih "Dark Blue") tidak terlihat di viewport saat observasi live 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik pilihan warna konfigurator dan catat perubahan visual unit yang tampil |
| 12 | Tab "Show photo" | klik | Tab "Show photo" tidak teramati di observasi live 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka tab "Show photo" dan catat apa yang tampil |
| 13 | Section bawah: Technical Specs, waitlist, menu bahasa | scroll/klik | Section bawah (Technical Specs, waitlist) dan menu bahasa tidak teramati di observasi live 23 Nov — beberapa screenful scroll hanya mencapai pernyataan intro | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll sampai section bawah (Technical Specs, waitlist) dan buka menu bahasa |
| 14 | Hover state komponen lain | hover | Efek hover tombol accordion dan tab tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tombol accordion dan tab |
| 15 | Perilaku submit form email | klik | Perilaku setelah submit dan pesan sukses/error form waitlist dan footer tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: submit kedua form email dan catat pesan sukses/error |
## 9. ALUR (jika ada)
- Alur yang tercatat: klik Order (tujuan/halaman Order tidak tercatat); isi email lalu submit di form join-the-waitlist (pesan setelah submit tidak tercatat); navigasi header/footer ke halaman Residential/Multihome/Compare/About/Privacy/Terms/Warranty (isi halaman-halaman itu tidak tercatat).
- Tidak ada keranjang/checkout yang teramati; tidak ada transaksi yang diselesaikan saat observasi.
- Alur lengkap form (langkah 1 → 2 → 3): tidak tercatat — lihat section 12.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport persis tidak tercatat dalam research/Fase 0 — lihat section 12).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada halaman pricing terpisah — harga $4,200 ada di landing page itu sendiri.
- Tidak ada video, audio, atau peta yang tercatat di situs ini.
- Tidak ada toggle gelap/terang.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada keranjang, checkout, atau harga jual lain selain $4,200 (unit) dan $750 (thermostat, termasuk harga unit).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Halaman Sign in / Your account ada di balik login — TIDAK dibangun (batasan, lihat section 12).
- Checklist Fase 0 yang tidak ada/tidak tercatat: empty/no-data state, error state, disabled state, filter/sort/search — semuanya tidak tercatat ada di situs ini; jangan ditambahkan.

## 12. YANG BELUM PASTI
- Judul halaman (title tag) — tidak tercatat verbatim dalam research/Fase 0; JANGAN dikarang.
- Teks isi lengkap hampir semua section (hero tagline/sub-teks, "One system. Two parts.", fitur 01–03, "Just add water", "The smallest system ever", thermostat, "Impossibly thin", "Installed in an afternoon", "Designed in Hawaii", pengantar form waitlist) — tidak tercatat verbatim; hanya judul dan fakta-fakta di §7 yang boleh dipakai. Replika TIDAK mengarang teks isi; bagian yang tidak tercatat ditandai sebagai batasan di laporan verifikasi.
- Urutan persis antar section — mengikuti urutan pencatatan research; belum diverifikasi satu per satu terhadap urutan scroll live.
- Isi tiap foto dalam grid 5 foto "One system. Two parts." — tidak tercatat satu per satu.
- Isi detail tiap accordion "Take a closer look" (apa yang tampil saat tombol diklik) — tidak tercatat.
- Label accordion pertama: research menulis "Dark Blue/Color" — apakah tombol berbunyi "Dark Blue", "Color", atau "Dark Blue/Color" tidak sepenuhnya pasti; spesifikasi memakai string verbatim "Dark Blue/Color".
- Letak dan fungsi persis kontrol "Play handle animation" — tercatat di Fase 0 tanpa rincian letak; kemungkinan terkait tab "Play animation" di "Installed in an afternoon", tapi itu belum terverifikasi.
- Isi tab Photo dan tab Play animation di "Installed in an afternoon" — tidak tercatat.
- Baris tabel Technical Specs selain enam nilai di §7.11, dan pemetaan tiap nilai ke kategori Performance/Size/Power/Sensing/Features/Controls — tidak tercatat.
- Label/placeholder/pesan form email (waitlist dan footer STAY UP TO DATE) dan perilaku setelah submit — tidak tercatat.
- Isi halaman Privacy Policy (/privacy-policy): hanya keberadaannya yang tercatat; isinya TIDAK tercatat verbatim — karena itu halaman Privacy Policy TIDAK dibangun dalam pass ini (jangan dikarang). Isi halaman Compare (/compare), About (/about), Multihome, Terms, Warranty, Careers, Contact, Order — tidak tercatat; tidak dibangun dalam pass ini.
- Href persis tautan header/footer selain yang terverifikasi (/ untuk Residential, /compare, /about) — tidak dicek satu per satu dalam pass Fase 0.
- Lebar container maksimum, padding sisi, dan jarak antar-section — tidak tercatat.
- Berat font persis, ukuran font persis, radius sudut persis, dan nilai gradien wordmark — tidak tercatat; yang dipakai adalah perkiraan visual dari palet Pagefolio.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: Sign in / Your account — isinya tidak bisa direplikasi; hanya dicatat sebagai batasan.
- Konten dinamis: harga $4,200 adalah harga tetap yang ditampilkan saat observasi (snapshot 22 Nov 2026), bukan harga live.
- Foto/render 3D berhak cipta: render 3D fotoreal produk dan foto-foto produk tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — dicatat sebagai sisa pekerjaan di laporan verifikasi.
- KONFLIKS — observasi live 23 Nov 2026: (a) kontrol berlabel "Play handle animation" tidak menampilkan animasi — tab menjadi terpilih tetapi area gambar instalasi tetap panel gelap kosong selama lebih dari 3 detik, tidak ada animasi yang ter-render secara terlihat (baris §8A no. 9: TIDAK terverifikasi); (b) hero TIDAK punya autoplay sama sekali — saat diam 5 detik tidak ada gerakan, semua gerakan digerakkan scroll (baris §8A no. 5); (c) judul fitur bernomor yang teramati live adalah "01 Architectural by design.", "02 Effortless install. Every time.", "03 No refrigerants between devices." — berbeda dari judul Fase 0 di §7.4 ("01 Easy to install / 02 The smallest system ever / 03 Liquid Cooling"); perlu verifikasi ulang section/judul mana yang benar; (d) heading hero live "Solstice Works 31 — The world's most advanced liquid cooling heat pump" belum terlihat setelah 5 detik karena konten scroll-gated — tidak tercatat di Fase 0.
