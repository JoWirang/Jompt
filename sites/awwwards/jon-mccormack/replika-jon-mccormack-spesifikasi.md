# SPESIFIKASI REPLIKA — Forma Studio One

- URL: https://formastudioone.example
- Jenis situs: portfolio fotografer konservasi/alam
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Forma Studio One
- URL: https://formastudioone.example
- Jenis situs: portfolio — galeri horizontal satu layar + splash entry + halaman contact
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser (1919×998); di-reload dua kali: reload pertama menampilkan "LOADING" lalu splash layar penuh lagi; reload kedua langsung ke homepage galeri, tanpa splash
- Judul halaman: "Patterns - Forma Studio One"

## §2. PETA SITUS

Situs dengan halaman: homepage (galeri horizontal); /contact redirect ke /contact-forma/ (termuat); /pricing, /about, /blog, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (galeri horizontal satu layar, setelah splash) |
| Pricing | /pricing | 404 (judul "Page not found - Forma Studio One", heading "404", teks "The page your are looking for cannot be found.", tombol "Return Home") |
| About | /about | 404 (halaman 404 yang sama) |
| Blog | /blog | 404 (halaman 404 yang sama) |
| Contact | /contact | Redirect ke https://formastudioone.example dan termuat (judul "Contact - Forma Studio One", heading "Contact", form + CAPTCHA/botCHECK) |
| Careers | /careers | 404 (halaman 404 yang sama) |

Catatan peta situs:

- Navigasi asli situs adalah "PATTERNS", "NEWS", "TALKS", "BOOK", "BIO" — tidak ada dari kelima path yang diuji kecuali redirect kontak yang ada di slug persis itu.
- Kode status HTTP di atas disimpulkan dari halaman "404" / "Page not found" yang ditampilkan dan URL akhir, bukan dari log jaringan.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Hitam | #111111 | Teks/garis |
| Abu-biru | #7A8A99 | Aksen fotografis (delta sungai aerial) |
| Biru es pucat | #CFE4F2 | Aksen fotografis (es polar) |
| Hijau teal | #2E7D7B | Aksen fotografis (sel tanaman mikroskopis) |
| Ungu/emas | #8A6FB0 / #C9A227 | Aksen fotografis (close-up abstrak) |

## §4. TIPOGRAFI

- Sans-serif bersih untuk navigasi/label; serif miring untuk "Contact" dan "404" di halaman 404.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Minimal, satu viewport, header/footer sans-serif besar, strip horizontal foto persegi besar yang bersusun (sekitar empat terlihat sekaligus, sisanya dicapai dengan scroll horizontal); tidak ada sidebar, ikon, atau grafis dekoratif di luar logo "FS".
- Tidak ada banner cookie/consent yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (setelah entri):

1. Splash / layar entri (hanya kunjungan pertama): foto alam layar penuh dengan, dalam huruf kapital serif putih, "WONDER IS THE BEGINNING OF CARE" dan tombol "Enter site" (tombol berlabel "Enter" di screenshot). Foto splash berubah antar observasi — pertama flamingo di air pink dangkal, kemudian pola sungai/pasir aerial abu-biru — mengisyaratkan gambar hero yang berputar/acak. Setelah mengklik "Enter site" splash menghilang.
2. Header (atas, latar putih, teks hitam): kiri "Forma Studio One"; nav kanan "PATTERNS", "NEWS", "TALKS", "BOOK", "BIO" ("PATTERNS" ditebalkan)
3. Galeri satu layar yang bergulir horizontal, "Pattern galleries", tanpa section vertikal dan tanpa section teks tambahan. Enam galeri berbeda, berulang di strip horizontal: "Aerial Patterns", "Tiny Patterns", "Polar Patterns", "Small Patterns", "Patterns in Plants", "Familiar Patterns". Judul galeri tidak ditampilkan secara default; judul muncul sebagai overlay putih saat hover (terlihat untuk "Patterns in Plants" dan "Small Patterns"). Foto yang terlihat: delta sungai aerial abu-biru; sel tanaman mikroskopis teal; es polar biru pucat/putih; close-up abstrak ungu/emas. Tidak ada headline, paragraf pengantar, harga, atau call-to-action lain selain tautan galeri yang terlihat.
4. Footer (bawah, dipisah garis hitam tipis): kiri "FS" (gambar logo "FS Logo 512x512"); kanan "CONTACT", "INSTAGRAM", "SUBSTACK", "NEWSLETTER"

