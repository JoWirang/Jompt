# SPESIFIKASI REPLIKA — Oakhaven Studio West (oakhavenstudiowest.example)
# URL: https://oakhavenstudiowest.example
# JENIS SITUS: Portfolio (creative developer / motion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser)
# Catatan: TIDAK ADA nilai hex atau nama font yang terverifikasi dari sumber mana pun.
# Catatan Fase 1 Tole menyatakan eksplisit "no hex codes or font names are published — colours
# and type are described, never invented". Fase 0 hanya mencatat tema terang (latar krem/off-white,
# tipe ungu/biru) secara deskriptif. Semua hex di bawah ini adalah PERKIRAAN VISUAL dari
# deskripsi tersebut, ditandai sebagai perkiraan di tiap tempat muncul — bukan nilai stylesheet.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/23-cyd-stumpel/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch3-2026-11-22.md (Fase 0, bagian situs 3).
# PENTING: entri galeri Lapa Ninja mengkurasi situs ini per Januari 2025, tapi live site sudah
# berubah sejak itu (kini menampilkan work 2026 — Rotgans Media House, Club NAR — dan blog
# bertanggal 12 Oktober 2026). Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026),
# bukan snapshot Januari 2025. Perbedaan 2025-vs-saat-ini dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Oakhaven Studio West
- URL: https://oakhavenstudiowest.example
- JENIS SITUS: Portfolio — creative developer / motion (freelance creative developer & teacher, Amsterdam).
- Deskripsi galeri Lapa Ninja (bukan copy situs — jangan dipakai sebagai teks situs): "I'm a parttime teacher and an award winning freelance creative developer with a love of motion and animation." Dipublikasikan Lapa Ninja 2025-01-14 (Lapa Inspiration #11).
- Teknologi (menurut catatan Tole): WordPress (wp-content uploads), GSAP, Three.js.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:34 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage, About, dan Archive di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://oakhavenstudiowest.example
- Nav utama (terverifikasi di Fase 0, browser — urutan seperti tercantum): About (/about/), Archive (/archive/), Speaking (/speaking/), Blogs (/blogs/), Contact (/contact/), plus home (/).
- Nav footer (terverifikasi di Fase 0 — urutan seperti tercantum, Blogs sebelum Speaking): About, Archive, Blogs, Speaking, Contact.
- Halaman proyek: satu halaman per proyek di bawah /work/ (terverifikasi di catatan Tole, URL lengkap di section 7.3): /work/rotgans-media-house/, /work/club-nar/, /work/de-visdeurbel/, /work/studio-sallali/, /work/broed/, /work/the-kotaverse/. URL proyek Sophie Zwartkruis, Ride Out Amsterdam, Talpa Studios, Studio MOAN tidak tercatat — lihat section 12.
- Halaman login/paywall: tidak ada. Tanpa login/paywall (terverifikasi Fase 0).
- Urutan replikasi (per tugas): Home, About, Archive dulu. Halaman Speaking, Blogs, Contact, dan halaman proyek /work/ TIDAK dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Sifat konten: sebagian besar konten teks/gambar STATIS; hero memakai ilustrasi animasi/mirip video (mobil di lanskap merah yang distilisasi, mobil/karakter animasi); heading Archive punya kotak animasi kecil dengan ikon pixel. Tidak ada audio, peta, atau 3D yang teramati. Bahasa: Inggris saja (situs bernama Belanda, konten berbahasa Inggris). Tema terang — latar krem/off-white, tipe ungu/biru; tidak ada toggle gelap/terang yang teramati.

## 3. PALET WARNA (SEMUA hex di bawah ini PERKIRAAN VISUAL — bukan nilai stylesheet)
- Latar: krem/off-white — perkiraan visual #f6f1e7 (dari deskripsi Fase 0 "latar krem/off-white").
- Teks utama: ungu/biru gelap — perkiraan visual #352a6e (dari deskripsi Fase 0 "tipe ungu/biru").
- Teks sekunder: ungu/biru yang sama dengan opasitas lebih rendah — perkiraan visual, bukan nilai terukur.
- Aksen: merah pada ilustrasi hero (lanskap merah yang distilisasi) — perkiraan visual #d9503c; dipakai HANYA di dalam ilustrasi hero, bukan sebagai warna chrome/aksen situs.
- Tidak ada warna aksen lain yang terverifikasi. Tidak ada hex yang dipublikasikan situs atau tercatat di sumber mana pun — jangan klaim nilai di atas sebagai nilai asli.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan atau tercatat di sumber mana pun — jangan karang nama font.
- Karakter yang teramati dari teks: sans-serif yang polos, ramah, dan langsung — kalimat pendek, orang pertama, tanpa dekorasi.
- Label section kecil huruf kapital semua ("Latest blogs", "Web Development", "Consultancy", "Speaking" — seperti tercatat di catatan Tole; "ALL WORK" di Archive).
- Satu-satunya flourish tipografi yang terlihat di teks: penekanan italic pada kata *creative* dan *accessible* (di copy Web Development) dan pada kata *should* (di kalimat intro Speaking).
- Berat font: tidak tercatat — jangan ditebak; replika memakai berat regular/medium yang netral dan TIDAK extra-bold.
- Radius sudut, bayangan, garis pemisah: tidak tercatat di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Tema terang, satu kolom terpusat dengan ritme vertikal yang lega; daftar work berupa baris-baris teks (nama + tahun + tag) yang masing-masing berupa tautan ke halaman proyeknya.
- Tiga blok service mengikuti pola berulang yang sama: garis marquee → ilustrasi SVG abstrak → paragraf (plus tautan di dua blok).
- Archive berupa grid kartu proyek (10 proyek) dengan tag.
- Lebar maksimum container, padding sisi, jarak antar-section: tidak tercatat di kedua sumber — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo home + About, Archive, Speaking, Blogs, Contact)
2. Hero — ilustrasi animasi (mobil di lanskap merah) + heading "Cyd" + subhead + catatan ketersediaan + paragraf intro
3. Daftar work (10 baris; baris intro Speaking di antara baris ke-2 dan ke-3 — lihat section 12 soal konflik urutan)
4. Latest blogs
5. Web Development (service)
6. Consultancy (service)
7. Speaking (service)
8. Footer — satu blok ("Have a project in mind?" + "Copy email" / hello@oakhavenstudiowest.example + nav + sosial + wordmark raksasa "Oakhaven Studio West")

