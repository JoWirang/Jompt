# SPESIFIKASI REPLIKA — Note & Type Studio

- URL: https://notetypestudio.example
- JENIS SITUS: Company profile studio desain pengalaman interaktif (arsip beku, copyright 1995–2017)
- Tanggal observasi: 27 Nov 2026 (13:43–13:44 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Note & Type Studio
- URL: https://notetypestudio.example (tidak ada redirect)
- Judul tab homepage: "Note & Type Studio - designing the interactive experience"
- Bahasa: Inggris.
- Jenis: situs studio desain lama (arsip beku) — satu viewport merah di homepage, halaman putih di /about dan /contact.

## §2. PETA SITUS

- Banyak halaman. Halaman yang dibuka langsung: /pricing, /about, /blog, /contact, /careers.
- /pricing → 404 Apache polos (judul tab "404 Not Found"; H1 "Not Found"; "The requested URL was not found on this server."; "Apache/2.4.69 Server at notetypestudio.example Port 80").
- /about → LOADED (https://notetypestudio.example); TIDAK ada H1 — heading yang terlihat adalah teks tebal "Note & Type Studio consulting".
- /blog → 404 Apache polos identik dengan /pricing.
- /contact → LOADED (https://notetypestudio.example); TIDAK ada H1 — label halaman saat ini adalah teks gambar "contact us" di navigasi atas.
- /careers → 404 Apache polos identik dengan /pricing.

## §3. PALET WARNA

- Homepage: latar merah solid; grafis tengah; teks biru untuk tautan; wordmark merah di halaman putih.
- Halaman /about dan /contact: latar putih; wordmark merah; navigasi gambar; teks hitam; aksen oranye untuk item navigasi aktif.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; wordmark "Note & Type Studio" sebagai teks gambar; body copy kecil di /about dan /contact.

## §5. LAYOUT UMUM

- Homepage: satu layout tabel terpusat di latar merah solid; TIDAK ada header konvensional, announcement bar, search box, atau call-to-action bar. Wordmark dan navigasi berbasis gambar.
- /about dan /contact: wordmark merah di kiri atas, navigasi gambar di atas, sub-navigasi kiri (di /about), dan footer tautan.
- TIDAK ada loader, cookie banner, pop-up, atau sign-in prompt.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport, dari atas ke bawah):
1. Grafis tengah merah (wordmark "Note & Type Studio" + "over 25 years designing the interactive experience"; kolom gambar floppy disk, CD, "://www", mouse; navigasi gambar kanan + "617 • 969 • 0288" dan "hello@notetypestudio.example")
2. Baris tautan teks biru "portfolio | services | client projects | about us | contact | accessibility"
3. Baris copyright "(c) Copyright Note & Type Studio 1995 - 2017"

/about: wordmark + navigasi atas + sub-navigasi kiri ("company", "people", "client list") + copy perusahaan + lokasi + footer.
/contact: wordmark + navigasi atas + grafis outline + lokasi + peta "map & directions" + footer.
/pricing, /blog, /careers → SATU 404 Apache polos identik.

## §7. PER SECTION

### Homepage
- Latar merah solid; satu layout tabel terpusat.
- Kiri: wordmark "Note & Type Studio" dengan baris "over 25 years designing the interactive experience" di bawahnya. Wordmark ini adalah teks gambar — TIDAK ada elemen h1 di konten halaman yang diekstrak browser; dibangun sebagai div, BUKAN h1.
- Tengah: kolom vertikal gambar (floppy disk di atas, CD di bawahnya, "://www" di bawahnya, dan mouse komputer pink/beige di bawah) — dibangun sebagai panel berlabel.
- Kanan: daftar navigasi gambar "portfolio", "services", "client projects", "about us", "contact", "accessibility", dengan "617 • 969 • 0288" dan "hello@notetypestudio.example" di area gambar yang sama.
- Di bawah grafis: baris tautan teks biru "portfolio | services | client projects | about us | contact | accessibility".
- TIDAK ada tombol, paragraf hero lain, harga, statistik, testimoni, atau copy tambahan.
- Sticky: tidak berlaku — halaman muat dalam satu viewport dan tiga langkah scroll tidak menggerakkan konten.
- Loading: saat load pertama browser melaporkan 1 decoded dan 20 pending HTML images; pada observasi berikutnya 21 decoded, 0 pending, 0 unavailable. Tidak ada loader atau spinner yang terlihat.

### Footer homepage
- Tautan: "portfolio | services | client projects | about us | contact | accessibility" (tautan teks biru bergaris bawah, dipisah "|").
- Email: "hello@notetypestudio.example" (di area gambar kanan; huruf kecil).
- Telepon: "617 • 969 • 0288" (di area gambar kanan).
- Copyright: "(c) Copyright Note & Type Studio 1995 - 2017".
- TIDAK ada alamat jalan, tautan sosial, tautan legal, atau form newsletter di footer homepage.

### /about
- Judul tab: "the company - about us - Note & Type Studio - designing the interactive experience".
- TIDAK ada H1 — heading yang terlihat adalah teks tebal "Note & Type Studio consulting"; dibangun sebagai div, BUKAN h1.
- Halaman putih dengan wordmark merah "Note & Type Studio" di kiri atas, navigasi gambar atas ("portfolio", "services", "client projects", "about us" disorot oranye, "contact", "accessibility"), sub-navigasi kiri ("company", "people", "client list").
- Copy: "the new studioSM provides consulting on cross-media publishing strategies, interactive new media design, market research and analysis, and training. Established in 1983, Note & Type Studio has served both developers and end-users of computer-based products and services."
- Copy lanjutan: "Contracts have included Website development and prototyping, user interface design, product definition and specification, technology evaluation, project management, usability testing and system analysis, user training, market surveys, business plan development, and purchase recommendations for major corporate buyers." dan "Members of Note & Type Studio are contributing editors for various industry publications, and are speakers at industry conferences."
- Lokasi: "Note & Type Studio is located in Newton, Massachusetts, in the greater Boston area. Please contact us at:" diikuti "Note & Type Studio", "47 Page Road", "Newtonville, MA 02460-1534", "617-969-0288 voice", dan "hello@notetypestudio.example".
- Footer: tautan "home | portfolio | services | client projects | about us | contact | accessibility" dan "(c) Copyright Note & Type Studio 1995 - 2015" — tahun akhir 2015 di sini, bukan 2017 seperti di homepage (perbedaan direplikasi apa adanya per halaman).

### /contact
- Judul tab: "contact us - Note & Type Studio - designing the interactive experience".
- TIDAK ada H1 — label halaman saat ini adalah teks gambar "contact us" di navigasi atas (disorot/digarisbawahi oranye); dibangun sebagai div, BUKAN h1.
- Halaman putih dengan wordmark merah "Note & Type Studio", navigasi gambar atas ("portfolio", "services", "client projects", "about us", "contact" disorot, "accessibility"), grafis outline pucat besar berupa floppy disk, CD, dan mouse di kiri (panel berlabel).
- Lokasi yang sama seperti /about: "Note & Type Studio is located in Newton, Massachusetts, in the greater Boston area. Please contact us at:" diikuti dengan warna merah "Note & Type Studio", "47 Page Road", "Newtonville, MA 02460-1534", "617-969-0288 voice", dan "hello@notetypestudio.example" (huruf besar seperti yang tampil di halaman ini).
- Di bawahnya gambar peta kecil ber-caption "map & directions" dan tautan/gambar "open map page". TIDAK ada form kontak yang terlihat.
- Footer: tautan "home | portfolio | services | client projects | about us | contact | accessibility" dan "(c) Copyright Note & Type Studio 1995 - 2015".

### /pricing, /blog, /careers — SATU 404 Apache polos identik
- Judul tab: "404 Not Found". H1: "Not Found". Outcome: 404.
- Halaman error Apache putih polos. Teks persis: "The requested URL was not found on this server." dan "Apache/2.4.69 Server at notetypestudio.example Port 80". Tidak ada harga, rencana, blog, lowongan, atau navigasi situs yang terlihat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar termuat bertahap | Load | Saat load pertama browser melaporkan 1 decoded dan 20 pending HTML images; pada observasi berikutnya 21 decoded, 0 pending, 0 unavailable | gambar dimuat tanpa animasi/transisi di CSS (0 'transition'/'animation' di CSS + HTML) | Terverifikasi |
| 2 | Scroll tidak menggerakkan konten | Scroll | Tiga langkah scroll 0,7 layar tidak menggerakkan konten; halaman muat dalam satu viewport | halaman satu viewport, layout tabel; 0 animasi/scroll di CSS | Terverifikasi |
| 3 | Loader / spinner | Load | Tidak ada loader overlay, spinner, atau progress indicator yang terlihat | tidak ada elemen loader di HTML mentah; 0 'loader' di CSS | TIDAK ada |
| 4 | Cookie dialog / banner | Load | Tidak ada cookie banner, pop-up, atau sign-in prompt yang terlihat | tidak ada elemen cookie di HTML mentah; 0 'cookie' di CSS | TIDAK ada |
| 5 | Pop-up | Load / Scroll | Tidak ada pop-up yang terlihat | tidak ada elemen pop-up/modal di HTML mentah | TIDAK ada |
| 6 | Animasi grafis tengah | Load | Grafis tengah, wordmark, dan navigasi statis di setiap screenshot | tidak ada animasi di CSS (0 @notetypestudio, 0 animation) | TIDAK ada |
| 7 | Video hero | Load | Tidak ada video player yang terlihat; grafis tengah statis | 0 <video> di HTML mentah | TIDAK ada |
| 8 | Announcement bar | Load | Tidak ada announcement bar yang terlihat | tidak ada announcement bar di HTML mentah | TIDAK ada |
| 9 | Header sticky | Scroll | Tidak ada header konvensional; halaman berupa layout tabel tunggal yang muat satu viewport | tidak ada header di HTML mentah (layout tabel, navigasi berupa gambar) | TIDAK ada |
| 10 | Hover / rollover / animasi state | Hover | Tidak ada elemen yang di-hover atau diklik, dan tidak ada gerakan antar screenshot — perilaku rollover tidak dapat dikonfirmasi | a:hover hanya ganti warna, tanpa transisi di CSS | BELUM terverifikasi |
| 11 | Sub-halaman "people" dan "client list" di /about | Klik | Kedua sub-halaman tidak dibuka (bukan bagian tugas) — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Peta "open map page" di /contact | Klik | Gambar peta dan tautan "open map page" tidak diklik — apakah mengarah ke peta yang berfungsi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan. Tidak ada: 7 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Navigasi berbasis gambar (homepage, /about, /contact) — tautan tidak diklik, jadi URL tujuan tidak terverifikasi.
- Sub-navigasi /about ("company", "people", "client list") — tidak dibuka.
- Gambar peta "map & directions" dan "open map page" di /contact — tidak diklik.
- TIDAK ada loader, cookie banner, pop-up, form, atau video.
- TIDAK ada animasi yang terlihat antar screenshot.

## §9. ALUR

- Tidak ada alur yang terverifikasi (tidak ada tautan yang diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada H1 di homepage, /about, atau /contact (semua heading adalah teks gambar atau teks tebal).
- Tidak ada halaman /pricing, /blog, atau /careers yang dimuat (semuanya 404 Apache polos).
- Tidak ada harga, statistik, testimoni, atau form kontak.
- Tidak ada loader, cookie banner, pop-up, atau video.
- Tidak ada alamat di footer homepage (alamat hanya di /about dan /contact).

## §12. YANG BELUM PASTI

- Tujuan tautan: tidak ada tautan yang diklik, jadi URL tujuan navigasi homepage, /about, dan /contact, tautan footer, "people", "client list", "open map page", dan tautan email tidak dapat dikonfirmasi.
- Semantik heading homepage: headline adalah teks gambar, jadi tidak ada h1 yang dapat dikonfirmasi; demikian pula tidak ada h1 yang ditemukan di konten /about atau /contact yang diekstrak, tapi sumber HTML tidak diperiksa (DevTools tidak dibuka).
- Warna, typeface, ukuran font, dan nama file gambar yang persis: tidak ditampilkan di halaman dan tidak diukur.
- State hover, focus, rollover, atau animasi: tidak ada elemen yang di-hover atau diklik, dan tidak ada gerakan yang terlihat antar screenshot, jadi perilaku rollover atau animasi tidak dapat dikonfirmasi.
- Apakah gambar "map & directions" atau tautan "open map page" mengarah ke peta yang berfungsi: tidak diklik, jadi tidak terverifikasi.
- Sub-halaman /about "people" dan "client list": tidak dibuka (bukan bagian tugas), jadi isinya tidak dapat diverifikasi.
- Konten pricing, blog, dan careers: URL itu mengembalikan halaman 404 Apache, jadi tidak ada konten semacam itu di alamat tersebut seperti yang teramati; apakah konten setara ada di alamat berbeda (mis. /portfolio/, /services/, atau /clientprojects/) tidak diuji, karena bukan bagian tugas.
- Konten di bawah area terlihat di /about atau /contact: halaman tampak muat dalam viewport tanpa konten scrollable yang ditampilkan, tapi tidak ada scrolling yang ditentukan untuk halaman itu dan tidak ada konten lebih lanjut yang terlihat.
- Telepon dan email homepage hanya muncul di dalam gambar, jadi dikutip seperti yang tampil di gambar, bukan sebagai teks yang dapat dipilih.
- Durasi animasi tidak diukur.
