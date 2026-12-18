# PROMPT FINAL — REPLIKA 1:1 Lumen Craft 81 (lumencraft81.example)
# URL: https://lumencraft81.example
# JENIS SITUS: Company profile / landing page (freight forwarding & logistik global)
# Tanggal observasi: 22 Nov 2026 (research Land-book batch 2; Fase 0: 22 Nov 2026, 18:47–18:51 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL (palet disalin verbatim dari Land-book).
# Spesifikasi lengkap: replika-unitedcarriers-com-spesifikasi.md. Laporan perbedaan:
# replika-unitedcarriers-com-laporan-beda.md. Replika hasil build:
# landbook/15-united-carriers/unitedcarriers-com/index.html (homepage saja).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.
#
# KOREKSI RE-OBSERVASI (22 Nov 2026, 19:17–19:18 WIB): konflik dengan observasi Lapa
# SUDAH DISELESAIKAN oleh re-observasi live
# (~/workspace/replika-website/united-carriers-reobservasi-2026-11-22.md).
# Bagian HOMEPAGE prompt ini mengikuti HASIL RE-OBSERVASI (versi ketiga/hibrida),
# bukan lagi catatan Land-book lama. Sub-page TIDAK dicakup re-observasi — tetap
# mengikuti catatan tertulis lama.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Lumen Craft 81 (https://lumencraft81.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini menulis "GLOBAL NETWORK OVERAGE" dan
  "ONE POINTOF CONTACT" — tulis persis begitu (jangan diperbaiki). "WE MOVE FREIGHT.
  WE OWN THE OUTCOME." adalah H2 section intro di bawah hero — BUKAN hero.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. TIDAK ADA counter/stats di homepage — jangan
  tambah angka apa pun. "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS",
  "1300 000 082", dan "8:30AM - 5PM" jangan diubah. Tidak ada harga publik di situs ini
  (quote-only) — jangan tambah harga apa pun.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang
  tidak ada di spesifikasi. (Satu-satunya banner yang ada adalah cookie banner — jangan
  tambah popup lain.)
- JANGAN UBAH MODEL INTERAKSI. Intro/preloader hitam tetap ada. FAQ tetap accordion —
  jangan dibuat semua baris tampil sekaligus.
- JANGAN UBAH ARSITEKTUR HALAMAN. Homepage satu halaman panjang; halaman anak
  Services/Industries/Insights dan Live Tracking Portal TIDAK dibangun di pass ini
  karena isinya tidak terekam (lihat §12) — jangan karang isinya.
- JANGAN PINDAH ELEMEN. Kalimat "WE MOVE FREIGHT. WE OWN THE OUTCOME." tetap di
  section intro di bawah hero — BUKAN di hero. Tagline "One operator." / "Every leg of
  the journey." tetap di footer.
- JANGAN UBAH BERAT FONT. Headline hero bold condensed — jangan dibuat extra-bold/heavy
  yang memecah kata.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Counter harus menghitung naik dari 0; jangan tampilkan
  angka akhir yang dikarang.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/peta asli berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
- ANGKA FASE 0 SUDAH DIHAPUS: "2,500+ shipments/mo" dan "98.2% on-time" dari Fase 0
  TIDAK dipakai — re-observasi menegaskan keduanya tidak muncul di halaman.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Lumen Craft 81 — https://lumencraft81.example — Company profile / landing page
(freight forwarding dan logistik global; APAC menurut Fase 0).
Land-book detail: https://lumencraft81.example
(12 saves, Verified Nov 16; Category Landing; styles Animation, Big Footer, Big Type in
Footer, Parallax; industry Travel; typography Sans Serif; type Service; author Bearplus;
Sections 12, Headlines 6).

