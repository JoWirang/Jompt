# PROMPT FINAL — REPLIKA Index Weekly Plus

Bangun ulang website Index Weekly Plus (https://indexweeklyplus.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Peta 3D diganti panel berlabel + bentuk medan CSS sederhana, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Index Weekly Plus

- URL: https://indexweeklyplus.example
- Jenis situs: blog travel / situs Index Weekly Plus WebGL
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Index Weekly Plus (Index Weekly Plus)
- URL: https://indexweeklyplus.example
- Jenis situs: blog travel / situs Index Weekly Plus WebGL (10 tahun blog)
- Tanggal observasi: 26 Nov 2026 20:05–20:09 +03 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: tidak terekam

## §2. PETA SITUS

Situs SATU VIEWPORT (satu viewport; scrolling tidak menampilkan konten lanjutan). /pricing, /about, /blog, /contact, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu viewport; tidak ada section atau footer terpisah) |
| Pricing | /pricing | 404 (halaman 404 situs sendiri: "ERROR 404", heading "A step too far aside.", tautan "BACK TO THE TEN ADVENTURES →"; address bar tetap di URL yang diminta) |
| About | /about | 404 yang sama |
| Blog | /blog | 404 yang sama |
| Contact | /contact | 404 yang sama |
| Careers | /careers | 404 yang sama |

Catatan peta situs:

- Judul halaman 404: "Page not found | Index Weekly Plus".
- Status adalah seperti yang ditampilkan browser, bukan dari log jaringan.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hijau sage/mint pucat | #DCE8D8 | Latar utama |
| Hijau gelap-hitam | #1E2B1E | Teks |
| Hijau zaitun | #6B7F4A | Medan 3D |
| Merah | #C0392B | Garis rute dan titik di heading |
| Merah gelap | #7B1E1E | Tombol pill halaman 404 |

## §4. TIPOGRAFI

- Headline "10 Years. 10 adventures." rata kiri.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu viewport: headline dan teks intro rata kiri, peta 3D besar menempati tengah-kanan, navigasi di atas, strip foto di sepanjang tepi bawah.
- Tidak ada footer, harga, detail kontak, atau section lain yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport, dari atas ke bawah):

1. Header/nav: logo gunung melingkar (label tautan "Index Weekly Plus, home"), kontrol kanan atas "About this project" (tombol membuka dialog) dan "THE BLOG ↗"
2. Hero: heading "10 Years. 10 adventures." dengan paragraf pengantar pendek; visual utama peta relief 3D besar (Beaufortain) dengan medan hijau, danau, dan garis rute merah
3. Daftar "The ten trips": "Martinique", "Iceland", "Isle of Skye", "Chambord", "Lofoten Islands", "Canadian Rockies", "Dolomites", "Beaufortain", "Gulf of Morbihan", "Ceillac"; tautan "Discover: Beaufortain"
4. Kiri bawah: tombol "Sound off"
5. Tepi bawah: strip horizontal foto perjalanan (gunung, danau, perahu layar, gereja di bawah langit berbintang, dermaga kayu dengan pohon palem, air terjun, jalan berawan) — strip sebagian terpotong di tepi viewport dan tidak membawa caption yang terlihat
6. Tidak ada footer, harga, detail kontak, atau section lain yang terlihat

Halaman 404 (sama untuk /pricing, /about, /blog, /contact, /careers):

1. "ERROR 404"
2. Heading "A step too far aside."
3. Kalimat penjelasan pendek
4. Tautan "BACK TO THE TEN ADVENTURES →"

## §7. PER SECTION

