# PROMPT FINAL — REPLIKA 1:1 Oakhaven Studio West (oakhavenstudiowest.example)
# URL: https://oakhavenstudiowest.example
# JENIS SITUS: Portfolio (creative developer / motion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang terverifikasi dari sumber mana pun.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi Fase 0 ("latar krem/off-white,
# tipe ungu/biru", "lanskap merah") — bukan nilai stylesheet.
# Spesifikasi lengkap: replika-cyd-stumpel-spesifikasi.md. Laporan perbedaan:
# replika-cyd-stumpel-laporan-beda.md. Replika hasil build:
# cyd-stumpel/index.html (+ about.html, archive.html).
# Entri galeri Lapa Ninja mengkurasi situs ini per Januari 2025; replika ini mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan snapshot 2025.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Oakhaven Studio West (https://oakhavenstudiowest.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "I build joyful experiences for the web" tetap begitu.
  "focussing" tetap "focussing" (jangan jadi "focusing"). "My picks for interop 2027"
  tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — tapi jangan ubah ejaan
  apa pun yang tercatat (mis. "focussing", "Three.JS").
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Available November 2026" jangan jadi bulan lain.
  "October 12, 2026" jangan diubah. Tahun proyek (2026, 2025, 2024, 2023, 2022, 2021)
  jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero —
  situs asli TIDAK punya tombol CTA di hero. JANGAN tambah deskripsi per proyek —
  daftar work aslinya hanya nama, tahun, dan tag. JANGAN tambah blog post di
  "Latest blogs" — aslinya hanya satu item yang tercatat. JANGAN pakai deskripsi galeri
  Lapa ("parttime teacher and an award winning freelance creative developer…") sebagai
  copy hero — itu deskripsi galeri, bukan teks situs; hero mengikuti Fase 0.
