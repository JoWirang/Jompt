# SPESIFIKASI REPLIKA — Tomasz Novak

- URL: https://tomasznovak.example
- Jenis situs: portofolio desainer 3D — scene WebGL/a WebGL library layar penuh (a no-code builder)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Tomasz Novak
- URL: https://tomasznovak.example (domain telanjang resolve ke https://tomasznovak.example)
- Jenis situs: portofolio — satu scene WebGL/a WebGL library layar penuh dengan strip header tetap di atas dan strip footer tetap di bawah; bukan halaman panjang konvensional
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser; homepage di-reload dua kali, setiap reload kembali ke layar "Loading" dan gerbang entri suara yang sama
- Judul halaman: tidak terekam judul homepage secara terpisah

## §2. PETA SITUS

Situs dengan halaman: homepage (scene 3D), /about (termuat), /contact (termuat); /pricing, /blog, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (scene WebGL layar penuh; gerbang entri suara) |
| Pricing | /pricing | 404 ("404", "PAGE NOT FOUND", "GO BACK"; judul "404｜ページが見つかりません | Tomasz Novak") |
| About | /about | Termuat (judul "自己紹介｜Tomasz Novak トマシュ") |
| Blog | /blog | 404 (judul dan teks 404 yang sama seperti /pricing) |
| Contact | /contact | Termuat (judul "お問い合わせ｜Tomasz Novak トマシュ") |
| Careers | /careers | 404 (judul dan teks 404 yang sama) |

Catatan peta situs:

- Navigasi asli situs hanya CASES, ABOUT, dan contact; tidak ada halaman pricing, blog, atau careers.
- Tidak ada redirect ke URL lain pada halaman yang dicek (browser menampilkan halaman situs sendiri, bukan kode status numerik).
- Halaman /cases tidak dibuka/diuji.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar utama scene 3D |
| Krem/beige (tekstur kertas sobek) | #E8DCC8 | Tepi kertas sobek atas dan bawah |
| Merah | #E30613 | Karakter 3D dan garis bawah brush |
| Putih | #FFFFFF | Teks |
| Biru gelap | #0A1A3A | Latar halaman 404 |

## §4. TIPOGRAFI

- Logo "Tomasz Novak" dengan "トマシュ".
- Heading display bergaya brush-script ("Tomasz Novak" besar ber-outline).
- Label kecil bergaya monospace.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu kanvas layar penuh; strip header tetap di atas dan strip footer tetap di bawah.
- Citra proyek disajikan sebagai layar melayang di ruang 3D, bukan grid.
- Ikon terbatas pada ikon suara/speaker di gerbang entri dan panah scroll.

## §6. URUTAN SECTION PER HALAMAN

Homepage (scene tunggal, dari atas ke bawah):

1. Layar "Loading" (lalu gerbang entri suara)
2. Gerbang entri suara: "CLICK TO ENABLE SOUND" dengan "Enter with sound" / "Enter without sound"
3. Header tetap: logo "Tomasz Novak" + "トマシュ", nav "CASES" / "ABOUT" / "お問い合わせ", jam live "JP", "SOUND ON", tombol "MENU"
4. Hero: "Tomasz Novak" besar ber-outline, "トマシュ", "Creative Developer", "WEB DESIGN / NO-CODE / 3D", "SCROLL TO EXPLORE", karakter 3D merah di tengah, tepi kertas beige sobek atas dan bawah, label samping "Honors — SOTD 3x"
5. Cincin layar proyek melayang (muncul saat scroll / zoom-out): "HARBOUR CITY", "KODAMA", "AMBER ALLEY", "Sushi Sakura"
6. Strip footer tetap: "CONTACT", "©2025 Tomasz Novak", "FROM BRAZIL TO JAPAN", "hello@tomasznovak.example", "X — @TOMASZ_WEB", "INSTAGRAM — @TOMASZNOVAK.WEB", "HONORS — TOMASZ-NVK"

