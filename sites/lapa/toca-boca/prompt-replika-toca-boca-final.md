# PROMPT FINAL — REPLIKA 1:1 ArcadeNine House (arcadeninehouse.example)
# URL: https://arcadeninehouse.example
# JENIS SITUS: Company profile / landing page (studio digital play anak-anak)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, sebagian) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah PERKIRAAN VISUAL — tidak ada hex atau nama font
# yang diterbitkan galeri (Lapa Ninja) maupun situs live, dan tidak ada nilai dari stylesheet.
# Spesifikasi lengkap: replika-toca-boca-spesifikasi.md. Laporan perbedaan:
# replika-toca-boca-laporan-beda.md. Replika hasil build:
# toca-boca/index.html (+ apps.html, about.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
ArcadeNine House (https://arcadeninehouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "For little creators and rule breakers" tetap begitu.
  "Play is in our DNA." tetap begitu. "Check our our new Web Shop now and get 10%" tetap
  begitu — JANGAN perbaiki duplikasi kata "our our".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "Check our our" dipertahankan apa adanya.
  Teks terpotong "A world for endless fun and creativity…" dan "Hair Salon, Vet, Kitchen…
  Your little ones will love this toy box…" dipertahankan terpotong — jangan dilengkapi.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "2026-11-16", "Create 4 profiles", "15 outfits",
  "6 hairstyles", "16 facial features", "7 free gifts", "Skeppsbron 26, 111 30" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero —
  tidak ada tombol hero yang tercatat. JANGAN tambah nilai values selain "Innovation".
  JANGAN karang nama program creator (heading hanya "Become a"). JANGAN tambah aplikasi
  selain ArcadeNine House World dan ArcadeNine House Jr di halaman Apps.
- JANGAN UBAH MODEL INTERAKSI. Kartu Highlights aslinya pola tanggal + judul + ringkasan —
  jangan dibuat carousel/accordion yang tidak terverifikasi. Media hero aslinya video/animasi
  yang tidak ter-render saat observasi — jangan karang visual hero; pakai placeholder netral
  yang ditandai.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + Apps + About tetap
  begitu; jangan jadikan satu halaman panjang, jangan tambah halaman Shop/Accounts/Careers/
  Contact yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Alamat Stockholm tetap di kolom footer "Contact" dan "ArcadeNine House Campus",
  bukan di header. Quote Emil Ovemar tetap di halaman About.
- JANGAN UBAH BERAT FONT. Headline aslinya tebal/ramah (teramati), body regular — jangan
  dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Media hero adalah video/animasi — placeholder netral,
  bukan frame beku yang dikarang.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Karakter dan game art berhak cipta — pakai stand-in
  gradien/SVG yang ditandai; catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
ArcadeNine House — https://arcadeninehouse.example — Company profile / landing page (studio digital play
anak-anak: "a play studio that makes digital toys and games for kids").
Entri galeri: Lapa Ninja, Published 2025-03-31. Observasi: Fase 1 (Tole) 22 Nov 2026
(text/DOM fetch, sebagian — hero, nav, footer tidak ada di fetched text) + Fase 0
22 Nov 2026, 21:20–21:26 WIB (browser, homepage + /apps + /about).

## 2. PETA SITUS
Multi-page. Homepage https://arcadeninehouse.example Nav: Shop, Apps, About, Accounts, Careers,
Contact. Halaman anak yang dikunjungi: /apps dan /about. Footer: Careers, Contact, Press,
Shop, Privacy Policy, Terms of Use, Support, ArcadeNine House ID, Help Center, plus tautan download
App Store / Google Play. Area akun ArcadeNine House ID ("Accounts") dan Support/Help Center TIDAK
dimasuki — isi tidak teramati, tidak dibangun. Konten marketing STATIS dengan video/animasi
hero (tidak ter-render di screenshot). Bahasa Inggris saja. Tema TERANG (putih/pink),
tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai observasi/stylesheet)
Latar putih dominan; aksen pink lembut; keluarga warna cerah: merah ceria, kuning cerah,
biru langit, hijau lembut; teks utama hitam/abu sangat gelap; teks sekunder abu gelap.
Semua hex adalah perkiraan visual — tidak ada hex yang diterbitkan.

## 4. TIPOGRAFI
Tidak ada nama font yang diterbitkan — jangan karang nama font. Headline besar, membulat,
ramah (bold, teramati); body pendek dan polos (regular, teramati). Satu sans membulat yang
ramah untuk headline, satu sans netral yang bersih untuk body.