- Header/nav: logo gunung melingkar (label tautan "Index Weekly Plus, home"), kontrol kanan atas "About this project" (tombol membuka dialog) dan "THE BLOG ↗".
- Hero: heading "10 Years. 10 adventures." dengan paragraf pengantar pendek yang diringkas sebagai: merayakan ulang tahun ke-10 blog dengan menghidupkan kembali satu dekade perjalanan keluarga melalui 10 peta WebGL imersif. Visual utama adalah peta relief 3D besar (Beaufortain) dengan medan hijau, danau, dan garis rute merah.
- Daftar "The ten trips" (tautan, tidak diklik): "Martinique", "Iceland", "Isle of Skye", "Chambord", "Lofoten Islands", "Canadian Rockies", "Dolomites", "Beaufortain", "Gulf of Morbihan", "Ceillac". Tautan "Discover: Beaufortain" juga ada.
- Kiri bawah: tombol "Sound off".
- Tepi bawah: strip horizontal foto perjalanan (gunung, danau, perahu layar, gereja di bawah langit berbintang, dermaga kayu dengan pohon palem, air terjun, jalan berawan) — strip sebagian terpotong di tepi viewport dan tidak membawa caption yang terlihat.
- Tidak ada footer, harga, detail kontak, atau section lain yang terlihat.
- Halaman 404: "ERROR 404", heading "A step too far aside.", kalimat penjelasan pendek, dan tautan "BACK TO THE TEN ADVENTURES →" (tidak diklik). Judul: "Page not found | Index Weekly Plus".
- Harga/uang: TIDAK ada. Tidak ada jumlah, harga, atau angka mata uang yang terlihat di homepage atau di kelima halaman yang dicek.

## §8. KOMPONEN & INTERAKSI