Halaman /about:

1. "About me", "自己紹介", "[01] ABOUT ME", "[02] WHAT I DO", "[03] RECOGNITION", "[04] PHILOSOPHY", "FROM BRAZIL TO JAPAN", nama "Paulo Marendes" (bagian bawah tidak di-scroll)

Halaman /contact:

1. "Contact", "お仕事募集中", "[MAIL] hello@tomasznovak.example", "[X] @TOMASZ_WEB", "[INSTAGRAM] @TOMASZNOVAK.WEB", "[HONORS] TOMASZ-NVK", "制作のご依頼はこちら"

Halaman 404 (/pricing, /blog, /careers — sama):

1. "404", "PAGE NOT FOUND", "GO BACK" (judul "404｜ページが見つかりません | Tomasz Novak")

## §7. PER SECTION

- Layar "Loading": layar "Loading" dengan garis bawah brush merah; setiap reload kembali ke layar ini.
- Gerbang entri suara: "CLICK TO ENABLE SOUND" dengan "Enter with sound" / "Enter without sound". Hanya "Enter without sound" yang dipakai untuk melihat situs.
- Header: logo "Tomasz Novak" dengan "トマシュ", nav "CASES" (/cases), "ABOUT" (/about), "お問い合わせ" (/contact), jam live bertuliskan "JP" (terlihat berdetak dari "02:54" ke "03:02"), dan "SOUND ON". Tombol "MENU" juga ada di header.
- Hero: "Tomasz Novak" besar ber-outline, "トマシュ", "Creative Developer", "WEB DESIGN / NO-CODE / 3D", "SCROLL TO EXPLORE", dan karakter 3D merah di tengah dengan latar hitam bertepi kertas beige sobek di atas dan bawah. Label samping: "Honors — SOTD 3x".
- Cincin layar proyek: scrolling tidak menampilkan section halaman baru; kamera zoom out dan karakter mengecil di dalam cincin layar proyek melayang, termasuk "HARBOUR CITY", "KODAMA", "AMBER ALLEY" dan "Sushi Sakura".
- Strip footer (terlihat sepanjang waktu): "CONTACT", "©2025 Tomasz Novak", "FROM BRAZIL TO JAPAN", "hello@tomasznovak.example", "X — @TOMASZ_WEB", "INSTAGRAM — @TOMASZNOVAK.WEB", "HONORS — TOMASZ-NVK".
- Halaman /about: "About me", "自己紹介", "[01] ABOUT ME", "[02] WHAT I DO", "[03] RECOGNITION", "[04] PHILOSOPHY", "FROM BRAZIL TO JAPAN" dan nama "Paulo Marendes".
- Halaman /contact: "Contact", "お仕事募集中", "[MAIL] hello@tomasznovak.example", "[X] @TOMASZ_WEB", "[INSTAGRAM] @TOMASZNOVAK.WEB", "[HONORS] TOMASZ-NVK" dan "制作のご依頼はこちら".
- Halaman 404: "404", "PAGE NOT FOUND", "GO BACK".
- Harga/uang: TIDAK ada. Tidak ada harga, jumlah, atau angka mata uang yang terlihat di mana pun di homepage, halaman About, halaman Contact, atau halaman 404.
- Tidak ada cookie banner yang muncul.

## §8. KOMPONEN & INTERAKSI

