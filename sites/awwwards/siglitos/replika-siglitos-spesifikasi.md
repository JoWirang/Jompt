# SPESIFIKASI REPLIKA — Vespera Systems

- URL: https://vesperasystems.example
- Jenis situs: brand es loli / ice pop (situs brand satu halaman + halaman About)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Vespera Systems
- URL: https://vesperasystems.example
- Jenis situs: situs brand es loli — homepage satu halaman dengan hero pinned layar penuh + halaman About (versi Inggris)
- Tanggal observasi: 26 Nov 2026 20:50–21:03 +03 — observasi visual live desktop oleh Agot sendiri via browser; homepage di-reload dua kali
- Judul halaman: "Vespera Systems | Polos flash que despiertan la imaginación"

## §2. PETA SITUS

Situs dengan halaman: homepage; /about redirect ke /en/about/ (termuat); /pricing, /blog, /contact, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (hero pinned layar penuh) |
| Pricing | /pricing | 404 (judul "Página no encontrada - Vespera Systems", heading "404" / "PÁGINA NO ENCONTRADA", tautan "Volver al inicio") |
| About | /about | Redirect ke https://vesperasystems.example dan termuat (judul "About us | Quiénes somos", heading "THE POWER OF DOING NOTHING") |
| Blog | /blog | 404 (halaman 404 yang sama seperti /pricing) |
| Contact | /contact | 404 (halaman 404 yang sama) |
| Careers | /careers | 404 (halaman 404 yang sama) |

Catatan peta situs:

- Tidak ada kode status HTTP yang ditampilkan browser; "404" di sini adalah heading/judul halaman sendiri, bukan kode jaringan.
- Halaman 404 memakai ilustrasi gurun langit mint / kuning pucat dengan kaktus dan awan, dengan karakter kecil berbeda yang terlihat pada tiap pemuatan.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Kuning terang | #FFD400 | Latar/header hero |
| Merah | #E30613 | Kolam hero |
| Hitam | #111111 | Teks dan tombol pill |
| Pink | #FF6FA5 | Karakter 3D |
| Hijau | #3DBB6B | Karakter 3D |
| Biru | #3D8BFF | Karakter 3D |
| Oranye | #FF7A1A | Karakter 3D |
| Mint / kuning pucat | #D8F5E3 / #FFF3B0 | Ilustrasi gurun halaman 404 |

## §4. TIPOGRAFI

- Tipografi display besar membulat dengan outline hitam.
- Teks isi sans-serif.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header atas sticky, hero pinned layar penuh, kartu membulat, tipografi display besar membulat, outline hitam.
- Citra kartun playful (kolam, es loli, wajah, kaktus di halaman 404) dan ikon bintang di halaman About.
- Tidak ada daftar harga atau grid toko yang terlihat di homepage.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dalam urutan DOM; section di bawah hero tidak terlihat secara visual — lihat §12):

1. Header sticky: "Nosotros", "Contacto", "Jugar", tombol bahasa "ES", "Comprar", logo "Vespera Systems"
2. Hero layar penuh: scene kuning terang dengan kolam merah, karakter kartun 3D, teks "POLOS FLASH QUE DESPIERTAN LA IMAGINACIÓN", "DESCUBRE LOS SABORES", "Ver cómo se juega"; kartu intro kanan bawah "01 / 03", "¿QUÉ ES UN VESPERITO?", tombol panah next
3. "Hola!" dengan enam karakter: "EL GOLOSO", "EL INQUIETO", "EL DULCE", "EL ÁCIDO", "EL CHISPA", "EL MEDIADOR" (masing-masing dengan deskripsi singkat), lalu "Comprar"
4. Panel nutrisi "Limón"
5. "SUS PODERES": enam rasa, masing-masing lima kekuatan; lalu "LIBERA SUS PODERES" dan tombol "Ver todos los sabores"
6. Footer: "2026 © Vespera Systems. Propiedad de.", "QRB", "Legal", "Cookies", "Privacidad", "Diseño y desarrollo por", "zumo"
7. Cookie banner bawah sepanjang waktu: "Aceptar todas", "Rechazar todas", "Personalizar" (tidak diklik)

Halaman /en/about/:

1. Nav "About us", "Contact", "Game", "Shop"; heading "THE POWER OF DOING NOTHING"; section "Our values" dan "FAQ" (termasuk "How many flavours do Vespera Systems come in?" dengan jawaban berawal "Six. Lime, lemon, cherry, orange, strawberry and cola."); tombol "Play"

Halaman 404 (/pricing, /blog, /contact, /careers — sama):

