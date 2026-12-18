# PROMPT FINAL — REPLIKA 1:1 Northbound 73 (northbound73.example)
# URL: https://northbound73.example
# JENIS SITUS: Company profile / landing page (multi-page, grup motorsport/otomotif Prancis, 50 tahun)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB, desktop)
# Catatan: hex yang dipublikasikan Land-book adalah VERBATIM; hex lain adalah PERKIRAAN VISUAL.
# Spesifikasi lengkap: replika-oreca-com-spesifikasi.md. Laporan perbedaan:
# replika-oreca-com-laporan-beda.md. Replika hasil build: oreca-com/index.html
# (+ constructeur.html, histoire.html, actualites.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Northbound 73 (https://northbound73.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan,
teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM DALAM BAHASA ASLINYA. Situs ini berbahasa Prancis — teks Prancis
  tetap Prancis, JANGAN DITERJEMAHKAN ke Inggris atau Indonesia. Jangan parafrase, jangan
  ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Kalau situs aslinya menulis sesuatu dengan ejaan
  tertentu, tulis persis begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "+50 ans" jangan jadi "50 ans". "05 sites" jangan
  jadi "5 sites". "[16/09/26]" jangan jadi "[16/09/2026]".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. Kartu cookie ADA di situs asli — jangan
  tambah tombol/teks yang tidak tercatat di dalamnya.
- JANGAN UBAH MODEL INTERAKSI. Carousel aslinya carousel — jangan dibuat grid statis.
  Ticker aslinya ticker — jangan dibuat teks biasa. Video latar aslinya video dengan
  tombol pause — jangan dibuat gambar diam tanpa kontrol.
- JANGAN UBAH ARSITEKTUR HALAMAN. Situs aslinya BANYAK HALAMAN (homepage + Constructeur
  + Histoire + Newsroom + lainnya) — jangan jadikan satu halaman panjang, jangan tambah
  halaman.
- JANGAN PINDAH ELEMEN. Ticker "[NEWS] [16/09/26] …" aslinya di bawah hero — tetap di
  sana, bukan di footer. Label "[LE GROUPE]" aslinya di intro — tetap di sana.
- JANGAN UBAH BERAT FONT. Jangan dibuat extra-bold kalau yang teramati bukan extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Video hero harus tetap "bergerak" (atau stand-in yang
  beranimasi) dengan tombol pause yang berfungsi.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/video asli berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Bagian yang isinya tidak
  tercatat ditandai "[… non capturé verbatim …]", bukan diisi karangan.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Northbound 73 — https://northbound73.example — Company profile / landing page (grup motorsport/
otomotif Prancis, 50 tahun). Land-book: Landing, 7 sections, verified Nov 19, styles
Background Video / Big Footer / Parallax, industries Automotive / Sport / Event,
Sans Serif, Service. Bahasa default Prancis, toggle FR/EN di header. Tanpa pricing
(layanan B2B). Tanpa toggle gelap/terang; tema biru gelap.

## 2. PETA SITUS
Multi-page. Tidak ada login/paywall/langganan.
- Homepage — https://northbound73.example
- Constructeur — /constructeur (terverifikasi)
- Newsroom — /actualites (terverifikasi)
- Histoire — /histoire (terverifikasi, dari footer)
- Agence, Carrières, Contact — path persis TIDAK terverifikasi
- Footer Groupe: Le groupe Northbound 73, Histoire, Nos engagements, Fonds de dotation
  (path persis TIDAK terverifikasi, kecuali Histoire)
- Legal: CGU, Charte données personnelles, Politique cookies, Recueil des signalements
  (path persis TIDAK terverifikasi)
- Header: Groupe (dropdown — isinya TIDAK tercatat), Constructeur, Agence, Newsroom,
  Carrières, Contact; pencarian.
- Konten sebagian besar STATIS; feed berita (item bertanggal, mis. 12 Nov 2026) adalah
  bagian dinamisnya. Satu item berita menaut ke seri YouTube "Northbound 73 Inside".
  Ada video (video latar hero). Tanpa audio/peta/3D yang tercatat.

## 3. PALET WARNA
Palet yang DIPUBLIKASIKAN Land-book (verbatim): #EEF0F2, #141C1F, #252E31, #959A9F,
#767A7E, #143839, #092130, #142D3B, #0F3C46, #43261C (abu terang, near-black,
dark teal/navy, cokelat). Perkiraan visual: latar gelap ~#092130–#142D3B; latar terang
~#EEF0F2; teks putih di atas gelap; teks sekunder ~#959A9F; aksen oranye (tombol pill
"CONTACT", ujung logo bintang) ~#F26A1B (PERKIRAAN VISUAL — tidak ada hex oranye yang
dipublikasikan Land-book); kartu cookie putih.

