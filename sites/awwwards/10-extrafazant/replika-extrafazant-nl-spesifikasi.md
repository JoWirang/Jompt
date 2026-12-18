# SPESIFIKASI REPLIKA — Aperture Journal
# URL: https://aperturejournal.example
# JENIS SITUS: Company profile / landing page (multi-page: homepage + Over + Werk + Wat We Doen + Contact + FAQ)
# Tanggal observasi: 22 Nov 2026 (live, desktop; Fase 0: 22 Nov 2026, 19:31–19:48 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: awwwards-research-2-2026-11-22.md bagian "5. Aperture Journal" (observasi live Fase 1)
#   + awwwards-fase-0-batch1-2026-11-22.md bagian "09. Aperture Journal" (Fase 0).
# Bahasa situs: BELANDA. Semua teks disalin verbatim — JANGAN diterjemahkan.
# Skor Awwwards: SOTD 8 November 2026, 7.24/10 (Design 7.23, Usability 7.23,
#   Creativity 7.28, Content 7.22); DEV Award 7.60/10. Creator: Daan Verhoef (PRO).

---

## 1. IDENTITAS
- Nama situs: Aperture Journal
- URL: https://aperturejournal.example
- JENIS SITUS: Company profile / landing page — studio konten sosial, video & animasi dari Valmarin, Belanda, yang membuat konten visual untuk merek. Bukan toko, bukan blog, bukan portofolio murni, bukan SaaS.
- Judul halaman: tidak tercatat dalam observasi — lihat section 12.
- Tanggal observasi: 22 Nov 2026
- Bahasa: Belanda saja; tidak ada pengalih bahasa. Tema terang saja; tidak ada toggle gelap/terang.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, hierarki datar. Semua halaman utama dicapai dari menu atas.
- Halaman utama (ditiru dulu): Homepage — https://aperturejournal.example
- Halaman 2: Over — https://aperturejournal.example (terverifikasi di Fase 0)
- Halaman 3: Werk — https://aperturejournal.example (terverifikasi di Fase 0). Entri proyek berada di bawah Werk.
- Halaman 4: Wat We Doen — https://aperturejournal.example (URL mengikuti pola menu; TIDAK terverifikasi satu per satu di Fase 0 — lihat section 12)
- Halaman 5: Contact — https://aperturejournal.example (terverifikasi di Fase 0)
- Halaman 6: FAQ — ada di footer/menu; URL-nya TIDAK tercatat — lihat section 12.
- Hierarki: Home → lima halaman utama (Over, Werk, Wat We Doen, Contact, FAQ). Tidak ada halaman anak di bawah halaman-halaman itu yang terverifikasi, kecuali entri proyek di bawah Werk.
- Tidak ada login, paywall, atau langganan di mana pun.
- Urutan replikasi: Homepage, lalu Werk, lalu Contact (tiga halaman terpenting menurut Fase 0); Over dan Wat We Doen sebagai kerangka.
- Sifat konten: STATIS (teks tetap), dengan fokus video/animasi. Konten dinamis: tidak ada harga live, stok, feed, atau data API. Video: ya — video hero/canvas dan video pada kartu layanan; audio, peta, dan 3D TIDAK teramati. Homepage itu sendiri menghasilkan sangat sedikit teks yang bisa diekstrak (dipimpin video/canvas), dan beberapa gambar gagal dimuat di browser observasi.
- Tautan eksternal: SOCIALS di footer — Instagram, Vimeo, LinkedIn (href tidak tercatat — lihat section 12). Email hello@aperturejournal.example (href mailto: tidak terverifikasi — lihat section 12).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: near-white `#f4f4f4` (dipublikasikan Awwwards — verbatim)
- Teks utama: near-black `#101010` (dipublikasikan Awwwards — verbatim)
- Aksen biru cerah (saturated, vivid): DIPAKAI di — wordmark script logo, tautan navigasi, marquee logo klien, dot pada "CONTACT", latar kartu work. Dideskripsikan dengan kata-kata SAJA; TIDAK ADA hex yang diinventarisasi untuk biru ini — jangan mengarang hex.
- Stiker karya: pink (burung "AJ RUN CLUB" pada capture Awwwards — lihat section 12; bukan teks live).
- Kartu work: latar biru cerah (lihat di atas).
- Tidak ada warna aksen lain yang teramati; dasar near-black/near-white membuat biru dan karya itu sendiri menjadi satu-satunya peristiwa warna.

