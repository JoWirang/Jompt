# Spesifikasi Replika 1:1 — Broadsheet Plus — https://broadsheetplus.example

Gabungan No. 960 (DPS batch 152, CSSDA; DPS #760). Diobservasi live 29 Nov 2026 ~16:30–16:47, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll atas-bawah-kembali, hover 2×, halaman kedua About (internal), reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner, strip, atau modal yang terlihat di homepage maupun halaman About; tautan "Privacy Policy" terlihat di kanan bawah homepage.

## 1. Identitas

- Nama situs: Broadsheet Plus
- URL: https://broadsheetplus.example
- Jenis: situs kampanye storytelling nasional tentang transgender (Clearlight Alliance / Lanternhouse Media).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Header: logo "Broadsheet Plus" + tanda sunburst di kiri, tombol hamburger di kanan (menu tertutup saat load).
- Hero (ungu gelap, teks putih): "Real stories of transgender people", "71% of Americans say they have never met a transgender person", "Broadsheet Plus.", "Real stories of transgender people. Scroll for more", video hero besar di kanan.
- Panel menu (view, dibuka dari hamburger): "Home", "About", "Corwin", "Tavi", "Mireya", "Resources", "Privacy Policy".
- Profil cerita: "Meet Mireya", "Meet Tavi", "Meet Corwin" — masing-masing dengan foto dan kutipan.
- Footer: tautan "Privacy Policy" di kanan bawah.
- Halaman kedua About (internal, dibangun sebagai view kedua; top view): "About the campaign" + teks kampanye, "Clearlight Alliance", "Lanternhouse Media".
- Urutan halaman: header — hero — Meet Mireya — Meet Tavi — Meet Corwin — footer.

## 3. Warna

- Hero ungu gelap dengan teks putih; halaman About krem persik pucat dengan teks ungu gelap; foto-foto berwarna penuh.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 4. Tipografi

- Heading besar, tebal, sans membulat; teks body sans biasa yang lebih kecil; tanda sunburst di samping wordmark "Broadsheet Plus".
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di bawah.

## 5. Layout

- Header satu baris: logo kiri, hamburger kanan.
- Hero dua kolom: teks kiri, video kanan.
- Profil cerita: kartu/section berurutan vertikal dengan foto dan kutipan.
- Halaman About: latar krem persik, teks ungu gelap, heading besar di atas.
- Menu: panel di kanan yang muncul saat hamburger diklik, hero blur di belakangnya.

## 6. Komponen

- Header: logo "Broadsheet Plus" + sunburst, tombol hamburger.
- Menu (panel): "Home", "About", "Corwin", "Tavi", "Mireya", "Resources", "Privacy Policy".
- Hero: "Real stories of transgender people", "71% of Americans say they have never met a transgender person", "Broadsheet Plus.", "Real stories of transgender people. Scroll for more", video hero (frame berganti).
- Meet Mireya: "Meet Mireya", "I'm 20, born and raised in Port Larkin and I'm an artist at heart.", "Click Broadsheet Plus for my story".
- Meet Tavi: "Meet Tavi", "Hey I'm Tavi, I'm 25 and I'm a full-time content creator and foodie."
- Meet Corwin: "Meet Corwin", "I'm a husband, father, and business owner, and I've found my voice."
- Footer: "Privacy Policy".
- About: "About the campaign", "Broadsheet Plus is a national storytelling campaign launched on June 1, 2024, joining an ongoing campaign to build a country where transgender people can be their authentic selves and express their identity openly and free from fear.", "Real stories of transgender people.", "The campaign shares the real stories of transgender people in a time when 71% of Americans claim that they've never met someone who is transgender.", "Broadsheet Plus.", "Clearlight Alliance", "Lanternhouse Media".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Broadsheet Plus"
- Menu: "Home" / "About" / "Corwin" / "Tavi" / "Mireya" / "Resources" / "Privacy Policy"
- Hero: "Real stories of transgender people" / "71% of Americans say they have never met a transgender person" / "Broadsheet Plus." / "Real stories of transgender people. Scroll for more"
- "Meet Mireya" / "I'm 20, born and raised in Port Larkin and I'm an artist at heart." / "Click Broadsheet Plus for my story"
- "Meet Tavi" / "Hey I'm Tavi, I'm 25 and I'm a full-time content creator and foodie."
- "Meet Corwin" / "I'm a husband, father, and business owner, and I've found my voice."
- Footer: "Privacy Policy"
- About: "About the campaign" / "Broadsheet Plus is a national storytelling campaign launched on June 1, 2024, joining an ongoing campaign to build a country where transgender people can be their authentic selves and express their identity openly and free from fear." / "Real stories of transgender people." / "The campaign shares the real stories of transgender people in a time when 71% of Americans claim that they've never met someone who is transgender." / "Broadsheet Plus." / "Clearlight Alliance" / "Lanternhouse Media"

## 8. Animasi

- Video hero — frame berganti dalam satu load (Terverifikasi).
- Entrance heading About — tertangkap mid-transition lalu lengkap setelah reload (Terverifikasi).
- Entrance heading hero "71%…" — absen di screenshot sesaat setelah reload, hadir kemudian (BELUM, beda antar load).
- Fade foto Corwin — samar saat masuk view, penuh lebih bawah (BELUM, scroll-driven).
- Hover tombol hamburger dan "Real stories of transgender people. Scroll for more" — tidak ada efek terlihat (BELUM).
- Menu hamburger — panel muncul, hero blur di belakangnya (BELUM, instant swap).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis saat load | Video hero kanan | Frame berganti dalam satu load: gitaris outdoor → close-up → wanita rambut hitam panjang → selfie grup di playground → gitaris tertawa | Terverifikasi | 17,8 detik/loop | Video `autoplay loop muted playsinline`, durasi 17,8 detik per loop (ffprobe terminal). Build: frame berganti mengikuti loop 17,8 detik, lihat §11 |
| 2 | Load halaman About | Heading "About the campaign" | Entrance: fade-in per kata dari bawah + clip-path wipe — tertangkap mid-transition ("About the" terlihat, kata "campaign" belum di tempat + huruf terpotong); setelah reload final heading lengkap | Terverifikasi | 1,5 detik/kata, stagger 280 ms/kata | Ease `cubic-bezier(.23,1,.32,1)`, clip-path wipe (terminal, inline style text-splitting CSS). Build: entrance dengan nilai terukur ini, state akhir lengkap, lihat §11 |
| 3 | Load | Heading hero "71% of Americans say they have never met a transgender person" | Absen di screenshot sesaat setelah reload kedua, hadir di screenshot berikutnya | BELUM | tidak tercatat | Beda antar load, bukan perubahan dalam satu load; nilai terminal `.h1-hero` 2 detik + delay 500 ms terminal-only |
| 4 | Scroll | Foto Corwin | Samar saat masuk view, penuh lebih bawah | BELUM | tidak tercatat | Scroll-driven; nilai `.subheadline` 1 detik terminal-only (elemen berbeda dari foto Corwin) |
| 5 | Hover | Tombol hamburger + "Real stories of transgender people. Scroll for more" | Tidak ada efek terlihat | BELUM | tidak tercatat | Hover tanpa gerak; transisi umum `all .2s–.5s` terminal-only |
| 6 | Klik | Panel menu kanan | Panel muncul, hero blur di belakangnya | BELUM | tidak tercatat | Instant swap; TIDAK ADA nilai transition/animation CSS untuk buka-tutup menu di main.css (site-builder interactions) |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- About — https://broadsheetplus.example (internal).
- "About the campaign", "Broadsheet Plus is a national storytelling campaign launched on June 1, 2024, joining an ongoing campaign to build a country where transgender people can be their authentic selves and express their identity openly and free from fear.", "Real stories of transgender people.", "The campaign shares the real stories of transgender people in a time when 71% of Americans claim that they've never met someone who is transgender.", "Broadsheet Plus.", "Clearlight Alliance", "Lanternhouse Media".
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (dibuka lewat "About" di panel menu; kembali ke homepage dari view kedua). Hanya bagian atas (top view) yang teramati.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video hero (§8A r1, Terverifikasi, durasi terisi dari terminal) — STAND-IN: video asli diganti rangkaian 5 frame placeholder yang berganti mengikuti loop 17,8 detik (satu frame tiap 3,56 detik = 17,8 / 5, turunan dari durasi loop terukur): gitaris outdoor → close-up → wanita rambut hitam panjang tersenyum → selfie grup di playground → gitaris tertawa. Nilai 17,8 detik/loop di §8A adalah nilai terukur (bukan stand-in); pergantian frame per 3,56 detik adalah stand-in build, ditulis eksplisit di §11 ini.
- Heading About (§8A r2, Terverifikasi) — dibangun DENGAN entrance memakai nilai terukur terminal (fade-in 1,5 detik/kata, stagger 280 ms/kata, ease cubic-bezier(.23,1,.32,1), clip-path wipe), state akhir lengkap ("About the campaign" penuh) + §11 ini.
- Heading hero "71%…" (§8A r3, BELUM) — dibangun LENGKAP ("71% of Americans say they have never met a transgender person") meski sempat hilang di screenshot sesaat setelah reload + §11 ini.
- Logo "Broadsheet Plus" — di load 1 kosong / belum render di dua screenshot pertama, render mulai screenshot ketiga dan langsung di load 2 — dibangun TERISI + §11 ini.
- Menu hamburger — dibangun TERTUTUP saat load; panel menu dibangun sebagai view (klik hamburger membuka view menu; "About" di menu membuka view About; "Home" kembali ke homepage) + §11 ini. Efek blur hero di belakang panel TIDAK direplika (pergantian view, bukan overlay) + §11 ini.
- Tautan "About" tersembunyi di dalam menu hamburger: klik langsung gagal sebelum menu dibuka — di build, "About" hanya ada di dalam panel menu, sesuai aslinya + §11 ini.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman About; tautan "Privacy Policy" terlihat di kanan bawah homepage.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Efek blur hero di belakang panel menu — tidak direplika (pergantian view) + §11.
- Tidak ada banner cookie/privacy di situs ini.
- Isi profil cerita di luar kutipan teramati di §6–§7 (mis. isi halaman cerita Mireya/Tavi/Corwin) — dibangun hanya yang teramati; "Click Broadsheet Plus for my story" hanya teramati pada Mireya.
- Isi halaman About di luar yang teramati di §9 — dibangun hanya yang teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:49–17:05 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 31.494 byte, 0,64 detik. Cek silang curl parent: "Broadsheet Plus" 7× — situs hidup.

- Stack: a site builder + a text-splitting script.
- CSS utama: `cdn.example/.../campaign.shared.min.css` — 104.245 B, + 2 blok `<style>` inline (text-splitting CSS).
- Font: `DisplayGeo`, `DisplayGeo-condensed`, `GroteskVar Variable, sans-serif`.
- Warna token (`:root`): `--brand: #2c1b3c`, `--c--brand-main / --c--button: #170057`, `--c--button-hover / --c--link: #518fe0`, `--brand-yellow: #f4cfa5`, `--c--high: #ffd64f`, `#0a4d71`, `#1c445c`, `#111`, `#ddd`, `#666`.
- Ukuran teks (`:root`): `--f--h1: 7.8542rem`, `--f--h2: 3.25rem`, `--f--h3: 2.625rem`, `--f--h4: 1.9167rem`, `--f--base: 1rem`, `--f--large: 1.5rem`, `--f--small: .8rem`.
- H1: `.h1-hero` 4,5rem / line-height .85 (desktop), 3rem (mobile); `.h1-about` 2,2rem / line-height 1; `.heading-style-h1` `var(--f--h1)`; `.h1-huge` 13rem; `.heading-style-h1-2` 7,8542rem.
- Container/grid: `.container-small` max-width 48rem, `.container-medium` max-width 64rem, `.container-large` max-width none.
- Breakpoint: max-width 479px, 767px, 991px; min-width 768px.
- Radius: `var(--s--corner-1 / --s--corner-2)` = .75rem (16×/5×), 1000px, 500px, 50px, 50%.
- Keyframes: `spin` .8s linear infinite — hanya lightbox spinner a site builder (bukan §8A). Keyframes utama ada di inline style: `fade-in2` (lihat bawah).
- Transisi: `all .3s` (3×), `all .25s` (2×), `all .2s` (2×), `all .4s`, `all .35s/.5s cubic-bezier(.23,1,.32,1)`, `opacity .2s cubic-bezier(.645,.045,.355,1)`.
- CATATAN PEMETAAN §8A:
  - r1 (video hero — Terverifikasi): **TERPETAKAN.** `<video autoplay loop muted playsinline>` + `<source src=".../campaign-sizzle.mp4">` (juga `.webm`). `ffprobe`: **durasi 17,8 detik per loop** (5.163.736 B), autoplay + loop + muted + playsinline.
  - r2 (entrance heading About "About the campaign" — Terverifikasi): **TERPETAKAN.** Inline `<style>` homepage (text-splitting CSS, berlaku site-wide):
    - `.h1-about .word { animation: fade-in2 1.5s cubic-bezier(.23, 1, .32, 1) both; animation-delay: calc(280ms * var(--word-index)); }` — **1,5 detik per kata, stagger 280 ms/kata**.
    - Keyframes `fade-in2`: 0% `translate(0%, 20%)` + `clip-path: polygon(0 0, 100% 0, 100% 0%, 0 0%)` → 100% `translate(0%, 0%)` + `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%)` (reveal dari bawah + clip wipe).
  - r3 (entrance heading hero "71%…" — BELUM, beda antar load): **terminal-only.** `.h1-hero .word { animation: fade-in2 2s cubic-bezier(.23, 1, .32, 1) both; animation-delay: 500ms; }` — 2 detik, delay 500 ms. Nilai ada tapi baris BELUM → tidak dipetakan.
  - r4 (fade foto Corwin — BELUM, scroll-driven): **terminal-only.** `.subheadline .word { opacity: 0 }`, `.subheadline.inview .word { animation: fade-in2 1s cubic-bezier(.23, 1, .32, 1) both; animation-delay: calc(280ms * var(--line-index)); }` — 1 detik, trigger `.inview`. Elemen berbeda dari foto Corwin; nilai ini terminal-only.
  - r5 (hover — BELUM): **terminal-only.** Transisi umum `all .2s–.5s`, tanpa nilai hover khusus terukur.
  - r6 (menu hamburger — BELUM, instant swap): **terminal-only.** `.navbar-sidebar-wrap` 55% (desktop) / 75% / 90% (mobile); `.navbar-sidebar-close` backdrop blur 5px, background `#17005740`; **TIDAK ADA nilai transition/animation CSS** untuk buka-tutup menu di `main.css` (digunakan site-builder interactions) — tidak ada durasi terukur.
  - Tambahan terminal-only (bukan §8A): `.hereiam .word { animation: fade-in2 2s cubic-bezier(.23, 1, .32, 1) both; animation-delay: calc(300ms * var(--word-index) + 300ms); }` (heading "Broadsheet Plus.", 2 detik, stagger 300 ms/kata + 300 ms); `.headertext .word` 2 detik delay 500 ms.