## 5. LAYOUT UMUM
Tema terang, satu kolom terpusat, section berurutan atas ke bawah. Kartu Highlights mengikuti
satu pola berulang: tanggal + judul + ringkasan satu baris.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero → Highlights → Feature KPop Demon Hunters → Web Shop offer → Values →
ArcadeNine House World → Creator program → Footer.
Apps: Header → Heading "Calling all creators, makers & rule breakers" → kartu aplikasi
(ArcadeNine House World, ArcadeNine House Jr) → Footer.
About: Header → H1 "Play is in our DNA." + paragraf pertama → Quote Emil Ovemar → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "ArcadeNine House". Tautan: Shop, Apps, About, Accounts, Careers, Contact.
Tidak ada dropdown, kolom pencarian, ikon keranjang, atau pemilih bahasa yang tercatat.

### Hero (homepage)
H1: "For little creators and rule breakers"
Subhead (level 5): "The power of play is in all of us. ArcadeNine House is a play studio that makes digital toys and games for kids."
Media hero: video/animasi — TIDAK ter-render di screenshot; isi visual TIDAK teramati.
Placeholder netral yang ditandai; jangan karang visual hero. TIDAK ADA tombol hero yang tercatat.

### Highlights
Heading: "Highlights" — Sub-heading: "News, collaborations and new releases"
1. "2026-11-16 — Introducing our account system: ArcadeNine House ID! Create 4 profiles with their own saved world! Sync across devices & share gifts and purchases with all profiles!"
2. "2026-11-10 — Frosty Fir Lodge OUT NOW ❄️ — Move in and start a new winter story! ❄️ Frosty Fir Lodge is OUT NOW and ready for your arrival! ⛷️"
3. "2026-10-23 — KPop Demon Hunters ™ in ArcadeNine House World! Try on HUNTR/X and Saja Boys’ iconic looks with the KPop Demon Hunters ™ Style Pack!"
4. "2026-10-13 — ArcadeNine House's Web Shop is LIVE! ArcadeNine House's Web Shop is LIVE! Click below to check out some of your new favorite items"

### Feature — KPop Demon Hunters ™ in ArcadeNine House
Sub-heading: "Try on HUNTR/X and Saja Boys’ iconic looks"
Copy: "The KPop Demon Hunters ™ Style Pack has landed! Mix and match their outfits, then start telling your own stories inside ArcadeNine House World! Try on 15 outfits, demon skin, 6 hairstyles and 16 facial features – phew! You’ll have the most incredible soundtrack in-game too; How It’s Done, Golden, Soda Pop, and Your Idol will all be available on the music player – ohhh and don’t forget to check the Post Office for 7 free gifts!"

### Web Shop offer
"Check our our new Web Shop now and get 10%" (typo verbatim — jangan diperbaiki) + tautan "Visit our Webshop"

### Values — "What we value"
Satu nilai terverifikasi: "Innovation" (dengan gambar dua karakter ArcadeNine House Days — satu
berambut lebih panjang, kemeja merah, topi merah-hijau, memegang thickshake; satu berkulit
lebih gelap, outfit serba hitam, jam ungu; merangkul, tertawa, mengedip ke penonton).
Nilai lain TIDAK tercatat — jangan karang nilai tambahan.

### ArcadeNine House World (homepage)
"Build a world, create characters and tell stories!" dan "One app, tons of fun"

### Creator program (homepage)
Heading: "Become a" (nama program TIDAK tercatat — jangan diklaim)
Copy: "ArcadeNine House’s official program dedicated to inspiring, appreciating, and rewarding the amazing creators in our community."

### Footer
Kolom "Follow us": Instagram, TikTok, YouTube, Facebook, Discord.
Kolom "Contact": "Support" + "ArcadeNine House Campus, Skeppsbron 26, 111 30, Stockholm, Sweden".
Kolom "ArcadeNine House Campus": "ArcadeNine House Campus, Skeppsbron 26, 111 30, Stockholm, Sweden".
Tautan lain: Careers, Contact, Press, Shop, Privacy Policy, Terms of Use, Support, ArcadeNine House ID,
Help Center + badge App Store / Google Play. Baris copyright TIDAK tercatat (jangan dibuat).

### Halaman Apps (/apps)
Heading: "Calling all creators, makers & rule breakers"
"ArcadeNine House World — A world for endless fun and creativity…" (terpotong — jangan dilengkapi)
"ArcadeNine House Jr — Hair Salon, Vet, Kitchen… Your little ones will love this toy box…" (terpotong — jangan dilengkapi)
Aplikasi lain TIDAK tercatat — jangan tambah.

### Halaman About (/about)
H1: "Play is in our DNA."
Paragraf pertama: "We are a play studio that makes digital toys and games for kids. We believe that play is the most powerful way to learn and to grow. That's why we create products that encourage kids to imagine, create and explore – without limits."
Quote: "Play is not a waste of time – it's how kids make sense of the world." — Emil Ovemar, co-founder and former CEO.