## 4. TIPOGRAFI
- Pencampuran yang disengaja, dan pencampurannya adalah lelucon:
  1. Display grotesque condensed BERAT (heavy), huruf kapital semua — untuk "BRENGT JE MERK" (baris pertama headline hero).
  2. Serif high-contrast RINGAN (light, hampir gaya Didone) — untuk "IN BEWEGING" (baris kedua headline hero, dalam suara yang berlawanan dengan baris pertama).
  3. Serif kecil — untuk baris pengantar di atas headline: "Social content, video's & animatie".
  4. Script longgar berwarna biru — untuk logo wordmark "Aperture Journal".
  5. Sans polos kecil, huruf kapital semua — untuk label dan navigasi ("OVER / WERK / WAT WE DOEN / CONTACT").
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed berat + serif high-contrast ringan + script longgar yang mirip.
- Radius sudut: tidak tercatat secara spesifik — lihat section 12. (Navigasi berbentuk pil putih — lihat §7.2.)
- Bayangan: tidak tercatat — lihat section 12.
- Divider/garis pemisah: tidak tercatat secara spesifik — lihat section 12.

## 5. LAYOUT UMUM
- Halaman panjang dengan hero yang dipin (sticky/pinned): hero tetap di tempat sementara section berikutnya meluncur di atasnya saat scroll. Karena hero dipin, halaman maju lambat saat scroll.
- Header: satu baris, persistent (tetap terlihat saat scroll).
- Ticker "HELLO WORLD" tipis di paling atas halaman.
- Layout section: hero di bidang near-white pucat; marquee logo klien satu baris; intro; tiga kartu proyek besar; tiga kartu layanan; baris enam foto tim; CTA penutup; footer tiga kolom.
- Lebar maksimum / padding sisi / jarak antar-section: tidak tercatat secara spesifik — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Ticker "HELLO WORLD" (paling atas)
2. Header (persistent) — logo script kiri, navigasi pil putih tengah, CONTACT + dot biru kanan
3. Hero — "Social content, video's & animatie" + headline dua baris "BRENGT JE MERK" / "IN BEWEGING" + "Ontdek meer ↓"
4. Marquee logo klien (satu baris, diulang 3x, loop terus-menerus)
5. Intro — "Wie wij zijn" / "De creatives van Aperture Journal" / paragraf "Geen loggggg bureauproces…" / "MEER OVER ONS"
6. Recent Werk — label + "Recent Werk" + tiga kartu proyek (P. VAN DER WEL, OBIDA, HENDRIK FC) + "BEKIJK ONS WERK"
7. Wat we Doen — label "Onze diensten" + "Wat we Doen" + tiga kartu layanan (ANIMATIE, VIDEO, SOCIAL) + tautan "Ontdek meer" kedua
8. Team — label "De creatives van Aperture Journal" + "ABCDEF-Team" + enam foto tim + "Ontdek meer over ons"
9. Closing CTA — "Ook iets in Beweging brengen?" + "Zeg waar je mee zit. Wij maken het zichtbaar."
10. Footer — NAVIGATIE / CONTACT / SOCIALS + baris penutup
11. Banner cookie ("Zone 1 | Notitie", "Accepteer") — kanan bawah, saat kunjungan pertama
Halaman Werk: isi TIDAK tercatat dalam observasi (hanya URL /werk yang terverifikasi) — lihat section 12. Diketahui: entri proyek berada di bawah Werk; tiga nama proyek yang tampil di homepage adalah P. VAN DER WEL, OBIDA, HENDRIK FC.
Halaman Contact: isi TIDAK tercatat dalam observasi (hanya URL /contact yang terverifikasi) — lihat section 12. Detail kontak yang terverifikasi (dari footer, berlaku di seluruh situs): Kanaalkade 15, 0000 AA Valmarin; hello@aperturejournal.example; (000) 203 21 18.
Halaman Over: isi TIDAK tercatat dalam observasi (hanya URL /over yang terverifikasi) — lihat section 12.
Halaman Wat We Doen: isi TIDAK tercatat dalam observasi — lihat section 12.

## 7. PER SECTION
### 7.1 Ticker "HELLO WORLD"
- Ticker tipis berulang di paling atas halaman, dalam warna aksen biru.
- Teks: "HELLO WORLD" (berulang).
- Tidak ada teks lain yang tercatat pada ticker ini.

