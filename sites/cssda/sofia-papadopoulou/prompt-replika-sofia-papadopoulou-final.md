# PROMPT FINAL — REPLIKA Cinder Press Digital

Bangun ulang website Cinder Press Digital (https://cinderpressdigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Situs asli adalah pengalaman WebGL/3D berat — replika memakai panel/canvas berlabel jujur dengan animasi CSS sederhana, BUKAN WebGL penuh. Nav "About"/"Work" yang tidak menavigasi di situs asli direplika sebagai anchor ke section homepage yang bersangkutan.

# SPESIFIKASI REPLIKA — Cinder Press Digital

- URL: https://cinderpressdigital.example (dimasukkan tanpa "www", mendarat di "www")
- Jenis situs: portfolio pribadi (Visual Designer & Art Director, satu halaman, hitam, bergaya WebGL)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Cinder Press Digital
- URL: https://cinderpressdigital.example (dimasukkan tanpa "www", mendarat di "www")
- Jenis situs: portfolio pribadi (Visual Designer & Art Director, satu halaman, hitam, bergaya WebGL)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Cinder Press Digital - Visual Designer & Art Director"

## §2. PETA SITUS

Situs SATU HALAMAN: homepage adalah satu-satunya halaman live yang ditemukan. Semua rute langsung yang diuji (/pricing, /about, /blog, /contact, /careers, /work, /work/nikola-tesla-museum) mengembalikan "Page not found", dan klik nav "About"/"Work" dari homepage tidak menavigasi (URL tetap di homepage).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 (judul "Page not found - Cinder Press Digital", teks "Oops, this page is a UFO!" / "The page you are looking for doesn't exist or has been abducted.", tombol "Back to Home"); padanan live terdekat: homepage |
| About | /about | Diketik langsung — 404, hitam/kosong kecuali pemberitahuan cookie; padanan live terdekat: section homepage "Intro"/"UNCOMPLICATE AND BEAUTIFY" |
| Blog | /blog | Diketik langsung — 404, hitam/kosong; padanan live terdekat: tidak ada (tidak ada section blog di homepage) |
| Contact | /contact | Diketik langsung — 404, hitam/kosong; tidak ada form — kontak lewat "Email me" / "hello@cinderpressdigital.example" di homepage; padanan live terdekat: "Outro" homepage |
| Careers | /careers | Diketik langsung — 404, hitam/kosong; padanan live terdekat: tidak ada |
| Work | /work | Diketik langsung — 404; padanan live terdekat: section homepage "SELECTED WORK" |
| Work: Nikola Tesla Museum | /work/nikola-tesla-museum | Diketik langsung — 404 |

Catatan peta situs:

- Redirect: https://cinderpressdigital.example → https://cinderpressdigital.example (versi www).
- Nav "About" dan "Work" diklik di homepage tidak menavigasi — URL tetap di homepage. Di replika, nav tersebut diarahkan sebagai anchor ke section homepage yang bersangkutan (lihat §12).
- Mengklik "PLATO" di Selected Work membuka situs eksternal goplato.com (halaman dijual GoDaddy), bukan halaman proyek Cinder Press Digital.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar utama, latar preloader, blob hero |
| Putih | #FFFFFF | Teks utama, H1, heading |
| Abu-abu | #8A8A8A | Teks sekunder |
| Abu-abu gelap | #1A1A1A | Garis pemisah, panel |

## §4. TIPOGRAFI

- Font sans-serif grotesque untuk H1 dan teks isi (teramati).
- H1 "A Digital Native. ..." berukuran besar, huruf campuran (kalimat biasa, bukan kapital semua).
- Heading "AWARDS AND DISTINCTIONS" dalam tipografi outline raksasa.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Latar hitam penuh; teks putih.
- Header/nav: "About", "Work", "Contact"; teks logo melingkar "Cinder Press Digital" kiri bawah; "Sound: OFF" kanan bawah.
- Hero: bentuk hitam yang bermorfosis di tengah; H1 besar; "Scroll to Explore" di bawah hero.
- Footer: "Book me", "Email me", "hello@cinderpressdigital.example", "© 2026", "Privacy Policy", "Design: Cinder Press Digital", "Code: Neundex", "Sound: WNL".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://cinderpressdigital.example):

1. Preloader/intro hitam — "Experience loading.", lalu "Catch the star and play around." dan "Turn the sound ON for the full experience."
2. Header/nav — "About", "Work", "Contact"; logo melingkar "Cinder Press Digital" kiri bawah; "Sound: OFF" kanan bawah.
3. Hero — bentuk hitam yang bermorfosis, kursor bintang; H1 "A Digital Native. Creative & Art Director working with global teams & clients, crafting impactful brand, immersive and experiential concepts as a partner to movers and shakers in the space."; "Scroll to Explore".
4. "Intro" — "Designing for the digital universe." / "Experiences as impactful as the brands they’re for."
5. "UNCOMPLICATE AND BEAUTIFY" — "As a Creative & Art Director with 18+ years in the creative industry, I focus on building holistic digital experiences through impactful brand design that uncomplicates & beautifies the audience journey."
6. "SELECTED WORK" — "TERRADACTYL", "PLATO", "DOT LUNG", "FLUX ACADEMY BY RAN SEGAL", "Cinder Press Digital PORTFOLIO V.01", "HELLAS FIN", "NIKOLA TESLA MUSEUM", "HACKATHON", "BEAT BULLET", "OTHERS", dengan link "Live website", "Live Website", "Behance Presentation", "Ran's Instagram", "Website Link"; teks link melingkar "LET'S WORK TOGETHER".
7. "Personal Experiments" — "Restless & curious. My work is evolving to be future-proof…" / "Currently located in Dubai, leading a team of 20 designers at VML Tech & Commerce, across digital projects in the MENA region.", link "Get in touch".
8. "AWARDS AND DISTINCTIONS" — heading dalam tipografi outline raksasa; nama entri tidak dapat diekstrak dengan terbaca di tampilan live.
9. "Public Speaking" — heading ada; entri tidak dapat diekstrak dengan terbaca.
10. "Outro".
11. Footer — "Book me", "Email me", "hello@cinderpressdigital.example", "© 2026", "Privacy Policy", "Design: Cinder Press Digital", "Code: Neundex", "Sound: WNL".

Halaman 404 (semua route di §2): judul "Page not found - Cinder Press Digital"; teks "Oops, this page is a UFO!" / "The page you are looking for doesn't exist or has been abducted."; tombol "Back to Home". Secara visual halaman tetap hitam/kosong kecuali pemberitahuan cookie.

## §7. PER SECTION

- Preloader/intro: "Experience loading.", lalu "Catch the star and play around." dan "Turn the sound ON for the full experience."
- Hero: H1 "A Digital Native. Creative & Art Director working with global teams & clients, crafting impactful brand, immersive and experiential concepts as a partner to movers and shakers in the space."; "Scroll to Explore"; tidak ada tombol hero.
- "Intro": "Designing for the digital universe." / "Experiences as impactful as the brands they’re for."
- "UNCOMPLICATE AND BEAUTIFY": "As a Creative & Art Director with 18+ years in the creative industry, I focus on building holistic digital experiences through impactful brand design that uncomplicates & beautifies the audience journey."
- "SELECTED WORK": 10 proyek (lihat §6) + link "Live website", "Live Website", "Behance Presentation", "Ran's Instagram", "Website Link"; teks link melingkar "LET'S WORK TOGETHER".
- "Personal Experiments": "Restless & curious. My work is evolving to be future-proof…" / "Currently located in Dubai, leading a team of 20 designers at VML Tech & Commerce, across digital projects in the MENA region."; link "Get in touch".
- "AWARDS AND DISTINCTIONS": heading outline raksasa; nama entri tidak dapat diekstrak dengan terbaca di tampilan live.
- "Public Speaking": heading ada; entri tidak dapat diekstrak dengan terbaca.
- Footer: "Book me", "Email me", "hello@cinderpressdigital.example", "© 2026", "Privacy Policy", "Design: Cinder Press Digital", "Code: Neundex", "Sound: WNL".
- Banner cookie (kanan bawah): "This site uses cookies to optimize the user experience."; link "More info."; tombol "Close Cookie Notice" (X). Tidak diklik.
- Kontak hanya lewat link mailto ("Email me", "hello@cinderpressdigital.example", "Get in touch", "Book me"); tidak ada form.
- Harga: tidak ada harga, plan, atau mata uang di mana pun di situs Cinder Press Digital. "$9.999" yang terlihat di halaman GoDaddy eksternal untuk goplato.com bukan harga Cinder Press Digital dan tidak dihitung.
- Loader: ada (lihat §6 butir 1). Load dingin pertama selesai setelah penantian ~10 detik; reload 1 langsung kembali ke hero (hampir instan); reload 2 menampilkan layar intro hitam lagi dan selesai dalam ~10 detik. Durasi persis tidak di-timing.
- Video: tidak ada elemen video atau video embedded yang teramati; tidak ada autoplay dan tidak ada durasi. Toggle "Sound: OFF" hadir, tapi tidak ada elemen video yang terlihat.

## §8. KOMPONEN & INTERAKSI

- Preloader/intro hitam dengan tiga baris teks (lihat §7).
- Blob 3D hitam di tengah hero yang bermorfosis/berubah bentuk saat scroll.
- Kursor berbentuk bintang yang mengikuti pointer.
- Heading fade in saat scroll.
- Huruf outline raksasa "AWARDS AND DISTINCTIONS" bergerak mengikuti scroll.
- Teks melingkar ("LET'S WORK TOGETHER", cincin logo) tampil terputar di tampilan berbeda.
- Nav "About"/"Work" diklik tidak menavigasi (URL tetap).
- Banner cookie kanan bawah (tidak diklik).
- Toggle "Sound: OFF" (perilaku tidak diuji).
- Tidak ada form, video, carousel, marquee, counter, atau efek typing.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader/intro hitam "Experience loading." | Page load | Layar hitam dengan teks "Experience loading.", lalu "Catch the star and play around." dan "Turn the sound ON for the full experience."; hilang lalu hero tampil | tidak tercatat | V |
| 2 | Blob 3D hitam bermorfosis saat scroll | Scroll | Bentuk hitam di tengah hero berubah bentuk mengikuti scroll | tidak tercatat | V |
| 3 | Kursor bintang mengikuti pointer | Gerakan pointer | Kursor berbentuk bintang mengikuti posisi pointer | tidak tercatat | V |
| 4 | Heading fade in saat scroll | Scroll masuk viewport | Heading muncul dengan fade saat masuk viewport | tidak tercatat | V |
| 5 | Huruf outline raksasa "AWARDS AND DISTINCTIONS" bergerak mengikuti scroll | Scroll | Huruf outline raksasa bergerak mengikuti posisi scroll | tidak tercatat | V |
| 6 | Teks melingkar tampil terputar | Page load / scroll | Teks melingkar "LET'S WORK TOGETHER" dan cincin logo tampil terputar di tampilan berbeda | tidak tercatat | V |
| 7 | Klik nav "About"/"Work" tidak menavigasi | Klik | URL tetap di https://cinderpressdigital.example setelah nav diklik | tidak tercatat | V |
| 8 | Banner cookie muncul kanan bawah | Page load | Banner "This site uses cookies to optimize the user experience." tampil kanan bawah | tidak tercatat | V |
| 9 | Nama entri Awards and Distinctions | Klik / scroll | Entri tidak dapat diekstrak dengan terbaca di tampilan live | tidak tercatat | B |
| 10 | Entri Public Speaking | Klik / scroll | Entri tidak dapat diekstrak dengan terbaca di tampilan live | tidak tercatat | B |
| 11 | Halaman proyek individual | Klik | URL langsung 404; halaman tidak dibuka/diuji | tidak tercatat | B |
| 12 | "Privacy Policy" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 13 | "More info." cookie | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 14 | Toggle "Sound: OFF/ON" | Klik | Perilaku toggle tidak diuji | tidak tercatat | B |
| 15 | "Book me" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 16 | Link proyek eksternal ("Live website", "Behance Presentation", "Ran's Instagram", "Plato's Instagram") | Klik | Link tidak diklik/diuji; satu klik "PLATO" membuka goplato.com (halaman dijual GoDaddy), bukan halaman proyek Cinder Press Digital | tidak tercatat | B |
| 17 | Durasi loader persis | Page load | Durasi tidak di-timing secara presisi | tidak tercatat | B |
| 18 | Durasi animasi persis | — | Durasi animasi tidak dicatat | tidak tercatat | B |
| 19 | Layout mobile | Resize | Layout mobile tidak terverifikasi | tidak tercatat | B |
| 20 | "Get in touch" (mailto) | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 21 | Video | Page load | TIDAK ADA elemen video yang teramati | tidak tercatat | X |
| 22 | Carousel | Page load | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 23 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 24 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 25 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 26 | Form | Page load | TIDAK ADA form di halaman yang terlihat | tidak tercatat | X |

Documented: 8 movement(s). Not observed: 18 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderpressdigital.example — dicek terminal 27 Nov 2026, homepage 91.602 byte, CSS 0 file eksternal berhasil diunduh (file utama main_028f6a71.css gagal 2×, curl HTTP 000, 0 byte), inline 4 blok `<style>` total 10.792 karakter.
- Font: tidak tercatat (tidak ada @font-face di inline `<style>`; file CSS utama tidak terambil).
- Warna token: tidak tercatat (inline `<style>` hanya berisi palet default WordPress — #000000, #ffffff, #abb8c3, #cf2e2e, #ff6900, #fcb900, #7bdcb5, #00d084, #8ed1fc, #0693e3, #9b51e0, #32373c, #f78da7 — bukan token situs).
- Prompt box / elemen utama: H1 class `hero__inner text-center lead lead--2` (ukuran font tidak ada di CSS yang terambil); container `container-fluid c-section hero`.
- Durasi & easing: tidak ada — inline `<style>` tidak mengandung satu pun `transition` / `animation` / `@keyframes` (0 kemunculan).
- Layout & mobile: tidak tercatat (breakpoint tidak ada di CSS yang terambil).
- Yang BELUM TERAMATI: file CSS utama (main_028f6a71.css) tidak bisa diambil — curl HTTP 000, 0 byte, 2× percobaan (batas panduan), tanpa bypass; semua durasi/easing, font, warna token, dan breakpoint tidak tercatat; animasi WebGL/JS (blob 3D, kursor bintang, preloader) tidak ada di CSS yang terambil.
- Catatan: 0 elemen `<video>` di HTML mentah (konsisten dengan observasi browser); kata "preloader" muncul 9× di HTML (teks intro "Experience loading." dkk.) — durasi intro tidak ada di code.

## §9. ALUR

- Melihat karya: scroll homepage → "SELECTED WORK" → klik link proyek (eksternal; tidak dibuka/diuji, kecuali "PLATO" yang membuka goplato.com).
- Menghubungi: klik "Email me" / "Get in touch" / "Book me" (mailto; tidak diklik/diuji).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing, about, blog, contact, careers, atau work yang live (semua 404); tidak ada harga, plan, atau mata uang; tidak ada form; tidak ada video; tidak ada carousel, marquee, counter, atau efek typing.

## §12. YANG BELUM PASTI

- Nama entri Awards and Distinctions; entri Public Speaking; halaman proyek individual (URL langsung 404); "Privacy Policy"; "More info." cookie; "Sound: OFF/ON"; "Book me"; link proyek eksternal ("Live website", "Behance Presentation", "Ran's Instagram", "Plato's Instagram"); durasi loader persis; pengiriman form apa pun (tidak ada form yang terlihat); durasi animasi persis; layout mobile.
- CATATAN REPLIKA: situs asli adalah pengalaman WebGL/3D berat (blob hitam bermorfosis + kursor bintang) — replika memakai panel/canvas berlabel jujur yang meniru visual hitam secara statis/animasi CSS sederhana, BUKAN WebGL penuh. Toggle "Sound: OFF" direplika tanpa audio asli (perilaku tidak terverifikasi). Nav "About"/"Work" yang tidak menavigasi di situs asli direplika sebagai anchor ke section homepage yang bersangkutan.
