# Final Replica Prompt 1:1 — Northstack Digital

- **URL:** https://northstackdigital.example
- **SITE TYPE:** Creative design studio for AI companies — Northstack Digital
- **Observation date:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 15 inspection report (laporan-inspeksi-batch-15-dps.md) + replika-forai-design-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Northstack Digital at https://northstackdigital.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. The hero heading keeps all three recorded spacings ("D e s i g n F o r A I" in the page list, "Design Northstack Digital" in the screenshot, "DesignForAI" in plain text) as recorded in the specification; "AcreativedesignstudioforAIcompanies." stays as extracted; "Let'sgetstarted!" stays as extracted; "Nominated by the Framer team for Framer Awards 2023" (Ozone page) stays different from the bare "Framer" trusted-by name (homepage).
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("$2,500", "$5,000", "Custom", "per project", "Framer Awards 2023", "1909 × 1177" source pixels for the pending Ozone image). There is NO copyright line or year in the footer — do not add one.
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie banner — do not add one. Do not invent service descriptions, pricing package details, testimonial names, or archive items — none were recorded.
5. DO NOT CHANGE THE INTERACTION MODEL. The hero intro (blank, then blurred, then sharp) and the slow morphing sphere swirl are the two verified animations; hover "Works" / "Contact" shows no visible change; sections appear on scroll without a measured fade/slide duration; the work-card images are static.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second Ozone view in the same file. No login flow, no form submission, no project start.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent durations either. The hero blur-to-sharp intro and the sphere swirl MUST be implemented (they are verified), but their durations are "tidak tercatat" — use placeholder transition values and record that in the difference report.
10. DO NOT REPLACE PHOTOS CARELESSLY. The silver liquid-metal sphere and the silver/grey 3D work-card images are labelled placeholders (a CSS sphere with a moving dark swirl for the hero), never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The intro and sphere durations stay unrecorded; the Ozone image content stays unrecorded; the testimonial names, service descriptions, and pricing details stay unrecorded.
15. THE CONTRADICTIONS stay as-is on both sides: the three hero-heading spacings; "A creative design studio for AI companies." vs "AcreativedesignstudioforAIcompanies."; "Let's get started!" vs "Let'sgetstarted!"; "Framer Awards 2023" (Ozone) vs bare "Framer" (homepage); no copyright line or year.
16. NO AUDIO IN THE BUILD. No audio element, no autoplay.
17. The unstable rendering (first load blank, reload blurred then sharp) is an environment observation — the build shows the hero with the blur-to-sharp intro on load, it does NOT render a permanently blank page.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Northstack Digital

- **URL:** https://northstackdigital.example
- **JENIS SITUS:** Studio desain untuk perusahaan AI (creative design studio)
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 15 (laporan-inspeksi-batch-15-dps.md) — bagian Site 5 (No. 275)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).
- **Catatan rendering:** rendering visual TIDAK STABIL di browser observasi: load pertama menampilkan halaman hampir seluruhnya putih kosong (hanya navigasi yang terlihat); setelah reload, teks hero tampak blur berat/tidak fokus lalu menajam saat scroll kembali ke atas. Teksnya sendiri selalu ada di page view. Ini observasi lingkungan, bukan klaim situsnya rusak.

## 1. IDENTITAS

- Nama situs: Northstack Digital
- URL: https://northstackdigital.example
- Jenis situs: Studio desain kreatif untuk perusahaan AI — portofolio karya, layanan, testimoni, pricing, misi, arsip
- Tanggal observasi: 27 Nov 2026
- Judul tab: "Northstack Digital | Northstack Digital Design Studio"
- Kedua load berhasil; tidak ada login gate; tidak ada cookie banner yang terlihat.
- Tidak ada form yang diisi; tidak ada proyek yang dimulai.

## 2. PETA SITUS

