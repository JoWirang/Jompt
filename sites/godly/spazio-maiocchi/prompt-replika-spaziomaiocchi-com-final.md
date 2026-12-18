# Prompt Replika 1:1 — Bramble Labs Craft — https://bramblelabscraft.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Bramble Labs Craft — https://bramblelabscraft.example

Gabungan No. 363 (DPS batch 33, Godly). Diobservasi live 27 Nov 2026 di Env 2 (observasi ulang; Env 1 hanya menampilkan layar hitam). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada setiap tautan navigasi ("Agenda", "About", "Rent", "Instagram", "Newsletter") dan pada kartu agenda 1, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang diterima atau ditutup.

## 1. Identitas

- Nama situs: Bramble Labs Craft
- URL: https://bramblelabscraft.example
- Jenis: Galeri / ruang budaya (cultural hub) di Milan — agenda pameran, halaman About, dan penyewaan ruang (Rent).
- Bahasa: Inggris (teks pada peta Google yang tertanam campuran Italia/Inggris).
- Judul tab beranda: "Bramble Labs Craft — A NEW LANGUAGE".
- Tidak ada login gate atau age gate. Banner cookie terlihat selama seluruh pengamatan (tidak pernah diterima atau ditolak).
- Situs di-render JavaScript (aplikasi Vue); di Env 1 hanya layar hitam, di Env 2 berhasil dirender.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Beranda didominasi hitam pekat dan putih. Latar hero hitam, monogram "SM" putih terang, sangat besar dan tebal, dengan sudut-sudut membulat.
- Monogram raksasa yang sama tampil hitam pekat di atas foto-foto kartu agenda.
- Teks navigasi putih, berhuruf kecil, tebal sedang, di atas pil-pil berwarna abu-abu gelap tembus pandang.
- Teks kartu agenda berwarna abu-abu muda / putih pudar, berhuruf besar semua (kapital) untuk judul, dengan baris judul yang sangat besar dan tebal; baris subjudul lebih kecil; baris tanggal/status ("On view until…", "Open now") lebih kecil lagi.
- Foto-foto berwarna: hijau rumput, putih dinding dan langit biru pada kartu pertama; putih, biru, oranye, dan merah pada kartu kedua; putih, abu-abu, cokelat, dan merah muda pucat pada kartu ketiga.
- Footer: teks putih kecil di atas latar hitam.
- Banner cookie: latar abu-abu gelap, teks putih, tombol "Reject" dan "Accept" abu-abu gelap dengan teks putih.
- Saat di-hover, pil navigasi berubah menjadi abu-abu muda terang dengan teks hitam.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bilah navigasi atas yang melayang: logo "Bramble Labs Craft" di kiri, "Agenda", "About", "Rent" di tengah-kiri, dan "Instagram" serta "Newsletter" di kanan. Semua berada dalam bentuk pil-pil terpisah dengan latar gelap tembus pandang.
- Hover 2× pada tiap pil ("Agenda", "About", "Rent", "Instagram", "Newsletter"): pil yang di-hover berubah dari latar abu-abu gelap tembus pandang dengan teks putih menjadi latar abu-abu muda terang dengan teks hitam. Perubahan ini tampak seketika, tanpa gerakan, tanpa pergeseran, tanpa fade yang teramati.
- Klik pertama pada "About" tidak langsung berpindah halaman (halaman tetap beranda, hanya pil "About" yang tersorot); klik kedua pada "About" baru berpindah ke /about/. Tidak ada pesan error. Ini perilaku yang teramati di browser, bukan desain situs — lihat §12.

## 4. Hero

