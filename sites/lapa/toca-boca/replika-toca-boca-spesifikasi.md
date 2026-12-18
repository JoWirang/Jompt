# SPESIFIKASI REPLIKA — ArcadeNine House (arcadeninehouse.example)
# URL: https://arcadeninehouse.example
# JENIS SITUS: Company profile / landing page (studio digital play anak-anak)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site, sebagian).
# Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser, Lapa batch 2, 11–20).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL — tidak ada hex atau
# nama font yang diterbitkan oleh galeri (Lapa Ninja) maupun oleh situs live, dan tidak
# ada nilai dari stylesheet. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/11-toca-boca/prompt.md
# (catatan Fase 1 Tole) dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md
# (Fase 0, bagian 1. ArcadeNine House).
# KONFLIK Tole-vs-Fase 0 diselesaikan mengikuti FASE 0 (observasi browser live, paling baru)
# — lihat section 12.

---

## 1. IDENTITAS
- Nama situs: ArcadeNine House
- URL: https://arcadeninehouse.example
- JENIS SITUS: Company profile / landing page — studio digital play anak-anak ("a play studio that makes digital toys and games for kids").
- Entri galeri: Lapa Ninja — Published 2025-03-31 (Lapa Inspiration #13), https://arcadeninehouse.example Deskripsi galeri: "ArcadeNine House was founded in 2011 with a simple mission - to create playful experiences where kids can have fun and feel free to be themselves. And today, over 60 million kids play our games every month (that’s right, every. single. month.)" — copy ini berasal dari DESKRIPSI GALERI, bukan dari teks live site yang ter-fetch; lihat section 12.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (hanya sebagian halaman yang kembali — hero, navigasi utama, dan footer TIDAK ada di fetched text); Fase 0 dari pembukaan homepage + /apps + /about di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://arcadeninehouse.example
- Nav atas (terverifikasi di Fase 0, browser): Shop, Apps, About, Accounts, Careers, Contact.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav). Label nav di atas berasal dari Fase 0. Generation prompt format lama Tole menyarankan nav "Games / News / Web Shop / Parents" — itu KARANGAN Tole (tidak terverifikasi live), BUKAN label nav situs asli; replika mengikuti Fase 0. Lihat section 12.
- Halaman anak yang dikunjungi di Fase 0: /apps (https://arcadeninehouse.example) dan /about (https://arcadeninehouse.example).
- Footer (terverifikasi di Fase 0): tautan ke Careers, Contact, Press, Shop, Privacy Policy, Terms of Use, Support, ArcadeNine House ID, Help Center, plus tautan download App Store / Google Play. Pengelompokan tautan footer ke dalam kolom TIDAK tercatat kecuali tiga kolom di section 7.8 — lihat section 12.
- Halaman di balik login / area akun: "Accounts" (area akun ArcadeNine House ID) dan "Support"/Help Center — TIDAK dimasuki saat observasi; isi di dalamnya tidak teramati dan tidak dibangun.
- Urutan replikasi (per Fase 0): homepage, Apps, About. Pada pass ini yang dibangun: homepage (index.html) + Apps (apps.html) + About (about.html). Halaman Shop, Accounts, Careers, Contact, Press, Privacy Policy, Terms of Use, Support, ArcadeNine House ID, Help Center tidak dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Sifat konten: konten marketing STATIS dengan video/animasi hero (media hero TIDAK ter-render di screenshot Fase 0 — lihat section 12). Gambar dan badge app-store; tidak ada peta, audio, 3D, atau embed pihak ketiga yang terlihat di homepage. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: TERANG (putih/pink). Tidak ada toggle gelap/terang.

## 3. PALET WARNA (PERKIRAAN VISUAL — tidak ada hex yang diterbitkan)
- Latar: putih dominan (perkiraan visual #ffffff) dengan area aksen pink lembut (perkiraan visual #ffd6e8 / #ffb3d1 — perkiraan, bukan nilai stylesheet).
- Teks utama: hitam/abu sangat gelap (perkiraan visual #1a1a1a).
- Teks sekunder: abu gelap (perkiraan visual #555555).
- Aksen (keluarga warna cerah, dideskripsikan dengan kata-kata di catatan Tole — TIDAK ada hex yang diterbitkan, jadi semua hex aksen di bawah ini adalah perkiraan visual semata): merah ceria (perkiraan visual #ff4d4d), kuning cerah (perkiraan visual #ffcf3f), biru langit (perkiraan visual #4db2ff), hijau lembut (perkiraan visual #7ed957).
- Karakter visual: cerah, hangat, playful — warna primer jenuh, bentuk membulat, citra dipimpin karakter/ilustrasi. Warna hidup sebagian besar datang dari ilustrasi karakter dan game art, bukan dari chrome situs.
- Tidak ada warna lain yang tercatat; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Tidak ada nama font yang diterbitkan oleh galeri maupun situs live — jangan karang nama font.
- Karakter tipe (per catatan Tole): headline besar, membulat, dan ramah; body copy pendek dan polos. Satu sans membulat yang ramah untuk headline, satu sans netral yang bersih untuk body.
- Berat font: tidak tercatat secara spesifik di kedua sumber — jangan menebak berat; headline tampil tebal/ramah (teramati), body regular. Tulis "bold (teramati)" untuk headline, "regular (teramati)" untuk body.
- Hero H1: besar, rata (alignment tidak tercatat — lihat section 12). Subhead hero level 5 (per Fase 0).
- Radius sudut: membulat/rounded (karakter playful); nilai radius persis tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Tema terang, satu kolom terpusat dengan section berurutan dari atas ke bawah (hero → highlights → feature → shop offer → values → ArcadeNine House World → creator program → footer), per urutan yang terekam di catatan Tole §3.
- Lebar maksimum container, padding sisi, jarak antar-section: TIDAK tercatat di kedua sumber — lihat section 12.
- Kartu berita/highlight mengikuti satu pola berulang: tanggal + judul + ringkasan satu baris.
- Tidak ada sidebar, tidak ada kolom pencarian di header yang teramati.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (wordmark ArcadeNine House; Shop, Apps, About, Accounts, Careers, Contact)
2. Hero — H1 "For little creators and rule breakers" (live 23 Nov 2026; Fase 0 mencatat "Calling all creators, makers & rule breakers" — lihat section 12) + subhead + media video/animasi (tidak ter-render di screenshot)
3. Highlights — "News, collaborations and new releases" (4 kartu bertanggal)
4. Feature — "KPop Demon Hunters ™ in ArcadeNine House"
5. Web Shop offer — "Check our our new Web Shop now and get 10%" + tautan "Visit our Webshop"
6. Values — "What we value" (satu nilai terverifikasi: "Innovation")
7. Section "ArcadeNine House World" — "Build a world, create characters and tell stories!" / "One app, tons of fun"
8. Creator program — heading "Become a" + copy program
9. Footer — kolom "Follow us", "Contact", "ArcadeNine House Campus" + tautan footer + badge App Store / Google Play

Halaman Apps (/apps, atas ke bawah — hanya yang tercatat):
1. Header / nav (sama)
2. Heading "Calling all creators, makers & rule breakers" (sama seperti H1 homepage)
3. Kartu/section aplikasi: "ArcadeNine House World" dan "ArcadeNine House Jr" (deskripsi terpotong — lihat section 7.10)
4. Footer (sama)

Halaman About (/about, atas ke bawah — hanya yang tercatat):
1. Header / nav (sama)
2. H1 "Play is in our DNA." + paragraf pertama
3. Quote Emil Ovemar (posisi persis di halaman tidak tercatat — lihat section 12)
4. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark "ArcadeNine House". Tengah/kanan: enam tautan teks — Shop, Apps, About, Accounts, Careers, Contact (urutan seperti tercantum di Fase 0).
- Tidak ada dropdown/mega-menu yang tercatat. Tidak ada kolom pencarian, ikon keranjang, atau pemilih bahasa yang tercatat di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Logo: bentuk persis wordmark TIDAK tercatat (teks "ArcadeNine House" saja yang tercatat) — lihat section 12.

### 7.2 Hero (homepage)
- H1 (verbatim, live 23 Nov 2026 batch 12): "For little creators and rule breakers" — Fase 0 (22 Nov) mencatat "Calling all creators, makers & rule breakers" (lihat section 12).
- Subhead, level 5 (verbatim, per Fase 0): "The power of play is in all of us. ArcadeNine House is a play studio that makes digital toys and games for kids."
- Media hero: video/animasi — TIDAK ter-render di screenshot Fase 0, sehingga isi visual hero TIDAK teramati. Jangan karang visual hero; di replika dibangun placeholder netral yang ditandai (lihat section 12).
- Tombol di hero: TIDAK tercatat ada/tidaknya di kedua sumber — lihat section 12. Jangan tambah tombol.
- KONFLIK: generation prompt format lama Tole membangun hero dari copy misi galeri ("ArcadeNine House was founded in 2011 with a simple mission - … over 60 million kids play our games every month (that’s right, every. single. month.)") dengan headline "ArcadeNine House". Copy itu berasal dari deskripsi galeri Lapa Ninja, BUKAN dari hero live site. Fase 0 (browser live) mengamati H1 "Calling all creators, makers & rule breakers" + subhead di atas. Build mengikuti Fase 0; copy misi galeri TIDAK dipakai sebagai copy hero. Lihat section 12.

### 7.3 Highlights — "News, collaborations and new releases"
- Heading section (verbatim): "Highlights" — sub-heading (verbatim): "News, collaborations and new releases".
- Empat kartu bertanggal, dalam urutan ini (verbatim, termasuk emoji dan tanda baca):
  1. "2026-11-16 — Introducing our account system: ArcadeNine House ID! Create 4 profiles with their own saved world! Sync across devices & share gifts and purchases with all profiles!"
  2. "2026-11-10 — Frosty Fir Lodge OUT NOW ❄️ — Move in and start a new winter story! ❄️ Frosty Fir Lodge is OUT NOW and ready for your arrival! ⛷️"
  3. "2026-10-23 — KPop Demon Hunters ™ in ArcadeNine House World! Try on HUNTR/X and Saja Boys’ iconic looks with the KPop Demon Hunters ™ Style Pack!"
  4. "2026-10-13 — ArcadeNine House's Web Shop is LIVE! ArcadeNine House's Web Shop is LIVE! Click below to check out some of your new favorite items"
- Format tanggal "2026-11-16" seperti tercatat di catatan Tole (format tampilan tanggal di situs live tidak tercatat terpisah — lihat section 12).
- Gambar tiap kartu: tidak tercatat rinci di kedua sumber — lihat section 12.

### 7.4 Feature — "KPop Demon Hunters ™ in ArcadeNine House"
- Judul (verbatim): "KPop Demon Hunters ™ in ArcadeNine House"
- Sub-heading (verbatim): "Try on HUNTR/X and Saja Boys’ iconic looks"
- Copy (verbatim): "The KPop Demon Hunters ™ Style Pack has landed! Mix and match their outfits, then start telling your own stories inside ArcadeNine House World! Try on 15 outfits, demon skin, 6 hairstyles and 16 facial features – phew! You’ll have the most incredible soundtrack in-game too; How It’s Done, Golden, Soda Pop, and Your Idol will all be available on the music player – ohhh and don’t forget to check the Post Office for 7 free gifts!"
- Gambar feature: image-led (per catatan Tole) — isi gambar persis TIDAK tercatat; di replika dipakai stand-in dan dicatat sebagai perbedaan.

### 7.5 Web Shop offer
- Copy (verbatim, termasuk typo asli "our our" — JANGAN diperbaiki): "Check our our new Web Shop now and get 10%"
- Tautan/tombol (verbatim): "Visit our Webshop"
- Catatan: audit format lama Tole merekomendasikan memperbaiki typo "Check our our" — itu rekomendasi audit, BUKAN situs asli. Aturan Moy: salin verbatim, jangan perbaiki typo. Replika mempertahankan "Check our our".

### 7.6 Values — "What we value"
- Heading (verbatim): "What we value"
- Hanya SATU nilai yang terbaca di fetched text: "Innovation". Nilai-nilai lain TIDAK ada di fetched text dan TIDAK diklaim di sini — jangan karang nilai tambahan.
- Gambar values (deskripsi dari fetch, verbatim-ish): dua karakter ArcadeNine House Days — satu berambut lebih panjang, memakai kemeja merah dan topi merah-hijau dengan puncak merah, memegang thickshake; satu berkulit lebih gelap, memakai outfit serba hitam dengan jam tangan ungu; keduanya merangkul, tertawa, dan mengedip ke arah penonton. Gambar ini berhak cipta — di replika dipakai stand-in SVG dan dicatat sebagai perbedaan.

### 7.7 Section "ArcadeNine House World" (homepage)
- Judul (verbatim): "ArcadeNine House World"
- Copy (verbatim): "Build a world, create characters and tell stories!" dan "One app, tons of fun"
- Isi/body section di luar dua baris ini TIDAK tercatat di fetched text — lihat section 12.

### 7.8 Creator program (homepage)
- Heading (verbatim, seperti ter-fetch): "Become a"
- Copy (verbatim): "ArcadeNine House’s official program dedicated to inspiring, appreciating, and rewarding the amazing creators in our community."
- NAMA program TIDAK ada di fetched text — jangan diklaim. Di replika heading tetap "Become a" dengan penanda bahwa nama program tidak tercatat.

### 7.9 Footer (semua halaman)
- Kolom "Follow us": Instagram, TikTok, YouTube, Facebook, Discord.
- Kolom "Contact": "Support" dan alamat "ArcadeNine House Campus, Skeppsbron 26, 111 30, Stockholm, Sweden".
- Kolom "ArcadeNine House Campus": alamat yang sama — "ArcadeNine House Campus, Skeppsbron 26, 111 30, Stockholm, Sweden".
- Tautan footer lain (terverifikasi ada, pengelompokan kolom TIDAK tercatat): Careers, Contact, Press, Shop, Privacy Policy, Terms of Use, Support, ArcadeNine House ID, Help Center.
- Tautan download: App Store / Google Play (penempatan persis tidak tercatat — lihat section 12).
- Baris copyright (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — jangan dibuat.

### 7.10 Halaman Apps (/apps)
- Heading (verbatim): "Calling all creators, makers & rule breakers" — sama seperti H1 homepage.
- "ArcadeNine House World — A world for endless fun and creativity…" (teks terpotong seperti tercatat di Fase 0 — jangan dilengkapi).
- "ArcadeNine House Jr — Hair Salon, Vet, Kitchen… Your little ones will love this toy box…" (teks terpotong seperti tercatat di Fase 0 — jangan dilengkapi).
- Daftar aplikasi SELAIN kedua ini TIDAK tercatat — jangan tambah aplikasi lain.
- Gambar/badges tiap aplikasi TIDAK tercatat rinci — lihat section 12.

### 7.11 Halaman About (/about)
- H1 (verbatim): "Play is in our DNA."
- Paragraf pertama (verbatim): "We are a play studio that makes digital toys and games for kids. We believe that play is the most powerful way to learn and to grow. That's why we create products that encourage kids to imagine, create and explore – without limits."
- Quote (verbatim): "Play is not a waste of time – it's how kids make sense of the world." — Emil Ovemar, co-founder and former CEO.
- Posisi quote di halaman dan konten About lain TIDAK tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Kartu berita/highlight: pola berulang tanggal + judul + ringkasan satu baris; 4 kartu dalam urutan §7.3. Perilaku klik tiap kartu (tautan ke artikel atau bukan) TIDAK tercatat — di replika kartu ditampilkan statis, tanpa tautan yang dikarang.
- Feature banner KPop Demon Hunters: banner image-led dengan copy panjang; tidak ada interaksi yang tercatat.
- Kartu offer Web Shop: copy + tautan "Visit our Webshop" (tujuan tautan tidak tercatat — lihat section 12).
- Values: satu kartu nilai "Innovation" + gambar karakter; nilai lain tidak ada.
- Tautan nav dan footer: navigasi antar-halaman (homepage ↔ Apps ↔ About berfungsi di replika; halaman lain memakai href "#" dengan komentar penjelas karena isinya tidak tercatat).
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
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber.
- Filter/sort/search, pagination, "load more", infinite scroll — tidak ada yang tercatat.
- Exit notice: teks "You are about to leave arcadeninehouse.example" + "ArcadeNine House is not responsible for any personal data collected by this site…" muncul di ATAS fetched text Tole. Per catatan Tole sendiri ini tampaknya modal yang tertangkap dalam fetch, BUKAN section halaman — dan kapan notice itu muncul TIDAK terverifikasi. Replika TIDAK membangunnya sebagai section/modal; lihat section 12.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman yang teramati.
- Satu-satunya alur: navigasi — klik tautan nav/footer → halaman terkait; klik "Visit our Webshop" → Web Shop (tujuan persis tidak tercatat); klik "Accounts" → area akun ArcadeNine House ID (tidak dimasuki saat observasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan: audiens ArcadeNine House sangat mobile/tablet — gap ini lebih besar di sini daripada di kebanyakan situs batch ini (per catatan Tole).
- Replika memakai fallback responsif dasar (kartu ditumpuk satu kolom di layar sempit) — fallback ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada pemilih bahasa (Inggris saja, terkonfirmasi Fase 0).
- Tidak ada toggle gelap/terang (tema terang saja, terkonfirmasi Fase 0).
- Tidak ada peta, audio, penampil 3D, atau embed pihak ketiga yang terlihat di homepage (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di halaman yang teramati.
- Tidak ada popup, modal, atau banner cookie yang teramati sebagai bagian halaman selama kunjungan (exit notice di §8 adalah artefak fetch, bukan section halaman).
- Tidak ada newsletter signup yang teramati.
- Tidak ada nilai values selain "Innovation" (jangan tambah nilai karangan).
- Tidak ada nama program creator (jangan karang namanya).
- Tidak ada tombol CTA di hero yang tercatat (jangan tambah tombol).
- Generation prompt format lama Tole merekomendasikan: nav "Games / News / Web Shop / Parents", hero dari copy misi galeri, animasi bounce/wiggle/shimmer/pulse, dan memperbaiki typo "Check our our" — SEMUA itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi tersebut. Penyimpangan sadar ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- Media hero (video/animasi): TIDAK ter-render di screenshot Fase 0 — isi visual, durasi, dan perilaku hero TIDAK teramati. Di replika dipakai placeholder netral yang ditandai; jangan karang visual hero.
- KONFLIK HERO: catatan Tole (generation prompt format lama) membangun hero dari copy misi galeri Lapa Ninja ("ArcadeNine House was founded in 2011 with a simple mission - … over 60 million kids play our games every month (that’s right, every. single. month.)") dengan headline "ArcadeNine House". Fase 0 (browser live, 22 Nov 21:20–21:26 WIB) mengamati H1 "Calling all creators, makers & rule breakers" + subhead "The power of play is in all of us. ArcadeNine House is a play studio that makes digital toys and games for kids." Build mengikuti Fase 0. Copy misi galeri dicatat di §1 sebagai fakta galeri, bukan copy live site; perlu cek ulang live bila hero berubah.
- KONFLIK NAV: Tole (generation prompt) menyarankan nav "Games / News / Web Shop / Parents" — tidak terverifikasi live, berasal dari asumsi audit. Fase 0 mengamati nav: Shop, Apps, About, Accounts, Careers, Contact. Build mengikuti Fase 0.
- SINTESIS URUTAN SECTION homepage: urutan di section 6 menggabungkan H1/subhead Fase 0 dengan urutan Tole (highlights → feature → shop offer → values → ArcadeNine House World → creator program → footer). Urutan relatif hero vs highlights dan posisi persis tiap section TIDAK terverifikasi lewat satu screenshot penuh — penempatan mengikuti urutan tercantum di catatan Tole §3.
- Isi/body section "ArcadeNine House World" di homepage di luar dua baris di §7.7 TIDAK tercatat.
- Nilai values selain "Innovation" TIDAK tercatat (hanya satu yang terbaca di fetch).
- Nama program creator TIDAK tercatat (heading hanya "Become a").
- Posisi quote Emil Ovemar di halaman About dan konten About lain TIDAK tercatat.
- Daftar aplikasi di /apps selain ArcadeNine House World dan ArcadeNine House Jr TIDAK tercatat; deskripsi kedua aplikasi terpotong ("…") seperti tercatat di Fase 0.
- Format tampilan tanggal kartu Highlights di situs live (mis. "Nov 16, 2026" vs "2026-11-16") TIDAK tercatat terpisah — catatan Tole memakai format "2026-11-16".
- Gambar tiap kartu Highlights, gambar feature KPop, dan gambar/badges tiap aplikasi TIDAK tercatat rinci.
- Pengelompokan tautan footer (Careers, Contact, Press, Shop, Privacy Policy, Terms of Use, Support, ArcadeNine House ID, Help Center) ke dalam kolom dan penempatan badge App Store / Google Play TIDAK tercatat; distribusi di replika mengikuti urutan tercantum Fase 0 dan merupakan pendekatan.
- Baris copyright / baris bawah footer TIDAK tercatat — tidak dibangun.
- Judul halaman (title tag) TIDAK tercatat di kedua sumber.
- Perilaku header saat scroll, bentuk persis wordmark/logo, alignment hero H1, tombol hero (ada/tidak), lebar container, padding, jarak antar-section, radius sudut, bayangan — TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Tujuan tautan "Visit our Webshop" TIDAK tercatat (URL Web Shop tidak tercatat).
- Exit notice "You are about to leave arcadeninehouse.example": muncul di atas fetched text Tole; per catatan Tole tampaknya modal yang tertangkap dalam fetch, bukan section halaman. Kapan notice itu muncul dan apakah itu modal sungguhan TIDAK terverifikasi — tidak dibangun; perlu cek ulang live.
- Semua nilai hex: PERKIRAAN VISUAL — tidak ada hex yang diterbitkan galeri/situs live dan tidak ada nilai dari stylesheet. Semua nama font: tidak ada yang diterbitkan — jangan karang nama font.
- Layout tablet/mobile: belum terverifikasi. Area akun ArcadeNine House ID / Support: tidak dimasuki — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; tanggal/angka yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: karakter dan game art tidak bisa disalin mentah — replika memakai stand-in SVG/gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK HERO 23 Nov: observasi live batch 12 (23 Nov 2026) mengamati headline raksasa "For little creators and rule breakers" dengan stiker inline, sedangkan Fase 0 (22 Nov) mengamati H1 "Calling all creators, makers & rule breakers". Apakah hero berubah atau yang teramati adalah keadaan/versi berbeda TIDAK terverifikasi — diputuskan 23 Nov: live menang; H1 di spesifikasi + build diperbaiki mengikuti live.
- KONFLIK MODAL: §11 menyatakan tidak ada popup/modal yang teramati, tetapi observasi live batch 12 (23 Nov 2026) menemukan modal age-gate ("Help us personalize your experience", "I'm an adult" / "I'm a kid") yang muncul saat scroll pertama. Pernyataan §11 perlu diperbaiki dan modal perlu dibangun; belum dilakukan pada revisi ini (revisi ini hanya §8A).
- KONFLIK NAV 23 Nov: observasi live batch 12 mencatat header "ArcadeNine House", "Shop", "The World of ArcadeNine House", "Play", "About us", "Parents", "Teachers", "News" — berbeda dari nav Fase 0 (Shop, Apps, About, Accounts, Careers, Contact). Perbedaan ini belum terverifikasi (mungkin keadaan header berbeda) — perlu cek ulang live; nav di spesifikasi belum diubah.
