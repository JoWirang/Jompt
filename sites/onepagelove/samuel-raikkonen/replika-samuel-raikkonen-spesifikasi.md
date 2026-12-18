# SPESIFIKASI REPLIKA — Arjun Mehta Two

- URL: arjunmehtatwo.example
- Jenis situs: portfolio creative director (satu halaman, 15 karya iklan/kampanye)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Arjun Mehta Two
- URL: arjunmehtatwo.example
- Jenis situs: portfolio creative director satu halaman — 15 karya iklan/kampanye terpilih, masing-masing dengan klien
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Arjun Mehta Two — Creative Director"

## §2. PETA SITUS

Situs SATU HALAMAN (homepage) + overlay (About dan proyek) di URL yang sama + halaman 404 Example Server untuk semua sub-path standar.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 Example Server: H1 "404", H2 "Not Found", "The resource requested could not be found on this server!", footer "Proudly powered by Example Server Web Server" + "Please be advised that Example Server Co. is not a web hosting company and, as such, has no control over content found on this site.", tanpa tombol; padanan live terdekat: homepage (satu-satunya halaman live) |
| About | /about | Diketik langsung — 404 Example Server yang sama; padanan live terdekat: overlay tombol "About" di homepage |
| Blog | /blog | Diketik langsung — 404 Example Server yang sama; tidak ada padanan |
| Contact | /contact | Diketik langsung — 404 Example Server yang sama; tidak ada contact form; tidak ada padanan |
| Careers | /careers | Diketik langsung — 404 Example Server yang sama; tidak ada padanan |

Catatan peta situs:

- Hanya ada satu halaman live: homepage.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar background / teks |
| Putih | #FFFFFF | Judul karya terpusat |
| Abu-abu | #808080 | Judul karya tidak terpusat (pudar) |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk nama dan judul karya.
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage: header atas tengah (H1 "Arjun Mehta Two" / "Creative Director"), nav "Selected work" berisi 15 tombol judul karya (judul terpusat putih terang, lainnya abu-abu pudar), background full-screen bergerak yang berubah per item karya, tombol "About" tengah bawah.
- Tidak ada footer — tidak ada link footer, baris copyright, atau blok kontak di homepage.

## §6. URUTAN SECTION PER HALAMAN

Homepage (arjunmehtatwo.example):

1. Header (H1 "Arjun Mehta Two" / "Creative Director") — atas tengah
2. Nav "Selected work" — 15 tombol berurutan: "The Grand Game Deal", "Sleep Aid", "Desire-a-Bar", "Offline Island", "A little piece of Finland", "Weather is better", "It's just stupid to pay too much", "Everyday, turned into play", "Truly Hearty", "A taste that wakes the doer", "Romani Rejection Letters", "When good enough is enough", "Hungry Chef", "Hard to impress", "Out of your head?"
3. Tombol "About" — tengah bawah

## §7. PER SECTION

### §7.1 Header

- Atas tengah, H1: "Arjun Mehta Two" / "Creative Director".
- Tidak ada menu nav atas, subtext hero terpisah, atau tombol CTA hero yang terlihat.

### §7.2 Selected work

- Nav "Selected work", 15 tombol berurutan: "The Grand Game Deal", "Sleep Aid", "Desire-a-Bar", "Offline Island", "A little piece of Finland", "Weather is better", "It's just stupid to pay too much", "Everyday, turned into play", "Truly Hearty", "A taste that wakes the doer", "Romani Rejection Letters", "When good enough is enough", "Hungry Chef", "Hard to impress", "Out of your head?"
- Judul karya yang terpusat berwarna putih terang, yang lain abu-abu pudar; background full-screen bergerak berubah per item karya yang terpusat (pohon palem / langit senja, dokumen kontrak berputar, scene mengemudi).
- Klien lain yang disebut di daftar: "NORVA", "BIRCHWELL", "SKYCAST", "TAX OFFICE NORTH", "VALUMART", "HEARTMEAT", "KOPPA", "ROMA UNION NORTH", "EVERA", "CITYMART", "MOTORA".

### §7.3 Overlay proyek — "The Grand Game Deal"

- Terbuka sebagai overlay di URL yang sama (tanpa navigasi), ditutup dengan "×".
- Heading: "The Grand Game Deal"; subtext: "What if we sold Skyline City VI, before anyone else?"
- Copy kunci: "A fake game trailer so good, people thought it was real." / "CLIENT: GIANTO" / "Over 3,000 deals" / "1 hour 45 minutes" / "24%" / "1828".
- 14 overlay proyek lainnya tidak dibuka.

### §7.4 Overlay About

- Dibuka dengan tombol "About" (tengah bawah), ditutup dengan "×".
- "Arjun Mehta Two" / "Creative Director" / "I'm a Creative Director with nearly 20 years of experience in advertising. I currently work at Northlight Agency." / "I believe the best ideas live where craft, humour and a bit of madness meet — and I'm always looking for the next brave client and the next impossible idea." / "Let's talk:" / "hello@arjunmehtatwo.example" / "hello@arjunmehtatwo.example" / "+00 40 000 0000" / "LinkedIn" / "Instagram".
- Link "LinkedIn", "Instagram", email, dan telepon tidak dibuka saat observasi.

### §7.5 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- Halaman Example Server: H1 "404", H2 "Not Found", "The resource requested could not be found on this server!", footer "Proudly powered by Example Server Web Server" + "Please be advised that Example Server Co. is not a web hosting company and, as such, has no control over content found on this site.", tanpa tombol.
- /contact: tidak ada contact form dan tidak ada field form di URL itu.