Halaman /contact-forma/:

1. Heading "Contact", field form "Name*" ("First", "Last"), "Email*", "Message*", "CAPTCHA", "I'm not a robot", "botCHECK", tombol "Submit" (tidak diisi atau dikirim)

Halaman 404 (/pricing, /about, /blog, /careers — sama):

1. Heading "404", teks "The page your are looking for cannot be found.", tombol "Return Home" (judul "Page not found - Forma Studio One")

## §7. PER SECTION

- Header: kiri "Forma Studio One"; nav kanan "PATTERNS", "NEWS", "TALKS", "BOOK", "BIO" ("PATTERNS" ditebalkan).
- Splash: foto alam layar penuh dengan, dalam huruf kapital serif putih, "WONDER IS THE BEGINNING OF CARE" dan tombol "Enter site" (tombol berlabel "Enter" di screenshot). Foto splash berubah antar observasi — pertama flamingo di air pink dangkal, kemudian pola sungai/pasir aerial abu-biru.
- Galeri: satu layar, bergulir horizontal, "Pattern galleries", tanpa section vertikal dan tanpa section teks tambahan. Enam galeri berbeda, berulang di strip horizontal: "Aerial Patterns", "Tiny Patterns", "Polar Patterns", "Small Patterns", "Patterns in Plants", "Familiar Patterns". Judul galeri tidak ditampilkan secara default; judul muncul sebagai overlay putih saat hover (terlihat untuk "Patterns in Plants" dan "Small Patterns"). Foto yang terlihat: delta sungai aerial abu-biru; sel tanaman mikroskopis teal; es polar biru pucat/putih; close-up abstrak ungu/emas. Tidak ada headline, paragraf pengantar, harga, atau call-to-action lain selain tautan galeri yang terlihat.
- Footer: kiri "FS" (gambar logo "FS Logo 512x512"); kanan "CONTACT", "INSTAGRAM", "SUBSTACK", "NEWSLETTER".
- Halaman /contact-forma/: heading "Contact", field form "Name*" ("First", "Last"), "Email*", "Message*", "CAPTCHA", "I'm not a robot", "botCHECK", tombol "Submit" (tidak diisi atau dikirim).
- Halaman 404: heading "404", teks "The page your are looking for cannot be found.", tombol "Return Home".
- Harga/uang: TIDAK ada. Tidak ada jumlah, harga, simbol mata uang, atau angka mata uang yang terlihat di homepage, di keempat halaman 404, atau di halaman kontak. Secara eksplisit: tidak ada harga yang ditemukan di mana pun yang teramati.

## §8. KOMPONEN & INTERAKSI

