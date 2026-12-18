# SPESIFIKASI REPLIKA — Sora Takahashi Plus (soratakahashiplus.example)
# URL: https://soratakahashiplus.example
# JENIS SITUS: Situs personal / portfolio + blog (digital garden), multi-page
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site).
# Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, Lapa batch 3)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan di kedua sumber.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/24-henry-desroches/prompt.md
# (catatan Fase 1 Tole) dan ~/workspace/replika-website-tole/lapa-fase-0-batch3-2026-11-22.md
# (Fase 0, bagian situs 4).
# KONFLIK SUMBER BESAR: catatan Tole dan Fase 0 menggambarkan DUA versi situs yang
# berbeda (lihat §12). Build mengikuti FASE 0 (observasi browser live, paling baru).
# Lapa Ninja: https://soratakahashiplus.example — Published 2025-01-11
# (Lapa Inspiration #11); deskripsi Lapa: "The personal site & portfolio of creative
# web Sora Takahashi Plus from Online. This version of my website represents my first
# attempt at growing a digital garden — a place for rough drafts and indecipherable
# scrawling; for seedlings of ideas to be tended and stand tall in the fields."

---

## 1. IDENTITAS
- Nama situs: Sora Takahashi Plus — "Sora Takahashi Plus From Online"
- URL: https://soratakahashiplus.example
- JENIS SITUS: Situs personal / portfolio + blog (digital garden), multi-page. Portfolio creative web Sora Takahashi Plus sekaligus blog: artikel (Articles), catatan (Notes), micro-post (Micro), dan studi kasus (Case Studies).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:34 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage, Writing (/writing), dan About (/about) di browser.
- Catatan Lapa: entri Lapa mengkurasi situs ini (dipublikasikan 2025-01-11). Live site sudah berubah sejak listing Lapa — situs kini berbasis Denver (teks Lapa hanya menyebut "Sora Takahashi Plus from Online") dan menampilkan artikel 2025. Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture Lapa.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Nav header (terverifikasi di Fase 0, browser): Articles (/writing), Notes, Micro, Case Studies. URL Notes, Micro, dan Case Studies TIDAK tercatat — lihat section 12.
- Menu/footer (terverifikasi di Fase 0): dua kelompok tautan dengan deskripsi:
  - GARDEN — Articles ("Polished, complete guides and essays"), Notes ("The tending of seeds and saplings of ideas"), Micro ("Temporal, fleeting whims and ephemera"), Case Studies ("Long-form project write-ups").
  - META — About (/about, "A portrait of the author as a young man"), Now ("Current focus, soaring dreams and steady sightlines"), RSS ("Carefully-crafted and homegrown XML feeds"), Links ("Paths for stranger pastures on the WWW").
