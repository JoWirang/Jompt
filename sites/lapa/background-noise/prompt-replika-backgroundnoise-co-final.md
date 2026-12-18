# Prompt Replika 1:1 — BACKGROUND Vectora Digital — https://vectoradigital.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — BACKGROUND Vectora Digital — https://vectoradigital.example

Gabungan No. 426 (DPS batch 46, SiteInspire). Diobservasi live 28 Nov 2026 (~00:28–00:35 +03). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diklik. Tidak ada cookie banner yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Vectora Digital
- URL: https://vectoradigital.example
- Jenis: situs agency marketing dan business consulting (BIPOC and female-led), satu homepage + halaman About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar navy sangat gelap, hampir hitam, bertekstur.
- Headline raksasa dalam huruf kapital condensed tebal warna abu-abu pucat.
- Tombol "GET IN TOUCH" hijau limau terang.
- Pita header kartu leadership di halaman About: kuning, limau, dan oranye.
- Teks tubuh kecil warna putih/abu-abu muda, sans-serif.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar atas tipis berbingkai, terbagi ke dalam sel-sel yang sama lebar.
- Kiri: logo kecil "BGN".
- Tautan: "ABOUT BGN", "TESTIMONIALS", "BLOGS", "SONIC".
- Kanan: tombol hijau limau terang "GET IN TOUCH".
- Tidak ada menu, search, atau tombol lain yang terlihat.

## 4. Hero

- Latar navy sangat gelap bertekstur.
- Tengah: radial burst warna-warni besar (sinar merah, oranye, kuning, hijau, biru, ungu) di belakang huruf kapital condensed raksasa warna abu-abu pucat "BACKGROUND" / "Vectora Digital".
- Di bawah: "A BIPOC AND FEMALE-LED MARKETING AND BUSINESS CONSULTING AGENCY".
- Baris berikutnya terlihat terpotong di screenshot: "STARTUP TO" [terpotong — sisa baris itu berada di luar layar / di tengah animasi dan tidak dilengkapi di sini].
- Saat load pertama, screenshot pertama adalah layar gelap bertekstur kosong tanpa teks selama beberapa detik, baru kemudian hero muncul — dicatat seperti teramati, bukan sebagai kegagalan.

## 5. Isi homepage

- (1) Hero seperti di atas.
- (2) "VETERAN" / "EXPERTISE" — huruf kapital outline sangat besar, dengan daftar dua kolom di kanan.
- (3) Grid logo klien.
- (4) Testimonial.
- (5) Call-to-action besar "A BIPOC AND FEMALE-LED MARKETING AND BUSINESS CONSULTING AGENCY" dengan "CONTACT US".
- (6) Footer.
- Baris expertise, berurutan: "RESEARCH AND ANALYTICS", "STRATEGY", "PAID MEDIA", "SONIC : PERFORMANCE-BASED CREATOR CAMPAIGNS", "LEARN MORE ABOUT SONIC".
- Poin-poin expertise, berurutan seperti tercantum di laporan: "MARKET RESEARCH", "AUDIENCE SEGMENTATION", "CONSUMER JOURNEY DEVELOPMENT", "CONVERSATION TRACKING & SENTIMENT ANALYSIS", "MEASUREMENT PLANS", "PERFORMANCE REPORTS", "BUSINESS GROWTH STRATEGY", "BRAND STRATEGY", "CONTENT STRATEGY", "PRODUCT STRATEGY", "COMMERCE STRATEGY", "SEARCH", "SOCIAL", "PROGRAMMATIC", "DIRECT BUYS", "OLV", "AUDIO", "OOH", "PRINT", "WE MANAGE END-TO-END OF THE CREATOR WORKFLOW", "CREATOR STRATEGY", "CREATOR MANAGEMENT", "CREATIVE DEVELOPMENT", "PAID AMPLIFICATION", "MEASUREMENT & REPORTING".
- Grid logo klien (logo yang terlihat): "Rebundle", "Larken", "Dr Naana Beauty", "Relay", "Cruff Mike", "Dear Georgie", "pllay", "Emmotiv", "Cecred", "Taco Bell", "Boka".
- Testimonial yang terlihat: "Background Vectora Digital has completely transformed our paid media strategy. Their expertise and dedication has allowed us to scale our business to new heights. The team is truly an extension of ours, and we highly recommend them to anyone looking to elevate their marketing efforts." — "TINA", "LARKEN".
- Kontrol testimonial: panah "<" dan ">" serta "VIEW ALL TESTIMONIALS".
- Gambar badge "Women owned" di dekat CTA footer.

