# PROMPT FINAL — REPLIKA Mateo Cruz East

Bangun ulang website Mateo Cruz East (https://mateocruzeast.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Mateo Cruz East

- URL: https://mateocruzeast.example (https://mateocruzeast.example)
- Jenis situs: portfolio personal (web designer & marketing strategist)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Mateo Cruz East
- URL: https://mateocruzeast.example — diminta dengan www, mendarat di https://mateocruzeast.example (redirect www → non-www)
- Jenis situs: portfolio personal — web designer dan marketing strategist independen dari Vancouver (Tiny Coast Digital)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Vancouver Web Designer | Mateo Cruz East"

## §2. PETA SITUS

Situs SATU HALAMAN (homepage) + halaman case-study proyek di bawah /works/ + halaman 404 bergambar yang sama untuk semua sub-path standar.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| DSGN Dept. (case study) | /works/dsgn-dept | "Selected projects" → "DSGN Dept." |
| Pricing | /pricing | Diketik langsung — 404: "Error 404" / "Oops... Page not found!" (ilustrasi kaktus hijau tersenyum dan balon kuning sedih), tanpa tombol, header/footer standar |
| About | /about | Diketik langsung — 404 yang sama; padanan live terdekat: section "About me" di homepage (anchor /#about) |
| Blog | /blog | Diketik langsung — 404 yang sama; tidak ada padanan blog di mana pun di situs |
| Contact | /contact | Diketik langsung — 404 yang sama; padanan live terdekat: blok kontak footer homepage; TIDAK ada contact form |
| Careers | /careers | Diketik langsung — 404 yang sama; tidak ada padanan careers/jobs |

Catatan peta situs:

- Redirect: mateocruzeast.example → mateocruzeast.example (direplika dengan halaman redirect meta-refresh).
- Lima halaman proyek lain (Emily Durham, Panobi, Daisy, UWIN, Better Finances) tidak dibuka saat observasi.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem | #F5EFE3 | Latar hero / halaman |
| Hitam | #111111 | Teks utama, tombol hamburger, overlay menu |
| Biru | #1D4ED8 | Panel "Services" |
| Hijau | #15803D | Panel "FAQ" |
| Kuning | #FACC15 | Kucing kuning di ilustrasi hero |
| Putih | #FFFFFF | Latar kartu / teks di panel gelap |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk H1.
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu halaman panjang: header (nama kiri atas, tombol hamburger hitam kanan atas), hero ilustrasi full-viewport, "Selected projects", panel biru "Services", "Kind Words", About, "Clients I've worked with", "Work featured by", panel hijau "FAQ", footer/kontak.
- Tidak ada baris copyright yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://mateocruzeast.example):

1. Header ("Mateo Cruz East" kiri atas, tombol hamburger hitam kanan atas)
2. Hero (ilustrasi meja gambar tangan full-viewport di atas krem; eyebrow "Hello !"; H1 "I'm an independent web designer and marketing strategist with 10+ years of experience.")
3. "Selected projects" ("DSGN Dept.", "Emily Durham", "Panobi", "Daisy", "UWIN", "Better Finances"; testimoni "Naomi MacDougall + Jessica Sullivan, DSGN Dept."; strip horizontal gambar proyek)
4. "Services" (panel biru: "WEBSITE DESIGN", "MARKETING STRATEGY", "CONTENT STRATEGY", "SEO & AEO")
5. "Kind Words" (delapan testimoni)
6. About (H2 "Get started with a website that works as hard as you do", H3 "About me")
7. "Clients I've worked with"
8. "Work featured by"
9. "FAQ" (panel hijau: "Your questions, answered with clarity")
10. Footer/Contact (H2 "Have a project in mind? Let's bring it to life.", marquee email "hello@mateocruzeast.example", "Made by Tiny Coast Digital", "hello@mateocruzeast.example")

/works/dsgn-dept: H1 "DSGN Dept." + intro + galeri gambar "Web Design" + link "Next Project" + footer yang sama dengan homepage.

## §7. PER SECTION

### §7.1 Header

- "Mateo Cruz East" kiri atas, tombol hamburger hitam kanan atas.
- Menu hamburger (overlay hitam full-screen) berurutan: "Work", "About", "Contact", plus "hello@mateocruzeast.example"; link nav adalah anchor: Work → /#works, About → /#about, Contact → /#contact.

### §7.2 Hero homepage

- Ilustrasi meja gambar tangan dari atas satu viewport penuh (orang di laptop, kucing kuning, teko, bonsai, gunting) di atas krem.
- Eyebrow: "Hello !"
- H1: "I'm an independent web designer and marketing strategist with 10+ years of experience."
- Tidak ada tombol hero dan tidak ada paragraf subtext yang terlihat.

### §7.3 Selected projects

- "Selected projects" — "DSGN Dept.", "Emily Durham", "Panobi", "Daisy", "UWIN", "Better Finances".
- Testimoni dari "Naomi MacDougall + Jessica Sullivan, DSGN Dept." (kutipan diringkas saat observasi — isi verbatim tidak tercatat).
- Strip horizontal gambar proyek mengikuti (memanjang melewati tepi kanan viewport).

### §7.4 Services

- Panel biru — "WEBSITE DESIGN", "MARKETING STRATEGY", "CONTENT STRATEGY", "SEO & AEO" (hanya heading, tanpa deskripsi; meng-hover "WEBSITE DESIGN" tidak menampilkan apa pun).

### §7.5 Kind Words

- Delapan testimoni, peran: "Best Selling Author", "CEO & Founder", "Business Owner", "Marketing Manager", "Ecologist & Researcher", "Design Agency", "Clinic Owner", "Business Owner" (kutipan diringkas saat observasi — isi verbatim tidak tercatat).

### §7.6 About

- H2: "Get started with a website that works as hard as you do"
- H3: "About me" (copy diringkas: web designer dengan lebih dari satu dekade pengalaman marketing yang membuat website strategis dan mudah dikelola; berbasis di "Vancouver, BC, working with clients worldwide"; ditandatangani "Mateo Cruz East").

### §7.7 Clients I've worked with

- "Professional Service Firms / Startups / Small Business / Finance / Law / Engineering / Nonprofits / Social Enterprise / Award Winning Creatives / Authors / Podcast Hosts / Health & Wellness / Sustainability Focused Orgs"

### §7.8 Work featured by

- "One Page Love / Site of Sites / H1 Gallery / A1 Gallery / Creative Boom / Designer Daily Report / Supahero.io / Lapa Ninja / Refs Gallery / Site Inspire /"

### §7.9 FAQ

- Panel hijau — "Your questions, answered with clarity".
- Pertanyaan: "What services do you offer?", "What does a typical project process look like?", "How long does a project usually take?", "Do you work with international clients?", "What does it cost to work with you?", "How can I start a project with you?"
- Jawaban yang teruji (FAQ biaya): "Investment varies depending on the size and complexity of the project, generally ranging from around $4000 to $20,000+." (diringkas setelahnya: situs dengan scope lebih kecil/ringan di ujung bawah, build custom yang lebih besar lebih tinggi).
- Lima jawaban FAQ lain tidak dibuka.

### §7.10 Footer / Contact

- H2: "Have a project in mind? Let's bring it to life."
- Marquee email berulang "hello@mateocruzeast.example", "Made by Tiny Coast Digital", "hello@mateocruzeast.example".
- Tidak ada baris copyright yang terlihat.

### §7.11 /works/dsgn-dept

- Judul: "DSGN Dept.", H1 "DSGN Dept."
- Intro (diringkas): "DSGN Dept." adalah studio desain cetak yang dipimpin desainer buku Kanada pemenang penghargaan Naomi MacDougall dan Jessica Sullivan, membutuhkan rumah digital yang sama pertimbangannya dengan proyek-proyek mereka; situsnya memadukan animasi scroll halus dengan estetika editorial minimalis, tipografi besar, dan fotografi edge-to-edge, dan "has since been featured on Siteinspire."
- Section: galeri gambar "Web Design" dan link "Next Project"; footer yang sama dengan homepage.

### §7.12 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- H1: "Error 404" dan "Oops... Page not found!" dengan ilustrasi kaktus hijau tersenyum dan balon kuning sedih; tidak ada tombol di halaman 404, hanya header/footer standar.
- /contact: tidak ada contact form — kontak hanya lewat link email.

## §8. KOMPONEN & INTERAKSI

- Menu hamburger: overlay hitam full-screen membuka/menutup; link anchor ke /#works, /#about, /#contact.
- Accordion FAQ: klik pertanyaan mengembang dan jawaban muncul (teruji pada pertanyaan biaya).
- Hover "WEBSITE DESIGN": tidak menampilkan apa pun.
- Strip gambar proyek horizontal memanjang melewati tepi kanan viewport; auto-scroll belum terverifikasi.
- Marquee email footer: email berulang; gerakan auto-scroll belum terverifikasi (ditampilkan statis di replika).
- Tidak ada loader, video, cookie banner, pop-up, modal, atau form di situs ini.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Menu hamburger membuka/menutup | Klik tombol hamburger | Overlay hitam full-screen fade/slide masuk di atas hero; klik lagi menutup | tidak tercatat | V |
| 2 | Accordion FAQ mengembang | Klik pertanyaan FAQ | Jawaban muncul (teruji pada "What does it cost to work with you?") | tidak tercatat | V |
| 3 | Hover "WEBSITE DESIGN" | Hover | Tidak menampilkan apa pun | tidak tercatat | V |
| 4 | Strip gambar proyek horizontal | Scroll / tampil | Strip memanjang melewati tepi kanan viewport setelah "Selected projects"; auto-scroll belum terverifikasi | tidak tercatat | B |
| 5 | Marquee email footer | Otomatis saat halaman terlihat | Email berulang "hello@mateocruzeast.example"; gerakan auto-scroll belum terverifikasi | tidak tercatat | B |
| 6 | Scroll-reveal section | Scroll masuk viewport | Belum terverifikasi — efek scroll-reveal tidak di-timing/diuji | tidak tercatat | B |
| 7 | Hover gambar proyek | Hover | Belum terverifikasi — efek hover tidak diuji | tidak tercatat | B |
| 8 | Jawaban FAQ 5 lainnya | Klik pertanyaan FAQ | 5 jawaban tidak dibuka ("What services do you offer?", "What does a typical project process look like?", "How long does a project usually take?", "Do you work with international clients?", "How can I start a project with you?") | tidak tercatat | B |
| 9 | Link "Next Project" | Klik link | Tidak diklik — tujuan tidak terverifikasi | tidak tercatat | B |
| 10 | Link eksternal / mailto | Klik link | "Tiny Coast Digital", "Siteinspire", situs klien, perilaku email/mailto tidak diuji | tidak tercatat | B |
| 11 | Blok "Get started with a website that works as hard as you do" | Klik blok | Tidak ada link href di tampilan halaman — destinasi tidak terverifikasi | tidak tercatat | B |
| 12 | Halaman proyek lain (5 halaman /works/) | Klik kartu proyek | Emily Durham, Panobi, Daisy, UWIN, Better Finances tidak dibuka | tidak tercatat | B |
| 13 | Loader / preloader muncul | Page load | TIDAK ADA loader; kedua reload langsung menampilkan ilustrasi hero | tidak tercatat | X |
| 14 | Video diputar | Otomatis / klik | TIDAK ADA `<video>` atau embedded player di homepage, halaman 404, atau halaman DSGN Dept. | tidak tercatat | X |
| 15 | Cookie banner / pop-up / modal muncul | Page load | TIDAK ADA cookie banner, pop-up, newsletter, atau modal | tidak tercatat | X |
| 16 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 17 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |
| 18 | Carousel / slider autoplay | Otomatis / klik | TIDAK ADA kontrol carousel atau slider autoplay yang terlihat | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 15 movement(s).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://mateocruzeast.example — dicek terminal 27 Nov 2026, homepage 846.749 byte, CSS 0 file eksternal, total 201.680 karakter (5 blok <style> inline, situs Framer).
- Font: "Inter Display" (H1, weight 700), "Inter" (body), "Cabinet Grotesk", "Averia Serif Libre", "Homemade Apple", "Fragment Mono", "Grape Nuts". File woff2 Framer (contoh: 05KsVHGDmqXSBXM4yRZ65P8i0s.woff2).
- Warna token: teks #0f0f0f; latar krem rgb(247, 244, 237); latar terang rgb(251, 251, 251).
- Prompt box / elemen utama: tidak ada form/prompt box di situs ini. Satu-satunya `transition` di CSS inline: `color .2s cubic-bezier(.44,0,.56,1)`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi warna (CSS inline) | 200ms | cubic-bezier(.44,0,.56,1) | CSS inline |
  | Reveal/animasi Framer (motion, per elemen) | 0.4s–1.9s | spring, bounce 0.2–0.5, delay 0–0.6s | JSON varian Framer di HTML mentah (50 objek transition; paling sering: duration 0.4s, delay 0.4s, 12×) |
  | Keyframes / animation | tidak ada | — | CSS inline (0 @keyframes) |
- Layout & mobile: H1 hero 72px (desktop) / 48px (varian layar kecil); heading layanan (elemen h1) 70px / 50px; breakpoint Framer: HP ≤809.98px, tablet 810–1199.98px, desktop ≥1200px; radius tersering 40px (6×), lalu 16px (4×); tidak ada prefers-reduced-motion.
- Yang BELUM TERAMATI: durasi spesifik overlay menu hamburger, accordion FAQ, strip gambar proyek, marquee email footer, dan scroll-reveal tidak dapat dipetakan ke satu nilai — transisi Framer berupa spring per elemen (0.4s–1.9s) tanpa label gerakan; semua sel Durasi/Easing §8A tetap "tidak tercatat". Tidak ada elemen <video> di HTML mentah (0), konsisten dengan observasi browser.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Navigasi: klik hamburger → overlay menu → pilih "Work" / "About" / "Contact" (anchor ke section homepage).
- FAQ: klik pertanyaan → jawaban mengembang.
- Kontak: hanya lewat link email "hello@mateocruzeast.example" — tidak ada form.
- Proyek: klik kartu proyek → halaman case study /works/ (hanya DSGN Dept. yang dibuka saat observasi).

## §10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada tombol hero dan tidak ada paragraf subtext di hero.
- Tidak ada loader/preloader.
- Tidak ada video.
- Tidak ada cookie banner, pop-up, newsletter, modal, atau form apa pun.
- Tidak ada baris copyright.
- Tidak ada halaman pricing/blog/careers live; tidak ada sign-in.

## §12. YANG BELUM PASTI

- Lima halaman proyek lainnya (Emily Durham, Panobi, Daisy, UWIN, Better Finances); lima jawaban FAQ lainnya; link "Next Project"; link eksternal ("Tiny Coast Digital", "Siteinspire", situs klien, perilaku email/mailto); destinasi blok "Get started with a website that works as hard as you do" (tidak ada link href di tampilan halaman); layout mobile/responsive; autoplay atau timing marquee email dan strip gambar proyek; perilaku dan durasi animasi scroll; timing loader di luar dua reload; link sosial (tidak ada yang terlihat); dan apa pun di balik sign-in (tidak ada di situs).
- Isi verbatim testimoni "Kind Words" dan testimoni DSGN Dept. tidak tercatat (diringkas saat observasi) — replika memakai placeholder jujur berlabel "isi testimoni belum terverifikasi".
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