### 7.2 Header (persistent, satu baris, semua halaman)
- Kiri: logo wordmark script biru "Aperture Journal" (script longgar).
- Tengah: navigasi pil putih — OVER / WERK / WAT WE DOEN (berurutan, huruf kapital, sans kecil).
- Kanan: CONTACT dengan dot biru.
- Header tetap terlihat saat scroll.
- Tidak ada: kolom pencarian, pengalih bahasa, hamburger, keranjang, jam live, tombol CTA lain yang tercatat.
- Href menu: Over → /over (terverifikasi), Werk → /werk (terverifikasi), Contact → /contact (terverifikasi); Wat We Doen → /wat-we-doen (pola URL, belum terverifikasi satu per satu — lihat section 12).

### 7.3 Hero
- Bidang near-white pucat (`#f4f4f4`).
- Atas, dalam serif kecil: "Social content, video's & animatie"
- Headline raksasa dua baris:
  - Baris 1: "BRENGT JE MERK" — grotesque condensed BERAT, huruf kapital semua.
  - Baris 2: "IN BEWEGING" — serif high-contrast RINGAN.
- Di bawah headline: "Ontdek meer ↓" dengan garis bawah squiggle biru yang digambar tangan (hand-drawn underline).
- Huruf headline beranimasi masuk dan berubah bentuk (variable-font interaction); baris "IN BEWEGING" masih terlihat sedang merakit di tengah animasi pada first paint.
- Hero dipin (sticky/pinned) sementara section berikutnya meluncur di atasnya.
- Tautan "Ontdek meer" melompat ke intro (bukan scroll bertahap) — karena hero dipin, halaman maju lambat saat scroll.
- Tombol: TIDAK ADA tombol CTA lain di hero — hanya tautan "Ontdek meer ↓".
- Gambar/video hero: dipimpin video/canvas (sangat sedikit teks yang bisa diekstrak dari homepage); isi visual video hero TIDAK dideskripsikan dalam observasi — lihat section 12.

### 7.4 Marquee logo klien
- Satu baris wordmark klien berwarna biru, loop terus-menerus.
- Urutan wordmark: zen, Stadsarchief Noord, Hartaid, OBIDA, Source, Fontaine, REUZ — dan Jansma dan Hendrik FC ada di konten halaman.
- Seluruh deret diulang 3x dalam satu loop kontinu.
- Tidak ada teks lain di section ini.

### 7.5 Intro — "Wie wij zijn"
- Label kecil: "Wie wij zijn"
- Heading: "De creatives van Aperture Journal"
- Paragraf (verbatim, Belanda): "Geen loggggg bureauproces. Wij zijn een club makers die snel schakelt en meedenkt. Gevat, voordat je…"
  - PERHATIAN: "loggggg" adalah lelucon tipografi yang memang tertulis begitu di copy aslinya — JANGAN "diperbaiki" menjadi "log".
  - Paragraf terpotong di "voordat je…" (elipsis ada di copy aslinya sebagaimana tercatat).
- Tautan: "MEER OVER ONS" (menuju halaman Over).
- Tidak ada gambar yang tercatat di section ini.

### 7.6 Recent Werk
- Label: "Niet te missen, wel te delen. Hier een greep uit wat we maken."
- Heading: "Recent Werk"
- Tiga kartu proyek besar, berurutan:
  1. P. VAN DER WEL
  2. OBIDA
  3. HENDRIK FC
- Kartu tampil di atas latar biru cerah (bidang biru vivid) dengan karya seni stiker yang playful (capture Awwwards menunjukkan stiker burung pink untuk "AJ RUN CLUB" — lihat section 12).
- Tombol setelah kartu: "BEKIJK ONS WERK" (menuju halaman Werk).
- Deskripsi/detail tiap proyek TIDAK tercatat — lihat section 12.

### 7.7 Wat we Doen (section layanan di homepage)
- Label: "Onze diensten"
- Heading: "Wat we Doen"
- Tiga kartu layanan, masing-masing dengan poster video dan satu baris pendek:
  1. ANIMATIE — "2D, 3D en motion graphics die blijven hangen"
  2. VIDEO — "Jouw verhaal, op beeld"
  3. SOCIAL — "Social content die je laat stoppen met scrollen"
- Tautan "Ontdek meer" kedua mengikuti kartu-kartu ini (tujuan tautan tidak tercatat — lihat section 12).
- Video kartu layanan: ketiganya melaporkan "Unable to play media" saat observasi — poster terlihat, pemutaran video tidak tersedia di browser observasi. Video diganti stand-in (poster) di replika dan dicatat sebagai perbedaan.

