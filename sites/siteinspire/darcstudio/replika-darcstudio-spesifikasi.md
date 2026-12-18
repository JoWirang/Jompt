# Spesifikasi Replika — Loom Works North (https://loomworksnorth.example)

- Situs: Loom Works North — https://loomworksnorth.example (https://loomworksnorth.example)
- Jenis situs: Portofolio studio / Company profile (studio visualisasi arsitektur)
- Nomor: SiteInspire #144, batch 29 proyek 2145 template
- Tanggal observasi: Kamis, 26 November 2026, 10:02–10:05 UTC (desktop 1919×998)
- Tanggal penerapan: Kamis, 26 November 2026
- Catatan: nilai hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet asli.

## §1 IDENTITAS

- Nama situs: Loom Works North
- URL: https://loomworksnorth.example (dimuat sebagai https://loomworksnorth.example)
- Jenis situs: Portofolio studio visualisasi arsitektur (company profile + galeri karya + studi kasus + press + kontak)
- Deskripsi: Studio visualisasi arsitektur (UK + Dubai). Menawarkan "CGI renderings, animation and film for buildings before they exist", plus "Imagery", "Animation", "Cinemagraphs", "360° tour", "Sales platform", "Digital twin", dan platform interaktif "Tomorrowspace" (virtual tour / digital twin).
- Bahasa: Inggris (satu bahasa; tidak ada pemilih bahasa yang teramati).
- Mode gelap/terang: tidak ada yang teramati.

## §2 PETA SITUS

Situs BANYAK HALAMAN. Halaman utama: homepage + About + Gallery + Case Studies + Interactive + Press + Contact.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | Logo / root |
| About | /about | Header "About" |
| Gallery | /gallery | Header "Gallery" (juga section di homepage) |
| Case Studies | /case-studies | Header "Case Studies" |
| Interactive | /interactive | Header "Interactive" |
| Press | /press | Header "Press" (pengganti blog) |
| Contact | /contact | Header "Contact" |
| 404 situs | /pricing, /blog, /careers | URL langsung (semuanya 404, tanpa redirect) |

- /pricing: TIDAK ada — 404 situs (judul "Page not found | Loom Works North"). Tidak ada nama plan, harga, toggle billing, free plan, atau free trial di mana pun. Rute terdekat ke harga adalah /contact (enquiry-only, pricing bespoke).
- /blog: TIDAK ada — 404 situs. Pengganti: /press (29 artikel press/liputan, bukan blog).
- /careers: TIDAK ada — 404 situs. Pengganti: tidak ada sebagai halaman; satu-satunya rute careers adalah baris "Careers — hello@loomworksnorth.example" di /contact (juga di footer).
- Halaman detail tile gallery, case-study individual, artikel press individual, dan "Tomorrowspace" individual TIDAK dibuka saat observasi (hanya halaman listing-nya) — tidak direplikasi sebagai halaman; link-nya mengarah ke not-found.html.
- Tidak ada halaman sign-in/akun (tidak ada link sign-in di header atau footer).
- Tidak ada halaman di balik login/paywall yang teramati.

## §3 PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama semua halaman |
| Hitam / abu sangat gelap | #111111 | Teks utama, logo, nav |
| Abu gelap | #555555 | Teks sekunder, caption |
| Abu terang | #EEEEEE | Garis pemisah, latar blok gambar pengganti |
| Abu sedang | #999999 | Teks catatan / meta |
| Hitam pekat | #000000 | Hero (gambar interior CGI gelap) — blok gambar |

- Tidak ada warna aksen yang teramati; situs didominasi hitam-putih.
- Footer: latar putih, teks hitam (tidak ada footer gelap yang teramati).

## §4 TIPOGRAFI

