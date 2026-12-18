# SPESIFIKASI REPLIKA — Sora Takahashi One (soratakahashione.example)
# URL: https://soratakahashione.example
# JENIS SITUS: Portofolio (freelance creative director & designer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site).
# Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser, Lapa batch 2)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari screenshot
# Fase 0, bukan nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan
# situs ini atau galeri Lapa — warna dan tipe dideskripsikan, tidak dikarang.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/14-manuel-tocanne/prompt.md
# (catatan Fase 1 Tole) dan
# ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md bagian 4 (Fase 0).
# KONFLIK SUMBER: catatan Tole (text fetch) hanya melihat hero — daftar proyek,
# navigasi, footer, About, dan halaman proyek TIDAK terverifikasi di text fetch
# Tole; semua itu berasal dari Fase 0 (browser live). Build mengikuti FASE 0
# untuk semua yang hanya ada di Fase 0. Detail yang hanya ada di catatan Tole
# (mis. deskripsi galeri Lapa tentang Goodkin / Daydream 1830) ditandai sumbernya
# dan TIDAK dimasukkan ke build sebagai konten live — lihat section 12.

---

## 1. IDENTITAS
- Nama situs: Sora Takahashi One
- URL: https://soratakahashione.example
- JENIS SITUS: Portofolio — freelance creative director & designer (brand image, films, campaigns, digital experiences).
- Judul halaman (title tag, terverifikasi di text fetch Tole): "Sora Takahashi One — Creative director & Designer"
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) — fetch hanya mengembalikan hero, 6 baris teks; Fase 0 dari pembukaan homepage + /about + /works/chauvelle di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://soratakahashione.example — daftar Works (15 proyek) plus tampilan "Index" dan About.
- Halaman anak yang dikunjungi di Fase 0: /about dan /works/chauvelle (halaman proyek di bawah /works/<slug>).
- Halaman proyek lain (tidak dikunjungi, hanya namanya tercatat dari daftar Works homepage): /works/hublot, /works/la-roche-posay, /works/louis-vuitton, /works/patek-philippe, /works/vercel, /works/la-poste, /works/mcdonalds, /works/noma, /works/spotify, /works/aesop, /works/air-france, /works/saint-laurent, /works/apple, /works/loreal — SLUG halaman-halaman ini TIDAK tercatat (hanya nama proyeknya); jangan asumsikan slug persisnya — lihat section 12.
- Footer (label terverifikasi di Fase 0): kolom "Sitemap" (Works, Index, About); kolom "Socials" (Instagram, LinkedIn, Pinterest, Bluesky); kolom "Contacts" (E-mail).
- Halaman login/paywall: TIDAK ADA — tanpa login/paywall.
- Urutan replikasi (per Fase 0): homepage (Works), About, satu halaman proyek (Chauvelle). Pada pass ini yang dibangun: homepage + About + Chauvelle. Ke-14 halaman proyek lain TIDAK dibangun pada pass ini (isinya tidak tercatat).
- Sifat konten: konten portfolio STATIS; daftar proyek dengan gambar/video preview saat hover (media lambat ter-render di screenshot Fase 0). Tidak ada peta, audio, atau 3D yang terlihat. Bahasa: Inggris saja — tidak ada pemilih bahasa. Tema: TERANG (putih/abu), tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar: putih / putih hangat sangat terang — perkiraan visual #ffffff (area konten) dengan abu sangat terang #f4f4f4 / #efefef untuk area preview/placeholder.
- Teks utama: hitam pekat / near-black — perkiraan visual #111111.
- Teks sekunder / label kecil: abu — perkiraan visual #8a8a8a.
- Garis pemisah: abu terang, hairline — perkiraan visual #e5e5e5.
- Aksen warna: TIDAK ADA aksen warna yang teramati — antarmuka netral; warna hanya berasal dari gambar/video proyek.
- Tidak ada gradien di chrome situs; gradien hanya dipakai di replika sebagai stand-in gambar proyek (lihat laporan verifikasi).

