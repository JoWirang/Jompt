# PROMPT FINAL — REPLIKA 1:1 Kestrel Works Works (kestrelworksworks.example)
# URL: https://kestrelworksworks.example
# JENIS SITUS: Company profile / portfolio (produsen packaging & stand, Athens, Yunani)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan dari stylesheet. Tidak ada nama font
# yang dipublikasikan di sumber mana pun.
# Spesifikasi lengkap: replika-la-petite-jumelle-spesifikasi.md. Laporan perbedaan:
# replika-la-petite-jumelle-laporan-beda.md. Replika hasil build:
# la-petite-jumelle/index.html (+ work.html, company.html — Company hanya kerangka).
# PERINGATAN KRITIS: situs asli digerakkan Canvas/WebGL dan konten kanvasnya ter-render
# PUTIH KOSONG di browser Fase 0 — hampir semua konten visual TIDAK TERVERIFIKASI.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Kestrel Works Works (https://kestrelworksworks.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Passion for perfection" tetap begitu.
  "Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY PACKAGING SOLUTIONS
  & STANDS, ALWA…" tetap TERPOTONG seperti tercatat — JANGAN dilengkapi.
  "© 2026 Kestrel Works Works. All rights reserved. Made by Big Horror + Neundex. Photos by
  D. Poupalos" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Paragraf intro Tole menulis "creativiness" dan
  "iso 9001" huruf kecil — pertahankan ejaannya (paragraf ini dicatat di spesifikasi;
  hubungannya dengan subhead hero belum pasti — lihat §12 — jadi JANGAN merendernya
  sebagai blok terpisah di build sampai terverifikasi).
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "30 Amfitritis Str, 15232, Athens, Greece" jangan
  diubah. "+30 210 689 44 70" (Fase 0) jangan diganti nomor Tole. "2025 PACKAGING AWARDS
  PACKAGING COMPANY OF THE YEAR" tetap begitu.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah "Request a quote" /
  enquiry form, JANGAN tambah capabilities strip (materials, finishes, minimums),
  JANGAN kelompokkan klien per sektor, JANGAN perpendek/mem perbaiki paragraf intro —
  semua itu rekomendasi audit format lama Tole, BUKAN situs asli.
- JANGAN UBAH MODEL INTERAKSI. Gerbang "CLICK TO ENTER" → intro logo ("SKIP",
  "SCROLL TO EXPLORE") tetap begitu. Filter Work (All Projects / Packaging / Stand)
  + kotak pencarian tetap begitu — jangan dibuat pagination atau infinite scroll.
  Banner cookie "WE USE COOKIES — YES / NO" tetap begitu.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home, Work, Company
  (Awards, Blog, Sustainability, Contact tidak dibangun — isinya tidak tercatat).
  JANGAN jadikan satu halaman panjang seperti generation prompt Tole.
- JANGAN PINDAH ELEMEN. "Ermis Awards Winner" aslinya di footer — tetap di footer,
  bukan di section Awards. Nomor telepon dan email aslinya di footer — tetap di footer.
- JANGAN UBAH BERAT FONT. Display type hero elegan, berat regular/medium — jangan
  dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Hero statement tampil sebagai teks keadaan akhir
  yang bisa dibaca; jangan bekukan frame animasi apa pun sebagai teks final.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto proyek dan video hero berhak cipta dan
  TIDAK TERAMATI (kanvas kosong) — pakai penanda eksplisit + stand-in netral, dan
  catat itu sebagai perbedaan di laporan verifikasi. JANGAN mengarang visual kanvas.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Di mana Tole dan Fase 0
  berkonflik, ikuti FASE 0 (observasi browser live, paling baru).

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Kestrel Works Works — https://kestrelworksworks.example — Company profile / portfolio:
produsen packaging & stand (packaging solutions & stands, made to the customer's needs),
Athens, Yunani. Bersertifikat ISO 9001 dan FSC® Chain of Custody (menurut Tole).
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch) + Fase 0 22 Nov 2026, 21:20–21:30 WIB
(browser). Lapa Ninja: Lapa Inspiration #13, dipublikasikan 2025-04-01.