- Font display (H1): sans-serif grotesque, berat medium (teramati), ukuran besar, rata kiri. H1 homepage: "The Art of the Unbuilt."
- Font isi: sans-serif, regular, ukuran sedang, rata kiri.
- Label/eyebrow: huruf kapital semua, ukuran kecil, contoh "ABOUT Loom Works North", "WHO WE ARE", "HOW WE WORK", "RECOGNITION".
- Filter gallery: huruf kapital semua ("ALL 200", "EXTERIORS 60", "INTERIORS 98", "DETAILS 42", "LANDSCAPE 16").
- Tombol/link: huruf kapital semua ("CONTACT US", "SCROLL", "SEND ENQUIRY →", "BACK TO HOMEPAGE", "REJECT", "ACCEPT").
- Tidak ada font serif atau mono yang teramati.
- Line-height: normal/longgar; tidak ada nilai persis yang tercatat.
- Radius sudut: 0 (kotak, tidak ada sudut membulat yang teramati, kecuali pill toggle di form kontak).
- Bayangan: tidak ada bayangan yang teramati.

## §5 LAYOUT UMUM

- Full-width dengan padding sisi; hero full-screen (full-bleed).
- Header satu baris: logo kiri atas, nav kanan atas; sticky (tetap di atas saat scroll).
- Halaman saat ini digarisbawahi di nav pada halamannya sendiri.
- Section berurutan vertikal; jarak antar-section longgar.
- Grid gallery: grid gambar multi-kolom (200 tile).
- Footer: beberapa kolom teks/link di atas baris copyright.
- Tidak ada sidebar.
- Cookie banner: di tengah bawah setiap halaman.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (/)
1. Header (sticky)
2. Hero — "The Art of the Unbuilt."
3. Gallery — intro + filter + grid 200 tile
4. Footer
5. Cookie banner (tengah bawah)

Tidak ada section layanan, testimoni, statistik, atau CTA di antara gallery dan footer (diverifikasi dengan melompat ke akhir halaman).

### About (/about)
1. Header
2. Eyebrow "ABOUT Loom Works North" + H1 "The Art of the Unbuilt." + intro
3. "WHO WE ARE"
4. "HOW WE WORK" — "01 Listen", "02 Interpret", "03 Visualise", "04 Refine"
5. "RECOGNITION"
6. Link "CONTACT US"
7. Footer
8. Cookie banner

### Gallery (/gallery)
1. Header
2. Judul/intro gallery + filter + grid 200 tile
3. Footer
4. Cookie banner

### Case Studies (/case-studies)
1. Header
2. Daftar 11 case study
3. Footer
4. Cookie banner

### Interactive (/interactive)
1. Header
2. "Villa J, a walkthrough" (video autoplay, caption "VILLA J, PALM JUMEIRAH")
3. "Powder Haven in Tomorrowspace: from the mountain masterplan into the lodge" (gambar masterplan gunung bersalju)
4. Footer
5. Cookie banner

### Press (/press)
1. Header
2. Daftar 29 artikel press/liputan bertanggal (Okt 2026–Jan 2023)
3. Footer
4. Cookie banner

### Contact (/contact)
1. Header
2. H1 "Start a conversation" + intro + "Prefer email? hello@loomworksnorth.example"
3. Testimoni ("Marlin Torres, Creative Director, Pandiscio Green")
4. Detail kontak (New projects / UK / Dubai / Careers)
5. Form enquiry
6. Footer
7. Cookie banner

### 404 situs (/pricing, /blog, /careers)
1. Header
2. H1 "This page isn't here." + teks + tombol "BACK TO HOMEPAGE"
3. Footer
4. Cookie banner

## §7 PER SECTION

### 7.1 Header (semua halaman)
- Logo kiri atas: "Loom Works North."
- Nav kanan atas, berurutan: "About", "Gallery", "Case Studies", "Interactive", "Press", "Contact".
- Halaman saat ini digarisbawahi di nav pada halamannya sendiri.
- Sticky: tetap di atas saat scroll (terverifikasi).
- Tidak ada tombol CTA, kolom pencarian, ikon keranjang/akun, atau pemilih bahasa di header.

