# SPESIFIKASI REPLIKA — Sightline Plus

- URL: https://sightlineplus.example
- JENIS SITUS: Galeri seni kontemporer internasional (pameran, berita, film, lokasi)
- Tanggal observasi: 27 Nov 2026 (10:52–10:55 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Sightline Plus
- URL: https://sightlineplus.example (tanpa redirect; trailing slash)
- Judul tab homepage: "Sightline Plus - International Contemporary Art Gallery | Sightline Plus"
- Bahasa: Inggris.
- Jenis: situs galeri seni kontemporer internasional — pameran, berita, film, lokasi (Johannesburg, Cape Town, London, New York, Cheetah Plains).

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 bermerek (satu 404 bersama dengan /blog dan /careers).
- /about — LOADS (H1 NONE — headline "Sightline Plus" / "Est. 1966" sebagai teks BUKAN h1).
- /blog — 404 bermerek (satu 404 bersama).
- /contact — LOADS (H1 "CONTACT").
- /careers — 404 bermerek (satu 404 bersama). Konsisten dengan catatan /contact bahwa galeri tidak menerima lamaran yang tidak diminta.
- Navigasi header: kiri tombol "News Feed"; tengah wordmark "Sightline Plus"; kanan pemilih mata uang "GBP £" + 3 tombol ikon (cart/basket, enquiry-list/document, account/person) + "Menu". Semua TIDAK diklik.

## §3. DESAIN GLOBAL

- Latar: putih untuk konten; hitam untuk loader; abu-abu untuk panel banner; footer putih dengan kartu lokasi.
- Teks: hitam di atas putih; putih di atas foto hero; huruf kapital berjarak untuk heading section ("EXHIBITIONS").
- Font: sans-serif untuk headline hero baris pertama; serif untuk baris kedua hero dan heading 404.
- Layout: full-bleed untuk hero; konten tengah; kartu lokasi footer masing-masing setinggi kira-kira satu viewport.
- Halaman sedikit LEBIH LEBAR dari viewport (scrollbar horizontal tipis terlihat) — catat, jangan "perbaiki" diam-diam.

## §4. HEADER / NAVIGASI / LOADER / COOKIE

- Loader: saat load pertama, layar hitam full-screen — "Sightline Plus" putih di tengah atas + counter digit 3 kolom berputar 0–9 di tengah bawah (nilai seperti "0 9 9" terlihat). Loader masih tampil di dua tampilan pertama dan hilang setelah ~10 detik tunggu. Durasi pasti TIDAK ditiming. Setelah reload, loader muncul lagi dengan bentuk yang sama.
- Header (putih/transparan, satu bar atas): kiri "News Feed"; tengah wordmark "Sightline Plus"; kanan pemilih mata uang "GBP £" (panah dropdown) + 3 ikon + "Menu".
- Pemilih mata uang: opsi di page data "£ GBP British Pound", "€ EUR Euro", "$ US dollar" (literal situs "USD" ditulis deskriptif "US dollar" di build), "R ZAR South African Rand" — TIDAK dibuka/diklik. Pada beberapa load, kontrol sempat berbunyi "Loading..." bukan "GBP £".
- Perilaku header: terlihat di atas saat tiba; HILANG setelah scroll ke bawah sekitar 0,7 layar dan tetap absen di sebagian besar halaman; terlihat lagi di tampilan paling bawah. Aturan hide/show TIDAK terukur — jangan klaim aturan pastinya.
- Cookie dialog: kartu putih tetap di kanan bawah di SEMUA halaman — "We use cookies to ensure that you have the best experience on our website. View our Cookie Policy." + tombol "Settings", "Decline All", "Accept All" (hitam solid). TIDAK diklik. TIDAK memblokir scroll, tapi menutupi pojok kanan bawah (mis. sebagian "Scroll Down" di hero dan tepi kanan footer). Panel settings (Essential "Always Active"; checkbox Analytics; checkbox Marketing) TIDAK dibuka.
- TIDAK ADA pop-up lain.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — foto interior galeri full-screen (pengunjung di depan karya besar dengan bentuk hijau tebal). Headline terlihat (BUKAN h1 — elemen h1 ada tapi TANPA teks aksesibel): "Beyond the Centre" (sans-serif, baris pertama) / "Innovating since 1966" (serif, baris kedua). Dua tombol di tengah bawah: "Collect Art Online" (putih solid) dan "Current Exhibitions" (outline/transparan). Paragraf pengantar (diringkas — teks lengkap TERPOTONG): galeri menyediakan platform untuk suara-suara orisinal dan pelopor sejak 1966, dengan ruang di Johannesburg, Cape Town, London dan New York. Kartu kiri bawah: "60th Anniversary Timeline" / "Tracing six decades of Sightline Plus…" / "View" + logo hijau "60 ANNIVERSARY". Kanan bawah: "Scroll Down" (sebagian tertutup cookie banner).
2. EXHIBITIONS — heading kapital berjarak + paragraf pengantar (diringkas). Kartu: Cape Town "20 Sep 2026 — 07 Nov 2026" / "To See the World Anew" / "Rory Emmett"; Johannesburg "04 Nov 2026 — 16 Jan 2027" / "The Space We Carry"; kartu London "18 Oct 2026 — 22 Nov 2026" — judul TIDAK terbaca penuh, JANGAN dikarang.
3. Banner "Sightline Plus at 60" — panel abu-abu besar "Sightline Plus at 60 | How to Live Together" + tombol "Explore Now". Saat mencapainya, halaman lebih dulu menampilkan celah putih kosong yang besar sebelum panel muncul.
4. Sightline Plus Screenings — "William Kentridge Drawings for Projection" / "14—18 Dec 2026" + kontrol "View Programme".
5. News — 4 kartu: "News" / "20 Nov 2026" / "Tate Launches William Kentridge's Drawings for Projection: A Film Series in Five Parts"; "Press" / "20 Nov 2026" / item "Top 100" di The Art Newspaper (Kentridge, Gqunta, Tella); "News" / "20 Nov 2026" / "Sightline Plus at 1-54 Marrakech 2027"; "Fairs" / "18 Nov 2026" / "Sightline Plus at Art Basel Miami Beach 2026".
6. Featured Film — "William Kentridge: The Long Minute (2014)", durasi "28"02", tombol "Watch Now", di atas film still besar.
7. What's On — 3 kartu acara: "Sightline Plus at Art Basel Miami Beach 2026" / "Miami Beach Convention Center" / "03 Dec — 07 Dec 2026"; "Sightline Plus at 1-54 Marrakech 2027" / "La Mamounia, Marrakech" / "05 Feb — 08 Feb 2027"; "William Kentridge: Drawings for Projection" / "Tate Modern" / "14 Dec 2026 — 18 Dec 2026". Gambar kartu TETAP placeholder abu-abu di screenshot — catat.
8. Banner "Create an account" — "Create an account" / "Be the first to see new works, get exclusive access to artist news and more." / tombol "Create Account" dan "Sign In". Gambarnya juga TETAP placeholder abu-abu.
9. Footer — kartu lokasi setinggi viewport (lihat §9), lalu newsletter + kolom tautan.

## §6. HARGA & STATISTIK

- TIDAK ADA harga di mana pun di homepage. Satu-satunya mata uang yang tampil adalah pemilih header "GBP £" (opsi £/€/US dollar/R — literal "USD" ditulis deskriptif "US dollar" di build).
- TIDAK ADA statistik di mana pun. Satu-satunya angka adalah tanggal, tahun 1966, 60th anniversary, dan durasi film "28"02".

## §7. DETAIL HOMEPAGE

- Hero: headline terlihat "Beyond the Centre" / "Innovating since 1966" dibangun sebagai teks besar BUKAN <h1> (elemen h1 situs asli TANPA teks aksesibel) — catat di §12.
- Hero background tampak seperti footage bergerak (framing berubah antar tampilan berjauhan) — playback TIDAK terverifikasi, JANGAN klaim video memutar.
- EXHIBITIONS: kartu London 18 Okt–22 Nov 2026 judul TIDAK terbaca — JANGAN karang.
- Banner "Sightline Plus at 60": celah putih kosong sebelum panel muncul — direplikasi sebagai anotasi (panel muncul setelah jeda).
- News: 4 kartu dengan tanggal 18–20 Nov 2026 (lihat §5).
- Featured Film: "William Kentridge: The Long Minute (2014)", durasi "28"02".
- What's On + Create an account: gambar TETAP placeholder abu-abu di screenshot — dibangun sebagai panel berlabel abu-abu + anotasi.

## §8. SUBPAGE

- /pricing + /blog + /careers — SATU 404 bermerek bersama (tanpa redirect; judul tab "Sightline Plus"):
  - H1: "404 Error" (sans kecil).
  - Teks besar serif: "The page you are looking for doesn't exist."
  - Tombol hitam: "Return To Home" (TIDAK diklik).
  - Header normal + footer tetap tampil.
- /about — LOADS (judul tab "Contemporary Art Gallery | Sightline Plus"):
  - H1 NONE — elemen h1 TANPA teks aksesibel; headline terlihat "Sightline Plus" (sans) / "Est. 1966" (serif) di atas foto karya seni — dibangun sebagai teks BUKAN h1.
  - Isi (diringkas): didirikan Johannesburg 1966 oleh Linda Givon; di bawah Liza Essers sejak 2008; inisiatif "Working Title" (2009), "In Context" (2010), "South South" (2015); "60th Anniversary Timeline"; Cheetah Plains; "Sightline Plus Advisory"; Editions; Social Impact; lalu 5 lokasi dengan alamat, jam buka, dan kontak.
- /contact — LOADS (judul tab "Contact | Sightline Plus"):
  - H1: "CONTACT" (kapital hitam besar, kiri atas).
  - Catatan: "Kindly note that Sightline Plus does not accept unsolicited applications or proposals."
  - "General": Sales — "hello@sightlineplus.example", "+27689319491"; Fairs — "hello@sightlineplus.example"; Press & Marketing — "hello@sightlineplus.example"; Support — "hello@sightlineplus.example", "+27689207756".
  - Lalu seksi per lokasi (Cape Town, Johannesburg, Cheetah Plains, London, New York) dengan jam buka, alamat, kontrol "Get Directions" / "View Gallery" dan kontak sales bernama (mis. Jacqui Peffers dan Tony East di Cape Town; Grace O’Malley dan Nandi Jakuja di Johannesburg; Jo Stella-Sawicka dan Roger Tatley di London; Sarah Durning-Cope dan Jane Taylor di New York).
  - Panel hitam "Sightline Plus" di kanan seksi General.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam + counter digit berputar | Load | Saat load pertama, layar hitam full-screen "Sightline Plus" putih di tengah atas + counter digit 3 kolom berputar 0–9 di tengah bawah; hilang setelah ~10 detik tunggu | Tidak ditiming (±10 detik) | Terverifikasi |
| 2 | Loader replay setelah reload | Reload | Setelah reload, loader hitam + counter berputar muncul lagi dengan bentuk yang sama | tidak tercatat | Terverifikasi |
| 3 | Header hilang saat scroll ~0.7 layar | Scroll | Header terlihat di atas saat tiba; setelah scroll ke bawah sekitar 0,7 layar, header TIDAK terlihat lagi dan tetap absen di sebagian besar halaman | tidak tercatat | Terverifikasi |
| 4 | Header muncul lagi di paling bawah | Scroll | Header terlihat lagi di tampilan paling bawah halaman | tidak tercatat | Terverifikasi |
| 5 | Section reveal setelah celah putih kosong | Scroll | Saat mencapai banner "Sightline Plus at 60", halaman lebih dulu menampilkan celah putih kosong yang besar sebelum panel abu-abu muncul; gambar "What's On" dan "Create an account" tetap placeholder abu-abu | 0,4 detik ease-out (sectionFadeIn); 0,6 detik ease-out + delay 0,2 detik (fadeInUp) | Terverifikasi |
| 6 | Cookie dialog tetap di kanan bawah di semua halaman | Load | Kartu putih "We use cookies…" tetap di kanan bawah di setiap halaman yang dikunjungi; TIDAK diklik dan tidak memblokir scroll, tapi menutupi pojok kanan bawah | tidak tercatat | Terverifikasi |
| 7 | Hero background tampak bergerak | Load | Framing latar hero berubah antar tampilan yang diambil berjauhan — konsisten dengan footage bergerak — tapi playback TIDAK terverifikasi | autoplay (1 <video> autoplay+loop+muted+playsInline di HTML mentah) | BELUM terverifikasi |
| 8 | Aturan hide/show header (ambang pasti) | Scroll | Apakah header hilang karena ambang scroll tertentu atau aturan lain TIDAK terukur — perilaku scroll-up tidak diuji sistematis | tidak tercatat | BELUM terverifikasi |
| 9 | Durasi loader (angka pasti) | Load | Loader hilang setelah ~10 detik tunggu, tapi durasi pastinya TIDAK ditiming | tidak tercatat | BELUM terverifikasi |
| 10 | Menu / dropdown pemilih mata uang dibuka | Klik | Pemilih mata uang "GBP £" dan tombol "Menu" TIDAK diklik — isi menu dan opsi TIDAK terverifikasi secara visual | tidak tercatat | BELUM terverifikasi |
| 11 | Gambar What's On / Create an account load penuh | Scroll | Gambar kartu "What's On" dan banner "Create an account" TETAP placeholder abu-abu di screenshot saat dilewati — apakah gambar ter-load dengan waktu lebih lama TIDAK terverifikasi | 1,5 detik ease-in-out infinite (skeleton pulse) | BELUM terverifikasi |
| 12 | Animasi scroll-reveal timing | Scroll | Timing/easing reveal section saat scroll TIDAK diukur | 0,4 detik ease-out (sectionFadeIn); 0,6 detik ease-out + delay 0,2 detik (fadeInUp) | BELUM terverifikasi |
| 13 | Harga produk / karya | Load | Tidak ada harga yang ditampilkan di mana pun di homepage | Tidak ada | TIDAK ada |
| 14 | Statistik (angka) | Load | Tidak ada seksi statistik dan tidak ada angka statistik di homepage (hanya tanggal, tahun 1966, 60th anniversary, durasi film "28"02") | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. FOOTER

- Kartu lokasi (masing-masing setinggi kira-kira satu viewport, urutan: Cape Town, Johannesburg, London, New York, Cheetah Plains):
  - "Cape Town" — "37A Somerset Rd," / "Green Point, Cape Town," / "South Africa" — "+27 21 462 7573" — "hello@sightlineplus.example" — "(Open Now)" — "Tuesday to Friday" "9am - 5pm" / "Saturday" "9am - 2pm" — "Get Directions".
  - "Johannesburg" — "163 Jan Smuts Ave" / "Parkwood, Johannesburg" / "South Africa" — "+27 11 788 1113" — "hello@sightlineplus.example" — "(Open Now)" — "Tuesday to Friday" "9am - 5pm" / "Saturday" "9am - 2pm" — "Get Directions".
  - "London" — "26 Cork St," / "London W1S 3ND," / "United Kingdom" — "+44 2081 254065" — "hello@sightlineplus.example" — "(Open Now)" — "Tuesday to Friday" "10am - 6pm" / "Saturday" "11am - 5pm" — "Get Directions".
  - "New York" — "+1 646 684 3022" — "hello@sightlineplus.example" — "United States" (TANPA alamat jalan).
  - "Cheetah Plains" — "Sabi Sand Game Reserve" / "South Africa" — "(by reservation only)" — "Learn more".
- Footer bawah: "Newsletter" / "Be the first to know about our events, exhibitions, artists and much more" / tombol "Subscribe"; "Follow" ("Follow us on Instagram", "Follow us on Facebook", "Follow us on YouTube"); grup tautan "Gallery" (Artists, Exhibitions, Fairs, Films, Screenings, Gift Store, Available Works, FAQs), "Company" (About, Contact, Curatorial Initiatives, Advisory, Secondary Market, What's On, Headlines, Press), "My Sightline Plus" (My Account, My Enquiries (0), My Cart (0)), "Legals" (Terms of Use, Privacy Policy, Online Terms of Sale, Modern Slavery Statement, Cookie Policy, Cookie Settings); lalu tiga alamat Johannesburg / Cape Town / London lagi + kolom "United States" di tepi kanan.
- Copyright: "© 2026 Sightline Plus. All Rights Reserved." / "Site by DashDigital® Studio".

## §10. KOMPONEN & INTERAKSI

- Loader hitam + counter digit berputar (replay setelah reload).
- Header hilang saat scroll ~0,7 layar, muncul lagi di paling bawah (aturan TIDAK terukur).
- Cookie dialog kanan bawah di semua halaman (TIDAK diklik, tidak memblokir scroll).
- Pemilih mata uang "GBP £" (opsi £/€/US dollar/R) TIDAK diklik.
- Tombol "Collect Art Online", "Current Exhibitions", "Explore Now", "View Programme", "Watch Now", "Subscribe", "Create Account", "Sign In", "View Gallery", "Get Directions", "Return To Home" — TIDAK diklik.
- Gambar What's On / Create an account tetap placeholder abu-abu.
- Scrollbar horizontal tipis (halaman sedikit lebih lebar dari viewport).

## §11. ALUR

- Load homepage → loader hitam + counter berputar (~10 detik) → hero → scroll: header hilang ~0,7 layar → EXHIBITIONS → celah putih → banner "Sightline Plus at 60" → Screenings → News → Featured Film → What's On → Create an account → footer kartu lokasi → header terlihat lagi di paling bawah.
- Reload: loader replay; posisi scroll dipulihkan ke bawah (footer).
- /pricing, /blog, /careers → 404 bermerek ("404 Error") → "Return To Home".
- /about → headline "Sightline Plus" / "Est. 1966" (bukan h1) + sejarah + 5 lokasi.
- /contact → H1 "CONTACT" + kontak General + 5 lokasi + kontak sales bernama.

## §12. YANG BELUM PASTI / CATATAN

- H1 homepage dan /about: elemen h1 TANPA teks aksesibel — headline terlihat dibangun sebagai teks BUKAN <h1>; index.html dan about.html TIDAK memakai tag <h1>.
- Paragraf pengantar hero dan EXHIBITIONS TERPOTONG — diringkas, tidak dikutip penuh.
- Judul kartu London (18 Okt–22 Nov 2026) TIDAK terbaca penuh — JANGAN dikarang.
- Durasi loader pasti, timing hide/show header, timing scroll-reveal, dan playback video hero TIDAK terukur/terverifikasi.
- Gambar What's On dan Create an account tetap placeholder abu-abu — apakah ter-load dengan waktu lebih lama TIDAK terverifikasi.
- Kolom footer "United States" (New York) terpotong di tepi kanan pada tampilan bawah — konsisten dengan scrollbar horizontal.
- Literal "USD" di opsi pemilih mata uang ditulis deskriptif "US dollar" di build (keputusan Jo 26 Nov 2026); literal dicatat di sini.
- TIDAK ADA harga dan TIDAK ADA statistik di situs ini.