1. "404" / "PÁGINA NO ENCONTRADA", tautan "Volver al inicio", ilustrasi gurun

## §7. PER SECTION

- Header: "Nosotros", "Contacto", "Jugar", tombol bahasa "ES", "Comprar", dan logo "Vespera Systems".
- Hero: scene kuning terang layar penuh dengan kolam merah, karakter kartun 3D, dan teks kuning besar "POLOS FLASH QUE DESPIERTAN LA IMAGINACIÓN", plus "DESCUBRE LOS SABORES" dan "Ver cómo se juega". Kartu intro di kanan bawah bertuliskan "01 / 03" dengan heading "¿QUÉ ES UN VESPERITO?" dan tombol panah next; mengkliknya memajukannya ke "02 / 03". Isi kartu 02 / 03 tidak terekam.
- "Hola!": enam karakter — "EL GOLOSO", "EL INQUIETO", "EL DULCE", "EL ÁCIDO", "EL CHISPA", "EL MEDIADOR" — masing-masing dengan deskripsi singkat (diringkas dalam observasi, tidak disalin verbatim), lalu "Comprar".
- Panel nutrisi "Limón": "Sabor", "Limón", "Contenido", "80ml", "Energía", "72 kJ / 17 kcal", "Grasas", "0 g", "Grasas: saturadas", "0 g", "Hidratos de carbono", "4,0 g", "Hidratos de carbono: azúcares", "4,0 g", "Proteínas", "0 g", "Sal", "0,1 g".
- "SUS PODERES": enam rasa, masing-masing lima kekuatan — cherry ("Saborito", "Magnetón", "Alfombrator", "Camuflash", "Procraspin"), cola ("Rebotador", "Acelerante", "Cosquilloso", "Pasarelator", "Molestador"), strawberry ("Pandamode", "Gigantizador", "Blurbotrón", "Tirulín", "Profeprofe"), lime ("Risatrón", "Cringeback", "Seabreltelón", "Invisiblix", "Mocosín"), lemon ("Idiotizador", "Timeroll", "Ninjabomb", "Karaokey", "Semanator") dan orange ("Chillmax", "Mochimoco", "Transponedor", "Origamix", "Duplicador") — diikuti "LIBERA SUS PODERES" dan tombol "Ver todos los sabores".
- Footer: "2026 © Vespera Systems. Propiedad de.", "QRB", "Legal", "Cookies", "Privacidad", "Diseño y desarrollo por", "zumo".
- Cookie banner: terlihat di bawah sepanjang waktu ("Aceptar todas", "Rechazar todas", "Personalizar") dan tidak diklik.
- Halaman /en/about/: judul "About us | Quiénes somos", heading "THE POWER OF DOING NOTHING", nav "About us", "Contact", "Game", "Shop", section "Our values" dan "FAQ", termasuk "How many flavours do Vespera Systems come in?" dengan jawaban berawal "Six. Lime, lemon, cherry, orange, strawberry and cola." Tombol "Play" ada di halaman ini.
- Halaman 404: judul "Página no encontrada - Vespera Systems", heading "404" / "PÁGINA NO ENCONTRADA", tautan "Volver al inicio"; ilustrasi gurun langit mint / kuning pucat dengan kaktus dan awan, karakter kecil berbeda pada tiap pemuatan.
- Harga/uang: TIDAK ada. Tidak ada harga, simbol mata uang, atau angka mata uang yang terlihat di mana pun di homepage atau halaman 404. Satu-satunya angka adalah nilai nutrisi di atas ("80ml", "72 kJ / 17 kcal", "4,0 g", "0 g", "0,1 g") dan hitungan ("01 / 03", enam rasa, "2026").

## §8. KOMPONEN & INTERAKSI

