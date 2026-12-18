# SPESIFIKASI REPLIKA — veloracollective.example

- URL: https://veloracollective.example (tidak ada redirect yang teramati)
- JENIS SITUS: Single-screen visual / waiting list — satu viewport tetap tanpa scroll + kelima sub-halaman 404 (template Nuxt)
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual, kecuali nilai dari inspeksi terminal (lihat prompt-final). Tidak ada harga di situs ini.

## §1. IDENTITAS

- Nama situs: veloracollective.example
- URL: https://veloracollective.example
- Judul tab homepage: "veloracollective.example"
- Bahasa: Inggris.
- Jenis: satu viewport tetap (tanpa H1, tanpa header/nav, tanpa section, tanpa footer) + /pricing, /about, /blog, /contact, /careers semuanya halaman 404 template Nuxt (H1 "404").

## §2. PETA SITUS

- / (homepage) — LOADED: satu scene layar penuh — latar abu-abu pucat, CD/disc besar warna-warni di tengah, garis diagonal hijau terang, kartu kecil "veloracollective.example" + tombol "Join the waiting list" di bawah tengah. Tidak ada section.
- /pricing — 404 (tab "404 - Page not found: /pricing | Nuxt", H1 "404", copy "Page not found: /pricing").
- /about — 404 (tab "404 - Page not found: /about | Nuxt", H1 "404", copy "Page not found: /about").
- /blog — 404 (tab "404 - Page not found: /blog | Nuxt", H1 "404", copy "Page not found: /blog").
- /contact — 404 (tab "404 - Page not found: /contact | Nuxt", H1 "404", copy "Page not found: /contact").
- /careers — 404 (tab "404 - Page not found: /careers | Nuxt", H1 "404", copy "Page not found: /careers").

## §3. PALET WARNA

- Homepage: latar abu-abu pucat / off-white; disc besar iridescent (pita warna pink, hijau, biru, oranye seperti pelangi); garis diagonal hijau terang melintasi disc; kartu bawah tengah pucat; tombol "Join the waiting list" pill hitam dengan teks putih.
- Halaman 404: putih di atas memudar ke gradien hijau mint / biru pucat di bawah; "404" hitam sangat besar di tengah.

## §4. HEADER

- Tidak ada. Tidak ada header situs, menu navigasi, logo bar, atau link di atas halaman.
- Sticky header: tidak berlaku — tidak ada header yang terlihat untuk diuji.
- Tidak ada announcement bar, loader/spinner, cookie dialog, atau pop-up.

## §5. URUTAN SECTION HOMEPAGE

- Tidak ada section. Homepage adalah satu viewport tetap tanpa H2, tanpa blok copy, tanpa statistik, tanpa daftar fitur, tanpa testimonial, dan tanpa link selain kontrol yang tercantum di §7.
- Scrolling: tiga langkah scroll-down ~0,7 layar dilakukan. Halaman tidak bergerak di langkah mana pun — scene satu layar yang sama tetap terlihat, tanpa scrollbar atau konten tambahan yang terungkap.
- Footer: tidak ada yang dicapai dan tidak ada yang terlihat. Tidak ada konten footer, link footer, baris copyright, link sosial, atau detail kontak di viewport atau di konten halaman. Karena halaman tidak bisa di-scroll, tidak ada "bawah" yang bisa dicapai.

## §6. HARGA & STATISTIK

- Tidak ada. Tidak ada harga, mata uang, tier harga, plan, atau link pembelian di mana pun di homepage.

## §7. DETAIL HOMEPAGE