- Halaman yang direplikasi dulu pada pass ini (per instruksi tugas): Home (/), Writing (/writing), About (/about).
- Halaman lain yang diketahui ada tapi TIDAK dibangun pada pass ini (isi tidak tercatat): Notes, Micro, Case Studies, Now, RSS, Links. Tautan ke halaman-halaman itu memakai href "#" dengan komentar penjelas.
- Halaman login/paywall: tidak ada yang teramati; tanpa login/paywall.
- Sifat konten: sebagian besar teks/gambar STATIS, dengan satu widget live di homepage: widget "Now Playing" Spotify (menampilkan "No track playing right now…" — snapshot 22 Nov 2026) dan marquee animasi kartu proyek unggulan. Tidak ada video, audio player, peta, atau 3D yang teramati. Bahasa: Inggris saja. Tema: TERANG (latar off-white, tipe hitam, kartu unggulan hitam); tidak ada toggle gelap/terang yang teramati.
- KONFLIK: catatan Tole menyatakan situs ini "single scrolling page" tanpa nav bar konvensional, dengan navigasi hanya lewat tautan "View all case studies →" / "View all articles →" / "Read more →". Fase 0 (browser live) mengamati nav header Articles / Notes / Micro / Case Studies dan menu GARDEN/META. Build mengikuti Fase 0. Lihat section 12.

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan di kedua sumber. Semua hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi Fase 0 ("tema terang — latar off-white, tipe hitam, kartu unggulan hitam"), BUKAN nilai dari stylesheet. Jangan klaim sebagai nilai asli.
- Latar halaman: off-white / krem sangat pucat — perkiraan visual #FAF9F6.
- Teks utama: hitam / near-black — perkiraan visual #111111.
- Teks sekunder: abu gelap — perkiraan visual #555555 (perkiraan visual).
- Kartu unggulan (FEATURED): hitam — perkiraan visual #111111, dengan teks putih — perkiraan visual #FAF9F6.
- Garis pemisah: abu terang — perkiraan visual #E5E2DC (perkiraan visual).
- Aksen: tidak ada warna aksen yang teramati/dicatat di Fase 0. Jangan tambah warna aksen.
- KONFLIK: catatan Tole menggambarkan dunia visual "dark, gothic" (latar near-black, teks warm off-white, ilustrasi gargoyle berwarna sebagai satu-satunya warna). Fase 0 mengamati tema TERANG. Build mengikuti Fase 0. Lihat section 12.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan di kedua sumber. Jangan karang nama font.
- Karakter tipe menurut Fase 0: tipe hitam besar untuk hero raksasa "Sora Takahashi Plus FROM ONLINE" (huruf kapital semua, sangat besar, rata kiri — perkiraan visual); tipe sans/grotesque untuk nav, label, dan isi. Berat font: hero tampil tebal/bold (teramati); isi regular. Berat persis (angka weight) TIDAK tercatat — jangan klaim angka weight.
- Menurut catatan Tole (versi yang bertentangan): suara editorial/literary — display headline serif, surat italic lowercase, strikethrough-and-highlight edits ("~~New York City~~ ==Denver, Colorado=="). Perangkat strikethrough/highlight ini TIDAK teramati di Fase 0 dan TIDAK dibangun — lihat section 12.
- Huruf besar/kecil: judul hero dan judul section ("WRITING", "FEATURED") huruf kapital semua, persis seperti tercatat.
- Radius sudut: tidak tercatat; kartu FEATURED tampil sebagai kartu persegi/persegi panjang hitam (radius tidak terverifikasi — lihat section 12). Bayangan: tidak tercatat.

## 5. LAYOUT UMUM
- Layout (Fase 0): halaman dengan container konten dan padding sisi; hero raksasa full-width; banner atas selebar halaman; footer multi-kolom di bawah.
- Lebar maksimum container, padding sisi persis, dan jarak antar-section: TIDAK tercatat di kedua sumber — lihat section 12. Replika memakai container lebar dengan padding sisi yang wajar (pendekatan, bukan observasi).
- Garis pemisah: ada garis pemisah tipis (perkiraan visual) antar area; posisi/ketebalan persis tidak tercatat.
- Homepage: banner atas → header/nav → hero raksasa → widget "Now Playing" → marquee kartu proyek unggulan → carousel/section FEATURED → footer. Urutan relatif widget "Now Playing" vs marquee vs FEATURED TIDAK terverifikasi rinci — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
### Home (/) — mengikuti Fase 0
1. Banner atas (trans-rights, verbatim)
2. Header / nav (Articles, Notes, Micro, Case Studies)
3. Hero — "Sora Takahashi Plus FROM ONLINE" + subhead
4. Widget live "Now Playing" (Spotify)
5. Marquee animasi kartu proyek unggulan
6. Section FEATURED (carousel case-study, 4 kartu)
7. Footer — kolom GARDEN / META / ELSEWHERE / CONTACT + baris copyright
### Writing (/writing) — mengikuti Fase 0
1. Banner atas (sama seperti Home — TIDAK terverifikasi apakah banner juga tampil di halaman anak; lihat section 12)
2. Header / nav (sama seperti Home)
3. Heading "WRITING"
4. Daftar isi (TOC) 3 item
5. Bacaan unggulan "Dark Forestry"
6. Blogroll bacaan terbaru
7. Footer (sama seperti Home)
### About (/about) — mengikuti Fase 0
1. Heading adalah baris banner trans-rights yang sama (menurut Fase 0, heading halaman About adalah baris banner itu)
2. Surat kepada pembaca ("First things first, hello…")
3. Section "What I do"
4. Section "The short version"
5. Section "What I'm not"
6. Section "The slightly longer version"
7. Section "Now"
8. Section "The long version"
9. Section "TL;DR"
10. Section "Colophon"
11. Footer (sama seperti Home)
### Urutan versi Tole (TIDAK dibangun — konflik, lihat §12)
Hero ("Sora Takahashi Plus From Online" + "True Terrors of the New Dark Web" + gargoyle + weather stamp) → editor's letter → about the author (verse + bio) → availability → Selected works (8) → Articles (6) → footer (border image).