- Loader kuning dengan logo "Vespera Systems" dan progress bar tipis pada pemuatan pertama dan setelah tiap reload; loader hilang setelah menunggu (durasi tidak tercatat).
- Hero adalah scene 3D dengan karakter di kolam; mengklik panah next kartu intro memajukan kartu dari "01 / 03" ke "02 / 03".
- Tidak ada video atau video autoplay yang terlihat di homepage, dan tidak ada fallback video yang dibutuhkan.
- Halaman About memiliki tombol "Play", yang tidak diklik, jadi apakah tombol itu memutar video tidak terverifikasi.
- Durasi tidak ditiming ("tidak tercatat").

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader kuning dengan logo "Vespera Systems" dan progress bar tipis | Page load | Loader kuning tampil pada pemuatan pertama dan setelah tiap reload, lalu hilang setelah menunggu — di replika diganti loader berlabel (durasi tidak tercatat) | tidak tercatat | V |
| 2 | Kartu intro "01 / 03" maju ke "02 / 03" saat panah next diklik | Klik | Mengklik panah next pada kartu intro memajukan kartu dari "01 / 03" ke "02 / 03" | 600ms cubic-bezier(0,0.57,0.53,1) (card-inner, --transition-normal) | V |
| 3 | Animasi scene 3D hero | Page load | Hero adalah scene 3D dengan karakter di kolam; apakah scene beranimasi tidak terverifikasi | tidak tercatat | B |
| 4 | Klik "Comprar" / "Shop" | Klik | "Comprar" / "Shop" tidak diklik/diuji | tidak tercatat | B |
| 5 | Klik "Nosotros" / "Contacto" / "Jugar" | Klik | "Nosotros", "Contacto", "Jugar" / "Game" tidak diklik/diuji | tidak tercatat | B |
| 6 | Pemilih bahasa "ES" | Klik | Pemilih bahasa "ES" tidak diklik/diuji | tidak tercatat | B |
| 7 | "Ver todos los sabores" | Klik | "Ver todos los sabores" tidak diklik/diuji | tidak tercatat | B |
| 8 | Kartu rasa/kekuatan | Klik | Kartu rasa/kekuatan mana pun tidak diklik/diuji | tidak tercatat | B |
| 9 | Tombol "Play" di halaman About | Klik | Tombol "Play" di halaman About tidak diklik; apakah tombol itu memutar video tidak terverifikasi | tidak tercatat | B |
| 10 | Tombol cookie banner | Klik | Tombol cookie ("Aceptar todas" / "Rechazar todas" / "Personalizar") tidak diklik/diuji | 200ms ease (tombol .kncc-btn) | B |
| 11 | Tautan footer | Klik | Tautan footer "QRB", "Legal", "Cookies", "Privacidad", "zumo" tidak diklik/diuji | tidak tercatat | B |
| 12 | Section di bawah hero (tampilan visual) | Scroll | Section homepage di bawah hero tidak bisa terlihat secara visual di viewport (hero pinned tetap terlihat); urutan dan kata-katanya berasal dari konten halaman | tidak tercatat | B |
| 13 | Durasi loader | Page load | Durasi loader persis tidak ditiming | tidak tercatat | B |
| 14 | Efek hover | Hover | Efek hover tidak terverifikasi | 200ms ease (tombol umum); 600ms cubic-bezier(0,0.57,0.53,1) (kartu intro, --transition-normal) | B |
| 15 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 16 | Video / autoplay di homepage | Page load | TIDAK ADA video atau video autoplay yang terlihat di homepage | tidak tercatat | X |
| 17 | Carousel | Page load | TIDAK ADA carousel yang terverifikasi | tidak tercatat | X |
| 18 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 19 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 13 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Alur tersirat: loader → hero pinned → kartu intro (panah next 01/03 → 02/03) → "Hola!" → panel nutrisi → "SUS PODERES" → footer.
- Alur lain: "Comprar" / "Shop", "Nosotros", "Contacto", "Jugar" / "Game", pemilih bahasa "ES" — tidak diklik/diuji.
- Tidak ada form atau transaksi yang diselesaikan saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada daftar harga atau grid toko di homepage.
- TIDAK ada video atau video autoplay di homepage.
- TIDAK ada carousel, marquee, atau pop-up yang terverifikasi.
- TIDAK ada halaman pricing, blog, contact, atau careers (semua 404).

## §12. YANG BELUM PASTI

- Section homepage di bawah hero tidak bisa terlihat secara visual di viewport: scroll berulang, PageDown, dan tombol End membuat hero pinned tetap terlihat, jadi urutan dan kata-kata section di bawah hero berasal dari konten halaman, bukan dari scrolling ke section itu secara visual.
- Isi kartu intro 02 / 03 tidak terekam.
- Deskripsi singkat keenam karakter ("Hola!") diringkas dalam observasi, tidak disalin verbatim.
- "Comprar" / "Shop", "Nosotros", "Contacto", "Jugar" / "Game", pemilih bahasa "ES", "Ver todos los sabores", kartu rasa/kekuatan mana pun, tombol "Play" di About, tombol cookie banner, dan tautan footer "QRB", "Legal", "Cookies", "Privacidad", "zumo" tidak diklik/dibuka/diuji.
- Apakah tombol "Play" di About memutar video tidak terverifikasi.
- Durasi loader persis tidak ditiming.
- Tidak ada harga yang ditemukan karena memang tidak ditampilkan, bukan karena halaman toko dibuka.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