## 4. TIPOGRAFI
- Satu keluarga sans-serif editorial/grotesque yang bersih di seluruh situs; TIDAK ADA nama font yang dipublikasikan situs atau galeri — jangan karang nama font.
- Hero H1: besar, restrained, dengan letter-spacing LEBAR yang teramati (text fetch Tole menampilkan kalimat hero dengan spasi antar huruf yang sangat lebar — "F r e e l a n c e c r e a t i v e d i r e c t o r …" — yaitu spaced-out, uppercase-feeling, editorial display treatment). Berat font: TIDAK TERCATAT — jangan dibuat extra-bold; pakai berat regular/medium.
- Judul halaman proyek (Chauvelle H1) dan H1 About: besar, restrained, gaya yang sama dengan hero.
- Nama proyek di daftar Works dan label (Sitemap / Socials / Contacts / Role / Credits / Awards): kecil, tenang, huruf kecil/kapital normal seperti tercatat.
- Tidak ada font mono yang teramati. Radius sudut: 0 (tidak ada sudut membulat yang teramati). Bayangan: tidak ada yang teramati.

## 5. LAYOUT UMUM
- Layout minimal, editorial, image-first: antarmuka adalah bingkai yang tenang; gambar/video proyek membawa warna dan isi.
- Homepage: hero statement full-width di atas, lalu daftar Works (15 proyek) sebagai daftar baris; tampilan "Index" sebagai tampilan alternatif daftar yang sama.
- Halaman proyek: H1 besar + subhead, lalu blok meta (Role / Credits / Awards), lalu visual proyek (gambar/video).
- Halaman About: H1 besar + paragraf.
- Footer: tiga kolom (Sitemap / Socials / Contacts).
- Lebar maksimum, padding sisi, dan jarak antar-section persis TIDAK tercatat di kedua sumber — lihat section 12; replika memakai margin/padding lega yang wajar untuk portfolio minimal dan mencatatnya sebagai pendekatan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header / navigasi (label persis TIDAK tercatat — lihat section 12; tautan yang terverifikasi ada: Works, Index, About, dari footer Sitemap)
2. Hero — H1 statement
3. Daftar Works — 15 proyek (Chauvelle, Hollet, La Roche-Paloma, Louvain Voss, Patrin Philippon, Vertexa, La Postale, Mckay's, Nomen, Soundly, Aesel, Air Valmont, Saint Lorien, Appleby, Lorevia)
4. Footer — Sitemap / Socials / Contacts

Halaman About (/about):
1. Header / navigasi
2. H1 About + paragraf pertama
3. Footer (sama dengan homepage)

Halaman proyek Chauvelle (/works/chauvelle):
1. Header / navigasi
2. H1 proyek + subhead
3. Meta: Role / Credits / Awards
4. Visual proyek (gambar/video — isi visual TIDAK tercatat rinci; media preview lambat ter-render di screenshot Fase 0)
5. Footer (sama dengan homepage)

## 7. PER SECTION
### 7.1 Header / navigasi
- Label menu header TIDAK tercatat di kedua sumber (text fetch Tole tidak mengembalikan label nav; Fase 0 tidak mencatat label header secara terpisah). Yang terverifikasi ada: tampilan "Works", tampilan "Index", dan "About" (dari catatan Fase 0 + footer Sitemap: Works, Index, About).
- Logo header: TIDAK tercatat bentuk/teksnya secara terpisah — nama situs "Sora Takahashi One" berasal dari title tag ("Sora Takahashi One — Creative director & Designer").
- Tidak ada: kolom pencarian, ikon keranjang/akun, tombol CTA, pengalih bahasa, toggle gelap/terang di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.2 Hero (homepage)
- H1 (verbatim, terverifikasi di KEDUA sumber — text fetch Tole dan Fase 0):
  "Freelance creative director and designer, working with leading brands across brand image, films, campaigns and digital experiences."
- Catatan Tole: kalimat ini muncul dua kali dalam text fetch (artefak duplikasi animasi/markup halaman) — SATU kalimat yang ditampilkan; jangan membangun duplikasi sebagai dua H1.
- Subhead hero: TIDAK ADA subhead yang tercatat — jangan ditambahkan.
- Tombol di hero: TIDAK ADA tombol/CTA yang teramati di hero — jangan ditambahkan.
- Tipe hero: besar, letter-spacing lebar (lihat section 4).

### 7.3 Daftar Works (homepage)
- Pola: daftar 15 proyek, tiap baris menampilkan nama proyek; saat hover, tampil preview gambar/video proyek (media lambat ter-render di screenshot Fase 0 — visual preview TIDAK terverifikasi isinya; jangan karang visual preview).
- Daftar proyek (verbatim, urutan seperti tercatat di Fase 0):
  1. Chauvelle
  2. Hollet
  3. La Roche-Paloma
  4. Louvain Voss
  5. Patrin Philippon
  6. Vertexa
  7. La Postale
  8. Mckay's
  9. Nomen
  10. Soundly
  11. Aesel
  12. Air Valmont
  13. Saint Lorien
  14. Appleby
  15. Lorevia
- Ejaan "Mckay's" seperti tercatat di Fase 0 — JANGAN "diperbaiki" menjadi "McKay's".
- Disiplin/tahun/kategori per proyek: TIDAK tercatat — jangan ditambahkan.
- Tampilan "Index": tampilan alternatif dari daftar yang sama; isi dan layout persisnya TIDAK tercatat — lihat section 12.

### 7.4 Halaman About (/about)
- H1 (verbatim, Fase 0):
  "I'm a multi-disciplinary creative, leading & crafting digital experiences, brandings, social strategies, films & campaigns. Working as a freelancer with studios & clients worldwide."
- Paragraf pertama (verbatim, Fase 0):
  "Hi, I'm Sora Takahashi One, a freelance creative director and designer based in Valmont, working worldwide."
- Paragraf/section lain di About: TIDAK tercatat — jangan ditambahkan.
- Deskripsi galeri Lapa (BUKAN konten live yang terverifikasi): "Creative director, designer and founder of a multi-award-winning creative agency Goodkin, and the forthcoming exclusive perfume brand Daydream 1830." — ini deskripsi galeri, bukan teks live yang teramati; TIDAK dimasukkan ke build sebagai konten About — lihat section 12.

### 7.5 Halaman proyek Chauvelle (/works/chauvelle)
- H1 (verbatim, Fase 0):
  "Chauvelle, Ballade N°12 at Vendelle. Get lost in more than 240 years of beauty and history, and discover the story of the High Jewelry Maison."
- Subhead (verbatim, Fase 0):
  "Discover this magnificent place through 360˚ views, untold stories, and a symphonic ballad by Chopin"
- Meta (verbatim, Fase 0):
  - Role: "Creative direction / Global concept / Film lead / Design"
  - Credits: "Maison Clos (Film), Chut on écoute (Sound + VO), 60FRAMES (Development), Goodkin (Agency)"
  - Awards: "Web Craft Award / Design Honors / Grand Luxury Award"
- Visual proyek (gambar/video/film 360˚): isi visual TIDAK tercatat rinci di kedua sumber; media lambat ter-render di screenshot Fase 0. Di replika diganti stand-in gradien/SVG dan dicatat sebagai perbedaan (lihat laporan verifikasi).
- Section lain di halaman Chauvelle (mis. deskripsi panjang, galeri tambahan, proyek berikutnya): TIDAK tercatat — jangan ditambahkan.

### 7.6 Footer (semua halaman)
- Tiga kolom (verbatim, Fase 0):
  - "Sitemap" — Works, Index, About
  - "Socials" — Instagram, LinkedIn, Pinterest, Bluesky
  - "Contacts" — E-mail
- Alamat e-mail persis: TIDAK tercatat — jangan dikarang; tautan "E-mail" di replika tidak mengarah ke alamat mana pun.
- URL sosial media persis: TIDAK tercatat — jangan dikarang.
- Baris copyright / tahun / kredit: TIDAK tercatat — jangan dibuat.
- Tanpa testimonial/quote di situs ini (terkonfirmasi Fase 0).

## 8. KOMPONEN & INTERAKSI
- Daftar Works: baris proyek; saat hover tampil preview gambar/video (model interaksi teramati: preview-on-hover). Isi visual preview TIDAK terverifikasi (media lambat ter-render di screenshot) — di replika preview diganti blok stand-in gradien/SVG; jangan karang visual preview.
- Tampilan Works / Index: dua tampilan daftar yang sama; cara beralih antar tampilan TIDAK tercatat rinci — di replika dibuat sebagai pengalih sederhana (Works = daftar dengan preview hover; Index = daftar ringkas nama yang sama) dan dicatat sebagai pendekatan (lihat laporan verifikasi).
- Tampilan "Index" adalah tampilan, BUKAN halaman terpisah — jangan dibangun sebagai halaman terpisah.
- Hero: statement statis dengan letter-spacing lebar; TIDAK ADA animasi scramble/glitch yang teramati. (Duplikasi kalimat di text fetch Tole adalah artefak markup/animasi, bukan dua kalimat.)
- Tidak ada: accordion, carousel, tab, filter/sort, pagination, "load more", form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter.
- State komponen (kosong/loading/error/hover/aktif): TIDAK tercatat sistematis di kedua sumber.
- Loader/preloader: TIDAK disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Konten homepage fade-in saat load | load | Tampilan pertama putih kosong hanya dengan nav "Sora Takahashi One / Works / Index / About"; konten memudar masuk dalam 5 detik pertama | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 2 | Tidak ada preloader | load | Tidak ada teks preloader, logo, atau counter saat load | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 3 | Marquee strip logo klien | kontinu | Strip logo klien bergerak lambat ke kiri; dalam 5 detik bergeser sekitar dua logo ("AIR VALMONT", "NINA RIVA", "DOLCE & GALLINI", "Searchly"… menjadi "DOLCE & GALLINI", "Searchly", "ZADEN & VOLTA", "Nixa"…) | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 4 | Thumbnail "Reel 17→25" berganti frame | kontinu | Thumbnail kanan bawah berganti frame (wajah, lalu poster hijau terang "ollective eport") | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 5 | Nav tidak pinned saat scroll | scroll | Nav TIDAK pinned — nav ikut scroll pergi dari layar | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 6 | Grid works staggered reveal saat scroll | scroll | Daftar works adalah grid gambar staggered dengan gambar di offset vertikal berbeda yang muncul saat scroll; tidak ada section pinned, parallax, atau scroll-jacking yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 7 | Hover baris work: nama hitam + preview tampil | hover | Hover baris work mengubah namanya jadi hitam (baris lain tetap abu) dan menampilkan gambar preview-nya — mis. "Chauvelle" menampilkan tiara di atas biru | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 8 | Navigasi ke halaman proyek Chauvelle dan kembali via "Close ×" | klik | Klik "Chauvelle" menavigasi ke https://soratakahashione.example klik "Close ×" kembali ke homepage pada posisi scroll yang sama | tidak tercatat | Terverifikasi (sumber: observasi live batch 33, 23 Nov 2026) |
| 9 | Scramble/glitch pada statement hero | load | Huruf statement hero teracak/ber-glitch lalu tersusun | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live batch 33, 23 Nov 2026 — yang teramati hanya fade-in konten, tidak ada scramble/glitch) |
| 10 | Huruf hero fade/slide-in stagger | load | Huruf statement hero memudar/masuk bergantian | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi batch 33 hanya mencatat fade-in konten secara umum) |
| 11 | Scale gambar proyek + caption fade-in saat hover | hover | Gambar membesar sangat sedikit dan caption memudar masuk saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi batch 33 hanya mencatat nama jadi hitam + preview tampil) |
| 12 | Crossfade/parallax pada grid work | scroll | Grid work berganti gambar dengan crossfade atau parallax halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi batch 33 hanya mencatat reveal staggered, tanpa crossfade/parallax) |
| 13 | Scroll reveal tiap section di luar grid works | scroll | Section muncul halus saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: reveal section lain (hero, footer, About) saat scroll belum teramati; yang terverifikasi baru reveal grid works |
| 14 | Klik thumbnail "Reel 17→25" | klik | Thumbnail diklik dan memutar video reel | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: sengaja tidak diklik di batch 33 karena akan memulai video, mungkin dengan audio; perlu diamati isi video, durasi, dan perilaku audio |
| 15 | Animasi/transisi halaman "Index" | klik/navigasi | Animasi atau transisi saat membuka tampilan/halaman "Index" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: halaman "Index" tidak dibuka di batch 33 |
| 16 | Animasi/transisi halaman "About" dan case study selain Chauvelle | klik/navigasi | Animasi atau transisi saat membuka "About" dan halaman proyek lain | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: halaman "About" dan case study lain tidak dibuka di batch 33; band hero atas halaman Chauvelle juga masih strip abu terang kosong di screenshot pertama setelah navigasi |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik nama proyek di daftar Works → halaman proyek (/works/<slug>); klik Works/Index/About → tampilan/halaman terkait; klik tautan footer → halaman terkait / sosial media (eksternal).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Risiko yang dicatat Tole (bukan temuan teramati): letter-spacing hero yang lebar dapat membungkus dengan canggung di lebar kecil — belum teramati; replika mengurangi tracking di lebar sempit sebagai pengaman, dan mencatatnya (lihat laporan verifikasi).

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero; tidak ada subhead hero.
- Tidak ada video/audio/peta/3D yang teramati di homepage (preview proyek saat hover adalah gambar/video proyek — isinya tidak terverifikasi; bukan pemutar media yang berdiri sendiri).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau pemutar video/audio di halaman yang diamati.
- Tidak ada testimonial/quote.
- Tidak ada baris copyright yang tercatat.
- Tidak ada alamat e-mail atau URL sosial yang tercatat.
- Halaman proyek selain Chauvelle tidak dibangun pada pass ini (isinya tidak tercatat).
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "GENERATION PROMPT" di prompt.md-nya) merekomendasikan MENAMBAH scroll cue, grid selected-work dengan caption, blok teaser Daydream 1830, blok kontak dengan mail link, dan "Available for freelance" — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan elemen-elemen itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- Label dan bentuk header/navigasi (logo, urutan menu, fixed atau tidak): TIDAK tercatat di kedua sumber. Replika memakai nama situs dari title tag + tautan Works/Index/About dari footer Sitemap sebagai pendekatan; perlu cek ulang live.
- Tampilan "Index": isi dan layout persisnya TIDAK tercatat (hanya keberadaannya). Replika menampilkan daftar ringkas 15 nama proyek yang sama sebagai pendekatan; perlu cek ulang live.
- Slug URL ke-14 halaman proyek selain Chauvelle: TIDAK tercatat (hanya nama proyek). Tautan ke halaman-halaman itu di replika mengarah ke "#" dengan komentar penjelas; jangan asumsikan slug.
- Isi halaman About selain H1 + paragraf pertama: TIDAK tercatat.
- Isi visual halaman Chauvelle (gambar/video/film 360˚, urutan dan jumlah visual): TIDAK tercatat rinci; media preview lambat ter-render di screenshot Fase 0. Replika memakai stand-in gradien/SVG.
- Isi halaman proyek ke-14 lainnya: TIDAK tercatat sama sekali.
- Deskripsi galeri Lapa ("…founder of a multi-award-winning creative agency Goodkin, and the forthcoming exclusive perfume brand Daydream 1830."): deskripsi GALERI, bukan teks live yang terverifikasi — Daydream 1830 TIDAK terverifikasi tampil di live site sebagai konten. Jangan jadikan konten build tanpa verifikasi live.
- Alamat e-mail, URL sosial media (Instagram, LinkedIn, Pinterest, Bluesky), baris copyright: TIDAK tercatat.
- Lebar maksimum, padding sisi, jarak antar-section, perilaku header saat scroll: TIDAK tercatat — nilai di replika adalah pendekatan.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Layout tablet/mobile: belum terverifikasi.
- Semua nilai hex: perkiraan visual dari screenshot Fase 0, bukan nilai stylesheet. Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video proyek berhak cipta: tidak bisa disalin mentah — replika memakai stand-in gradien/SVG, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan) TIDAK dilakukan pada pass ini — lihat laporan verifikasi.
- Revisi 23 Nov 2026 (observasi live batch 33): KONFLIK KONTEN LIVE — link homepage membaca "Chauvelle Digital experience (025)" tetapi header halaman case /works/chauvelle membaca "Digital experience (021)"; angka mana yang benar belum terverifikasi, perlu cek ulang live. Nav terverifikasi TIDAK pinned (ikut scroll pergi); label nav live "Sora Takahashi One / Works / Index / About". Band hero atas halaman Chauvelle masih strip abu terang kosong di screenshot pertama setelah navigasi.