## 7. PER SECTION
### 7.1 Banner atas (semua halaman — terverifikasi Fase 0)
- Teks verbatim, huruf kapital semua:
  - "TRANS WOMEN ARE WOMEN. TRANS RIGHTS ARE HUMAN RIGHTS. FIX YOUR HEART OR DIE."
- Posisi: baris paling atas halaman. Di halaman About, baris ini juga berfungsi sebagai heading halaman (menurut Fase 0).
- Warna latar/teks banner: TIDAK tercatat — lihat section 12.

### 7.2 Header / nav (terverifikasi Fase 0)
- Tautan nav, berurutan: Articles (/writing), Notes, Micro, Case Studies.
- Logo/wordmark header: TIDAK tercatat di Fase 0 (apakah ada logo "Sora Takahashi Plus From Online" di header atau hanya di hero) — lihat section 12. Replika memakai teks "Sora Takahashi Plus From Online" sebagai wordmark header (pendekatan — ditandai di laporan verifikasi).
- Tidak ada: kolom pencarian, ikon keranjang/akun, tombol CTA, pengalih bahasa, toggle gelap/terang di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.3 Hero — Home (terverifikasi Fase 0)
- Judul raksasa, verbatim, huruf kapital semua: "Sora Takahashi Plus FROM ONLINE"
- Subhead, verbatim: "(THE PERSONAL SITE & PORTFOLIO OF Sora Takahashi Plus FROM ONLINE)"
- TIDAK ADA tombol di hero yang tercatat. TIDAK ADA subhead lain yang tercatat.
- KONFLIK: catatan Tole mencatat hero yang berbeda — judul "Sora Takahashi Plus From Online", headline "True Terrors of the New Dark Web", intro "The personal site and portfolio of Denver-based creative web Sora Takahashi Plus and designer Sora Takahashi Plus.", peringatan "(Scroll with caution and with care.)", gambar gargoyle, dan stamp live "— 48ºF @ N 39º 43’ 31.56” W 104º 58’ 0.94” (Denver, Colorado) — 12:33 AM —". Semua itu TIDAK dibangun (build mengikuti Fase 0) — lihat section 12.

### 7.4 Widget "Now Playing" — Home (terverifikasi Fase 0)
- Label widget: "Now Playing" (Spotify).
- Isi saat observasi (snapshot 22 Nov 2026): "No track playing right now…"
- TIDAK ADA lagu yang sedang diputar saat observasi — jangan karang lagu, artis, atau album.
- Posisi persis widget di halaman dan tampilannya (kartu? baris?) TIDAK tercatat rinci — lihat section 12.

### 7.5 Marquee kartu proyek unggulan — Home (terverifikasi Fase 0)
- Marquee ANIMASI berisi kartu-kartu proyek unggulan (bergerak/scrolling).
- Isi kartu marquee TIDAK tercatat terpisah dari kartu FEATURED — lihat section 12. Replika memakai keempat judul FEATURED di marquee (pendekatan yang ditandai; judul-judul itu adalah satu-satunya judul proyek unggulan yang tercatat).
- Animasi marquee TIDAK boleh dibekukan sebagai teks statis — replika menganimasikannya dengan CSS.

### 7.6 Section FEATURED — Home (terverifikasi Fase 0)
- Heading section: "FEATURED" (carousel case-study).
- Empat kartu, judul verbatim (berurutan seperti tercantum di Fase 0):
  1. "DIALED IN"
  2. "A THEME SWITCHER THAT'S ALREADY IN DARK MODE"
  3. "MY NEW SITE, MY WAY"
  4. "LUMAFIELD"
- Kartu tampil hitam (kartu unggulan hitam) dengan teks putih (perkiraan visual).
- Deskripsi, gambar, tanggal, dan tautan tiap kartu TIDAK tercatat — lihat section 12. Replika menampilkan kartu judul-saja.
- Model interaksi carousel (klik panah? drag? auto-scroll?) TIDAK tercatat — lihat section 12. Replika menampilkan keempat kartu sekaligus dalam grid (tidak dibuat carousel yang diklik, karena perilakunya tidak terverifikasi).