- Layar "Loading" dengan garis bawah brush merah tampil sebelum gerbang entri suara.
- Gerbang entri suara: suara bersifat opt-in; "Enter without sound" dipilih, jadi tidak ada audio yang terverifikasi.
- Scroll-driven zoom-out scene 3D dengan cincin layar proyek yang muncul.
- Jam live "JP" berdetak.
- Tidak ada elemen video atau video autoplay yang terlihat, dan tidak ada carousel yang terlihat.
- Durasi tidak ditiming ("tidak tercatat").

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Layar "Loading" dengan garis bawah brush merah | Page load | Layar "Loading" dengan garis bawah brush merah tampil sebelum gerbang entri suara — di replika diganti loader berlabel | tidak tercatat | V |
| 2 | Gerbang entri suara "CLICK TO ENABLE SOUND" | Page load | Gerbang menampilkan "CLICK TO ENABLE SOUND" dengan "Enter with sound" / "Enter without sound"; hanya "Enter without sound" yang dipakai saat observasi | tidak tercatat | V |
| 3 | Zoom-out scene 3D saat scroll | Scroll | Scrolling tidak menampilkan section halaman baru; kamera zoom out dan karakter mengecil di dalam cincin layar proyek melayang ("HARBOUR CITY", "KODAMA", "AMBER ALLEY", "Sushi Sakura") — di replika diganti section bertumpuk dengan transisi scroll | tidak tercatat | V |
| 4 | Jam live "JP" berdetak | Page load | Jam live "JP" di header terlihat berdetak dari "02:54" ke "03:02" — di replika diganti jam live sederhana (zona Asia/Tokyo) | tidak tercatat | V |
| 5 | Klik tombol "MENU" | Klik | Tombol "MENU" tidak diklik/diuji; isi overlay menu tidak diketahui | tidak tercatat | B |
| 6 | Halaman /cases dan layar proyek melayang individual | Klik | Halaman /cases dan layar proyek melayang individual tidak dibuka/diuji | tidak tercatat | B |
| 7 | Tautan sosial/eksternal dan alamat email | Klik | Tautan "X", "INSTAGRAM", "HONORS" dan alamat email tidak diklik/diuji | tidak tercatat | B |
| 8 | Mode "Enter with sound" | Klik | Mode "Enter with sound" tidak diuji; tidak ada audio yang terverifikasi | tidak tercatat | B |
| 9 | Form kontak | Klik | Form kontak hanya terlihat, tidak pernah diisi atau dikirim | tidak tercatat | B |
| 10 | Efek hover | Hover | Efek hover tidak diuji secara sistematis | 0.2s (color, tautan .about_link) / 0.3s (opacity, .case_nav-item; all, .btn-stop-motion) | B |
| 11 | Bagian bawah halaman About | Scroll | Bagian bawah halaman About tidak di-scroll | tidak tercatat | B |
| 12 | Teks kecil di layar proyek melayang yang jauh | Scroll | Beberapa teks kecil di layar proyek melayang yang jauh tidak bisa dibaca jelas | tidak tercatat | B |
| 13 | Durasi layar "Loading" | Page load | Durasi layar "Loading" tidak ditiming | tidak tercatat | B |
| 14 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 15 | Video / autoplay | Page load | TIDAK ADA elemen video atau video autoplay yang terlihat | tidak tercatat | X |
| 16 | Carousel | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | X |
| 17 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 18 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 10 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Alur tersirat: "Loading" → gerbang entri suara → "Enter without sound" → scene 3D → scroll (zoom-out, cincin layar proyek).
- Alur lain: nav "CASES" / "ABOUT" / "お問い合わせ" — halaman /cases tidak dibuka/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada section bertumpuk konvensional atau footer terpisah; tidak ada halaman pricing, blog, atau careers.
- TIDAK ada harga, jumlah, atau angka mata uang.
- TIDAK ada elemen video, video autoplay, carousel, marquee, atau pop-up yang terverifikasi.
- TIDAK ada cookie banner.

## §12. YANG BELUM PASTI

- Tombol/overlay "MENU", halaman /cases dan layar proyek melayang individual, tautan sosial/eksternal ("X", "INSTAGRAM", "HONORS") dan alamat email, mode "Enter with sound", form kontak, dan efek hover tidak diklik/dibuka/diuji.
- Bagian bawah halaman About tidak di-scroll.
- Beberapa teks kecil di layar proyek melayang yang jauh tidak bisa dibaca jelas.
- Tab dibiarkan di layar loading homepage pada akhir observasi.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