### 7.2 Hero homepage
- H1: "The Art of the Unbuilt."
- Subtext: "Artists in approach. Partners in delivery."
- Tombol/link: "CONTACT US" dan "SCROLL".
- Caption/link hero: "Melbourne Arts Precinct, MAPCo: the new public realm at the heart of the precinct".
- Hero adalah gambar interior CGI full-screen; TIDAK ada elemen video di homepage.
- Gambar hero tidak berubah saat ditampilkan.

### 7.3 Gallery (homepage + /gallery)
- Judul section: "Gallery".
- Intro: "From private houses to presidential libraries, for more than a decade our ethos has remained unchanged: to capture the emotion and atmosphere at the heart of architecture."
- Filter: "ALL 200", "EXTERIORS 60", "INTERIORS 98", "DETAILS 42", "LANDSCAPE 16".
- Grid 200 tile. Hanya 4 caption tile yang tercatat:
  - "Boerum Place, Brooklyn — Avdoo + Partners and Brent Buck Architects"
  - "11 Hoyt, Brooklyn"
  - "Villa J, Palm Jumeirah"
  - "Melbourne Arts Precinct"
  - 196 tile lainnya tidak tercatat — jangan dikarang.
- Tombol filter tidak diklik saat observasi; perilaku filter tidak terverifikasi live.

### 7.4 Footer (semua halaman)
- "Loom Works North UK" / "+44 (0)1202 295161"
- "Loom Works North Dubai" / "By appointment only"
- "hello@loomworksnorth.example"
- "hello@loomworksnorth.example"
- "Instagram"
- "LinkedIn"
- "© 2026 Loom Works North Limited · Registered in England and Wales, company number 09149273"
- "Privacy & cookies"
- "Cookie settings"
- TIDAK ada alamat pos di footer.

### 7.5 About (/about)
- Judul halaman: "About Loom Works North | Architectural Visualisation Studio, UK and Dubai".
- Eyebrow: "ABOUT Loom Works North"; H1: "The Art of the Unbuilt."
- Intro (diringkas): gambar yang hebat membangkitkan kerinduan/imajinasi, menangkap bagaimana sebuah ruang akan terasa, bukan hanya tampil; "Loom Works North is an architectural visualisation studio led by artists, creative thinkers and technologists. We create CGI renderings, animation and film for buildings before they exist…".
- "WHO WE ARE" — studio di Bournemouth, UK, dan Dubai; "more than 400 projects and over $30bn worth of projects"; karya "recognised by more than 40 publications and awards".
- "HOW WE WORK" — "01 Listen", "02 Interpret", "03 Visualise", "04 Refine".
- "RECOGNITION" — "Architizer A+ Awards, 3D Awards, CGarchitect Architectural 3D Awards, Dezeen Awards, Design Awards, FRAME Awards, Prix Versailles, RIBA Awards, World Architecture Festival".
- Lalu link "CONTACT US".
- TIDAK ada nama anggota tim individual.

### 7.6 Case Studies (/case-studies)
- 11 case study (SEMUA judul tercatat):
  1. "4–5 Gansevoort Street, New York"
  2. "A Private Beachfront Villa, Palm Jumeirah"
  3. "Melbourne Arts Precinct MAPCo"
  4. "Our Studio"
  5. "Boerum Place, Brooklyn"
  6. "Villa J, Palm Jumeirah"
  7. "The Peak, Palm Jumeirah"
  8. "11 Hoyt, Brooklyn"
  9. "The New York Life Building"
  10. "One St Peter's Square"
  11. "Regent's Park Crescent"
- Halaman detail masing-masing case study tidak dibuka.

### 7.7 Interactive (/interactive)
- (1) "Villa J, a walkthrough" (caption "VILLA J, PALM JUMEIRAH") — video autoplay tanpa kontrol play/pause yang terlihat dan tanpa durasi; frame berubah di antara observasi (garasi/mobil, lalu lantai/dinding melengkung, lalu pintu kaca).
- (2) "Powder Haven in Tomorrowspace: from the mountain masterplan into the lodge" — ditampilkan lebih bawah sebagai gambar masterplan gunung bersalju; tidak ada tombol play atau durasi yang terlihat.
- Kedua video direplikasi sebagai panel berlabel, BUKAN elemen video (aturan build).

