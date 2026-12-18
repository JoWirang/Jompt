# Spesifikasi Replika — Cinder Press 83 (#160, Batch 32)

- **URL daftar:** https://cinderpress83.example
- **URL live yang direplikasi:** https://cinderpress83.example
- **JENIS SITUS:** Portofolio studio desain (company profile / studio portfolio)
- **Tanggal observasi:** Kamis, 26 November 2026, ~10:40–10:49 UTC (observasi visual live, desktop)
- **Catatan:** hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- **Nama situs:** Cinder Press 83 (judul halaman: "Cinder Press 83")
- **URL daftar:** https://cinderpress83.example
- **URL live yang direplikasi:** https://cinderpress83.example
- **Jenis situs:** Portofolio studio desain — studio desain Costamar, "working since 2003", menawarkan pekerjaan desain, bukan produk untuk dijual.
- **Tanggal observasi:** Kamis, 26 November 2026, ~10:40–10:49 UTC (observasi visual live, desktop)
- **Anomali utama:** https://cinderpress83.example (dan https://cinderpress83.example tanpa www) TIDAK RESOLVE sama sekali — Chrome menampilkan "This site can’t be reached", "cinderpress83.example’s DNS address could not be found. Diagnosing the problem.", "DNS_PROBE_STARTED", dengan tombol "Reload"; reload juga gagal. Pencarian "Cinder Press 83" menemukan situs live studio sebagai https://cinderpress83.example (judul halaman "Cinder Press 83"), yang diamati sebagai gantinya. Build ini mereplikasi https://cinderpress83.example bukan cinderpress83.example.

## 2. PETA SITUS

- **Banyak halaman.** Halaman utama untuk ditiru dulu: homepage, Projects, Studio, Objects, dan template 404.
- **Halaman yang diamati di domain live (cinderpress83.example):**
  - Homepage — https://cinderpress83.example
  - Projects — https://cinderpress83.example
  - Studio — https://cinderpress83.example
  - Objects — https://cinderpress83.example
  - Template 404 — tampil di https://cinderpress83.example /about, /blog, /contact, /careers (semua menampilkan halaman 404 yang sama; URL tidak berubah, tanpa redirect)
- **Tidak ada halaman terpisah untuk Contact** — link header "CONTACT" punya href "#", dan mengkliknya di homepage tidak berpindah tapi menampilkan detail kontak footer; tidak ada form kontak.
- **Tidak ada halaman atau section padanan untuk Blog atau Careers.**
- **Tidak ada halaman pricing/harga layanan.**

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Merah terang (aksen utama) | #E30613 | H1 "Cinder Press 83 Estudio", footer (latar penuh), teks logo |
| Putih | #FFFFFF | Latar halaman, latar hero |
| Hitam / abu sangat gelap | #111111 | Teks nav, teks isi |
| Abu pudar | #9A9A9A | "ES" yang pudar di switch bahasa |
| Abu terang (garis/progress) | #D9D9D9 | Progress bar carousel (trek) |

## 4. TIPOGRAFI

- **Font display:** sans-serif grotesque tebal, huruf kapital besar untuk H1 "Cinder Press 83 Estudio" (sangat besar, merah, memenuhi lebar hero).
- **Font isi:** sans-serif regular untuk label proyek, teks layanan, dan footer.
- **Font label serif:** label serif kecil terlihat di dalam gambar slide 2/3 ("Grapho(Social)", "Grapho(Talents)").
- **Berat:** H1 extra-bold (teramati); nav dan label regular/medium (teramati).
- **Alignment:** H1 rata kiri (memenuhi lebar); nav tengah; counter carousel kanan bawah; footer rata kiri.
- **Huruf kapital:** judul proyek dan nav ditulis huruf kapital semua ("BARRIERS", "MARLEN BAUM CATALOGUE", "PROJECTS", "STUDIO", "OBJECTS", "CONTACT").

## 5. LAYOUT UMUM

- Full-bleed: hero carousel full-screen; footer merah full-width.
- Header satu baris: logo "Cinder Press 83" kiri, nav tengah, "ESTUDIO" kanan.
- Tidak ada container sempit yang teramati; konten homepage hanya carousel hero lalu footer merah.
- Garis pemisah: progress bar tipis di bawah counter carousel (kanan bawah).
- Radius sudut: 0 (teramati — tidak ada sudut membulat yang terlihat).
- Bayangan: tidak ada bayangan yang teramati.