## 6. Footer

- "A BIPOC AND FEMALE-LED MARKETING AND BUSINESS CONSULTING AGENCY", "CONTACT US", "LinkedIn", "ABOUT BGN", "TESTIMONIALS", "BLOGS", "SONIC".
- Tidak ada alamat, telepon, atau baris copyright yang terlihat di screenshot footer yang diambil.

## 7. Halaman kedua — About (https://vectoradigital.example)

- Hero: "A B O U T" / "B G N" dalam huruf kapital pucat raksasa, dengan gambar kecil di tengah.
- Teks terlihat: "USING THE PRIVILEGE OF OUR SEATS AT LEADERSHIP TABLES, OUR GOAL IS TO PROMOTE DIVERSITY THROUGH INCLUSIVE STRATEGIES, ENSURING THAT CHARACTERS AND NARRATIVES GENUINELY ENCOMPASS THE FULL SPECTRUM OF HUMAN EXPERIENCES."
- Lalu "M A K I N G" / "A" / "D I F F E R E N C E" / "O N E" / "C L I E N T" / "A T" / "A" / "T I M E" dan "L E A D E R S H I P" / "OUR TEAM BELIEVES THAT PARTNERSHIP SHOULD BE ACCESSIBLE TO EVERYONE."
- Kartu leadership (tiga kolom): "ANAR SHAH" — "CHIEF EXECUTIVE OFFICER" (pita kuning); "ALEXIS TONEY" — "CHIEF STRATEGY & INNOVATION OFFICER" (pita limau); "GRACE KWAK" — "CHIEF MARKETING OFFICER" (pita oranye), masing-masing dengan portrait hitam-putih dan seni garis lengkung tipis di belakangnya.
- Halaman About kemudian mengulang daftar Expertise dan CTA footer.
- Foto: portrait hitam-putih di kartu leadership; gambar kecil di tengah hero About.

## 8. Animasi