## 2. PETA SITUS
Multi-page. Home https://kestrelworksworks.example Work /work/ (32 halaman proyek,
filter All Projects / Packaging / Stand + kotak pencarian), Company /company/,
Awards, Blog, Sustainability, Contact (URL tidak tercatat). Dibangun pada pass ini:
Home, Work, Company. Awards, Blog, Sustainability, Contact TIDAK dibangun (isi tidak
tercatat). Tidak ada login/paywall. Situs digerakkan Canvas/WebGL: gerbang
"CLICK TO ENTER" → intro logo ("SKIP", "SCROLL TO EXPLORE"); konten kanvas ter-render
PUTIH KOSONG di browser Fase 0 di homepage, Work, dan Company. Tema terang default
dengan tombol "Toggle Dark Mode"; toggle bahasa "GR" (Yunani/Inggris).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan dari stylesheet)
Tidak ada hex yang dipublikasikan. Latar terang netral #f7f5f2; teks utama #1a1a18;
teks sekunder #6b6b66; aksen tenang #8a7a5c (dipakai hemat untuk tautan); garis hairline
#e0ddd6. Warna halaman datang dari fotografi proyek dan video hero, bukan panel berwarna.
Mode gelap: nilai tidak tercatat — inversi netral (#141412 / #f2f0ec) sebagai pendekatan.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Display type besar
dan elegan untuk "Passion for perfection" (berat regular/medium, bukan extra-bold);
body type regular untuk paragraf; label section pendek dan polos. Nada refined dan
European, bukan industrial; whitespace lega.

## 5. LAYOUT UMUM
Struktur teramati: gerbang masuk → intro logo → hero statement → intro perusahaan →
label layanan → grid proyek → daftar klien → awards → kontak/footer → banner cookie.
Satu pola kartu proyek (gambar + nama) dipakai sepuluh kali; satu gaya teks untuk daftar
klien; satu pola blok kontak. Lebar maksimum/padding/jarak antar-section TIDAK tercatat
(container lega netral di replika = pendekatan).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Gerbang "CLICK TO ENTER" → Intro logo ("SKIP", "SCROLL TO EXPLORE") → Header/nav →
Hero ("Passion for perfection" + subhead TERPOTONG + cue "Scroll") → Daftar layanan →
Project grid (10 proyek) → Clients → Awards → Contact/footer → Banner cookie
"WE USE COOKIES — YES / NO".
Work (/work/): header/nav → [konten kanvas — tidak terbaca] → filter All Projects /
Packaging / Stand + kotak pencarian → grid proyek (32 halaman; 10 nama tercatat) → footer.
Company (/company/): header/nav → [konten kanvas — tidak terbaca] → footer.

## 7. PER SECTION (teks verbatim)
### Gerbang masuk
"CLICK TO ENTER" — klik → intro logo. Warna latar dan elemen lain TIDAK tercatat.

### Intro logo
Logo (visual TIDAK teramati) + "SKIP" + "SCROLL TO EXPLORE". "SKIP" melewati intro;
"SCROLL TO EXPLORE" mengajak scroll ke konten.

### Header / nav
Wordmark "Kestrel Works Works". Label nav TIDAK TERVERIFIKASI di kedua sumber — tautan
nav di replika memakai nama halaman Fase 0: Work, Company, Awards, Blog, Sustainability,
Contact. Elemen lain: tombol "Toggle Dark Mode", toggle bahasa "GR". Perilaku header
saat scroll TIDAK tercatat. NAV REKONSTRUKSI TOLE ("Projects, Services, Company, Contact")
DITOLAK — Tole sendiri menyebutnya rekonstruksi, bukan observasi.

### Hero
Heading: "Passion for perfection" — kata "Passion" dan "perfection" masing-masing
didukung sebuah video, "for" di antaranya (menurut Tole; file: La-Petite-Jumelle-1-1.mp4
dan lpj_3_1.mp4; isi video, autoplay, dan suara TIDAK teramati). Subhead TERPOTONG:
"Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY PACKAGING SOLUTIONS
& STANDS, ALWA…" — JANGAN dilengkapi. Cue "Scroll". TIDAK ADA tombol CTA di hero.

### Company introduction (hanya Tole — hubungannya dengan subhead TIDAK PASTI)
Paragraf (verbatim, termasuk ejaan asli): "Kestrel Works Works specializes in the
manufacturing of top-quality packaging solutions & stands, always based on its customer's
needs. The company stands out for creativiness, know-how, industrial design, imagination
and innovation, as well as many awards in the packaging industry and of course, the
commitment to deliver qualitative and sustainable products following with punctuality its
quality management system processes meeting at all times certifications' requirements
against iso 9001 and FSC® - chain of custody standards."
PERHATIAN: subhead hero Fase 0 dimulai dengan kata-kata yang sama tetapi TERPOTONG di
"ALWA…". Apakah keduanya blok yang sama atau berbeda — TIDAK PASTI. Paragraf ini HANYA
dicatat di sini dan di spesifikasi — TIDAK dirender sebagai blok terpisah di build.

### Daftar layanan homepage
Mengikuti Fase 0: Packaging, Stand, Promotional Items, Print & Decoration, Logistics,
3D Rendering. Heading section TIDAK tercatat (jangan dibuat). Label Tole ("Packaging
innovation", "Industrial design", "Packaging & Rigid boxes", "Stands & displays",
"Sustainable & eco-friendly", "packaging solutions") dicatat sebagai perbedaan sumber —
lihat §12.

### Project grid
Pola kartu: gambar + nama proyek, menaut ke halaman proyeknya sendiri. Sepuluh nama
(verbatim): "Cretan Tsikoudia Zore Zalo", "Krocus Kozanis Herbal Beverage",
"Korres Wild Pine", "Apivita Beevine Elixir", "Wild Souls UAE",
"Korres Advent Calendar 2022", "Vassia Kostara Christmas 2023",
"Korres Advent Calendar 2019", "Juliette Armand Serum Collection",
"Bombay Sapphire x Vassia Kostara 2023". Gambar tiap proyek TIDAK teramati (stand-in
netral). URL tiap halaman proyek TIDAK tercatat. Heading section TIDAK tercatat.

### Clients
Heading: "Clients". Daftar mengikuti Fase 0 (16 nama): Coca-Cola, JDE, Nestlé, Heineken,
Unilever, Mondelez, Pernod Ricard, AB InBev, L'Oréal, Danone, Nestlé Health Science,
AB Vassilopoulos, Sklavenitis, Masoutis, Metro, Lidl.
KONFLIK: Tole mencatat 50 nama (APIVITA, ESTEE LAUDER, KORRES, DUST + CREAM, FREZYDERM,
LITTLE SECRETS, JULIETTE ARMAND, PHARMASEPT, PHARMEX, MEDISEI, GLAXOSMITHKLINE, BIC,
GALERIE DE BEAUTE, SARANTIS GROUP, ALOE +, AVGERINOS COSMETICS, AEGEAN AIRLINES,
GLOBALSAT, ΕΜΣΤ, ACROPOLIS MUSEUM, B. & M. THEOCHARAKIS FOUNDATION, BENAKI MUSEUM,
ERGON FOODS, KAFEKOPTEIA LOUMIDI, KIR-YIANNI, BACARDI, ZEUS + DIONE, VASSIA KOSTARA,
NADIA RAPTI, KARAVAN, MARINA RAPHAEL, ANCIENT GREEK SANDALS, TRIUMPH LINGERIE,
FAOS CONCEPT, LITO FINE JEWELRY, COSTARELLOS, NIKOS SCULPTURE, ZOLOTAS, NESTLE HELLAS,
TATOI CLUB, WILD SOULS, DIMITRIS ECONOMIDES, STELIOS PARLIAROS, AKIS PETRETZIKIS,
Ktima Gerovassiliou, Domaine Costa Lazaridi, ASTIR BEACH, MAILOS PASTA, ALPHA BANK,
PANIK RECORDS) — lihat §12.

### Awards
Heading: "Awards". Baris: "2025 PACKAGING AWARDS PACKAGING COMPANY OF THE YEAR".

### Contact / footer
Footer TANPA heading kolom — satu blok: "Kestrel Works Works" / "30 Amfitritis Str, 15232,
Athens, Greece" / "+30 210 689 44 70" (Fase 0; KONFLIK: Tole "+30 210 2475500") /
"hello@kestrelworksworks.example" / Instagram, Facebook, LinkedIn / "Terms of Use" /
"© 2026 Kestrel Works Works. All rights reserved. Made by Big Horror + Neundex. Photos by
D. Poupalos" / "Ermis Awards Winner". Tautan "Get directions" (Tole) dan "Top" back-to-top
(Tole). Banner cookie: "WE USE COOKIES — YES / NO".

### Work (/work/)
Filter: "All Projects", "Packaging", "Stand" + kotak pencarian. Total 32 halaman proyek;
hanya 10 nama tercatat (lihat grid di atas); 22 nama lain TIDAK tercatat. Heading dan
paragraf pengantar TIDAK tercatat (kanvas kosong). Pemetaan proyek→kategori TIDAK tercatat.

### Company (/company/)
TIDAK ADA yang tercatat (kanvas kosong) — hanya kerangka + penanda.

## 8. KOMPONEN & INTERAKSI
- Gerbang: "CLICK TO ENTER" → intro logo. Intro: "SKIP" melewati; "SCROLL TO EXPLORE" mengajak scroll.
- Hero video: dua kata didukung video (Tole); replika menampilkan teks keadaan akhir + penanda area kanvas.
- Toggle Dark Mode: tombol berfungsi (palet gelap = inversi netral, pendekatan).
- Toggle bahasa "GR": tombol ada; TIDAK ADA teks Yunani yang tercatat — jangan karang terjemahan.
- Filter Work: All Projects / Packaging / Stand mengubah isi halaman; kotak pencarian memfilter daftar. Pemetaan proyek→kategori TIDAK tercatat — di replika filter kategori hanya mengubah status aktif + menampilkan penanda; pencarian memfilter nama proyek tercatat.
- Banner cookie: "YES" / "NO" menutup banner.
- "Top": back-to-top. "Get directions": tautan di blok kontak (tujuan tidak tercatat; href "#").
- Kartu proyek: gambar + nama, menaut ke halaman proyek (URL tidak tercatat; href "#").
- State: empty/loading/error/hover sistematis TIDAK tercatat. Pagination/load more/infinite scroll TIDAK tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Gerbang "CLICK TO ENTER" → intro logo | klik | Layar hitam "CLICK TO ENTER" huruf kapital putih di tengah; klik meredupkan teks dari putih jadi abu gelap; halaman tidak masuk langsung — splash tetap selama beberapa detik sebelum intro | >4 detik setelah klik; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Intro logo: "SKIP" / "SCROLL TO EXPLORE" | klik | "SKIP" (kanan atas intro) memotong intro hitam ke layar putih kosong yang tetap kosong ~4 detik sebelum situs utama muncul; "SCROLL TO EXPLORE" mengajak scroll ke konten (intro kubus 3D didorong scroll — lihat baris 10) | ~4 detik blank putih setelah SKIP; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Dua video hero ("Passion", "perfection") terputar muted loop | auto | Video di balik tiap kata hero terputar tanpa suara dan berulang | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; thumbnail hero tidak main di observasi live 23 Nov 2026 — video vs still tidak dapat ditentukan, lihat baris 14) |
| 4 | Hero statement memudar masuk kata demi kata | load | Statement hero muncul kata demi kata | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Kartu proyek fade-and-rise saat scroll | scroll | Kartu memudar dan naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; tidak ada fade/slide-in yang tertangkap di observasi live 23 Nov 2026) |
| 6 | Scale gambar kartu proyek saat hover | hover | Gambar kartu membesar halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; yang teramati live 23 Nov 2026 adalah strip proyek bergeser horizontal + kursor "+" — lihat baris 12) |
| 7 | Daftar klien muncul bergelombang saat scroll | scroll | Daftar klien terungkap bergelombang saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Cue "Scroll" berdenyut | auto | Petunjuk scroll berdenyut lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Konten kanvas/WebGL bergerak | auto | Konten visual kanvas bergerak/beranimasi | tidak tercatat | TIDAK terverifikasi di observasi (tidak ada elemen video atau canvas/WebGL yang terdaftar di inspeksi live 23 Nov 2026; kubus intro di-render sebagai grafik — animasinya terdokumentasi sebagai baris 10, bukan sebagai konten WebGL) |
| 10 | Intro kubus 3D — scale dan rotasi | scroll (setelah masuk) | Logo kubus wireframe putih di tengah layar hitam tumbuh dan berotasi 3D saat scroll: mulai kecil dan isometrik (sisi atas dan sisi kanan terlihat), tumbuh mengisi sebagian besar viewport, lalu merata jadi outline persegi front-on; kata "FROM CONCEPTION" / "TO PRODUCTION" muncul selama urutan ini; "TO PRODUCTION" tampil dalam type besar dengan huruf "N" terakhir miring/italicised | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 11 | Toggle dark mode | klik toggle pill (kanan atas situs utama) | Background berbalik putih → hitam dan teks hitam → putih; knob toggle pindah dari ujung kiri pill ke ujung kanan; selesai di screenshot berikutnya — tidak ada fade bertahap yang terlihat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Baris Featured Projects bergeser horizontal | gerakan mouse / hover kartu proyek | Baris kartu proyek (Cretan tsikoudia Zore Zalo, KROCUS KOZANIS, KORRES White Pine, APIVITA BEEVINE ELIXIR, dll.) slide horizontal: setelah hover kartu pertama, seluruh strip sudah bergeser ~200 px ke kiri (kartu pertama ter-crop di tepi kiri, kartu berikutnya masuk dari kanan); custom cursor di atas kartu menjadi lingkaran putih berisi "+" | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Sticky header dengan backdrop blur | scroll | Header (logo kubus, "Kestrel Works Works", WORK / COMPANY / AWARDS / BLOG / SUSTAINABILITY / CONTACT / GR, toggle dark-mode) tetap fixed; saat melewati foto proyek, foto terlihat blur menembusnya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Thumbnail inline hero (dua thumbnail di headline) | load / scroll | Headline hero "PASSION FOR PERFECTION" menanam dua thumbnail persegi kecil (pria di mesin; mesin pabrik); ada heading "Media Gallery" di DOM; tidak ada gerakan di dalam thumbnail yang terdeteksi antar screenshot — berperilaku sebagai gambar still di sini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada elemen video yang muncul di inspeksi dan tidak ada video yang main terlihat; apakah itu video yang gagal main atau gambar still tidak bisa ditentukan dari inspeksi ini |
| 15 | Reveal gambar layanan/proyek saat scroll | scroll ke view | Gambar proyek tiba dengan state loading "pending" di satu screenshot dan ter-decode di berikutnya; tidak ada fade/slide-in yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tangkap frame tengah reveal untuk memastikan ada/tidaknya fade atau slide-in |