- Homepage: https://northstackdigital.example
- Halaman kedua yang dibuka: Ozone — https://northstackdigital.example (teks kunci dicatat di §7.11)
- Navigasi atas: Logo "Northstack Digital" (titik hitam diikuti "Northstack Digital"); tengah: "Works", "Services", "Pricing", "Testimonials", "Mission", "Archive"; kanan: tombol pil hitam "Contact".

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman putih; teks hitam.
- Sphere logam cair perak besar sebagai gambar hero; gambar tiga dimensi perak/abu untuk kartu karya.
- Tombol "Contact" pil hitam dengan teks putih.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar, tebal, hitam, gaya sans bersih, dengan letter-spacing lebar pada beberapa heading.
- Body lebih kecil, abu sedang, gaya polos yang sama.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header di atas: logo "Northstack Digital" kiri, link tengah, tombol "Contact" kanan.
- Homepage tersusun vertikal: Hero (heading + sub-heading + sphere perak + "Trusted by") — "Selected works" (6 kartu) — "We take care of design, so you can focus on building AI." (layanan) — "We make AI products look as good as they work." — "AI is transforming the world. We help you tell that story." — Testimoni "What our clients say" — Pricing — "Our mission" — "Archive" — "Let's get started!" — Footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://northstackdigital.example)

1. Header / navigasi
2. Hero — "Design Northstack Digital" + sphere perak
3. "Selected works"
4. "We take care of design, so you can focus on building AI."
5. "We make AI products look as good as they work."
6. "AI is transforming the world. We help you tell that story."
7. Testimoni — "What our clients say"
8. Pricing — "Simple, transparent pricing."
9. "Our mission"
10. "Archive"
11. "Let's get started!"
12. Footer

### Halaman kedua — Ozone (https://northstackdigital.example)

1. Label "CLIENT / Ozone", "PROJECT / Website", "WEBSITE / ozone.pro"
2. Teks "Hundreds of tweets and featured on the most popular design inspiration directories." / "Nominated by the Framer team" / "for Framer Awards 2023"
3. Gambar besar (pending, tidak render — halaman tampak sebagian besar putih kosong)
4. Footer ("Let's get started!" + "Start a project" + "Northstack Digital · A creative design studio for AI companies." + "hello@northstackdigital.example" + link + "Ozone | Northstack Digital")

## 7. PER SECTION

### 7.1 Header

- Logo: "Northstack Digital" (titik hitam diikuti "Northstack Digital").
- Tengah: "Works", "Services", "Pricing", "Testimonials", "Mission", "Archive".
- Kanan: tombol pil hitam "Contact".

### 7.2 Hero

- Heading, seperti tampil di page list dengan spasi lebar: "D e s i g n F o r A I"; di screenshot: "Design Northstack Digital" ["Northstack Digital" tanpa spasi]; di ekstraksi plain text: "DesignForAI" — tiga varian spasi untuk heading yang sama (lihat §12).
- Sub-heading: "A creative design studio for AI companies." — ekstraksi plain text memberikan "AcreativedesignstudioforAIcompanies." [tanpa spasi, seperti diekstrak].
- Di bawah hero: gambar sphere perak.
- Teks kecil di area hero, di page list: "Trusted by", "DesignRush", "Framer", "Awwwards", "Behance", "Dribbble", "Product Hunt", "CSSDA", "FWA".
- Perilaku load: load pertama hampir seluruhnya putih kosong (hanya navigasi terlihat); reload teks hero blur berat lalu menajam setelah scroll ke atas (lihat §8A baris 1).

### 7.3 "Selected works"

- Kartu: "Ozone" — "Website"; "Apex" — "Website"; "Nexus" — "Website"; "Lumina" — "Website"; "Orbit" — "Website"; "Pulse" — "Website" (6 kartu, semua "Website").
- Gambar kartu: gambar tiga dimensi perak/abu; statis di screenshot.

### 7.4 "We take care of design, so you can focus on building AI."

- Layanan: "Branding", "Web Design", "Product Design", "Motion Design", "3D Design", "AI Consulting" (6 layanan).
- Deskripsi per layanan: tidak tercatat di laporan.

### 7.5 "We make AI products look as good as they work."

- Baris ini tampil apa adanya; tidak ada teks tambahan yang tercatat.

### 7.6 "AI is transforming the world. We help you tell that story."

- Baris ini tampil apa adanya; tidak ada teks tambahan yang tercatat.

### 7.7 Testimoni — "What our clients say"

- Kutipan, terpotong di page view (disalin hanya sampai titik potong):
  - "Northstack Digital helped us launch our product with a website that truly reflects our vision."
  - "The team at Northstack Digital is exceptional. They understand AI and design in equal measure."
- Nama pemberi testimoni tidak terlihat di cuplikan page view.

### 7.8 Pricing — "Simple, transparent pricing."

- Kartu:
  - "Starter / $2,500 / per project"
  - "Growth / $5,000 / per project"
  - "Enterprise / Custom / per project"
- Detail isi tiap paket: tidak tercatat di laporan.