### 7.8 Press (/press)
- Judul halaman: "Press | Loom Works North".
- 29 artikel press/liputan bertanggal, Okt 2026–Jan 2023. Hanya 3 judul yang tercatat:
  - "Oct 2026 — CGI in the age of AI: Loom Works North on craft, technology and the human touch"
  - "Sep 2026 — Inside the rise of architectural visualisation"
  - "Aug 2026 — Darling Harbour precinct redesign revealed"
  - 26 artikel lainnya tidak tercatat — jangan dikarang.
- Headline uang yang tercatat di press: "A ‘wow’ $4.85m condo in this exclusive Manhattan area" (Aug 2026, tentang 11 Hoyt).

### 7.9 Contact (/contact)
- Judul halaman: "Contact Loom Works North | Start a Conversation".
- H1: "Start a conversation".
- Intro: "We have studios in the UK and Dubai, equipped to handle projects of any scale. Tell us about your project, or ask for a demonstration, and we’ll get back to you."
- "Prefer email? hello@loomworksnorth.example".
- Testimoni dikutip dari "Marlin Torres, Creative Director, Pandiscio Green" (teks lengkap testimoni tidak tercatat verbatim).
- Detail kontak:
  - "New projects — hello@loomworksnorth.example"
  - "Loom Works North UK — Burlington House, Old Christchurch Road, Bournemouth BH1 2HZ — +44 (0)1202 295161"
  - "Loom Works North Dubai — Dubai, UAE — By appointment only — hello@loomworksnorth.example"
  - "Careers — hello@loomworksnorth.example"
- Form (TIDAK diisi atau dikirim saat observasi). Field, berurutan:
  - "NAME"
  - "EMAIL"
  - "COMPANY"
  - "PROJECT LOCATION" (placeholder "City, country")
  - "WHAT YOU NEED — Choose any" (pill toggle: "Imagery", "Animation", "Cinemagraphs", "360° tour", "Sales platform", "Digital twin", "Not sure yet")
  - "MESSAGE" (placeholder "The project, timings, and anything else that would help")
  - "DRAWINGS OR BRIEF — Optional" ("Add files or drop them here — PDF, images, Word, PowerPoint or ZIP · up to 5 files, 8 MB in total")
  - "OR SHARE A LINK TO LARGER FILES" (placeholder "Dropbox, WeTransfer, Google Drive…")
  - Catatan: "We’ll only use your details to reply to your enquiry. See our privacy policy."
  - Tombol: "SEND ENQUIRY →"
- Baris anti-spam tersembunyi "LEAVE THIS EMPTY" juga muncul di teks halaman — direplikasi sebagai field tersembunyi (input type hidden), bukan field aktif.
- Form di build: submit hanya menampilkan pesan konfirmasi statis, tidak mengirim ke mana pun.

### 7.10 Halaman 404 situs (/pricing, /blog, /careers)
- Judul halaman: "Page not found | Loom Works North".
- H1: "This page isn't here."
- Teks: "Use the menu or the button below to continue exploring, or head back home."
- Tombol: "BACK TO HOMEPAGE".
- Header/footer normal dan cookie banner tetap tampil.
- URL tetap di alamat yang diminta (tanpa redirect).

### 7.11 Cookie banner (semua halaman)
- Posisi: tengah bawah setiap halaman. TIDAK diklik saat observasi.
- Teks: "We’d like to use Google Analytics cookies to understand how the site is used. They’re only set if you accept. Privacy & cookies" (frasa terakhir adalah link).
- Tombol: "REJECT" dan "ACCEPT".
- Tidak ada pop-up, modal, atau overlay newsletter lain yang teramati.

### 7.12 Angka uang
- Hanya dua angka uang di halaman yang dibuka:
  1. About: "over $30bn worth of projects" (dengan "more than 400 projects").
  2. Headline Press: "A ‘wow’ $4.85m condo in this exclusive Manhattan area" (Aug 2026, tentang 11 Hoyt).
