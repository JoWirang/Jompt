# Prompt Replika 1:1 — BeaconStack East — https://beaconstackeast.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

---

# Spesifikasi Replika 1:1 — BeaconStack East — https://beaconstackeast.example

Gabungan No. 475 (DPS #275, batch 55, SiteInspire). Diobservasi live 28 Nov 2026 (~00:53–01:02 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Pricing). Tidak ada form yang diisi, tidak ada login ("Log in" tidak digunakan). Dialog consent dan pop-up dibiarkan apa adanya (tidak diklik).

## 1. Identitas

- Nama situs: BeaconStack East
- URL: https://beaconstackeast.example (redirect ke https://beaconstackeast.example).
- Jenis: situs SaaS aplikasi konstruksi, homepage + halaman kedua Pricing (/en/tarifs).
- Bahasa: Inggris (judul halaman Pricing berbahasa Prancis — lihat bagian 11/12).
- Tidak ada login gate untuk halaman yang dilihat; "Log in" tidak digunakan.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hero biru pucat, banner dan highlight kuning terang, tombol utama biru, label "Enterprise" ungu, footer cokelat keemasan.
- Judul sangat besar, tebal, sans membulat, hitam; teks isi sans polos dan kecil.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Banner kuning di atas: "Short on time? Check out our demo video →".
- Nav lengket (sticky): "Features", "Trades", "Testimonials", "Pricing", "en", "Log in", "Free trial →".
- "Features" dan "Trades" adalah dropdown.

## 4. Hero

- Eyebrow: "The 7-in-1 app" (di atas highlight kuning, terlihat setelah scroll ke atas).
- Judul: "WhatsApp for construction" dengan huruf sangat besar dan tebal.
- Tombol hero: "Free Trial", "Book a demo".
- Ilustrasi hero: telepon kuning yang kokoh, monitor biru, balon chat, lencana AI ungu, dan helm putih.

## 5. Isi homepage

### 5.1 Strip logo klien

- "GAGNERAUD", "ETF", "SIGNATURE", "SERFIM", "SPIE", "Ramery", "Colle", "GROUPE BRAJA", "GIESPER", "SOGEA ENVIRONNEMENT", "FAYAT".
- Logo-logo berulang dalam pita horizontal, diduga marquee yang bergerak; gerakan tidak terverifikasi antar tangkapan layar.

### 5.2 Bagian fitur dan cerita pelanggan

- "The 7-in-1 application"
- "WE WERE DRAWN TO BeaconStack East INITIALLY"
- "it's just every task"
- "Customer Stories - RJ Security & Communications"
- "MAYNOOTH (KILDARE)"
- "LONDON (ENGLAND)"
- "Book a demo"

## 6. Footer

- Footer cokelat keemasan dengan kolom tautan "ABOUT", "LEGAL", "SUPPORT", "FOLLOW US!".
- "Download BeaconStack East for free!", pemilih bahasa "English", dan "@beaconstackeast BeaconStack East SAS".
- Tautan footer: "Features", "Who we serve", "Testimonials", "Templates", "Blog", "Pricing", "We are hiring", "T&Cs", "Security", "Legal information", "DPA", "Vulnerability Disclosure", "hello@beaconstackeast.example", "01 84 60 64 68", "API Documentation", "Help desk", "Linkedin", "instagram", "YouTube", "English".

## 7. Halaman kedua — Pricing (https://beaconstackeast.example)

- "Make your money work harder"
- "Solo", "$0", "/month", "free for individual use", "Instant messaging", "Geo-located photos", "Construction file"
- "Pro", "$25", "/month", "/user with a minimum of 4 users", "Unlimited history", "Unlimited forms", "Custom reports"
- "Enterprise", "Let's talk about it!", "in addition to the Pro package:", "SSO", "Specific integrations", "Multi-team administration"
- "Join 40,000 users who use BeaconStack East every day"
- "Frequently asked questions", "What language is BeaconStack East available in?", "Is BeaconStack East accessible on all devices?", "Can I use BeaconStack East for free?", "How long does BeaconStack East store my photos? Do you charge for storage?", "If an employee leaves the company, do I lose all of their photos?", "Is my data safe at BeaconStack East?", "Reconnect the site and the office"

## 8. Animasi

- Strip logo: logo klien berulang dalam pita horizontal, diduga marquee yang bergerak; gerakan tidak terverifikasi antar tangkapan layar.
- Dialog consent muncul setelah scrolling dimulai.
- Pop-up "More of a visual learner?" muncul setelah scrolling.
- Hover 2× (pada "Pricing" dan "Free trial"): tidak ada perubahan yang terlihat pada tangkapan layar.
- Tidak ada durasi animasi yang terukur untuk gerakan apa pun — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Logo strip — client logos repeat in a horizontal band, suggesting a scrolling marquee | Automatic, logo strip | BELUM TERAMATI (gerakan tidak terverifikasi) | tidak tercatat |
| 2 | Consent dialog appears after scrolling begins | Scroll | BELUM TERAMATI (dialog muncul; gerakan tidak teramati) | tidak tercatat |
| 3 | "More of a visual learner?" pop-up appears after scrolling | Scroll | BELUM TERAMATI (pop-up muncul; gerakan tidak teramati) | tidak tercatat |
| 4 | Hover (Pricing, Free trial) | Hover | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: banner demo kuning — nav lengket — hero "WhatsApp for construction" ("Free Trial", "Book a demo") — strip logo klien — bagian fitur ("The 7-in-1 application") — cerita pelanggan ("WE WERE DRAWN TO BeaconStack East INITIALLY", "Customer Stories - RJ Security & Communications") — integrasi dan FAQ — footer cokelat keemasan. Halaman kedua Pricing: "Make your money work harder" — "Solo" $0 — "Pro" $25 — "Enterprise" "Let's talk about it!" — "Join 40,000 users who use BeaconStack East every day" — "Frequently asked questions".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Eyebrow "The 7-in-1 app" terlihat pada satu tangkapan layar (setelah scroll ke atas) dan TIDAK terlihat pada tangkapan layar load kedua — kontradiksi dua arah, dicatat apa adanya; di build eyebrow ditampilkan seperti yang terlihat pada load pertama.
- Judul halaman Pricing berbahasa Prancis ("Un tarif adapté à votre taille - BeaconStack East") meskipun isi halaman berbahasa Inggris — dicatat di sini dan di bagian 12; judul Prancis tidak dibangun sebagai judul halaman build (build memakai judul halaman "Pricing").
- Strip logo dibangun statis (baris nama klien) — gerakan marquee tidak terverifikasi, tidak dianimasikan.
- Gambar sangat bergantung pada pemuatan: pada load pertama 54 gambar masih pending dan strip logo sempat tampil sebagai pita kuning kosong sampai di-scroll; area biru pucat besar di atas footer sempat kosong selagi gambar pending. Di build, gambar diganti placeholder berlabel.
- Dialog consent dan pop-up "More of a visual learner?" menutupi sebagian halaman — keduanya TIDAK direplika di build (hanya bagian 12).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Dialog consent (Axeptio): "Hi there! We respect your privacy", "At BeaconStack East, we use cookies to help us keep our website secure, give you a better experience and show relevant advertising.", "Read the Privacy Policy", "I want to choose", "OK!" — tidak ada yang diklik. Ada juga tombol lingkaran kuning kecil "Manage your preferences about cookies" di kiri bawah pada load pertama dan tombol melayang "Continue without consent" kemudian — tidak ada yang diklik. Dialog consent TIDAK PERNAH direplika di build.
- Pop-up: "More of a visual learner?" — muncul setelah scrolling; TIDAK direplika di build.
- Judul halaman Pricing berbahasa Prancis: "Un tarif adapté à votre taille - BeaconStack East" (isi halaman berbahasa Inggris).
- "Log in" tidak digunakan; tidak ada login yang dicoba.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://beaconstackeast.example — dicek terminal 28 Nov 2026, HTTP 200, homepage 314.439 byte (curl ke https://beaconstackeast.example dialihkan ke URL final ini; redirect dikonfirmasi). CSS 1 file: `cdn.prod.website-files.com/685267c7d6e3beeee8064d21/css/kraaft-dev.webflow.shared.ebcd5eb31.min.css` (111.706 byte, HTTP 200, CSS shared Webflow). Plus 4 blok `<style>` inline di HTML (6.283 byte: transform awal elemen Webflow Interactions `[data-w-id]`; 80 byte: `@font-face{font-display:swap}`; 4.058 byte: font-smoothing + focus state; 98 byte: `html.is-locked,body.is-locked{overflow:hidden !important}`). 76 atribut `style="..."` inline di HTML.
- Durasi: 1s; 2s; 3s; 4s; 8s (angka mentah di file shared; sebagian besar milik komponen Webflow generik, bukan animasi halaman spesifik). Transisi terukur: `.1s` (slider dot), `.2s` (nav, dropdown, opacity), `.3s` (slider arrow), `.4s` (dropdown `cubic-bezier(.591,-.005,.25,1)`), `.8s` (spinner `spin`).
- Easing: `cubic-bezier(.591,-.005,.25,1)` (dropdown/accordion); `linear` (7×, spinner + slider).
- Keyframes: `spin` (rotate 0→360, dipakai spinner `.8s linear infinite`).
- Animasi / transisi (dengan konteks):
  - Spinner: `animation: .8s linear infinite spin`
  - Dropdown/accordion: `transition: all .4s cubic-bezier(.591,-.005,.25,1)`
  - Nav: `transition: all .2s, padding-bottom .2s, padding-top .2s`; nav `transform: translateY(-10…)` (nilai terpotong di ekstraksi)
  - Slider: `transition: all .3s` (arrow), `transition: background-color .1s, color .1s` (dot)
  - Logo strip (marquee): kata "marquee" TIDAK ADA di HTML mentah (0×) dan tidak ada keyframes marquee di CSS shared; durasi gerakan strip logo tidak tercatat dari terminal — gerakan marquee tidak terverifikasi dari CSS (catatan: strip memakai Swiper, `swiper-bundle.min.js` dimuat; durasi autoplay tidak tercatat di CSS)
  - Webflow Interactions: transform awal elemen ada di blok `<style>` inline 6.283 byte (`translate3d(0, 1rem, 0) scale3d(1,1,1)...` pada `[data-w-id="f5af9cda-..."]`); durasi IX tidak tercatat di CSS
- Font: `Azeret` (variabel `--fonts--azeret: Azeret, Arial, sans-serif`); `Arial, sans-serif`; `Helvetica Neue, Helvetica, Ubuntu, Segoe UI, Verdana, sans-serif`; `webflow-icons` (5× `@font-face`, sebagian milik Webflow); `monospace`, `serif`, `sans-serif`.
- Warna (token `:root`): `--base-color-brand--blue: #2d62ff`; `--base-color-brand--yellow: #ffd738`; `--base-color-brand--purple: #9129ff`; `--base-color-brand--brown: #ac6f2c`; `--base-color-brand--grey: #575757`; `--base-color-brand--black: black`; `--base-color-brand--white: white`; `--base-color-brand--bg-blue: #e3f3fd`; `--base-color-brand--bg-purple: #b7c5fd`; `--base-color-brand--blue-light: #d9e5ff`; `--base-color-brand--blue-lighter: #ecf0fe`. Hex terbanyak di file: `#0000` (25×), `#fff` (17×), `#fff0` (11×), `#ccc` (9×), `#000` (7×), `#222` (7×), `#0000001a` (6×), `#ddd` (6×), `#75869600` (5×), `#333` (4×), `#3898ec` (4×, biru tautan Webflow), `#e2e2e2` (3×), `#eee` (3×), `#fafafa` (3×).
- Breakpoint (media query): max-width 479px / 767px / 991px; min-width 768px / 1280px / 1440px (pola Webflow standar).
- Radius: `.125rem`, `.25rem`, `.625rem`, `.75rem`, `.875rem`, `1.25rem`, `0`, `100%`.
- Ukuran teks: `.75rem`, `.875rem`, `1.125rem`, `1.25rem`; `.t-hero_title{font-size:3.5rem}` (desktop; `3rem` lalu `2.2rem` di breakpoint kecil); `.heading-style-h1{font-size:5rem;font-weight:900;line-height:1.0375}` (desktop; `3rem` di breakpoint kecil); `.heading-style-h2{font-size:2rem}`; `.heading-style-h4{font-size:2.5rem}`; `.heading-style-h5{font-size:.875rem}`; `.tarifs_price-number{font-size:2.5rem}` (`.is-small{font-size:1.75rem}`).
- Inline style: 76 atribut `style="..."` di HTML; 4 blok `<style>` (lihat di atas).
- H1: reset `h1{margin:.67em 0;font-size:2em}`; `h1{margin-top:20px;font-size:38px;line-height:44px}`; `h1,h2,h3,h4,h5,h6{margin-bottom:10px;font-weight:700}`; kelas hero `.t-hero_title` 3.5rem (lihat di atas).
- Container / grid: `.container` Webflow standar (`max-width: 940px` tercatat 1×); grid 12 kolom (`grid-template-columns: 1fr ×12`), 6 kolom, 4 kolom, 3 kolom, 2 kolom; `display:grid` 25×, `display:flex` 122×; class wrapper banyak (`.arguments_wrapper`, `.benefits_wrapper`, `.case-page_grid`, `.footer_apps-wrapper`, dsb.).
- Cross-check string: "BeaconStack East" — KETEMU, 8× di HTML homepage.
- Yang BELUM TERAMATI: durasi gerakan strip logo/marquee (tidak ada keyframes marquee di CSS); durasi Webflow Interactions (IX) tidak tercatat di CSS; durasi autoplay Swiper strip logo tidak tercatat di CSS; spinner `.8s` adalah komponen Webflow generik dan TIDAK diisi ke §8A (tidak ada animasi loading yang terverifikasi di browser).