## 2. PETA SITUS
Multi-page (Fase 0). Menu full-screen + footer: Home, About, Services, Industries,
Insights, Careers, Community, Contact. Anak Services (12, Fase 0): Air Freight,
Ocean Freight, Customs Brokerage, Warehousing & 3PL, Project Cargo, Domestic & Linehaul
Transport, Freight Consolidation Programs, Cross-Docking & Bypass, Trade Compliance
Advisory, Supply Chain Optimization, Quarterly Business Reviews, Freight & Marine
Insurance. Anak Industries (12, Fase 0): Fashion & Footwear, Medical & Healthcare,
Retail, Technology & Electronics, Energy & Renewables, Automotive & Industrial
Equipment, Mining & Resources, Building & Construction, Project Cargo, Engineering &
Manufacturing, Food & Beverage, Agriculture & Commodities. Juga ada (Fase 0): Carbon
Calculator, Live Tracking Portal, Merchandise, artikel Insights bertanggal (Okt–Nov 2026).
Di balik login: Live Tracking Portal (tampilan luar saja) — TIDAK dibangun.
Konten sebagian besar statis dengan counter animasi; banyak foto; peta dunia bertitik +
tautan "Direction on Google" (bukan Google Maps embed). Tanpa video/audio/3D. Inggris
saja. Hero/intro gelap, section terang; tanpa toggle. TIDAK ADA harga publik — quote-only
("Get a quote"); catatan Fase 0 "Harga AUD incl. GST; pembayaran Stripe dicatat di footer"
tanpa angka harga — jangan tambah harga.

## 3. PALET WARNA (perkiraan visual — disalin verbatim dari Land-book)
#090809, #C2E4FF, #1E2781, #86C0F6, #0D1047, #3B6FCE, #18279B, #65A4E7, #2A51B3, #101262.
Intro hitam (#090809, ~10 detik); hero GELAP (#090809), headline putih "EVERY LEG OF THE
JOURNEY", eyebrow "ONE OPERATOR", globe bertitik kanan; aksen biru (#3B6FCE / #2A51B3 /
#1E2781); footer gelap/hitam (#0D1047 / #101262) dengan giant-type + tagline "One operator."
/ "Every leg of the journey.".

## 4. TIPOGRAFI
Sans Serif saja (Land-book); tidak ada nama font-family yang dipublikasikan — jangan karang
nama font. Display: sans sangat besar, bold, condensed untuk "EVERY LEG OF THE JOURNEY" dan heading
section (kapital semua). Label: sans kecil huruf kapital semua. Isi: sans biasa.

## 5. LAYOUT UMUM
Satu halaman panjang (homepage): intro/preloader layar penuh hitam ~10 detik → header →
ticker berita → hero GELAP → section terang/gelap bergantian → footer gelap giant-type +
cookie banner kanan-bawah. Motif globe bertitik di kanan hero. Header satu baris (logo
kiri, menu tengah, tombol "Get a quote" kanan).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Loading/intro screen (~10 detik) → Header → News ticker → Hero (gelap, "ONE OPERATOR" /
"EVERY LEG OF THE JOURNEY") → Intro ("WE MOVE FREIGHT. WE OWN THE OUTCOME.") →
Layanan ("EVERYTHING YOUR FREIGHT NEEDS. UNDER ONE GROUP.") → Reliability
("RELIABILITY AT EVERY MILESTONE") → Why Us ("LOGISTICS THAT WORKS AS HARD AS YOU DO.") →
Trusted ("TRUSTED BY BUSINESSES ACROSS APAC") → Insights ("WHAT'S MOVING IN YOUR INDUSTRY") →
FAQ ("F.A.Q", 01–08) → CTA ("READY TO MOVE SMARTER?") → Footer ("One operator." /
"Every leg of the journey." + "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS")
+ cookie banner (kanan-bawah).
TIDAK ADA counter "2,500+"/"98.2%".
Land-book sections (12, label Land-book — klasifikasi atas situs versi lama): Footer, CTA,
FAQ, Resources, Brands, Testimonial, Features, Features, Features, Value proposition,
Value proposition, Hero.
Land-book headlines (6, verbatim — dari capture versi lama): "One operator every leg of the
journey."; "WE MOVE FREIGHT. WE OWN THE OUTCOME."; "One operator. Every leg. Zero
handoffs."; "WE MOVE FREIGHT. WE OWN THE OUTCOME."; "One operator. Every leg. Zero
handoffs."; "WE MOVE FREIGHT. WE OWN THE OUTCOME." — yang dipakai sekarang hanya
"WE MOVE FREIGHT. WE OWN THE OUTCOME." sebagai H2 intro dan "One operator every leg of
the journey." sebagai tagline footer.

## 7. PER SECTION (teks verbatim)
### Intro / preloader
Latar hitam penuh. Teks: "Lumen Craft 81" + counter "00". Durasi ~10 detik (re-observasi).
Peta bertitik, mark "W" biru, dan badge "Site of the Day" dari catatan lama TIDAK
dikonfirmasi re-observasi dan SUDAH DIHAPUS dari preloader. TIDAK ADA progress bar, persen
selain "00", atau tombol.

### Header
Kiri: logo "Lumen Craft 81". Menu berurutan: "Services", "Network", "About", "Insights",
"Contact". Kanan: tombol "Get a quote". Tidak ada jam live, pencarian, keranjang, akun,
pengalih bahasa.

### News ticker
Strip berjalan di atas halaman (di bawah header, di atas hero). Re-observasi hanya
memastikan ticker BERJALAN — teks tiap item tidak ditangkap. Di replika dipakai tiga item
dari catatan observasi Lapa ("New Terminal in Milan opened" / "100+ New Trucks Arrived" /
"New Offices Opened in Poland") dan dicatat sebagai pendekatan di laporan verifikasi.

### Hero (gelap)
Eyebrow verbatim: "ONE OPERATOR". H1 verbatim, putih, sangat besar, kapital semua:
"EVERY LEG OF THE JOURNEY". Subtext verbatim: "Freight forwarding, land transport, and
customs brokerage, unified across APAC under one accountable team." Tombol: "TALK WITH US"
dan "OUR SERVICES". Kanan: globe bertitik. Readout "00 KM/H" di area visual intro
(posisi persis tidak dipatok re-observasi). TIDAK ADA stats/counter di hero.

### Intro statement
Heading verbatim: "WE MOVE FREIGHT. WE OWN THE OUTCOME." Section ini tepat di bawah hero.
Sub-teks/copy tambahan TIDAK terekam — jangan ditambah.

### Layanan
Heading verbatim: "EVERYTHING YOUR FREIGHT NEEDS. UNDER ONE GROUP." Daftar sub-layanan
verbatim: AIR FREIGHT, OCEAN FREIGHT, CUSTOMS BROKERAGE, WAREHOUSING AND 3PL, PROJECT CARGO,
DOMESTIC & INTERSTATE TRANSPORT. Deskripsi isi tiap layanan TIDAK terekam — jangan dikarang.

### Reliability
Heading verbatim: "RELIABILITY AT EVERY MILESTONE". Tiga poin verbatim: "REAL-TIME FREIGHT
TRACKING" / "GLOBAL NETWORK OVERAGE" (ejaan "OVERAGE" persis seperti di halaman — JANGAN
diperbaiki) / "24/7 CUSTOMER SUPPORT". TIDAK ADA counter pengiriman atau on-time.