### 7.8 Team — "ABCDEF-Team"
- Label: "De creatives van Aperture Journal"
- Heading: "ABCDEF-Team" (permainan kata dari nama studio: tim "ABCDEF" untuk "Aperture Journal").
- Enam foto portrait dalam satu baris, berurutan: Bas, Joris, Femke, Sem, Noor, Luuk.
- Tombol: "Ontdek meer over ons" (menuju halaman Over).
- Foto tim adalah foto portrait; isi tiap foto TIDAK dideskripsikan lebih lanjut dalam observasi — lihat section 12.

### 7.9 Closing CTA
- Heading: "Ook iets in Beweging brengen?"
- Baris: "Zeg waar je mee zit. Wij maken het zichtbaar."
- TIDAK ADA tombol, tautan, atau form yang tercatat di section ini.

### 7.10 Footer (bawah semua halaman)
- Tiga kolom:
  - NAVIGATIE: Over, Werk, Wat we doen, Contact, FAQ
  - CONTACT: Kanaalkade 15, 0000 AA Valmarin, hello@aperturejournal.example, (000) 203 21 18
  - SOCIALS: Instagram, Vimeo, LinkedIn
- Baris penutup: "©2026 Aperture Journal", Privacyverklaring, Algemene voorwaarden, "© Design by Daan".
- Urutan persis baris penutup sebagaimana tercatat: "©2026 Aperture Journal", Privacyverklaring, Algemene voorwaarden, "© Design by Daan".
- Href tautan footer (FAQ, Privacyverklaring, Algemene voorwaarden, Instagram, Vimeo, LinkedIn): TIDAK tercatat — lihat section 12.

### 7.11 Banner cookie
- Muncul di kanan bawah pada kunjungan pertama.
- Teks: "Zone 1 | Notitie" dan tombol "Accepteer".
- Isi "Notitie" selengkapnya TIDAK tercatat — lihat section 12.
- Banner cookie ini ADA di situs asli — jangan dihapus dari replika (berbeda dengan ANOTHER CASE yang tidak punya banner cookie).

