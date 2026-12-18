# SPESIFIKASI REPLIKA — Aurelia Lab

- URL: https://aurelialab.example
- Jenis situs: Company profile / portofolio production company (film, Tokyo) — homepage TIDAK dapat diamati (layar hitam), /about dan /contact termuat
- Tanggal observasi: 27 Nov 2026 (02:56–03:00 +03); homepage dibuka, di-reload sekali, di-scroll, dan kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Aurelia Lab ("Aurelia Lab 64 Aurelia Lab")
- URL: https://aurelialab.example
- Jenis situs: Company profile / portofolio production company internasional berbasis Tokyo (commercials, music videos, branded content, television, film)
- Tanggal observasi: 27 Nov 2026 (02:56–03:00 +03), viewport desktop 1919×998
- Judul halaman: homepage "Aurelia Lab 64 Aurelia Lab | Tokyo-Based International Production Company"; /about/ "About | Aurelia Lab 64 Aurelia Lab"; /contact/ "Contact | Aurelia Lab 64 Aurelia Lab"; ketiga 404 berjudul "404: ページが見つかりませんでした | Aurelia Lab"

## §2. PETA SITUS

Homepage tidak dapat diamati sama sekali (layar hitam di semua screenshot); /about dan /contact termuat; /pricing, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | TIDAK DAPAT DIAMATI — layar hitam solid di semua screenshot |
| Pricing | /pricing | 404 ("Page Not Found") |
| About | /about/ | Termuat (redirect ke trailing slash) |
| Blog | /blog | 404 (identik dengan /pricing) |
| Contact | /contact/ | Termuat (redirect ke trailing slash) |
| Careers | /careers | 404 (identik dengan /pricing) |

- Nav homepage (dari teks halaman): TOP (/), WORKS (/works/), ARTISTS (/artists/), ABOUT (/about/) + language switcher "JP / EN" — href dikonfirmasi dari inspeksi elemen; tujuan tautan tidak diklik.
- Tidak ada dialog cookie yang muncul di halaman mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar homepage (hitam solid), latar intro About hampir hitam, tombol |
| Putih | #FFFFFF | Teks di atas hitam, field form, kotak kontak kanan bawah |
| Abu-abu muda pucat | #EDEDED | Latar halaman 404 dan halaman Contact |
| Abu-abu gelap | #333333 | Teks body |

- Fotografi warna penuh di tempat lain (hero on-set gelap, slide carousel baju teal/dinding grafiti, koridor berlampu merah di banner Works).

## §4. TIPOGRAFI

- Tipe display gaya serif kontras tinggi yang besar untuk "404", "Works" dan heading hero About.
- Tipe sans-serif polos kecil untuk navigasi, body copy, label dan field form.
- Logo mencampur "64" serif besar dengan lettering yang lebih kecil.
- Nama font dan nilai hex persis tidak terverifikasi.

## §5. LAYOUT UMUM

- Header gaya fixed: strapline kiri atas, logo "Aurelia Lab 64 Aurelia Lab" (dengan "64" oversized) terpusat di atas, navigasi kanan atas dan "JP / EN" di paling kanan.
- Fotografi lebar full-bleed; kolom teks sempit terpusat untuk intro About dan form Contact; field form putih di atas abu-abu pucat; tombol persegi hitam dengan teks putih ("◄ TOP", "► SEND", "► VIEW MORE").
- Tidak ada footer konvensional (tidak ada baris copyright, blok alamat atau kolom tautan) di halaman mana pun. Satu-satunya elemen bawah persisten di seluruh situs: "FOLLOW US" dengan ikon Instagram/LinkedIn di kiri bawah dan kotak putih "For production and talent inquiries, please get in touch here. ► CONTACT" di kanan bawah.

## §6. URUTAN SECTION PER HALAMAN

- Homepage: TIDAK DAPAT DIAMATI (layar hitam) — hanya fakta dari teks halaman (lihat §7).
- /about/: hero foto → carousel "► ON SET" / "@aurelialab" (5 slide) → tiga paragraf terpusat → "Our Strengths" (01–03) → panel perusahaan → "Selected Clients" (grid 24 logo) → banner "Works" lebar penuh.
- /contact/: heading "Contact" → intro → satu form terpusat → tombol "► SEND".
- Halaman 404 (×3): header situs + elemen persisten → "404" besar → "Page Not Found" → copy → tombol "◄ TOP".

## §7. PER SECTION

### Homepage — HALAMAN CATATAN (tidak dapat diamati)