## 9. ALUR
- Masuk: gerbang "CLICK TO ENTER" → intro logo ("SKIP" atau "SCROLL TO EXPLORE") → konten homepage.
- Work: buka /work/ → pilih filter atau ketik di kotak pencarian → daftar berubah → klik kartu → halaman proyek (tidak dibangun; URL tidak tercatat).
- Tidak ada form/keranjang/checkout. Tidak ada quote/enquiry form di homepage — konversi hanya telepon atau email.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Tole: fetch mereferensikan gambar mobile (Home-Mobile.jpg, Mob-Home-Fullscreen-2.jpg)
— ada perlakuan mobile, tetapi layout-nya TIDAK teramati. Replika memakai fallback
responsif dasar (asumsi, bukan observasi).

## 11. YANG TIDAK ADA
Tidak ada quote/enquiry form atau configurator; tidak ada spesifikasi, material, atau
minimum order di homepage; tidak ada testimonial/quote klien; tidak ada harga; tidak ada
kolom pencarian di header, keranjang, atau checkout; tidak ada popup/modal selain banner
cookie; tidak ada newsletter; tidak ada tombol CTA di hero; tidak ada heading kolom di
footer; tidak ada halaman login/paywall. Perbaikan audit format lama Tole (tambah
"Request a quote", tambah capabilities strip, perbaiki "creativiness", kelompokkan klien
per sektor, jadikan satu halaman) SENGAJA tidak diterapkan.