- Load/intro (kedua load): screenshot pertama adalah layar gelap bertekstur kosong tanpa teks, lalu hero muncul dengan burst dan huruf di tengah gerakan (teks navigasi terpotong vertikal di screenshot tengah animasi). Efek: fade/slide-in hero dan burst. Durasi: tidak tercatat.
- Radial burst: burst membesar/berkembang antara screenshot tengah animasi dan screenshot yang sudah settle. Durasi: tidak tercatat.
- Hover baris expertise: baris "PAID MEDIA" tampil dalam pita abu-abu muda/putih dengan teks gelap saat kursor di atasnya, berbeda dengan baris gelap lainnya. Efek: perubahan warna latar. Durasi: tidak tercatat (tampak instan di screenshot).
- Scroll reveal: section muncul saat halaman di-scroll; tidak ada jarak geser atau durasi yang terukur — tidak tercatat.
- Tidak ada animasi lain yang terverifikasi berbeda dari perubahan keadaan instan.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade/slide-in hero + burst | Page load/reload, hero homepage | Terverifikasi | tidak tercatat |
| 2 | Radial burst membesar | Page load, hero homepage | Terverifikasi | tidak tercatat |
| 3 | Hover baris "PAID MEDIA": pita abu-abu muda/putih dengan teks gelap | Hover, baris expertise homepage | BELUM (colour swap instan) | tidak tercatat |
| 4 | Scroll reveal section | Scroll, homepage | BELUM | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: hero (blank gelap dulu, lalu muncul) — "VETERAN" / "EXPERTISE" (hover baris mengubah warna latar seketika) — grid logo klien — testimonial (panah "<" ">" dan "VIEW ALL TESTIMONIALS") — CTA besar "CONTACT US" — footer. "ABOUT BGN" membuka halaman About; halaman About mengulang daftar Expertise dan CTA footer.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Baris "STARTUP TO" terpotong di screenshot — ditampilkan apa adanya, tidak dilengkapi.
- Pengelompokan poin-poin expertise ke tiap baris (RESEARCH AND ANALYTICS, STRATEGY, PAID MEDIA, SONIC) tidak terekam satu per satu di laporan; build mengelompokkan poin-poin mengikuti urutan tercantum di laporan.
- Hero pertama blank gelap lalu muncul — build mereplika perilaku itu, jangan "diperbaiki" jadi hero normal.
- Radial burst dan portrait hitam-putih diganti blok placeholder / bentuk CSS (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Tidak ada harga yang terlihat di homepage maupun halaman About.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks hero "BACKGROUND / Vectora Digital" tidak ada di HTML mentah (0 kemunculan) — headline hero berupa SVG di dalam `.home-hero-embed`.
- Ada `.preloader` (`display: none` default, `position: fixed; inset: 0%`, background `var(--bgn-black)`), `.preloader-h1` (4.8rem) dan `.preloader-count` (2rem) — tapi tidak ada durasi animasi preloader/burst di CSS maupun HTML; durasi kemungkinan hidup di `webflow.js` / `index.js` custom (tidak diunduh sesuai metode).
- Tidak ada aturan hover khusus baris expertise yang teridentifikasi di CSS; hanya transisi generik 0.3s/0.1s — durasi hover tidak tercatat.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://vectoradigital.example — dicek terminal 28 Nov 2026, homepage 185.963 byte (HTTP 200), CSS 1 file, total 117.493 karakter.
  - `Vectora Digital.webflow.shared.4d8eb438a.css` — 117.504 byte
- Platform: Webflow. Script: `webflow.js` + custom `https://vectoradigital.example` (tidak diunduh — di luar metode).
- Font: **Nebulas** (Nebulas, Nebulas Semi, Nebulas Extra). File woff2 di CDN Webflow: `nebulas-regular`, `nebulas-medium`, `nebulas-semi-bold`, `nebulas-bold`, `nebulas-extra-bold`, `nebulas-black`.
- Warna token (variabel `--bgn-*` di CSS): `--bgn-black: #1b152b`, `--bgn-blue: #5214e1`, `--bgn-green: #b8ff12`, `--bgn-orange: #ff8d0a`, `--bgn-pink: #e934d4`, `--bgn-yellow: #fff42c`, `--bgn-white: whitesmoke`, `--grey: #c2c2c2`. Hex tersering lain: `#fff`, `#f5f5f5`.
- Durasi & easing:

| elemen | durasi | easing | sumber |
|---|---|---|---|
| spin (keyframes, kemungkinan loader/spinner Webflow) | 0.8s linear infinite | linear | CSS `animation: .8s linear infinite spin` |
| transisi generik (konteks potongan: tombol/ikon) | 0.3s | tidak tercatat (tanpa easing) | CSS `transition: all .3s` |
| transisi generik kecil | 0.1s | tidak tercatat | CSS `transition: background-color .1s, color .1s` |

- Keyframes: hanya `spin`. Tidak ada keyframes lain di CSS.
- Load fade/slide-in hero + radial burst membesar (§8A 426 no. 1–2): **tidak tercatat**. Teks hero "BACKGROUND / Vectora Digital" tidak ada di HTML mentah (0 kemunculan) — headline hero berupa SVG di dalam `.home-hero-embed`. Ada `.preloader` (`display: none` default, `position: fixed; inset: 0%`, background `var(--bgn-black)`), `.preloader-h1` (Nebulas Semi, 4.8rem), `.preloader-count` (2rem) — tapi tidak ada durasi animasi preloader/burst di CSS maupun HTML. Durasi kemungkinan hidup di `webflow.js` / `index.js` custom — tidak diunduh sesuai metode.
- Hover baris expertise (§8A no. 3): tidak ada aturan hover khusus baris expertise yang teridentifikasi di CSS; hanya transisi generik 0.3s/0.1s di atas — durasi hover **tidak tercatat**.
- Layout & mobile: `.container` max-width 100%, padding kiri/kanan `max(10px, 4vw)`; `.w-container` max-width 940px. H1: `.preloader-h1` 4.8rem, `.expertise-h1` 6.4rem, `.footer-h1` 1.6rem (rem Webflow, root 16px → ±77px / ±102px / ±26px); ukuran H1 hero **tidak tercatat** (SVG). Grid: bukan Tailwind — tidak ada `grid-cols-*` (layout Webflow). Breakpoint: `@media (max-width: 991px / 767px / 479px)`. Border-radius: tidak ada di CSS shared (0 kemunculan). Font-size tersering: rem/vw campur (display 10rem–16vw).
- Yang belum teramati: durasi load fade/slide-in hero, durasi radial burst membesar, durasi hover expertise, ukuran H1 hero (SVG).
