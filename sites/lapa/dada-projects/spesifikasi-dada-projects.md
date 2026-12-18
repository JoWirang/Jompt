# Spesifikasi — Velora 83 (velora83.example)

## §1 Identitas situs
- Nama: Velora 83
- URL: https://velora83.example
- Sumber daftar: Lapa, fase 2, #730
- Tanggal observasi: 28 November 2026 (observasi visual langsung oleh Agot via browser; inspeksi terminal 28 November 2026)

## §2 Ringkasan
Velora 83 adalah studio 3D motion design yang dipimpin perempuan, membangun masa depan alternatif untuk desain 3D dengan teknologi baru — animasi unik yang menantang konvensi dan membayangkan realitas spekulatif; kolaborasi, eksperimen, dan inklusivitas menjadi inti kerja internasionalnya di bidang komersial, budaya, fashion, teknologi, dan lifestyle. Homepage sangat minimal: hero fullscreen gambar blur multicolour dengan teks besar "Velora 83" (gambar, bukan H1), intro, daftar SPECIALITIES dan SELECTED CLIENTS, lalu 19 kartu proyek. Tidak ada header konvensional, tidak ada nav, tidak ada footer, tidak ada harga, tidak ada cookie dialog, tidak ada loader. Satu-satunya elemen header persisten adalah tombol bundar putih "•••" di kanan atas. Kelima sub-page yang diminta semuanya halaman 404 polos yang identik.

## §3 Struktur halaman
- Header: tidak ada bar header, teks logo, nav link, atau tombol header konvensional. Satu-satunya elemen persisten adalah tombol bundar putih di kanan atas berisi tiga titik ("•••", tanpa nama di konten halaman), terlihat di setiap tampilan scroll sehingga tampak fixed/sticky. Menunya tidak dibuka, jadi tidak ada nav link yang terlihat.
- Hero: fullscreen, gambar multicolour yang sangat blur dengan teks serif hitam besar "Velora 83" di tengah. Teks besar itu adalah gambar (alt "Velora 83"), bukan H1. Tidak ada tagline hero dan tidak ada tombol hero.
- Intro: ringkasan copy (lihat §2) + "Email us at hello@velora83.example" + tautan "EMAIL", "INSTAGRAM", "VIMEO", "LINKEDIN".
- "SPECIALITIES" (H3): "3D Design, Animation, Creative Direction, Production, New Media, Research, Graphic Design, Branding, Digital Design, AR, VR, Mixed Reality, Motion Design, and Digital Fashion".
- "SELECTED CLIENTS" (H3): "Swatch, Patek Philippe, Vogue, Nike, Levi's, Rimowa, Glossier, Away, Google, Huawei, Meta, On Running, H&M, Netflix, Spotify, Aesop, The North Face, Loewe".
- Proyek — 19 kartu, urutan: "SWATCH SCUBAQUA 2026", "ON RUNNING THE RUNNING EVENT", "PATEK PHILIPPE PHILOSOPHIES", "21ST EUROPE MADE IN EUROPE", "GOOGLE DEEPMIND VISUALISING AI - AI FOR SUSTAINABILITY", "GLOSSIER HOLIDAY CAMPAIGN", "RIMOWA AN ALPHABET", "SWATCH SCUBAQUA 2025", "NIKE HER RISE", "GOOGLE DEEPMIND VISUALISING AI - WEATHER FORECASTING", "LEVI'S LINEN + DENIM", "AWAY REDESIGNED", "HARVARD GSD & MODEM WINDOWLESS CAR", "PROWL X M4 PEEL HEMP CHAIR", "AWAY INTERNET CANDY", "Velora 83 X LAETITIA DUMEZ FATA MORGANA", "121FESTIVAL TEASER", "CALVIN KLEIN AW2021 MOOD FILM", "PITCH MUSIC & ARTS TEASER".
- Detail proyek (H3) yang tercatat: "SWATCH SCUBAQUA 2026 Client: Swatch Sector: Fashion, Tech Services: 3D Design, Animation, Sound, Production, Creative Direction, Styling, Photography Year: 2026"; "ON RUNNING THE RUNNING EVENT Client: On Running Sector: Fashion, Tech Services: 3D Design, Animation, Production, Creative Direction, Sound Design, Set Design, Photography Year: 2025"; "PATEK PHILIPPE PHILOSOPHIES Client: Patek Philippe Sector: Fashion Services: 3D Design, Animation, Sound, Production, Creative Direction, Photography Year: 2024"; "NIKE HER RISE Client: Nike Sector: Fashion, Tech Services: 3D Design, Animation, Production, Creative Direction Year: 2025"; "PITCH MUSIC & ARTS TEASER Client: Pitch Music & Arts Festival Sector: Culture Services: 3D Design, Animation, Production, Creative Direction, Photography Year: 2020". Detail 14 proyek lainnya tidak tercatat dalam observasi — tidak dikarang.
- Tombol "SHOW MORE" terlihat setelah proyek ke-10 ("GOOGLE DEEPMIND VISUALISING AI - WEATHER FORECASTING"); sembilan proyek selanjutnya muncul saat scroll berlanjut, total 19.
- Setiap kartu proyek adalah tautan; ikon bundar kecil "+" dan play ("▶") serta ikon expand di tengah terlihat pada gambar proyek.
- Footer: TIDAK ADA. Tidak ada teks footer, tautan, copyright, atau blok kontak di tampilan mana pun. Setelah proyek terakhir, scroll lanjutan tidak menghasilkan pergerakan.
- Harga: tidak ada. Tidak ada harga, angka, atau mata uang di homepage.
- Cookie dialog: tidak ada. Tidak ada banner atau teks cookie di tampilan mana pun.
- Loader: tidak ada. Tidak ada teks loader atau spinner. Pemeriksaan gambar browser melaporkan 1 gambar HTML pending saat load pertama dan satu gambar pending saat scroll, tetapi 0 gambar tidak tersedia.
- Video: tidak ada video player atau elemen video yang terlihat, dan tidak ada video yang teramati diputar. Simbol play bundar terlihat pada beberapa gambar proyek (mis. Calvin Klein dan Google DeepMind), dan elemen ikon play tercantum di konten halaman untuk beberapa kartu proyek.
- Gambar: gambar proyek di bawah kartu yang sedang fokus tampak sangat blur dan menajam saat di-scroll ke fokus; gambar hero juga tampak blur. Dicatat sebagai terlihat, bukan kegagalan.

