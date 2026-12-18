# SPESIFIKASI REPLIKA — Kestrel Works Works (kestrelworksworks.example)
# URL: https://kestrelworksworks.example
# JENIS SITUS: Company profile / portfolio (produsen packaging & stand, Athens, Yunani)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site). Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex dan tidak ada nama font yang dipublikasikan di sumber mana pun.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/06-la-petite-jumelle/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0, bagian 6).
# PERINGATAN KRITIS: situs ini digerakkan Canvas/WebGL dan konten kanvasnya ter-render
# PUTIH KOSONG di browser Fase 0 — hampir semua konten visual TIDAK TERVERIFIKASI.
# Spesifikasi ini hanya mencatat yang teramati; yang tidak teramati ditulis di section 12,
# BUKAN dikarang. Di mana Tole dan Fase 0 berkonflik, build mengikuti FASE 0 (observasi
# browser live, paling baru) dan konfliknya dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Kestrel Works Works
- URL: https://kestrelworksworks.example
- JENIS SITUS: Company profile / portfolio — produsen packaging & stand (packaging solutions & stands, made to the customer's needs), berbasis di Athens, Yunani. Bersertifikat ISO 9001 dan FSC® Chain of Custody (menurut catatan Tole).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site); Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (bukan screenshot visual) ditambah halaman galeri Lapa Ninja (dibuka live 22 Nov 2026, Lapa Inspiration #13, dipublikasikan 2025-04-01); Fase 0 dari pembukaan homepage, /work/, dan /company/ di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Halaman utama (menurut Fase 0):
  - Home — https://kestrelworksworks.example
  - Work — https://kestrelworksworks.example — 32 halaman proyek, dengan filter All Projects / Packaging / Stand dan kotak pencarian
  - Company — https://kestrelworksworks.example
  - Awards — URL tidak tercatat
  - Blog — URL tidak tercatat
  - Sustainability — URL tidak tercatat
  - Contact — URL tidak tercatat
- Urutan replikasi (per Fase 0): Home, Work, Company. Pada pass ini yang dibangun: Home, Work, Company. Awards, Blog, Sustainability, Contact TIDAK dibangun (isi tidak tercatat — lihat section 12).
- Halaman proyek: 32 halaman proyek di bawah /work/ (mis. satu halaman per proyek); hanya 10 nama proyek yang tercatat (lihat 7.7) — URL tiap halaman proyek tidak tercatat.
- Halaman login/paywall: tidak ada login/paywall yang terlihat.
- Sifat konten: sebagian besar konten marketing STATIS, tetapi situs ini digerakkan Canvas/WebGL — dibuka dengan gerbang "CLICK TO ENTER", lalu intro logo ("SKIP", "SCROLL TO EXPLORE"). Konten kanvas ter-render PUTIH KOSONG di browser Fase 0 di homepage (sebelum scroll) maupun di halaman Work/Company, jadi konten visualnya TIDAK BISA DIBACA di sini. Video hero (dua file video, menurut Tole) dan fotografi full-screen proyek membawa warna halaman. Tidak ada audio, peta, atau embed 3D yang teramati. Bahasa: Inggris dengan toggle bahasa "GR" (Yunani/Inggris). Tema: terang default dengan tombol "Toggle Dark Mode" (mode gelap tersedia).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan dari stylesheet)
- Tidak ada hex yang dipublikasikan di sumber mana pun. Tole: "no hex codes or font names are published on the gallery page or in the live text fetch — colours and type are described, never invented."
- Latar: terang, netral, polos (perkiraan visual: #f7f5f2, off-white hangat) — warna halaman datang dari fotografi proyek dan video hero, bukan dari panel berwarna.
- Teks utama: gelap (perkiraan visual: #1a1a18, near-black).
- Teks sekunder: abu gelap (perkiraan visual: #6b6b66).
- Aksen: satu aksen tenang untuk tautan/CTA (perkiraan visual: #8a7a5c, coklat-kelabu tenang) — dipakai hemat; JANGAN mengarang palet brand.
- Mode gelap (tersedia lewat tombol "Toggle Dark Mode"): nilai warnanya TIDAK tercatat — replika memakai inversi netral (latar gelap #141412, teks #f2f0ec, perkiraan visual) dan menandainya sebagai pendekatan, bukan hasil observasi.
- Garis pemisah: hairline tipis (perkiraan visual: #e0ddd6).
- Tidak ada warna saturasi lain yang tercatat; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan di sumber mana pun — jangan karang nama font.
- Hero: display type besar dan elegan untuk statement dua kata "Passion for perfection" (per Tole: "large, elegant display type"); berat TIDAK tercatat — replika memakai berat regular/medium, BUKAN extra-bold.
- Isi: body type regular yang mudah dibaca untuk paragraf intro; label section pendek dan polos ("Packaging innovation", "Industrial design", "Packaging & Rigid boxes", "Stands & displays", "Sustainable & eco-friendly", "packaging solutions", "Clients", "Awards" — label-label ini menurut Tole; lihat konflik di section 12).
- Nada: refined dan European, bukan industrial; whitespace lega.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: hairline tipis.

## 5. LAYOUT UMUM
- Layout tidak bisa dideskripsikan penuh karena konten kanvas ter-render kosong di Fase 0. Yang teramati strukturnya: gerbang masuk → intro logo → konten (hero statement, intro perusahaan, label layanan, grid proyek, daftar klien, awards, kontak/footer) → banner cookie.
- Tole (text fetch): alur halaman homepage adalah hero statement → company description → service labels → project grid → client list → awards → contact (email + phone + directions) → tautan "Top" back-to-top.
- Konsistensi: satu pola kartu proyek (gambar + nama proyek) dipakai sepuluh kali; satu gaya teks untuk daftar klien; satu pola blok kontak.
- Lebar maksimum, padding sisi, dan jarak antar-section TIDAK tercatat — replika memakai container lega yang netral dan menandainya sebagai pendekatan (lihat section 12).

## 6. URUTAN SECTION PER HALAMAN
### Homepage (atas ke bawah) — SINTESIS kedua sumber; yang hanya ada di satu sumber dicatat di section 12
1. Gerbang "CLICK TO ENTER" (Fase 0)
2. Intro logo — "SKIP", "SCROLL TO EXPLORE" (Fase 0)
3. Header / navigasi (label nav TIDAK terverifikasi — lihat 7.3 dan section 12)
4. Hero — "Passion for perfection" + subhead (TERPOTONG — lihat 7.4) + cue "Scroll"
5. Company introduction — paragraf intro (hanya Tole; hubungannya dengan subhead hero TIDAK PASTI — lihat 7.5 dan section 12)
6. Daftar layanan homepage (Fase 0: Packaging, Stand, Promotional Items, Print & Decoration, Logistics, 3D Rendering)
7. Project grid — sepuluh proyek bernama (Tole)
8. Clients — heading "Clients" + daftar nama klien
9. Awards — heading "Awards" + satu baris award
10. Contact / footer — satu blok tanpa heading kolom
11. Banner cookie — "WE USE COOKIES — YES / NO" (Fase 0)
### Work (/work/)
1. Header / navigasi (sama)
2. [Konten kanvas — TIDAK TERBACA di Fase 0; tidak ada heading/paragraf pertama yang tercatat]
3. Filter: All Projects / Packaging / Stand + kotak pencarian (Fase 0)
4. Daftar/grid proyek — 32 halaman proyek (hanya 10 nama tercatat)
5. Footer (sama)
### Company (/company/)
1. Header / navigasi (sama)
2. [Konten kanvas — TIDAK TERBACA di Fase 0; tidak ada heading/paragraf pertama yang tercatat]
3. Footer (sama)

## 7. PER SECTION
### 7.1 Gerbang masuk (Fase 0)
- Layar gerbang sebelum konten: teks "CLICK TO ENTER" (verbatim).
- Tidak ada teks, warna latar, atau elemen lain di gerbang yang tercatat — lihat section 12.
- Model interaksi (teramati): klik gerbang → lanjut ke intro logo.

### 7.2 Intro logo (Fase 0)
- Intro menampilkan logo (isi visual logo TIDAK teramati — kanvas kosong).
- Teks yang tercatat: "SKIP" dan "SCROLL TO EXPLORE" (verbatim).
- Model interaksi (teramati): "SKIP" melewati intro; "SCROLL TO EXPLORE" mengajak scroll ke konten.

### 7.3 Header / navigasi
- Logo/wordmark: "Kestrel Works Works" (nama situs; bentuk visual wordmark TIDAK teramati).
- Label menu nav TIDAK TERVERIFIKASI di kedua sumber: text fetch Tole tidak mengembalikan label nav ("the live text fetch did not expose header navigation labels, so the nav is not verified"). Nama halaman yang teramati di Fase 0 — Work, Company, Awards, Blog, Sustainability, Contact — dipakai sebagai tautan nav di replika, dalam urutan itu, dan ditandai sebagai nama halaman (bukan label nav terverifikasi).
- Elemen lain di header (Fase 0): tombol "Toggle Dark Mode" dan toggle bahasa "GR".
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- NAV REKONSTRUKSI TOLE DITOLAK: generation prompt Tole menulis nav "Projects, Services, Company, Contact" dan menyebutnya sendiri "a reconstruction — the live text fetch did not expose the live nav." Rekonstruksi itu TIDAK dipakai di replika (aturan Moy: jangan mengarang).
- Tidak ada: kolom pencarian di header, ikon keranjang/akun, tombol CTA di header (tidak tercatat).

### 7.4 Hero (homepage)
- Heading (verbatim): "Passion for perfection" — kata "Passion" dan "perfection" masing-masing didukung sebuah video, dengan "for" di antaranya (menurut Tole). Dua file video hero menurut Tole: La-Petite-Jumelle-1-1.mp4 dan lpj_3_1.mp4. Isi video, perilaku autoplay, dan suara (bila ada) TIDAK teramati — lihat section 12.
- Subhead (Fase 0, TERPOTONG di ekstraksi — JANGAN dilengkapi): "Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY PACKAGING SOLUTIONS & STANDS, ALWA…"
- Cue "Scroll" (menurut Tole) di area hero/kontak.
- TIDAK ADA tombol CTA di hero yang tercatat.
- Area kanvas hero ter-render PUTIH KOSONG di browser Fase 0 (sebelum scroll) — visual hero TIDAK TERVERIFIKASI.

### 7.5 Company introduction (hanya Tole — HUBUNGANNYA DENGAN SUBHEAD TIDAK PASTI)
- Paragraf intro (verbatim, termasuk ejaan asli — JANGAN diperbaiki): "Kestrel Works Works specializes in the manufacturing of top-quality packaging solutions & stands, always based on its customer's needs. The company stands out for creativiness, know-how, industrial design, imagination and innovation, as well as many awards in the packaging industry and of course, the commitment to deliver qualitative and sustainable products following with punctuality its quality management system processes meeting at all times certifications' requirements against iso 9001 and FSC® - chain of custody standards."
- Catatan ejaan: "creativiness" dieja seperti di situs asli; "iso 9001" huruf kecil seperti tercatat.
- KONFLIK/PERTANYAAN TERBUKA: subhead hero Fase 0 dimulai dengan kata-kata yang sama ("Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY PACKAGING SOLUTIONS & STANDS, ALWA…") tetapi TERPOTONG di "ALWA…". Apakah subhead hero dan paragraf intro ini adalah blok teks yang sama (dengan subhead memakai huruf kapital semua) atau dua blok berbeda — TIDAK TERVERIFIKASI. Perintah tugas: subhead yang terpotong TIDAK BOLEH dilengkapi di build. Maka di replika, subhead hero tampil TERPOTONG persis seperti Fase 0, dan paragraf lengkap Tole ini HANYA dicatat di spesifikasi (bagian ini) dan di prompt final — TIDAK dirender sebagai blok terpisah di build — sampai observasi ulang live memastikan hubungannya. Lihat section 12.

### 7.6 Daftar layanan homepage
- Daftar menurut Fase 0 (build mengikuti ini): Packaging, Stand, Promotional Items, Print & Decoration, Logistics, 3D Rendering.
- Label layanan menurut Tole (dicatat, TIDAK dipakai di build — lihat konflik di section 12): "Packaging innovation", "Industrial design", "Packaging & Rigid boxes", "Stands & displays", "Sustainable & eco-friendly", "packaging solutions".
- Heading section layanan TIDAK tercatat di kedua sumber — jangan dibuat.

### 7.7 Project grid (homepage)
- Pola kartu: gambar + nama proyek, menaut ke halaman proyeknya sendiri. Dipakai sepuluh kali secara identik.
- Sepuluh nama proyek (verbatim, menurut Tole): "Cretan Tsikoudia Zore Zalo", "Krocus Kozanis Herbal Beverage", "Korres Wild Pine", "Apivita Beevine Elixir", "Wild Souls UAE", "Korres Advent Calendar 2022", "Vassia Kostara Christmas 2023", "Korres Advent Calendar 2019", "Juliette Armand Serum Collection", "Bombay Sapphire x Vassia Kostara 2023".
- Gambar/foto tiap proyek TIDAK teramati (kanvas kosong; text fetch tidak mendeskripsikan isinya) — replika memakai stand-in netral dan mencatatnya sebagai perbedaan.
- URL tiap halaman proyek TIDAK tercatat.
- Heading section grid proyek TIDAK tercatat — jangan dibuat.

### 7.8 Clients (homepage)
- Heading (verbatim): "Clients".
- Daftar klien menurut Fase 0 (build mengikuti ini): Coca-Cola, JDE, Nestlé, Heineken, Unilever, Mondelez, Pernod Ricard, AB InBev, L'Oréal, Danone, Nestlé Health Science, AB Vassilopoulos, Sklavenitis, Masoutis, Metro, Lidl.
- Daftar klien menurut Tole (dicatat, TIDAK dipakai di build — KONFLIK, lihat section 12): APIVITA, ESTEE LAUDER, KORRES, DUST + CREAM, FREZYDERM, LITTLE SECRETS, JULIETTE ARMAND, PHARMASEPT, PHARMEX, MEDISEI, GLAXOSMITHKLINE, BIC, GALERIE DE BEAUTE, SARANTIS GROUP, ALOE +, AVGERINOS COSMETICS, AEGEAN AIRLINES, GLOBALSAT, ΕΜΣΤ, ACROPOLIS MUSEUM, B. & M. THEOCHARAKIS FOUNDATION, BENAKI MUSEUM, ERGON FOODS, KAFEKOPTEIA LOUMIDI, KIR-YIANNI, BACARDI, ZEUS + DIONE, VASSIA KOSTARA, NADIA RAPTI, KARAVAN, MARINA RAPHAEL, ANCIENT GREEK SANDALS, TRIUMPH LINGERIE, FAOS CONCEPT, LITO FINE JEWELRY, COSTARELLOS, NIKOS SCULPTURE, ZOLOTAS, NESTLE HELLAS, TATOI CLUB, WILD SOULS, DIMITRIS ECONOMIDES, STELIOS PARLIAROS, AKIS PETRETZIKIS, Ktima Gerovassiliou, Domaine Costa Lazaridi, ASTIR BEACH, MAILOS PASTA, ALPHA BANK, PANIK RECORDS (50 nama).
- Format daftar: teks nama polos dalam daftar padat (menurut Tole); panjang daftar adalah alat kredibilitas halaman.

### 7.9 Awards (homepage)
- Heading (verbatim): "Awards".
- Baris award (verbatim, menurut Tole): "2025 PACKAGING AWARDS PACKAGING COMPANY OF THE YEAR".
- Footer juga memuat "Ermis Awards Winner" (Fase 0) — lihat 7.10.

### 7.10 Contact / footer (homepage dan semua halaman)
- Footer TANPA heading kolom — satu blok (Fase 0), teks persis:
  - "Kestrel Works Works"
  - "30 Amfitritis Str, 15232, Athens, Greece"
  - "+30 210 689 44 70" (Fase 0 — KONFLIK dengan nomor Tole, lihat section 12)
  - "hello@kestrelworksworks.example"
  - Sosial: Instagram, Facebook, LinkedIn
  - "Terms of Use"
  - "© 2026 Kestrel Works Works. All rights reserved. Made by Big Horror + Neundex. Photos by D. Poupalos"
  - "Ermis Awards Winner"
- Tautan "Get directions" (menurut Tole) di blok kontak.
- Tautan "Top" back-to-top (menurut Tole).
- Nomor telepon menurut Tole (dicatat, TIDAK dipakai di build — KONFLIK): "+30 210 2475500".
- Email dan telepon muncul dua kali di fetch Tole (kemungkinan header dan footer) — penempatan di header TIDAK terverifikasi, jadi replika menampilkannya hanya di footer.
- Banner cookie (Fase 0): "WE USE COOKIES — YES / NO" (verbatim).

### 7.11 Work (/work/)
- Filter (verbatim, Fase 0): "All Projects", "Packaging", "Stand" + kotak pencarian.
- Total 32 halaman proyek (Fase 0). Hanya 10 nama proyek tercatat (lihat 7.7); 22 nama proyek lainnya TIDAK tercatat.
- Heading halaman, paragraf pengantar, dan isi grid Work TIDAK tercatat — konten kanvas tetap kosong di browser Fase 0. Replika menampilkan filter + kotak pencarian + 10 proyek tercatat + penanda yang jelas bahwa sisanya belum terverifikasi.
- Pemetaan tiap proyek ke kategori Packaging vs Stand TIDAK tercatat — filter kategori tidak bisa diverifikasi (lihat section 8 dan 12).

### 7.12 Company (/company/)
- Halaman dibuka di Fase 0 tetapi konten kanvasnya tetap kosong — TIDAK ADA heading atau paragraf pertama yang bisa dibaca. Replika hanya menampilkan header/footer + penanda; TIDAK ADA copy perusahaan yang dibangun di halaman ini.
- Isi halaman Company TIDAK tercatat di catatan Tole (text fetch Tole hanya mencakup homepage).

### 7.13 Awards / Blog / Sustainability / Contact (halaman anak lain)
- Keberadaannya tercatat di Fase 0 (nama halaman saja). Isi, URL, heading, dan copy TIDAK tercatat. TIDAK dibangun pada pass ini.

## 8. KOMPONEN & INTERAKSI
- Gerbang masuk: layar "CLICK TO ENTER" — klik → intro logo. (Fase 0.)
- Intro logo: "SKIP" melewati intro; "SCROLL TO EXPLORE" mengajak scroll ke konten. (Fase 0.)
- Hero video: dua kata ("Passion", "perfection") masing-masing didukung video (menurut Tole); hero statement memudar masuk kata demi kata (menurut generation prompt Tole — perilaku animasi ini TIDAK terverifikasi dari observasi; replika menampilkan kata-kata sebagai teks keadaan akhir, tanpa animasi masuk yang dikarang).
- Toggle Dark Mode: tombol "Toggle Dark Mode" (Fase 0) — mode gelap tersedia; replika membangunnya sebagai toggle yang berfungsi dengan palet inversi netral (nilai gelap tidak tercatat — pendekatan, lihat section 12).
- Toggle bahasa "GR": tombol "GR" (Fase 0) — Yunani/Inggris; TIDAK ADA teks Yunani yang tercatat di sumber mana pun, jadi tombol ditampilkan apa adanya tanpa terjemahan karangan.
- Filter Work: "All Projects" / "Packaging" / "Stand" mengubah isi halaman (menurut Fase 0); kotak pencarian memfilter daftar proyek. Pemetaan proyek→kategori TIDAK tercatat, jadi di replika filter kategori hanya mengubah status aktif dan menampilkan penanda (lihat laporan verifikasi); pencarian memfilter berdasarkan nama proyek yang tercatat.
- Banner cookie: "WE USE COOKIES" dengan pilihan "YES" / "NO" (Fase 0); memilih salah satu menutup banner (perilaku minimal yang teramati: banner dengan dua pilihan).
- "Top": tautan back-to-top (Tole) — klik menggulir ke atas halaman.
- "Get directions": tautan di blok kontak (Tole) — tujuan tautan tidak tercatat; replika memakai href "#" dengan komentar penjelas.
- Kartu proyek: gambar + nama, menaut ke halaman proyek; hover scale gambar (menurut generation prompt Tole — perilaku hover ini TIDAK terverifikasi dari observasi; replika memakai hover halus yang netral dan mencatatnya sebagai pendekatan).
- Daftar klien: teks polos; tidak ada interaksi yang tercatat.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Pagination / "load more" / infinite scroll — tidak tercatat.
- PENYIMPANGAN SADAR dari generation prompt Tole (format audit lama — BUKAN situs asli): prompt Tole merekomendasikan MENAMBAH "Request a quote" / enquiry form, MENAMBAH capabilities strip (materials, finishes, minimums), MEMPERPENDEK dan MEMPERBAIKI ejaan paragraf intro ("creativiness"), MENGELOMPOKKAN klien per sektor, dan membangun hasil sebagai SATU HALAMAN TUNGGAL dengan nav rekonstruksi. Aturan Moy melarang menambah/mengubah/memperbaiki dan melarang mengubah arsitektur multi-page menjadi satu halaman — replika TIDAK menerapkan rekomendasi tersebut. Penyimpangan ini dicatat di laporan verifikasi.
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

## 9. ALUR (jika ada)
- Alur masuk: gerbang "CLICK TO ENTER" → intro logo ("SKIP" atau "SCROLL TO EXPLORE") → konten homepage.
- Alur Work: buka /work/ → pilih filter (All Projects / Packaging / Stand) atau ketik di kotak pencarian → daftar proyek berubah → klik kartu proyek → halaman proyek (URL tidak tercatat; tidak dibangun).
- Tidak ada alur form/keranjang/checkout/pencarian lain. Tidak ada form quote/enquiry di homepage (Tole: "There is no quote form or configurator on the homepage; the conversion is a phone call or an email"). Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Tole: fetch mereferensikan gambar khusus mobile (Home-Mobile.jpg, Mob-Home-Fullscreen-2.jpg) — menunjukkan ada perlakuan mobile, tetapi layout-nya TIDAK teramati. Grid sepuluh proyek dan daftar klien 50 nama adalah risiko mobile yang jelas (menurut Tole).
- Replika memakai fallback responsif dasar (kolom ditumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada quote/enquiry form atau configurator di homepage; konversi hanya telepon atau email.
- Tidak ada spesifikasi, material, atau informasi minimum order di homepage.
- Tidak ada testimonial/quote klien yang ditemukan (Fase 0).
- Tidak ada harga/pricing di homepage.
- Tidak ada kolom pencarian di header, keranjang, atau checkout.
- Tidak ada popup/modal selain banner cookie "WE USE COOKIES — YES / NO".
- Tidak ada newsletter signup yang teramati.
- Tidak ada tombol CTA di hero yang tercatat.
- Tidak ada pengalih bahasa selain toggle "GR" (tidak ada teks Yunani yang tercatat).
- Tidak ada heading kolom di footer (footer satu blok).
- Tidak ada halaman login/paywall.
- Perbaikan audit format lama Tole (tambah "Request a quote", tambah capabilities strip, perbaiki "creativiness", kelompokkan klien per sektor, jadikan satu halaman) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## 12. YANG BELUM PASTI
- KRITIS — KONTEN KANVAS TIDAK TERVERIFIKASI: situs digerakkan Canvas/WebGL; konten kanvas ter-render PUTIH KOSONG di browser Fase 0 di homepage (sebelum scroll), /work/, dan /company/. Hampir semua konten visual — hero, gambar proyek, isi halaman Work dan Company — TIDAK BISA DIBACA. Replika membangun struktur yang teramati (gerbang, intro, navigasi, footer, teks tercatat) + penanda yang jelas untuk area kanvas yang kosong; visual kanvas yang tidak teramati JANGAN dikarang. Perlu observasi ulang di browser yang mendukung WebGL/kanvas situs ini, dengan scroll penuh dan screenshot tiap section.
- KRITIS — SUBHEAD HERO TERPOTONG vs PARAGRAF TOLE: Fase 0 mencatat subhead hero "Kestrel Works Works SPECIALIZES IN THE MANUFACTURING OF TOP-QUALITY PACKAGING SOLUTIONS & STANDS, ALWA…" (terpotong di ekstraksi). Tole mencatat paragraf intro lengkap dengan kata-kata awal yang sama. Apakah keduanya blok yang sama atau berbeda — TIDAK PASTI. Build TIDAK melengkapi subhead (sesuai perintah tugas) dan TIDAK merender paragraf lengkap sebagai blok terpisah. Perlu observasi ulang live: salin subhead hero sampai habis dan pastikan apakah paragraf intro adalah blok terpisah di bawah hero.
- KONFLIK NOMOR TELEPON: Tole "+30 210 2475500" vs Fase 0 "+30 210 689 44 70". Build mengikuti Fase 0 (observasi browser live, paling baru). Perlu cek ulang live — kemungkinan salah satu nomor sudah kedaluwarsa atau keduanya dipakai di tempat berbeda (header vs footer).
- KONFLIK DAFTAR KLIEN: Tole 50 nama (APIVITA, ESTEE LAUDER, KORRES, … PANIK RECORDS) vs Fase 0 16 nama (Coca-Cola, JDE, Nestlé, Heineken, Unilever, Mondelez, Pernod Ricard, AB InBev, L'Oréal, Danone, Nestlé Health Science, AB Vassilopoulos, Sklavenitis, Masoutis, Metro, Lidl). Hampir tidak ada irisan (hanya Nestlé/NESTLE HELLAS). Build mengikuti Fase 0. Kemungkinan: dua daftar berbeda di halaman (mis. daftar klien homepage vs strip lain), atau salah satu sudah kedaluwarsa. Perlu observasi ulang live dan salin daftar klien lengkap.
- KONFLIK/PERBEDAAN DAFTAR LAYANAN: Tole enam label ("Packaging innovation", "Industrial design", "Packaging & Rigid boxes", "Stands & displays", "Sustainable & eco-friendly", "packaging solutions") vs Fase 0 enam layanan (Packaging, Stand, Promotional Items, Print & Decoration, Logistics, 3D Rendering). Build mengikuti Fase 0. Kemungkinan dua kelompok berbeda (label vs daftar layanan) atau observasi berbeda. Perlu cek ulang live.
- Label nav: TIDAK terverifikasi di kedua sumber; nama halaman (Work, Company, Awards, Blog, Sustainability, Contact) dipakai sebagai tautan nav di replika — urutan dan label persisnya belum pasti.
- Isi halaman Work: heading, paragraf pengantar, dan grid 32 proyek TIDAK tercatat (kanvas kosong); hanya filter, kotak pencarian, dan 10 nama proyek dari homepage yang tercatat. Pemetaan proyek→kategori (Packaging vs Stand) TIDAK tercatat.
- Isi halaman Company: TIDAK ADA yang tercatat (kanvas kosong); tidak ada heading/paragraf pertama yang bisa dibaca.
- Isi halaman Awards, Blog, Sustainability, Contact: TIDAK tercatat (nama halaman saja); URL tidak tercatat; tidak dibangun.
- URL tiap halaman proyek (32 halaman): tidak tercatat.
- Hero video: isi kedua video (La-Petite-Jumelle-1-1.mp4, lpj_3_1.mp4 — nama file menurut Tole), perilaku autoplay, dan suara TIDAK teramati. Replika memakai penanda stand-in, bukan video asli.
- Gerbang "CLICK TO ENTER" dan intro logo: warna latar, bentuk logo, dan elemen lain TIDAK tercatat.
- Semua nilai hex: perkiraan visual, bukan dari stylesheet; tidak ada hex yang dipublikasikan. Nama font: tidak ada yang dipublikasikan.
- Palet mode gelap: nilai tidak tercatat; inversi netral di replika adalah pendekatan.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat.
- Judul halaman (title tag): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi (gambar mobile Home-Mobile.jpg dan Mob-Home-Fullscreen-2.jpg disebut Tole tetapi layout-nya tidak teramati).
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: foto proyek dan video hero tidak bisa disalin mentah — replika memakai stand-in netral, dicatat sebagai perbedaan di laporan verifikasi.
- Lapa Ninja: entri galeri mengkurasi situs per 2025-04-01; spesifikasi dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026).
- KOREKSI IDENTITAS (observasi live batch 8, 23 Nov 2026): label assignment "café Paris" SALAH — situs live adalah studio luxury-packaging Yunani (klien KORRES, APIVITA, Krocus Kozanis, Bombay Sapphire; Athens). Dokumen ini SUDAH mengidentifikasinya dengan benar sebagai produsen packaging & stand (lihat §1) — tidak ada klaim café di spesifikasi/prompt ini; koreksi batch 8 mengonfirmasi identifikasi yang sudah ada, bukan mengubahnya.
- REVISI §8A 23 Nov 2026 (observasi live batch 8): label nav kini TERAMATI live — WORK / COMPANY / AWARDS / BLOG / SUSTAINABILITY / CONTACT / GR + toggle dark-mode + logo kubus di sticky header (lihat §8A baris 13) — sebagian menutup ketidakpastian label nav di atas. Headline hero live tampil huruf kapital "PASSION FOR PERFECTION" dengan dua thumbnail inline (lihat §8A baris 14); teks intro "FROM CONCEPTION" / "TO PRODUCTION" teramati live (huruf "N" terakhir "TO PRODUCTION" miring/italicised).
- KONFLIK PREMIS KANVAS/WebGL: Fase 0 mencatat situs digerakkan Canvas/WebGL karena konten ter-render putih kosong; inspeksi live 23 Nov 2026 TIDAK menemukan elemen video atau canvas/WebGL yang terdaftar — kubus intro di-render sebagai grafik (bukan node WebGL) dan animasinya terdokumentasi sebagai §8A baris 10. Premis "konten kanvas/WebGL bergerak" (§8A baris 9 lama) TIDAK terverifikasi di observasi; perlu inspeksi ulang untuk memastikan teknologi render yang sebenarnya.
- KONFLIK HOVER KARTU PROYEK: klaim lama "gambar kartu membesar halus saat hover" (§8A baris 6) TIDAK terverifikasi — yang teramati live 23 Nov 2026 adalah strip proyek bergeser horizontal ~200 px + custom cursor lingkaran putih berisi "+" (§8A baris 12).
- KONFLIK NOMOR TELEPON (tambahan bukti): laporan batch 8 menyebut kontak "+30 210 2475500" (nomor Tole) untuk situs live; konflik dengan "+30 210 689 44 70" (Fase 0) masih terbuka — perlu cek footer live untuk memastikan nomor mana yang tampil.