## 8. KOMPONEN & INTERAKSI
- Ticker "HELLO WORLD": teks berulang di atas halaman, warna aksen biru.
- Navigasi pil: pil putih di tengah header berisi OVER / WERK / WAT WE DOEN; CONTACT dengan dot biru di kanan.
- Headline hero variable-font: huruf merakit dan berubah berat/bentuk saat load dan saat gerakan mouse (variable-font interaction — disorot Awwwards sebagai "Hero Variable Font Interaction"). Keadaan akhir: teks normal yang bisa dibaca ("BRENGT JE MERK" / "IN BEWEGING"). JANGAN bekukan huruf di tengah animasi sebagai teks final.
- Hero pinned: hero dipin sementara section berikutnya meluncur di atasnya; scroll maju lambat; tautan "Ontdek meer" melompat ke intro.
- Marquee logo klien: loop terus-menerus, deret diulang 3x.
- Kartu proyek: tiga kartu besar di atas latar biru cerah dengan stiker playful.
- Kartu layanan: dipimpin video (poster terlihat; pemutaran melaporkan "Unable to play media" di browser observasi).
- Team: section yang digerakkan scroll ("About Us Team Scroll" menurut Awwwards).
- Loader: Awwwards menyorot "Loader" sebagai elemen yang disorot — TAPI tampilan loader TIDAK dideskripsikan dalam observasi (tidak ada warna, teks, atau animasi loader yang tercatat) — lihat section 12. Jangan mengarang loader.
- State komponen: loading state (loader) tidak terdeskripsi; empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA yang teramati di situs ini. Hover state: tidak diverifikasi sistematis.
- Elemen yang disorot Awwwards (sebagai label, bukan deskripsi): Loader, Hero Variable Font Interaction, Services Page Hero and Scroll, About Us Team Scroll, Services Cards Interaction.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Headline hero terdistorsi/bergelombang saat load | load | Huruf headline raksasa meregang/terdistorsi dan bergelombang saat load ("RREN…" / "Social content, video's & animatie"), lalu menetap dalam hitungan detik menjadi "BRENGT JE MERK IN BEWEGING" (baris kedua serif) | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 2 | Marquee logo klien | auto | Strip logo klien di bawah hero (REUZ, Jansma, Stadsarchief Noord, Hartaid, OBIDA, Source, Hendrik FC — tiga salinan di halaman) bergulir ke kiri terus-menerus | ≈1 posisi logo per ~4,15 detik (sampling piksel) | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 3 | Badge melingkar "THIS IS HOW WE SCROLL" berotasi | auto | Badge melingkar kanan bawah berubah orientasi antar tampilan, mengindikasikan rotasi lambat | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 4 | Deck kartu "Recent Werk" menumpuk saat scroll | scroll | Kartu work menumpuk saat scroll: "P. VAN DER WEL" di depan dengan "HENDRIK FC" dan "SOURCE" mengintip di belakang dalam bingkai berwarna (merah, biru, kuning/krem); scroll lebih lanjut memajukan tumpukan sehingga "Hendrik FC" ke depan | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 5 | Hover kartu work: pill "BEKIJK CASE" di posisi kursor | hover | Hover kartu work menampilkan pill biru "BEKIJK CASE" di posisi kursor pada kartu | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 6 | Tidak ada preloader | load | Tidak ada preloader; tampilan pertama langsung menangkap animasi load di tengah jalan | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 7 | Video kartu layanan: "Unable to play media" | auto | Ketiga kartu layanan (Social Content, Video, Animatie) masing-masing berisi elemen video yang bertuliskan "Unable to play media." — video tidak main di sesi ini | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 8 | Interaksi variable-font headline saat gerakan mouse | mouse | Klaim lama: huruf hero berubah berat/bentuk saat gerakan mouse — tidak teramati di sesi ini (mouse tidak digerakkan/dites di atas hero) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan mouse di atas hero dan catat perubahan huruf |
| 9 | Hero pinned (section berikutnya meluncur di atas hero) | scroll | Klaim lama dari riset/Fase 0: hero dipin sementara section berikutnya meluncur di atasnya; scroll maju lambat; tautan "Ontdek meer" melompat ke intro — tidak terkonfirmasi di observasi live batch 14 | tidak tercatat | TIDAK terverifikasi di observasi |
| 10 | Ticker "HELLO WORLD" | auto | Klaim lama: ticker tipis berulang di atas halaman, warna aksen biru — tidak terkonfirmasi di observasi live batch 14 | tidak tercatat | TIDAK terverifikasi di observasi |
| 11 | Team scroll ("About Us Team Scroll") | scroll | Klaim lama: section tim digerakkan scroll — tidak terkonfirmasi di observasi live batch 14; section "Wie wij zijn" teramati dengan dua foto polaroid miring yang tumpang-tindih dan stiker "AJ RUN CLUB", tanpa perilaku scroll tim yang teramati | tidak tercatat | TIDAK terverifikasi di observasi |
| 12 | Loader | load | Awwwards menyorot "Loader", tetapi observasi live batch 14 justru menunjukkan tidak ada preloader (lihat baris 6) | tidak tercatat | TIDAK terverifikasi di observasi |
| 13 | Services Cards Interaction | hover | Hanya label Awwwards; perilaku persis interaksi kartu layanan tidak tercatat dan tidak dites di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati interaksi hover/klik pada kartu layanan |
| 14 | Services Page Hero and Scroll (halaman Wat We Doen) | scroll | Hanya label Awwwards; halaman tidak dibuka dan perilaku hero/scroll-nya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman Wat We Doen dan amati hero serta scroll-nya |
| 15 | Fade-in section saat scroll | scroll | Tidak ada fade-in yang teramati jelas di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan dan catat apakah section fade/slide masuk |
| 16 | Klik kartu work / menu navigasi | klik | Tidak ada klik pada kartu work atau menu yang dites di sesi ini; perilaku setelah klik (buka case / pindah halaman) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kartu work dan tiap item menu, catat tujuannya |
| 17 | Isi dan pemutaran video kartu layanan | auto | Video kartu layanan tidak main di sesi ini ("Unable to play media"); isi dan animasi video yang sebenarnya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video kartu layanan di browser lain dan catat isinya |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya "alur": navigasi — klik menu → halaman (Over/Werk/Wat We Doen/Contact); klik logo → homepage; klik "MEER OVER ONS" / "Ontdek meer over ons" → Over; klik "BEKIJK ONS WERK" → Werk; klik "Ontdek meer" (hero) → melompat ke intro; klik "Accepteer" pada banner cookie → banner ditutup (fungsi banner yang teramati: tombol "Accepteer" ada di banner).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat angkanya dalam observasi ini).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (Awwwards DEV Award mencatat Responsive Design 7.60/10, tetapi layout per ukuran layar tidak dideskripsikan dalam observasi.)
- Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero selain tautan "Ontdek meer ↓"; tidak ada tombol/tautan/form di section closing CTA.
- Tidak ada popup atau modal (selain banner cookie yang memang ada).
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada harga, tanggal, atau statistik angka yang tercatat di homepage (selain tahun "©2026" di footer dan skor Awwwards, yang bukan isi halaman situs itu sendiri).