## §4 Halaman tujuan
Kelima sub-page dibuka via URL langsung, dibaca di atas saja, dan masing-masing tetap di URL yang diminta dengan halaman putih polos yang identik: title "404: This page could not be found", H1 "404", H2 "This page could not be found.", dan teks tengah "404 | This page could not be found." Tidak ada header, logo, nav, footer, tombol, tautan, harga, cookie dialog, loader, atau video di halaman mana pun.
- /pricing — https://velora83.example
- /about — https://velora83.example
- /blog — https://velora83.example
- /contact — https://velora83.example
- /careers — https://velora83.example

## §5 Warna
- Latar putih; teks hitam; abu-abu terang #e5e7eb (garis), #9ca3af (teks sekunder). Warna lain di CSS sebagian besar variabel; hero multicolour (gradasi abu-abu di replica sebagai panel).

## §6 Tipografi
- Font: Diatype (sans), Romie (serif — teks hero besar).
- Ukuran teks di CSS: 1.5rem (2×), 1.25rem (2×), .875rem, 16px, 3.8vw, 3vw, 1rem, 1.125rem.

## §7 Layout
- Hero fullscreen 100vh; konten terpusat max-width ~1100px; kartu proyek full-width dengan strip judul putih di antara gambar; breakpoint min-width: 640/768/1024/1280/1536px.

## §8 Animasi & interaksi
### §8A Durasi & easing (terverifikasi terminal — lihat prompt-final § "INSPEKSI TERMINAL")
| No | Elemen | Durasi | Easing | Status |
| 1 | Gambar hero/proyek blur lalu tajam saat scroll | gambar pending teramati di browser (hero + gambar proyek blur lalu tajam saat scroll); durasi tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 2 | Tombol "•••" fixed/sticky kanan atas | tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 3 | Transisi hover (kartu proyek) | transition-duration .15s (2×), .3s, .2s, 1s, .5s di CSS; duration class 100/200/300/500ms di CSS | cubic-bezier(.4,0,.2,1) (2×) | Terverifikasi |
| 4 | Animasi pulse | animation pulse 2s cubic-bezier(.4,0,.6,1) infinite di CSS | cubic-bezier(.4,0,.6,1) | Terverifikasi |
| 5 | Transisi background | transition background 1s di CSS | tidak tercatat | Belum terverifikasi |
| 6 | Pemuatan gambar proyek (pending) | 1 pending HTML image saat load pertama teramati di browser; durasi tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 7 | Loader | 0 elemen loader di HTML mentah (1× "loader" hanya di data Next.js "scriptLoader"); tidak ada loader teramati di browser | tidak tercatat | Tidak terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati | tidak tercatat | Tidak terverifikasi |
| 9 | Tombol "SHOW MORE" | tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 10 | Ikon play pada gambar proyek | tidak ada elemen video di HTML mentah (0 &lt;video&gt;); tidak ada video teramati | tidak tercatat | Tidak terverifikasi |

Hitungan §8A: 10 baris — 2 Terverifikasi (V), 1 Belum terverifikasi (B), 7 Tidak terverifikasi (X). Sel terisi: 10 dari 20.

## §9 Media
- 0 &lt;video&gt; di HTML mentah; tidak ada video player teramati. Tidak ada &lt;img&gt; di build; tidak ada &lt;video&gt; di build; tidak ada inline &lt;script&gt;.

## §10 Aksesibilitas & perilaku
- prefers-reduced-motion: 0 aturan di CSS.
- Tombol "•••" menunya tidak dibuka saat observasi; di replica tombol hanya mengganti label.

## §11 Harga
- Tidak ada harga di situs ini.

## §12 Catatan & perbedaan
- H1 mentah vs observasi: HTML mentah berisi 2× H1 tersembunyi (class="hidden", teks "Velora 83"), sedangkan observasi browser tidak melihat H1 sama sekali. Build mengikuti observasi browser: homepage TIDAK punya H1.
- Homepage TIDAK punya footer — replica juga tidak punya footer.
- Detail 14 dari 19 proyek tidak tercatat dalam observasi — ditampilkan hanya judul + catatan "Project detail not recorded in the observation", tidak dikarang.
- Tidak ada literal "USD" di situs ini.
