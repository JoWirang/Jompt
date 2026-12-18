Bangun ulang website Atelier Nord Systems agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.
# SPESIFIKASI REPLIKA — Atelier Nord Systems

- URL: https://ateliernordsystems.example (termbuat sebagai https://ateliernordsystems.example)
- JENIS SITUS: Company profile / portofolio studio desain brand independen
- Tanggal observasi: 27 Nov 2026 (09:56–09:59 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Atelier Nord Systems
- URL: https://ateliernordsystems.example — termuat sebagai https://ateliernordsystems.example ("www." ditambahkan, trailing slash)
- Judul tab homepage: "Atelier Nord Systems → An independent brand design studio"
- Bahasa: Inggris seluruhnya; tidak ada pemilih bahasa.
- Jenis: company profile / portofolio studio desain brand independen.

## §2. PETA SITUS

- Banyak halaman.
- / (homepage) — termuat.
- /pricing — 404 (satu 404 bersama dengan /careers).
- /about — termuat (TIDAK ADA H1).
- /blog — redirect ke homepage (TIDAK ADA halaman blog terpisah).
- /contact — termuat (TIDAK ADA H1).
- /careers — 404 (satu 404 bersama dengan /pricing).
- Navigasi header: HOME, WORK (kiri); emblem sunburst emas di tengah; ABOUT, CONTACT (kanan). Titik kecil menandai halaman aktif — sebelum "HOME" di homepage, sebelum "ABOUT" di /about, sebelum "CONTACT" di /contact.

## §3. DESAIN GLOBAL

- Latar: putih (#FFFFFF) untuk homepage; kuning pucat (#FFF8DC perkiraan) di atas /about dan /contact yang memudar ke putih ke bawah.
- Teks: hitam untuk wordmark raksasa dan heading; hitam / abu untuk isi; emas (#C9A227 perkiraan) untuk emblem sunburst dan bunga dandelion.
- Font: sans-serif grotesque; wordmark "Atelier Nord Systems" sangat besar dan tebal; H1 besar; heading section huruf kapital.
- Layout: full-bleed untuk wordmark hero dan collage; konten tengah dengan padding sisi.
- Radius sudut: 0 (tajam). Garis pemisah: tidak ada yang menonjol.

## §4. HEADER / NAVIGASI

- Bar tipis di atas setiap halaman: "HOME" dan "WORK" di kiri, emblem sunburst emas kecil di tengah, "ABOUT" dan "CONTACT" di kanan.
- Titik kecil menandai halaman aktif (sebelum HOME di homepage, sebelum ABOUT di /about, sebelum CONTACT di /contact).
- Header tetap terlihat di atas viewport di setiap screenshot saat scroll homepage. Tidak bersembunyi, tidak ada perubahan wording atau layout saat scroll. Mekanisme fixed / sticky-nya tidak diukur lebih dari persistensi yang terlihat.
- TIDAK ADA loader, cookie dialog, consent banner, atau pop-up di halaman mana pun.

## §5. HOMEPAGE — HERO

- Visual dominan: wordmark "Atelier Nord Systems" hitam sangat besar memenuhi sebagian besar viewport pertama, disajikan sebagai gambar.
- H1 persis: "Where meaningful ideas become memorable brands" — tampil di kiri bawah, di bawah wordmark.
- Subheading, di kanan bawah: "Atelier Nord Systems is an independent brand design studio creating identities for the products, places, and experiences people fall in love with."
- TIDAK ADA tombol hero.
- Di bawah strip H1 / subheading ada collage lebar dan staggered dari gambar proyek, antara lain menu Henri & Hélène, botol DirtyVine diangkat dari kotak hijau, poster The Mind Company, sunburst Spero di atas dedaunan, billboard Bloomnet, dan tote Kimball Modern.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero (lihat §5).
2. Collage / marquee proyek yang ber-scroll — enam proyek yang sama berulang: "HENRI & HÉLÈNE — A neighborhood French bistro", "DIRTYVINE — A new home for natural wine and botanical bevs", "THE MIND COMPANY — A destination for mental fitness made just for your mind", "SPERO — A venture firm for the purposeful", "BLOOMNET — The modern florist network", "KIMBALL MODERN — An interior design studio rooted in warm modernism".
3. "Let’s imagine what’s possible" — teks display besar, diikuti dua paragraf (diringkas): brand yang berkesan mengubah cara orang melihat sesuatu, mengubah produk menjadi ritual, tempat menjadi destinasi, dan ide baru menjadi kebutuhan; dan melalui strategi, identitas, desain, dan art direction, Atelier Nord Systems sampai ke inti yang membuat sebuah bisnis istimewa. Section diakhiri "***".
4. "FEATURED WORK" (H2) dengan tautan "SEE MORE WORK", dan empat item: "HENRI & HÉLÈNE — A neighborhood French bistro", "KIMBALL MODERN — An interior design firm exploring the interplay of light and texture", "SPERO VENTURES — A venture firm for the purposeful" (ditampilkan sebagai iframe "Spero Ventures brand video"), dan "THE MIND COMPANY — A destination for mental fitness made just for your mind".
5. Footer / blok kontak (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- Collage / marquee: enam proyek berulang (lihat §6 butir 2). Gambar Spero di kiri berubah antar tampilan (sunburst di atas dedaunan, lalu pipet di atas gelas laboratorium), konsisten dengan marquee / carousel dan video yang berputar. Kecepatan TIDAK diukur.
- "Let’s imagine what’s possible": dua paragraf diringkas (lihat §6 butir 3); diakhiri "***".
- "FEATURED WORK": empat item (lihat §6 butir 4). Item SPERO VENTURES adalah iframe video — dibangun sebagai panel berlabel, BUKAN tag video.
- Harga: TIDAK ADA harga, simbol mata uang, paket, atau fee di homepage maupun kelima path.
- Statistik: TIDAK ADA angka, jumlah, persentase, tahun berdiri, atau statistik lain.

## §8. SUBPAGE

### /pricing dan /careers — SATU 404 bersama

- URL: https://ateliernordsystems.example dan https://ateliernordsystems.example — URL tetap, tanpa redirect. Judul tab: "Page not found → Atelier Nord Systems".
- Halaman menampilkan header / intro Atelier Nord Systems biasa dan footer, dengan grid thumbnail proyek tiga baris dan kata "404" di sel tengah. TIDAK ADA heading lain atau pesan penjelasan.
- Status HTTP persis TIDAK ditampilkan; "404" dilaporkan hanya sebagai teks yang terlihat dan judul tab "Page not found".
- Di build, kedua path memakai 404.html yang sama (satu 404 bersama).

### /about — termuat (TIDAK ADA H1)

- URL: https://ateliernordsystems.example Judul tab: "About → Atelier Nord Systems".
- TIDAK ADA H1 yang teridentifikasi di outline halaman browser. Statement pembuka besar: "We believe great brands can change the course of a business.", diikuti paragraf tentang mengungkap apa yang membuat sebuah bisnis layak dipercaya, melalui strategi, identitas, desain, dan art direction.
- Tiga kolom di bawahnya: "HOW WE WORK" (bekerja dekat dengan founder dan tim di momen-momen penting), "WHAT WE DO" ("Brand strategy", "Naming", "Brand identity", "Art direction", "Web design", "Packaging design", "Signage design", "Print design", "Brand guidelines"), dan "INDUSTRIES" ("Health & wellness", "Climate & sustainability", "Emerging technology", "Hospitality, food, & beverage", "Venture capital", "Family, education & care", "Consumer products", "Pets & animal welfare", "Architecture & design", "Outdoors & recreation").
- Atelier Nord Systems dipimpin brand designer dan creative director "Jessica Strelioff", dengan jaringan spesialis tepercaya; "Every engagement is intentionally hands-on, with Jessica leading each project from start to finish."
- Kolaborator yang disebut: Brandon Souba, Christine Gonda, Danielle LaRoy, Grace Walker, Hunter Thompson, Jessica Hische, Jethro Leynes, Kelsey Aroian, Stina Wahlén, Zoltán Szalay.
- "WHO WE’VE WORKED WITH": Cambium, Desnudo Coffee, Facebook, Fine Arts Museums of San Francisco, Google, Instagram, Patagonia, Radial Health, Resy, Semple Brown, StockX, Storyworth, The Mind Company, Zed.
- "PRESS": "Spero on Brand New →", "Atelier Nord Systems in Communication Arts Magazine →", "Bloomnet on Brand New →", "The Mind Company on Brand New →", "Atelier Nord Systems in Visual Journal →", "Atelier Nord Systems in Creative Boom →", "Atelier Nord Systems on Ladies Who Create Podcast →", "Desnudo on The Dieline →", "Atelier Nord Systems on eCommerce Fuel Podcast →", "Atelier Nord Systems on Design by Women →", "The ROI of Branding with DesignerFund →", "Atelier Nord Systems on Adobe Live →".
- Halaman ditutup grid gambar proyek dan kata-kata besar "Where great brands begin", lalu footer biasa.
- Di build, /about memakai about.html TANPA tag h1 (statement pembuka dibangun sebagai paragraf ber-style heading).

### /blog — redirect ke homepage

- URL dibuka https://ateliernordsystems.example tetapi termuat sebagai https://ateliernordsystems.example dengan judul tab homepage dan H1 homepage "Where meaningful ideas become memorable brands".
- TIDAK ADA halaman blog, heading blog, atau daftar postingan terpisah.
- Di build, /blog TIDAK dibuat sebagai file terpisah.

### /contact — termuat (TIDAK ADA H1)

- URL: https://ateliernordsystems.example Judul tab: "Contact → Atelier Nord Systems".
- TIDAK ADA H1 yang teridentifikasi di outline halaman browser.
- Menampilkan wordmark "Atelier Nord Systems" besar, deskripsi studio yang sama seperti di tempat lain, lalu di tengah dengan background kuning pucat memudar ke putih: "For business inquiries, collaborations or hellos", "hello@ateliernordsystems.example", bunga dandelion emas kecil, dan "Follow along" dengan "Instagram", "LinkedIn", "X (Twitter)", "Substack".
- TIDAK ADA form kontak, nomor telepon, atau alamat.
- Di build, /contact memakai contact.html TANPA tag h1.

## §9. FOOTER

- Kiri: "For business inquiries, collaborations or hellos" dan tautan "hello@ateliernordsystems.example".
- Tengah: ilustrasi bunga seperti dandelion emas kecil.
- Kanan: "Instagram", "Linkedin", "X", "Substack" (dieja "LinkedIn" di halaman Contact itu sendiri; "Linkedin" di teks footer homepage — ejaan dipertahankan apa adanya per halaman).
- TIDAK ADA nomor telepon, alamat pos, baris copyright, tahun, tautan legal, atau form newsletter di footer di halaman mana pun yang diamati.

## §10. KOMPONEN & INTERAKSI

- Collage / marquee proyek: gambar berubah posisi dan susunan antar screenshot; gambar Spero berganti (konsisten video berputar). Kecepatan / durasi TIDAK diukur.
- Scroll-triggered reveal: area putih besar muncul sebelum gambar dan teks masuk viewport.
- Background /about dan /contact: kuning pucat di atas memudar ke putih ke bawah.
- Header: tetap terlihat saat scroll; mekanisme fixed / sticky tidak diukur.
- Video brand Spero Ventures (iframe): TIDAK diputar.
- Tautan SEE MORE WORK, WORK, studi kasus, press, sosial: TIDAK diklik.
- Loader: TIDAK ADA. Dialog cookie: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Collage / marquee proyek bergerak | Scroll / Otomatis | Gambar collage berubah posisi dan susunan antar screenshot di titik scroll berbeda (offset horizontal dan tinggi staggered berbeda), konsisten dengan marquee / carousel bergerak | marquee collage 26 px/detik (JS inline, auto-scroll, pause saat hover gambar, draggable + momentum) | Terverifikasi |
| 2 | Gambar Spero berganti (video berputar) | Otomatis | Gambar Spero di kiri berubah antar tampilan (sunburst di atas dedaunan, lalu pipet di atas gelas laboratorium), konsisten dengan video yang berputar | 0 <video> Spero di HTML mentah — video brand Spero adalah iframe Vimeo (kickVimeo JS, retry 1500ms); 1 <video> coin Bloomnet autoplay+muted+loop+playsInline terverifikasi | Terverifikasi |
| 3 | Scroll-triggered reveal | Scroll | Area putih besar muncul sebelum gambar dan teks masuk ke viewport saat scroll ke bawah, konsisten dengan reveal saat scroll | reveal opacity 1s ease (mask line, delay 0,15s/0,32s) + cell collage opacity 1,2s ease; transform 0,45–1s cubic-bezier(0.22,1,0.36,1) | Terverifikasi |
| 4 | Header tetap terlihat saat scroll | Scroll | Bar header tipis tetap terlihat di atas viewport di setiap screenshot saat scroll homepage; tidak bersembunyi, tidak berubah wording / layout | emblem matahari header berputar sunspin 16s linear infinite; tidak ada transisi sticky di CSS | Terverifikasi |
| 5 | Background kuning pucat memudar ke putih (/about, /contact) | Scroll | Di /about dan /contact, background kuning pucat di atas memudar menjadi putih ke arah bawah halaman | fade kuning→putih adalah gradien statis linear-gradient(#ffffd0 → #fff 30%) di <style> inline — tanpa durasi/animasi | Terverifikasi |
| 6 | Tautan SEE MORE WORK / WORK | Klik | Tautan "SEE MORE WORK" dan menu WORK ada; TIDAK diklik — tujuan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Video brand Spero Ventures (iframe) | Otomatis / Klik | Item SPERO VENTURES tampil sebagai iframe video brand; video TIDAK diputar saat observasi — isi dan durasi TIDAK terverifikasi | video brand Spero adalah iframe Vimeo (kickVimeo JS); 0 <video> di HTML mentah | BELUM terverifikasi |
| 8 | Tautan studi kasus / press / sosial | Klik | Tautan case study, press (12 link), dan Instagram / LinkedIn / X / Substack ada; TIDAK diklik — tujuan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader, splash screen, atau pop-up di load pertama, saat scroll, setelah reload, maupun di kelima path | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 10 | Dialog cookie / banner persetujuan | Load | Tidak ada dialog cookie, consent banner, atau pop-up di halaman mana pun | tidak ada elemen cookie/consent di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ateliernordsystems.example — dicek terminal 27 Nov 2026, homepage 43.350 byte, CSS 0 file eksternal situs (seluruh CSS di 1 blok <style> inline, 20.743 karakter) + Google Fonts css2 (Instrument Serif, 1.793 karakter).
- Font: 'Epicene Text' Light (woff2 epicene-text-light + light-italic) + 'Instrument Serif' (Google Fonts) + var(--serif).
- Warna token: --bg #fff; #000; #696969; #d9d9d9; gradien #ffffd0 → #fff; emblem matahari emas.
- Prompt box / elemen utama: H1 .tagline font-size var(--text-h3) = clamp(17px, 1.73vw, 24.9px), mobile 30px, max-width 480px; reveal H1 .mask > .line opacity 1s ease, delay 0.15s / 0.32s (baris 1 dan 2).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Marquee collage proyek | 26 px/detik | auto-scroll JS (pause saat hover gambar, draggable + momentum) | JS inline homepage (SPEED = 26) |
  | Reveal H1 (.mask > .line) | 1s | ease, delay 0.15s / 0.32s | <style> inline |
  | Reveal cell collage | 1,2s | ease (opacity); hover width/height 0.6s var(--ease), opacity 0.8s | <style> inline |
  | Reveal umum | 0,3–1,6s | ease; transform 0.45–1s cubic-bezier(0.22,1,0.36,1) (--ease) | <style> inline |
  | Emblem matahari nav (.nav-sun img) | 16s | linear infinite (sunspin) | <style> inline |
  | Video coin Bloomnet | autoplay | muted+loop+playsInline | HTML mentah (<video class="coin" src="/assets/bloom_goodside.mp4") |
- Layout & mobile: breakpoint max-width 720px (2 aturan); container tagline max-width 480px; radius tidak ada di CSS.
- Yang BELUM TERAMATI: kecepatan marquee tidak ada di CSS (hanya di JS inline: 26 px/detik); video brand Spero adalah iframe Vimeo (kickVimeo JS, retry 1500ms) — 0 <video> Spero di HTML mentah (satu-satunya <video> lain di HTML mentah adalah tag <video> kosong, src diisi JS); tidak ada elemen loader di HTML mentah; tidak ada elemen cookie/consent di HTML mentah; durasi fade background kuning pucat → putih tidak ada (fade itu gradien statis linear-gradient(#ffffd0 → #fff 30%)).

## §11. ALUR

- Homepage: TIDAK ADA alur form / transaksi. Tautan "SEE MORE WORK" — TIDAK diklik.
- /contact: TIDAK ADA form — hanya email hello@ateliernordsystems.example dan tautan sosial.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Konten di balik klik apa pun — TIDAK terverifikasi: halaman studi kasus, "SEE MORE WORK", halaman WORK, tautan Jessica Strelioff, tautan press, dan tujuan Instagram / LinkedIn / X / Substack.
- TIDAK ADA harga, statistik, nomor telepon, alamat, copyright, form kontak, konten blog, daftar lowongan, atau halaman pricing di apa yang terlihat; ketiadaan ini dilaporkan sebagai hasil observasi, bukan bukti tidak ada di tempat lain di situs.
- Status HTTP persis TIDAK ditampilkan; "404" hanya teks yang terlihat dan judul tab "Page not found" di /pricing dan /careers.
- Untuk /about dan /contact, TIDAK ADA elemen yang dilabeli H1 di outline browser — statement besar yang dikutip adalah teks pembuka / penutup yang terlihat, bukan heading.
- Paragraf panjang terpotong di pembacaan page text awal; intro homepage dan kalimat kepemimpinan / kolaborator About dibaca ulang penuh lewat query teks terarah, tetapi copy panjang lainnya diringkas, bukan dikutip penuh.
- Pemutaran video, kecepatan marquee, durasi animasi, dan konten di bawah area footer yang terlihat TIDAK diukur / diverifikasi.
- Tampilan mobile / tablet TIDAK terverifikasi.