- Halaman tampil sebagai peta WebGL interaktif, tetapi tidak ada animasi yang ditiming atau dikonfirmasi dari screenshot statis — durasi: "tidak tercatat".
- Strip foto dan peta tidak terlihat bergerak di antara observasi.
- Tidak ada loader, video, atau autoplay yang terlihat dalam tampilan yang teramati; tidak ada fallback video atau autoplay.
- Tidak ada carousel yang teridentifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Peta 3D beranimasi / merespons gerakan pointer | Hover | Peta 3D (Beaufortain) tampil sebagai peta WebGL interaktif, tetapi tidak ada animasi yang ditiming atau dikonfirmasi dari screenshot statis; apakah peta beranimasi atau merespons gerakan pointer tidak terverifikasi karena tidak ada interaksi yang dilakukan | tidak tercatat | B |
| 2 | Tautan sepuluh perjalanan ("Martinique" … "Ceillac") | Klik | Tautan sepuluh perjalanan tidak diklik/diuji; peta perjalanan individual tidak dibuka | 500ms ease, delay 400ms (#leave — transisi keluar saat pindah trip) | B |
| 3 | Dialog "About this project" | Klik | Tombol "About this project" (membuka dialog) tidak diklik/diuji | 250ms ease-out (backdrop aboutFade); 340ms cubic-bezier(.2,.7,.2,1) (panel aboutIn) | B |
| 4 | "THE BLOG ↗" | Klik | "THE BLOG ↗" tidak diklik/diuji | 200ms (warna) | B |
| 5 | "Sound off" | Klik | Tombol "Sound off" tidak diklik/diuji; perilaku suara/video apa pun tidak terverifikasi | 900ms ease-in-out infinite alternate (bar equalizer .sound.on); 300ms (tinggi bar) | B |
| 6 | Tautan 404 "BACK TO THE TEN ADVENTURES →" | Klik | Tautan halaman 404 tidak diklik/diuji | 200ms (warna) | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 350ms (filter foto); 200ms (warna) | B |
| 8 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 9 | Perilaku suara / video | Page load | Perilaku suara/video apa pun tidak terverifikasi | tidak tercatat | B |
| 10 | Loader | Page load | TIDAK ADA loader yang terlihat | tidak tercatat | X |
| 11 | Video / autoplay | Page load | TIDAK ADA video atau autoplay yang terlihat; tidak ada fallback video atau autoplay | tidak tercatat | X |
| 12 | Carousel | Page load | TIDAK ADA carousel yang teridentifikasi | tidak tercatat | X |
| 13 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 14 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 15 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 16 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 16 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://indexweeklyplus.example — diunduh 27 Nov 2026; homepage 18.146 byte (HTTP 200); 1 file CSS eksternal total 11.940 karakter (webgl/css/tpc-home.css?v=15) + 1 blok <style> inline 18 karakter; total CSS 11.958 karakter.

Font: Google Sans 400.

Warna token: --bg #b2c7ab; --ink #22342a; --accent #6a0c06; --paper #eef0e6.

Prompt box / elemen utama: H1 "10 Years. 10 adventures." Google Sans 400, clamp(44px,5.2vw,74px), line-height .92, letter-spacing -.035em (mobile clamp(40px,12.4vw,52px)); peta WebGL; dialog About; equalizer suara (.sound.on); 0 <video> di HTML mentah.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| H1 hero (homeRise) | 1000ms, delay 150ms | cubic-bezier(.2,.75,.2,1) | tpc-home.css |
| Paragraf hero (homeUp) | 900ms, delay 600ms | cubic-bezier(.2,.75,.2,1) | tpc-home.css |
| Topbar (homeFade) | 900ms, delay 350ms | ease | tpc-home.css |
| Strip (homeUp) | 1200ms, delay 750ms | cubic-bezier(.2,.75,.2,1) | tpc-home.css |
| Ikon suara (homeFade) | 900ms, delay 1400ms | ease | tpc-home.css |
| Bar equalizer (.sound.on, homeEq) | 900ms | ease-in-out infinite alternate | tpc-home.css |
| Dialog About backdrop (aboutFade) | 250ms | ease-out | tpc-home.css |
| Panel dialog About (aboutIn) | 340ms | cubic-bezier(.2,.7,.2,1) | tpc-home.css |
| Poster (opacity) | 900ms | — | tpc-home.css |
| Transisi keluar trip (#leave) | 500ms, delay 400ms | ease | tpc-home.css |
| Foto strip (filter) | 350ms | — | tpc-home.css |
| Tautan (warna/background) | 200ms | — | tpc-home.css |
| Tinggi bar suara | 300ms | — | tpc-home.css |

Layout & mobile: breakpoint max-width 700px; radius 50%/999px; prefers-reduced-motion 2×.

Yang BELUM TERAMATI: durasi gerakan peta 3D (WebGL, tanpa durasi di CSS); durasi perilaku suara/video (0 <video>; perilaku suara tidak terverifikasi); loader, carousel, marquee, counter, pop-up, typing (tidak ada di situs).

## §9. ALUR

- Alur tersirat: homepage → tautan perjalanan ("Discover: Beaufortain" atau salah satu dari sepuluh perjalanan) → peta perjalanan individual (tidak dibuka/diuji).
- Alur tersirat lain: "About this project" → dialog (tidak dibuka); "THE BLOG ↗" → blog (tidak dibuka).
- Tidak ada form atau transaksi yang diselesaikan saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada section lanjutan, footer, harga, detail kontak, atau section lain di homepage.
- TIDAK ada loader, video/autoplay, carousel, marquee, counter animasi, pop-up, atau efek typing yang terverifikasi.
- TIDAK ada halaman pricing/about/blog/contact/careers terpisah (kelimanya 404).

## §12. YANG BELUM PASTI

- Apakah peta 3D beranimasi atau merespons gerakan pointer tidak terverifikasi (tidak ada interaksi yang dilakukan).
- Tautan sepuluh perjalanan mana pun (termasuk "Discover: Beaufortain"), dialog "About this project", "THE BLOG ↗", "Sound off", tautan halaman 404 "BACK TO THE TEN ADVENTURES →", efek hover, peta perjalanan individual, dan perilaku suara/video apa pun tidak diklik/diuji.
- Detail logo melingkar kecil tidak terbaca jelas.
- Strip foto bawah: gambarnya sebagian terpotong dan tidak memiliki caption dalam teks halaman.
- Pemeriksaan kesiapan gambar browser berfluktuasi di antara observasi (gambar dilaporkan tidak tersedia di beberapa tampilan dan ter-decode di tampilan lain) — tidak ada klaim tentang pemuatan gambar individual di luar yang terlihat dirender di screenshot.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
