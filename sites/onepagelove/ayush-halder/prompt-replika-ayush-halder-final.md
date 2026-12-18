# PROMPT FINAL — REPLIKA Lina Bergstrom One

Bangun ulang website Lina Bergstrom One (https://linabergstromone.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag <video> — video asli diganti panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu).

# SPESIFIKASI REPLIKA — Lina Bergstrom One

- URL: https://linabergstromone.example
- Jenis situs: portfolio desainer (portfolio satu halaman Framer untuk desainer Lina Bergstrom One)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Lina Bergstrom One
- URL: https://linabergstromone.example
- Jenis situs: portfolio desainer — portfolio satu halaman Framer untuk desainer Lina Bergstrom One (product designer & art director)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Portfolio - Mr Bombastic | Lina Bergstrom One"

## §2. PETA SITUS

Situs SATU HALAMAN live: hanya homepage. Semua sub-path 404 Framer.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 live Framer, judul "Page Not Found \| Framer", H1 "Page not found", "This page doesn't exist or has moved.", tombol "Back to home" |
| About | /about | Diketik langsung — 404 yang sama |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama |
| Careers | /careers | Diketik langsung — 404 yang sama |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Semua nav internal adalah anchor (#work-section, #about-section); item karya link ke anchor di halaman.
- Halaman kedua yang dibuka: https://linabergstromone.example (karya utama, situs eksternal — tidak direplika; hanya dicatat linknya).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #111111 | Teks utama, pill header |
| Putih | #FFFFFF | Teks di pill header, latar halaman |
| Abu-abu | #6B7280 | Nama item Work yang tidak di-hover |
| Oranye api | #F97316 | Aksen foto hero (api) |

## §4. TIPOGRAFI

- Font display: sans-serif tebal (teramati) untuk "Lina Bergstrom One".
- Font isi: sans-serif (teramati), berat regular.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu halaman panjang.
- Header: banner atas + nav pill mengambang (sticky).
- Hero adalah foto api full-bleed yang tetap diam sementara konten di-scroll di atasnya.
- Footer: blok kontak dengan form email.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://linabergstromone.example):

1. Banner atas ("Designed $9Million funded product ↗")
2. Nav pill mengambang ("Work", "About", logo signature, "LinkedIn", "X")
3. Hero (foto api full-bleed, kalimat tengah, kartu template)
4. Penggaris "100 px" … "1200 px" + blok nama ("PORTFOLIO ©2025", "Lina Bergstrom One", "DESIGNER & ART DIRECTOR", "2025 ©")
5. Work ("Things I've made.")
6. Intro About ("Hi, myself Lina Bergstrom One, …")
7. "Work & Experience TM"
8. "Awards & Recognition"
9. Footer ("Keep in touch.")

## §7. PER SECTION

### §7.1 Banner atas

- "Designed $9Million funded product ↗" (link ke linabergstromone.example; link tidak dibuka).

### §7.2 Header / nav pill

- Nav pill mengambang, berurutan: "Work", "About", logo signature, "LinkedIn", "X".
- Link sosial "LinkedIn" dan "X" tidak dibuka.
- "About" → ./#about-section; "Work" → #work-section (anchor di halaman).

### §7.3 Hero

- Foto diam full-bleed api/ritual api. Kalimat tengah: "A product designer who enjoys understanding people as much as designing for them." — kalimat ini terlihat di screenshot tapi tidak ada di ekstraksi teks halaman.
- Tidak ada tombol CTA hero.
- Hero adalah foto api diam: pola apinya identik di screenshot beberapa menit berjauhan, termasuk setelah menunggu 6 detik (konfirmasi level tag tidak mungkin hanya dari observasi visual).

### §7.4 Penggaris + blok nama

- Penggaris "100 px" … "1200 px".
- "PORTFOLIO ©2025", "Lina Bergstrom One", "DESIGNER & ART DIRECTOR", "2025 ©".
- Subtext: "I'm a product designer & art director who loves turning good ideas into beautiful digital experiences that people actually enjoy using.", "Available for work", "Scroll to explore".

### §7.5 Kartu template

- Kartu di kanan bawah di atas hero: "Looking for a Portfolio?", "Stand out. Get hired.", "Used & loved by many designers across world →", tombol "80$ → Figma + Framer" (link ke halaman pembayaran Contra, tidak dibuka).

### §7.6 Work

- "Things I've made." — item: "Honorable Studio", "Rewardal", "Portfolio Exp.", "Lina Bergstrom One", "Mobile Exp.", "TruPartner", "Seller Dashboard", "Website Exp.", masing-masing diikuti "–".
- Expander "–" tidak diklik.
- Hover item daftar Work mengubah namanya menjadi hitam (yang lain tetap abu-abu) dan tombol "View work" mengikuti kursor.

### §7.7 Intro About

- "Hi, myself Lina Bergstrom One, a product designer and art director who likes turning messy ideas into clear, useful, and memorable experiences.", "Building in stealth.", "View site. Join waitlist" (Rewardal "View site. Join waitlist" href https://linabergstromone.example tidak dibuka).

### §7.8 Work & Experience TM

- "Work & Experience TM": "Honorable Studio©", "rewardal ©", "PERCIPIENCE LABS."

### §7.9 Awards & Recognition

- "Awards & Recognition": "Geeks for Geeks", "2025", "Hackathon Finalist"; "GIET", "Innovation", "2025", "Hackathon Finalist".

### §7.10 Footer

- "Keep in touch.", "Get updates when I post", field "Email" (textbox saja, plus tombol submit berupa ikon tanpa label teks; tidak ada field "Name").
- "Powai Lake, Mumbai, Maharashtra, India, 400076".
- "Site:" "Home", "Work", "About me"; "Social:" "X (twitter)", "LinkedIn"; "Contact:" "hello@linabergstromone.example".
- Tidak ada baris copyright di footer.
- Form email footer tidak disubmit saat observasi.

### §7.11 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- 404 halaman error Framer live, judul "Page Not Found | Framer". Teks persis: H1 "Page not found", "This page doesn't exist or has moved.", tombol "Back to home".
- /about padanan live terdekat: anchor homepage #about-section (nav "About" → ./#about-section).
- /blog: tidak ada padanan blog live.
- /contact: tidak ada form /contact; padanan live terdekat: footer "Contact:" "hello@linabergstromone.example" dan form email footer.
- /careers: tidak ada padanan live.

### §7.12 Lina Bergstrom One (halaman kedua, eksternal — tidak direplika)

- https://linabergstromone.example — live. H1: "Radically delightful home buying".
- Subtext/statistik: "300+ HAPPY FAMILIES", "HOMES WORTH 500+ CR SOLD", "AVERAGE TIME TO SELL: 45 DAYS", "WE GOT VC FUNDED!", "INDUSTRY LEADING NPS SCORE: 85".
- Tombol: "Browse Lina Bergstrom One Homes", "Sell Your House".
- Harga rumah INR Lina Bergstrom One ada di halaman eksternal linabergstromone.example, bukan di situs ini.

## §8. KOMPONEN & INTERAKSI

- Hover item Work: nama menjadi hitam (lainnya tetap abu-abu), tombol "View work" mengikuti kursor.
- Nav pill mengambang tetap sticky saat scroll.
- Hero foto api tetap diam (fixed) sementara konten di-scroll di atasnya.
- Scroll menampilkan section.
- Pada load pertama hero awalnya hitam dan gambar api baru muncul setelah reload kedua; beberapa gambar besar berulang kali terlihat masih loading ("pending") di momen capture.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hover item Work | Hover item daftar Work | Nama item berubah menjadi hitam (yang lain tetap abu-abu) dan tombol "View work" mengikuti kursor | tidak tercatat | V |
| 2 | Nav pill mengambang / sticky | Scroll | Pill header tetap mengambang/sticky saat halaman di-scroll | tidak tercatat | V |
| 3 | Hero foto api tetap diam (parallax) | Scroll | Gambar api hero tetap diam sementara konten di-scroll di atasnya | tidak tercatat | V |
| 4 | Section ter-reveal saat scroll | Scroll masuk viewport | Section menampilkan diri saat di-scroll masuk ke tampilan | tidak tercatat | V |
| 5 | Link sosial "LinkedIn" | Klik link | Link tidak dibuka — tujuan tidak terverifikasi | tidak tercatat | B |
| 6 | Link sosial "X" | Klik link | Link tidak dibuka — tujuan tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol template "80$ → Figma + Framer" | Klik tombol | Link ke halaman pembayaran Contra, tidak dibuka — tujuan tidak terverifikasi | tidak tercatat | B |
| 8 | Rewardal "View site. Join waitlist" | Klik link | Href https://linabergstromone.example tidak dibuka — tujuan tidak terverifikasi | tidak tercatat | B |
| 9 | Expander "–" pada item Work | Klik expander | Expander tidak diklik — efek tidak terverifikasi | tidak tercatat | B |
| 10 | Submit form newsletter footer | Klik tombol submit | Form tidak disubmit — hasil tidak terverifikasi | tidak tercatat | B |
| 11 | "Building in stealth." | Klik teks | Tujuan tidak terverifikasi | tidak tercatat | B |
| 12 | Gambar besar selalu selesai loading | Page load / scroll | Beberapa gambar besar berulang kali terlihat masih loading ("pending") di momen capture; apakah selalu selesai loading tidak terverifikasi | tidak tercatat | B |
| 13 | Loader tampil | Page load | TIDAK ADA loader — tidak ada spinner, logo screen, progress bar, atau countdown di kedua reload; halaman ter-render langsung | tidak tercatat | X |
| 14 | Video tampil | Page load | TIDAK ADA video — tidak ada tag `<video>` atau embedded video player, kontrol, autoplay, atau durasi yang teramati; hero adalah foto api diam (pola api identik di screenshot beberapa menit berjauhan, termasuk setelah menunggu 6 detik; konfirmasi level tag tidak mungkin hanya dari observasi visual) | tidak tercatat | X |
| 15 | Cookie banner muncul | Page load | TIDAK ADA cookie banner | tidak tercatat | X |
| 16 | Pop-up / modal muncul | Page load | TIDAK ADA pop-up atau modal (kartu template adalah kartu di atas hero, bukan modal) | tidak tercatat | X |
| 17 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 18 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 19 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 20 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 16 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://linabergstromone.example — dicek terminal 27 Nov 2026, homepage 336.386 byte (Framer), CSS 0 file eksternal — seluruh CSS inline di 7 blok <style>, total 134.942 karakter.
- Font: Inter, Geist (woff2 Google Fonts + framerusercontent.com).
- Warna token: tidak ada token warna kustom yang terdefinisi di CSS inline yang diambil (Framer memakai nilai eksplisit per elemen).
- Prompt box / elemen utama: satu-satunya transition di CSS inline: transition:color .15s (tombol clear input form .framer-form-text-input-clear) dan var(--framer-input-focused-transition) (input saat fokus). Tidak ada @keyframes / animation di CSS.
- Durasi & easing: tidak ada durasi animasi di CSS — semua gerakan digerakkan JS (framer-motion), tanpa durasi di CSS/HTML.
- Layout & mobile: tidak ada tag <h1> di HTML mentah (teks hero "A product designer who enjoys…" dan "Lina Bergstrom One" tidak ada di HTML — di-render JS Framer); breakpoint Framer HP ≤809.98px, tablet 810–1199.98px, desktop ≥1200px (hingga 1920px+); radius 4–5px; prefers-reduced-motion tidak ada.
- Yang BELUM TERAMATI: semua durasi §8A — hover item Work, nav pill sticky, parallax hero, scroll-reveal, submit newsletter: semuanya digerakkan JS (framer-motion), tidak ada durasi di CSS/HTML.
- Catatan penting: HTML mentah mengandung 3 elemen <video> (loop muted playsInline, aset framerusercontent.com — hero + 2 item Work) — berbeda dari observasi browser batch 40 yang mencatat tidak ada <video>. Perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini. Durasi video tidak tercatat.

## §9. ALUR

- Tidak ada keranjang atau checkout di situs ini.
- Form: hanya form email footer ("Keep in touch.", "Get updates when I post") — field "Email" textbox saja, tombol submit berupa ikon tanpa label teks; tidak disubmit saat observasi.

## §10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader (tidak ada spinner/logo screen/progress bar/countdown).
- Tidak ada video (tidak ada tag `<video>` atau embedded video player).
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada halaman pricing/about/blog/contact/careers live.
- Tidak ada carousel, marquee, counter, atau efek typing.
- Hanya dua angka uang, persis seperti tertulis: "80$" ("80$ → Figma + Framer") dan "$9Million" ("Designed $9Million funded product"). Tidak ada plan, harga lain, atau label mata uang selain "$".

## §12. YANG BELUM PASTI

- Link sosial "LinkedIn" dan "X"; link pembayaran Contra di tombol template ("80$ → Figma + Framer"); Rewardal "View site. Join waitlist" (href https://linabergstromone.example); expander "–" pada item Work; submit form newsletter footer; tujuan "Building in stealth."; apakah semua gambar besar selalu selesai loading; konfirmasi level tag untuk video; dan layout mobile — tidak diklik/dibuka/diuji.
- Kalimat hero tengah terlihat di screenshot tapi tidak ada di ekstraksi teks halaman.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