### Why Us
Label: "WHY US". Heading verbatim: "LOGISTICS THAT WORKS AS HARD AS YOU DO." Lima poin
verbatim: "ONE POINTOF CONTACT" (tanpa spasi — JANGAN diperbaiki) / "FULL SUPPLY CHAIN
VISIBILITY" / "COMPLIANCE YOU CAN TRUST" / "COMPETITIVE, TRANSPARENT PRICING" /
"FAST ISSUE RESOLUTION".

### Trusted By
Heading verbatim: "TRUSTED BY BUSINESSES ACROSS APAC". Sub-judul partner verbatim:
"Our partners — AIRLINES" / "SHIPPING LINES". Teks testimoni, nama pelanggan, dan nama
partner TIDAK terekam verbatim di re-observasi — jangan dikarang; tandai belum terekam.

### Insights
Heading verbatim: "WHAT'S MOVING IN YOUR INDUSTRY". Artikel terbaru verbatim: tanggal
"NOVEMBER 16, 2026", judul "Aperture & Focus 2026: Week 46". Artikel lain TIDAK terekam
— jangan dikarang; tandai belum terekam.

### FAQ (accordion)
Judul: "F.A.Q". Delapan pertanyaan bernomor 01–08; teks tiap pertanyaan dan jawabannya
TIDAK terekam di re-observasi — jangan dikarang; tandai "[Question not captured verbatim
in the re-observation…]" / "[Answer not captured verbatim…]".