## 4. TIPOGRAFI
Sans-serif (klasifikasi Land-book: Sans Serif). Tidak ada nama font yang dipublikasikan
— jangan karang nama font. Headline hero: sans putih BESAR, tight-tracked. Label:
gaya monospace berformat bracket — [LE GROUPE], [PILIERS], [0C], [0H]. Satu
pengecualian radius sudut yang teramati: kartu cookie putih dengan sudut kanan-atas
MIRING/CHAMFERED. Nav transparan dengan outline tipis.

## 5. LAYOUT UMUM
Hero FULL-BLEED: video latar memenuhi lebar viewport, headline kiri-atas, nav transparan
di atasnya, ticker di bawah. Header satu baris, transparan di atas hero, tombol pill
orange "CONTACT" kanan-atas. Footer BESAR dengan wordmark Northbound 73 raksasa.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header → Hero (video latar + headline "Nous concevons la performance." + ticker +
tombol pause) → Intro ([LE GROUPE]) → "Deux piliers" ([PILIERS], dua kartu besar
Constructeur dan Agence) → Stats (sebaris, 6 angka) → Carousel logo partner (26 merek)
→ Carousel berita (6 kartu, tag [GROUPE]/[EVENTS]/[MOTORSPORT]) → Footer (wordmark
raksasa, tautan aktivitas, FR/EN, "Site by Pam", © 2026) → Kartu cookie (putih,
sudut kanan-atas miring/chamfered).

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo bintang dengan UJUNG ORANGE + wordmark Northbound 73. Menu berurutan: "Groupe"
(dropdown — isi TIDAK tercatat), "Constructeur", "Agence", "Newsroom", "Carrières",
"Contact". Href terverifikasi: Constructeur → /constructeur; Newsroom → /actualites.
Kanan-atas: tombol pill orange "CONTACT" (kapital semua). Elemen lain: pencarian
(bentuk persis TIDAK tercatat); toggle bahasa FR/EN.

### Hero
Video latar FULL-BLEED: mobil balap dibangun di workshop. Headline verbatim,
kiri-atas: "Nous concevons la performance." (sans putih besar, tight-tracked).
Ticker bawah hero, verbatim: "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »"
(termasuk kurung siku dan guillemet « » persis). Tombol pause untuk video ada di hero.
Catatan rendering: video hero butuh ~15 detik untuk tampil — awalnya bidang navy
gelap solid; di Fase 0 hero tampil sebagai bidang biru gelap.

### Intro — label [LE GROUPE]
Label monospace bracket, verbatim: "[LE GROUPE]". Teks isi intro TIDAK TERCATAT —
jangan dikarang.

### "Deux piliers" — label [PILIERS]
Judul section, verbatim: "Deux piliers". Label verbatim: "[PILIERS]". Dua kartu gambar
BESAR: "Constructeur" (manufaktur mobil balap) dan "Agence" (acara/komunikasi).
Teks isi kartu TIDAK TERCATAT verbatim — jangan dikarang. Gambar kartu pilar loading
LAZY (area putih kosong saat scroll sebelum gambar muncul).

### Stats (sebaris)
Enam statistik, verbatim: "+50 ans" / "+450 collaborateurs" / "+300 événements par an" /
"+20 plateformes e-commerce" / "+500 courses gagnées" / "05 sites". Label bracket
[0C] dan [0H] teramati di situs, tetapi section mana yang memakainya TIDAK TERCATAT.
Apakah angka count-up atau statis — TIDAK TERCATAT.

### Carousel logo partner
Carousel 26 merek mobil. Merek yang TERCATAT namanya (8 dari 26): Acura, Alfa Romeo,
Alpine, Audi, Bugatti, Citroën, DS, Ferrari. 18 merek sisanya TIDAK TERCATAT namanya —
jangan dikarang.

### Carousel berita
Carousel 6 kartu. Tag tanggal pada kartu: "[GROUPE]" / "[EVENTS]" / "[MOTORSPORT]".
Judul, tanggal, dan isi tiap kartu TIDAK TERCATAT verbatim, KECUALI: satu item
bertanggal 12 Nov 2026 (kartu mana TIDAK TERCATAT) dan satu item menaut ke seri
YouTube "Northbound 73 Inside" (judul item TIDAK TERCATAT). Jangan karang judul/tanggal.