## 12. YANG BELUM PASTI
- Loader: Awwwards menyorot "Loader" sebagai elemen unggulan, tetapi observasi tidak mencatat warna latar, teks, bentuk, atau animasi loader. Jangan mengarang loader — replika TIDAK membangun loader sampai tampilannya terverifikasi.
- KONFLIK observasi live batch 14 (23 Nov 2026) vs dokumen lama: live menunjukkan TIDAK ADA preloader — label Awwwards "Loader" tidak terkonfirmasi (lihat §8A baris 6 dan 12); hero pinned, ticker "HELLO WORLD", dan "About Us Team Scroll" juga tidak terkonfirmasi live (lihat §8A baris 9–11); navigasi pil live berisi "Aperture* journal", Werk, Wie wij zijn, Diensten, Contact, "Bel ons" — berbeda dari label menu di §8 (OVER / WERK / WAT WE DOEN). Stiker "AJ RUN CLUB" terkonfirmasi live di section "Wie wij zijn" (sebelumnya hanya terlihat di capture Awwwards sebagai "AJ RUN CLUB").
- Judul halaman (title tag) homepage dan tiap halaman: tidak tercatat.
- Isi halaman Werk (/werk): hanya URL yang terverifikasi; layout, heading, daftar proyek lengkap, dan detail tiap proyek tidak tercatat. Tiga nama proyek (P. VAN DER WEL, OBIDA, HENDRIK FC) diketahui dari section Recent Werk di homepage; apakah ketiganya tampil di halaman Werk dan dalam bentuk apa, tidak terverifikasi.
- Isi halaman Contact (/contact): hanya URL yang terverifikasi; layout dan apakah ada form kontak tidak tercatat. Detail kontak di halaman ini diambil dari footer (berlaku di seluruh situs).
- Isi halaman Over (/over): hanya URL yang terverifikasi; isi tidak tercatat.
- Isi halaman Wat We Doen (/wat-we-doen): URL mengikuti pola menu dan belum terverifikasi satu per satu; isi tidak tercatat.
- URL FAQ: ada di footer/menu, tetapi URL-nya tidak tercatat; isi halaman FAQ tidak tercatat.
- Href tautan footer: Privacyverklaring, Algemene voorwaarden, Instagram, Vimeo, LinkedIn — URL tidak tercatat. Href mailto: untuk hello@aperturejournal.example tidak terverifikasi; href tel: untuk (000) 203 21 18 tidak terverifikasi.
- Tujuan tautan "Ontdek meer" kedua (setelah kartu layanan, §7.7): tidak tercatat.
- Isi visual video hero/canvas: tidak dideskripsikan dalam observasi (homepage dipimpin video/canvas; sangat sedikit teks yang bisa diekstrak).
- Deskripsi/detail tiap kartu proyek (P. VAN DER WEL, OBIDA, HENDRIK FC): tidak tercatat. "AJ RUN CLUB" dan stiker burung pink hanya terlihat di capture Awwwards, bukan di teks live — jangan diperlakukan sebagai teks live.
- Isi tiap foto tim (Bas, Joris, Femke, Sem, Noor, Luuk): hanya nama yang tercatat; foto adalah portrait, deskripsi visual tiap foto tidak tercatat.
- Isi lengkap "Notitie" pada banner cookie: hanya judul "Zone 1 | Notitie" dan tombol "Accepteer" yang tercatat.
- Paragraf intro terpotong di "Gevat, voordat je…" — kelanjutan kalimat tidak tercatat (elipsis ada di copy sebagaimana tercatat).
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat secara spesifik.
- Warna aksen biru: dideskripsikan dengan kata-kata saja; TIDAK ADA hex untuk biru itu — jangan mengarang hex.
- Layout tablet/mobile: belum terverifikasi.
- Beberapa gambar gagal dimuat di browser observasi (Fase 0) — konten visual yang gagal dimuat tidak bisa dideskripsikan.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada harga live/stok/feed — tidak berlaku; video adalah konten yang tidak bisa direplikasi mentah (lihat laporan perbedaan).
- Foto/gambar berhak cipta: foto tim, poster video, dan karya proyek tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (bidang warna + label) dan mencatatnya sebagai perbedaan di laporan verifikasi.