### 7.7 Footer (terverifikasi Fase 0)
- Empat kolom, heading verbatim:
  - "GARDEN" — Articles, Notes, Micro, Case Studies (dengan deskripsi di menu — lihat §2; deskripsi di footer TIDAK terverifikasi tampil atau tidak — lihat section 12).
  - "META" — About, Now, RSS, Links.
  - "ELSEWHERE" — Bluesky, GitHub, LinkedIn, Mastodon, CodePen, Resume, Twitter.
  - "CONTACT" — hello@soratakahashiplus.example
- Baris copyright, verbatim (tahun di-render JS sebagai tahun berjalan; replika memakai 2026):
  - "© 2026 made with :emoji: in Denver, Colorado"
  - (":emoji:" adalah notasi Fase 0 untuk sebuah emoji yang glyph persisnya tidak tercatat — lihat section 12.)
- KONFLIK: catatan Tole menyatakan footer text/links "were not captured" (hanya footer border image "footer-border-400w.jpeg" yang tercatat) dan tidak ada alamat email di fetched text. Fase 0 mengamati footer 4 kolom + hello@soratakahashiplus.example. Build mengikuti Fase 0.

### 7.8 Writing — /writing (terverifikasi Fase 0)
- Heading, verbatim: "WRITING"
- Daftar isi (TOC), verbatim:
  - "(01) — Heaters From Friends & Brighter Minds Than Mine"
  - "(02) — Medium-Length Blog Posts & Tutorials"
  - "(03) — Code Snippets & Brave Beginnings of Ideas"
- Bacaan unggulan, verbatim: "Dark Forestry — notes on a new season for technologists"
- Blogroll bacaan terbaru (verbatim, berurutan seperti tercantum; daftar tidak lengkap — "dsb." menandai item lain yang tidak tercatat):
  - "We Need To Rewild The Internet"
  - "The Empire of AI"
  - "I Deleted My Second Brain"
  - (dan seterusnya — tidak tercatat)
- Isi tiap artikel, tanggal, author, dan tautan TIDAK tercatat — lihat section 12.
- Catatan load: body halaman Writing ter-render KOSONG sesaat sebelum konten muncul (load lambat di browser Fase 0). Ini keadaan transien, bukan konten — lihat section 8 dan 12.

### 7.9 About — /about (terverifikasi Fase 0)
- Heading halaman adalah baris banner trans-rights yang sama (lihat 7.1).
- Isi halaman adalah surat kepada pembaca; kalimat pembuka, verbatim:
  - "First things first, hello. My name is Sora Takahashi Plus, but you can call me Sora Takahashi Plus From Online…"
  - (Tanda "…" seperti tercatat di Fase 0 — kalimat terpotong di catatan, bukan akhir kalimat yang terverifikasi.)
- Section "What I do" — deskripsi, verbatim (fragmen yang tercatat):
  - "Front-end Sora Takahashi Plus & designer — I design and build (occasionally maintainable) websites & web products"
- Section "The short version" — fragmen yang tercatat:
  - berbasis Denver; "an ex-New Yorker… I was born in the wrong decade"
- Section "What I'm not" — isi TIDAK tercatat.
- Section "The slightly longer version" — isi TIDAK tercatat.
- Section "Now" — isi TIDAK tercatat.
- Section "The long version" — isi TIDAK tercatat.
- Section "TL;DR" — isi TIDAK tercatat.
- Section "Colophon" — isi TIDAK tercatat.
- Isi lengkap surat dan tiap section TIDAK tercatat di kedua sumber — replika menampilkan heading section + fragmen verbatim yang tercatat + penanda untuk isi yang tidak tercatat. JANGAN karang isi surat.
- KONFLIK: catatan Tole mencatat "about the author" yang berbeda — verse "As the people here grow colder, I turn to my computer, And spend my evenings with it Like a friend. “Hello, I know that you've been feeling tired. I bring you love and deeper understanding.”" dan bio "I’m a creative Sora Takahashi Plus (he/him/él) currently based in ~~New York City~~ ==Denver, Colorado==. I’m really into CSS, animation, accessibility, and deleting code. I create websites, design systems, and interactive digital experiences." — TIDAK dibangun (build mengikuti Fase 0) — lihat section 12.