### Footer
Wordmark Northbound 73 RAKSASA. Grup footer "Groupe", verbatim: "Le groupe Northbound 73",
"Histoire", "Nos engagements", "Fonds de dotation". Plus Constructeur, Agence,
Carrières, Newsroom, Contact. Legal, verbatim: "CGU", "Charte données personnelles",
"Politique cookies", "Recueil des signalements". Pemilih bahasa FR/EN di footer.
Kredit, verbatim: "Site by Pam". Copyright, verbatim: "© 2026". Alamat, email,
telepon, dan sosial media di footer TIDAK TERCATAT.

### Kartu cookie
Kartu putih dengan sudut kanan-atas MIRING/CHAMFERED. Teks kartu, tombol, dan
posisinya TIDAK TERCATAT — jangan dikarang.

### Halaman Constructeur (/constructeur), Histoire (/histoire), Newsroom (/actualites)
Nama dan URL tercatat; ISI halaman TIDAK TERCATAT — jangan dikarang.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 12 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video latar hero autoplay (muted) | auto | Video latar autoplay (muted) dengan frame berbeda selama ~1 menit: close-up mesin/kemudi → pengemudi dan penumpang di mobil → mobil balap di tikungan trek → layar desain CAD; hero hitam selama ~5 detik pertama, citra video baru muncul setelah banner cookie ditutup | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Tombol "Lecture / pause" video hero | klik | Klik mengganti frame video ke layar CAD lalu frame tetap pixel-identik selama tunggu 3 detik — pause berfungsi; tombol awalnya tertutup banner cookie | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 3 | Ticker berita bawah hero | auto | Ticker "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »" tampil di bawah hero; apakah bergerak otomatis atau statis tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Carousel logo partner (26 merek) | klik | Carousel menampilkan posisi "8 sur 26" hingga "15 sur 26" (Ferrari, France rugby, Fiat, Ford, Genesis, Hyundai, Jeep, Lexus); model klik/geser persisnya tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Carousel berita (6 kartu) | klik | Carousel menampilkan posisi "1 sur 6" hingga "3 sur 6"; kontrol persisnya tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 6 | Dropdown "Groupe" | klik | Dropdown ada di header; isinya tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 7 | Toggle bahasa FR/EN | klik | Toggle bahasa di header dan footer; konten bahasa Inggris tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 8 | Pencarian header | klik | Pencarian ada di header; perilaku dan hasilnya tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 9 | Lazy-load gambar kartu pilar | scroll | Gambar kartu pilar memuat lazy (area putih kosong saat scroll sebelum gambar muncul) | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | Section fade/slide-in saat scroll | scroll | Section fade/slide-in saat masuk tampilan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Hover kartu pilar "Constructeur" | hover | Hover meng-scroll kartu ke tampilan; tidak ada zoom atau perubahan warna yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 12 | Tombol cookie "Refuser" | klik | Klik "Refuser" menutup banner cookie dan halaman melompat ke section "[LE GROUPE]" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 13 | Count-up stats | scroll | Angka kunci ditampilkan pada nilai akhir ("+50 ans d'histoire", "+450 collaborateurs", "+300 événements par an", "+20 plateformes e-commerces opérées sous licence", "+500 courses gagnées", "05 sites"); count-up saat masuk TIDAK tertangkap — bukan dibantah, hanya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah angka stats count-up saat masuk tampilan |
| 14 | Hover state komponen lain | hover | Hover tautan, tombol, dan kartu selain kartu pilar "Constructeur" tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tautan, tombol, dan kartu lain |
| 15 | Perilaku header saat scroll | scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: header fixed, menyusut, atau hilang saat scroll |
| 16 | Click-through carousel logo partner | klik | Klik logo partner (mis. Audi) tidak bisa diselesaikan di observasi 23 Nov (dilaporkan tertutup / referensi stale) dan tidak dicoba ulang ke navigasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tujuan klik logo partner |
| 17 | Halaman artikel berita | klik | Halaman artikel berita (tujuan klik kartu carousel berita) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kartu berita dan halaman artikelnya |
| 18 | Aksi "Lire le manifeste" | klik | Aksi "Lire le manifeste" tidak bisa diselesaikan di observasi 23 Nov dan tidak dicoba ulang ke navigasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Lire le manifeste" dan tujuannya |
| 19 | Tujuan "DÉCOUVRIR LE GROUPE" | klik | Tujuan tombol/tautan "DÉCOUVRIR LE GROUPE" tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "DÉCOUVRIR LE GROUPE" dan halaman tujuannya |
| 20 | Video hero butuh ~15 detik untuk tampil | auto | Klaim riset: video hero butuh ~15 detik untuk tampil (awalnya bidang navy gelap solid) | tidak tercatat | TIDAK terverifikasi di observasi live 23 Nov 2026: headline sudah terlihat pada 5 detik dan hero hitam hanya ~5 detik pertama; citra video muncul setelah banner cookie ditutup |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Satu-satunya alur:
navigasi (menu → halaman terkait; item berita tertentu → seri YouTube "Northbound 73 Inside").

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop.