### 7.9 "Our mission"

- "To make AI accessible, beautiful, and human."

### 7.10 "Archive"

- "A collection of our past work."
- Isi arsip (item individual): tidak tercatat di laporan.

### 7.11 Halaman kedua — Ozone (https://northstackdigital.example)

- Halaman sangat jarang isinya.
- Label dan heading, verbatim: "CLIENT / Ozone", "PROJECT / Website", "WEBSITE / ozone.pro".
- Teks: "Hundreds of tweets and featured on the most popular design inspiration directories." / "Nominated by the Framer team" / "for Framer Awards 2023".
- Gambar besar (1909 × 1177 piksel sumber di page check) pending saat sampling dan tidak render di screenshot, sehingga sebagian besar halaman tampak putih kosong.
- Footer: "L e t ' s g e t s t a r t e d !" / "Let'sgetstarted!"; link "Start a project"; "Northstack Digital · A creative design studio for AI companies."; "hello@northstackdigital.example"; link "Works", "Services", "Pricing", "Testimonials", "Mission", "Archive", "Blog", "Contact"; "Ozone | Northstack Digital".

### 7.12 "Let's get started!"

- Heading: "Let's get started!" — ekstraksi plain text memberikan "Let'sgetstarted!" [tanpa spasi].
- Link/tombol: "Start a project".

### 7.13 Footer

- "Northstack Digital · A creative design studio for AI companies."
- Link email: "hello@northstackdigital.example".
- Link: "Works", "Services", "Pricing", "Testimonials", "Mission", "Archive", "Blog", "Contact".
- Baris bawah, verbatim: "Ozone | Northstack Digital" (di halaman Ozone; di homepage baris bawahnya adalah baris studio yang sama di atas).
- Tidak ada baris copyright atau tahun yang terlihat di teks footer yang ditangkap.

## 8. KOMPONEN & INTERAKSI

- Intro hero saat load: load pertama putih kosong (teks tidak terlihat), load kedua teks hero blur berat lalu tajam setelah scroll — efek blur-to-sharp / fade-in; durasi tidak tercatat.
- Sphere hero: autoplay/loop — pusaran gelap di dalam sphere berubah bentuk/posisi antar screenshot tanpa interaksi; efek fluid/morphing lambat; durasi tidak tercatat.
- Hover "Works" 2× dan "Contact" 2×: tidak ada perubahan terlihat di screenshot.
- Scroll naik-turun: section muncul saat scroll; tidak ada durasi fade/slide yang terukur.
- Tidak ada autoplay, video, atau gerakan looping lain yang teramati; gambar kartu karya statis di screenshot.
- Tidak ada cookie banner; tidak ada form yang diisi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Intro hero saat load — load pertama putih kosong (teks tidak terlihat); load kedua teks hero blur berat lalu tajam setelah scroll; efek blur-to-sharp / fade-in | Page load — heading "Design Northstack Digital" dan sub-heading | Terverifikasi | tidak tercatat |
| 2 | Sphere hero autoplay/looping — pusaran gelap di dalam sphere berubah bentuk/posisi antar screenshot tanpa interaksi; efek fluid/morphing lambat | Autoplay/loop — gambar sphere hero | Terverifikasi | tidak tercatat |
| 3 | Hover "Works" dan "Contact" — tidak ada perubahan warna, ukuran, atau posisi yang terlihat | Hover 2× — navigasi | BELUM TERAMATI | tidak tercatat |
| 4 | Fade/slide saat scroll — section muncul saat scroll; tidak ada durasi fade/slide yang terukur | Scroll naik-turun — seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 5 | Gambar kartu karya bergerak — statis di screenshot; tidak ada gerakan yang teramati | Tampil — "Selected works" | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