- Hero layar penuh: latar hitam pekat dengan monogram raksasa berwarna putih "SM" di tengah layar.
- Pemuatan pertama: saat tab pertama dibuka, layar langsung hitam pekat tanpa teks, tanpa loader, tanpa spinner, tanpa indikator pemuatan apa pun yang terlihat. Setelah menunggu 15 detik, konten sudah tampil lengkap: hero "SM" putih di atas hitam, bilah navigasi, dan banner cookie.
- Pemuatan kedua (reload): segera setelah reload, layar kembali hitam pekat; hanya banner cookie ("We use cookies." / "Reject" / "Accept") yang sudah terlihat di atas layar hitam, sementara konten aplikasi belum tampil. Setelah menunggu 5 detik, konten sudah tampil lengkap.
- Tidak ada teks loader, spinner, atau persentase pemuatan yang terlihat pada kedua pemuatan beranda. Jeda hitam ini adalah jeda render aplikasi, bukan animasi loader.
- Reload mengembalikan posisi scroll ke atas (posisi scroll sebelumnya di bagian bawah tidak dipertahankan); banner cookie muncul kembali karena tidak pernah diterima/ditolak; URL tetap https://bramblelabscraft.example

## 5. Isi homepage

- Tiga kartu agenda, masing-masing seluruh kartu adalah tautan, dengan teks kartu di tengah di atas monogram hitam raksasa.
- Kartu agenda 1: foto luar ruang (rumput hijau, struktur putih, bangunan) dengan monogram hitam raksasa "SM" yang menutupi sebagian besar layar di atas foto. Teks verbatim: "SLAM JAM PRESENTS" / "FUTURES" / "FUTURE DAYS — DAYS OF FUTURE PAST, PRESENT, AND YET TO COME" / "On view until 20.12.2025".
- Kartu agenda 2: foto interior galeri putih (lukisan biru dan oranye, karya merah di lantai) dengan monogram hitam raksasa yang sama di atas foto. Teks verbatim: "SLAM JAM" / "ARTIFACT" / "THE NEW SLAM JAM FLAGSHIP STORE" / "Open now".
- Kartu agenda 3: foto interior galeri (dinding putih, karya-karya di dinding, kursi) dengan monogram hitam raksasa yang sama di atas foto. Teks verbatim: "MARIOTTO" / "CARNEVALE" / "A MISCHIEVOUS CELEBRATION OF THE EVERYDAY" / "On view until 16.11.2025".
- Scroll beranda: foto-foto kartu agenda bergeser vertikal ke atas di belakang monogram hitam raksasa "SM", sementara monogram itu tetap berada di tengah layar dan bagian-bagian hitamnya yang terlihat berubah mengikuti posisi scroll (foto bergerak, monogram menutupi foto). Teks setiap kartu tetap berada di tengah layar di atas monogram. Gerakan ini berlangsung terus-menerus mengikuti scroll, bukan animasi berdurasi tetap; scroll ke bawah lalu ke atas mengembalikan tampilan ke posisi semula.
- Hover kartu agenda pertama (2×): tidak ada perubahan visual yang terlihat pada kartu (tidak ada perubahan warna, garis bawah, perbesaran, atau gerakan). Satu-satunya yang terjadi adalah halaman menggulir ke kartu itu agar kartu terlihat — itu adalah pengguliran oleh browser untuk menampilkan elemen, bukan animasi situs.
- Tidak ada harga atau angka lain selain tanggal "20.12.2025" dan "16.11.2025".

## 6. Footer

- Footer: "Reserved Area" dan "Cookie Policy" di kiri bawah, di atas latar hitam.
- Teks verbatim: "Reserved Area" / "Cookie Policy".
- Banner cookie melayang di tengah bawah layar, di atas semua konten, selama seluruh pengamatan beranda — teksnya hanya di §12, tidak direplika di build.

## 7. Halaman kedua — About (https://bramblelabscraft.example)

