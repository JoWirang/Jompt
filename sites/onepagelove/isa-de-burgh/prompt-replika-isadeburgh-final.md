# Prompt Replika Final — Freja Lind House

Buat replika 1:1 situs https://frejalindhouse.example persis mengikuti spesifikasi di bawah ini. Copy teks VERBATIM persis seperti di spesifikasi, termasuk typo situs. Jangan karang kode hex warna atau nama font — deskripsikan warna dan font dengan kata-kata saja. Durasi animasi yang tidak tercatat = "tidak tercatat". Teks yang hanya ada di data halaman / tidak terverifikasi di layar masuk spek §12 saja, TIDAK di build. Kontradiksi dicatat KEDUA sisi, jangan direkonsiliasi. Teks kapital di build harus LITERAL huruf besar, JANGAN pakai CSS text-transform: uppercase.

# Spesifikasi Replika — Freja Lind House

- **URL:** https://frejalindhouse.example (tidak ada redirect)
- **JENIS SITUS:** Portofolio personal — CPG Brand Architect & Creative Director (banyak halaman: homepage + About + Work + Contact)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs di bawah ini verbatim Inggris, tidak diterjemahkan.

## 1. IDENTITAS

- **Nama situs:** Freja Lind House
- **URL:** https://frejalindhouse.example (tidak ada redirect)
- **Judul tab:** "Freja Lind House – CPG Brand Architect & Creative Director"
- **JENIS SITUS:** Portofolio personal — CPG Brand Architect & Creative Director
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Banyak halaman.** Halaman utama: homepage (https://frejalindhouse.example), About (https://frejalindhouse.example), Work (work.html), Contact (contact.html).
- Halaman yang ditiru: homepage + halaman About.
- Halaman Work dan Contact: URL-nya tercatat dari nav, tetapi isinya TIDAK teramati (tidak dibuka saat observasi) — hanya dicatat di §12, tidak dirender di build; link nav "WORK" dan "CONTACT" di build dibuat data-dead.
- Tidak ada halaman di balik login / paywall. Tidak perlu login.

## 3. PALET WARNA

- Latar off-white/krem hangat pucat; teks hitam/gelap; heading sans-serif tebal sangat besar (described, no hex published).
- Foto portrait dan produk di hero dan seksi proyek.
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI

- Heading sans-serif tebal sangat besar; teks body reguler lebih kecil.
- "ISA" / "DE Freja Lind House" huruf kapital tebal sangat besar.
- Berat font: yang teramati — tebal untuk heading, biasa untuk body. Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Header satu baris: logo/nama kiri atas, nav, tombol "SCHEDULE A CALL".
- Hero: heading besar dua baris di kiri, foto portrait di kanan; di bawahnya label "CPG Brand Architect & Creative Director".
- Strip kerja di bawah hero, lalu seksi proyek, seksi About, timeline, footer/kontak.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://frejalindhouse.example)

1. Header (logo/nama + nav "HOME", "ABOUT", "WORK", "CONTACT" + tombol "SCHEDULE A CALL")
2. Hero ("ISA" / "DE Freja Lind House" + foto portrait + "CPG Brand Architect & Creative Director")
3. Strip kerja ("MAGIC MIND, DE SOI, EARTHBAR, SIDEDISH" + "LATEST WORK")
4. Proyek (5 entri)
5. About (3 paragraf)
6. Timeline (2024–2020, muncul 2× berturut-turut)
7. Footer/kontak

### Halaman About (https://frejalindhouse.example)

1. Header (sama seperti homepage)
2. About (3 paragraf yang sama seperti homepage)
3. Timeline (2024–2020, 2×)
4. Footer (sama seperti homepage)
- Tidak ada heading About terpisah yang tampil di halaman itu.

## 7. PER SECTION

### 7.1 Header

- Logo/nama (kiri atas): "Freja Lind House".
- Nav: "HOME", "ABOUT", "WORK", "CONTACT".
- Tombol: "SCHEDULE A CALL".
- Link nav adalah halaman terpisah: About https://frejalindhouse.example Work work.html, Contact contact.html.

### 7.2 Hero

- Heading dua baris: "ISA" / "DE Freja Lind House" (huruf kapital tebal sangat besar).
- Foto portrait di kanan (di build diganti placeholder berlabel).
- Di bawah heading: "CPG Brand Architect & Creative Director".

### 7.3 Strip kerja

- Strip berulang: "MAGIC MIND, DE SOI, EARTHBAR, SIDEDISH" dan "LATEST WORK".
- Gerakan strip TIDAK terverifikasi — di build strip dirender statis berulang (teks diulang dua kali), tanpa animasi gerak.

### 7.4 Proyek

- 5 entri, berurutan:
  1. "Magic Mind" — "Magic Mind approached The Social Tale with the goal of standing out in a crowded category. By building the brand from the ground up, we created a visual and verbal identity that’s equal parts sophisticated and down-to-earth."
  2. "De Soi" — "Partnered on De Soi’s Tres Rosé launch campaign, blending elevated visuals and sensory storytelling to capture the balance of celebration and calm."
  3. "SideDish" — "Led creative direction for SideDish’s digital launch, defining its visual world and content system to connect brand flavor, community, and lifestyle."
  4. "Earthbar" — "Redefined Earthbar’s brand system with a minimalist refresh—modernizing the visual language while preserving its health-focused heritage."
  5. "Magic Mind" (entri kedua) — "Brought Magic Mind from digital shelves to retail stores nationwide, bridging consumer storytelling with brand strategy and cohesive in-store experiences."
- Foto produk menyertai tiap proyek (di build diganti placeholder berlabel).

### 7.5 About (homepage)

- Paragraf 1: "I’m a creative director, brand builder, and storyteller driven by the intersection of strategy and emotion. My work lives where clear thinking meets visual and verbal impact. I’m energized diving into a brand from the ground up or evolving one that’s already beloved. As the founder and former creative director of The Social Tale, I’ve led campaigns for brands like De Soi, SideDish, and Colgate, translating ideas into digital and tangible experiences that connect the right consumers with their most beloved brands."
- Paragraf 2: "Today, I lead creative at Magic Mind, the world’s first mental performance shot, where I’ve helped shape everything from product launches to visual identity to how the brand speaks to the world in both retail and digital commerce. My background blends design, copywriting, and brand strategy, but what drives me most is finding the throughline: the “why” that makes a brand magnetic."
- Paragraf 3: "Outside of work, I’m endlessly curious. I’m drawn to anything that fuels creativity, from photography and interiors to travel and behavioral psychology. I believe great creative starts with observation: paying attention to people, culture, and the small details that surround us on an every day and make us feel human." — spasi "on an every day" seperti tampil di situs.

### 7.6 Timeline

- 6 item, berurutan:
  1. "2024 / CURRENTLY — Today, I lead creative at Magic Mind, shaping everything from product launches to visual identity and digital storytelling as the brand scales globally."
  2. "2023 / MAGIC MIND HITS RETAIL — Brought Magic Mind from digital shelves to retail stores nationwide, bridging consumer storytelling with brand strategy and cohesive in-store experiences."
  3. "2023 / DE SOI TRES ROSE LAUNCH — Partnered on De Soi’s Tres Rosé launch campaign, blending elevated visuals and sensory storytelling to capture the balance of celebration and calm."
  4. "2022 / SIDEDISH LAUNCH — Led creative direction for SideDish’s digital launch, defining its visual world and content system to connect brand flavor, community, and lifestyle."
  5. "2021 / EARTHBAR REBRAND — Redefined Earthbar’s brand system with a minimalist refresh—modernizing the visual language while preserving its health-focused heritage."
  6. "2020 / MAGIC MIND LAUNCH — Helped launch the world’s first mental performance shot, crafting the creative foundation and voice that continue to define Magic Mind today."
- Seluruh timeline muncul DUA KALI berturut-turut di teks halaman — di build timeline dirender 2× berturut-turut, persis seperti di situs asli.

### 7.7 Footer/kontak

- "Let’s work together"
- "EMAIL / hello@frejalindhouse.example", "COPY", "LINKEDIN", "INSTAGRAM"
- "© 2025 COPYRIGHT Freja Lind House"
- "DESIGN & DEVELOPED BY WAXYWEB"
- "SCHEDULE A CALL / →→" (berulang)

### 7.8 Halaman About (https://frejalindhouse.example)

- Judul tab: "About Freja Lind House – CPG Brand Architect & Creative Director".
- Header/nav yang sama seperti homepage.
- Tiga paragraf About yang sama, kata-per-kata sama seperti §7.5.
- Timeline 2024–2020 yang sama, dua kali (seperti §7.6).
- Footer yang sama seperti §7.7.
- Tidak ada heading About terpisah yang tampil di halaman itu.

## 8. KOMPONEN & INTERAKSI

- Nav "ABOUT" menuju halaman About (halaman terpisah teramati).
- Nav "WORK" dan "CONTACT": isi halaman TIDAK teramati; di build dibuat data-dead.
- Tombol "SCHEDULE A CALL", "COPY", "LINKEDIN", "INSTAGRAM": efek klik BELUM TERAMATI; di build dibuat data-dead.
- Strip kerja: gerakan berputar TIDAK terverifikasi; dirender statis berulang.
- Tidak ada animasi load, scroll, atau klik yang terverifikasi jelas di situs ini.
- Tidak ada popup/banner cookie.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Gerakan saat load (fade / slide / perubahan tampilan apa pun) | Load — homepage | BELUM TERAMATI | tidak tercatat |
| 2 | Strip kerja "MAGIC MIND, DE SOI, EARTHBAR, SIDEDISH" / "LATEST WORK" — gerakan berputar (tidak terverifikasi; strip dirender statis berulang) | Load / Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 3 | Gerakan lain saat scroll | Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 4 | Klik nav "HOME" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 5 | Klik nav "ABOUT" (pindah ke halaman About) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Klik nav "WORK" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Klik nav "CONTACT" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Klik tombol "SCHEDULE A CALL" | Klik — header / footer | BELUM TERAMATI | tidak tercatat |
| 9 | Klik "COPY" (email) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 10 | Klik "LINKEDIN" | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 11 | Klik "INSTAGRAM" | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 12 | Gerakan saat load / scroll di halaman About | Load / Scroll — About | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 Terverifikasi, 12 Belum teramati. Semua durasi "tidak tercatat".

## 9. ALUR (jika ada)

- Klik nav "ABOUT" di homepage → halaman About (https://frejalindhouse.example).
- Tidak ada alur form / keranjang / checkout / pencarian lain yang teramati di situs ini.
- Tujuan tombol "SCHEDULE A CALL" BELUM TERAMATI — tidak ada alur yang bisa ditulis.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (browser cloud Environment 1).
- Perilaku tablet/mobile: BELUM TERAMATI (tidak terverifikasi).

## 11. YANG TIDAK ADA

- Tidak ada harga di situs ini.
- Tidak ada popup atau banner cookie di homepage maupun halaman About.
- Tidak ada form / login.
- Tidak ada animasi yang terverifikasi.
- Tidak ada heading About terpisah di halaman About.

## 12. YANG BELUM PASTI

- Isi halaman Work (work.html) dan Contact (contact.html) TIDAK teramati — hanya URL-nya yang tercatat dari nav; tidak dirender di build, jangan dikarang.
- Efek klik tombol "SCHEDULE A CALL", "COPY", "LINKEDIN", "INSTAGRAM" BELUM TERAMATI.
- Gerakan strip kerja (berputar atau statis) BELUM TERAMATI — strip dirender statis di build.
- Beberapa paragraf body tampak terpotong di tampilan outline (berakhir misalnya di "Wha", "e", "in"); kata-kata lengkap di atas dipulihkan lewat re-read terarah saat observasi.
- Perilaku tablet/mobile BELUM TERAMATI.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### #191 — Freja Lind House

Sumber: https://frejalindhouse.example — dicek terminal 27 Nov 2026, homepage 58097 byte (HTTP 200), CSS 1 file (1 berhasil), total 101397 karakter.

CSS:
- `https://frejalindhouse.example` — HTTP 200, 106764 byte (OK).

Font: FoundersGroteskCondensedMedium (43×); EditorialNewUltralight (13×); EditorialNewUltraLight (13×); FoundersGroteskMedium (7×)

Warna token: tidak ada token warna --* yang menonjol.
Hex tersering: #000 (69×), #333 (2×), #fff (2×), #fffefc (1×), #fdfbf7 (1×)

Elemen utama / inline style: H1 class `work-headline`

Durasi & easing:
- Duration classes CSS: —; di HTML: —.
- Animation shorthand (nama + durasi): rotateMenuBtn 5s; heroCtaAnim 1.5s; heroCtaAnim 1.5s; jump 1.5s; infiniteArrows 1.5s; floatAnim 4s; infiniteArrows 1.5s; jump 1.5s; jump 1.5s; floatAnim 4s.
- @keyframes: floatAnim, heroCtaAnim, infiniteArrows, jump, rotateMenuBtn, stroke_offset.
- Easing tersering: linear (17×); ease-in-out (11×).
- Durasi transition: 2000ms (12×), 200ms (3×), 1000ms (2×), 300ms (2×), 1500ms (1×), 500ms (1×).

Layout & mobile: breakpoint min-width [1921] / max-width [600, 824, 1023, 1024, 1711]; border-radius tersering: 50% (15×), 30% (2×), 5px (1×), 0.26vw (1×); font-size tersering: 16px (15×), 32px (15×), 1.667vw (11×), 24px (8×); prefix responsif di HTML: tidak ada (sm/md/lg/xl) — mobile "tidak tercatat".

Pemetaan ke §8A: Tidak ada durasi yang jelas milik baris §8A — semua durasi §8A tetap "tidak tercatat".

Yang BELUM TERAMATI: Strip kerja (§8A baris 2) — tidak ada animasi marquee di CSS. rotateMenuBtn 5s, heroCtaAnim 1.5s, jump 1.5s, infiniteArrows 1.5s, floatAnim 4s tidak ada baris §8A-nya.