- Setiap screenshot adalah persegi hitam solid dengan hanya kursor mouse yang terlihat — saat load pertama, setelah satu reload, setelah menunggu, setelah scroll ke bawah (1 dan 3 layar), setelah End dan Home, dan lagi sekitar empat menit kemudian.
- Fakta terverifikasi dari teks halaman saja (bukan dari screenshot): judul "Aurelia Lab 64 Aurelia Lab | Tokyo-Based International Production Company"; teks header "CREATIVE PRODUCTION COMPANY＠TOKYO, JAPAN"; navigasi "TOP", "WORKS", "ARTISTS", "ABOUT" (tautan ke /, /works/, /artists/ — href dikonfirmasi dari inspeksi elemen — dan /about/); language switcher "JP / EN"; region utama berlabel "Works" yang berisi heading level-1 kosong; kiri bawah "FOLLOW US" dengan ikon Instagram dan LinkedIn; kotak kanan bawah "For production and talent inquiries, please get in touch here." dengan tautan "CONTACT" (ke /contact/).
- Dua gambar HTML dilaporkan ter-decode di homepage, tapi tidak ada yang terlihat di screenshot mana pun.
- Tidak bisa diverifikasi apakah area hitam itu video yang gagal render, frame video hitam, atau latar hitam yang disengaja — tidak ada loader, gambar atau teks yang pernah muncul, dan mendengarkan 10 detik tidak mendeteksi audio.
- Tidak ada headline hero, heading section, copy, statistik, harga, nama atau footer yang terlihat di homepage.
- ANOTASI: halaman ini WAJIB diganti seluruhnya begitu observasi live berhasil.

### /about/ — hero

- Foto hero (scene on-set gelap — kru di sekitar kamera dan monitor/laptop), label samping "► TOP" (kiri) dan "ABOUT" (kanan), heading "We Are A Global Creative Production Company", subheading "PRODUCTION / POST-PRODUCTION / ARTIST MANAGEMENT".

### /about/ — carousel "► ON SET" / "@aurelialab"

- Carousel foto dengan lima indikator dot (dot kedua aktif saat terlihat; slide yang ditampilkan adalah pria berbaju teal dengan rig kamera di depan dinding grafiti, dengan slide tetangga sebagian terlihat).
- Tombol slide berlabel Jepang "スライド1へ" sampai "スライド5へ" di teks halaman. Auto-advance TIDAK terkonfirmasi (dot tidak diklik, tidak teramati advance).

### /about/ — tiga paragraf intro (latar hampir hitam, terpusat)

- Perusahaan adalah "a Tokyo-based international production company" yang membuat "commercials, music videos, branded content, television, and film" dari "concept to final delivery".
- Prosesnya "borderless", bekerja "seamlessly across cultures, languages, and markets".
- Post-production in-house mencakup "editing, color grading, CGI/VFX, and sound design".

### /about/ — "Our Strengths"

- "01 Multilingual Team" — "Multilingual creators with strong communication and global perspective."
- "02 Talent Relations" — "Discreet and thoughtful collaboration with high-profile clients and talent."
- "03 Global Reach" — "International in approach, working seamlessly across local and global productions."

### /about/ — panel perusahaan (di atas foto studio)

- "COMPANY Aurelia Lab 64 Aurelia Lab Co.,Ltd."
- "ADDRESS Minami-Aoyama Queen Bldg. 6F/7F, 2-22-2 Minami-Aoyama, Minato-ku, Tokyo 107-0062, Japan"
- "PRESIDENT RYUTARO HORI"
- "ESTABLISHED 22/2/2023"
- "CAPITAL 10 million yen" (angka modal perusahaan, BUKAN harga)
- "EMAIL hello@aurelialab.example"
- "GROUP ACCORDER Inc." (tautan)

### /about/ — "Selected Clients" (grid 3 baris × 8 kolom, 24 logo)

- Baris 1: FENDI, Dior, G-SHOCK, SEIKO, G.H.Mumm, TALISKER, Google Pixel, BURGER KING
- Baris 2: Hilton, ORIENTAL HOTELS & RESORTS, STAR JEWELRY, MILAMORE, Glovo, PRIMA, PRINGLES, MINI
- Baris 3: CHRYSLER, MUSTANG, LANCIA, L'OFFICIEL, ELLE, HODINKEE, madame FIGARO Japan, pen

### /about/ — banner "Works" lebar penuh

- "Aurelia Lab" di atas "Works" besar, dengan tombol "► VIEW MORE", di atas foto sinematik.
- Foto banner BERUBAH antara dua screenshot berurutan yang diambil selisih detik (close-up wajah wanita dari samping, lalu koridor berlampu merah dengan orang ber-beanie oranye), sementara heading "Works" dan tombol "VIEW MORE" tetap sama — ini mengindikasikan citra/video yang berubah di banner itu, tapi mekanisme dan timing tidak ditetapkan.
- Scroll lebih lanjut tidak menunjukkan konten lagi.

### /contact/ — form

- Heading "Contact"; intro "For production inquiries and artist bookings, please contact us here. We also accept production-only requests."
- Satu form terpusat (tidak diisi atau dikirim): "Name *", "Company *", "Subject *" (dropdown: "Please select", "Film / Video Production", "Post-Production", "Artist Booking", "Production Services Only", "Other"), "Artist" (dropdown: "Please select", "Ryutaro Hori", "Sam Woolf", "Kris Turner", "Pedro B. Abreu", "Nick Peterson", "Rhaymond Recentes", "Greg Köfer"), "Email", "TEL", "Consultation Details *" (area teks besar), lalu "Please read the Privacy Policy, and after agreeing to it, click the SEND button." dan tombol hitam "► SEND".
- Scroll melewatinya tidak menunjukkan konten lebih lanjut.

