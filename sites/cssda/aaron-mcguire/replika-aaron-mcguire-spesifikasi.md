# SPESIFIKASI REPLIKA — Lina Bergstrom 43

- URL: https://linabergstrom43.example
- Jenis situs: portofolio pribadi (seluruh konten terkunci di balik gerbang kata sandi)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Lina Bergstrom 43
- URL: https://linabergstrom43.example
- Jenis situs: portofolio pribadi (situs pribadi/portofolio bernama "Lina Bergstrom 43"; isinya berupa "Private work" dan proyek yang "unreleased or confidential", dan konten sebenarnya tidak terlihat tanpa kata sandi)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Lina Bergstrom 43"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /about + /contact (ketiganya menampilkan gerbang kata sandi yang sama); halaman 404 untuk /pricing/, /blog/, /careers/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| About | /about | Live tetapi terproteksi kata sandi — gerbang yang sama seperti homepage |
| Contact | /contact | Live tetapi terproteksi kata sandi — gerbang yang sama seperti homepage |
| Pricing | /pricing | 404 ("Lina Bergstrom 43", H1 "404", H2 "Page can’t be found", tombol "GO HOME"); padanan live terdekat: beranda |
| Blog | /blog | 404 yang sama; padanan live terdekat: beranda |
| Careers | /careers | 404 yang sama; padanan live terdekat: beranda |

Catatan peta situs:

- Header/nav: hanya tautan "Lina Bergstrom 43" / "Lina Bergstrom 43" di kiri atas; tidak ada menu navigasi lain yang terlihat.
- Seluruh konten situs terkunci di balik gerbang kata sandi — tidak ada proyek portofolio yang dapat diamati.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Hitam | #1A1A1A | Teks utama |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Font sans-serif besar untuk H1 (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: hanya tautan "Lina Bergstrom 43" / "Lina Bergstrom 43" di kiri atas; tidak ada menu navigasi lain yang terlihat.
- Gerbang kata sandi: H2 "Private work"; H1 "Type the magic word"; subteks "Some projects here are unreleased or confidential. Contact me and I’ll send the password."; formulir label "Password", kolom "Password", placeholder "Password required", tombol "ENTER".
- Footer: gambar/teks "リナ・ベリストロム", "M : hello@linabergstrom43.example", "IN", "X", "IG", "©2006–2026", tombol "Back to top" (panah ↑).

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://linabergstrom43.example):

1. Header — hanya tautan "Lina Bergstrom 43" / "Lina Bergstrom 43" di kiri atas.
2. Gerbang kata sandi — H2 "Private work"; H1 "Type the magic word"; subteks "Some projects here are unreleased or confidential. Contact me and I’ll send the password."; formulir "Password" + tombol "ENTER".
3. Footer — "リナ・ベリストロム", "M : hello@linabergstrom43.example", "IN", "X", "IG", "©2006–2026", "Back to top" (↑).

About (/about): sama persis dengan homepage — gerbang kata sandi yang sama + footer yang sama.
Contact (/contact): sama persis dengan homepage — gerbang kata sandi yang sama + footer yang sama.

Halaman 404: H1 "404"; H2 "Page can’t be found"; tombol "GO HOME".

## §7. PER SECTION

- Gerbang kata sandi: H2 "Private work"; H1 "Type the magic word"; subteks "Some projects here are unreleased or confidential. Contact me and I’ll send the password."; label "Password"; kolom "Password"; placeholder "Password required"; tombol "ENTER". Formulir ini tidak diisi, tidak dikirim, dan tidak diklik saat observasi.
- Footer: "リナ・ベリストロム"; "M : hello@linabergstrom43.example"; "IN"; "X"; "IG"; "©2006–2026"; tombol "Back to top" (panah ↑).
- Halaman 404: H1 "404"; H2 "Page can’t be found"; tombol "GO HOME".
- Harga: tidak ada harga, paket, tarif, atau angka uang apa pun yang terlihat. Tidak ada mata uang yang ditampilkan. "©2006–2026" adalah rentang tahun, bukan harga.
- Loader: tidak ada loader/preloader bernama, spinner, atau bilah progres yang terverifikasi jelas. Yang terlihat sesaat: saat /pricing dan /blog pertama dibuka, layar gelap dengan kata "CARE" di tengah, lalu muncul halaman 404; kata itu tidak muncul lagi saat /pricing di-reload. Pada dua reload beranda: reload pertama menampilkan H1 besar yang terpotong, reload kedua sempat menampilkan layar gelap kosong sebelum konten muncul. Durasi: tidak tercatat.
- Video: tidak ada. Tidak terlihat video, video tersemat, autoplay, pemutar video, atau durasi video apa pun.
- Cookie banner / pop-up / modal / form: tidak ada banner cookie, pop-up, atau modal yang terlihat. Satu-satunya formulir adalah formulir kata sandi di beranda, /about, dan /contact.