### CTA penutup
Heading verbatim: "READY TO MOVE SMARTER?" Tombol/teks lain TIDAK terekam — jangan ditambah.

### Footer
Latar gelap/hitam, giant-type "Lumen Craft 81". Tagline verbatim: "One operator." /
"Every leg of the journey." Kolom: Services, Company, Resources, Contact. Kontak verbatim:
hotline "1300 000 082", jam kantor "Monday - Friday" / "8:30AM - 5PM". Social links
(platform/URL tidak terekam). Copyright verbatim: "© 2026 Lumen Craft 81 APAC PTY LTD.
CRAFTED BY BEARPLUS" ("CRAFTED BY BEARPLUS" adalah tautan; "BEARPLUS" satu kata).
Tombol "COOKIE SETTINGS" di footer. Alamat/email TIDAK terekam.

### Cookie banner (kanan-bawah)
Heading verbatim: "WE VALUE YOUR PRIVACY". Body verbatim: "This website uses cookies to
improve your experience and functionality. You can accept or reject non-essential cookies,
see our privacy policy for details" ("privacy policy" adalah tautan). Tombol verbatim:
"REJECT ALL" dan "ACCEPT ALL". Tombol hanya menutup banner; jangan tambah perilaku lain.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 14 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Intro/preloader layar hitam | load | Layar hitam penuh: wordmark "Lumen Craft 81", peta dunia bertitik yang terbentuk, counter "00" dengan spinner kanan atas, label "AUSTRALIA / NEW ZEALAND" (kiri) dan "AIR FREIGHT / OCEAN FREIGHT" (kanan), badge biru "W. Site of the Day"; bersih dalam tunggu 5 detik, hero "ONE OPERATOR / EVERY LEG OF THE JOURNEY" lalu sepenuhnya terlihat | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 2 | FAQ accordion | klik | Klik pertanyaan membuka/menutup jawaban (8 pertanyaan bernomor 01–08); teks pertanyaan dan jawaban tidak terekam di re-observasi | tidak tercatat | Terverifikasi (sumber: riset + re-observasi) |
| 3 | Globe bertitik di kanan hero | terus-menerus (saat diam) | Berputar terus: dalam satu rest 5 detik berputar dari tampilan Eropa (label UK / GERMANY / ITALY / SPAIN / ISRAEL / EGYPT / SAUDI ARABIA / KENYA) ke tampilan Amerika Selatan (COLOMBIA / BRAZIL), kira-kira seperempat putaran dalam ~5 detik; kecepatan rotasi persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 4 | Tombol "Get a quote" | klik | Muncul di header dan CTA penutup; tujuan/halaman yang dibuka tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Tombol hero "TALK WITH US" / "OUR SERVICES" | klik | "OUR SERVICES" bernavigasi ke https://lumencraft81.example (transisi di baris 13); tujuan "TALK WITH US" tidak tercatat; di replika mengarah ke anchor section homepage yang bersesuaian | tidak tercatat | Terverifikasi (sumber: re-observasi + observasi live batch 26, 23 Nov 2026) |
| 6 | Cookie banner | load, lalu klik | Banner kanan-bawah ("We use cookies…"); browser mengklik "Reject all" (batch 26); hasil setelah klik tidak terekam rinci | tidak tercatat | Terverifikasi (sumber: re-observasi + observasi live batch 26, 23 Nov 2026) |
| 7 | Ticker "NEWS:" | terus-menerus (otomatis) | Mengganti headline sendiri: "APERTURE & FOCUS 2026: WEEK 46" → "CYCLONE ARNAB DISRUPTS INDIA'S TRANSPORT NETWORK…" → "WAR WIDENS IN THE BLACK SEA…"; interval persis tidak tercatat; teks item Lapa lama ("New Terminal in Milan opened" dst.) tidak teramati di batch 26 | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 8 | Fade-in section halaman Services | scroll (masuk tampilan) | Section fade-in saat masuk, contoh "TECHNOLOGY-DRIVEN OPERATIONS & VISIBILITY" dengan kartu CARGOWISE / MACHSHIP dan peta rute kabel dengan node biru menyala di Suez | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 9 | Marquee di bawah hero Services | terus-menerus (otomatis) | Marquee horizontal mengulang "INTERNATIONAL FREIGHT, CUSTOMS BROKERAGE, LOGISTICS, AND DOMESTIC TRANSPORT SERVICES / SPECIALIST SOLUTIONS FOR PROJECT CARGO…"; kecepatan persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 10 | Kursor kustom | gerak pointer | Outline lingkaran tipis dengan segmen busur hitam mengikuti pointer sepanjang waktu (homepage + halaman Services) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 11 | Scramble/glitch nav "SERVICES" | hover | Huruf "SERVICES" tampak scramble/glitch saat hover (huruf terdistorsi dengan huruf bergeser, tertangkap mid-scramble) | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 12 | Hover baris "AIR FREIGHT" (halaman Services) | hover | Baris membalik ke latar putih dengan teks hitam, huruf mid-scramble ter-render "AIR FRAHEIR", dan menampilkan gambar preview (palet kargo berjaring di landasan) plus panel detail "AIR FREIGHT — Fast freight. No delays at altitude" | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 13 | Transisi halaman lingkaran hitam | klik ("OUR SERVICES") | Overlay transisi halaman berupa lingkaran hitam (titik abu yang membesar di layar hitam, tertangkap mid-transition); halaman Services ("GLOBAL SUPPLY CHAIN COVERAGE") sepenuhnya terlihat dalam tunggu 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026) |
| 14 | Badge "W. Site of the Day" | — (statis) | Badge biru statis (di preloader); tidak bergerak | tidak tercatat | Terverifikasi (sumber: observasi live batch 26, 23 Nov 2026 — statis, bukan animasi) |
| 15 | Klaim lama preloader (§7.1, 22 Nov): tanpa peta bertitik / badge "Site of the Day", durasi ~10 detik | load | Klaim penghapusan peta bertitik + badge "Site of the Day" dari preloader dan durasi ~10 detik DIBANTAH batch 26: preloader menampilkan peta dunia bertitik yang terbentuk + badge biru "W. Site of the Day", dan bersih dalam tunggu 5 detik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live batch 26, 23 Nov 2026 — lihat §12) |
| 16 | Counter animasi stats | scroll | TIDAK ADA counter animasi — stats lama ("0+ Countries" dst.) adalah state awal capture yang salah tafsir dan sudah dihapus; angka Fase 0 "2,500+ shipments/mo" dan "98.2% on-time" tidak muncul di halaman (re-observasi) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek sub-page Services/Industries apakah ada counter; homepage sudah dikonfirmasi re-observasi tidak ada counter |
| 17 | Animasi scroll/parallax homepage per elemen | scroll | Animasi dan parallax adalah style yang dicatat Land-book (Animation, Parallax); perilaku scroll/parallax tiap section homepage tidak tercatat rinci — fade-in Services terverifikasi di baris 8, tetapi section homepage di bawah hero tidak teramati di batch 26 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: animasi scroll/parallax tiap section homepage |
| 18 | Hover state komponen lain | hover | Hover "SERVICES" dan baris "AIR FREIGHT" terverifikasi di baris 11–12; perilaku hover tiap tautan/tombol lain tidak tercatat rinci | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tautan dan tombol lain |
| 19 | Animasi buka/tutup menu ("MENU CLOSE") | klik | Klik pada tombol "MENU CLOSE" ditolak browser karena tertutup elemen lain, jadi kontrol itu tidak bisa dites; state menu ambigu (lihat §12) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "MENU CLOSE" / buka-tutup menu di browser yang tidak terhalang |
| 20 | "START YOUR SHIPMENT" dan "WORK WITH US" | klik | Tidak diklik di batch 26 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kedua tombol dan amati perilakunya |
| 21 | Tautan "LIVE TRACKING PORTAL" dan "CARBON CALCULATOR" | klik | Tidak diklik / tidak teramati di batch 26 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kedua tautan dan amati perilakunya |
| 22 | Section homepage bawah di bawah hero | scroll | Tes scroll dilakukan di halaman Services setelah navigasi; section homepage di bawah hero tidak teramati di batch 26 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dari atas sampai bawah dan amati reveal tiap section |
| 23 | Kecepatan/easing persis (preloader, transisi halaman, marquee, rotasi globe, ticker) | — | Durasi/easing persis tidak tercatat di batch 26 untuk gerakan-gerakan tersebut | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing tiap gerakan |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang terekam. Satu-satunya alur: navigasi
(menu → halaman/section; "Get a quote" → rute komersial quote-only) dan cookie banner
("REJECT ALL" / "ACCEPT ALL", tidak di-klik saat observasi). Live Tracking Portal di balik
login — alurnya tidak terobservasi dan tidak dibangun.