- Load → (load pertama: halaman hampir putih kosong, hanya navigasi terlihat; reload: teks hero blur berat lalu menajam setelah scroll ke atas) → hero "Design Northstack Digital" + "A creative design studio for AI companies." + sphere perak + "Trusted by" (8 nama) → "Selected works" (6 kartu, semua "Website") → "We take care of design, so you can focus on building AI." (6 layanan) → "We make AI products look as good as they work." → "AI is transforming the world. We help you tell that story." → testimoni (2 kutipan) → Pricing (Starter $2,500 / Growth $5,000 / Enterprise Custom per project) → "Our mission" → "Archive" → "Let's get started!" + "Start a project" → Footer.
- Sphere hero terus berubah (pusaran gelap bergerak) tanpa interaksi selama kunjungan.
- Hover "Works" / "Contact" tidak mengubah tampilan.
- Klik kartu "Ozone" membuka halaman Ozone (§7.11): label CLIENT/PROJECT/WEBSITE + 2 kalimat + gambar besar yang pending (halaman tampak putih kosong) + footer.
- Tidak ada video; tidak ada cookie banner; tidak ada form yang diisi.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (viewport/screenshot 1919 x 998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner yang terlihat pada observasi mana pun.
- Tidak ada video, autoplay lain, atau gerakan looping selain sphere hero.
- Tidak ada baris copyright atau tahun di footer yang tertangkap.
- Tidak ada nama pemberi testimoni yang terlihat di cuplikan page view.
- Tidak ada deskripsi per layanan (§7.4) atau detail isi paket pricing (§7.8) yang tercatat di laporan.
- Tidak ada form yang diisi atau proyek yang dimulai saat observasi.

## 12. YANG BELUM PASTI

- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Heading hero tampil tiga varian spasi: "D e s i g n F o r A I" (page list, spasi lebar), "Design Northstack Digital" (screenshot), "DesignForAI" (plain text).
  - "A creative design studio for AI companies." vs ekstraksi "AcreativedesignstudioforAIcompanies." (tanpa spasi).
  - "Let's get started!" vs "Let'sgetstarted!".
  - Halaman Ozone menulis "Nominated by the Framer team for Framer Awards 2023", sedangkan homepage mencantumkan "Framer" di antara nama trusted-by tanpa tahun.
  - Tidak ada baris copyright atau tahun yang ditemukan di teks footer yang ditangkap.
- Rendering tidak stabil (load pertama blank, reload blur lalu tajam) adalah observasi lingkungan browser ini, bukan klaim bahwa file situsnya hilang.
- Gambar besar halaman Ozone (1909 × 1177 piksel sumber) pending saat sampling dan tidak render — isi gambarnya tidak tercatat.
- Durasi intro hero (blur-to-sharp) dan durasi loop sphere: tidak tercatat; keduanya memakai nilai transisi placeholder di build (lihat laporan-beda).
- Tujuan semua tombol/tautan (mis. "Start a project", "Contact", link footer) selain yang tercatat di §9: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://northstackdigital.example — dicek terminal 27 Nov 2026, homepage 471.171 byte, CSS 0 file eksternal, total 116.493 karakter (4 blok `<style>` inline 116.492 karakter — Framer; tidak ada href .css di homepage).
- Font: Inter (7×), "Geist Mono" (3×), "Geist" (3×), "Funnel Display Light" (2×), "Funnel Display Medium" (1×). @font-face: Geist Mono, Geist, Funnel Display Light, Funnel Display Medium, Inter. File: `fonts.gstatic.com/s/geist/…woff2` (3×), `geistmono/…woff2` (3×), `framerusercontent.com/assets/….woff2` (9×).
- Warna token: tidak ada token warna bernama. Hex tersering: #000 (39×), #09f (11×), #fff (9×), #eee, #3af, #adadad, #565656.
- Elemen utama / inline style: H1 `<h1 class="framer-text">` dengan inline style `--framer-font-family: "Funnel Display Light"; --framer-font-size: 96px; --framer-letter-spacing: -0.024em` (desktop) dan varian `--framer-font-size: 44px` (mobile). Tidak ada deklarasi `transition:` / `animation:` / `@keyframes` yang terukur di CSS inline. Animasi (blur-to-sharp hero, sphere morphing) digerakkan JS Framer — tidak terukur dari CSS.
- Durasi & easing:
  | Elemen | Durasi | Easing |
  |---|---|---|
  | (tidak ada) | Tidak ada durasi animasi/transisi di CSS — semua animasi via JS Framer | — |
- Layout & mobile: Framer; breakpoint @media 809 / 810 / 1200 px; H1 96px (desktop) / 44px (varian mobile). Tidak ada class Tailwind di HTML mentah. Radius tersering: 8px (5×). Ukuran teks tersering: var(--framer-font-size, 16px), 16px, 12px.
- Yang BELUM TERAMATI: semua durasi §8A — intro blur-to-sharp hero (JS Framer, tidak ada durasi di CSS); sphere morphing autoplay (JS Framer, tidak ada durasi di CSS); hover "Works" / "Contact" (tidak ada transisi di CSS); fade/slide scroll (tidak ada di CSS).
