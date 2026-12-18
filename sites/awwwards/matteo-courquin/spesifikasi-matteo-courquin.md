# SPESIFIKASI REPLIKA — Julian Weber Prime

- URL: https://julianweberprime.example
- Jenis situs: Portfolio pribadi — creative developer (Paris / Rotterdam)
- Tanggal observasi: 27 Nov 2026 (05:20–05:32 +03), viewport desktop 1919×998; homepage redirect ke /en, di-reload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Julian Weber Prime
- URL: https://julianweberprime.example
- Jenis situs: Portfolio pribadi creative developer
- Tanggal observasi: 27 Nov 2026 (05:20–05:32 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage SATU layar fixed “OS desktop” (bukan halaman scrolling panjang). Kelima path redirect ke /fr/404 dan gagal dengan application error client-side yang sama — TIDAK ADA subpage terpisah.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / → /en | Termuat (redirect ke /en) |
| Pricing | /pricing | Redirect ke https://julianweberprime.example — application error |
| About | /about | Redirect ke /fr/404 — application error |
| Blog | /blog | Redirect ke /fr/404 — application error |
| Contact | /contact | Redirect ke /fr/404 — application error |
| Careers | /careers | Redirect ke /fr/404 — application error |

- TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA harga di mana pun.
- TIDAK ADA section hero, about, services, pricing atau footer yang terpisah dalam urutan linear — semua panel duduk di satu layar.

## §3. PALET WARNA

- Latar abu-abu/off-white sangat pucat (#F4F2EE perkiraan) dengan grid samar
- Hitam (#111111), putih (#FFFFFF)
- Kartu awards turquoise/teal (#2AA5A0 perkiraan); objek 3D tengah iridescent ungu/biru/putih

## §4. TIPOGRAFI

- Label UI: monospace/sans uppercase kecil untuk hampir semua label
- Kata hero latar: face display blackletter/Gothic sangat besar (“CREATIVE” / “DEVELOPER”)

## §5. LAYOUT UMUM

- Satu “operating-system desktop” fixed 1919×998 dengan panel-panel yang tumpang tindih dan tampak bisa di-drag di atas latar grid samar.
- Top bar pill hitam; kolom kiri (WORK/LIST + WORK/GRID); centre top (WORK/DETAILS + WORK/IMAGES collapsed); kolom kanan (potret + ABOUT + AWARDS + STACK); teks sistem samar di tengah bawah; bottom bar.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Top bar → latar Gothic “CREATIVE / DEVELOPER” + objek 3D iridescent tengah → [WORK/LIST] + [WORK/GRID] (kiri) → [WORK/DETAILS] + [WORK/IMAGES] collapsed (centre top) → potret + [ABOUT] + [AWARDS] + [STACK] (kanan) → teks sistem (tengah bawah) → bottom bar.
- 404 (404.html): SATU halaman 404 berlabel bersama untuk kelima path + anotasi “WAJIB diganti seluruhnya begitu observasi live berhasil”.

## §7. PER SECTION

### Header / top bar (kiri ke kanan)
- Label pill hitam: “Julian Weber Prime”, “CREATIVE DEVELOPER”, “PARIS / ROTTERDAM”, tombol “+”, “CODEHUB”, tombol “+”.
- Kanan atas, dalam satu pill hitam, enam tombol hanya-ikon: “Switch language”, “Unmute sound”, “Change scene object”, “Switch to dark mode”, “Reset layout”, “Toggle grid” (TIDAK diklik — replika tampilkan tombol non-fungsional + catatan).

### Centre / hero
- Di belakang panel, dalam huruf Gothic hitam raksasa yang mengisi sebagian besar lebar: kata-kata “CREATIVE” (baris atas) dan “DEVELOPER” (baris bawah), sebagian tertutup oleh panel.
- Di tengah: objek 3D vertikal yang tinggi, liquid-chrome/iridescent berwarna putih, ungu, biru dan hitam (panel berlabel + animasi CSS sederhana, BUKAN 3D sungguhan).
- TIDAK ADA heading hero, subheading atau tombol call-to-action terpisah di luar ini.

### Kolom kiri
- “[WORK/LIST]” — header hitam, teks putih, tombol “Open” (TIDAK diklik). Daftar bernomor [0]–[11]: “[0] FORTUVA”, “[1] ALTITUDE 202”, “[2] KELVARA”, “[3] PALOMARE”, “[4] APEXA”, “[5] JULES BERNIER”, “[6] TECHHAVEN”, “[7] MUM STUDIO”, “[8] ERNEST DONOVAN”, “[9] LA RIVIÈRE”, “[10] L’ESCAPADE”, “[11] Julian Weber Prime”. Beberapa entri membawa simbol kecil setelah nama.
- “[WORK/GRID]” — tumpukan sekitar dua belas strip thumbnail proyek horizontal tipis, termasuk fragmen yang terlihat seperti “paycard”, “ARCADE”, “par les techs” dan “grandes enseignes”. Thumbnail bersifat fotografis/berwarna, tetapi pada ukuran ini sebagian besar judul tidak terbaca secara jelas — replika pakai strip berlabel + catatan.

### Centre top
- Dua bar hatched abu-abu yang collapsed: “[WORK/DETAILS]” dan “[WORK/IMAGES]”, yang terakhir menampilkan “SCROLL : 0% / 100%”.
- TIDAK ADA detail proyek atau carousel gambar yang terbuka atau terlihat diputar.

### Kolom kanan
- Foto potret pixelated/mosaik hitam-abu-abu, diberi caption di halaman sebagai “Julian Weber Prime”, kira-kira 280×374 px di kanan atas (panel berlabel).
- “[ABOUT]” — header hitam dengan tombol “Open” (TIDAK diklik). Baris pertama: “Co-founder of Kelvara Studio”. Paragraf diringkas: jalannya dari arsitektur ke kewirausahaan via pertukangan dan “anything but” lugas; sangat peduli melakukan sesuatu dengan benar dan membangun perusahaan yang bisa dipercaya orang; selalu bermimpi menjadi bebas, bebas hari ini, dan bangga dengan apa yang ia ciptakan, dengan referensi klien yang TERPOTONG di panel — JANGAN kutip penuh, JANGAN karang referensinya.
- “[AWARDS]” — header “NB. X39”. Kartu turquoise/teal: “W.”, “Honors.”, “Oct 03, 2026”, “Julian Weber Prime.”, “By KELVARA STUDIO / Julian Weber Prime / Jules BERNIER”, dan “gallery winners” di kaki.
- “[STACK]” — barisan tile logo abu-abu: “React Kit”, “Cloud”, “Headless CMS”, “Edge Host”, “Tween Lib”, “3D Lib”, “Smooth Lib”, “Utility CSS”, “Code Editor”, “Codehub”, “Assistant”, “Fruit Co”. Di screenshot browser melaporkan gambar ini sebagai not decoded/loading, tetapi wordmark terlihat di tile — teks saja, jangan klaim logo asli.

### Background / system text (samar, kecil, di tengah bawah)
- “NETWORK — TYPE: ONLINE, PING: 219 MS, HTTP: HTTP/2”
- “SESSION — CURRENT TIME: 05:26:11, SESSION DURATION: 00:04:47, MOUSE SPEED: 0 PX/S, AVERAGE FPS: 15, DISTANCE SCROLLED: 466 PX, CLICKS: 0, HOVER COUNT: 0, KEYS PRESSED: 0”
- “SYSTEM — BROWSER: CHROME 157, OS: UNKNOWN, VIEWPORT: 1919 × 998, DISPLAY: 1X, REFRESH RATE: 60 HZ, LANG: EN-US, TIMEZONE: UTC +3, REGION: ASIA/RIYADH”
- “SHORTCUTS — [T] LANGUAGE, [S] SOUND, [O] CHANGE OBJECT, [D] DARK MODE / LIGHT MODE, [L] RESET LAYOUT, [G] SHOW GRID, [M] MAP, [H] CODEHUB, [E] EXPLODE, [0] PROJECT : FORTUVA, [1] PROJECT : ALTITUDE 202, [2] PROJECT : KELVARA”
- Replika pakai teks sistem live via JS (jam berdetak + durasi sesi + counter scroll + nilai PING/FPS yang berubah-ubah) + catatan.

### Footer / bottom bar
- Tombol kiri bawah: “LINKEDUP ↗”, “CODEHUB ↗”, “PHOTOGRAMM ↗” (dieja “PHOTOGRAMM” di halaman — replika APA ADANYA), “GALLERY ↗” (TIDAK diklik).
- Kanan bawah: “DESIGNED AND DEVELOPED BY KELVARA STUDIO”.

### Scrolling dan animasi
- Tiga percobaan scroll-down dan satu scroll-up dilakukan. TIDAK ADA section, halaman atau konten baru yang muncul di bawah layar pertama; panel yang sama tetap di DOM dan halaman tidak mengungkapkan bagian bawah yang konvensional.
- Scrolling menggerakkan/menyusun ulang panel — misalnya “[WORK/GRID]” tumbuh lebih tinggi dan “[WORK/DETAILS]”/“[WORK/IMAGES]” bergeser posisi — dan counter live “DISTANCE SCROLLED” naik dari 78 PX ke 132 PX, lalu 396 PX, lalu 466 PX (replika pakai rearrangement panel sederhana saat scroll + counter + catatan).
- Gerakan yang benar-benar teramati: jam live berdetak setiap detik (05:20:07 di tampilan pertama hingga 05:31:11 di tampilan homepage terakhir); “SESSION DURATION” menghitung naik (00:04:47 di 05:26:11); “PING” berubah antar tampilan (167 MS, lalu 193 MS, lalu 219 MS, lalu 269 MS di screenshot); “AVERAGE FPS” berubah (18, lalu 15, lalu 14); teks paragraf “[ABOUT]”, yang terbaca di awal, kemudian ditampilkan mid-scramble sebagai simbol acak, mis. “%=BD{DEM}} ]=%DO_JZSI GEY(<” — efek text-scramble, yang durasinya TIDAK dapat ditiming karena tidak terlihat dari awal hingga akhir (replika pakai efek scramble sederhana + catatan).
- TIDAK ADA carousel, slideshow atau efek hover yang terlihat (TIDAK ADA yang di-hover atau diklik; “HOVER COUNT: 0” dan “CLICKS: 0” yang tercatat mengonfirmasi ini).

### Kelima path — 404 application error (404.html)
- Setiap path redirect ke https://julianweberprime.example dan menampilkan halaman rusak yang sama, dengan judul tab browser dalam satu kasus bertuliskan “Application error: a client-side exception has occurred”.
- Satu-satunya heading utama yang terlihat: “APPLICATION ERROR: A CLIENT-SIDE EXCEPTION HAS OCCURRED (SEE THE BROWSER CONSOLE FOR MORE INFORMATION”.
- Halaman sebaliknya hampir kosong putih/abu-abu pucat; header situs (“Julian Weber Prime”, “CREATIVE DEVELOPER”, “PARIS / ROTTERDAM”, “CODEHUB”, enam tombol kontrol) dan tautan footer (“Linkedup”, “Codehub”, “Photogramm”, “Gallery”) dan “CONÇU ET DÉVELOPPÉ PAR KELVARA STUDIO” ada di struktur halaman, tetapi tidak ada pesan 404, tidak ada navigasi kembali ke konten, dan tidak ada konten untuk path yang diminta yang terlihat.
- Prefix Prancis “/fr/” dan wording footer Prancis menunjukkan redirect pergi ke rute 404 lokal Prancis, meskipun homepage dilihat dalam bahasa Inggris di /en.
- Replika pakai SATU halaman 404 berlabel yang sama untuk kelima path (dengan heading error + anotasi “WAJIB diganti seluruhnya begitu observasi live berhasil”); JANGAN bangun halaman /pricing /about /blog /contact /careers terpisah.

## §8. KOMPONEN & INTERAKSI

- Jam live + durasi sesi + counter scroll + PING/FPS berubah-ubah (JS).
- Efek text-scramble pada paragraf [ABOUT] (JS, interval sederhana).
- Scroll menyusun ulang panel [WORK/GRID] dan menggeser [WORK/DETAILS]/[WORK/IMAGES] (JS).
- Enam tombol ikon top bar: non-fungsional.
- Tombol “Open” ([WORK/LIST], [ABOUT]): non-fungsional.
- Tautan footer “LINKEDUP ↗”, “CODEHUB ↗”, “PHOTOGRAMM ↗”, “GALLERY ↗”: tidak diklik; replika tampilkan sebagai tautan non-fungsional.

## §9. ALUR

- Pengunjung: load /en → desktop satu layar → scroll (panel tersusun ulang, counter naik) → tidak ada halaman lain.
- /pricing, /about, /blog, /contact, /careers → redirect /fr/404 → application error.

## §10. RESPONSIF

- Observasi hanya desktop 1919×998; tidak ada data responsif — replika pakai layout desktop fixed yang menyusut wajar (overflow-x hidden).

## §11. YANG TIDAK ADA

- TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA harga, TIDAK ADA section linear, TIDAK ADA konten /pricing /about /blog /contact /careers (hanya application error), TIDAK ADA carousel/slideshow/efek hover yang terlihat.

## §12. YANG BELUM PASTI

- Durasi efek text-scramble tidak dapat ditiming karena tidak terlihat dari awal hingga akhir.
- Objek 3D iridescent: tidak ada gerakan yang teramati dari screenshot — animasi CSS sederhana di replika + catatan.
- Referensi klien di paragraf [ABOUT] terpotong di panel — jangan karang.
- Judul thumbnail [WORK/GRID] sebagian besar tidak terbaca — jangan karang.
- Gambar tile [STACK] dilaporkan not decoded/loading di screenshot, tetapi wordmark terlihat — teks saja.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Jam live berdetak setiap detik | Page load | Jam “CURRENT TIME” berdetak setiap detik: 05:20:07 di tampilan pertama hingga 05:31:11 di tampilan homepage terakhir | tidak tercatat | Terverifikasi |
| 2 | “SESSION DURATION” menghitung naik | Page load | Durasi sesi menghitung naik (00:04:47 di 05:26:11) | tidak tercatat | Terverifikasi |
| 3 | “PING” berubah antar tampilan | Page load | PING berubah antar tampilan: 167 MS, lalu 193 MS, lalu 219 MS, lalu 269 MS di screenshot | tidak tercatat | Terverifikasi |
| 4 | “AVERAGE FPS” berubah | Page load | AVERAGE FPS berubah antar tampilan: 18, lalu 15, lalu 14 | tidak tercatat | Terverifikasi |
| 5 | “DISTANCE SCROLLED” naik saat scroll | Scroll | Counter naik dari 78 PX ke 132 PX, lalu 396 PX, lalu 466 PX | tidak tercatat | Terverifikasi |
| 6 | Scrolling menyusun ulang panel | Scroll | “[WORK/GRID]” tumbuh lebih tinggi dan “[WORK/DETAILS]”/“[WORK/IMAGES]” bergeser posisi saat scroll; tidak ada konten baru yang muncul | tidak tercatat | Terverifikasi |
| 7 | Efek text-scramble pada paragraf [ABOUT] | Page load | Teks paragraf [ABOUT] yang terbaca di awal kemudian ditampilkan mid-scramble sebagai simbol acak, mis. “%=BD{DEM}} ]=%DO_JZSI GEY(<” | tidak tercatat | Terverifikasi |
| 8 | Animasi objek 3D iridescent tengah | Page load | Tidak ada gerakan objek yang teramati dari screenshot; objek tampak statis di semua tampilan | tidak tercatat | BELUM terverifikasi |
| 9 | Loader | Page load | TIDAK ADA loader, splash screen atau indikator progress yang terlihat baik saat load pertama maupun reload; desktop sudah sepenuhnya ada di screenshot pertama | tidak tercatat | TIDAK ada |
| 10 | Carousel / slideshow | Page load | TIDAK ADA carousel, slideshow atau efek hover yang terlihat (tidak ada yang di-hover atau diklik; “HOVER COUNT: 0” dan “CLICKS: 0” tercatat) | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.