### Halaman 404 (×3: /pricing, /blog, /careers)

- Latar abu-abu pucat, header situs dan elemen persisten "FOLLOW US" / kotak kontak, "404" sangat besar, heading "Page Not Found", copy "The page you are looking for could not be found." / "It may have been moved or deleted.", dan tombol hitam "◄ TOP".

## §8. KOMPONEN & INTERAKSI

- Carousel "ON SET" di /about/: 5 slide + 5 indikator dot; slide 2 terlihat setelah scrolling; auto-advance tidak terkonfirmasi; dot tidak dioperasikan.
- Banner "Works" di /about/: foto berubah antar screenshot (mekanisme dan timing tidak ditetapkan) — replika pakai panel berlabel + animasi CSS yang mengganti label foto, BUKAN tag video.
- Form kontak: field dan dropdown sebagaimana terlihat; tidak diisi atau dikirim saat observasi.
- Tidak ada loader yang terlihat di halaman mana pun.
- Tidak ada video autoplay yang terverifikasi — homepage tetap hitam tanpa suara dalam mendengarkan 10 detik, jadi tidak bisa dikonfirmasi video bermain; tidak ada kontrol video atau gambar bergerak yang terlihat di mana pun.
- Efek hover: tidak dites.
- Di satu posisi scroll About, teks header putih nyaris tidak terbaca di atas latar abu-abu pucat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / spinner | Page load | TIDAK ADA loader atau teks spinner yang terlihat di halaman mana pun | tidak tercatat | TIDAK ada |
| 2 | Video autoplay (homepage) | Page load | Homepage tetap hitam tanpa suara dalam mendengarkan 10 detik — tidak bisa dikonfirmasi video bermain; tidak ada kontrol video atau gambar bergerak yang terlihat di mana pun | 0 `<video>` di HTML mentah (terverifikasi) | BELUM terverifikasi |
| 3 | Carousel ON SET (About) | Scroll / dot | Carousel 5 slide + 5 indikator dot; slide 2 terlihat setelah scrolling; auto-advance tidak terkonfirmasi, dot tidak diklik | 800ms cubic-bezier(0.215, 0.61, 0.355, 1) (opacity slide; dot 500ms, bar 100ms linear) | BELUM terverifikasi |
| 4 | Perubahan foto banner Works (About) | Otomatis | Foto banner berubah antara dua screenshot berurutan selisih detik (wajah wanita, lalu koridor berlampu merah) sementara heading dan tombol tetap — perubahan teramati, mekanisme dan timing tidak ditetapkan | tidak tercatat | Terverifikasi |
| 5 | Animasi scroll | Scroll | Konten sekadar muncul saat di-scroll di About dan Contact; tidak ada animasi scroll yang ditiming atau diamati secara spesifik | tidak tercatat | BELUM terverifikasi |
| 6 | Efek hover | Hover | Hover tidak dites saat observasi | 400ms cubic-bezier(0.65, 0, 0.35, 1) (tombol .c-button-decorate, stagger per huruf 0–460ms) | BELUM terverifikasi |
| 7 | Blank / hitam homepage | Page load | Viewport hitam solid di semua screenshot (load pertama, reload, tunggu, scroll, End/Home, 4 menit kemudian) tanpa loader/teks/gambar/audio; penyebab tidak ditetapkan | tidak tercatat | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 5 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Form kontak: Name → Company → Subject (dropdown) → Artist (dropdown) → Email → TEL → Consultation Details → baca Privacy Policy → klik "► SEND". Form tidak diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, tarif atau angka uang lain selain "10 million yen" (modal perusahaan di /about/).
- Tidak ada dialog cookie di halaman mana pun.
- Tidak ada footer konvensional (tidak ada baris copyright, blok alamat atau kolom tautan).
- Tidak ada loader yang terlihat di halaman mana pun.
- Tidak ada video autoplay yang terverifikasi.

## §12. YANG BELUM PASTI

- HOMEPAGE WAJIB diganti seluruhnya begitu observasi live berhasil — hero, thumbnail works, section atau footer tidak bisa dilihat atau diverifikasi di browser ini.
- Apakah area hitam homepage itu video yang gagal render, frame video hitam, atau latar hitam yang disengaja — tidak dapat ditetapkan.
- Mekanisme dan timing perubahan foto banner "Works" di /about/ tidak ditetapkan.
- Auto-advance carousel "ON SET" tidak terkonfirmasi.
- Tujuan tautan tidak diklik: TOP, WORKS, ARTISTS, ABOUT, JP/EN, Instagram, LinkedIn, kotak CONTACT, "VIEW MORE", "TOP" di halaman 404, "Privacy Policy", "ACCORDER Inc." — tujuannya tidak diikuti kecuali di mana inspeksi elemen memberikan href nav homepage (/works/, /artists/, /about/, /contact/).
- Konten yang dilaporkan dari teks halaman (paragraf About lengkap, opsi dropdown Contact, wording 404) dibedakan dari yang terbaca di screenshot.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