### 7.10 Konten versi Tole — DICATAT, TIDAK DIBANGUN (konflik dengan Fase 0)
Seluruh konten di bawah ini berasal dari catatan Fase 1 Tole dan BERTENTANGAN dengan observasi browser Fase 0. Dicatat di sini agar tidak hilang, tetapi TIDAK dibangun di replika:
- Editor's letter: "dear reader *(and in fact, dear friend)*, this version of my website represents my first attempt at growing a digital garden — a place for rough drafts and indecipherable scrawling; for seedlings of ideas to be tended and stand tall in the fields. tread carefully, as the ground may have shifted. love, Sora Takahashi Plus *(from online)*".
- Availability: "I'm still taking on freelance projects on a case-by-case basis. Reach out and touch faith. ↓" (Tole: tanpa alamat email di fetched text — bertentangan dengan hello@soratakahashiplus.example di footer Fase 0).
- Selected works (8): "Stripe" (https://soratakahashiplus.example), "YouTube" (https://soratakahashiplus.example), "The New York Times" (https://soratakahashiplus.example), "Matter" (https://soratakahashiplus.example), "Uber Eats x Taco Bell" (archived link via web.archive.org), "Ricky Michiels Casting" (https://soratakahashiplus.example), "Data lands" (https://soratakahashiplus.example), "Jessica Hische" (https://soratakahashiplus.example). Tautan: "View all case studies →".
- Articles (6, tiap kartu: type, tags, title, read time, "Read more →"):
  - journal — "future of computing | indieweb | rants" (title tidak tercapture di fetched text Tole)
  - resource — "personal computing | plex" — "I made a Plex server" — "8 minute read"
  - journal — "rants | labor" — "It doesn’t matter if it works" — "6 minute read"
  - journal — "rants | road trips" — "The first thing I did last year was run"
  - journal — "year-in-review | personal" — "Things I did in 2025 that have nothing to do with the internet" — "10 minute read"
  - journal — "html | css | javascript | rants" — "A Website To Destroy All Websites"
  - Tautan: "View all articles →".
- Imagery Tole: ilustrasi gargoyle ("gargoyle-with-texture-optimized.png") dan footer border image ("footer-border-400w.jpeg"); project imagery SVG-based (tiap work row "SVG Image" + nama).
- Weather stamp Tole: "— 48ºF @ N 39º 43’ 31.56” W 104º 58’ 0.94” (Denver, Colorado) — 12:33 AM —" (live data, akurasi tidak terverifikasi oleh Tole).

## 8. KOMPONEN & INTERAKSI
- Banner atas: teks statis (tidak ada interaksi yang tercatat).
- Header/nav: tautan teks antar-halaman (Articles → /writing, About → /about). Dropdown/mega-menu: TIDAK tercatat — tidak dibangun.
- Hero: teks statis raksasa; tidak ada tombol, tidak ada animasi teks yang tercatat.
- Widget "Now Playing": widget live (Spotify) — di replika ditampilkan sebagai snapshot statis "No track playing right now…" (data live saat observasi 22 Nov 2026). Perilaku saat lagu diputar TIDAK teramati — jangan karang.
- Marquee: animasi kartu proyek unggulan yang bergerak — di replika dianimasikan dengan CSS (loop). Kecepatan/durasi persis TIDAK tercatat.
- FEATURED carousel: model interaksi (panah/drag/auto) TIDAK tercatat — replika menampilkan keempat kartu sekaligus dalam grid; ini pendekatan yang ditandai, bukan observasi.
- Footer: tautan teks (kolom GARDEN/META/ELSEWHERE/CONTACT). URL tiap tautan footer TIDAK tercatat kecuali /writing dan /about — tautan lain memakai href "#" dengan komentar penjelas.
- Writing: body ter-render KOSONG sesaat sebelum konten muncul (load lambat, Fase 0) — keadaan transien saat load; replika TIDAK mereplikasi keadaan kosong transien itu sebagai konten (konten langsung tampil). Dicatat sebagai keterbatasan di laporan verifikasi.
- Tole mencatat (versi konflik): scroll animations, animasi gargoyle, dan hover states "could not be observed from a text fetch and are marked as inferred" — TIDAK dibangun.
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat di kedua sumber. Filter/sort/search, pagination, "load more", infinite scroll: TIDAK tercatat.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Ticker bawah bergeser ke kiri | auto | Ticker bawah ("HUMANS ONLY • 11:15 AM • 20.31°c • 31.56 • 23.2 • 6.36 • 2.02 • 3.14 …" berulang) sudah bergeser ke kiri antar screenshot 5 detik; gerakan kontinu | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35) |
| 2 | Marquee kartu proyek unggulan bergerak | auto | Marquee animasi kartu proyek unggulan bergerak (loop CSS di replika); kecepatan/durasi persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Scroll halaman normal, hero naik dan konten baru terungkap | scroll | Satu langkah scroll menggerakkan hero ke atas dan menampilkan "A letter to Sora Takahashi Plus from Online" dan teks case-study; ticker tetap di bawah; tanpa section pinned, scroll-jacking, atau parallax yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35) |
| 4 | Hover nav "Articles" | hover | Tidak ada perubahan terlihat di screenshot (tanpa underline, warna, atau perubahan background) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35 — tidak ada perubahan terlihat) |
| 5 | Klik nav "Articles" navigasi ke halaman Writing | klik | Navigasi seketika ke https://soratakahashiplus.example ("Writing | Sora Takahashi Plus From Online", heading "Writing", list diawali "How to make a dropdown menu (without a JavaScript framework)") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35) |
| 6 | Widget "Now Playing" Spotify berubah saat lagu diputar | auto | Widget menampilkan lagu yang sedang diputar; saat observasi menampilkan "No track playing right now…" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku saat lagu diputar tidak teramati |
| 7 | Preloader sebelum first paint | load | Tidak ada preloader text, logo, atau counter yang terlihat; tab terbuka sudah menampilkan homepage yang termuat; waktu sampai bisa dipakai tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku preloader sebelum first paint tidak bisa terlihat karena halaman sudah termuat |
| 8 | Jam on-page "11:15 AM" berdetak / diperbarui live | auto | Jam terbaca "11:15 AM" di tampilan berurutan; tidak teramati berubah | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah jam berdetak live tidak teramati |
| 9 | Scroll reveals (letter, about, works, articles) | scroll | Konten muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Gargoyle melayang halus (float) | auto | Gargoyle melayang perlahan dan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Hover state baris work dan kartu artikel | hover | Baris work dan kartu artikel berubah halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Strikethrough/highlight menganimasikan masuk di section About | scroll | Coretan/highlight pada teks menganimasikan masuk saat pembaca mencapai section About | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Accordion, modal, carousel, tab, atau kontrol video | klik | Tidak ada accordion, modal, carousel, tab, atau kontrol video yang ada/dites di halaman yang dikunjungi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: elemen/kontrol tersebut tidak ada atau tidak dites di halaman yang dikunjungi |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman terkait (Home, Writing, About; Notes/Micro/Case Studies/Now/RSS/Links tidak dibangun pada pass ini).
- Tidak ada form yang dikirim, tidak ada transaksi yang diselesaikan saat observasi.
- Tidak ada kontak form; kontak adalah alamat email hello@soratakahashiplus.example di footer (Fase 0).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole: "The gargoyle hero and the long works/articles lists are the elements most at risk on small screens and were not verified there" — berlaku untuk versi Tole; untuk versi Fase 0, elemen paling berisiko di layar kecil adalah hero raksasa "Sora Takahashi Plus FROM ONLINE", marquee, dan grid kartu FEATURED — belum terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (Fase 0); tidak ada form, kolom pencarian, keranjang, atau checkout.
- Tidak ada popup, modal, atau banner cookie yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada video, audio player, peta, penampil 3D, atau embed (selain widget Spotify "Now Playing") di halaman yang diamati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang yang teramati (Fase 0).
- Tidak ada testimonial/quote yang teramati (Fase 0).
- Tidak ada gambar gargoyle, footer border image, weather stamp, editor's letter, verse, Selected works (8), atau daftar Articles (6) di build — semua itu hanya ada di catatan Tole yang bertentangan dengan Fase 0 (lihat §12), dan sengaja TIDAK dibangun.
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" / "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH tautan email di bawah availability line dan "memperbaiki" markup edit — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan elemen dari rekomendasi audit itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Tidak ada halaman Notes, Micro, Case Studies, Now, RSS, Links pada pass ini (isi tidak tercatat).