## 12. YANG BELUM PASTI
- KRITIS — KONTEN KANVAS TIDAK TERVERIFIKASI: Canvas/WebGL ter-render putih kosong di
  browser Fase 0 (homepage, /work/, /company/). Visual kanvas yang tidak teramati JANGAN
  dikarang; replika memakai penanda yang jelas untuk area kanvas yang kosong.
- KRITIS — SUBHEAD TERPOTONG vs PARAGRAF TOLE: subhead Fase 0 terpotong di "ALWA…";
  Tole mencatat paragraf lengkap dengan kata-kata awal yang sama. Hubungannya belum pasti;
  build TIDAK melengkapi subhead dan TIDAK merender paragraf sebagai blok terpisah.
- KONFLIK NOMOR TELEPON: Tole "+30 210 2475500" vs Fase 0 "+30 210 689 44 70" — build mengikuti Fase 0.
- KONFLIK DAFTAR KLIEN: Tole 50 nama vs Fase 0 16 nama (hampir tanpa irisan) — build mengikuti Fase 0.
- PERBEDAAN DAFTAR LAYANAN: Tole enam label vs Fase 0 enam layanan — build mengikuti Fase 0.
- Label nav: tidak terverifikasi; nama halaman Fase 0 dipakai sebagai tautan nav.
- Isi Work (heading, pengantar, 32 proyek, pemetaan kategori) dan isi Company: tidak tercatat.
- Isi Awards, Blog, Sustainability, Contact: tidak tercatat (nama halaman saja); URL tidak tercatat.
- URL tiap halaman proyek (32 halaman): tidak tercatat.
- Hero video (isi, autoplay, suara), gerbang/intro (warna latar, bentuk logo): tidak teramati.
- Semua hex: perkiraan visual; nama font: tidak ada yang dipublikasikan. Palet mode gelap: pendekatan.
- Perilaku header saat scroll, judul halaman (title tag): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi. Konten dinamis: snapshot observasi 22 Nov 2026.
- Foto/video berhak cipta: tidak disalin mentah — stand-in + penanda, catat sebagai perbedaan.
- REVISI §8A 23 Nov 2026 (observasi live batch 8): identitas situs dikonfirmasi studio luxury-packaging Yunani, BUKAN café Paris (label assignment batch 8 salah; dokumen ini sudah benar). Label nav teramati live: WORK / COMPANY / AWARDS / BLOG / SUSTAINABILITY / CONTACT / GR. Premis Canvas/WebGL TIDAK terverifikasi (tidak ada node canvas/WebGL di inspeksi; kubus intro di-render sebagai grafik). Hover kartu: strip bergeser ~200 px + kursor "+", bukan scale gambar. Thumbnail hero tidak main — video vs still belum dapat ditentukan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: la-petite-jumelle/index.html — gerbang "CLICK TO ENTER" → intro logo ("SKIP",
  "SCROLL TO EXPLORE") → hero + layanan + grid 10 proyek + Clients + Awards + footer +
  banner cookie "WE USE COOKIES — YES / NO".
- Work: la-petite-jumelle/work.html — header/footer yang sama + penanda konten belum
  terverifikasi + filter All Projects / Packaging / Stand + kotak pencarian + 10 proyek tercatat.
- Company: la-petite-jumelle/company.html — kerangka saja (header/footer + penanda
  "[Company page content — not recorded]"); TIDAK ADA copy perusahaan yang dikarang.
- Awards, Blog, Sustainability, Contact: TIDAK dibangun (isi tidak tercatat); tautan nav
  ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman proyek (32 halaman): TIDAK dibangun (URL dan 22 nama tidak tercatat); kartu
  proyek memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto/video berhak cipta: pakai penanda eksplisit + stand-in netral, catat sebagai
  perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka yang berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-la-petite-jumelle-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-la-petite-jumelle-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-la-petite-jumelle-final.md` — file ini.
4. Replika hasil build: `la-petite-jumelle/index.html`, `la-petite-jumelle/work.html`,
   `la-petite-jumelle/company.html`.
