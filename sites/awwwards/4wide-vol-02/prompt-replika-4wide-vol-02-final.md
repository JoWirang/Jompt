# PROMPT FINAL — REPLIKA Kestrel Studio 36

Bangun ulang website Kestrel Studio 36 (https://kestrelstudio36.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim (termasuk teks Jepang). Jangan ubah angka/harga/tanggal. Opsi budget /contact ("10万円未満" dst.) adalah opsi budget form, BUKAN harga — tampilkan apa adanya, jangan konversi. Homepage satu viewport: daftar Works berputar vertikal mengikuti scroll, strip gambar bergeser sedikit. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Kestrel Studio 36

- URL: https://kestrelstudio36.example
- Jenis situs: portofolio / studio (studio web kreatif, satu orang)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kestrel Studio 36 (Kestrel Studio 36; judul halaman "Kestrel Studio 36 | Kestrel Studio 36")
- URL: https://kestrelstudio36.example
- Jenis situs: portofolio / studio (studio web kreatif — Tomoya Okada, Sole Proprietor, berbasis di Aichi)
- Tanggal observasi: 26 Nov 2026 19:09–19:14 +03 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Kestrel Studio 36 | Kestrel Studio 36"
- Bahasa situs: Jepang + Inggris (nav Inggris; logo "Kestrel Studio 36 ホーム")

## §2. PETA SITUS

Situs BANYAK HALAMAN (nav: About, Service, Works, Awards & Press, Notes, Contact). /about dan /contact termuat; /pricing, /blog, /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 ("404 Not Found | Kestrel Studio 36 - Kestrel Studio 36", heading "404 Not Found :(") |
| About | /about | Termuat ("About | Kestrel Studio 36 - Kestrel Studio 36"; profil "Tomoya Okada", "Sole Proprietor"; footer "Get in Touch", "© 2026 Kestrel Studio 36", "Privacy Policy", "Awwwards", "The FWA") |
| Blog | /blog | 404 (judul dan heading 404 yang sama seperti /pricing) |
| Contact | /contact | Termuat ("Contact | Kestrel Studio 36 - Kestrel Studio 36"; form kontak dengan opsi budget — lihat §7) |
| Careers | /careers | 404 (judul dan heading 404 yang sama seperti /pricing) |
| Service | /service/ | Tujuan nav terverifikasi (https://kestrelstudio36.example); halaman tidak dibuka |
| Works | (nav "Works") | Tidak dibuka/diuji |
| Awards & Press | (nav "Awards & Press") | Tidak dibuka/diuji |
| Notes | (nav "Notes") | Tidak dibuka/diuji |

Catatan peta situs:

- Tujuan nav yang terverifikasi: "About" → https://kestrelstudio36.example "Service" → https://kestrelstudio36.example "Contact" → https://kestrelstudio36.example
- Halaman 404 menampilkan header/nav yang sama dan tautan "Back to Top".
- Kode status HTTP disimpulkan dari judul/konten halaman yang ditampilkan browser, bukan dari log jaringan.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar utama |
| Putih | #FFFFFF | Teks utama, marka logo |
| Abu-abu | #8A8A8A | Teks sekunder, garis grid vertikal samar |

## §4. TIPOGRAFI

- Font serif untuk daftar works (teramati).
- Font sans-serif untuk heading tengah dan nav (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Desain layar penuh satu viewport; header di atas; daftar works serif di kolom kiri sempit; strip gambar greyscale horizontal di tengah; heading sans/serif di tengah menutupi strip; "Scroll to explore" di kanan bawah.
- Garis grid vertikal abu-abu samar tipis di seluruh layar.
- Tidak ada fotografi berwarna atau warna cerah yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport, dari atas ke bawah):

1. Header: logo "Kestrel Studio 36 ホーム" (marka bergaya "W" putih, kiri atas), nav utama "メインナビゲーション": "About", "Service", "Works", "Awards & Press", "Notes", "Contact" (Contact di paling kanan)
2. Hero: heading tengah (H1) "Made with", baris "Design & Development, based in Aichi."
3. Daftar Works (kolom kiri, berputar vertikal — delapan judul yang sama berulang)
4. Strip gambar greyscale horizontal di tengah (di belakang/di sekitar heading tengah)
5. "Scroll to explore" (kanan bawah)

Tidak ada section terpisah dan tidak ada footer dalam konten homepage. Scroll ke bawah dua layar tidak mengungkap section atau footer baru; hanya mengulang daftar yang sama dan menggeser strip gambar.

Halaman /about (terlihat sekilas): profil "Tomoya Okada", "Sole Proprietor"; footer dengan "Get in Touch", "© 2026 Kestrel Studio 36", "Privacy Policy", "Awwwards", "The FWA".

Halaman /contact (terlihat sekilas): form kontak dengan opsi budget (lihat §7).

Halaman 404: header/nav yang sama; heading "404 Not Found :("; tautan "Back to Top".

## §7. PER SECTION

- Header: tautan logo "Kestrel Studio 36 ホーム" (marka bergaya "W" putih, kiri atas) dan navigasi utama "メインナビゲーション": "About", "Service", "Works", "Awards & Press", "Notes", "Contact" (Contact di paling kanan).
- Hero: heading tengah (H1) "Made with", dengan baris "Design & Development, based in Aichi."; kanan bawah: "Scroll to explore".
- Daftar Works, kolom kiri, berputar vertikal (delapan judul yang sama berulang): "Ondo Collective" — "Develop, Design"; "Four Elements" — "Design, Develop"; "Portfolio v7" — "Design, Develop"; "Faint Film" — "Design, Develop"; "Layrid" — "Design, Develop"; "NEW YEAR 2025" — "Develop"; "Curaffy" — "Design, Develop"; "Portfolio v6" — "Design, Develop".
- Strip gambar: horizontal di tengah, di belakang/di sekitar heading tengah, berisi thumbnail greyscale (kertas/kartu abstrak, dedaunan, bunga, marka daun, sosok siluet di jendela, permukaan bermotif — subjek hanya dideskripsikan secara umum; thumbnail kecil tidak terbaca jelas). Gambar diganti panel berlabel.
- /about (terlihat sekilas): profil "Tomoya Okada", "Sole Proprietor"; footer "Get in Touch", "© 2026 Kestrel Studio 36", "Privacy Policy", "Awwwards", "The FWA".
- /contact (terlihat sekilas): form kontak dengan opsi budget: "10万円未満", "10〜30万円", "30〜50万円", "50〜100万円", "100万円以上" (yen Jepang, 万円 = 10.000 yen). Opsi budget BUKAN harga.
- Halaman 404: judul "404 Not Found | Kestrel Studio 36 - Kestrel Studio 36"; heading "404 Not Found :("; header/nav yang sama; tautan "Back to Top".
- Harga/uang: homepage tidak ada — tidak ada angka, harga, atau angka mata uang yang terlihat di homepage atau di halaman 404. Tidak ada angka $ / £ / € dan tidak ada angka lain yang terlihat.

## §8. KOMPONEN & INTERAKSI

- Daftar works vertikal bergerak/berputar saat halaman di-scroll dan posisinya berbeda antar tampilan berurutan; strip gambar tengah juga bergeser sedikit mengikuti scroll.
- Tidak ada loader, video, autoplay, atau carousel yang teramati; tidak ada layar pemuatan terpisah yang ditiming atau dicatat.
- Screenshot pertama segera setelah pemuatan pertama hampir seluruhnya hitam dengan garis grid vertikal sebelum konten muncul, tetapi tidak ada teks loader atau indikator progres yang terbaca — loader tidak terverifikasi.
- Tidak ada efek hover yang diuji.
- Aksi reload pertama mengembalikan error browser; kedua reload diselesaikan dengan navigasi ulang ke https://kestrelstudio36.example — halaman termuat lagi setiap kali.
- Tidak ada cookie/consent banner yang terlihat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Daftar Works bergerak/berputar vertikal | Scroll | Daftar Works bergerak/berputar vertikal mengikuti scroll; posisinya berbeda antar tampilan berurutan | tidak tercatat | V |
| 2 | Strip gambar tengah bergeser | Scroll | Strip gambar greyscale tengah bergeser sedikit mengikuti scroll | tidak tercatat | V |
| 3 | Klik judul Works | Klik | Judul Works tidak diklik/diuji | 400ms ease (page-transition) | B |
| 4 | Klik tautan nav (About, Service, Works, Awards & Press, Notes, Contact) | Klik | Tautan nav tidak diklik/diuji | 600ms cubic-bezier(.22,1,.36,1) (hover-text, stagger 15ms/karakter) | B |
| 5 | Halaman "Service", "Works", "Awards & Press", "Notes" | Klik | Halaman tidak dibuka/diuji | 400ms ease (page-transition) | B |
| 6 | Pengiriman form kontak | Klik | Form kontak tidak diisi/dikirim | tidak tercatat | B |
| 7 | Efek hover | Hover | Efek hover tidak terverifikasi | 600ms cubic-bezier(.22,1,.36,1) (hover-text, stagger 15ms/karakter) | B |
| 8 | Tautan "Back to Top" di 404 | Klik | Tautan tidak diklik/diuji | 400ms ease (page-transition) | B |
| 9 | Tautan footer (Privacy Policy, Awwwards, The FWA, X, Tech Media) | Klik | Tautan footer tidak diklik/diuji | 600ms cubic-bezier(.22,1,.36,1) (hover-text, stagger 15ms/karakter) | B |
| 10 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 11 | Layar hitam sesaat setelah load pertama | Page load | Screenshot pertama hampir seluruhnya hitam dengan garis grid vertikal sebelum konten muncul; tidak ada teks loader atau indikator progres yang terbaca — loader tidak terverifikasi | 1.2s cubic-bezier(.22,1,.36,1) (intro-slider) + 800ms ease (intro-header) | B |
| 12 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat | tidak tercatat | X |
| 13 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |
| 14 | Carousel klik | Klik | TIDAK ADA carousel yang diklik; daftar berputar mengikuti scroll | tidak tercatat | X |
| 15 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 16 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 17 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 18 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 19 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 17 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelstudio36.example — dicek terminal 27 Nov 2026, homepage 36.584 byte, CSS 1 file, total 72.506 karakter.
- Font: PP Neue Montreal Book/Medium, OptimaNovaRegular, dnp-shuei-gothic-kin-std. File woff2: ppneuemontreal-book, ppneuemontreal-medium.
- Warna token: #131313, #050505 (latar), #f0f0f0 (teks), #a2a2a2.
- Prompt box / elemen utama: tidak ada form prompt. H1 "Made with" (.p-home-mv__titles .title, 24px).
- Durasi & easing (variabel CSS):
  | Elemen | Durasi | Easing | Sumber |
  | Menu | 500ms | cubic-bezier(.22,1,.36,1) | --menu-duration/easing |
  | Hover teks tautan | 600ms (stagger 15ms/karakter) | cubic-bezier(.22,1,.36,1) | --hover-text-* |
  | Page transition | 400ms | ease | --page-transition-* |
  | Intro slider | 1.2s | cubic-bezier(.22,1,.36,1) | --intro-slider-duration |
  | Intro header | 800ms (delay 0s) | ease | --intro-header-* |
  | Intro dots | 300ms (stagger 80ms) | ease-out | --intro-dots-* |
  | Text reveal | 400ms | cubic-bezier(.22,1,.36,1) | --text-reveal-* |
  | Image fade | 1s | ease | --image-fade-* |
  | Thumbnail fade | 800ms | — | --thumbnail-fade-duration |
  | Works dots | 300ms (stagger 30ms) | cubic-bezier(.22,1,.36,1) | --works-dots-* |
  | Works text | 380ms | — | --works-text-duration |
  | Current dots | 400ms (stagger 60ms) | cubic-bezier(.34,1.56,.64,1) | --current-dots-* |
  | MV dots | 300ms (stagger 30ms) | cubic-bezier(.22,1,.36,1) | --mv-dots-* |
  | MV text | 380ms | — | --mv-text-duration |
- Layout & mobile: H1 24px (.p-home-mv__titles .title). Breakpoint max-width 767px (223 aturan) dan 1000px, min-width 768px. Tidak ada border-radius di CSS. Tidak ada prefers-reduced-motion. Tidak ada @keyframes (semua animasi memakai transition + variabel).
- Yang BELUM TERAMATI: durasi rotasi daftar Works dan geser strip gambar saat scroll (scroll-driven/JS, tanpa durasi waktu di CSS); durasi layar hitam sesaat setelah load pertama selain rangkaian intro (intro-slider 1.2s + intro-header .8s).

## §9. ALUR

- Alur tersirat: homepage → judul Works → halaman karya — judul Works tidak diklik/diuji.
- Alur tersirat lain: homepage → "Contact" → form kontak (opsi budget) — form tidak diisi/dikirim.
- Tidak ada alur yang diuji.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada section terpisah dan TIDAK ada footer dalam konten homepage.
- TIDAK ada loader, video, autoplay, carousel yang diklik, pop-up, modal, marquee, counter animasi, atau efek typing.
- TIDAK ada halaman /pricing, /blog, /careers — ketiganya 404.
- TIDAK ada cookie/consent banner yang terlihat.

## §12. YANG BELUM PASTI

- Thumbnail greyscale kecil di strip homepage tidak terbaca jelas (subjek hanya dideskripsikan secara umum).
- Gambar logo homepage sesekali ditandai oleh pengecekan gambar browser sebagai "loading or decoding failed" di posisi logo, meskipun marka putih terlihat di screenshot; dua gambar di /about dan /contact ditandai serupa — pemuatan gambar tidak bisa diverifikasi penuh.
- Isi halaman "Service", "Works", "Awards & Press", "Notes" tidak dibuka — tidak diinvent.
- Detail isi /about dan /contact hanya terlihat sekilas (profil, footer, opsi budget) — tidak dibaca penuh.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
