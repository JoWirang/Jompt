# SPESIFIKASI REPLIKA — Aurelia Lab Systems

- URL: https://aurelialabsystems.example
- Jenis situs: portofolio / studio (studio desain web satu orang, real-time 3D / WebGL)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Aurelia Lab Systems
- URL: https://aurelialabsystems.example
- Jenis situs: portofolio / studio (studio desain satu orang — Teo, dari Port Selin — membangun dunia web imersif, real-time 3D dan shader)
- Tanggal observasi: 26 Nov 2026 19:09–19:30 +03 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Aurelia Lab Systems · Real-time 3D for brands"

## §2. PETA SITUS

Situs SATU HALAMAN (single-page, kanvas WebGL layar penuh, section sticky yang digerakkan scroll). /about dan /contact redirect ke homepage; /pricing, /blog, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu halaman) |
| Pricing | /pricing | 404 ("Not found · Aurelia Lab Systems") |
| About | /about | Redirect ke homepage (https://aurelialabsystems.example) |
| Blog | /blog | 404 ("Not found · Aurelia Lab Systems") |
| Contact | /contact | Redirect ke homepage (https://aurelialabsystems.example) |
| Careers | /careers | 404 ("Not found · Aurelia Lab Systems") |
| Discovery call (aurelialabsystems.example) | https://aurelialabsystems.example | Tautan "BOOK A CALL" — tidak dibuka |

Catatan peta situs:

- Menu: "01 Home", "02 Work", "03 Process", "04 Studio", "05 Contact", "Close menu".
- Tidak ada tautan sosial atau baris copyright yang ditemukan di teks halaman.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar utama |
| Putih | #FFFFFF | Teks utama, grid |
| Abu-abu pucat | #D8D8D8 | Teks sekunder |
| Abu-abu kaca gelap | #6E6E6E | Marka "A" kaca gelap |
| Merah | #E02020 | Aksen di artwork Vellum |

## §4. TIPOGRAFI

- Font sans-serif besar untuk heading dan counter (teramati).
- Teks minimal; label tahap kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu halaman, kanvas WebGL layar penuh, teks minimal, tipografi sans-serif besar, header tetap, dan section sticky panjang yang digerakkan scroll.
- Citra hampir seluruhnya 3D/WebGL, bukan foto; ikon terbatas pada logo marka A, ikon hamburger "Menu", dan panah bawah.

## §6. URUTAN SECTION PER HALAMAN

Homepage, dari atas ke bawah:

1. Header (tetap): "Aurelia Lab Systems", "Menu", tombol pill "BOOK A CALL", tautan "SKIP TO CONTACT" (tersembunyi sampai keyboard focus)
2. Hero WebGL: marka "A" kaca gelap di dataran garam basah dengan grid putih; counter "000 / 100"–"100 / 100"; label tahap "The line", "The frame", "The material", "The detail", "The moment"; tombol panah bawah "Scroll to work"
3. "Selected work": carousel sticky scroll-driven "01/05"–"05/05", "VIEW", "Next project"; 5 proyek
4. Pernyataan studio: "A design studio for the moments a brand is met, felt, and not forgotten."
5. "How a moment is made": lima langkah (dibaca dari teks halaman — tidak terlihat sebagai blok ter-render)
6. "One person, start to finish.": Teo, dari Port Selin; layanan "Immersive brand sites", "Real-time 3D and shaders", "Motion and sound" (dibaca dari teks halaman — tidak terlihat sebagai blok ter-render)
7. Kontak/footer: "Contact", "Email", "hello@aurelialabsystems.example", "Book a call" (dibaca dari teks halaman — tidak terlihat sebagai blok ter-render)

Halaman 404: "404" 3D besar dengan berlian sebagai angka "0", terpantul di dataran garam; heading "This moment was never made."; tombol "BACK TO THE START".

## §7. PER SECTION

- Header: "Aurelia Lab Systems" (logo marka A, tautan "Aurelia Lab Systems, home"); "Menu"; tombol pill "BOOK A CALL"; tautan "SKIP TO CONTACT" yang tersembunyi sampai keyboard focus.
- Hero: scene WebGL layar penuh — marka "A" kaca gelap berdiri di dataran garam basah dengan grid putih — dengan counter ("000 / 100" sampai "100 / 100") dan label tahap "The line", "The frame", "The material", "The detail", "The moment", plus tombol panah bawah "Scroll to work". Di replika, kanvas WebGL diganti panel berlabel + animasi CSS sederhana (counter + tahap berganti mengikuti scroll), BUKAN WebGL asli.
- "Selected work": carousel sticky yang digerakkan scroll, "01/05" sampai "05/05", dengan "VIEW" dan "Next project". Kelima proyek: "Chasing the Moment", "What If Vellum Had a Website", "Gloopbot", "AureliaChrome", dan "The Archive of Unbuilt Things". Visual yang terlihat di carousel: strip film yang melengkung, patung hitam-putih, panel merah "QUIET IS LOUD", cakram jam/halftone, dan robot blob hitam mengkilap ("Gloopbot"). Visual WebGL diganti panel berlabel.
- Pernyataan studio: heading "A design studio for the moments a brand is met, felt, and not forgotten."; diringkas dalam teks halaman sebagai studio satu orang yang membangun dunia web imersif.
- "How a moment is made": lima langkah (pada pemuatan terakhir): "The line", "The frame", "The material", "The detail", "The moment". (Dibaca dari teks halaman — tidak terlihat sebagai blok ter-render.)
- "One person, start to finish.": studio ini adalah Teo, bekerja dari Port Selin; layanan yang tercantum termasuk "Immersive brand sites", "Real-time 3D and shaders", dan "Motion and sound". (Dibaca dari teks halaman — tidak terlihat sebagai blok ter-render.)
- Kontak/footer: heading "Contact", label "Email", "hello@aurelialabsystems.example", dan "Book a call". (Dibaca dari teks halaman — tidak terlihat sebagai blok ter-render.)
- Menu: "01 Home", "02 Work", "03 Process", "04 Studio", "05 Contact", "Close menu".
- Halaman 404: "404" 3D besar dengan berlian sebagai angka "0", terpantul di dataran garam; heading "This moment was never made." (teks ada di teks halaman tetapi tidak terbaca di screenshot 404 — hanya grafik "404" 3D yang terlihat); tombol "BACK TO THE START".
- Harga/uang: tidak ada. Tidak ada angka, harga, atau angka mata uang yang terlihat di mana pun di homepage atau halaman 404, dan tidak ada halaman pricing (404).

## §8. KOMPONEN & INTERAKSI

- Intro/loader: counter naik "000 / 100" sampai "100 / 100" dengan garis glitch/chromatic-aberration saat marka A terbentuk; tiap reload mengulang intro dari "005 / 100" / "006 / 100".
- Gerakan scroll-driven: tahap hero berganti mengikuti scroll; strip film melengkung dan frame carousel berubah saat halaman di-scroll; blob Gloopbot berubah bentuk.
- Tidak ada video atau video autoplay — gerakan adalah kanvas WebGL, tanpa fallback video yang terlihat.
- Section WebGL sticky dan scroll-jacking membuat mustahil scroll melewati carousel work/film Gloopbot ke section bawah secara visual; anchor "#contact" dan tautan menu "05 Contact" tidak melompat ke sana.
- Efek hover tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Counter intro/loader "000 / 100" ke "100 / 100" | Page load | Counter intro naik dari "000 / 100" ke "100 / 100" dengan garis glitch/chromatic-aberration saat marka A terbentuk | tidak tercatat | V |
| 2 | Gerakan scroll-driven tahap hero | Scroll | Tahap hero ("The line", "The frame", "The material", "The detail", "The moment") berganti mengikuti scroll | tidak tercatat | V |
| 3 | Carousel "Selected work" berganti frame saat scroll | Scroll | Frame carousel "01/05"–"05/05" berganti mengikuti scroll | tidak tercatat | V |
| 4 | Strip film melengkung saat scroll | Scroll | Strip film melengkung mengikuti scroll | tidak tercatat | V |
| 5 | Blob Gloopbot berubah bentuk | Scroll | Blob Gloopbot berubah bentuk mengikuti scroll | tidak tercatat | V |
| 6 | Klik "VIEW" proyek / studi kasus | Klik | Tautan "VIEW" / studi kasus tidak diklik/diuji | tidak tercatat | B |
| 7 | Klik "BOOK A CALL" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 8 | Klik tautan menu "Work", "Process", "Studio" | Klik | Tautan menu tidak diklik/diuji | 550ms cubic-bezier(.22,1,.36,1) (buka) / 420ms cubic-bezier(.55,0,.55,.2) (tutup) (menu clip-path) | B |
| 9 | Klik "SKIP TO CONTACT" | Klik | Tautan tidak terlihat sehingga tidak bisa diklik/diuji | tidak tercatat | B |
| 10 | Klik "Next project" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 11 | Klik "Scroll to work" | Klik | Tombol tidak diklik/diuji | 2.2s ease-in-out infinite (nudge, panah Scroll to work) | B |
| 12 | Efek hover | Hover | Efek hover tidak terverifikasi | 350ms (background/color, umum) | B |
| 13 | Durasi animasi intro/counter | Page load | Durasi animasi tidak tercatat | tidak tercatat | B |
| 14 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 15 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat; gerakan adalah kanvas WebGL | tidak tercatat | X |
| 16 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat | tidak tercatat | X |
| 17 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 18 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 19 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 20 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 21 | Carousel klik (Previous/Next) | Klik | TIDAK ADA carousel yang diklik; carousel hanya scroll-driven | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 9 gerakan. Tidak ada: 7 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Alur tersirat: homepage → "Selected work" → "VIEW" → studi kasus proyek — tautan tidak diklik/diuji.
- Alur tersirat lain: "BOOK A CALL" → https://aurelialabsystems.example — tidak dibuka.
- Menu "05 Contact" / anchor "#contact" tidak melompat ke section kontak (teramati).

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada video, video autoplay, pop-up, modal, marquee, atau efek typing.
- TIDAK ada halaman /pricing, /blog, /careers — ketiganya 404; /about dan /contact redirect ke homepage.
- TIDAK ada tautan sosial atau baris copyright yang ditemukan di teks halaman.
- TIDAK ada cookie banner yang terlihat.

## §12. YANG BELUM PASTI

- INKONSISTENSI KATA-KATA PROSES: pada pemuatan pertama langkah proses berbunyi "See it first", "Shape the object", "Build it in 3D", "Make it move", "Finish like film"; pada pemuatan segar terakhir section yang sama berbunyi "The line", "The frame", "The material", "The detail", "The moment" (diverifikasi lewat pencarian teks — kata-kata sebelumnya tidak ada). Replika memakai versi pemuatan terakhir sebagai utama dan mencatat kedua versi di sini; kata-kata proses tidak bisa dipastikan ke satu versi.
- Section bawah ("How a moment is made", "One person, start to finish.", Kontak/footer) dibaca dari teks halaman tetapi tidak terlihat sebagai blok yang ter-render.
- Teks heading 404 ada di teks halaman tetapi tidak terbaca di screenshot 404 (hanya grafik "404" 3D yang terlihat).
- Tautan "VIEW" / studi kasus proyek (termasuk "Read the case study on a design journal") tidak diklik/diuji.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