- Dibuka dengan mengklik "About" (klik kedua baru berpindah halaman); judul tab: "About — Bramble Labs Craft".
- Semua teks yang terlihat di halaman About, verbatim dan lengkap: "Bramble Labs Craft" / "Agenda" / "About" / "Rent" / "Instagram" / "Newsletter" / "Bramble Labs Craft is a cultural hub where art, design and fashion blend to shape new experiences, hosted in a former industrial building of over 1000 square meters in central Milan. The space opened in October 2017 and has since presented cross-disciplinary projects with a wide range of international partners. Through a rich program of activities, events and exhibitions curated by Slam Jam along with multiple partners from different fields such as Carhartt WIP and KALEIDOSCOPE, Bramble Labs Craft has affirmed itself as a new breed of art institution, building and nurturing a culturally conscious, new-generation audience in Italy's style and design capital." / "Since 2026, the storefront Artifact hosts the Slam Jam flagship store." / "Bramble Labs Craft" / "Via Achille Bramble Labs Craft 7" / "20129 Milano" / "The space is open by appointment from Monday to Friday." / "10 AM – 6 PM" / "To book your visit, please email: hello@bramblelabscraft.example" / "Click here for rental inquiries" / "Art direction and graphic design: Kasper-Florio with Giovanni Murolo" / "Website: Giga Design Studio" / "Reserved Area" / "Cookie Policy".
- Layout About: latar hitam; paragraf besar berwarna abu-abu muda di bagian atas; alamat dan jam buka di bawahnya; peta gelap di tengah; dua foto interior galeri berdampingan di bawah peta; kredit desain di bawah foto; "Reserved Area" dan "Cookie Policy" di kiri bawah; banner cookie yang sama tetap muncul di tengah bawah.
- Animasi di halaman About: saat peta pertama kali dimuat, tampil indikator pemuatan peta berupa busur kecil yang berputar dan teks "Caricamento in corso…" (teks pemuatan berbahasa Italia). Setelah peta selesai dimuat, indikator itu hilang dan peta gelap dengan label jalan tampil. Ini adalah indikator pemuatan, bukan animasi konten. Durasi: tidak tercatat. Tidak ada animasi lain yang teramati di halaman About; paragraf dan foto tampil statis, dan scroll halaman bersifat biasa tanpa efek parallax yang terlihat.

## 8. Animasi