- H1: TIDAK ADA H1. DOM halaman tidak berisi elemen heading. Satu-satunya teks besar adalah teks generik "veloracollective.example" di kartu bawah-tengah.
- Copy hero: tidak ada headline, subheading, atau paragraf hero. Seluruh halaman adalah satu visual layar penuh: latar abu-abu pucat / off-white dengan CD/disc besar iridescent di tengah, dilintasi garis diagonal hijau terang yang tipis, dan kartu kecil pucat di bawah tengah.
- Teks kartu, dikutip persis: "veloracollective.example".
- Kontrol kartu, baris atas: tombol "i" kecil berlingkar di kiri, deretan titik-titik kecil di tengah, dan toggle abu-abu (checkbox, tampak off/tidak dicentang) di kanan. Label/fungsi ketiganya tidak terverifikasi — tidak diklik.
- Pojok kiri atas: dua tombol ikon kotak kecil tanpa label teks yang terlihat. Fungsinya tidak terverifikasi — tidak diklik.
- Tombol hero, dikutip persis: "Join the waiting list" — tombol pill hitam dengan teks putih di bawah kartu. Tidak diklik, jadi tujuan/fungsinya tidak terverifikasi.
- Tidak ada teks, tombol, atau link hero lain yang terlihat.
- Reload: homepage di-reload satu kali. URL dan judul tidak berubah setelah reload: https://veloracollective.example "veloracollective.example". Segera setelah reload, frame pertama yang tertangkap menunjukkan disc dalam close-up ekstrem, memenuhi seluruh frame, dengan lubang tengahnya terlihat di kanan bawah dan kartu tidak terlihat. Pengamatan berikutnya menunjukkan framing normal lagi (disc di tengah, kartu terlihat di bawah). Hal ini konsisten dengan gerakan zoom-out/intro atau disc yang jatuh ke arah kamera, tetapi penyebab pastinya tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Disc jatuh/berputar 3D (disc-tumble) | Load | CD/disc terus jatuh/berputar dalam 3D. Orientasinya berbeda di screenshot berurutan: disc oval miring, lalu oval lebih tegak, lalu irisan diagonal tipis nyaris edge-on, dan, segera setelah reload, close-up ekstrem memenuhi frame. Disc tidak pernah diam di satu pose tetap | tidak tercatat | Terverifikasi |
| 2 | Kilau iridescent disc | Load | Pita warna pink, hijau, biru, dan oranye seperti pelangi bergerak di permukaan disc saat sudutnya berubah | tidak tercatat | Terverifikasi |
| 3 | Garis diagonal hijau | Load | Dua garis paralel panjang plus beberapa dash/tanda hijau pendek berubah posisi/sudut sedikit antar capture, tampak bergerak bersama atau melintasi disc | tidak tercatat | BELUM terverifikasi |
| 4 | Close-up setelah reload (intro zoom-out) | Load | Setelah satu reload, disc tampak sangat besar/dekat lalu kembali ke framing normal; mungkin intro zoom-out atau bagian dari gerakan jatuh yang sama; penyebab pasti tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | Fade-in / fade-out (kartu) | Load | Fade masuk/keluar; kartu tampak statis di view yang tertangkap | 0,2s | BELUM terverifikasi |
| 6 | Shake | Load | Goyang horizontal (translateX ±10px); tidak teramati di browser | 0,5s, linear | BELUM terverifikasi |
| 7 | Spinner 12-bar (landing-card-spinner) | Load | Spinner 12 bar ada di HTML mentah (.landig-card-spinner, bar1–bar12, rotate 0–330°); tidak ada spinner yang terlihat di view browser mana pun | 1s, linear infinite | BELUM terverifikasi |
| 8 | Video | Load | Tidak ada video player, tombol play, kontrol video, atau elemen video di konten halaman | 0 <video> di HTML mentah | TIDAK ada |
| 9 | Cookie dialog / pop-up | Load | Tidak ada banner cookie, dialog consent, pop-up newsletter, atau overlay lain di homepage, sebelum/sesudah scroll, atau setelah reload | 0 elemen cookie/dialog di HTML mentah | TIDAK ada |
| 10 | Transisi umum (hover/fokus) | Hover | Token transisi ada di CSS; hover tidak diuji di browser | 0,05s / 0,1s / 0,2s, linear | BELUM terverifikasi |
| 11 | Scroll halaman | Scroll | Halaman tidak bergerak saat di-scroll; satu viewport tetap, tanpa scrollbar | tidak ada scroll — viewport tetap (terverifikasi observasi) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Tombol "Join the waiting list", dua tombol ikon kiri atas, tombol "i" berlingkar, dan toggle kartu: tidak ada yang diklik — fungsi/tujuan tidak terverifikasi.
- Scroll: halaman tidak bergerak (lihat §5).
- Tidak ada form, field isian, atau dialog di homepage.
- Semua link/tombol di halaman 404 ("Go back home"): tidak diklik — tujuan tidak terverifikasi selain labelnya.