## §8. KOMPONEN & INTERAKSI

- Daftar scroll-driven: judul karya terpusat putih terang, lainnya abu-abu pudar; footage background full-screen berubah saat daftar di-scroll.
- Overlay "About": dibuka tombol "About", ditutup "×"; fade-in saat dibuka.
- Overlay proyek: dibuka klik judul karya, ditutup "×"; fade-in saat dibuka; hanya "The Grand Game Deal" yang dibuka saat observasi.
- Tidak ada loader yang terlihat (screenshot pertama load awal sepenuhnya hitam, lalu homepage muncul; kedua reload langsung ke homepage yang sudah termuat).
- Tidak ada elemen video, kontrol player, atau durasi yang terkonfirmasi; background bergerak full-screen terlihat seperti autoplay tanpa kontrol — di replika diganti panel berlabel animasi, bukan tag video.
- Tidak ada cookie banner, pop-up, atau form.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Judul karya terpusat putih terang saat scroll | Scroll | Judul karya yang terpusat berwarna putih terang, yang lain abu-abu pudar | 0.25s (transition-duration, .list__item.is-active, CSS); entrance rise-in 1.8s cubic-bezier(0.16,1,0.3,1), delay 0.55s | V |
| 2 | Background full-screen berubah per item karya | Scroll | Footage background full-screen berubah saat daftar di-scroll (pohon palem / langit senja, dokumen kontrak berputar, scene mengemudi) | 1.1s cubic-bezier(0.22,1,0.36,1) (opacity, .media-layer); aktif 1.2s (CSS) | V |
| 3 | Overlay "About" membuka/menutup | Klik tombol "About" / "×" | Overlay About terbuka dan tertutup | 0.9s cubic-bezier(0.45,0,0.55,1) (about-glass, opacity); 1.1s cubic-bezier(0.35,0,0.15,1) (about, opacity, CSS) | V |
| 4 | Overlay proyek membuka/menutup | Klik judul karya / "×" | Overlay proyek terbuka (teruji pada "The Grand Game Deal") dan tertutup | 1.1s cubic-bezier(0.35,0,0.15,1), delay 0.15s (caption muncul); 1.4s cubic-bezier(0.45,0,0.55,1) (menutup, CSS) | V |
| 5 | Fade-in overlay saat dibuka | Klik tombol / judul karya | Overlay fade-in saat membuka "About" dan sebuah proyek | 1.1s cubic-bezier(0.35,0,0.15,1) (opacity, .about / .media-layer__caption, CSS) | V |
| 6 | 14 overlay proyek lainnya | Klik judul karya | 14 overlay proyek lain tidak dibuka — isi belum terverifikasi | tidak tercatat | B |
| 7 | Link "LinkedIn", "Instagram", email, telepon di overlay About | Klik link | Destinasi tidak dibuka saat observasi | tidak tercatat | B |
| 8 | Background adalah elemen video | Otomatis | Apakah background adalah elemen video, sumbernya, atau durasinya tidak terverifikasi | muted + loop + playsInline (terverifikasi di HTML — 14 elemen <video>, data-src .mp4; autoplay tidak ada di markup, dimuat JS); durasi klip tidak tercatat | B |
| 9 | Layar hitam awal saat load pertama | Page load | Screenshot pertama sepenuhnya hitam, lalu homepage muncul; tidak terverifikasi apakah loader atau sekadar render lambat | 2.2s cubic-bezier(0.35,0,0.15,1) (opacity, .media-stack) + scale 3.6s cubic-bezier(0.16,1,0.3,1) (CSS) | B |
| 10 | Hover behaviour | Hover | Belum terverifikasi — perilaku hover tidak diuji | 0.5s cubic-bezier(0.35,0,0.15,1) (border-color) + 0.6s cubic-bezier(0.22,1,0.36,1) (scale, .close-btn:hover::before — satu-satunya aturan hover di CSS) | B |
| 11 | Loader / preloader muncul | Page load | TIDAK ADA loader yang terlihat; kedua reload langsung kembali ke homepage yang sudah termuat tanpa teks loader, logo, spinner, atau indikator progres | tidak tercatat | X |
| 12 | Cookie banner / pop-up / form muncul | Page load | TIDAK ADA cookie banner, pop-up, atau form di mana pun | tidak tercatat | X |
| 13 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 14 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 15 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 16 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 6 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Jelajahi karya: scroll daftar "Selected work" (judul terpusat berubah + background berubah) → klik judul karya → overlay proyek → tutup "×".
- Tentang & kontak: klik tombol "About" → overlay About → "Let's talk:" (email/telepon/sosial; destinasi tidak dibuka).
- Tidak ada form, pencarian, akun, atau checkout di situs ini.

## §10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada menu nav atas, subtext hero, atau tombol CTA hero.
- Tidak ada harga, plan, fee, atau simbol/kode mata uang di mana pun.
- Tidak ada loader yang terlihat.
- Tidak ada cookie banner, pop-up, atau form.
- Tidak ada footer, baris copyright, atau blok kontak di homepage.
- Tidak ada halaman pricing/about/blog/contact/careers live; tidak ada sign-in.

## §12. YANG BELUM PASTI

- 14 overlay proyek lainnya; link "LinkedIn", "Instagram", email, dan telepon di overlay About; apakah background adalah elemen video, sumbernya, atau durasinya; timing loader; perilaku hover; URL lain selain /, /pricing, /about, /blog, /contact, /careers; tampilan mobile/responsive; dan pengiriman form apa pun (tidak ada).
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