- Pemuatan awal (trigger: load): layar hitam berubah menjadi hero "SM" putih di atas hitam. Tidak ada gerakan yang teramati secara langsung — perubahan ini terjadi di antara dua pengamatan yang berselang detik, bukan gerakan yang terlihat berlangsung. Ini adalah render aplikasi, bukan animasi yang terukur. Durasi: tidak tercatat.
- Scroll beranda (trigger: scroll): foto-foto kartu agenda bergeser vertikal ke atas di belakang monogram hitam raksasa "SM", sementara monogram itu tetap berada di tengah layar. Teks setiap kartu tetap berada di tengah layar di atas monogram. Gerakan ini berlangsung terus-menerus mengikuti scroll, bukan animasi berdurasi tetap; scroll ke bawah lalu ke atas mengembalikan tampilan ke posisi semula. Durasi: tidak tercatat (terkait scroll, bukan waktu).
- Hover tautan navigasi (trigger: hover, diuji 2× pada masing-masing "Agenda", "About", "Rent", "Instagram", "Newsletter"): pil yang di-hover berubah dari latar abu-abu gelap tembus pandang dengan teks putih menjadi latar abu-abu muda terang dengan teks hitam. Perubahan ini tampak seketika pada tangkapan layar setelah hover, tanpa gerakan, tanpa pergeseran, tanpa fade yang teramati. Ini adalah perubahan keadaan seketika (instant state change), bukan gerakan. Durasi: tidak tercatat.
- Hover kartu agenda pertama (trigger: hover, 2×): tidak ada perubahan visual yang terlihat pada kartu. Durasi: tidak tercatat.
- Tidak ada animasi otomatis / loop yang teramati: tidak ada video yang berputar, tidak ada carousel yang berpindah sendiri, tidak ada teks berjalan, tidak ada elemen yang bergerak sendiri tanpa scroll atau hover selama pengamatan.
- Tidak ada indikator pemuatan (loader/spinner) yang terlihat di beranda; layar hitam sebelum render bukanlah animasi, melainkan layar kosong sebelum aplikasi tampil.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: layar hitam berubah menjadi hero "SM" putih di atas hitam (render aplikasi, bukan animasi; tidak ada gerakan yang teramati langsung) | Load, homepage | BELUM TERAMATI (render aplikasi, bukan animasi; tidak ada gerakan yang teramati langsung) | tidak tercatat |
| 2 | Scroll: foto kartu agenda bergeser vertikal ke atas di belakang monogram "SM" yang tetap di tengah layar; teks kartu tetap di tengah (scroll-linked) | Scroll, homepage | TERVERIFIKASI (gerakan mengikuti scroll, bukan durasi tetap) | tidak tercatat |
| 3 | Hover pil navigasi: abu-abu gelap tembus pandang + teks putih menjadi abu-abu muda terang + teks hitam, seketika tanpa gerakan | Hover, header | BELUM TERAMATI (perubahan keadaan seketika, bukan gerakan) | tidak tercatat |
| 4 | Hover kartu agenda 1: tidak ada perubahan visual | Hover, homepage | BELUM TERAMATI (tidak ada perubahan warna, garis bawah, perbesaran, atau gerakan) | tidak tercatat |
| 5 | Indikator pemuatan peta: busur kecil berputar + "Caricamento in corso…" (indikator loading, bukan animasi konten) | Load, halaman About | BELUM TERAMATI (indikator pemuatan, bukan animasi konten) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: bilah navigasi melayang ("Bramble Labs Craft", "Agenda", "About", "Rent", "Instagram", "Newsletter") — hero layar penuh "SM" putih di atas hitam — kartu agenda 1 ("FUTURES") — kartu agenda 2 ("ARTIFACT") — kartu agenda 3 ("CARNEVALE") — footer ("Reserved Area", "Cookie Policy"). Klik "About" membuka halaman About (klik kedua baru berpindah); footer sama seperti di homepage. "Rent", "Instagram", "Newsletter", "Reserved Area", "Cookie Policy", dan "Click here for rental inquiries" tidak dibuka saat observasi — di build, semuanya tautan data-dead.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Jeda render awal (hingga 15 detik pemuatan pertama, sekitar 5 detik saat reload) adalah jeda aplikasi, bukan animasi loader — di build konten tampil langsung tanpa layar hitam.
- Foto tiga kartu agenda dan dua foto halaman About diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Peta Google di halaman About diganti blok placeholder gelap netral; teks antarmuka peta hanya di §12.
- Tautan "Rent", "Instagram", "Newsletter", "Reserved Area", "Cookie Policy", dan "Click here for rental inquiries" tidak dibuka saat observasi — di build, semuanya tautan data-dead.
- Halaman Rent tidak diamati — tidak dibangun.
- "Agenda" menampilkan tampilan beranda (daftar agenda) di build; tujuan kliknya tidak diamati secara terpisah saat observasi.
- Nilai CSS dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md) tidak dipetakan ke baris §8A mana pun — tidak ada nilai yang jelas milik gerakan scroll-linked atau perubahan hover; semua durasi §8A tetap "tidak tercatat".
- Klik pertama "About" yang tidak berpindah halaman adalah perilaku yang teramati di browser, bukan desain situs — di build, satu klik langsung membuka tampilan About.
- Pil navigasi di build memakai latar abu-abu gelap solid (bukan tembus pandang) karena build tidak memakai nilai transparansi; tampilannya dicatat sebagai perbedaan di laporan-beda.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Banner cookie: teks verbatim "We use cookies." / "Reject" / "Accept"; kata "cookies." tampil bergaris bawah (tautan). Banner melayang di tengah bawah layar, di atas semua konten, selama seluruh pengamatan beranda dan halaman About; tidak pernah diterima atau ditolak. Teks ini HANYA di spesifikasi, tidak direplika di build.
- Teks pada peta Google yang tertanam di halaman About (tampil di atas peta, bahasa Italia/Inggris campuran — hanya di spesifikasi, tidak direplika di build): "Hotel Calimala Milano" / "P.Za Adelaide Di Savoia" / "P.Za Ascoli" / "Google" / "Scorciatoie da tastiera" / "Dati mappa ©2026 Google" / "Termini" / "Segnala un errore nella mappa".
- Nilai terminal: situs aplikasi Vue (`<div id="app" class="app">` + bundle app.91bf75eb.js dan chunk-vendors.c6e908ae.js); homepage 26.947 byte (HTTP 200); CSS 3 file, 215.471 karakter; nama font situs ada di section INSPEKSI TERMINAL pada prompt.md; tidak ada `<h1>` di HTML mentah. Animasi CSS yang terukur (fpFadeInDown .3s, plyr-fade-in .3s, plyr-popup .2s, plyr-progress 1s, swiper-preloader-spin 1s) berasal dari library vendor (fullPage/Plyr/Swiper) dan tidak ada yang teramati di browser — tidak direplika sebagai animasi di build.
- Observasi Env 1 (sebelum addendum) hanya menampilkan layar hitam total; situs berhasil dirender di Env 2. Layar hitam di Env 1 adalah kegagalan render lingkungan itu, bukan situs mati.
- Klik pertama pada "About" tidak berpindah halaman (hanya pil "About" yang tersorot); klik kedua baru berpindah ke /about/ — dicatat sebagai perilaku yang teramati, bukan desain situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://bramblelabscraft.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 26.947 byte (HTTP 200), CSS 3 file, 215.471 karakter.
- File CSS: `wp-content/themes/gds-vue/dist/css/app.02abc4fa.css` (148.989 byte — CSS aplikasi Vue); `wp-content/themes/gds-vue/dist/css/chunk-vendors.6489be2f.css` (66.275 byte — vendor: Plyr, Swiper, fullPage); `wp-content/themes/gds-vue/style.css` (312 byte — hanya header tema WordPress, tanpa aturan).
- Font: **"Antique Legacy"** (satu-satunya font situs). `@font-face`: Antique Legacy, swiper-icons. Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif.
- Warna token (`:root`): `--black:#000`, `--white:#fff`; `--bg-black:rgba(0,0,0,0.7)`, `--bg-white:hsla(0,0%,100%,0.2)`, `--bg-gray:hsla(0,0%,48.2%,0.4)`, `--bg-mobile:rgba(0,0,0,0.7)`; `--border-radius:42px`; hex tersering: `#fff` (43×), `#e6e6e6` (25×), `#00b3ff` (18× — biru Plyr), `#000` (17×), `#4a5464`, `#569ff7`.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Transisi tersering | `box-shadow .3s ease` (10×); `all .2s ease` (6×); `width .2s ease` (6×); `all .3s ease`; `opacity .4s ease-in-out, transform .4s ease-in-out`; `transform .2s ease .1s, opacity .2s ease .1s`; `fill .1s` (100 ms); `opacity .6s`; `opacity .3s`; `transition:--p .5s` |
| Easing `cubic-bezier(.77,0,.175,1)` | 3× — transisi `all .2s`, `padding .3s`, `transform .3s` |
| Animasi `fpFadeInDown .3s cubic-bezier(.23,1,.32,1)` | fullPage (300 ms, library) |
| Animasi `plyr-fade-in .3s ease`; `plyr-popup .2s ease` | Plyr (library) |
| Animasi `plyr-progress 1s linear infinite`; `swiper-preloader-spin 1s linear infinite` | Plyr / Swiper (library) |
| `@keyframes` | fpFadeInDown, plyr-fade-in, plyr-popup, plyr-progress, swiper-preloader-spin |
| Easing tersering | `ease` (57×), `ease-out` (5×), `ease-in-out` (5×) |