## 6. URUTAN SECTION PER HALAMAN

- **Homepage (https://cinderpress83.example):** Header/nav → Carousel hero full-screen (3 slide) → Footer merah. Tidak ada section homepage lain yang terlihat.
- **Projects (https://cinderpress83.example):** Header/nav → Daftar 42 proyek + filter → Footer merah.
- **Studio (https://cinderpress83.example):** Header/nav → "ABOUT THE STUDIO" → Layanan (3 kelompok) → Daftar klien → Form newsletter "Subscribe to our Newsletter" → Footer merah.
- **Objects (https://cinderpress83.example):** Header/nav → "Cinder Press 83 OBJECTS" + deskripsi → Daftar objek bernomor 001–039 → Footer merah.
- **404 (mis. /pricing, /about, /blog, /contact, /careers):** Header/nav normal → H1 "404 ERROR", H2 "PAGE NOT FOUND" → Footer merah.

## 7. PER SECTION

### 7.1 Header / navigasi (semua halaman)

- Logo "Cinder Press 83" (kiri) dan "ESTUDIO" (kanan).
- Nav tengah, berurutan: "PROJECTS", "STUDIO", "OBJECTS", "CONTACT", "INSTAGRAM", "ES / EN" (ES pudar, EN aktif).
- Link header "CONTACT" punya href "#"; mengkliknya di homepage tidak berpindah tapi menampilkan detail kontak footer.
- Tidak ada tombol CTA, kolom pencarian, atau ikon keranjang/akun di header.

### 7.2 Homepage — Hero carousel

- H1: "Cinder Press 83 Estudio" (teks logo merah yang sangat besar).
- Tidak ada paragraf subtext hero dan tidak ada tombol hero.
- Hero adalah carousel full-screen 3 proyek unggulan, dengan counter "1/3", "2/3", "3/3" dan progress bar di kanan bawah.
- Slide yang terlihat:
  - 1/3 "BARRIERS" — "Branding, Packaging, Art Direction & Website Design"
  - 2/3 — heading kosong di struktur halaman, dengan label serif di gambar "Grapho(Social)" dan "Grapho(Talents)" yang terlihat di gambar berurutan
  - 3/3 "MARLEN BAUM CATALOGUE" — "Editorial", termasuk spread "Across the Coast"
- Satu elemen video ada di carousel homepage (tercantum di struktur halaman sebagai Video "Unable to play media.", disabled). Frame/gambarnya terlihat di carousel, tapi tidak ada tombol play, indikator autoplay, atau durasi yang terlihat, dan tidak diputar.

### 7.3 Footer (semua halaman, merah)

Berurutan (kiri ke kanan):

- "hello@cinderpress83.example"
- "(+00) 555 010 249"
- "LLAMBRES, 12"
- "00000 COSTAMAR"
- "INSTAGRAM"
- "NEWSLETTER"
- "COOKIE POLICY"
- Lalu paragraf — isi paragraf TIDAK tercatat verbatim saat observasi; yang tercatat hanya ringkasannya: studio desain Costamar yang bekerja interdisipliner melalui berbagai area desain, dengan proses kolaboratif, dinamis, dan kreatif, untuk perusahaan kecil, menengah, atau besar, bertujuan mengembangkan proyek global atau emerging.
- "® 2026 Cinder Press 83 Estudio"
- Ilustrasi anjing kecil ("harpo-gift") muncul di tepi footer.

### 7.4 Projects (https://cinderpress83.example)

- 42 proyek tercantum.
- Filter, berurutan: "All", "Website/Ecommerce", "Corporate Identity", "Typography", "Packaging", "Social Media", "Motion", "Art Direction", "Editorial", "Signage".
- Entri pertama, berurutan: "ARTEMISIA", "BARRIERS", "UNO JUNIOR", "ROYAL", "MONOCHROMATIC".
- 37 nama proyek lainnya tidak tercatat saat observasi.

### 7.5 Studio (https://cinderpress83.example)

- Judul halaman: "Studio - Cinder Press 83 Estudio".
- H1: "ABOUT THE STUDIO".
- Studio "working since 2003".
- Layanan, verbatim, 3 kelompok:
  - "STRATEGY AND LANGUAGE" — "Positioning", "Naming", "Taglines", "Tone of Voice", "Copywriting"
  - "IDENTITY AND ART DIRECTION" — "Visual Identity", "Corporate Image", "Packaging", "Editorial Design", "Signage", "2D/3D motion"
  - "DIGITAL ENVIRONMENT AND CONTENT" — "Web Design", "Ecommerce", "Social Media", "Digital Communication", "Content Creation", "Photography", "Vídeo"
- Klien termasuk "Bellora", "Bimbo Cosas", "Scalpel & Co", "Zelia Home" di antara daftar panjang (daftar klien lengkap tidak tercatat).
- Form newsletter, secara visual berjudul "Subscribe to our Newsletter" (form diberi label "Contact form" di struktur halaman): satu textbox wajib "Your email" dan tombol "Send". Tidak diisi atau dikirim.

### 7.6 Objects (https://cinderpress83.example)

- Judul: "Cinder Press 83 OBJECTS".
- Deskripsi (ringkasan observasi, bukan verbatim): daftar objek yang dipertanyakan kebutuhannya yang dikumpulkan selama beberapa tahun terakhir.
- Bernomor "001 SPACEMAN" sampai "039 EL TIGRE".
- Contoh yang tercatat: "001 SPACEMAN", "005 POODLE", "014 MR. SPUD", "016 CUBE TWIST", "039 EL TIGRE".
- Nomor-nomor objek lain tidak tercatat.

### 7.7 Halaman 404 (template)

- Judul halaman: "Page not found - Cinder Press 83 Estudio".
- H1: "404 ERROR".
- H2: "PAGE NOT FOUND".
- Header normal serta footer merah (sama seperti halaman lain).
- URL tidak berubah, tanpa redirect.
- Berlaku untuk /pricing, /about, /blog, /contact, dan /careers di cinderpress83.example

### 7.8 Cookie banner

- Cookie banner muncul, tapi tidak di first paint: tidak ada di load homepage awal dan pertama kali terlihat kemudian (pertama terlihat di tab 404 /en/blog, lalu juga di homepage, Studio, Projects, dan Objects).
- Teks persis: "We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies."
- Tombol: "Customize", "Reject All", "Accept All". Tidak ada yang diklik.
- Tidak ada pop-up atau modal lain yang terlihat.

## 8. KOMPONEN & INTERAKSI

- **Carousel hero:** maju otomatis; counter berubah "1/3" → "2/3" → "3/3"; gambar di dalam slide juga berubah saat counter tetap di "2/3" (gambar tanah/benih, lalu pir, lalu fashion) dan di "3/3" (kulit/tekstur, lalu kolase). Progress bar tipis di bawah counter terisi/berubah mengikuti slide. Interval tidak tercatat.
- **Filter Projects:** filter "All", "Website/Ecommerce", "Corporate Identity", "Typography", "Packaging", "Social Media", "Motion", "Art Direction", "Editorial", "Signage" tercantum; perilaku klik filter tidak diuji saat observasi.
- **Link header CONTACT (href "#"):** tidak berpindah halaman; menampilkan detail kontak footer.
- **Switch bahasa "ES / EN":** ES pudar, EN aktif; versi Spanyol (ES) tidak dibuka.
- **Form newsletter:** satu textbox wajib "Your email" + tombol "Send"; tidak diisi atau dikirim.
- **Cookie banner:** muncul tertunda (bukan first paint); tombol tidak diklik.
- **Video carousel:** satu elemen video, disabled, "Unable to play media."; tidak diputar; tidak ada tombol play, indikator autoplay, atau durasi yang terlihat.
- **Hover:** tidak diuji.
- **Scrolling ke bawah:** menampilkan footer merah.
- **Loader:** TIDAK ADA yang terlihat.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel homepage maju otomatis; counter berubah "1/3" → "2/3" → "3/3" | Otomatis saat halaman dimuat | Slide berganti dan counter berubah dari "1/3" ke "2/3" ke "3/3" di berbagai observasi | 5s linear (countingBar — progress bar bullet aktif; durasi per slide, CSS) | V |
| 2 | Progress bar tipis di bawah counter terisi/berubah mengikuti slide | Otomatis mengikuti carousel | Progress bar di kanan bawah terisi/berubah mengikuti slide yang aktif | 5s linear (countingBar — .swiper-pagination-bullet-active b, CSS) | V |
| 3 | Gambar di dalam slide berubah saat counter tetap | Otomatis saat carousel berjalan | Di "2/3" gambar berubah (tanah/benih, lalu pir, lalu fashion); di "3/3" gambar berubah (kulit/tekstur, lalu kolase) sementara counter tetap | tidak tercatat | V |
| 4 | Pemutaran video carousel | Load halaman / autoplay | Elemen video di carousel tercantum sebagai Video "Unable to play media.", disabled; frame/gambarnya terlihat tapi video tidak diputar; tidak ada tombol play, indikator autoplay, atau durasi yang terlihat | autoplay + muted + loop + playsInline (terverifikasi di HTML); durasi video tidak tercatat | B |
| 5 | Cookie banner muncul (tertunda, bukan first paint) | Load halaman (tertunda) | Banner tidak ada di load homepage awal; pertama terlihat kemudian (di tab 404 /en/blog, lalu juga di homepage, Studio, Projects, dan Objects) | tidak tercatat | B |
| 6 | Perilaku tombol cookie banner ("Customize", "Reject All", "Accept All") | Klik tombol | Tombol-tombol ada tetapi tidak ada yang diklik saat observasi; perilaku menutup/menyetujui tidak terverifikasi | tidak tercatat | B |
| 7 | Pengiriman form newsletter | Submit form ("Send") | Form "Subscribe to our Newsletter" dengan textbox wajib "Your email" dan tombol "Send" ada di halaman Studio, tetapi tidak diisi atau dikirim; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 8 | Klik link proyek individual (halaman Projects) | Klik judul proyek | Link proyek individual tidak diklik saat observasi; halaman tujuan dan perilakunya tidak terverifikasi | tidak tercatat | B |
| 9 | Klik link objek individual (halaman Objects) | Klik nama objek | Link objek individual tidak diklik saat observasi; halaman tujuan dan perilakunya tidak terverifikasi | tidak tercatat | B |
| 10 | Tautan header CONTACT (href "#") menampilkan detail kontak footer | Klik "CONTACT" | Mengkliknya di homepage tidak berpindah halaman tapi menampilkan detail kontak footer; perilaku lengkap setelah klik tidak terverifikasi lebih jauh | tidak tercatat | B |
| 11 | Switch bahasa "ES / EN" | Klik "ES" | "ES" pudar dan "EN" aktif; versi Spanyol (ES) tidak dibuka saat observasi; perilaku pergantian bahasa tidak terverifikasi | tidak tercatat | B |
| 12 | Perilaku mobile / tablet | Resize / perangkat mobile | Layout mobile tidak terverifikasi saat observasi (hanya desktop yang diamati) | tidak tercatat | B |
| 13 | Efek hover (tautan, tombol, kartu) | Hover | Hover tidak diuji saat observasi | tidak tercatat | B |
| 14 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 15 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun (counter carousel "1/3"–"3/3" bukan animated counter) | tidak tercatat | X |
| 16 | Scroll reveal saat scroll | — | Tidak ada efek scroll reveal yang teramati di halaman mana pun | tidak tercatat | X |
| 17 | Loader / preloader | — | Tidak ada loading screen, spinner, atau teks loader yang terlihat di load segar homepage maupun load pertama | tidak tercatat | X |

Terdokumentasi: 3 gerakan. Belum teramati: 14 gerakan/elemen.

## 9. ALUR

1. **Kunjungan homepage:** header/nav → hero carousel (otomatis, 3 slide, counter "1/3"–"3/3" + progress bar) → scroll ke bawah → footer merah.
2. **Navigasi header:** "PROJECTS" → /projects/; "STUDIO" → /studio/; "OBJECTS" → /objects/; "CONTACT" (href "#") → tidak berpindah, menampilkan detail kontak footer; "INSTAGRAM" → tidak diklik (tujuan tidak terverifikasi); "ES / EN" → versi Spanyol tidak dibuka.
3. **Halaman Projects:** filter → daftar 42 proyek (5 nama pertama tercatat).
4. **Halaman Studio:** "ABOUT THE STUDIO" → layanan 3 kelompok → daftar klien → form newsletter "Subscribe to our Newsletter" ("Your email" → "Send", tidak dikirim).
5. **Halaman Objects:** "Cinder Press 83 OBJECTS" → daftar objek bernomor 001–039 (5 contoh tercatat).
6. **URL pendek yang tidak ada:** /pricing, /about, /blog, /contact, /careers → halaman 404 ("404 ERROR" / "PAGE NOT FOUND"), URL tidak berubah, tanpa redirect.
7. **Cookie banner:** muncul tertunda (bukan first paint) dengan teks + tombol "Customize", "Reject All", "Accept All"; tidak ada yang diklik.

## 10. RESPONSIF

- Observasi hanya desktop (live, ~10:40–10:49 UTC, 26 Nov 2026).
- Layout mobile dan tablet BELUM terverifikasi — jangan ditebak; replika memakai CSS responsif generik (kolom footer menumpuk di layar sempit) sebagai pilihan replika, bukan sebagai fakta teramati.
- Perilaku header saat scroll tidak terverifikasi.
- Versi Spanyol (ES) tidak terverifikasi.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader (load segar langsung menampilkan hero besar "Cinder Press 83 ESTUDIO" dan slide "1/3").
- Tidak ada paragraf subtext hero dan tidak ada tombol hero.
- Tidak ada section homepage lain selain carousel hero dan footer merah.
- Tidak ada halaman pricing/harga layanan; tidak ada nama plan, harga, billing toggle, free plan, atau trial di mana pun di situs.
- Tidak ada harga, angka uang, atau simbol mata uang di halaman mana pun yang diamati (pencarian teks untuk "€" tidak menghasilkan apa-apa).
- Tidak ada halaman kontak terpisah dan tidak ada form kontak, form sign-in, atau checkout.
- Tidak ada padanan blog atau careers; tidak ada daftar lowongan atau gaji.
- Tidak ada pop-up atau modal lain selain cookie banner.
- Tidak ada marquee, animated counter, atau scroll reveal.
- Tidak ada tombol play, indikator autoplay, atau durasi pada video carousel (elemen video disabled, "Unable to play media.").
- Tidak ada sign-in yang terlihat atau dicoba.

## 12. YANG BELUM PASTI

- **URL daftar mati (DNS tidak resolve):** https://cinderpress83.example dan https://cinderpress83.example tidak resolve sama sekali — Chrome menampilkan "This site can’t be reached", "cinderpress83.example’s DNS address could not be found. Diagnosing the problem.", "DNS_PROBE_STARTED". Build memakai https://cinderpress83.example sebagai gantinya. Path /pricing, /about, /blog, /contact, dan /careers di cinderpress83.example itu sendiri TIDAK BISA DIUJI — domain tidak resolve.
- **Layout mobile** tidak terverifikasi.
- **Versi Spanyol (ES)** tidak terverifikasi.
- **Sign-in** — tidak ada yang terlihat atau dicoba.
- **Link yang tidak diklik**, termasuk "INSTAGRAM", "BEHANCE", "LINKEDIN", "COOKIE POLICY", "NEWSLETTER", link proyek/objek individual, dan switch bahasa "ES".
- **Pemutaran video, perilaku autoplay, dan durasi** video carousel tidak terverifikasi (elemen disabled, "Unable to play media.").
- **Pengiriman form newsletter** atau pengiriman form lainnya tidak terverifikasi (tidak diisi/dikirim).
- **Apa pun di balik cookie banner**, yang tidak diterima, ditolak, atau dikustomisasi.
- **Paragraf footer** tidak tercatat verbatim — hanya ringkasan isinya yang tercatat (lihat §7.3).
- **Deskripsi halaman Objects** tidak tercatat verbatim — hanya ringkasan yang tercatat (lihat §7.6).
- **37 nama proyek** di halaman Projects selain 5 nama pertama tidak tercatat.
- **Daftar klien lengkap** di halaman Studio tidak tercatat (hanya "Bellora", "Bimbo Cosas", "Scalpel & Co", "Zelia Home" yang tercatat).
- **Nomor objek lain** di halaman Objects selain 5 contoh yang tercatat tidak tercatat.
- **Interval auto-advance carousel** tidak tercatat (tidak ada interval yang diukur).
- **Hex warna** adalah perkiraan visual, bukan nilai dari stylesheet.
- **Font** tidak terverifikasi dari stylesheet.
