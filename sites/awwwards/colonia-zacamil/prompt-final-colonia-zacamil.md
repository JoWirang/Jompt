Bangun ulang website Chronicle Nine Systems agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Chronicle Nine Systems

- URL: https://chronicleninesystems.example
- Jenis situs: Proyek seni publik / co-desain komunitas (pengalaman satu halaman)
- Tanggal observasi: 27 Nov 2026 (06:00–06:07 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll berulang kali (1 halaman, 0,5 halaman, lalu 6 halaman total, plus tiga kali tekan PageDown); kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Chronicle Nine Systems
- URL: https://chronicleninesystems.example
- Jenis situs: Proyek seni publik / co-desain komunitas — pengalaman satu halaman
- Tanggal observasi: 27 Nov 2026 (06:00–06:07 +03), viewport desktop 1919×998

## §2. PETA SITUS

Satu halaman hero saja. Kelima path redirect ke homepage — TIDAK ADA subpage, TIDAK ADA halaman 404, TIDAK ADA footer, TIDAK ADA form.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat — HANYA hero yang terlihat |
| Pricing | /pricing | Redirect ke / (hero identik) |
| About | /about | Redirect ke / (hero identik) |
| Blog | /blog | Redirect ke / (hero identik) |
| Contact | /contact | Redirect ke / (hero identik; diverifikasi dua kali) |
| Careers | /careers | Redirect ke / (hero identik) |

- TIDAK ADA layar loader (hero muncul langsung).
- TIDAK ADA banner/dialog cookie — hanya tautan "Notice at collection" dan tombol "Your Privacy Choices" di tepi paling bawah (kadang setengah terpotong di tepi viewport).
- TIDAK ADA harga, mata uang atau elemen pembelian di mana pun.
- TIDAK ADA header konvensional, logo, navigation bar atau menu yang terlihat; TIDAK ADA yang sticky/fixed. Satu-satunya teks kecil di atas: "[POWERED BY CMS]" di atas "Chronicle Nine Systems" di kanan. Tautan bahasa "EN" / "ES" ada di struktur halaman tetapi TIDAK terbaca jelas di screenshot mana pun — penempatan terlihatnya TIDAK terverifikasi.

## §3. PALET WARNA

- Cream/off-white (#F5F1E8 perkiraan), hitam (#111111), abu-abu atap (#8A8A8A perkiraan), biru/merah atap (aksen foto)

## §4. TIPOGRAFI

- Headline: sans-serif condensed hitam raksasa ("FLY" / "TO" / "Chronicle Nine Systems")
- Body copy: serif ("Chronicle Nine Systems is more than just buildings. / Activate audio for the full experience.")

## §5. LAYOUT UMUM

- Satu viewport hero penuh: headline raksasa terbagi di seluruh gambar; foto aerial/drone sudut membulat di tengah; tombol pill hitam "Discover" di bawah tengah; body copy serif di tengah bawah.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): HANYA hero. Scrolling berulang kali (1 halaman, 0,5 halaman, 6 halaman total, 3× PageDown) TIDAK menggerakkan halaman — halaman tetap terpaku di hero; TIDAK ADA section, heading, kartu, statistik, harga, alamat, detail kontak, baris copyright atau footer lain yang pernah muncul. Konten di luar hero berada di balik tombol "Discover" yang DILARANG diklik — TIDAK terverifikasi, BUKAN ditebak. Replika HANYA hero + anotasi "WAJIB diganti seluruhnya begitu observasi live berhasil".

## §7. KONTEN TEKS (ringkasan — salin verbatim string pendek di bawah)

- Atas kanan: "[POWERED BY CMS]" di atas "Chronicle Nine Systems".
- Headline raksasa hitam condensed: "FLY" (kiri jauh), "TO" (tengah-kiri), "Chronicle Nine Systems" (kanan jauh).
- Foto aerial/drone sudut membulat yang lebar (panel berlabel): lingkungan perumahan padat — deretan blok apartemen panjang beratap abu-abu, rumah-rumah kecil dengan atap biru/merah/abu-abu, pohon, jalan dan bundaran, dalam cahaya sore.
- Tombol pill hitam "Discover" dengan titik bundar putih di ujung kanannya (TIDAK diklik — tombol non-fungsional).
- Body copy serif di tengah bawah: "Chronicle Nine Systems is more than just buildings. / Activate audio for the full experience."
- Tepi paling bawah: tautan "Notice at collection" dan tombol "Your Privacy Choices" (kadang setengah terpotong di tepi viewport).
- Konten di struktur halaman tetapi TIDAK terlihat di layar: 28 item yang bisa diklik, tampaknya judul mural/bab — "FROM THORNS", "SANTA Chronicle Nine Systems", "A BETTER CHILDHOOD", "PAZ Y PACHAMAMA", "THE DOVE", "HIDDEN TALENTS", "FIRE TREE", "MAYAN TEMPLES" (tercantum dua kali), "OUR VOICE", "INTERCONNECTION", "ADENTRO", "AFUERA", "MIGRATIONS", "I FILOSOFI", "BAILA", "CADEJO", "PENDULUM", "DE ÓNDE VENIMOS", "VOLCANO", "CIUDAD", "FUGA", "COLOR EXPLOSION", "THE NEIGHBORHOOD", "THE BUS", "CANCHA", "PARK", "[PRESENT]" — TIDAK pernah muncul secara visual; presumably terungkap di dalam pengalaman setelah "Discover". Daftar ini dicantumkan di spec §12 saja — JANGAN bangun halaman bab dari daftar ini.

## §8. FORMULIR

- TIDAK ADA form di mana pun.

## §9. POPUP / OVERLAY

- TIDAK ADA banner/dialog cookie. Hanya tautan "Notice at collection" + tombol "Your Privacy Choices" di tepi bawah.

## §10. PERILAKU / INTERAKSI

- Saat load, foto aerial di tengah perlahan membesar dari pita horizontal tipis (sekitar 200 px tinggi) menjadi hampir setinggi viewport penuh, secara progresif menutupi/tumpang tindih huruf "TO" dan "Chronicle Nine Systems"; tombol "Discover" berakhir duduk di atas foto. Ekspansi terlihat berkembang di tampilan berurutan selama beberapa menit — durasi pastinya TIDAK ditiming dan TIDAK dinyatakan (replika pakai animasi membesar yang lambat + catatan).
- Scrolling TIDAK menghasilkan perubahan yang terlihat (halaman terpaku di hero).
- TIDAK ADA animasi hover yang diuji.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Tab /contact pertama hilang dalam glitch daftar tab yang singkat saat pembukaan; /contact dibuka ulang dan diverifikasi ulang (hasil sama: redirect ke hero).

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Replika HANYA hero + anotasi "WAJIB diganti seluruhnya begitu observasi live berhasil" — konten di luar hero TIDAK terverifikasi karena berada di balik tombol "Discover" yang dilarang diklik.
- 28 judul mural/bab dari struktur halaman (FROM THORNS … [PRESENT], MAYAN TEMPLES tercantum dua kali) dicantumkan di §7 di atas sebagai konten yang ADA di struktur halaman tetapi TIDAK terverifikasi visual — JANGAN bangun halaman bab dari daftar ini.
- Tautan bahasa "EN" / "ES" ada di struktur halaman tetapi TIDAK terbaca jelas di screenshot mana pun — penempatan terlihatnya TIDAK terverifikasi.
- Kelima path redirect ke homepage — JANGAN bangun subpage terpisah.
- TIDAK ADA harga, TIDAK ADA footer, TIDAK ADA form di situs yang teramati.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Foto aerial membesar saat load | Load halaman | Foto membesar dari pita ~200 px menjadi hampir setinggi viewport, menutupi huruf TO dan Chronicle Nine Systems | clip-path 1.3s cubic-bezier(.645,.045,.355,1) + transform 1.3s (scale3d .8→1) — #loader .background-w | Terverifikasi |
| 2 | Efek hover (tile/tombol) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | tombol Discover: transform .5s cubic-bezier(.645,.045,.355,1); titik :before .4s cubic-bezier(.55,.055,.675,.19) | BELUM terverifikasi |
| 3 | Scroll menggerakkan halaman | Scroll | Halaman tetap terpaku di hero; scrolling tidak menghasilkan perubahan | Tidak ada | TIDAK ada |
| 4 | Loader | Load halaman | Tidak ada layar loader; hero muncul langsung | elemen #loader ADA di HTML mentah (fixed overlay, latar foto aerial); transisi clip-path 1.3s; ikon panduan translateY 4s / translate 10s / scale 10s | TIDAK ada |
| 5 | Animasi scroll-triggered | Scroll | Tidak ada animasi yang dipicu scroll yang terverifikasi | Tidak ada | TIDAK ada |
| 6 | Dialog cookie muncul | Load halaman | Tidak ada banner/dialog cookie | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 1 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://chronicleninesystems.example — dicek terminal 27 Nov 2026, homepage 191.817 byte, CSS 1 file, 84.563 karakter (entry.t46wWHdU.css, Nuxt) + 17 blok <style> inline.
- Font: Heathergreen + Reckless Neue (serif) + Roboto Mono. File woff2: Heathergreen.B41LLI5X.woff2, RecklessNeue-Regular.D-zoCqbF.woff2, RobotoMono-Regular.BpTYbtfY.woff2.
- Warna token: latar cream #ebe6e0, #000000, #8d7cab, #b48e46.
- Prompt box / elemen utama: #loader fixed overlay (z-index 1000, background #ebe6e0) — INI hero itu sendiri; foto aerial di .background-w dengan clip-path inset; tombol Discover .button-with-circle; radius foto 18px (clip-path round 18px).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Foto aerial membesar (#loader .background-w clip-path) | 1.3s | cubic-bezier(.645,.045,.355,1) | entry.t46wWHdU.css |
| Foto aerial (img transform scale3d .8→1) | 1.3s | cubic-bezier(.645,.045,.355,1) | entry.t46wWHdU.css |
| Ikon panduan loader (translateY) | 4s infinite | — | entry.t46wWHdU.css |
| Ikon panduan loader (translate) | 10s infinite | — | entry.t46wWHdU.css |
| Ikon panduan loader (scale / pinchTranslate) | 10s / 4s infinite | — | entry.t46wWHdU.css |
| Tombol Discover (transform lingkaran + teks) | 0.5s | cubic-bezier(.645,.045,.355,1) | entry.t46wWHdU.css |
| Titik tombol Discover (:before scale) | 0.4s | cubic-bezier(.55,.055,.675,.19) | entry.t46wWHdU.css |
| Transisi umum opacity | 0.2s–1s | linear / ease-in-out | entry.t46wWHdU.css |
| Video | 1 <video> playsinline + loop + muted, tanpa autoplay, tanpa src di markup | — | HTML mentah |
- Layout & mobile: breakpoint max-width 767px / min-width 768px / 1025px; radius 30px (8×), 50%; tidak ada <h1> di HTML mentah (headline FLY/TO/Chronicle Nine Systems bukan <h1>).
- Yang BELUM TERAMATI: durasi total ekspansi foto dari pita tipis ke penuh (transisi 1.3s berlaku per tahap; ekspansi progresif digerakkan JS/scroll, durasi total tidak ada di code); durasi animasi setelah tombol Discover diklik (konten di balik Discover tidak teramati); video di halaman (1 <video> tanpa src — sumber diisi JS).
- Temuan: elemen #loader ADA di HTML mentah dan MERUPAKAN hero itu sendiri (fixed overlay berisi foto aerial) — observasi "tidak ada layar loader" benar dalam arti tidak ada layar loading terpisah, tetapi kode menunjukkan hero = loader. Script iubenda (cookie consent) dimuat di <head> meski banner tidak teramati. Semua path redirect ke homepage (konsisten dengan observasi).