- Tidak ada harga, harga plan, mata uang, atau fee lain yang terlihat. Batas file "8 MB in total" di /contact adalah ukuran file, bukan uang.
- Di build: 0 kata kode mata uang tiga huruf yang berdiri sendiri.

## §8 KOMPONEN & INTERAKSI

- Header sticky: tetap di atas saat scroll.
- Nav: link halaman; halaman saat ini digarisbawahi.
- Filter gallery: "ALL 200", "EXTERIORS 60", "INTERIORS 98", "DETAILS 42", "LANDSCAPE 16" — perilaku klik tidak terverifikasi (tidak diklik).
- Grid gallery: gambar muncul saat di-scroll (lazy loading).
- Video /interactive (1): autoplay, tanpa kontrol yang terlihat.
- Video /interactive (2): tidak ada tombol play/durasi yang terlihat; status pemutaran tidak terverifikasi.
- Form kontak: pill toggle "WHAT YOU NEED" (multi-pilih), upload file (hingga 5 file, total 8 MB), tombol "SEND ENQUIRY →" — tidak diisi/dikirim saat observasi.
- Cookie banner: tombol "REJECT" dan "ACCEPT" — tidak diklik saat observasi.
- Link "SCROLL" di hero — perilaku klik tidak terverifikasi.
- Link detail tile gallery / case-study / artikel press / "Tomorrowspace" individual — tidak dibuka; mengarah ke not-found.html di build.
- Tidak ada marquee, carousel hero yang berputar otomatis, animated counter, animasi hover yang teramati, loader/preloader, pencarian, atau pagination yang teramati.

## §8A Tabel Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video "Villa J, a walkthrough" bergerak melalui interior | Autoplay saat halaman /interactive tampil | Frame berubah di antara observasi: garasi/mobil, lalu lantai/dinding melengkung, lalu pintu kaca; tanpa kontrol play/pause yang terlihat | tidak tercatat | V |
| 2 | Header sticky tetap di atas saat scroll | Scroll halaman | Header tetap menempel di atas viewport selama scroll | tidak tercatat | V |
| 3 | Gambar gallery muncul saat di-scroll | Scroll ke area grid gallery | Gambar tile muncul saat masuk viewport (lazy loading) | 800ms (transition:opacity .8s, .tile-film) | V |
| 4 | Gambar di /press dan /interactive masih tertunda saat first paint, lalu muncul | Load halaman lalu scroll | Beberapa gambar lazy-loaded; sebagian masih tertunda saat first paint | tidak tercatat | V |
| 5 | Tombol filter gallery mengubah isi grid | Klik filter "ALL 200" / "EXTERIORS 60" / "INTERIORS 98" / "DETAILS 42" / "LANDSCAPE 16" | Hasil filter tidak teramati (tombol tidak diklik) | tidak tercatat | B |
| 6 | Cookie banner menutup setelah REJECT / ACCEPT | Klik "REJECT" atau "ACCEPT" | Perilaku setelah klik tidak teramati (banner tidak diklik) | tidak tercatat | B |
| 7 | Pill toggle "WHAT YOU NEED" di form kontak berubah state saat dipilih | Klik pill ("Imagery", "Animation", "Cinemagraphs", "360° tour", "Sales platform", "Digital twin", "Not sure yet") | State terpilih tidak teramati (form tidak diisi) | tidak tercatat | B |
| 8 | Link "SCROLL" di hero menggulir halaman ke bawah | Klik "SCROLL" | Tujuan dan perilaku scroll tidak teramati (tidak diklik) | 2.4s cubic-bezier(.45,0,.55,1) infinite (cue-bob, .scroll-arrow) | B |
| 9 | Video "Powder Haven in Tomorrowspace" diputar | Tampil di halaman /interactive | Tidak ada tombol play atau durasi yang terlihat; apakah video diputar atau hanya gambar tidak terverifikasi | tidak tercatat | B |
| 10 | Gambar hero homepage berubah / beranimasi | Tampil di layar | Gambar hero tidak berubah saat ditampilkan | tidak tercatat | X |
| 11 | Marquee / teks berjalan | Tampil / scroll | Tidak ada marquee di situs | tidak tercatat | X |
| 12 | Carousel hero berputar otomatis | Tampil di homepage | Tidak ada carousel hero yang berputar otomatis | tidak tercatat | X |
| 13 | Animated counter (angka menghitung naik) | Scroll ke angka | Tidak ada animated counter yang teramati | tidak tercatat | X |
| 14 | Animasi hover pada tile / link | Hover | Tidak ada animasi hover yang teramati | tidak tercatat | X |
| 15 | Loader / preloader | Load / reload halaman | Tidak ada loading screen, spinner, atau teks "loading" yang teramati | tidak tercatat | X |