## §9. SUBPAGE

- Kelima sub-page dibuka via URL langsung, hanya atas halaman yang teramati, observasi saja. Kelimanya mengembalikan template 404 Nuxt yang sama. Tidak ada redirect di satu pun: final URL = requested URL di setiap kasus.
- /pricing — Requested: https://veloracollective.example — Final: https://veloracollective.example — Redirect: tidak ada. Tab: "404 - Page not found: /pricing | Nuxt". Hasil: 404. H1: "404". Copy (persis): "Page not found: /pricing". Satu-satunya link/tombol: "Go back home" (tombol pill putih, di tengah). Tidak diklik, jadi tujuannya tidak terverifikasi selain labelnya. Tidak ada harga. Tidak ada konten pricing sama sekali. Tidak ada header/nav, announcement bar, cookie dialog, atau footer. Desain: putih di atas memudar ke gradien hijau mint / biru pucat di bawah; "404" hitam sangat besar di tengah.
- /about — Requested: https://veloracollective.example — Final: https://veloracollective.example — Redirect: tidak ada. Tab: "404 - Page not found: /about | Nuxt". H1: "404". Copy: "Page not found: /about". Tombol: "Go back home". Tidak ada harga, konten, header/nav, announcement bar, cookie dialog, atau footer. Desain sama seperti /pricing.
- /blog — Requested: https://veloracollective.example — Final: https://veloracollective.example — Redirect: tidak ada. Tab: "404 - Page not found: /blog | Nuxt". H1: "404". Copy: "Page not found: /blog". Tombol: "Go back home". Desain sama.
- /contact — Requested: https://veloracollective.example — Final: https://veloracollective.example — Redirect: tidak ada. Tab: "404 - Page not found: /contact | Nuxt". H1: "404". Copy: "Page not found: /contact". Tombol: "Go back home". Desain sama.
- /careers — Requested: https://veloracollective.example — Final: https://veloracollective.example — Redirect: tidak ada. Tab: "404 - Page not found: /careers | Nuxt". H1: "404". Copy: "Page not found: /careers". Tombol: "Go back home". Desain sama.

## §10. FOOTER

- Tidak ada footer. Tidak ada konten footer, link footer, baris copyright, link sosial, atau detail kontak di homepage atau di halaman 404.

## §11. ALUR (FLOW)

- Homepage: load (scene disc langsung tampil) → scroll 3 langkah (halaman tidak bergerak) → reload (disc close-up ekstrem sesaat, lalu framing normal).
- Sub-page: navigasi langsung via URL; kelima URL → template 404 Nuxt yang sama, tanpa redirect.

## §12. YANG BELUM PASTI

- Fungsi dan tujuan tombol "Join the waiting list", dua tombol ikon kiri atas, tombol "i" berlingkar, dan toggle kartu tidak terverifikasi — tidak ada yang diklik, dan tidak ada yang punya label teks yang menjelaskan.
- Apakah disc homepage adalah WebGL/3D, canvas, atau teknik lain tidak terverifikasi (tanpa DevTools). Di HTML mentah tidak ada elemen <canvas>.
- Apakah garis hijau adalah animasi terpisah atau bergerak bersama disc tidak terverifikasi.
- Apakah close-up setelah reload adalah animasi intro atau bagian dari gerakan jatuh yang berkelanjutan tidak terverifikasi.
- Apakah link "Go back home" di halaman 404 kembali ke https://veloracollective.example tidak terverifikasi — tidak diklik.
- Apakah kelima sub-page ada di URL lain tidak dicek; hanya lima URL persis yang diberikan yang dibuka.
- Tidak ada konten footer, pricing, about, blog, contact, atau careers di URL yang dicek — kelima sub-page adalah 404, dan homepage tidak punya footer atau section untuk dilaporkan.
- Tidak ada cookie dialog, pop-up, announcement bar, header/nav, H1, harga, atau video yang ditemukan, jadi tidak ada yang bisa digambarkan selain ketiadaannya seperti teramati.
- H1 counts: 0/1/1/1/1/1. §8A: 2V / 6B / 3X.