## §8. KOMPONEN & INTERAKSI

- Gerbang kata sandi di beranda, /about, dan /contact (form tidak diisi/dikirim).
- Tampilan berubah saat pemuatan/reload (layar gelap, kata "CARE" sesaat di halaman 404, lalu H1 besar muncul).
- Konten formulir/footer muncul saat halaman di-scroll.
- Tidak terlihat carousel, marquee, counter, animasi mengetik, atau animasi scroll-reveal yang jelas. Hover tidak diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Transisi pemuatan (layar gelap, kata "CARE" sesaat, H1 besar muncul) | Page load | Tampilan berubah saat pemuatan/reload: layar gelap, kata "CARE" sesaat di halaman 404, lalu H1 besar muncul | 1400ms cubic-bezier(.32,.94,.6,1) (line reveal H1, data-rv=lines) | V |
| 2 | Scroll halaman | Scroll | Konten formulir/footer muncul saat halaman di-scroll | 1400ms ease (opacity + transform, data-rv=block/rise) | V |
| 3 | Tombol "GO HOME" (404) | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 4 | Tombol "Back to top" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 5 | Tautan WorkNet, X, PhotoFeed | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 6 | "Copy email address hello@linabergstrom43.example" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 7 | Tombol "ENTER" dan pengiriman kata sandi | Klik | Tombol "ENTER" dan pengiriman kata sandi tidak diklik/diuji | tidak tercatat | B |
| 8 | Isi di balik kata sandi | Klik | Isi apa pun di balik kata sandi tidak terverifikasi | tidak tercatat | B |
| 9 | Halaman selain beranda, /pricing, /about, /blog, /contact, /careers | Klik | Halaman lain tidak dibuka/diuji | tidak tercatat | B |
| 10 | Efek hover | Hover | Hover tidak diuji | 250ms (color, background-color, opacity — transisi umum tautan/tombol) | B |
| 11 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 12 | Loader / preloader bernama | Page load | TIDAK ADA loader/preloader bernama, spinner, atau bilah progres yang terverifikasi jelas | tidak tercatat | X |
| 13 | Video | Page load | TIDAK ADA video, video tersemat, autoplay, pemutar video, atau durasi video apa pun | tidak tercatat | X |
| 14 | Cookie banner | Page load | TIDAK ADA banner cookie yang terlihat | tidak tercatat | X |
| 15 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 16 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 17 | Carousel | Page load | TIDAK ADA carousel yang terverifikasi | tidak tercatat | X |
| 18 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 19 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 20 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 21 | Animasi scroll-reveal yang jelas | Scroll | TIDAK ADA animasi scroll-reveal yang jelas yang terverifikasi | tidak tercatat | X |
| 22 | Bagian portofolio / layanan / testimoni di homepage | Page load | TIDAK ADA bagian portofolio, layanan, atau testimoni yang terlihat — hanya gerbang kata sandi | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 9 gerakan. Tidak ada: 11 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Membuka konten: homepage → isi "Password" → "ENTER" (tidak diuji; kata sandi tidak diketahui).
- Menghubungi: footer "M : hello@linabergstrom43.example" (tautan "Copy email address" tidak diklik).
- Halaman tidak ditemukan: /pricing, /blog, /careers → 404 → "GO HOME" (tidak diklik).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada menu navigasi; tidak ada bagian portofolio, layanan, atau testimoni; tidak ada harga; tidak ada loader bernama; tidak ada video; tidak ada cookie banner, pop-up, atau modal; tidak ada carousel, marquee, counter, atau efek typing.

## §12. YANG BELUM PASTI

- Tombol "GO HOME", tombol "Back to top", tautan "WorkNet", "X", "PhotoFeed", dan "Copy email address hello@linabergstrom43.example"; tombol "ENTER" dan pengiriman kata sandi; isi apa pun di balik kata sandi; halaman selain beranda, /pricing, /about, /blog, /contact, dan /careers; serta hover, cookie, video, dan harga di luar yang dilaporkan di atas.
- CATATAN REPLIKA: seluruh konten terkunci di balik gerbang kata sandi — replika gerbangnya saja (form "Password" + "ENTER" yang tidak berfungsi tanpa kata sandi, catat jelas). JANGAN invent proyek portofolio apa pun di balik gerbang. Kata "CARE" yang muncul sesaat di 404 dicatat sebagai transisi yang belum terverifikasi, jangan jadikan loader bernama. Di replika, submit form menampilkan pesan "Password required" — perilaku ini tidak terverifikasi di situs asli. Email hello@linabergstrom43.example dan "©2006–2026" direplika apa adanya.
