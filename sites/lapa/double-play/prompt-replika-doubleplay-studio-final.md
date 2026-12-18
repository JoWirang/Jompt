# Prompt Final Replika 1:1 — Folio System North

- **URL:** https://foliosystemnorth.example
- **JENIS SITUS:** Studio web / agensi website (website sprint 4 minggu)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah (tugas browser 12:36–12:59, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md) + replika-doubleplay-studio-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Folio System North (https://foliosystemnorth.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang terpotong di tepi screenshot disalin apa adanya, jangan dilengkapi. Homepage campuran Jerman/Inggris — bangun apa adanya.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. Jangan bangun section homepage "Selected Work." dan "About" dari konten halaman Work. Jangan bangun elemen "Verifying..." Cloudflare — itu hanya page data, tidak terlihat.
5. JANGAN UBAH MODEL INTERAKSI. Video hero dan thumbnail video inline di paragraf Mission dibangun sebagai video placeholder berlabel. Langkah Process dibangun statis (terang/gelap = BELUM). Pita bola tenis biru dibangun statis.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini homepage + halaman Work internal (view). Jangan jadikan halaman Work satu halaman dengan homepage.
7. JANGAN PINDAH ELEMEN. Pita bola tenis biru tetap di atas footer hitam; footer tetap di bawah.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Video hero dan thumbnail inline adalah video (placeholder berlabel).
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Pop-in thumbnail 0,6 detik adalah durasi reveal, BUKAN durasi klip video — jangan dipakai untuk §8A r2. Langkah Process 0,4 detik + garis 1,2 detik adalah nilai terminal-only untuk baris BELUM — jangan mengisi §8A r4.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Folio System North

- **URL:** https://foliosystemnorth.example
- **JENIS SITUS:** Studio web / agensi website (website sprint 4 minggu)
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah (tugas browser 12:36–12:59, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Folio System North
- URL: https://foliosystemnorth.example
- Jenis situs: Studio web / agensi website (website sprint 4 minggu)
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman Work internal).
- Halaman utama: homepage (https://foliosystemnorth.example)
- Halaman kedua: Work — https://foliosystemnorth.example (halaman internal, dibangun sebagai view di replika; dicapai lewat klik "Work" di navigasi atas).
- Halaman lain di navigasi (Process, Pricing, About, Journal) perilakunya BELUM TERAMATI satu per satu (tidak diklik satu per satu).
- Homepage campuran Jerman/Inggris — dibangun apa adanya.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar: krem putih hangat.
- Aksen: biru royal terang dan pita biru dengan bola tenis outline putih.
- Teks: hitam; headline hero serif putih elegan di atas foto/video hero.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero: serif putih elegan, besar.
- Body dan label kecil: sans-serif biasa, label kecil huruf kapital.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Navigasi atas.
- Hero video full-screen yang sangat panjang (pinned).
- Section berurutan: Mission (dengan thumbnail video inline di dalam teks) → Selected Work (carousel) → About (dengan badge penghargaan) → Process empat langkah dengan label minggu → call-to-action penutup dengan potret → pita bola tenis biru → footer hitam.
- Section homepage "Selected Work." dan "About" TIDAK tertangkap di screenshot homepage (pinned section terlalu panjang) — lihat §11; JANGAN dibangun dari konten halaman Work.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://foliosystemnorth.example)
1. Navigasi atas ("Folio System North", "Work", "Process", "Pricing", "About", "Journal", "DE | EN", "Website Sprint planen")
2. Hero video full-screen ("Game-changing websites. Created in 4-week sprints.")
3. Mission ("Mission: Besondere Websites für Unternehmen")
4. Selected Work (carousel) — TIDAK tertangkap, lihat §11
5. About (badge penghargaan) — TIDAK tertangkap, lihat §11
6. Process empat langkah ("The perfect game plan.")
7. Call-to-action penutup dengan potret ("Jakob Wiemer")
8. Pita bola tenis biru
9. Footer hitam

### Halaman kedua — Work (https://foliosystemnorth.example)
1. "Selected Work" + paragraf pengantar
2. Badge penghargaan ("3x SOTD Awwwards", "2x Webflow Featured", "2x OSMO Featured")
3. Filter kategori ("Filtern nach Kategorie", "Product", "Start-up", "Scale-up", "Real Estate", "Agency", "Suchergebnisse 15")
4. Daftar proyek ("Champions for Good", "Taste", "Era of Arc", ...)

## 7. PER SECTION

### 7.1 Navigasi atas
- Teks verbatim: "Folio System North", "Work", "Process", "Pricing", "About", "Journal", "DE | EN", "Website Sprint planen".

### 7.2 Hero
- Teks verbatim: "Game-changing websites. Created in 4-week sprints.", "Websites, die sich unfassbar smooth anfühlen. Strategisch gedacht, damit ihr für eure Kunden zum No-Brainer werdet.", "Website Sprint planen".
- Hero berupa video full-screen (montase: rapat studio, pemain tenis mid-swing, studio lagi).

### 7.3 Mission
- Teks verbatim: "Mission: Besondere Websites für Unternehmen" (judul terlihat di tampilan reload akhir), "We build websites that feel outrageously good and perform like a Grand Slam finalist. Sharp strategy meets pixel-perfect execution. Human creativity leads every decision, AI accelerates every step. It's not just about a beautiful website. It's about game, set, and match for your business."
- Thumbnail video inline kecil di dalam paragraf Mission (klip tenis diputar, pose pemain berubah).

### 7.4 Selected Work (homepage) — TIDAK TERTANGKAP
- Section "Selected Work." dan "About" ada di homepage, tetapi karena pinned section terlalu panjang, keduanya tidak tertangkap di screenshot homepage mana pun — teks homepage-nya tidak dikutip di sini; lihat §11. JANGAN bangun section ini dari konten halaman Work (itu view terpisah).

### 7.5 Process
- Teks verbatim: "The perfect game plan."
  - "Strategy & Copywriting", "Durchdachtes Storytelling, das aus Besuchern Kunden macht. Jede Seite hat ein Ziel, jedes Wort eine Aufgabe.", "Woche 1"
  - "Design", "Award-winning Webdesign, damit eure Brand so gut aussieht, wie euer Business performt.", "Woche 2"
  - "Development", "Pixel-perfect execution. Schnell und einfach zu pflegen. Entwickelt von uns als Webflow Premium Partner.", "Woche 3 bis 4"
  - "SEO, GEO & AEO", "Sichtbar, wo eure Kunden suchen. Bei Google und in AI-Assistenten wie ChatGPT, Gemini und Claude.", "Launch"
- Langkah Process terang/gelap = BELUM (§8A r4) — dibangun statis.

### 7.6 Call-to-action penutup
- Teks verbatim: "Jakob Wiemer", "Plant euren Website-Sprint mit wenigen Klicks in einer Minute. Ihr seht Preis und Timeline, noch bev" (terpotong di tepi screenshot — lihat §11).

### 7.7 Pita bola tenis biru
- Pita biru dengan bola tenis outline putih — dibangun statis (§8A r5 BELUM, tidak ada gerak bola tertangkap).

### 7.8 Footer
- Teks verbatim: "Folio System North", "⌘ + C hello@foliosystemnorth.example", "Click to copy", "Menu", "Work", "Process", "Pricing", "About", "Journal", "Website Sprint planen", "Socials", "Awwwards", "Instagram", "Linkedin", "TikTok", "2026 | Folio System North GmbH", "Impressum | Datenschutz", "Webflow Premium Partner".

### 7.9 Halaman Work (view)
- Teks verbatim: "Selected Work", "Unsere Arbeit überzeugt nicht nur unsere Kunden, sondern auch die internationale Design-Community. Sie wurde mehrfach bei Awwwards, CSSDA, FWA, Webflow und Osmo ausgezeichnet oder gefeatured.", "3x SOTD Awwwards", "2x Webflow Featured", "2x OSMO Featured", "Filtern nach Kategorie", "Product", "Start-up", "Scale-up", "Real Estate", "Agency", "Suchergebnisse 15", "Champions for Good", "DACH • Sport / Start-up", "Taste", "United States • AI / Scale-up", "Era of Arc", "DACH • Küchen / Product", "A new era of kitchen design."

## 8. KOMPONEN & INTERAKSI

- Hero: video autoplay (§8A r1 Terverifikasi); headline dan video memudar saat tiba (§8A r3 BELUM — hanya before/after, bertepatan loading).
- Mission: thumbnail video inline diputar (§8A r2 Terverifikasi).
- Process: langkah terang dan gelap berurutan mengikuti posisi scroll (§8A r4 BELUM, perubahan warna/opasitas).
- Pita bola tenis: diduga bola menumpuk jadi piramida saat scroll (§8A r5 BELUM, tidak ada gerak bola tertangkap) — dibangun statis.
- Work: hover filter chip dan kartu proyek — tidak ada perubahan terlihat (§8A r6 BELUM).
- Elemen "Verifying..." Cloudflare hanya ada di page data halaman Work, tidak terlihat — §12 saja, JANGAN dibangun.
- Tidak ada banner cookie, modal, atau strip yang terlihat di situs ini; tidak ada yang diklik untuk cookie.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load / autoplay | Video hero full-screen | Montase video, adegan berganti (rapat studio, pemain tenis mid-swing, studio lagi) | Terverifikasi | tidak tercatat | Frame berbeda dalam satu load; video autoplay, tidak ada durasi CSS untuk pergantian frame |
| 2 | Autoplay | Thumbnail video inline di dalam paragraf Mission | Klip tenis diputar, pose pemain berubah antar screenshot dalam satu load | Terverifikasi | tidak tercatat | Video; pop-in thumbnail 0,6 detik adalah durasi reveal, BUKAN durasi klip — tidak dipakai sebagai fill |
| 3 | Load | Headline hero dan video | Hero pucat/memudar menjadi penuh saat tiba | BELUM | tidak tercatat | Hanya tertangkap sebagai before/after dan bertepatan dengan loading |
| 4 | Scroll | Empat kolom langkah Process | Langkah terang dan gelap berurutan mengikuti posisi scroll | BELUM | tidak tercatat | Perubahan warna/opasitas, tanpa gerak tertangkap |
| 5 | Scroll | Pita biru dengan bola tenis outline putih | Diduga bola menumpuk jadi piramida saat scroll | BELUM | tidak tercatat | Bisa jadi reveal statis saat viewport bergerak; tidak ada gerak bola tertangkap |
| 6 | Hover | Filter chip dan kartu proyek di halaman Work | Tidak ada perubahan terlihat saat hover di screenshot | BELUM | tidak tercatat | Tidak ada gerak atau perubahan tertangkap |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load homepage → hero video + "Game-changing websites. Created in 4-week sprints." → Mission dengan thumbnail video inline.
2. Scroll homepage → Selected Work (tidak tertangkap) → About (tidak tertangkap) → Process empat langkah → call-to-action penutup → pita bola tenis biru → footer hitam.
3. Klik "Work" di navigasi atas → halaman Work ("Selected Work", badge, filter kategori, daftar proyek).
4. Alur klik item navigasi lain (Process, Pricing, About, Journal) dan tombol "Website Sprint planen": BELUM TERAMATI (tidak diklik satu per satu).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / modal.
- Section homepage "Selected Work." dan "About" TIDAK tertangkap di screenshot homepage mana pun (pinned section terlalu panjang) — teks homepage kedua section itu TIDAK dikutip dan TIDAK dibangun; JANGAN bangun dari konten halaman Work (itu view terpisah). Badge penghargaan About ("Webflow Premium Partner", "2x Featured by Webflow", "3x Awwwards SOTD", "70+ Brands leveled up") hanya tercatat dari struktur situs, bukan dari teks homepage yang tertangkap — tidak dibangun sebagai teks homepage.
- Elemen "Verifying..." Cloudflare hanya ada di page data halaman Work, tidak terlihat di screenshot — dicatat §12 saja, JANGAN dibangun.
- Teks yang terpotong di tepi screenshot, dibangun apa adanya (tidak dilengkapi):
  - "Plant euren Website-Sprint mit wenigen Klicks in einer Minute. Ihr seht Preis und Timeline, noch bev" (§7.6).
- Video hero dan thumbnail video inline di paragraf Mission dibangun sebagai video placeholder berlabel (video asli tidak disalin); tanpa stand-in durasi.
- Stand-in di replika: tidak ada stand-in durasi animasi di situs ini.
- Nilai terminal lain (pop-in thumbnail 0,6 detik; snap-card hero 600 ms + stagger 120 ms; split-letter 0,5 detik per huruf; langkah Process 0,4 detik + garis 1,2 detik; project cursor 0,45 detik) adalah nilai CSS/JS terukur, TETAPI baris §8A terkait semuanya TIDAK terisi — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL. Khususnya: pop-in 0,6 detik adalah durasi reveal thumbnail, BUKAN durasi klip video (§8A r2); langkah Process 0,4 detik + garis 1,2 detik adalah nilai terminal-only untuk baris BELUM (§8A r4).

## 12. YANG BELUM PASTI

- Isi section homepage "Selected Work." dan "About" (tidak tertangkap).
- Perilaku klik item navigasi Process, Pricing, About, Journal dan tombol "Website Sprint planen".
- Perilaku klik kartu proyek dan filter chip di halaman Work.
- Durasi / easing baris §8A r1–r6: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Elemen "Verifying..." Cloudflare muncul di page data halaman Work (tidak terlihat di screenshot); halaman tetap sepenuhnya bisa dipakai dan tidak ada bot-check yang diperlukan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://foliosystemnorth.example — dicek terminal 29 Nov 2026, homepage HTTP 200, 162.798 B (cocok cek silang parent: 162.798 B, 5× "Folio System North").
- Stack: Webflow + GSAP 3.15 + Lenis + Swiper + Flickity. 2 file CSS: Webflow shared `double-play-2.webflow.shared.20c39b234.min.css` (200, 100.511 B), baseline `baseline.min.css` (200, 9.503 B); inline `<style>` homepage 3 blok (23.405 karakter, berisi CSS + komentar konfigurasi situs); JS Webflow `webflow.18b0dd38.88581a20d5845205.js` (200, 1.862 B — stub rspack) + 2 chunk Webflow (346.962 B + 229.169 B) dicek — tidak ada `"duration"` IX2 dan tidak ada kata pyramid/ball di chunk.
- Font: `Neue Montreal` (sans), `Perfectly Nineties` (serif).
- Warna token: `#002bba` (biru brand), `#ff4c24` (oranye-merah), `#131313` / `#121212`, `#efeeec` (krem latar), `#fbfbfb`, `#fff`.
- Durasi / easing / keyframes terukur (CSS + inline `<script>` homepage): keyframe `spin`: `.8s linear infinite`. Easing: `cubic-bezier(.65,0,0,1)`, `cubic-bezier(.625,.05,0,1)`, linear, ease, ease-in-out. Transisi CSS umum: `background-color .2s`, `all .2s` / `all .3s`, `transform .45s cubic-bezier(.65,0,0,1)`, `color .4s ease`, `filter .4s ease`, `opacity .2s/.3s`, `transform .15s ease-in-out`, `all .6s cubic-bezier(.625,.05,0,1)`. Loader (TIMING, inline script): `logoIn: 0.4` (logo fade in, detik), `logoStay: 0.8`, `out: 0.3` (Lottie + logo fade out), `leave: 1` (loader slide up, ease `dp-loader` = `cubic-bezier(0.65, 0.01, 0.05, 0.99)`), `brandAt: 3` (latar jadi biru, detik ke-3 Lottie), `lead: 2`, `fallback: 4`. Snap-card (kartu hero/section, inline script): `stagger: 120` (ms antar kartu), `duration: 600` (ms per kartu), `ease: cubic-bezier(0.34, 1.56, 0.64, 1)`, `loaderDelay: 500` (ms setelah loader pergi, khusus kartu hero); opacity `duration * 0.6` ms. Split-letter / fade-block reveal: `duration: 0.5` (detik per huruf), `stagger: 0.015` (detik antar huruf), `ease: power2.inOut`. SCROLL POP (thumbnail inline di teks Mission): `widthDuration: 0.7` (detik teks merenggang, `power3.inOut`), `popDuration: 0.6` (detik gambar pop-in, `back.out(1.7)`), `stagger: 0.15` (detik), `delay: 0.1` (detik), trigger `top 85%` / `bottom 15%`. Process timeline (inline script): `delay: 0.2` (detik), `dim: 0.3` (opacity langkah belum mulai), `stepIn: 0.4` (detik langkah jadi opacity penuh, `power2.out`), `line: 1.2` (detik garis terisi, `power1.inOut`), `overlap: 0.15` (detik langkah berikut mulai sebelum garis selesai), trigger `top 75%` / `bottom 25%`. Layered slider (carousel Selected Work): `autoplay` default 5 (nilai atribut `data-layered-slider-autoplay`, parseFloat; satuannya detik — tulis "5", bukan "5000"), `transition: 1` (detik per ganti slide, ease `dp-slider` = `cubic-bezier(0.625, 0.05, 0, 1)`); bg zoom `--bg-zoom: 1.06`, `--bg-zoom-duration: 4s` `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, reset `transform 0s linear 1.2s` (delay 1,2 detik). Project cursor (hover): `transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s ease`; follow pakai `gsap.quickTo` `duration: CONFIG.follow` (nilai CONFIG.follow tidak tertangkap di potongan script — jangan tebak). Bola tenis / menu mobile: `dp-ball-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s backwards`, `dp-ball-spin 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s backwards` (ikon bola di tautan aktif menu mobile saat menu dibuka); keyframes `dp-ball-pop` (scale 0→1 + fade) dan `dp-ball-spin` (rotate -360°→0°). Hover chars (letter roll nav/tombol): durasi + stagger ada di CONFIG script (`defaults: { duration: CONFIG.duration, ease: CONFIG.ease }`, stagger `CONFIG.stagger`) — nilai numerik CONFIG tidak tertangkap di potongan yang dibedah; jangan tebak. Section dock: `transition: color 0.3s ease`. Snap scrolling: `[n-parent]` `scroll-snap-type: y mandatory`, `scroll-behavior: smooth` (≥992px); section `scroll-snap-align: start`, `scroll-snap-stop: always`. Page transition: `.page-transition` background `#002bba`. Bola tenis pita biru: elemen Lottie (`Tennis ball Spinn BLAU.lottie`, `data-loop="1"`, `data-autoplay="1"`) — durasi loop Lottie tidak ada di kode yang dibedah.
- Breakpoint: 479px, 767px / 768px, 991px / 992px, 1440px, 1920px. Radius: 100em, 100px, 50%, 1em, .5em, .375em, 20px, 2px. Ukuran teks: 12–32px (14px dominan, 18px, 16px, 24px); token `var(--font-size--copytext)` dkk.
- Pemetaan ke §8A: r1 video hero (Terverifikasi) — video autoplay; tidak ada durasi CSS untuk pergantian frame video. r2 thumbnail video inline Mission (Terverifikasi) — kandidat: SCROLL POP: teks merenggang 0,7 detik, gambar pop-in 0,6 detik (`back.out(1.7)`), stagger 0,15 detik, delay 0,1 detik — 0,6 detik adalah durasi pop-in thumbnail, BUKAN durasi klip videonya; mekanisme reveal terkonfirmasi. r3 fade hero (BELUM) — kandidat: snap-card hero pop-in 600 ms per kartu, stagger 120 ms, mulai 500 ms setelah loader pergi; split-letter 0,5 detik/huruf, stagger 0,015 detik; loader pergi 1 detik (slide up) setelah logo out 0,3 detik — 600 ms (+120 ms stagger) adalah durasi masuk kartu hero; fade headline 0,5 detik/huruf juga kandidat; keduanya menjelaskan "fade on arrival" tapi bukan fade murni satu elemen. r4 langkah Process terang/gelap (BELUM) — TERPETAKAN: timeline: langkah `dim 0.3` → opacity 1 dalam 0,4 detik (`power2.out`), garis terisi 1,2 detik (`power1.inOut`), delay 0,2 detik, overlap 0,15 detik — nilai terminal-only, durasi §8A tetap "tidak tercatat". r5 bola tenis piramida (BELUM) — tidak ada durasi piramida/stacking di CSS inline, script inline, maupun 2 chunk Webflow; bola adalah Lottie (`data-loop="1"`) tanpa durasi di kode. r6 hover (BELUM) — kandidat: project cursor transform 0,45 detik + opacity 0,2 detik; transisi hover umum `.2s`/`.3s`; hover-chars CONFIG numerik tidak tertangkap — tidak ada satu nilai hover yang pasti untuk filter chip/kartu proyek.

---
- Section homepage "Selected Work." dan "About" TIDAK tertangkap — jangan dibangun dari konten halaman Work.
- Elemen "Verifying..." Cloudflare hanya page data, tidak terlihat — JANGAN dibangun.
- Video hero dan thumbnail video inline dibangun sebagai video placeholder berlabel.
- Langkah Process dibangun statis; pita bola tenis biru dibangun statis.
- Homepage campuran Jerman/Inggris — bangun apa adanya.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
