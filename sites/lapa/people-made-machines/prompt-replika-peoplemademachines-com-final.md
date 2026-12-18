# Prompt Replika 1:1 — Ridgeline 92 — https://ridgeline92.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong atau tertutup banner.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

---

# Spesifikasi Replika 1:1 — Ridgeline 92 — https://ridgeline92.example

Gabungan No. 436 (DPS batch 48, SiteInspire). Diobservasi live 28 Nov 2026 (~00:28–00:40 +03, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, satu halaman kedua dibuka (About, anchor #about). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diklik. Cookie banner ADA di kanan bawah pada setiap screenshot dan dibiarkan tanpa disentuh.

## 1. Identitas

- Nama situs: Ridgeline 92 (PMM).
- URL: https://ridgeline92.example
- Jenis: situs konsultan Data dan AI, satu homepage + anchor About di halaman yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hero dan footer gelap arang-hitam; latar utama krem hangat / off-white.
- Biru terang yang vivid dipakai untuk blok Services, pill "Book a meeting" di latar terang, asterisk dan ikon.
- Headline hero abu-abu pucat; tombol pill krem dengan teks gelap di hero gelap.
- Jenis huruf serif elegan sangat besar untuk headline dan statement ("Built for tomorrow", "We craft intelligent systems…"); sans-serif kecil polos untuk body copy, nav, dan tombol; label sans-serif kapital kecil ("ABOUT", "SERVICES", "OUR CLIENTS", "CONTACT", "FOLLOW US").
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Kiri atas: huruf besar abu-abu "PMM" dengan "Ridgeline 92" berjenis serif di bawahnya.
- Kanan atas: "About", "Services", "Clients", dan tombol pill krem pucat "Book a meeting".
- "About", "Services", dan "Clients" adalah anchor link di halaman yang sama (About mengarah ke https://ridgeline92.example).
- Di tampilan anchor About, nav menunjukkan "About" bergaris bawah sebagai item aktif.

## 4. Hero

- Latar gelap arang-hitam.
- Headline serif sangat besar abu-abu pucat, dengan simbol asterisk biru dan lingkaran biru terisi:
  - "Norway's best-ranked company [asterisk] at the"
  - "Norwegian AI Championship 2026." ["2026." berada di tepi kanan screenshot]
  - "[blue circle] 2nd of 3234 participants."

## 5. Isi homepage

### 5.1 About — "Built for tomorrow"

- Label: "ABOUT".
- Judul: "Built for tomorrow".
- Foto di kiri, teks di kanan: foto gelap tangan di atas figur mirip robot yang menyala biru.
- "We're a Data and AI consultancy driven by a culture of experimentation and continuous learning. Our name is a reminder that behind every model, pipeline, and automation, there are humans making the calls that bring prosperity to our society."
- "We embrace unconventional ideas and value the perfectly imperfect. Our engineers bring expe[rtise — covered by cookie banner] curiosity and ambition to solve the hard proble[ms — covered by cookie banner] that make all the difference for our clients in th[e] fast-changing world." (Pada tampilan anchor About, paragraf yang sama terbaca kecuali kata-kata yang tertutup banner cookie.)

### 5.2 Statement besar

- Latar krem, statement serif besar, dengan simbol-simbol biru kecil:
  - "We craft intelligent systems that push"
  - "the limits [target icon] of what our clients can do"
  - "Building them responsibly [blue double-arrow icon] is our blueprint"
  - "for moving society forward. [blue asterisks]"

### 5.3 Services

- Latar biru terang, teks putih. Label: "SERVICES".
- Kolom kiri:
  - "For businesses"
  - "AI & DATA CONSULTANTS ADAPTED TO YOU"
  - "Boost your business's technical capabilities and prepare it for tomorrow through our select range of consulting services. You don't just get access to the best tech talents, we ensure you get the right ones to integrate with your team and drive results."
  - Tombol: "Get in touch"
- Kolom kanan:
  - "For tech talents"
  - "A PLATFORM FOR YOUR DREAM CAREER"
  - "Engage with forward-thinking clients on pioneering projects in your chosen field. At our core, we believe that kindness matters, we are dedicated to our work, yet we prioritize cultivating a workplace where respect and empathy are as crucial as technical skills."
  - Tombol: "Join PMM"
- Gambar: profil kepala manusia bertitik/halftone biru.
- Daftar layanan (judul terlihat; hanya deskripsi item pertama yang terbuka dan terbaca):
  - "Machine Learning" — "We build intelligent systems that learn, adapt, and evolve to harness the power of data. Our machine-learning solutions are designed to perform with autonomy and accuracy to help propel your business into the future."
  - Tombol di bawahnya: "Start a project", "Join PMM"
  - Judul tertutup yang terlihat: "Artificial Intelligence +", "Front-End +", "Back-End" [terpotong], "Data Architecture" [terpotong, partly covered by cookie banner]. Deskripsi layanan yang tertutup tidak terlihat di screenshot dan tidak dikutip.

### 5.4 Our Clients

- Label: "OUR CLIENTS".
- Foto di kiri: kubus 3D abu-abu di latar hitam.
- "Trusted by [Brønnøysundregistre[ne — terpotong / covered by cookie banner]". Hanya satu nama klien itu yang terbaca di screenshot. Nama klien lain tidak terbaca di screenshot mana pun (lihat §12).

## 6. Footer — Contact

- Footer gradien biru gelap ke hitam dengan kata-kata latar serif besar yang blur, terbaca sebagai "People Mad…" / "Ridgeline 92" di viewport yang berbeda.
- "We look forward to working [asterisk] with you [double-arrow icon]"
- Label: "CONTACT"
- "hello@ridgeline92.example"
- "hello@ridgeline92.example"
- "hello@ridgeline92.example"
- Tombol: "Book a meeting", "Open positions" (outlined).
- Label: "FOLLOW US" — "LinkedIn" [partly covered by cookie banner], "Instagram", "Facebook".
- Tidak ada baris copyright yang terbaca di screenshot.

## 7. Halaman kedua — About (anchor https://ridgeline92.example)

- Ini anchor di halaman yang sama, bukan halaman terpisah. Mengarah ke bagian About di §5.1 ("Built for tomorrow", dua paragraf yang sama, foto tangan/robot yang sama). Nav menunjukkan "About" bergaris bawah sebagai aktif.

## 8. Animasi

- Tidak ada gerakan halus yang tertangkap antar screenshot diam kecuali yang tercantum di §8A.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Pill "Book a meeting" berubah dari krem pucat di hero gelap menjadi biru terang di latar krem, dan hero keluar dari viewport | Scroll, hero → bagian krem | BELUM (instant colour swap; tidak ada fade atau slide yang tertangkap antar frame) | tidak tercatat |
| 2 | Nama klien "Trusted by…" berganti: "Brønnøysundregistrene" di satu screenshot, area yang sama kosong krem di screenshot berikutnya | Otomatis, bagian Our Clients | Terverifikasi | tidak tercatat |
| 3 | Hover footer "Book a meeting": teks tombol tampak biru saat hover, dengan isian krem | Hover, footer | BELUM (observasi satu frame; tidak terkonfirmasi sebagai transisi animasi) | tidak tercatat |
| 4 | Klik "About": lompat instan ke bagian About (anchor) | Klik, nav atas | BELUM (tidak ada smooth scroll yang tertangkap) | tidak tercatat |
| 5 | Reload (load ke-2): browser mengembalikan posisi scroll di footer; tidak ada animasi entrance yang terlihat di screenshot setelah reload | Reload | BELUM | tidak tercatat |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Alur

Homepage: hero gelap → About krem ("Built for tomorrow", foto kiri, teks kanan) → statement serif besar → Services biru terang (dua kolom: businesses / tech talents, lalu accordion layanan) → Our Clients krem (foto kiri, "Trusted by…" kanan) → viewport krem yang sebagian besar kosong (lihat §12) → footer Contact gradien gelap.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto About (tangan di atas figur robot biru), profil kepala halftone di Services, dan kubus 3D di Our Clients diganti placeholder berlabel (bukan foto asli).
- Teks yang tertutup banner cookie tidak dilengkapi; hanya karakter yang terbaca yang dikutip, sisanya ditandai di §12.
- Nama klien selain "Brønnøysundregistrene" tidak pernah terbaca; area rotasi nama klien di build bergantian antara nama itu dan area kosong.
- Interval rotasi nama klien di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- "WORK WITH US" tidak pernah terbaca — tidak ada di build, hanya dicatat di §12.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Banner cookie ADA di kanan bawah pada setiap screenshot dan tidak pernah diklik. Teks banner verbatim: "We collect cookies to analyse our website traffic and performance; we never collect any personal data." Tombol: "No thanks" (pill putih), "That's okay" (pill biru). Banner ini menutupi ujung baris paragraf About, nama klien, dan tautan footer "LinkedIn". Banner ini TIDAK direplika di build.
- Keterbatasan: heading bagian "WORK WITH US" tidak terbaca di screenshot mana pun — viewport-nya tampil sebagai krem kosong — sehingga teksnya tidak dikutip. Viewport krem kosong itu adalah satu-satunya yang teramati dari bagian tersebut.
- Hero "2026." berada di tepi kanan screenshot.
- Semua teks yang ditandai [terpotong] / [covered by cookie banner] berasal dari screenshot yang terpotong atau tertutup banner, bukan dari kelengkapan situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: homepage **467.223 byte** (HTTP 200). CSS: **0 file `.css` eksternal**; 53 blok `<style>` inline di HTML, total **232.879 karakter**.
- Font: headline **"HD Microbic BETA Condensed"**; body/nav **"PP Neue Montreal Regular"** / **"PP Neue Montreal SemiBold"**; **"Inter Variable"** dan **"Geist Variable"** juga dimuat (woff2 di `fonts.gstatic.com` + `framerusercontent.com/assets/`). File woff2 contoh: `gyByhwUxId8gMHweElSvO5Tc.woff2` (Geist, via Google Fonts).
- Warna token (hex terbanyak di `<style>`): `#000` (37×, hero/footer gelap), `#edece4` (28×, krem), `#252525` (17×, teks gelap), `#2245da` (1×, biru terang Services/pill), `#fff`, `#112a97`, `#50565d`. Token Framer: `--token-ef763fb9-… = rgb(237, 236, 228)` (krem), teks `rgb(37, 37, 37)`.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber |
|---|---|---|---|
| Rotating client name ("Trusted by…") | tidak tercatat | tidak tercatat | HTML mentah — nama klien "Brønnøysundregistrene" **tidak ada** di HTML mentah (dirender JS); tidak ada `transition`/`@keyframes` di CSS |
| Pill "Book a meeting" cream→blue | tidak tercatat | tidak tercatat | CSS — tidak ada aturan transition untuk pill |
| Hover footer "Book a meeting" | tidak tercatat | tidak tercatat | CSS — tidak ada aturan hover/transition |
| Anchor jump / reload | tidak tercatat | tidak tercatat | CSS — tidak ada `scroll-behavior`/transisi |
| Transisi generik (seluruh situs) | tidak tercatat | `ease` (2× di `<style>`) | `<style>` inline — tidak ada `transition-duration`, `animation`, atau `@keyframes` sama sekali |

- Keyframes: **tidak ada** di CSS. Semua gerak digerakkan JS (Framer Motion, `data-framer` 828× di HTML). Satu-satunya angka durasi di HTML mentah ada di dalam bundle JS minified (`duration:800`, `duration:1e4`, `duration:s=300`) — **tidak bisa diatribusikan** ke elemen mana pun, jadi tidak dipakai.
- Layout & mobile: breakpoint Framer **810 / 1200 / 1440 px** (`@media (max-width:809px)`, `810–1199px`, `1200–1439px`, `min-width:1440px`). H1 hero "HD Microbic BETA Condensed", ukuran responsif terukur **38,63 px** (baris "Best-ranked company") s.d. **86,06 px** (varian desktop; nilai lain 65,91 / 70,75 / 74,49 / 85,17 px, line-height 90–100%) — pemetaan 1:1 per breakpoint tidak tercatat dari HTML mentah. Container `max-w` / grid Tailwind: **tidak ada** (Framer memakai lebar seksi tetap, bukan class `max-w-*`/`grid-cols-*`). Inline style teramati: `opacity:0.001; transform:perspective(1200px) translateY(-40px)` / `translateX(8px)` pada elemen masuk (JS-driven, durasi tidak tercatat).
- Font-size tersering di `<style>`: 48 px (6×), 18 px (6×), 12 px (5×), 64 px (5×), 38 px (4×). Radius: tidak tercatat di CSS (tidak ada `border-radius` di `<style>`).
- Yang belum teramati: durasi rotasi nama klien (§8A.2 laporan) — **tidak tercatat**; durasi pill cream→blue, hover, anchor jump, reload — semua **tidak tercatat**. `prefers-reduced-motion`: tidak ada.