## 8. KOMPONEN & INTERAKSI
- Kartu Highlights: pola berulang tanggal + judul + ringkasan; perilaku klik tidak tercatat — tampilkan statis.
- Feature banner KPop: image-led, copy panjang; tidak ada interaksi yang tercatat.
- Kartu offer Web Shop: copy + tautan "Visit our Webshop" (tujuan tautan tidak tercatat).
- Values: satu kartu "Innovation" + gambar karakter.
- Navigasi antar-halaman (homepage ↔ Apps ↔ About berfungsi; halaman lain href "#" dengan komentar).
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Headline hero muncul saat load | auto (load) | Hero awalnya putih kosong (hanya header terlihat), lalu headline raksasa muncul; terukur 16,3% piksel sampel berubah dalam jendela ~4 detik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 12) |
| 2 | Stiker inline bertukar di huruf headline hero | auto (kontinu) | Di headline raksasa "For little creators and rule breakers": hati pelangi menggantikan huruf "a" di "creators" (konstan); cangkir "Space Noodles" muncul-hilang menggantikan huruf "e" di "breakers"; sunburst kecil mengikuti "breakers" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 12) |
| 3 | Wajah pengganti huruf di headline KPop | auto (kontinu) | Perangkat stiker yang sama dipakai di bawah: wajah menggantikan huruf "l" di "World" pada "Welcome to the ArcadeNine House KPop World" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 12) |
| 4 | Modal age-gate muncul saat scroll pertama | scroll pertama | Modal "Help us personalize your experience" dengan tombol "I'm an adult" / "I'm a kid"; klik "I'm an adult" menutup modal | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 12) |
| 5 | Carousel aplikasi bergeser | klik | Klik tile "View next app" di tepi kanan memindahkan pusat dari "ArcadeNine House World" ke "ArcadeNine House Jr" (kuning, logo besar); "ArcadeNine House World" pindah ke tepi kanan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 12) |
| 6 | Hover "Shop" menggarisbawahi | hover | Hover "Shop" hanya menggarisbawahi; tidak ada panel dropdown | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 12) |
| 7 | Scroll reveal section | scroll | Section tampil sudah jadi setelah scroll ("Highlights", "Welcome to the ArcadeNine House KPop World", "What we value", "Our apps", "Stay connected"); tidak ada fade, parallax, atau pinned yang tertangkap gerakannya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah section benar-benar muncul tanpa reveal, atau reveal terlalu cepat/halus untuk tertangkap di sesi ini |
| 8 | Video/animasi hero terputar | auto | Media hero berupa video/animasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada video yang terlihat main di sesi 23 Nov 2026; isi, durasi, dan perilaku media hero tetap tidak teramati |
| 9 | Tombol "Play trailer" memutar trailer | klik | Tombol "Play trailer" memutar video trailer | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tombol tidak diklik (audio); perilaku dan isi trailer tidak teramati |
| 10 | Marquee / angka berdetak | auto | Marquee berjalan atau angka/counter berdetak | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada marquee atau angka berdetak yang terlihat di sesi ini; bukan berarti tidak ada |
| 11 | Bounce dan wiggle gambar karakter | auto | Gambar karakter memantul dan bergoyang lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Kartu highlight meluncur masuk satu per satu saat scroll | scroll | Kartu highlight meluncur masuk satu per satu saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Shimmer headline banner KPop | auto | Headline banner berkilau halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 14 | Kartu offer Web Shop pulse sekali saat masuk viewport | scroll | Kartu offer berdenyut lembut sekali saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 15 | Gambar values miring sedikit saat hover | hover | Gambar values miring sangat sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
- Exit notice "You are about to leave arcadeninehouse.example" muncul di atas fetched text Tole; per catatan
  Tole tampaknya modal yang tertangkap dalam fetch, BUKAN section halaman — TIDAK dibangun.
- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search, pagination — tidak tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/footer → halaman
terkait; "Visit our Webshop" → Web Shop (tujuan persis tidak tercatat); "Accounts" → area
akun ArcadeNine House ID (tidak dimasuki).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Audiens ArcadeNine House sangat mobile/tablet, jadi gap ini signifikan. Fallback responsif
dasar di replika adalah asumsi, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada pemilih bahasa; tidak ada toggle gelap/terang; tidak ada peta, audio, 3D, atau embed
pihak ketiga di homepage; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal,
banner cookie, atau newsletter; tidak ada nilai values selain "Innovation"; tidak ada nama
program creator; tidak ada tombol CTA di hero yang tercatat.
Generation prompt format lama Tole merekomendasikan: nav "Games / News / Web Shop / Parents",
hero dari copy misi galeri, animasi bounce/wiggle/shimmer/pulse, dan memperbaiki typo
"Check our our" — SEMUA itu instruksi format audit lama, BUKAN situs asli. Replika TIDAK
menerapkan rekomendasi tersebut.