Ringkasan §8A: Total: 15 gerakan. Terverifikasi (V): 4 gerakan. Belum teramati (B): 5 gerakan. Tidak ada di situs (X): 6 gerakan.

## §9 ALUR

- Navigasi: header → halaman (About / Gallery / Case Studies / Interactive / Press / Contact); halaman saat ini digarisbawahi.
- Gallery: filter → grid (perilaku tidak terverifikasi).
- Contact enquiry: isi NAME → EMAIL → COMPANY → PROJECT LOCATION → pilih pill WHAT YOU NEED → MESSAGE → lampirkan DRAWINGS OR BRIEF (opsional) atau OR SHARE A LINK TO LARGER FILES → SEND ENQUIRY → (hasil submit tidak terverifikasi; form tidak dikirim saat observasi; di build submit hanya menampilkan pesan konfirmasi statis).
- 404: URL /pricing, /blog, /careers → halaman 404 situs → tombol "BACK TO HOMEPAGE" → homepage.
- Cookie banner: tampil di tengah bawah setiap halaman → REJECT / ACCEPT (tidak diklik saat observasi).
- Tidak ada alur sign-in, pembelian, checkout, atau pencarian.

## §10 RESPONSIF

- Observasi hanya viewport desktop 1919×998.
- Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Build memakai layout responsif sederhana (grid mengecil, nav membungkus) sebagai stand-in; bukan klaim observasi.

## §11 YANG TIDAK ADA

- Tidak ada elemen video di homepage.
- Tidak ada section layanan, testimoni, statistik, atau CTA di antara gallery dan footer di homepage.
- Tidak ada halaman /pricing, /blog, /careers (semuanya 404 situs).
- Tidak ada daftar pekerjaan atau gaji di mana pun.
- Tidak ada nama anggota tim individual di /about.
- Tidak ada alamat pos di footer.
- Tidak ada loader/preloader.
- Tidak ada marquee, carousel hero otomatis, animated counter, atau animasi hover yang teramati.
- Tidak ada pop-up/modal/newsletter lain selain cookie banner.
- Tidak ada kolom pencarian.
- Tidak ada halaman sign-in/akun.
- Tidak ada harga layanan apa pun.

## §12 YANG BELUM PASTI

- 196 dari 200 caption tile gallery tidak tercatat; kategori tiap tile tercatat (untuk filter) tidak tercatat.
- 26 dari 29 judul artikel press tidak tercatat.
- Teks lengkap paragraf panjang (intro About, testimoni kontak) hanya diringkas; verbatim lengkap tidak tercatat.
- Perilaku klik tombol filter gallery dan /press.
- Perilaku tombol "CONTACT US", link footer "Privacy & cookies", "Cookie settings", "Instagram", "LinkedIn".
- Perilaku submit/upload form kontak.
- Kontrol play/pause, suara, durasi, atau fullscreen kedua video di /interactive.
- Perilaku cookie banner setelah REJECT/ACCEPT (tidak diklik).
- Halaman detail tile gallery, case-study, artikel press, dan "Tomorrowspace" individual (hanya listing-nya yang dibuka).
- Layout mobile/tablet.
- Warna hex dan berat font persis (perkiraan visual dari screenshot, bukan stylesheet).
- Durasi/easing semua gerakan: tidak tercatat.