## 10. RESPONSIF
Ukuran layar observasi tidak tercatat eksplisit; perilaku desktop/tablet/mobile BELUM
TERVERIFIKASI — jangan ditebak dari satu ukuran layar.

## 11. YANG TIDAK ADA
Tidak ada harga publik / halaman pricing (quote-only). Tidak ada form yang terekam di
homepage. Tidak ada popup/modal selain cookie banner (kanan-bawah). Tidak ada newsletter, langganan,
keranjang, checkout. Tidak ada video player, audio, peta interaktif, 3D, embed sosial.
Tidak ada pengalih bahasa; tidak ada toggle gelap/terang. Tidak ada pagination, "load more",
infinite scroll, filter/sort/search. TIDAK ADA counter/stats animasi. Live Tracking Portal
TIDAK dibangun (di balik login).

## 12. YANG BELUM PASTI
- RESOLUSI KONFLIK DENGAN OBSERVASI LAPA (RE-OBSERVASI 22 NOV 2026, 19:17–19:18 WIB):
  konflik homepage SUDAH DISELESAIKAN oleh observasi ulang live — hasilnya versi
  KETIGA/hibrida (hero gelap + H1 "EVERY LEG OF THE JOURNEY" + intro "WE MOVE FREIGHT.
  WE OWN THE OUTCOME." sebagai H2 + urutan 9 section + cookie banner "WE VALUE YOUR
  PRIVACY" + footer "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS";
  TIDAK ADA counter "2,500+"/"98.2%", TIDAK ADA section "FLEET"/"GLOBAL REACH").
  Prompt ini mengikuti HASIL RE-OBSERVASI untuk homepage. Sub-page TIDAK dicakup
  re-observasi — tetap mengikuti catatan tertulis lama.