- JANGAN UBAH MODEL INTERAKSI. Marquee service aslinya loop teks yang bergerak —
  jangan dibuat statis; jangan pula dibuat carousel yang diklik. Baris work aslinya
  tautan biasa — jangan dibuat accordion. "Copy email" aslinya tombol penyalin email —
  jangan dibuat tautan mailto biasa.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home + About + Archive
  (Speaking, Blogs, Contact, /work/* tidak dibangun pada pass ini karena isinya tidak
  tercatat); jangan jadikan satu halaman panjang, jangan tambah halaman yang isinya
  tidak tercatat.
- JANGAN PINDAH ELEMEN. Baris intro Speaking tetap di antara baris work (setelah baris
  ke-2), bukan di footer. "✦ Available November 2026" tetap di hero; "Service Available
  November 2026" tetap di dalam garis marquee Web Development, bukan di hero.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat — pakai regular/medium yang netral,
  jangan extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Ilustrasi hero yang beranimasi harus tetap bergerak
  (pendekatan lembut); jangan dibekukan menjadi gambar statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Ilustrasi hero, ilustrasi service, dan thumbnail
  proyek berhak cipta — pakai pengganti SVG/blok warna yang paling mirip, catat itu
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Oakhaven Studio West — https://oakhavenstudiowest.example — Portfolio (creative developer / motion), freelance
creative developer & teacher dari Amsterdam. Teknologi (menurut catatan Tole): WordPress,
GSAP, Three.js. Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026,
21:20–21:34 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://oakhavenstudiowest.example Nav: About /about/, Archive /archive/,
Speaking /speaking/, Blogs /blogs/, Contact /contact/, plus home /. Footer nav: About,
Archive, Blogs, Speaking, Contact. Halaman proyek di bawah /work/ (mis. /work/club-nar/,
/work/rotgans-media-house/, /work/de-visdeurbel/, /work/studio-sallali/, /work/broed/,
/work/the-kotaverse/). Tanpa login/paywall. Konten STATIS + hero berilustrasi animasi.
Bahasa Inggris saja. Tema terang; tanpa toggle gelap/terang.

## 3. PALET WARNA (SEMUA hex PERKIRAAN VISUAL — bukan nilai stylesheet)
Latar krem/off-white #f6f1e7 (perkiraan); teks utama ungu/biru gelap #352a6e (perkiraan);
merah lanskap hero #d9503c (perkiraan, hanya di dalam ilustrasi hero); blok pengganti
thumbnail krem lebih dalam #efe7d6 (perkiraan). Tidak ada hex yang dipublikasikan situs.

## 4. TIPOGRAFI
Tidak ada nama font yang terverifikasi — pakai stack sans-serif sistem yang polos dan
ramah. Label section kecil huruf kapital semua ("Latest blogs", "Web Development",
"Consultancy", "Speaking", "ALL WORK"). Penekanan italic hanya pada *creative* dan
*accessible* (copy Web Development) dan *should* (kalimat intro Speaking). Berat font
tidak tercatat — regular/medium netral, jangan extra-bold.

## 5. LAYOUT UMUM
Tema terang, satu kolom terpusat, ritme vertikal lega. Daftar work berupa baris-baris
tautan (nama + tahun + tag). Tiga blok service mengikuti pola berulang: garis marquee →
ilustrasi SVG abstrak → paragraf (+ tautan di dua blok). Archive berupa grid kartu proyek.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (ilustrasi animasi + "Cyd" + subhead + ketersediaan + paragraf intro) →
Daftar work (10 baris; baris intro Speaking setelah baris ke-2) → Latest blogs →
Web Development → Consultancy → Speaking → Footer (satu blok + wordmark raksasa).
About: Header → "About Oakhaven Studio West" + paragraf pertama → "What I do" → "Selected talks" →
"Selected writing" → Footer. Archive: Header → "ALL WORK" (tanpa paragraf intro) →
grid 10 proyek → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Tautan nav: About /about/, Archive /archive/, Speaking /speaking/, Blogs /blogs/,
Contact /contact/, plus home /. Bentuk logo/wordmark header TIDAK tercatat — tautan teks
"Oakhaven Studio West" ke home adalah pendekatan minimal.

### Hero
Ilustrasi animasi: mobil di lanskap merah yang distilisasi, mobil/karakter animasi
(pengganti SVG + animasi lembut sebagai pendekatan).
Heading: "Cyd". Subhead: "I build joyful experiences for the web".
Ketersediaan: "✦ Available November 2026".
Paragraf intro: "I'm a creative developer & teacher from Amsterdam. I use the web as a canvas to build experiences that feel less like products, and more like places to visit."
TIDAK ADA tombol di hero.

### Daftar work (homepage) — urutan mengikuti Fase 0
1. "Club NAR" — 2026 — Dev / GSAP / Motion — /work/club-nar/
2. "Rotgans Media House" — 2026 — Dev / Motion — /work/rotgans-media-house/
— Baris intro Speaking (setelah baris ke-2): "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap." Tautan: "Speaking".
3. "De Visdeurbel" — 2025 — Dev / GSAP / Motion — /work/de-visdeurbel/
4. "Sophie Zwartkruis" — 2024 — tag TIDAK tercatat
5. "BROED" — 2024 — Dev / GSAP / Motion / Three.JS — /work/broed/
6. "Ride Out Amsterdam" — 2024 — tag TIDAK tercatat
7. "The KOTAVERSE" — 2024 — Dev / GSAP / Three.JS — /work/the-kotaverse/
8. "Studio Sallali" — 2023 — Dev / GSAP / Motion — /work/studio-sallali/
9. "Talpa Studios" — 2022 — tag TIDAK tercatat
10. "Studio MOAN" — 2021 — tag TIDAK tercatat
Nama tampil huruf kapital semua (kemungkinan text-transform CSS atas nama campuran).
KONFLIK: catatan Tole mengurutkan Rotgans dulu, lalu Club NAR, De Visdeurbel, Studio Sallali,
BROED, The KOTAVERSE, dan hanya menampilkan 6 proyek — build mengikuti Fase 0 (10 proyek).

### Latest blogs
Heading: "Latest blogs". Satu item: "October 12, 2026", "CSS New features",
"My picks for interop 2027". Jangan tambah posting lain.

### Web Development
Marquee (verbatim): "Service Available November 2026 Creative development front-end development"
Ilustrasi SVG abstrak (Group-151) — pengganti.
Copy: "I build *creative* and *accessible* websites from scratch, completely tailored to your design. Whether you need me to build your entire website, or only a part of it, I can work in any (modern) frontend stack and with- and without a team. I make sure your website is accessible, performant and easy to use."
Tidak ada tautan di blok ini.

### Consultancy
Marquee (verbatim): "Service Web Development Accessibility Animation GSAP Three.js Modernizing native tech stacks (New) CSS techniques"
Ilustrasi SVG abstrak (Group-158) — pengganti.
Copy: "Not sure how to introduce new techniques without disrupting your workflow or overwhelming your team? I help companies adopt modern front-end practices in accessibility, motion, and creative development overall. Starting with a practical audit and continuing through implementation, talks, and workshops."
Tautan: "Contact me".

### Speaking
Marquee (verbatim): "Conferences Meetups Workshops Company talks"
Ilustrasi SVG abstrak (Group-156) — pengganti.
Copy: "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap. My talks are often about motion and interaction, but accessibility is also an essential topic."
Tautan: "Learn more".

### Footer (semua halaman)
Satu blok, tanpa heading kolom. "Have a project in mind?" + tombol "Copy email" +
"hello@oakhavenstudiowest.example" + nav (About, Archive, Blogs, Speaking, Contact) + sosial
(Github, Codepen, Bluesky, Mastodon, Instagram, LinkedIn, RSS) + wordmark raksasa
"Oakhaven Studio West". Baris copyright TIDAK tercatat (jangan dibuat).

### About
Heading: "About Oakhaven Studio West".
Paragraf pertama: "Hi, I'm Cyd — creative developer and teacher from Amsterdam. I build joyful experiences for the web. I believe the web should be a place to play, experiment and explore — so I use code as a creative material to build sites that are full of charm and personality."
"What I do" — isi TIDAK tercatat (penanda).
"Selected talks":
- "The Creative Developer: Turning Code into Craft (2025)" — Web Directions
- "How To Train Your Dragon: Navigating the Hype of AI Coding (2025)" — CSS Day
- "A Field Guide to Your First Website (2025)" — JSWorld
"Selected writing" — isi TIDAK tercatat (penanda).

### Archive
Heading: "ALL WORK" — TANPA paragraf intro — dengan kotak animasi kecil berikon pixel.
Grid 10 proyek (urutan Fase 0, sama dengan daftar work homepage), tag format
"YEAR / DEV / GSAP / MOTION" (huruf kapital semua). Untuk Sophie Zwartkruis,
Ride Out Amsterdam, Talpa Studios, Studio MOAN: hanya tahun + penanda "[tags not recorded]".
Thumbnail: blok warna pengganti.

## 8. KOMPONEN & INTERAKSI
- Baris work: tautan ke /work/<slug>/.
- Marquee: tiga garis loop yang bergerak pelan; duplikat loop aria-hidden; jeda saat
  `prefers-reduced-motion`.
- Tombol "Copy email": menyalin hello@oakhavenstudiowest.example (perilaku klik rinci tidak tercatat).
- Ilustrasi hero beranimasi: pendekatan gerak lembut; gerak persis tidak tercatat.
- Kotak animasi kecil berikon pixel di heading Archive: pendekatan denyut kecil.
- Ilustrasi SVG service: abstrak; gerak GSAP persis tidak tercatat — tampil statis.
- Filter/sort/pencarian, pagination, "load more": tidak ada yang tercatat.
- Cacat aksesibilitas yang dilaporkan catatan Tole (tidak diverifikasi ulang): garis marquee
  terulang 3× di DOM dan dapat dibaca 3× oleh screen reader. Ini cacat SITUS ASLI —
  pertahankan loop visual yang sama; JANGAN "memperbaiki" desainnya.
- Perbaikan audit format lama Tole (tambah deskripsi per proyek, tampilkan minimal tiga
  blog post, bangun hero dari deskripsi galeri Lapa) SENGAJA tidak diterapkan — aturan Moy.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 10 gerakan. Belum teramati: 2 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Heading peran bersiklus | auto | Heading peran berganti sekitar tiap 5 detik: "Freelance Developer" → "Conference Speaker" → "Consultant" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 2 | Kartu service "WEB DEVELOPMENT" flip saat klik | klik | Kartu merah flip ke wajah krem berisi "I build creative and accessible websites from scratch, completely tailored to your design. Whether you need me to build your entire website, or only a part of it, I can work in any (modern) frontend stack and with - and without a team. I make sure your website is accessible, performant and easy to use." dengan ikon reset merah kecil; "CONSULTANCY" dan "SPEAKING" tetap merah dan collapsed | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 3 | Nav atas pinned saat scroll | scroll | Nav atas tetap pinned dengan underline merah; hero scroll pergi | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 4 | Scroll reveal kartu work, blog, service | scroll | Kartu work ("ROTGANS MEDIA HOUSE", "CLUB NAR"), blog dan kartu service muncul normal saat scroll; tanpa scroll-jacking atau parallax | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 5 | Nama raksasa "Oakhaven Studio West" statis saat rest | auto (rest) | Nama raksasa TIDAK bergerak antar screenshot 5 detik — bukan marquee autoplay saat rest; tanpa video, counter, atau gerakan kontinu lain saat rest (selain siklus heading peran) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 6 | Load langsung tanpa preloader/counter | load | Halaman langsung tampil tanpa preloader/counter; portrait selesai termuat beberapa detik setelah teks | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 7 | Hover "ALL WORK" tanpa perubahan terlihat | hover | "ALL WORK" tidak menunjukkan perubahan terlihat saat hover | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 34) |
| 8 | Ilustrasi hero beranimasi (mobil di lanskap merah) | auto | Mobil/karakter bergerak di lanskap merah yang distilisasi; animasi persis tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Marquee tiga garis service berloop pelan | auto | Tiga garis marquee (mis. "Service Web Development Accessibility Animation GSAP Three.js…") berulang sebagai loop yang bergerak pelan | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Kotak animasi kecil berikon pixel di heading Archive | auto | Kotak kecil berikon pixel beranimasi di heading "ALL WORK"; bentuk/isi ikon tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Gerak GSAP pada ilustrasi service (SVG) | scroll | Ilustrasi SVG service bergerak dengan gerak halus gaya GSAP | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati ilustrasi service saat scroll/hover, catat gerak dan durasinya |
| 12 | Hover state baris work / tautan | hover | Baris work dan tautan berubah halus saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap baris work, catat perubahan visualnya (hover "ALL WORK" sudah teramati tanpa perubahan, baris work sendiri belum diuji) |


## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu → halaman
terkait; baris work → /work/<slug>/ (tidak dibangun pada pass ini); "Copy email" →
menyalin hello@oakhavenstudiowest.example; "Contact me" → Contact; "Learn more" → Speaking
(keduanya tidak dibangun pada pass ini).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Elemen paling berisiko: baris work, garis marquee, wordmark raksasa footer.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero; tidak ada deskripsi per proyek; tidak ada blog post tambahan;
tidak ada video, audio, peta, penampil 3D, atau embed; tidak ada pengalih bahasa; tidak ada
toggle gelap/terang; tidak ada form, kolom pencarian, keranjang, checkout, popup, modal,
banner cookie, newsletter, testimonial, atau login. Halaman Speaking, Blogs, Contact, dan
/work/* tidak dibangun pada pass ini.

## 12. YANG BELUM PASTI
- KONFLIK KONTEN BASI (observasi live 23 Nov 2026, batch 34): "NEXT SPEAKING EVENT: 13 NOVEMBER 2026 FFCONF" — 13 November 2026 adalah 10 hari sebelum tanggal observasi (23 Nov 2026), jadi label "NEXT" sudah basi; salin apa adanya, jangan "perbaiki" tanggalnya. "Available November 2026" cocok dengan bulan berjalan.
- KONFLIK URUTAN WORK LIST: Tole (fetch) vs Fase 0 (browser live) — build mengikuti Fase 0.
- KONFLIK JUMLAH PROYEK: fetch Tole 6 proyek vs Fase 0 10 proyek — build mengikuti Fase 0.
- Penempatan baris intro Speaking (setelah Club NAR vs setelah baris ke-2) — perlu cek ulang live.
- Tag + URL proyek untuk Sophie Zwartkruis, Ride Out Amsterdam, Talpa Studios, Studio MOAN — tidak tercatat.
- Isi Speaking, Blogs, Contact, /work/* — tidak tercatat; tidak dibangun pada pass ini.
- Isi "What I do" dan "Selected writing" di About; paragraf About di luar paragraf pertama — tidak tercatat.
- Bentuk logo/wordmark header; posisi relatif elemen hero; detail + gerak ilustrasi hero;
  isi ilustrasi service (Group-151/158/156) + gerak GSAP-nya; bentuk ikon pixel Archive — tidak tercatat rinci.
- Semua hex: PERKIRAAN VISUAL dari deskripsi Fase 0 — bukan nilai stylesheet. Tidak ada
  nama font yang terverifikasi.
- Perilaku header saat scroll; perilaku klik "Copy email"; hover state baris work — tidak tercatat rinci.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Judul halaman (title tag), radius sudut, bayangan, garis pemisah, lebar container — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- 2025 vs SAAT INI: Lapa mengkurasi Januari 2025; live site berubah (work 2026, blog Oktober 2026);
  replika mengikuti live site 22 Nov 2026.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai pengganti, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: cyd-stumpel/index.html (hero + work list + Latest blogs + 3 service + footer).
- About: cyd-stumpel/about.html (heading + paragraf pertama + "What I do" [penanda] +
  "Selected talks" + "Selected writing" [penanda] + footer).
- Archive: cyd-stumpel/archive.html (heading "ALL WORK" + grid 10 proyek + footer).
- Speaking, Blogs, Contact, /work/*: TIDAK dibangun pada pass ini (isi tidak tercatat);
  tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Gambar berhak cipta: pakai pengganti SVG/blok warna yang paling mirip, catat sebagai
  perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-cyd-stumpel-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-cyd-stumpel-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-cyd-stumpel-final.md` — file ini.
4. Replika hasil build: `cyd-stumpel/index.html`, `cyd-stumpel/about.html`,
   `cyd-stumpel/archive.html`.