## 12. YANG BELUM PASTI
- Media hero (video/animasi): isi visual, durasi, perilaku TIDAK teramati (tidak ter-render).
- KONFLIK HERO: Tole (format lama) membangun hero dari copy misi galeri Lapa Ninja
  ("ArcadeNine House was founded in 2011 with a simple mission - … over 60 million kids play our games
  every month (that’s right, every. single. month.)") dengan headline "ArcadeNine House". Fase 0
  Fase 0 (browser live) mengamati H1 "Calling all creators, makers & rule breakers" + subhead; live 23 Nov 2026 mengamati headline "For little creators and rule breakers" — build + prompt kini mengikuti live.
  Build mengikuti Fase 0; copy misi galeri hanya fakta galeri, bukan copy live site.
- KONFLIK NAV: Tole menyarankan "Games / News / Web Shop / Parents" (tidak terverifikasi live).
  Fase 0 mengamati Shop, Apps, About, Accounts, Careers, Contact. Build mengikuti Fase 0.
- Sintesis urutan section homepage (hero vs highlights dan posisi tiap section) — urutan relatif
  tidak terverifikasi lewat satu screenshot penuh.
- Isi/body section "ArcadeNine House World" di luar dua baris yang tercatat; nilai values selain
  "Innovation"; nama program creator; posisi quote di About dan konten About lain; daftar
  aplikasi di /apps selain dua yang tercatat (deskripsi terpotong "…").
- Format tampilan tanggal kartu Highlights di situs live; gambar tiap kartu, gambar feature KPop,
  gambar/badges tiap aplikasi — tidak tercatat rinci.
- Pengelompokan tautan footer ke kolom + penempatan badge App Store / Google Play — tidak tercatat.
- Baris copyright, title tag, perilaku header saat scroll, bentuk persis wordmark, alignment
  hero H1, tombol hero (ada/tidak), lebar container, padding, jarak antar-section, radius,
  bayangan — TIDAK tercatat.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Tujuan tautan "Visit our Webshop" — tidak tercatat.
- Exit notice "You are about to leave arcadeninehouse.example" — kapan muncul dan apakah modal sungguhan
  TIDAK terverifikasi; tidak dibangun.
- Semua hex: PERKIRAAN VISUAL; semua nama font: tidak ada yang diterbitkan.
- Layout tablet/mobile — belum terverifikasi. Area akun ArcadeNine House ID / Support — tidak dimasuki.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.
- KONFLIK HERO 23 Nov: observasi live batch 12 (23 Nov 2026) mengamati headline raksasa "For little creators and rule breakers" dengan stiker inline, sedangkan Fase 0 (22 Nov) mengamati H1 "Calling all creators, makers & rule breakers". Apakah hero berubah atau yang teramati adalah keadaan/versi berbeda TIDAK terverifikasi — diputuskan 23 Nov: live menang; H1 di prompt + build diperbaiki mengikuti live.
- KONFLIK MODAL: §11 menyatakan tidak ada popup/modal yang teramati, tetapi observasi live batch 12 (23 Nov 2026) menemukan modal age-gate ("Help us personalize your experience", "I'm an adult" / "I'm a kid") yang muncul saat scroll pertama. Pernyataan §11 perlu diperbaiki dan modal perlu dibangun; belum dilakukan pada revisi ini (revisi ini hanya §8A).
- KONFLIK NAV 23 Nov: observasi live batch 12 mencatat header "ArcadeNine House", "Shop", "The World of ArcadeNine House", "Play", "About us", "Parents", "Teachers", "News" — berbeda dari nav Fase 0 (Shop, Apps, About, Accounts, Careers, Contact). Perbedaan ini belum terverifikasi (mungkin keadaan header berbeda) — perlu cek ulang live; nav di prompt belum diubah.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (toca-boca/index.html).
- Halaman Apps (toca-boca/apps.html) dan About (toca-boca/about.html): bangun dengan header/footer
  yang sama dan isi yang tercatat saja; bagian yang tidak tercatat memakai penanda
  "[…not recorded…]" — jangan dikarang isinya.
- Halaman Shop, Accounts, Careers, Contact, Press, Privacy Policy, Terms of Use, Support, ArcadeNine House ID,
  Help Center: TIDAK dibangun pada pass ini (isi tidak tercatat); tautan nav/footer ke halaman
  tersebut memakai href "#" dengan komentar penjelas.
- Halaman di balik login (Accounts / ArcadeNine House ID): TIDAK dibangun.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien/SVG yang ditandai, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-toca-boca-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-toca-boca-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-toca-boca-final.md` — file ini.
4. Replika hasil build: `toca-boca/index.html`, `toca-boca/apps.html`, `toca-boca/about.html`.