- NILAI AKHIR COUNTER (TERSELESAIKAN — counter tidak ada): stats "0+" lama dan angka Fase 0
  "2,500+ shipments/mo" / "98.2% on-time" SUDAH DIHAPUS — re-observasi menegaskan
  keduanya tidak muncul di halaman.
- TEKS LENGKAP COOKIE BANNER (TERSELESAIKAN): teks lengkap kini terekam verbatim di §7;
  perilaku setelah klik tidak terekam.
- DURASI/PERILAKU INTRO (TERSELESAIKAN): ~10 detik.
- TEKS PERSIS FOOTER (sebagian terselesaikan): kredit, tagline, hotline, dan jam kantor kini
  terekam verbatim (§7); isi tiap kolom dan catatan Fase 0 "Harga AUD incl. GST" / Stripe
  masih belum terverifikasi persis.
- ISI PERTANYAAN + JAWABAN FAQ (DIKOREKSI re-observasi): 8 pertanyaan bernomor 01–08;
  teks pertanyaan dan jawaban tidak terekam.
- ISI ARTIKEL INSIGHTS (DIKOREKSI re-observasi): hanya artikel terbaru "NOVEMBER 16, 2026
  Aperture & Focus 2026: Week 46" yang tercatat verbatim; artikel lain tidak terekam.
- DETAIL TIAP LAYANAN/INDUSTRI: hanya daftar nama dari Fase 0; deskripsi dan isi halaman
  anak tidak terekam — halaman Services/Industries TIDAK dibangun di pass ini.
- ISI CARBON CALCULATOR, MERCHANDISE, CAREERS, COMMUNITY, ABOUT, CONTACT: hanya nama
  halaman dari Fase 0; isi tidak terekam.
- FOTO HERO/LAINNYA: beberapa gambar masih "pending" (0-height) saat capture lama —
  isi foto tidak terverifikasi; pakai pengganti dan catat sebagai perbedaan.
  (Section network lama sudah tidak ada.)