- Radius: tersering 2px (5×), 100% (5×), 2.5px (5×), 100px (4×), 50% (3×), 3px (3×), 10px, 50px, 42px (`--border-radius`), 26px, 30px, 18px.
- Ukuran teks: tersering 18px (10×), 16px (7×), 13px (6×), 15px (5×), 21px (5×), 36px (4×), 22px (4×), 14px (2×).
- Layout & mobile: token breakpoint `--breakpoints-xs:400`, `-s:600`, `-t:1130`, `-m:1200`, `-l:1920` (25em = 400px, 37.5em = 600px, 70.625em = 1130px, 75em = 1200px, 120em = 1920px); plus `@media (min-width:1024px)` (5×), `(min-width:480px)`, `(min-width:768px)` / `(max-width:767px)`. `--column-gap-s:16px`, `-m:20px`, `-l:36px`, `-l-t:64px`.
- H1/container/grid: **tidak ada `<h1>` di HTML mentah** (konten di-render Vue — `<div id="app">` kosong di HTML). Class judul di CSS aplikasi: `.title--big`, `.title--default`, `.title--small`, `.hero`, `.hero__content`. Inline `style="...transition..."`: 0. Tidak ada class `max-w-[...]` / `grid-cols-*`.
- Yang BELUM TERAMATI: semua konten visual (di-render JS, tidak ada di HTML mentah); H1, container, dan grid tidak tercatat dari terminal. Durasi di atas sebagian besar dari library vendor (Plyr/Swiper/fullPage), bukan animasi khas situs.
- Pemetaan ke §8A: TIDAK ADA nilai di atas yang jelas milik gerakan scroll-linked (baris 2) — gerakan itu terkait scroll via JS, bukan durasi CSS; `fpFadeInDown .3s` (fullPage) adalah animasi library yang tidak teramati di browser; nilai Plyr/Swiper milik komponen vendor (pemutar video / slider) yang tidak terlihat di halaman yang diamati; transisi `.2s`/`.3s` yang tersering tidak dapat dipetakan pasti ke perubahan hover pil navigasi (browser menunjukkan perubahan instan tanpa gerakan). Semua durasi §8A tetap "tidak tercatat".

