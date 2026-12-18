# Spesifikasi — Clearway 88 (batch 206, #1029)

Situs: https://clearway88.example — portofolio Clearway 88, 3D artist dan desainer Berlin.
Sumber: laporan inspeksi visual batch 206 (`inspeksi-visual-batch206-2026-11-28.md`, bagian #1029).

## §1 Ringkasan
Homepage single-page: latar biru pucat, kubus 3D hitam miring di tengah-kanan, daftar 10 proyek ber-outline besar di kiri (proyek aktif terisi biru), "Clearway 88" + pill "CONTACT" kanan atas, "BERLIN, GERMANY" dan jam CET live kanan bawah, loading screen hitam singkat saat load/reload. Scroll memutar daftar proyek dan mengubah warna latar + kubus; footer/About tidak pernah tercapai visual. Semua sub-halaman adalah 404 yang sama. Tidak ada harga, testimoni, atau statistik.

## §2 Struktur halaman
- `index.html` — homepage lengkap (tanpa H1 — tidak ada H1 yang terverifikasi visual).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404", "THIS PAGE DOESN'T EXIST", tombol "/HOME", latar biru pucat. Judul tab "Clearway 88 - Page not found".
- Judul tab homepage: "Clearway 88".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — stage
- Latar awal biru pucat; kubus 3D hitam miring di tengah-kanan, menampilkan gambar proyek di sisinya (first load: "HIGHSNOBIETY" di sisi atas dan close-up mata di sisi depan; setelah reload: gambar notebook untuk "SENSE"). Gambar kubus dibangun sebagai panel berlabel (bukan gambar).
- Kanan atas: "Clearway 88" dan pill "CONTACT".
- Kanan bawah: "BERLIN, GERMANY" dan jam CET live (00:31 → 00:32 → 00:33; data live per-kunjungan, di build dirender lewat script zona Europe/Berlin).
- Kiri: daftar proyek besar ber-outline, proyek aktif terisi biru.
- Loading screen: hitam, "LOADING: 96%" (first load) / "LOADING: 22%" (reload) + pill "Clearway 88" di tengah, hilang sendiri tanpa interaksi. Di build overlay loading dihapus script setelah load (durasi penghilangan tidak diukur — pilihan replika, lihat §12).

## §4 Homepage — daftar proyek
10 nama proyek, tanpa deskripsi (tidak ada deskripsi di laporan): SENSE, TRIDENT, VIBE CHECK, GEMINI, NOT IN MIAMI, KSAWERY, BVLGARI, B.ZERO1, ASAP ROCKY, HIGHSNOBIETY. Scroll memutar daftar (mis. "SENSE" muncul lagi setelah "NOT IN MIAMI", "ASAP ROCKY" setelah "B.ZERO1").

## §5 Homepage — About dan footer (listing-only)
- Heading listing-only (bukan H1–H3 yang terverifikasi visual): H2 "" (kosong), H3 "" (kosong), H3 "ABOUT", H3 "Clearway 88 © 2025" — dibangun sebagai teks biasa + panel catatan.
- Teks About (diringkas dari listing): Clearway 88 adalah 3D artist dan desainer berbasis Berlin yang bekerja di fashion, teknologi, dan budaya; spesialisasi 3D design, interactive work, CGI, AR, animation, motion design. Klien terpilih: Bvlgari, Highsnobiety, Meta, Google, Gemini, Trident, A$AP Rocky, Sense.
- Footer listing-only (tidak pernah tercapai visual): "E-MAIL", "hello@clearway88.example", "INSTAGRAM", "LINKEDIN", "X". Tidak ada alamat jalan atau nomor telepon.

## §6 Sub-halaman (semua 404)
- H1: "404" (giant outlined).
- Teks: "THIS PAGE DOESN'T EXIST".
- Tombol: "/HOME" (pill putih).
- Latar biru pucat. Tidak ada konten lain.

## §7 Warna dan tipografi
- Latar biru pucat (#cfe3f5 di build — nilai perkiraan dari screenshot); warna latar berubah per proyek (biru pucat, kuning, dan warna lain — nilai tepat per proyek tidak tercatat, palet pucat di build adalah perkiraan, lihat §12).
- Teks gelap; daftar proyek ber-outline; proyek aktif biru.
- Font: system-ui (tidak ada file CSS yang dapat dijangkau terminal — lihat §11).

## §8 Animasi — ringkasan
Kubus 3D miring/berputar dan mengganti gambar sisi saat proyek terpilih berubah; warna latar berubah per proyek; jam Berlin berdetik; persentase loading bertambah saat load/reload. Tidak ada video.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kubus 3D berputar / berganti sisi | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 2 | Warna latar berubah per proyek | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | Daftar proyek berputar (loop) saat scroll | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 4 | Jam Berlin live (CET) | jam live Berlin (CET) — interval tick tidak dinyatakan (hanya perubahan menit 00:31 → 00:32 → 00:33 yang teramati) | tidak tercatat | Terverifikasi |
| 5 | Loading screen hitam (LOADING: 96% / 22%) | tidak tercatat (durasi hilang tidak diukur; hilang sendiri) | tidak tercatat | Terverifikasi |
| 6 | Footer tidak pernah tercapai (scroll looping daftar proyek) | keadaan loop persisten (scroll tidak mencapai footer) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Kubus 3D: tilt awal | tidak tercatat (posisi statis di screenshot; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Proyek aktif terisi biru | tidak tercatat (perubahan status saat scroll; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada panel pemblokir / banner | tidak tercatat (tidak ada panel pemblokir yang teramati; bukan elemen berwaktu) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 7/20.

## §9 Media
- Video: 0 di listing homepage dan 404.
- Iframe: 0 di listing.
- Gambar: 0 HTML images decoded di setiap screenshot; gambar kubus/proyek bukan elemen HTML img di listing — tidak dibangun (0 elemen img di build).

## §10 Responsif
Tidak ada breakpoint terukur (tidak ada CSS yang dapat dijangkau terminal). Daftar proyek mengecil di bawah 600px di build.

## §11 Catatan teknis
- Terminal PARTIAL: homepage 18.693 byte, HTTP 200; TIDAK ADA href CSS dan TIDAK ADA inline `<style>` di HTML mentah (Next.js/Turbopack — CSS diinjeksikan lewat JS, tidak ada file CSS yang dapat dijangkau); 0 `<h1>` di HTML mentah; 0 `<video>`; 0 `<iframe>`; 0 literal "USD".
- JSON-LD di HTML mentah: Person, jobTitle "Creative Web Developer", Berlin, knowsAbout Three.js / WebGL / GLSL / React / GSAP (dicatat di §12; build mengikuti browser).

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: 0 `<h1>` di HTML mentah; di browser juga tidak ada H1 yang terverifikasi visual pada homepage — build tidak memakai `<h1>` di index.html.
- Warna latar per proyek: hanya "biru pucat, kuning, dan warna lain" yang tercatat; nilai hex per proyek tidak tercatat — palet pucat di build adalah perkiraan dan menunggu verifikasi Moy.
- Durasi hilangnya loading screen tidak diukur; penghapusan overlay setelah 800 ms di build adalah pilihan replika.
- JSON-LD (Person, Creative Web Developer, Three.js/WebGL/GLSL/React/GSAP) tercatat dari HTML mentah, tidak dibangun di halaman.