- SECTION "BRANDS" dan "RESOURCES" (label Land-book): isinya tidak ada di catatan research.
- PERILAKU HEADER SAAT SCROLL, hover, animasi scroll/parallax: tidak terekam rinci.
- TUJUAN TAUTAN: href menu header, tombol "Get a quote"/"TALK WITH US"/"OUR SERVICES", tautan
  "Direction on Google", tautan sosial footer, URL halaman anak — tidak terekam.
- TEKS PERSIS FOOTER: isi tiap kolom, teks "Harga AUD incl. GST" dan catatan Stripe
  (Fase 0) — penempatan/teks persis tidak terekam. Kontak (alamat/email) tidak terekam.
- LAYOUT TABLET/MOBILE: belum terverifikasi. FONT: tidak ada nama font-family yang
  dipublikasikan. RADIUS/JARAK/LEBAR CONTAINER: tidak terekam.
- Foto berhak cipta: tidak bisa disalin mentah — pakai pengganti paling mirip dan catat
  sebagai perbedaan.
- REVISI ANIMASI 23 NOV 2026 (Fase 2 batch 26, Environment 2 — sumber: ~/workspace/replika-website/inspeksi-animasi-fase2-batch26-2026-11-23.md; §8A diperbarui, 23 baris: 14 Terverifikasi, 8 BELUM TERAMATI, 1 TIDAK terverifikasi): (a) PRELOADER DIBANTAH — klaim §7.1 (22 Nov) bahwa peta bertitik + badge "Site of the Day" tidak dikonfirmasi dan dihapus dari preloader TIDAK terverifikasi di batch 26: preloader menampilkan peta dunia bertitik yang terbentuk + badge biru "W. Site of the Day", dan bersih dalam tunggu 5 detik (bukan ~10 detik); durasi persis tidak tercatat di kedua sesi. Koreksi homepage 22 Nov TIDAK diubah — revisi ini hanya soal animasi. (b) STATE MENU AMBIGU — navigasi homepage tampil sebagai daftar vertikal (ABOUT / SERVICES / INDUSTRIES / INSIGHTS / CAREERS / CONTACT) yang tampak seperti menu terbuka, tetapi header tetap menawarkan tombol "MENU CLOSE" yang tidak bisa diklik karena tertutup elemen lain; animasi buka/tutup menu BELUM TERAMATI, bukan dibantah. (c) TYPO DOM — DOM mengandung typo "SERVISVE" untuk label nav SERVICES (fakta teks verbatim, bukan baris animasi). (d) TICKER — headline yang teramati batch 26 ("APERTURE & FOCUS 2026: WEEK 46" → "CYCLONE ARNAB…" → "WAR WIDENS IN THE BLACK SEA…"); teks item Lapa lama tidak teramati di batch 26. (e) TIDAK TERAMATI batch 26: "START YOUR SHIPMENT" / "WORK WITH US", "LIVE TRACKING PORTAL" / "CARBON CALCULATOR", section homepage di bawah hero, kecepatan/easing persis preloader/transisi/marquee/rotasi globe/ticker; tidak ada hero pinned yang teramati (parallax tidak tercatat).

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas, self-contained (inline CSS+JS).
- Halaman Services/Industries/Insights: JANGAN dibangun di pass ini (isi tidak terekam);
  catat sebagai batasan di laporan verifikasi.
- Live Tracking Portal: JANGAN dibangun (di balik login); catat sebagai batasan.
- FAQ: accordion; jawaban yang tidak terekam ditandai "[Answer not captured verbatim…]".
- Foto berhak cipta: pakai pengganti paling mirip (peta dunia bertitik, gradien), catat
  sebagai perbedaan di laporan verifikasi.
- Cookie banner: tampil di kanan-bawah dengan "WE VALUE YOUR PRIVACY" + body lengkap +
  "REJECT ALL" / "ACCEPT ALL"; tombol hanya menutup banner, tidak submit apa pun.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section
demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs
asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low).
Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata,
model interaksi salah; (2) elemen yang hilang dan elemen karangan yang harus dihapus;
(3) teks diparafrase, typo yang "diperbaiki", angka yang berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen yang dipakai berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-unitedcarriers-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-unitedcarriers-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-unitedcarriers-com-final.md` — file ini.
4. Replika hasil build: `landbook/15-united-carriers/unitedcarriers-com/index.html` (homepage saja).