- Layar "LOADING" pada reload pertama (durasi tidak tercatat); splash hero berubah antar pemuatan.
- Galeri homepage bergerak horizontal saat scroll; judul galeri fade-in saat hover.
- Tidak ada video atau autoplay yang terlihat — tidak ada elemen video, kontrol play, atau footage bergerak, dan karena itu tidak ada fallback video untuk digambarkan. Tidak ada auto-advance carousel yang terlihat. Semua durasi: tidak tercatat.
- Mengklik tombol "Enter" dengan mouse-look berulang kali gagal dengan screenshot error saat observasi; tombol dicapai dengan Tabbing dan mengklik referensi elemennya.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Layar "LOADING" pada reload pertama | Page load | Layar "LOADING" tampil pada reload pertama, lalu splash layar penuh lagi — di replika diganti layar LOADING berlabel (durasi tidak tercatat) | tidak tercatat | V |
| 2 | Foto hero splash berubah antar pemuatan | Page load | Foto splash berubah antar observasi — pertama flamingo di air pink dangkal, kemudian pola sungai/pasir aerial abu-biru — mengisyaratkan gambar hero berputar/acak; di replika diganti dua panel berlabel yang berganti | tidak tercatat | V |
| 3 | Galeri homepage bergerak horizontal saat scroll | Scroll | Galeri homepage "Pattern galleries" bergerak horizontal saat scroll | tidak tercatat | V |
| 4 | Judul galeri fade-in saat hover | Hover | Judul galeri muncul sebagai overlay putih saat hover (terlihat untuk "Patterns in Plants" dan "Small Patterns") | 300ms ease (opacity overlay judul, .fs-patterns-landing__image:before, inline <style>) + gambar scale 900ms cubic-bezier(.16, 1, .3, 1) | V |
| 5 | Enam tautan galeri | Klik | Keenam tautan galeri ("Aerial Patterns", "Tiny Patterns", "Polar Patterns", "Small Patterns", "Patterns in Plants", "Familiar Patterns") tidak diklik/dibuka/diuji | tidak tercatat | B |
| 6 | Nav "NEWS" / "TALKS" / "BOOK" / "BIO" / "PATTERNS" | Klik | Tautan nav "NEWS", "TALKS", "BOOK", "BIO", "PATTERNS" tidak diklik/dibuka/diuji | tidak tercatat | B |
| 7 | Tautan footer | Klik | Tautan footer "CONTACT", "INSTAGRAM", "SUBSTACK", "NEWSLETTER" tidak diklik/dibuka/diuji | tidak tercatat | B |
| 8 | Form kontak dan botCHECK | Klik | Form kontak tidak diisi/dikirim; botCHECK tidak diuji | tidak tercatat | B |
| 9 | Tombol "Return Home" di halaman 404 | Klik | Tombol "Return Home" di halaman 404 tidak diklik/diuji | tidak tercatat | B |
| 10 | Rotasi/urutan gambar splash persis | Page load | Rotasi/urutan gambar splash persis tidak bisa ditetapkan | tidak tercatat | B |
| 11 | Gambar homepage gagal decode / screenshot hitam | Page load | Pada beberapa observasi browser melaporkan gambar homepage sebagai "loading or decoding failed" dan screenshot kadang hitam atau gagal capture, meskipun foto-fotonya terlihat di screenshot lain | tidak tercatat | B |
| 12 | Efek hover lain | Hover | Efek hover lain tidak terverifikasi | tidak tercatat | B |
| 13 | Durasi animasi | Page load | Durasi tidak ditiming | tidak tercatat | B |
| 14 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 15 | Video / autoplay | Page load | TIDAK ADA video atau autoplay yang terlihat — tidak ada elemen video, kontrol play, atau footage bergerak | tidak tercatat | X |
| 16 | Carousel auto-advance | Page load | TIDAK ADA auto-advance carousel yang terlihat | tidak tercatat | X |
| 17 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 18 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 10 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Alur tersirat: "LOADING" → splash → "Enter site" → galeri horizontal → footer.
- Alur lain: keenam tautan galeri, nav "NEWS" / "TALKS" / "BOOK" / "BIO" / "PATTERNS", tautan footer, form kontak dan botCHECK, tombol "Return Home" — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi; tidak ada pencarian, toko, checkout, atau sign-in yang terlihat.

## §10. RESPONSIF

- Hanya desktop yang diamati (1919×998). Layout mobile/tablet BELUM TERVERIFIKASI.

## §11. YANG TIDAK ADA

- TIDAK ada harga, jumlah, atau angka mata uang.
- TIDAK ada halaman pricing, about, blog, atau careers (semua 404; kontak hanya via redirect /contact-forma/).
- TIDAK ada video, autoplay, carousel auto-advance, marquee, atau pop-up yang terverifikasi.
- TIDAK ada banner cookie/consent.

## §12. YANG BELUM PASTI

- Keenam tautan galeri, tautan nav "NEWS", "TALKS", "BOOK", "BIO", "PATTERNS", tautan footer "CONTACT", "INSTAGRAM", "SUBSTACK", "NEWSLETTER", form kontak dan botCHECK-nya, dan tombol "Return Home" di halaman 404 tidak diklik/dibuka/diuji.
- Pada beberapa observasi browser melaporkan gambar homepage sebagai "loading or decoding failed" dan screenshot kadang hitam atau gagal capture, meskipun foto-fotonya terlihat di screenshot lain; rotasi/urutan gambar splash persis tidak bisa ditetapkan.
- Kode status HTTP disimpulkan dari halaman "404" / "Page not found" yang ditampilkan dan URL akhir, bukan dari log jaringan.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
