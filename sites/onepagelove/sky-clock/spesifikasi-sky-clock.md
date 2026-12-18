# Spesifikasi — sky-clock (#1012, batch 203)

## §1 Identitas
- Nama: sky-clock (Clearway 12)
- URL: https://clearway12.example
- Sumber: OnePageLove
- Nomor: #1012
- Batch: 203
- Tanggal observasi visual: 29 Nov 2026, 01:38–01:39 +03
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
sky-clock adalah Clearway 12 — "A poetic view of today's sky." oleh YayBrigade. Homepage TIDAK PERNAH TERRENDER dalam observasi: layar hitam penuh dengan hanya teks tengah "Error loading weather data. Reload." dan pill notifikasi lokasi di kanan bawah; scrolling tidak menggerakkan view, footer tidak tercapai, reload tidak mengubah apa-apa. Semua 5 sub-halaman mengembalikan 404 yang sama ("This Page Does Not Exist"). Situs ini dibangun hanya dari halaman error yang terverifikasi — kandidat WHOLESALE REPLACEMENT kalau observasi berikutnya berhasil merender.

## §3 Struktur halaman
- index.html — layar hitam + teks error tengah + pill notifikasi lokasi + seksi listing-only (angka 01–23, combobox lokasi, "A poetic view of today's sky.", kredit Clearway 12, "Loading...", "Trying to determine location automatically...", "Skip this step") + panel catatan.
- pricing.html / about.html / blog.html / contact.html / careers.html — 404 yang sama: panel ilustrasi skateboard (placeholder berlabel) + H1 "This Page Does Not Exist" + "Sorry, the page you are looking for could not be found. It's just an accident that was not intentional." + tombol "Return to Home".

## §4 Warna & tipografi
- Homepage: latar hitam #000; teks abu-abu #c9c9c6; pill abu-abu gelap #2b2b2b.
- Halaman 404: latar putih #fff; teks #111.
- Font (terukur di CSS mentah): "menco", sans-serif (Typekit).
- H1 32px di halaman 404 (ukuran di build; ukuran live tidak diukur dari browser).
- Transition tersering di CSS: opacity 0.5s ease-in-out.

## §5 Komponen
- Teks error tengah: "Error loading weather data. Reload." ("Reload." bergaris bawah — dibangun sebagai tombol yang me-reload halaman).
- Pill notifikasi kanan bawah: "Could not determine location automatically. Please check permission. You can select a location manually."
- Seksi listing-only di homepage (teks biasa + panel catatan — BUKAN konten utama yang terrender).
- Halaman 404: panel ilustrasi skateboard berlabel + H1 + paragraf + tombol "Return to Home".

## §6 Konten & copy
- Homepage (TERLIHAT): "Error loading weather data. Reload."; "Could not determine location automatically. Please check permission. You can select a location manually."
- Homepage: 0 H1, 0 H2, 0 H3 di listing. Tidak ada nav, logo, hero, harga, statistik, produk, testimoni, atau footer yang terlihat.
- Listing-only (TIDAK terlihat di layar): deret angka "01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23"; combobox lokasi "Los Angeles" (terpilih) + opsi kota (El Sereno, Los Angeles; Valencia, Los Angeles; San Francisco; Portland, Oregon; Seattle; Olathe, Kansas; Dallas; Chicago; New Orleans; New York; West Palm Beach, Florida; Rio de Janeiro; Reykjavik; London; Rostock, Germany; Berlin; Paris; Cape Town; Moscow; Beijing; Tokyo; Sydney; Auckland; Tahiti; Maui, Hawaii; Get Current Location); menu "Toggle options menu"; "A poetic view of today’s sky."; "Made by Ashleigh Kawaoka and Roman Jaster at" + link "Clearway 12"; "Loading..."; "Trying to determine location automatically..."; tombol "Skip this step".
- 404 (semua sub-halaman): H1 "This Page Does Not Exist"; "Sorry, the page you are looking for could not be found. It's just an accident that was not intentional."; "Return to Home".
- TANPA harga/testimoni/footer/kontak. TANPA cookie banner.

## §7 Media
- 0 video, 0 iframe di listing homepage dan sub-halaman. 0 gambar HTML di-decode di homepage (0 pending, 0 unavailable).
- Ilustrasi skateboard di halaman 404: pada /pricing sempat tidak tampil (1 pending 0×0), pada 4 sub-halaman lain ter-decode.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Semua screenshot homepage identik (layar hitam statis) — tidak ada gerakan teramati; durasi tidak diukur dari browser.
- Nilai CSS terukur tetap dicatat di §8A (animasi ada di CSS situs), dengan catatan di §12 bahwa homepage tidak pernah terrender sehingga efek visual animasi tidak teramati.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Pulsate opacity (pulsateOpacity) | 2 detik | ease (default CSS; shorthand tanpa easing) | Terverifikasi |
| 2 | Slide in from below (slideInFromBelow) | 0,3–0,5 detik | ease-out | Terverifikasi |
| 3 | Undulate background colour (undulateBGcolor) | 6 detik | ease-in-out | Terverifikasi |
| 4 | Opacity transition tersering | 0,5 detik | ease-in-out | Terverifikasi |
| 5 | Opacity transition (delay) | 1 detik (delay 0,2 detik) | ease-in-out | Terverifikasi |
| 6 | Height / background transition | 0,5 detik / 1 detik | ease-in-out / linear | Terverifikasi |
| 7 | Opacity transition 0,3 detik | 0,3 detik | ease | Terverifikasi |
| 8 | Opacity transition 0,2 detik | 0,2 detik | ease-in-out | Terverifikasi |
| 9 | Layar error statis | tidak ada gerakan teramati (layar hitam statis di semua screenshot) | tidak ada easing | Terverifikasi |
| 10 | Penentuan lokasi otomatis | tidak tercatat (lokasi tidak berhasil ditentukan; "Trying to determine location automatically..." tidak pernah selesai) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: min-width 23rem / 35rem / 50rem / 63rem / 75rem / 90rem.
- Build memakai layout satu viewport + breakpoint 640px untuk ukuran heading dan pill lokasi.

## §10 Aksesibilitas / SEO
- Judul tab: "Clearway 12" (homepage); "This Page Does Not Exist" (semua sub-halaman).
- Teks error dan pill notifikasi diberi peran teks biasa; panel ilustrasi dan seksi listing-only diberi label (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b203-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=9, B=1, X=0; filled 18/20.
- WHOLESALE REPLACEMENT: homepage tidak pernah terrender (layar hitam + error cuaca + pill lokasi); situs ini dibangun hanya dari halaman error yang terverifikasi. Kalau observasi berikutnya berhasil merender konten sky/Clearway 12, situs harus diganti total.
- Nilai §8A baris 1–8 terukur dari CSS mentah situs, TETAPI efek visualnya tidak teramati karena homepage tidak pernah terrender — dicatat di sini, menunggu Moy.
- Raw vs browser (menunggu Moy): 0 `<h1>`, 0 `<video>`, 0 `<img>`, 0 `<iframe>` mentah; literal "USD" 0×. Meta description mentah: "A poetic view of today’s sky."; author mentah: "Ashleigh Kawaoka and Roman Jaster at Yay Brigade".
- Ilustrasi 404 pada /pricing sempat pending 0×0 — transien.
- Konten listing-only (angka jam, combobox lokasi, kredit Clearway 12, "Loading...") dibangun sebagai teks biasa di seksi berlabel, bukan sebagai konten utama.