## 11. YANG TIDAK ADA
Tidak ada pricing (layanan B2B). Tidak ada toggle gelap/terang; tema biru gelap.
Tidak ada form, keranjang, checkout, akun/login, atau paywall yang tercatat. Tidak ada
newsletter, langganan, pagination, "load more", atau infinite scroll yang tercatat.
Tidak ada popup/modal yang tercatat selain kartu cookie. Tidak ada video player dengan
kontrol penuh, audio, peta, atau penampil 3D yang tercatat (hanya video latar hero
dengan tombol pause).

## 12. YANG BELUM PASTI
- Teks isi intro, teks isi kartu "Deux piliers", judul/tanggal/isi keenam kartu berita,
  isi halaman Constructeur/Histoire/Newsroom, isi halaman Agence/Carrières/Contact/
  Le groupe Northbound 73/Nos engagements/Fonds de dotation dan halaman legal — semuanya
  TIDAK TERCATAT.
- 18 dari 26 merek logo partner — namanya TIDAK TERCATAT.
- Penempatan section untuk label [0C] dan [0H]; isi dropdown "Groupe"; teks kartu
  cookie dan tombolnya; bentuk persis pencarian; perilaku header saat scroll;
  perilaku hover; bentuk kontrol carousel; apakah ticker bergerak; apakah angka
  stats count-up — semuanya TIDAK TERCATAT.
- Path persis (href) untuk Agence, Carrières, Contact, Le groupe Northbound 73,
  Nos engagements, Fonds de dotation, dan keempat halaman legal — TIDAK TERCATAT.
- Konten bahasa Inggris (EN) — TIDAK TERCATAT; jangan diterjemahkan dari Prancis.
- Konflik observasi live 23 Nov 2026 (§8A baris 20): klaim riset bahwa video hero butuh
  ~15 detik untuk tampil TIDAK terverifikasi — headline sudah terlihat pada 5 detik dan
  hero hitam hanya ~5 detik pertama; citra video baru muncul setelah banner cookie
  ditutup. Tombol pause video awalnya tertutup banner cookie.
- Count-up stats: observasi 23 Nov TIDAK menangkap count-up saat masuk — ini BUKAN
  bantahan bahwa count-up tidak ada, hanya tidak tercatat (lihat §8A baris 13).
- Layout tablet/mobile — belum terverifikasi.
- Hex oranye (~#F26A1B) hanya PERKIRAAN VISUAL. Nama font tidak dipublikasikan.
- Foto/video berhak cipta: pakai pengganti paling mirip (siluet/gradien) dan catat
  sebagai perbedaan.
- Feed berita adalah snapshot saat observasi 22 Nov 2026, bukan live.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: sesuai urutan section di atas.
- Halaman Constructeur, Histoire, Newsroom: bangun sebagai halaman terpisah dengan
  header/footer yang sama; judul halaman sesuai spesifikasi; isi yang tidak tercatat
  ditandai "[Contenu de la page … non capturé verbatim …]" — jangan dikarang.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Video latar hero: video asli berhak cipta — pakai stand-in (siluet/gradien) dengan
  animasi lambat + tombol pause yang berfungsi, dan catat sebagai perbedaan.
- Foto berhak cipta: pakai pengganti paling mirip (siluet/gradien sesuai deskripsi),
  catat sebagai perbedaan di laporan verifikasi.
- Teks Prancis tetap Prancis; jangan terjemahkan apa pun ke Inggris/Indonesia.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section, halaman demi halaman. Buat laporan perbedaan dengan format:
No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang
diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak
kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah;
(2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo
"diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal,
styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-oreca-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-oreca-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-oreca-com-final.md` — file ini.
4. Replika hasil build: `oreca-com/index.html`, `oreca-com/constructeur.html`,
   `oreca-com/histoire.html`, `oreca-com/actualites.html`.
