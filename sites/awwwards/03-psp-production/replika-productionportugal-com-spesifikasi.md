# SPESIFIKASI REPLIKA — Monograph House (Monograph House)
# URL: https://monographhouse.example
# JENIS SITUS: Company profile / landing page (jasa produksi film)
# Tanggal observasi: 22 Nov 2026 (Fase 1: 14:35–14:46 WIB; Fase 0: 19:31–19:48 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-2026-11-22.md bagian "3. Monograph House"
# (observasi live 22 Nov 2026) dan ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md
# bagian "03. Monograph House" (Fase 0). Spesifikasi ini HANYA didasarkan pada kedua catatan itu.

---

## 1. IDENTITAS
- Nama situs: Monograph House (Monograph House)
- URL: https://monographhouse.example
- JENIS SITUS: Company profile / landing page — studio produksi film & komersial yang mempresentasikan jasa produksi, karya (work), sutradara (directors), klien, lokasi, dan kontak. Bukan toko, bukan blog, bukan portofolio perorangan, bukan SaaS.
- Award: Site of the Day, 18 Nov 2026 — 7.33/10; Developer Award 7.56/10. Oleh Quillon & Rhea Marsh. Teknologi: jQuery, GSAP, Webflow.
- Tags (Awwwards): Business & Corporate, Film & TV, Photography, Parallax, Portfolio, Gallery, Photo & Video, Microinteractions, 404 pages.
- Deskripsi (Awwwards): "Monograph House is a senior-led film & commercial studio based in Northmere & Valmarin, with 25+ years of experience in film & commercial production service."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan di mana pun yang teramati.
- Halaman utama (ditiru dulu): Homepage — https://monographhouse.example — memuat hero work-list, intro, socials strip, pink section, clients, dan footer/kontak. Work adalah section homepage (anchor "#work") yang mencantumkan ~80 proyek.
- Halaman 2: Directors — https://monographhouse.example — dicapai dari nav "[ DIRECTORS ]".
- Halaman 3: Clients — https://monographhouse.example — dicapai dari nav "[ CLIENTS ]".
- Halaman 4: Locations — https://monographhouse.example — dicapai dari nav "[ LOCATIONS ]".
- Halaman 5: About — https://monographhouse.example — dicapai dari nav "[ ABOUT ]".
- Halaman 6: Contact — https://monographhouse.example — dicapai dari nav "[ CONTACT US ]".
- Hierarki: Home → lima halaman utama (Directors, Clients, Locations, About, Contact); entri proyek berada di bawah Work (section homepage, anchor #work).
- Urutan replikasi: Homepage + Work (anchor homepage) + Contact, lalu Directors dan Clients (halaman terpenting menurut Fase 0); Locations dan About hanya kerangka karena isinya tidak tercatat.
- Sifat konten: STATIS (teks dan angka tetap). Tidak ada harga live, stok, feed, atau data API. Video: video hero fullscreen dan preview video saat hover pada tile proyek. Tanpa audio, peta, atau 3D yang teramati. Toggle bahasa "ENG" di header (multi-bahasa; bahasa lain tidak dienumerasi). Tema terang menurut Fase 0; tanpa toggle gelap/terang. (KONFLIK CATATAN: Fase 1 mencatat situs black-dominant dengan teks putih — lihat §12.)
- Halaman 404: Awwwards menyorot "404 Page" sebagai salah satu yang menonjol, tetapi isi/tampilannya tidak tercatat dalam observasi — lihat §12.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam pekat #000000 (dipublikasikan Awwwards) — black-dominant menurut Fase 1.
- Aksen hot pink: #FF0063 (dipublikasikan Awwwards) — dipakai sebagai: warna flood/transisi fullscreen (preloader dan transisi scroll), dan warna blok media/preview di hero. Pink adalah warna transisi fullscreen.
- Teks utama: putih ~#FFFFFF (perkiraan).
- Item work-list terpilih: latar putih, teks hitam (inverted).
- Tidak ada warna aksen lain yang tercatat. Tidak ada border radius dan tidak ada bayangan yang tercatat — desain datar, blok hitam/putih/pink yang tajam.

## 4. TIPOGRAFI
- Display: grotesque condensed berat (heavy condensed bold grotesque), huruf kapital semua, headline sangat besar. Dipakai untuk headline raksasa ("WE'RE A LEADING PREMIUM FULL-SCALE PRODUCTION SERVICE PARTNER IN NORTHMERE AND VALMARIN", "WE BRING EVEN THE MOST CHALLENGING BRIEFS TO LIFE — WITHOUT STRESS", "SKIP THE HESITATION. COME SAY HI").
- Label/meta: huruf kapital kecil, berformat bracket — "[ WORK ]", "[ DIRECTORS ]", "[ CLIENTS ]", "[ LOCATIONS ]", "[ ABOUT ]", "[ ENG ]", "[ CONTACT US ]", "[ X/TWITTER ]", "[ FACEBOOK ]", "[ INSTAGRAM ]". Dipakai untuk nav dan meta.
- Hierarki: giant headline → numbered work lists → small meta text.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed berat yang mirip.
- Radius sudut: 0 (tidak ada sudut membulat yang tercatat; desain datar, blok tajam). Bayangan: tidak ada yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed; elemen edge-to-edge; blok hitam/putih/pink yang tajam.
- Header: satu baris. Logo "MGH° PRODUCTION" kiri-atas; nav bracketed kanan-atas ("[ WORK ]", "[ DIRECTORS ]", "[ CLIENTS ]", "[ LOCATIONS ]", "[ ABOUT ]", "[ ENG ]", "[ CONTACT US ]").
- Hero: dua daftar work bernomor berdampingan (kiri: recent commercials; kanan: recent long format); blok media/preview hot pink di kanan; kontrol BACK/NEXT.
- Pink section: saat scroll, seluruh viewport dibanjiri hot pink (#FF0063).
- Jarak antar-section dan lebar maksimum: tidak tercatat secara numerik — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Preloader/transisi hot pink fullscreen
2. Header (logo kiri, nav bracketed kanan)
3. Hero — video fullscreen + dua work list berdampingan ("recent commercials" dan "recent long format") + blok media pink di kanan + kontrol BACK/NEXT
4. Intro — paragraf tentang senior executive producers
5. Socials strip — [ X/TWITTER ] [ FACEBOOK ] [ INSTAGRAM ]
6. Pink section — viewport dibanjiri hot pink, headline raksasa "®WE'RE A LEADING PREMIUM FULL-SCALE [PRODUCTION] SERVICE [PARTNER]" dengan white block-wipe reveal, film still kecil, "Film · TV · Commercials · Photography / Senior-led. Fast. Seamless" + quote
7. Clients — "115+ BRANDS ALL AROUND THE WORLD" + pill buttons klien
8. Footer/Contact — "SKIP THE HESITATION. COME SAY HI", email, alamat Northmere dan Valmarin, telepon, "Terms & Conditions", "Privacy policy"

Halaman Directors (/directors): isi tidak tercatat — kerangka saja (lihat §12).
Halaman Clients (/clients): isi tidak tercatat di luar daftar klien homepage — kerangka + daftar klien yang tercatat (lihat §12).
Halaman Locations (/locations): isi tidak tercatat — kerangka saja (lihat §12).
Halaman About (/about-us): isi tidak tercatat — kerangka saja (lihat §12).
Halaman Contact (/contact-us): header + isi kontak yang sama dengan footer homepage + footer (lihat §7.8).

## 7. PER SECTION
### 7.1 Preloader / transisi
- Layar hot pink fullscreen (#FF0063) sebagai preloader/transisi. Bentuk persisnya: "pink blob/wipe follows load and scroll" — blob/wipe pink mengikuti load dan scroll. Tidak ada teks, angka persen, atau elemen lain yang tercatat di dalam preloader — JANGAN dikarang.
- Pink juga dipakai sebagai warna transisi fullscreen antar tampilan/scroll (scroll membanjiri viewport pink).

### 7.2 Header (satu baris, semua halaman)
- Kiri: logo "MGH° PRODUCTION" (teks "MGH°" dengan simbol derajat, diikuti "PRODUCTION").
- Kanan: nav bracketed, berurutan: "[ WORK ]" / "[ DIRECTORS ]" / "[ CLIENTS ]" / "[ LOCATIONS ]" / "[ ABOUT ]" / "[ ENG ]" / "[ CONTACT US ]".
- "[ ENG ]" adalah toggle bahasa di header (multi-bahasa; bahasa lain tidak dienumerasi).
- Tidak ada elemen header lain yang tercatat (tidak ada jam live, tombol CTA terpisah, kolom pencarian, ikon keranjang/akun).

### 7.3 Hero
- Video hero fullscreen (isi video tidak tercatat — video tidak ter-render di browser observasi; lihat §12). Video diganti stand-in di replika.
- Dua work list berdampingan, di bawah/di atas video hero (posisi relatif terhadap video tidak tercatat persis — lihat §12):
  - Kiri — "recent commercials" (bernomor 01–07):
    01 VELTMANN MARLIN
    02 SNAPIT HOKUTO WIDEFLIP
    03 KAZEHA WASP 1000
    04 STATE OF CRAFT
    05 ALTAVE SNAKE HIPS
    06 GALERIAS NORTE
    07 LUMAVEX QLED
  - Kanan — "recent long format" (7 item; penomoran tidak tercatat di research — JANGAN tambah nomor):
    TIDE SISTERS
    SIB: INTERNACIONAL
    RIDE WITH NOLAN REEVE
    NIGHTSHADE ACADEMY
    VAULT RUN: SEASON 5
    SEA OF HOURS
    YOU CAN DANCE NORTHMERE
  - PENTING: ejaan "SIB: INTERNACIONAL" disalin apa adanya — JANGAN "diperbaiki" menjadi "INTERNATIONAL".
- Item yang terpilih tampil inverted (latar putih, teks hitam).
- Blok media/preview hot pink di kanan — preview video saat hover pada tile/item proyek (video diganti stand-in di replika).
- Kontrol BACK/NEXT (teks persis "BACK" dan "NEXT" — posisi dan bentuknya tidak tercatat detail; lihat §12).
- Work mencantumkan ~80 proyek secara keseluruhan (angka "~80" dari Fase 0; hanya 14 judul di atas yang tercatat verbatim — judul proyek lainnya TIDAK tercatat, jangan dikarang).
- Headline lain yang tercatat di situs (posisi section-nya tidak tercatat persis — lihat §12): "WE BRING EVEN THE MOST CHALLENGING BRIEFS TO LIFE — WITHOUT STRESS".

### 7.4 Intro
- Paragraf intro tentang senior executive producers. Teks verbatim paragraf ini TIDAK tercatat dalam research — JANGAN dikarang (lihat §12). Replika memakai penanda bahwa teks intro tidak terekam verbatim.

### 7.5 Socials strip
- Tiga tautan bracketed, berurutan: "[ X/TWITTER ]" / "[ FACEBOOK ]" / "[ INSTAGRAM ]".
- URL tujuan tautan tidak tercatat — JANGAN dikarang (lihat §12).

### 7.6 Pink section
- Saat scroll, seluruh viewport dibanjiri hot pink (#FF0063).
- Headline raksasa putih, verbatim: "®WE'RE A LEADING PREMIUM FULL-SCALE [PRODUCTION] SERVICE [PARTNER]" — dengan simbol "®" di awal dan kata "[PRODUCTION]" dan "[PARTNER]" dalam bracket (seperti tercatat di research). Headline diungkap dengan white block-wipe text reveal (blok putih menyapu teks saat masuk viewport).
- Bentuk headline yang sama juga tercatat sebagai: "WE'RE A LEADING PREMIUM FULL-SCALE PRODUCTION SERVICE PARTNER IN NORTHMERE AND VALMARIN" (tanpa ® dan tanpa bracket) — kedua bentuk ini dicatat di research; replika memakai bentuk dengan ® dan bracket di pink section (sesuai layout top→footer research) dan bentuk tanpa bracket TIDAK ditambah sebagai headline kedua (jangan menggandakan elemen).
- Film still kecil: dark doorway (pintu gelap), car outside (mobil di luar).
- Teks kecil, verbatim: "Film · TV · Commercials · Photography" dan "Senior-led. Fast. Seamless".
- Quote tentang filmmakers feeling looked after — teks verbatim quote TIDAK tercatat dalam research — JANGAN dikarang (lihat §12).

### 7.7 Clients
- Headline, verbatim: "115+ BRANDS ALL AROUND THE WORLD".
- Pill buttons klien (nama persis seperti tercatat, berurutan): TMK, Elsewhere, Altillo, Tempo Films, Quay, vrnfilm, Wafer.
- Daftar klien lengkap (di luar 7 nama di atas) tidak tercatat — JANGAN dikarang (lihat §12).

### 7.8 Footer / Contact (bawah homepage; isi yang sama di halaman Contact)
- Headline, verbatim: "SKIP THE HESITATION. COME SAY HI".
- Email: hello@monographhouse.example, hello@monographhouse.example.
- Northmere: "RUA DOS FARÓIS 16, 0000-000 PORTO ALVA", telepon "+000 200 000 660".
- Valmarin: "PASSEIG DEL FAR 17 CORVIA 000000".
- Tautan legal: "Terms & Conditions", "Privacy policy".
- Tidak ada teks footer lain yang tercatat (tidak ada baris copyright, tidak ada kredit "crafted by", tidak ada alamat email/telepon lain — JANGAN ditambah).

## 8. KOMPONEN & INTERAKSI
- Hover pada item work-list menukar blok media pink (preview video item yang di-hover; di replika diganti stand-in siluet/gradien).
- Item work-list terpilih tampil inverted (latar putih, teks hitam).
- Scroll membanjiri viewport pink (pink flood) + block-wipe text reveal pada headline pink section (blok putih menyapu teks).
- Preloader/transisi pink fullscreen (pink blob/wipe mengikuti load dan scroll).
- Parallax: tag "Parallax" tercatat di Awwwards, tetapi perilaku parallax spesifiknya tidak tercatat — JANGAN dikarang (lihat §12).
- Kontrol BACK/NEXT pada hero work-list (cara kerja persisnya — apakah mengganti item terpilih atau menggeser daftar — tidak tercatat; replika memakai perilaku paling dekat: mengganti item terpilih ke item sebelum/berikutnya).
- Toggle bahasa "[ ENG ]" di header (bahasa lain dan perilaku ganti bahasa tidak tercatat — lihat §12).
- State komponen: loading state teramati (preloader pink). Empty/no-data state, error state, disabled state: tidak ada di situs ini (tidak tercatat). Filter/sort/search: tidak ada yang tercatat. Pagination/load more/infinite scroll: tidak ada yang tercatat. Hover state tautan nav: tidak diverifikasi sistematis. Active/selected state: teramati hanya pada item work-list (inverted).
- Video: video hero fullscreen + preview video hover pada tile proyek — keduanya diganti stand-in di replika dan dicatat sebagai perbedaan di laporan verifikasi.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader/transisi pink fullscreen | load | Layar penuh magenta/pink solid saat load pertama; hero lalu tetap hitam ~5–10 detik sebelum video muncul; nav dan daftar work 14 item sudah terlihat seketika, jadi halaman bisa dipakai sebelum video hero mulai | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 2 | Hover work-list ganti blok media pink | hover | Klaim lama: blok media pink berganti ke preview video item yang di-hover. Live: hover TIDAK mengubah video itu sendiri; hover hanya menampilkan bracket sudut hijau di sekitar baris proyek | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 22) |
| 3 | Pink flood + block-wipe text reveal saat scroll | scroll | Section intro magenta panjang/pinned secara efek (menghabiskan beberapa halaman scroll); headline "WE'RE A LEADING PREMIUM FULL-SCALE PRODUCTION SERVICE" di-reveal oleh mask blok putih yang di-scrub oleh scroll, bukan oleh waktu — mask masih menutupi kata-kata setelah tunggu 3 detik saat diam, dan baru terhapus setelah scroll ~0,5 halaman lebih lanjut; scroll lebih jauh melewati daftar work ke section overlay halftone/titik yang sebagian besar hitam, lalu ke footer | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 4 | Item work-list terpilih inverted | hover | Item terpilih tampil inverted (latar putih, teks hitam) | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Parallax | scroll | Tag "Parallax" tercatat di Awwwards, tetapi perilaku parallax spesifiknya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati efek parallax per section saat scroll |
| 6 | Video hero fullscreen — reel auto-advance | auto | Hero adalah video reel yang auto-advance: klip berubah di setiap screenshot ~5 detik (grup berjalan → pria mengocok cocktail → motor wheelie → alun-alun bersalju); bar progres putih terisi di samping item yang sedang main; interval klip persis tidak tercatat; video lambat mulai (~10 detik hitam/magenta dulu) meski halaman selebihnya termuat seketika | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 7 | Hover "WORK" buka dropdown | hover | Hover "WORK" membuka dropdown "[Commercials]" / "[Long Format]" dengan bracket sudut hijau | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 8 | Hover baris proyek: bracket sudut hijau | hover | Hover baris proyek menampilkan bracket sudut hijau di sekitarnya; baris yang sedang main menunjukkan bar progres putihnya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 9 | Klik "NEXT": white wipe/flash, reel maju | klik | "NEXT" memicu wipe/flash putih seketika — hero menjadi putih solid dengan hanya fragmen judul berikutnya yang terlihat, lalu klip baru termuat (<3 detik); reel maju (KAZEHA WASP 1000 → ALTAVE SNAKE HIPS, lalu auto-advance ke GALERIAS NORTE dalam 3 detik) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 10 | Klik baris proyek: lompat reel, TIDAK navigasi | klik | Klik baris proyek ("[01] VELTMANN MARLIN") TIDAK bernavigasi: ia melompatkan reel ke proyek itu ("VELTMANN MARLIN / Made by TBC / Director Dario Quint") dan mengisi bar progresnya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 11 | Transisi overlay halftone/titik hitam saat scroll ke footer | scroll | Scroll melewati daftar work masuk ke section overlay halftone/titik yang sebagian besar hitam, lalu ke footer "SKIP THE HESITATION. COME SAY HI" / "SAY HI" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 22) |
| 12 | Animasi subpage "[Commercials]" / "[Long Format]", halaman detail proyek, form kontak | — | Tidak teramati sama sekali | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka subpage "[Commercials]" / "[Long Format]", satu halaman detail proyek, dan form kontak, lalu catat animasi load/scroll/hover/kliknya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi: klik nav → halaman (Directors/Clients/Locations/About/Contact) atau anchor #work; klik "[ CONTACT US ]" → halaman Contact; klik logo → homepage.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi (tidak ada form yang tercatat).

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat secara eksplisit di research Fase 1 (observasi 22 Nov 2026, 14:35–14:46 WIB, di halaman Awwwards + live site). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar (daftar work menumpuk vertikal di layar sempit) dan menandainya sebagai asumsi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA yang tercatat selain nav "[ CONTACT US ]" dan kontrol BACK/NEXT.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat; tidak ada audio, peta, penampil 3D, atau embed sosial yang tercatat; tidak ada toggle gelap/terang yang tercatat; tidak ada komentar, widget chat, atau tombol "back to top" yang tercatat.
- Tidak ada harga, tanggal, atau statistik lain yang tercatat selain "25+ years", "~80 proyek", dan "115+ BRANDS".

## 12. YANG BELUM PASTI
- Teks verbatim paragraf intro tentang senior executive producers — TIDAK tercatat di research; jangan dikarang.
- Teks verbatim quote di pink section tentang filmmakers feeling looked after — TIDAK tercatat; jangan dikarang.
- Isi video hero fullscreen — tidak ter-render di browser observasi (hero videos tidak termuat); deskripsi isi video tidak tercatat.
- Isi preview video hover pada tile proyek — tidak tercatat; hanya diketahui ada preview video saat hover.
- Judul proyek Work di luar 14 judul yang tercatat di §7.3 — Work mencantumkan ~80 proyek, tetapi 66+ judul lainnya tidak tercatat; jangan dikarang.
- Penomoran daftar "recent long format" — tidak tercatat; replika tidak memberi nomor pada daftar ini.
- Posisi relatif video hero terhadap dua work list, dan posisi/bentuk persis kontrol BACK/NEXT — tidak tercatat detail.
- Posisi section persis headline "WE BRING EVEN THE MOST CHALLENGING BRIEFS TO LIFE — WITHOUT STRESS" — tercatat sebagai headline situs, tetapi section-nya tidak dipetakan di research; replika menampilkannya sebagai headline di bawah hero (sebelum intro) dan menandai posisinya sebagai tidak terverifikasi.
- KONFLIK CATATAN (perlu dicek ulang di situs asli): Fase 0 mencatat "Tema terang", sedangkan Fase 1 mencatat situs black-dominant dengan teks putih dan warna Awwwards #000000. Spesifikasi ini mengikuti Fase 1 (black-dominant, didukung hex Awwwards #000000 dan #FF0063); konflik dicatat di sini.
- KONFLIK OBSERVASI LIVE 23 Nov 2026 (batch 22): (a) baris work tampak seperti link tetapi hanya pemilih reel — klik baris proyek TIDAK bernavigasi, hanya melompatkan reel ke proyek itu; (b) hover pada item work-list TIDAK menukar blok media/preview video seperti dicatat riset — hover hanya menampilkan bracket sudut hijau, video tidak berubah; (c) mask blok putih headline pink section di-scrub oleh scroll, bukan oleh waktu; (d) video hero lambat mulai (~10 detik hitam/magenta dulu) meski halaman selebihnya termuat seketika.
- Subpage "[Commercials]" / "[Long Format]", halaman detail proyek individual, dan form kontak — belum teramati (observasi live 23 Nov 2026).
- Isi halaman Directors (/directors), Locations (/locations), About (/about-us) — tidak tercatat sama sekali; replika hanya kerangka dengan penanda.
- Isi halaman Clients (/clients) di luar daftar 7 nama klien dan headline "115+ BRANDS ALL AROUND THE WORLD" — tidak tercatat.
- Isi halaman 404 — Awwwards menyorotnya, tetapi tampilannya tidak tercatat.
- URL tujuan tautan sosial ([ X/TWITTER ] [ FACEBOOK ] [ INSTAGRAM ]) — tidak tercatat.
- Bahasa lain selain ENG dan perilaku toggle bahasa "[ ENG ]" — tidak dienumerasi/tidak tercatat.
- Perilaku parallax spesifik (tag Awwwards "Parallax") — tidak tercatat.
- Jarak antar-section, lebar maksimum, dan padding sisi — tidak tercatat secara numerik.
- Layout tablet/mobile — belum terverifikasi.
- Href nav (apakah "[ WORK ]" mengarah ke /#work atau #work; href "[ ENG ]") — tidak diverifikasi satu per satu; Fase 0 mencatat Work sebagai anchor "#work".
- Foto/gambar berhak cipta: semua foto/video (film stills, preview proyek) tidak bisa disalin mentah — replika memakai stand-in (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada konten dinamis yang tercatat — semua konten diperlakukan sebagai statis (snapshot observasi 22 Nov 2026).