About (/about/) — atas ke bawah:
1. Header / nav (sama)
2. Heading "About Oakhaven Studio West" + paragraf pertama (verbatim, section 7.9)
3. Section "What I do" (isi tidak tercatat — penanda)
4. Section "Selected talks" (3 talks, section 7.11)
5. Section "Selected writing" (isi tidak tercatat — penanda)
6. Footer (sama)

Archive (/archive/) — atas ke bawah:
1. Header / nav (sama)
2. Heading "ALL WORK" (dengan kotak animasi kecil berikon pixel) — TANPA paragraf intro
3. Grid 10 proyek dengan tag
4. Footer (sama)

Halaman lain (Speaking, Blogs, Contact, /work/*): isi tidak tercatat; tidak dibangun pada pass ini — lihat section 12.

## 7. PER SECTION
### 7.1 Header / nav
- Tautan nav (urutan tercantum Fase 0): About (/about/), Archive (/archive/), Speaking (/speaking/), Blogs (/blogs/), Contact (/contact/), plus home (/).
- Bentuk logo/wordmark di header TIDAK tercatat di kedua sumber — lihat section 12. Di replika dipakai tautan teks "Oakhaven Studio West" ke home sebagai pendekatan minimal, ditandai sebagai pendekatan.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang, tombol CTA di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.2 Hero (homepage)
- Ilustrasi animasi/mirip video: mobil di lanskap merah yang distilisasi, mobil/karakter animasi. Detail ilustrasi di luar deskripsi ini TIDAK tercatat — replika memakai ilustrasi pengganti (SVG: mobil di lanskap merah) dengan animasi lembut sebagai pendekatan, dicatat sebagai perbedaan di laporan verifikasi.
- Heading (verbatim): "Cyd"
- Subhead (verbatim): "I build joyful experiences for the web"
- Catatan ketersediaan (verbatim): "✦ Available November 2026"
- Paragraf intro (verbatim): "I'm a creative developer & teacher from Amsterdam. I use the web as a canvas to build experiences that feel less like products, and more like places to visit."
- TIDAK ADA tombol di hero — tidak ada tombol CTA di bawah paragraf intro.
- Posisi relatif keempat elemen teks hero (heading, subhead, ketersediaan, paragraf) dan ilustrasi TIDAK tercatat rinci — urutan di atas mengikuti urutan tercantum di Fase 0; lihat section 12.

### 7.3 Daftar work (homepage)
- Pola tiap baris: nama proyek + tahun + tag (Dev, GSAP, Motion, Three.JS). Tiap baris adalah tautan ke halaman proyeknya (/work/<slug>/).
- Urutan baris MENGIKUTI FASE 0 (observasi browser live, paling baru) — KONFLIK dengan urutan fetch Tole, lihat section 12:
  1. "Club NAR" — 2026 — Dev, GSAP, Motion — /work/club-nar/
  2. "Rotgans Media House" — 2026 — Dev, Motion — /work/rotgans-media-house/
  3. "De Visdeurbel" — 2025 — Dev, GSAP, Motion — /work/de-visdeurbel/
  4. "Sophie Zwartkruis" — 2024 — tag TIDAK tercatat (hanya tahun dari Fase 0)
  5. "BROED" — 2024 — Dev, GSAP, Motion, Three.JS — /work/broed/
  6. "Ride Out Amsterdam" — 2024 — tag TIDAK tercatat (hanya tahun dari Fase 0)
  7. "The KOTAVERSE" — 2024 — Dev, GSAP, Three.JS — /work/the-kotaverse/
  8. "Studio Sallali" — 2023 — Dev, GSAP, Motion — /work/studio-sallali/
  9. "Talpa Studios" — 2022 — tag TIDAK tercatat (hanya tahun dari Fase 0)
  10. "Studio MOAN" — 2021 — tag TIDAK tercatat (hanya tahun dari Fase 0)
- Nama ditampilkan huruf kapital semua di daftar Fase 0 ("CLUB NAR 2026", "ROTGANS MEDIA HOUSE 2026", dst.) — kemungkinan text-transform CSS atas nama campuran seperti tercatat di catatan Tole ("Club NAR", "Rotgans Media House"). Replika memakai teks sumber campuran dengan uppercase via CSS, dicatat di section 12.
- Baris intro Speaking (verbatim, dengan *should* italic): "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap." Tautan: "Speaking".
  - Penempatan: catatan Tole menempatkannya setelah proyek ke-2 dalam urutan fetch-nya (setelah Club NAR, sebelum De Visdeurbel). Dalam urutan Fase 0, posisi yang sama adalah setelah baris ke-2 (Rotgans Media House), sebelum De Visdeurbel. Replika menempatkannya di sana; konflik urutan dicatat di section 12.
- Catatan Tole menyebut daftar work yang ter-fetch hanya 6 proyek (Sophie Zwartkruis, Ride Out Amsterdam, Talpa Studios, Studio MOAN tidak muncul di text fetch) — Fase 0 mengamati 10 proyek live. Build mengikuti Fase 0 (10 proyek).

### 7.4 Latest blogs (homepage)
- Heading (verbatim): "Latest blogs"
- Satu item terlihat (verbatim): tanggal "October 12, 2026", kategori "CSS New features", judul "My picks for interop 2027".
- Jumlah item lain / kedalaman section TIDAK tercatat — hanya satu item yang dibangun; jangan tambah posting lain (lihat section 11).

### 7.5 Web Development (service, homepage)
- Garis marquee (verbatim, berulang 3× di DOM sebagai loop marquee): "Service Available November 2026 Creative development front-end development"
- Ilustrasi SVG abstrak (Group-151 menurut catatan Tole) — isi ilustrasi TIDAK tercatat rinci; replika memakai ilustrasi SVG abstrak pengganti, dicatat sebagai perbedaan.
- Paragraf (verbatim, dengan *creative* dan *accessible* italic): "I build *creative* and *accessible* websites from scratch, completely tailored to your design. Whether you need me to build your entire website, or only a part of it, I can work in any (modern) frontend stack and with- and without a team. I make sure your website is accessible, performant and easy to use."
- Tautan di blok ini: TIDAK tercatat — tidak ada tautan yang dibangun di blok ini.
- Catatan Tole: baris ketersediaan "Service Available November 2026" diulang di dalam section ini.

### 7.6 Consultancy (service, homepage)
- Garis marquee (verbatim, berulang 3× di DOM sebagai loop marquee): "Service Web Development Accessibility Animation GSAP Three.js Modernizing native tech stacks (New) CSS techniques"
- Ilustrasi SVG abstrak (Group-158 menurut catatan Tole) — isi ilustrasi TIDAK tercatat rinci; replika memakai ilustrasi SVG abstrak pengganti, dicatat sebagai perbedaan.
- Paragraf (verbatim): "Not sure how to introduce new techniques without disrupting your workflow or overwhelming your team? I help companies adopt modern front-end practices in accessibility, motion, and creative development overall. Starting with a practical audit and continuing through implementation, talks, and workshops."
- Tautan (verbatim): "Contact me"

### 7.7 Speaking (service, homepage)
- Garis marquee (verbatim, berulang 3× di DOM sebagai loop marquee): "Conferences Meetups Workshops Company talks"
- Ilustrasi SVG abstrak (Group-156 menurut catatan Tole) — isi ilustrasi TIDAK tercatat rinci; replika memakai ilustrasi SVG abstrak pengganti, dicatat sebagai perbedaan.
- Paragraf (verbatim, dengan *should* italic): "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap. My talks are often about motion and interaction, but accessibility is also an essential topic."
- Tautan (verbatim): "Learn more"

### 7.8 Footer (semua halaman)
- Satu blok, tanpa heading kolom.
- Baris (verbatim): "Have a project in mind?"
- Tombol/salinan (verbatim): "Copy email" — email: "hello@oakhavenstudiowest.example"
- Tautan nav (urutan tercantum Fase 0): About, Archive, Blogs, Speaking, Contact.
- Sosial (verbatim, urutan tercantum Fase 0): Github, Codepen, Bluesky, Mastodon, Instagram, LinkedIn, RSS.
- Wordmark raksasa (verbatim): "Oakhaven Studio West"
- Baris copyright / baris bawah footer: TIDAK tercatat di kedua sumber — tidak dibangun.
- Tidak ada testimonial/quote yang teramati di situs ini.

### 7.9 About — heading + paragraf pertama
- Heading (verbatim): "About Oakhaven Studio West"
- Paragraf pertama (verbatim): "Hi, I'm Cyd — creative developer and teacher from Amsterdam. I build joyful experiences for the web. I believe the web should be a place to play, experiment and explore — so I use code as a creative material to build sites that are full of charm and personality."
- Paragraf lanjutan di halaman About TIDAK tercatat — lihat section 12.

### 7.10 About — "What I do"
- Section bernama seperti teramati di Fase 0. Isi TIDAK tercatat — penanda di replika, jangan dikarang.

### 7.11 About — "Selected talks"
- Section bernama seperti teramati di Fase 0. Tiga talk tercatat (verbatim, dengan event):
  1. "The Creative Developer: Turning Code into Craft (2025)" — Web Directions
  2. "How To Train Your Dragon: Navigating the Hype of AI Coding (2025)" — CSS Day
  3. "A Field Guide to Your First Website (2025)" — JSWorld
- Talk lain / tautan / deskripsi tambahan TIDAK tercatat — lihat section 12.

### 7.12 About — "Selected writing"
- Section bernama seperti teramati di Fase 0. Isi TIDAK tercatat — penanda di replika, jangan dikarang.

### 7.13 Archive — "ALL WORK"
- Heading (verbatim): "ALL WORK"
- TANPA paragraf intro (terverifikasi Fase 0).
- Heading punya kotak animasi kecil dengan ikon pixel (terverifikasi Fase 0) — bentuk/isi ikon TIDAK tercatat rinci; replika memakai kotak kecil berikon pixel sebagai pendekatan, dicatat sebagai perbedaan.
- Grid 10 proyek (urutan tercantum Fase 0): Club NAR, Rotgans Media House, De Visdeurbel, Sophie Zwartkruis, BROED, Ride Out Amsterdam, The KOTAVERSE, Studio Sallali, Talpa Studios, Studio MOAN.
- Tiap kartu diberi tag dengan format seperti contoh tercatat: "2026 / DEV / GSAP / MOTION" (tahun / tag, dipisah " / ", huruf kapital semua).
- Tag per proyek mengikuti daftar di section 7.3 (tag yang tercatat dari catatan Tole); untuk Sophie Zwartkruis, Ride Out Amsterdam, Talpa Studios, Studio MOAN hanya tahun yang tercatat — kartu menampilkan tahun + penanda "[tags not recorded]".
- Thumbnail/gambar tiap kartu TIDAK tercatat — replika memakai blok warna pengganti, dicatat sebagai perbedaan.
- Urutan grid Archive vs urutan daftar work homepage: SAMA (urutan Fase 0) menurut catatan Fase 0.

## 8. KOMPONEN & INTERAKSI
- Baris work: tautan (nama + tahun + tag chips) ke halaman proyek /work/<slug>/.
- Marquee: tiga garis marquee di blok service — teks berulang sebagai loop yang bergerak pelan. Tiap garis terulang 3× di DOM situs asli (loop marquee). Di replika, loop visual yang sama dibangun dengan CSS animation; duplikat loop ditandai aria-hidden dan marquee dijeda saat `prefers-reduced-motion` — ini mempertahankan hasil visual yang sama, bukan "perbaikan" desain.
- Tombol "Copy email" di footer: labelnya menyiratkan aksi menyalin alamat email; replika mengimplementasikannya sebagai salin-ke-clipboard atas "hello@oakhavenstudiowest.example". Perilaku klik persisnya TIDAK tercatat rinci — lihat section 12.
- Ilustrasi hero beranimasi: mobil/karakter bergerak di lanskap merah — animasi persisnya TIDAK tercatat rinci; replika memakai animasi lembut (pendekatan) — gerak mobil mengambang/berjalan pelan — dan mencatatnya sebagai perbedaan. Jangan bekukan animasi menjadi gambar statis; jangan pula mengarang gerakan spesifik yang tidak teramati.
- Kotak animasi kecil berikon pixel di heading Archive: animasi persisnya TIDAK tercatat; replika memakai denyut/gerak kecil sebagai pendekatan.
- Ilustrasi SVG service (Group-151, Group-158, Group-156): abstrak; gerak GSAP persisnya TIDAK tercatat — replika menampilkan ilustrasi statis dengan reveal lembut saat scroll (pendekatan).
- Hover state baris work / tautan: TIDAK tercatat rinci — replika memakai perubahan warna latar/underline yang netral (pendekatan).
- Filter/sort/pencarian: tidak ada yang tercatat. Pagination / "load more" / infinite scroll: tidak ada yang tercatat.
- State komponen: empty/no-data state, loading state, error state, hover/aktif sistematis — TIDAK tercatat di kedua sumber.
- Cacat aksesibilitas yang DILAPORKAN catatan Tole (tidak diverifikasi ulang di sini): garis marquee yang terulang 3× di DOM dapat dibaca 3× oleh screen reader. Ini cacat SITUS ASLI — replika mempertahankan loop visual yang sama (dengan duplikat aria-hidden, yang tidak mengubah hasil visual) dan TIDAK "memperbaiki" desainnya.
- Perbaikan audit format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" / "ROBUSTNESS" di generation prompt-nya) — MENAMBAH satu baris deskripsi per proyek, menampilkan minimal tiga blog post, dan membangun hero dari deskripsi galeri Lapa ("parttime teacher…") — adalah instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan deskripsi proyek, TIDAK menambah blog post, dan TIDAK memakai deskripsi Lapa sebagai copy hero (hero mengikuti Fase 0). Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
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

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik baris work → halaman proyek /work/<slug>/ (tidak dibangun pada pass ini); klik "Copy email" → menyalin hello@oakhavenstudiowest.example (perilaku klik tidak tercatat rinci); klik "Contact me" → halaman Contact (tidak dibangun pada pass ini); klik "Learn more" → halaman Speaking (tidak dibangun pada pass ini).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Elemen paling berisiko di layar kecil (tidak terverifikasi): baris work (nama + tahun + tag), tiga garis marquee, dan wordmark raksasa footer "Oakhaven Studio West".

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (hanya teks + ilustrasi).
- Tidak ada deskripsi per proyek di daftar work — hanya nama, tahun, dan tag. (Rekomendasi audit lama Tole untuk menambah deskripsi SENGAJA tidak diterapkan.)
- Tidak ada blog post tambahan di "Latest blogs" selain satu item yang tercatat ("My picks for interop 2027").
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang se-situs (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di situs ini.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada testimonial/quote yang teramati.
- Tidak ada halaman login/paywall; aplikasi di balik login tidak ada.
- Halaman Speaking, Blogs, Contact, dan halaman proyek /work/* tidak dibangun pada pass ini (isi tidak tercatat).

## 12. YANG BELUM PASTI
- KONFLIK KONTEN BASI (observasi live 23 Nov 2026, batch 34): "NEXT SPEAKING EVENT: 13 NOVEMBER 2026 FFCONF" — 13 November 2026 adalah 10 hari sebelum tanggal observasi (23 Nov 2026), jadi label "NEXT" sudah basi; salin apa adanya, jangan "perbaiki" tanggalnya. "Available November 2026" cocok dengan bulan berjalan.
- KONFLIK URUTAN WORK LIST: catatan Tole (text/DOM fetch) mengurutkan Rotgans Media House dulu, lalu Club NAR, lalu De Visdeurbel, Studio Sallali, BROED, The KOTAVERSE. Fase 0 (browser live, 22 Nov 21:20–21:34 WIB) mengurutkan Club NAR, Rotgans Media House, De Visdeurbel, Sophie Zwartkruis, BROED, Ride Out Amsterdam, The KOTAVERSE, Studio Sallali, Talpa Studios, Studio MOAN. Build mengikuti Fase 0 (observasi live langsung, paling baru). Kemungkinan urutan berubah seiring update situs, atau fetch Tole menangkap urutan DOM yang berbeda dari urutan visual; perlu cek ulang live.
- KONFLIK JUMLAH PROYEK: fetch Tole hanya menampilkan 6 proyek; Fase 0 mengamati 10 proyek. Build mengikuti Fase 0 (10 proyek).
- Penempatan baris intro Speaking: Tole menempatkannya setelah proyek ke-2 dalam urutan fetch-nya; dalam urutan Fase 0 posisi yang sama adalah setelah baris ke-2 (Rotgans Media House). Penempatan relatif terhadap nama proyek (setelah Club NAR) vs terhadap posisi (setelah baris ke-2) TIDAK bisa dibedakan dari sumber yang ada; perlu cek ulang live.
- Tag untuk Sophie Zwartkruis (2024), Ride Out Amsterdam (2024), Talpa Studios (2022), Studio MOAN (2021) TIDAK tercatat — hanya tahun yang diketahui.
- URL halaman proyek untuk keempat proyek di atas TIDAK tercatat.
- Isi halaman Speaking (/speaking/), Blogs (/blogs/), Contact (/contact/), dan halaman proyek /work/* TIDAK tercatat — tidak dibangun pada pass ini.
- Isi section "What I do" dan "Selected writing" di About TIDAK tercatat; paragraf About di luar paragraf pertama TIDAK tercatat.
- Talk tambahan di "Selected talks" (di luar 3 yang tercatat), tautan, dan deskripsi talk TIDAK tercatat.
- Bentuk logo/wordmark header TIDAK tercatat; tautan teks "Oakhaven Studio West" di replika adalah pendekatan minimal.
- Posisi relatif elemen hero (ilustrasi vs heading "Cyd" vs subhead vs "✦ Available November 2026" vs paragraf intro) TIDAK tercatat rinci; urutan di spesifikasi ini mengikuti urutan tercantum Fase 0.
- Detail ilustrasi hero (bentuk mobil, karakter, komposisi lanskap merah) dan animasi persisnya TIDAK tercatat — replika memakai pengganti SVG.
- Isi ilustrasi SVG service (Group-151, Group-158, Group-156) dan gerak GSAP-nya TIDAK tercatat rinci.
- Bentuk/isi ikon pixel pada kotak animasi heading Archive TIDAK tercatat rinci.
- Semua nilai hex: PERKIRAAN VISUAL dari deskripsi Fase 0 ("krem/off-white", "ungu/biru", "lanskap merah") — bukan nilai stylesheet; tidak ada hex yang dipublikasikan situs.
- Tidak ada nama font yang terverifikasi dari sumber mana pun.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat.
- Perilaku klik "Copy email" TIDAK tercatat rinci (apakah ada konfirmasi visual, dsb.).
- Hover state baris work / tautan TIDAK tercatat rinci.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag), radius sudut, bayangan, garis pemisah, lebar container, padding sisi: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- 2025 vs SAAT INI: entri Lapa Ninja mengkurasi situs per Januari 2025; live site sudah berubah (work 2026, blog Oktober 2026). Spesifikasi dan build mengikuti live site 22 Nov 2026; deskripsi galeri Lapa ("parttime teacher and an award winning freelance creative developer…") adalah deskripsi galeri, bukan copy situs.
- Foto/gambar berhak cipta: ilustrasi hero, ilustrasi service, dan thumbnail proyek tidak bisa disalin mentah — replika memakai ilustrasi SVG pengganti dan blok warna, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026 (termasuk "✦ Available November 2026" dan "Service Available November 2026" — keduanya snapshot saat observasi, bukan status live).