---

## GENERATION PROMPT

Bangun replika 1:1 situs Bramble Labs Craft sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan homepage desktop (bilah navigasi melayang berupa pil-pil — logo "Bramble Labs Craft" kiri, "Agenda", "About", "Rent" tengah-kiri, "Instagram", "Newsletter" kanan — di atas hero layar penuh hitam dengan monogram raksasa putih "SM" di tengah; tiga kartu agenda dengan foto diganti blok placeholder netral + monogram hitam raksasa "SM" di atas foto + teks kartu di tengah; footer "Reserved Area" dan "Cookie Policy" di kiri bawah) dan halaman About sebagai view terpisah dalam file yang sama (klik "About" menampilkannya; semua teks verbatim termasuk paragraf panjang, alamat "Via Achille Bramble Labs Craft 7, 20129 Milano", jam "10 AM – 6 PM", "To book your visit, please email: hello@bramblelabscraft.example", dan kredit "Art direction and graphic design: Kasper-Florio with Giovanni Murolo" serta "Website: Giga Design Studio"; peta diganti blok placeholder gelap netral; dua foto interior diganti blok placeholder netral). Gerakan scroll-linked dibangun dengan JS scroll listener (foto kartu bergeser vertikal di belakang monogram yang tetap di tengah layar; teks kartu tetap di tengah) tanpa durasi. Hover pil navigasi berubah warna seketika (tanpa transisi). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Jangan replika banner cookie. Jangan tampilkan layar hitam saat load — konten tampil langsung. Jangan tambah elemen yang tidak ada di spesifikasi. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