## 12. YANG BELUM PASTI
- KONFLIK UTAMA — DUA VERSI SITUS: catatan Tole (text/DOM fetch, 22 Nov 2026) menggambarkan situs gelap/gothic satu halaman: tanpa nav bar, hero "True Terrors of the New Dark Web" + gargoyle + weather stamp, editor's letter, verse + bio dengan strikethrough/highlight, availability "Reach out and touch faith.", Selected works (8), Articles (6), footer border image, tanpa email. Fase 0 (browser live, 22 Nov 2026, 21:20–21:34 WIB) menggambarkan situs terang multi-page: banner trans-rights, nav Articles/Notes/Micro/Case Studies, hero raksasa "Sora Takahashi Plus FROM ONLINE", widget Spotify "Now Playing", marquee, FEATURED (4 kartu), footer 4 kolom + hello@soratakahashiplus.example. Keduanya diklaim dari live site yang sama pada tanggal yang sama. Penjelasan yang mungkin (tidak terverifikasi): situs di-redesign di antara kedua observasi; atau text fetch Tole menangkap versi lama/cached; atau salah satu observasi menangkap halaman/versi yang berbeda. Build mengikuti FASE 0 (observasi browser live langsung, paling baru dan paling lengkap untuk struktur). Perlu observasi ulang live untuk memastikan versi mana yang tampil saat ini; konten Tole disimpan lengkap di §7.10 agar bisa dibangun bila ternyata versi Tole yang benar.
- Semua hex: perkiraan visual (bukan dari stylesheet); tidak ada hex yang dipublikasikan di kedua sumber.
- Semua nama font: tidak ada nama font yang dipublikasikan di kedua sumber; jangan karang.
- Warna latar/teks banner atas, posisi persis widget "Now Playing", kecepatan marquee, model interaksi carousel FEATURED, radius kartu, dan lebar maksimum container: TIDAK tercatat.
- URL Notes, Micro, Case Studies, Now, RSS, Links, dan URL tiap tautan footer ELSEWHERE: TIDAK tercatat.
- Deskripsi GARDEN/META: tercatat sebagai deskripsi tautan (Fase 0) — apakah deskripsi itu tampil di footer/menu atau hanya di catatan Fase 0, TIDAK terverifikasi. Replika menampilkan deskripsi itu di footer (pendekatan — ditandai di laporan).
- Logo/wordmark header: tidak tercatat apakah ada; replika memakai teks "Sora Takahashi Plus From Online" sebagai wordmark (pendekatan).
- Banner atas di halaman anak (Writing/About): tidak terverifikasi apakah banner tampil di semua halaman; replika menampilkannya di semua halaman (pendekatan).
- Judul artikel pertama versi Tole (journal — "future of computing | indieweb | rants") tidak tercapture — jangan dikarang.
- Isi lengkap surat About dan isi section "What I'm not", "The slightly longer version", "Now", "The long version", "TL;DR", "Colophon": TIDAK tercatat.
- Isi tiap artikel Writing, tanggal, author, tautan, dan sisa blogroll (setelah "I Deleted My Second Brain"): TIDAK tercatat.
- Deskripsi, gambar, tanggal, tautan tiap kartu FEATURED: TIDAK tercatat.
- Glyph emoji persis di baris copyright ("made with :emoji:"): tidak tercatat; replika memakai ❤️ (pendekatan).
- Perilaku header saat scroll, loader/preloader (tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada), dan layout tablet/mobile: belum terverifikasi.
- Judul halaman (title tag) tiap halaman: tidak tercatat.
- Konten dinamis: widget "Now Playing" adalah snapshot 22 Nov 2026 ("No track playing right now…") — bukan live.
- Foto/gambar berhak cipta: gargoyle, footer border, dan foto proyek tidak bisa disalin mentah — replika memakai stand-in (kartu hitam judul-saja, tanpa gambar) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Lapa listing (2025-01-11) vs live site saat ini: situs sudah berubah (Denver-based, artikel 2025); spesifikasi mengikuti live site 22 Nov 2026.
- Revisi 23 Nov 2026 (observasi live batch 35, 23 Nov 2026): CACAT LIVE TERAMATI — footer situs asli secara harfiah menampilkan kode template yang tidak dievaluasi "`© ${new Date().getCurrentYear()}`" bukannya tahun; replika memakai "© 2026" (pendekatan Fase 0) sehingga berbeda dari live site saat ini. Jam on-page terbaca "11:15 AM" di tampilan berurutan (tidak teramati berubah). Perilaku preloader sebelum first paint tidak bisa teramati karena halaman sudah termuat saat tab dibuka.
