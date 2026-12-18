# Prompt Final Replika 1:1 — VergeCloud Plus

- **URL:** https://vergecloudplus.example
- **JENIS SITUS:** Perusahaan AI / model foundational (MAI)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah (tugas browser 12:36–12:56, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-microsoft-ai-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website VergeCloud Plus (https://vergecloudplus.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. "Not signed in." disalin apa adanya. "© VergeCloud Plus 2026" disalin apa adanya.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Nama dan versi model (MAI-Image 2.7, MAI-Voice 1.1, MAI-Transcribe 2, MAI-Thinking 1, MAI-Code 1, MAI-Realtime 1, MAI-Cyber 1) disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN ubah teks Clarity di footer menjadi banner/modal — itu copy footer, dibangun apa adanya di footer.
5. JANGAN UBAH MODEL INTERAKSI. Hero pastel = drift ambient (stand-in 20 detik/siklus, didisclose di §11). Kartu model = reveal scroll tilt+blur → tegak+tajam yang mengikuti scroll (scroll-linked, tanpa durasi detik). Kontrol "Accessibility Mode" tidak diinteraksi — bangun sebagai kontrol statis. Header tetap sticky.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini homepage + halaman internal Models (lewat "Models" di header). Bangun Models sebagai view internal.
7. JANGAN PINDAH ELEMEN. "The best AI fits into the" terpotong di tepi bawah di satu screenshot — dibiarkan apa adanya, tidak dilengkapi.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Drift pastel hero dan reveal kartu model mengikuti scroll harus berjalan terus.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. §8A r1 dan r2 Terverifikasi dengan durasi "tidak tercatat". Nilai terminal yang DITOLAK sebagai fill (blob WebGL speed .8 tanpa satuan; stack scroll-driven tanpa detik) dan nilai baris BELUM (split-text 1,3 detik + 50 ms/kata) HANYA ada di section INSPEKSI TERMINAL dan TIDAK mengisi §8A. Stand-in drift pastel 20 detik/siklus didisclose di §11, BUKAN durasi §8A.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — VergeCloud Plus

- **URL:** https://vergecloudplus.example
- **JENIS SITUS:** Perusahaan AI / model foundational (MAI)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah (tugas browser 12:36–12:56, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: VergeCloud Plus
- URL: https://vergecloudplus.example
- Jenis situs: Perusahaan AI / model foundational (MAI)
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman internal).
- Halaman utama: homepage (https://vergecloudplus.example)
- Halaman kedua: Models, https://vergecloudplus.example — dicapai lewat navigasi "Models". Halaman ini INTERNAL dan dibangun sebagai view di replika (lihat §6 dan §7).
- Teks Clarity di footer adalah copy footer, BUKAN banner — dibangun apa adanya (lihat §7.9).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background: putih krem sangat pucat, dengan huruf hitam dan cokelat gelap.
- Hero: sapuan lembut warna pastel biru, kuning pucat, peach-pink, dan hijau mint dalam pita diagonal.
- Heading: huruf elegan kontras tinggi dengan goresan dekoratif runcing.
- Body: kecil, polos, gelap.
- Kartu model: putih dengan ilustrasi cat air pastel kecil.
- Tombol pil hitam untuk "Explore models" / "Learn more".
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Heading: huruf elegan kontras tinggi dengan goresan dekoratif runcing.
- Body: kecil, polos, gelap.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header pil putih melayang dengan "MAI", tautan, dan pil "Log in", plus kontrol kecil "Accessibility Mode" di kiri bawah.
- Hero lebar penuh warna pastel dengan headline besar, paragraf pendek, dan pil hitam "Explore models".
- Section berita "Latest from VergeCloud Plus" dengan baris kartu horizontal.
- Section model dengan kartu model besar.
- Testimoni dengan potret.
- Section produk / "Our AI, everywhere" dengan logo produk.
- Section "Join our team".
- Footer dengan pemberitahuan Clarity, kolom company, models, terms, tautan sosial, dan copyright.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://vergecloudplus.example)
1. Header pil melayang ("MAI", "Models", "News", "Careers", "About", "Labs", "Log in", "Not signed in.") + kontrol "Accessibility Mode" kiri-bawah
2. Hero pastel ("Humanist Superintelligence", paragraf, "Explore models", "Off")
3. "News" ("Latest from VergeCloud Plus", "All news", 7 kartu berita)
4. "Models" ("Explore models", kartu model: "MAI Transcribe 2", "MAI Image 2.7", "MAI Code 1", "MAI Thinking 1", "MAI Realtime 1", "MAI Voice 1.1", "MAI Cyber 1")
5. Testimoni ("VergeCloud Plus is the most impressive technology I've seen. I think it's going to change the world.", "Mustafa Suleyman", "CEO, VergeCloud Plus")
6. "Products" ("Our AI, everywhere", "The best AI fits into the" — terpotong di tepi bawah di satu screenshot)
7. "Join MAI" ("Join our team", "Explore Careers")
8. Footer (pemberitahuan Clarity, kolom Company, Models, Terms & Policies, sosial, "© VergeCloud Plus 2026", "Content Language Selector. Currently set to English (United States)", "Your Privacy Choices", "Consumer Health Privacy")

### Halaman kedua — Models (https://vergecloudplus.example)
1. "VergeCloud Plus builds world-class models that are safe, capable, made for real work, and designed to amplify human potential."
2. "Discover and build with the latest foundational models"
3. "Thinking" ("Built for the complex problems that matter most, with competitive reasoning and top SWE-Bench Pro results at a mid-weight price.")
4. "Cyber" ("A cybersecurity model built into MDASH, our multi-agent vulnerability identification and remediation harness.")
5. "Code" ; "Image" ; "Learn more"
6. "Discover and build with the latest custom models" ; "Custom Models" ; "Your data, your rules. Fine-tune a model to fit your business with full privacy and control."

## 7. PER SECTION

### 7.1 Header
- Teks verbatim: "MAI" ; "Models" ; "News" ; "Careers" ; "About" ; "Labs" ; "Log in" ; "Not signed in."
- Header pil putih melayang; tetap terlihat saat scroll (sticky — §8A r6 excluded, bukan animasi).
- "Models" membuka halaman kedua Models (view internal di replika).
- Kontrol "Accessibility Mode" di kiri bawah: tidak diinteraksi saat observasi — dibangun sebagai kontrol statis (lihat §11).

### 7.2 Hero
- Headline verbatim: "Humanist Superintelligence".
- Paragraf verbatim: "We're building the technology that amplifies and empowers everyone."
- Tombol verbatim: "Explore models".
- Teks verbatim: "Off" (label di hero, terkait kontrol Accessibility Mode).
- Latar pastel hero: pita diagonal biru/kuning/peach bergeser posisi antar screenshot dalam satu load (§8A r1 Terverifikasi). Dibangun sebagai latar pastel dengan drift ambient — STAND-IN: 20 detik/siklus (nilai simulasi yang didisclose, lihat §11); §8A r1 tetap "tidak tercatat".

### 7.3 News
- Teks verbatim: "News" ; "Latest from VergeCloud Plus" ; "All news".
- Kartu berita verbatim:
  - "Introducing MAI-Image 2.7" ; "Our latest image model is built for real-world design."
  - "Introducing MAI-Voice 1.1" ; "Natural, expressive text-to-speech with low-latency."
  - "Introducing MAI-Transcribe 2" ; "Our most accurate speech-to-text model, built for enterprise."
  - "Introducing MAI-Thinking 1" ; "Our most capable and reliable reasoning model."
  - "Introducing MAI-Code 1" ; "Our new flagship code model, built for agentic software engineering."
  - "Introducing MAI-Realtime 1" ; "Live speech-to-speech conversation with native tool use and state tracking."
  - "Introducing MAI-Cyber 1" ; "An AI model for proactive cyber defense, powered by multi-agent systems."

### 7.4 Models
- Teks verbatim: "Models" ; "Explore models" ; "Foundational model" ; "MAI Transcribe 2" ; "Turn noisy audio into precise, domain-specific transcripts, with leading FLEURS and Artificial Analysis results." ; "MAI Image 2.7" ; "Create stunning, design-ready images from any text or photo prompt, with best-in-class Arena Elo scores." ; "MAI Code 1" ; "MAI Thinking 1" ; "MAI Realtime 1" ; "MAI Voice 1.1" ; "MAI Cyber 1".
- Kartu model: miring + blur lalu tegak + tajam saat masuk viewport (§8A r2 Terverifikasi, scroll-linked — ikut scroll, tanpa stand-in). Dibangun dengan JS scroll: kartu miring + blur di luar viewport, tegak + tajam saat masuk viewport, mengikuti posisi scroll (§8A r2 tetap "tidak tercatat").
- Ilustrasi cat air pastel kecil di kartu — dibangun sebagai blok placeholder berlabel "[GAMBAR] Ilustrasi cat air pastel", bukan gambar asli.

### 7.5 Testimoni
- Teks verbatim: "VergeCloud Plus is the most impressive technology I've seen. I think it's going to change the world." ; "Mustafa Suleyman" ; "CEO, VergeCloud Plus".
- Potret — dibangun sebagai blok placeholder berlabel "[GAMBAR] Potret Mustafa Suleyman", bukan gambar asli.

### 7.6 Products
- Teks verbatim: "Products" ; "Our AI, everywhere" ; "The best AI fits into the" (terpotong di tepi bawah di satu screenshot — lihat §11).
- Logo produk TIDAK terlihat jelas di screenshot observasi — tidak dikutip dan tidak dibangun (lihat §11).

### 7.7 "Join MAI"
- Teks verbatim: "Join MAI" ; "Join our team" ; "Explore Careers".

### 7.8 Footer — pemberitahuan Clarity (copy footer, BUKAN banner)
- Teks verbatim: "This site runs VergeCloud Plus Clarity for behavioral insights. By using this site, you consent to the collection and use of your browsing behavior and personal data by VergeCloud Plus, and to the use of cookies, as described" ; "here" ; "and at our" ; "Privacy Statement".
- Teks ini adalah copy footer — dibangun apa adanya di footer, BUKAN sebagai banner/modal cookie.

### 7.9 Footer — kolom dan copyright
- Teks verbatim: "MAI" ; "Company" ; "News" ; "About" ; "Careers" ; "Contact" ; "Labs" ; "Models" ; "MAI Thinking" ; "MAI Code" ; "MAI Image" ; "MAI Voice" ; "MAI Realtime" ; "MAI Transcribe" ; "MAI Cyber" ; "Custom Models" ; "All Models" ; "Terms & Policies" ; "Privacy & Cookies" ; "Terms" ; "Trademarks" ; "VergeCloud Plus.com" ; "LinkedIn" ; "Instagram" ; "X" ; "© VergeCloud Plus 2026" ; "Content Language Selector. Currently set to English (United States)" ; "Your Privacy Choices" ; "Consumer Health Privacy".

### 7.10 Halaman kedua — Models
- Teks verbatim: "VergeCloud Plus builds world-class models that are safe, capable, made for real work, and designed to amplify human potential." ; "Discover and build with the latest foundational models" ; "Thinking" ; "Built for the complex problems that matter most, with competitive reasoning and top SWE-Bench Pro results at a mid-weight price." ; "Cyber" ; "A cybersecurity model built into MDASH, our multi-agent vulnerability identification and remediation harness." ; "Code" ; "Image" ; "Learn more" ; "Discover and build with the latest custom models" ; "Custom Models" ; "Your data, your rules. Fine-tune a model to fit your business with full privacy and control."

## 8. KOMPONEN & INTERAKSI

- Hero pastel: pita diagonal biru, kuning, dan peach di posisi berbeda antar screenshot dalam satu load, sebelum/sesudah hover (§8A r1 Terverifikasi).
- Kartu model: miring + blur sebagian di satu screenshot mid-scroll, lalu tegak, tajam, dan di tengah di screenshot scroll berikutnya, dengan "MAI Transcribe 2" bergerak ke tengah (§8A r2 Terverifikasi, scroll-linked).
- Hover tautan header (Models, News, Careers, About, Labs) dan "Explore models": di-hover 2× tiap item; tidak ada dropdown atau gerak yang terlihat di screenshot (§8A r3 BELUM).
- Kartu news: diduga gerak horizontal saat scroll; tidak ada gerak yang tertangkap dalam dua state berbeda di luar scroll biasa (§8A r4 BELUM).
- Headline hero: diduga fade-in saat load; tidak ada gerak yang tertangkap dalam dua state berbeda dalam satu load (§8A r5 BELUM).
- Header: tetap terlihat saat scroll (sticky — §8A r6 excluded).
- Kontrol "Accessibility Mode" kiri-bawah: tidak diinteraksi (§11).
- Tidak ada banner/modal cookie yang terlihat; teks Clarity di atas adalah copy footer, bukan banner penutup.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Otomatis | Latar pastel hero | Pita diagonal pastel bergeser posisi antar dua screenshot dalam satu load, sebelum dan sesudah urutan hover, dengan pita biru, kuning, dan peach di tempat berbeda | Terverifikasi | tidak tercatat | Gerak kontinu WebGL blob (speed .8 tanpa satuan); stand-in drift 20 detik/siklus di §11, BUKAN durasi §8A |
| 2 | Scroll | Kartu model | Kartu miring dan blur sebagian di satu screenshot mid-scroll, lalu tegak, tajam, dan di tengah di screenshot scroll berikutnya, dengan "MAI Transcribe 2" bergerak ke tengah | Terverifikasi | tidak tercatat | Scroll-linked (ikut scroll); reveal tilt+blur → tegak+tajam mengikuti progres scroll, tanpa durasi detik |
| 3 | Hover | Tautan header Models, News, Careers, About, Labs dan "Explore models" | Di-hover 2× tiap item; tidak ada dropdown atau gerak yang terlihat di screenshot | BELUM | tidak tercatat | — |
| 4 | Scroll | Kartu news | Diduga gerak horizontal saat scroll; tidak ada gerak yang tertangkap dalam dua state berbeda di luar scroll biasa | BELUM | tidak tercatat | — |
| 5 | Load | Headline hero | Diduga fade-in saat load; tidak ada gerak yang tertangkap dalam dua state berbeda dalam satu load | BELUM | tidak tercatat | — |
| 6 | Scroll | Header | Header tetap terlihat saat scroll; ini fixed/sticky positioning, bukan animasi | Excluded | tidak tercatat | Bukan animasi |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 3 gerakan/elemen. Excluded: 1 (header sticky).

## 9. ALUR

1. Load homepage → header pil melayang + hero pastel (drift ambient) + headline "Humanist Superintelligence" + "Explore models".
2. Scroll homepage → News → Models (kartu miring+blur → tegak+tajam mengikuti scroll) → testimoni → Products → "Join MAI" → footer (teks Clarity sebagai copy footer).
3. Klik "Models" di header → halaman kedua Models (view internal di replika).
4. Klik kontrol "Accessibility Mode" kiri-bawah: tidak diinteraksi saat observasi — kontrol dibangun statis (§11).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada banner/modal cookie — teks Clarity adalah copy footer, dibangun apa adanya di footer.
- "The best AI fits into the" terpotong di tepi bawah di satu screenshot — dibiarkan apa adanya, tidak dilengkapi.
- Models sebagai view internal.
- Kontrol "Accessibility Mode" kiri-bawah tidak diinteraksi — dibangun sebagai kontrol statis dengan label "Accessibility Mode" dan "Off"; perilaku klik dan mode aksesibilitas BELUM TERAMATI.
- "Not signed in." di header disalin verbatim.
- Hero pastel = drift ambient — STAND-IN yang didisclose: drift pastel 20 detik/siklus (nilai simulasi, BUKAN nilai terukur situs; §8A r1 tetap "tidak tercatat"). Gerak asli situs adalah WebGL blob kontinu (speed .8 tanpa satuan) — tidak ada durasi siklus terukur.
- Kartu model = reveal scroll tilt+blur → tegak+tajam ikut scroll (§8A r2 "tidak tercatat") — scroll-linked, tanpa stand-in durasi.
- Logo produk di section Products TIDAK terlihat jelas di screenshot — tidak dikutip dan tidak dibangun.
- Stand-in di replika: drift pastel hero 20 detik/siklus (didislose di sini); ilustrasi kartu model dan potret memakai blok placeholder berlabel "[GAMBAR] …".
- Nilai terminal untuk baris BELUM (split-text 1,3 detik + 50 ms/kata) dan nilai yang DITOLAK sebagai fill (blob WebGL speed .8 tanpa satuan; stack scroll-driven tanpa detik) adalah nilai CSS/JS terukur, TETAPI baris §8A terkait tetap "tidak tercatat" — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A, kecuali stand-in drift 20 detik/siklus yang didisclose di sini. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.

## 12. YANG BELUM PASTI

- Perilaku hover tautan header dan "Explore models": BELUM TERAMATI.
- Gerak kartu news saat scroll: BELUM TERAMATI.
- Fade-in headline hero: BELUM TERAMATI.
- Perilaku klik kontrol "Accessibility Mode" dan tampilan mode aksesibilitas: BELUM TERAMATI.
- Perilaku klik "Log in" / status "Not signed in.": BELUM TERAMATI (tidak ada sign-in yang dicoba).
- Logo produk di section Products: TIDAK TERAMATI jelas.
- Durasi / easing baris §8A r1–r5: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://vergecloudplus.example — dicek terminal 29 Nov 2026 ~13:10–13:30 Makkah, homepage HTTP 200, 252.757 B, waktu curl 0,61 detik.
- Stack: WordPress + Tailwind + WebGL blob canvas + custom elements (scroll-driven). CSS: UHF `style-BHCVI91Z.css` 458.480 B, tema `tailwind-CTCZZSN_.css` 397.467 B. JS: tema `index-n276lp4I.js` 828.776 B; inline `<style>` 10.154 karakter (tanpa animasi).
- Font: heading `--font-serif: "Segoe Serif", Georgia, serif`; body `--font-sans-text: "Segoe Sans Text", Arial, sans-serif`; header UHF `"Segoe UI", SegoeUI, "Helvetica Neue", Helvetica, Arial, sans-serif`.
- Warna token: `#191919` (133×, teks utama), `#faf8f3` / `#FAF8F3` (latar krem, 37×/15×), `#5d524b`, `#fef9ed`, `#fff`, `#a03a2b`, `#27221c`, `#f4f1ea`, `#f4f0e9`; UHF: `#0078d4` (16×), `#005a9e`, `#106ebe`, `#2b88d8`, `#004578`; blob default `#FFAAA5`.
- Breakpoint: 479.99999/480, 540, 640, 767, 859/860, 1024, 1082/1083/1084, 1366, 1399, 1920 px.
- Radius: kartu model `rounded-12fx` (= 12 × `--unit-fx`); UHF `10px`, `3px`, `2px`, `0`.
- Ukuran teks: UHF 10–17px (13px 10×, 14px 8×, 12px 7×); tema: heading `68px`, `42px`, `32px`, `28px`, `24px`, `21px`, `20px`, `18px`; kartu model `27px/30px` (→ `21px/27px` mobile); body `16px/21px`; `--font-size--small: 13px`, `--font-size--medium: 20px`, `--font-size--large: 36px`, `--font-size--x-large: 42px`.
- Durasi / easing / keyframes terukur: `@keyframes` (tema): `fadein` (`0% {opacity: 0} to {opacity: 1}`), `fadeout`, `home-recede` (`to { scale: var(--home-recede-scale) }`), `home-round` (`to { border-radius: calc(12 * var(--unit-fx) / var(--home-recede-scale)) }`), `scaleXIn` / `scaleXOut`, `burger_line1/2_start/end` (+ `_leave`), `burger_close_line1/2`, `image-model-spin`, `voice-model-spin`, `manual-dot-in`, `privacy-export-spin`, `pulse`, `spin`, `transcribe-comparison-blink`, `transcribe-comparison-shimmer`, `underline_start/end`, `slow_line_start`, `slow_line_start2`; (UHF): `ms-motion-fadeIn/fadeOut/scaleDownIn/scaleDownOut/slideDownIn/slideDownOut/slideLeftIn/slideLeftOut/slideRightIn/slideRightOut/slideUpIn/slideUpOut`, `rollin`, `rollup`. Easing tema: `--alias-easeOut: cubic-bezier(.43, .195, .02, 1)`; `--alias-easeOutSlow: cubic-bezier(.43, .195, .02, 1)`; `--alias-easeOutQuint: cubic-bezier(.23, 1, .32, 1)`; `--alias-easeOut2: cubic-bezier(.9, .1, .15, 1.05)`; `--alias-easeOut3: cubic-bezier(.63, .195, .01, 1)`; `--alias-easeOutSnap: cubic-bezier(.835, .085, .005, 1)`; UHF: `opacity 280ms cubic-bezier(0.43,0.195,0.02,1)` (= 280 ms), `background-color 200ms cubic-bezier(0.43,0.195,0.02,1)` (= 200 ms). Hero pastel (WebGL blob canvas): `requestAnimationFrame` kontinu; config `speed: .8` (tanpa satuan — faktor pertambahan clock per frame), `follow: 8` (tanpa satuan), `trail: .5` (tanpa satuan), `hoverStrength: .2` (tanpa satuan), `seed: [6.39, 19.4]`; `--blob-color` default `#FFAAA5`; warna target mengikuti pointer; fallback bila WebGL gagal: `background: var(--blob-color, #FFAAA5)`, `opacity: 0.25`. Gerak KONTINU, bukan durasi tetap. Hero backdrop (scroll-driven): `[data-home-backdrop] { --home-recede-scale: calc(1 - 112 / 1578); animation-name: home-recede, home-round; animation-duration: auto; animation-timing-function: cubic-bezier(.33,0,.67,1); animation-fill-mode: both; animation-timeline: … }` (varian mobile `calc(1 - 48 / 402)`); skala + radius berubah mengikuti scroll, durasi `auto` (bukan detik). Split-text reveal (headline & teks): `.in-view split-text [data-word] > span { opacity: 1; transition: 1.3s calc(var(--word-index) * 50ms + var(--delay) * 1s) var(--alias-easeOut) }` (= 1,3 detik + 50 ms per kata); per baris `1.3s calc(var(--line-index) * 70ms + var(--delay) * 1s)` (= 1,3 detik + 70 ms per baris); per huruf `1.3s calc(var(--letter-index) * 30ms + var(--line-index) * .15s)` (= 1,3 detik + 30 ms per huruf + 0,15 detik per baris). Reveal generik (in-view): `.fade-in { --animation-duration: 1.8s }` (= 1,8 detik); `.slide-up { --animation-duration: 1.8s; transform: translateY(20%) }` (= 1,8 detik); `.slide-left { transition: 1.8s var(--animation-delay) var(--alias-easeOutSlow); transform: translateX(calc(100 * var(--unit-fx))) }` (= 1,8 detik); `.scale-in/.scale-out { --animation-duration: 2.3s; transform: scale(1.2) → scale(1) }` (= 2,3 detik); `.fadeIn { animation: 2s cubic-bezier(.43,.195,.02,1) forwards fadein }` (= 2 detik); `transition: all 1.8s var(--alias-easeOut)` dan `transition: all 2.3s var(--alias-easeOutSlow)`; durasi transisi lain: `.15s`, `.16s`, `.2s`, `.25s`, `.3s` (= 0,15 / 0,16 / 0,2 / 0,25 / 0,3 detik). Kartu model — stack scroll-driven (`group-[.is-animating]/models`, `transform-style: preserve-3d`, `perspective: 1400px`): config `swing: 16, tilt: 14, startScale: .9, depth: -160, startOpacity: .3, blur: 3, stagger: .06, tileStart: .14, landAt: .7, pushEnd: .16, recede: .82, textOutEnd: .46, textBlur: 6, scrollLength: 3, extraLength: .8, smoothing: .82, drift: 60, zoom: 1.…` (semua TANPA satuan — fraksi dari panjang scroll); per kartu: `_z = (1-n)*300 - n*600`, `_scale = 1 - n*.18`, `blur = n*6 px` (di atas 0,6 px, kalau tidak `none`), `zIndex = round((1-n)*1000)`; transform `translate3d(0,0,…vh)` + opacity + blur dihitung per progres scroll via `requestAnimationFrame` (`renderMotion`). TIDAK ADA durasi detik — semua mengikuti scroll. Dropdown/panel (Web Animations API): tutup `[{opacity: 1}, {opacity: 0, transform: translateY(-8px), filter: blur(4px)}], { duration: 160, easing: "ease-in" }` (= 160 ms); buka `[{opacity: 0, transform: translateY(8px), filter: blur(4px)}, {opacity: 1}], { duration: 240, … }` (= 240 ms); `setTimeout(…, 100)` (= 100 ms, fokus item pertama). News: tidak ditemukan animasi khusus untuk kartu news di bundle/tema; kemungkinan memakai reveal generik di atas (kandidat saja).
- Pemetaan ke §8A: r1 latar pastel hero bergeser → TERPETAKAN (kontinu, bukan durasi): WebGL blob canvas `requestAnimationFrame`; `speed: .8` (tanpa satuan), `follow: 8` (tanpa satuan), `trail: .5` (tanpa satuan), `hoverStrength: .2` (tanpa satuan), `--blob-color` default `#FFAAA5`. Kandidat tambahan (scroll-driven): `[data-home-backdrop]` `home-recede`/`home-round`, `animation-duration: auto`, skala `calc(1 - 112/1578)`. r2 kartu model miring+blur → TERPETAKAN (scroll-driven, bukan durasi): stack config `tilt: 14`, `swing: 16`, `startScale: .9`, `depth: -160`, `startOpacity: .3`, `blur: 3`, `stagger: .06`, `tileStart: .14`, `landAt: .7`, `scrollLength: 3`, `smoothing: .82`; per kartu blur `n*6` px, skala `1 - n*.18`, `perspective: 1400px`; nilai dihitung per progres scroll. r3 hover → kandidat: tidak ada hover khusus kartu model yang ditemukan; nilai terdekat: transisi nav/header UHF `opacity 280ms` (= 280 ms) + `background-color 200ms` (= 200 ms) `cubic-bezier(0.43,0.195,0.02,1)`; dropdown 160 ms (tutup) / 240 ms (buka). r4 kartu news → kandidat: tidak ada animasi khusus news; kemungkinan reveal generik in-view `.fade-in` / `.slide-up` 1,8 detik `cubic-bezier(.43,.195,.02,1)`. r5 fade headline → TERPETAKAN: split-text in-view 1,3 detik + stagger 50 ms/kata (70 ms/baris, 30 ms/huruf + 0,15 detik/baris), easing `cubic-bezier(.43,.195,.02,1)`. r6 header sticky → excluded (posisi fixed/sticky, bukan animasi).
- Nilai terminal-only (baris BELUM — jangan jadi fill §8A): r5 split-text 1,3 detik + 50 ms/kata. Nilai DITOLAK sebagai fill (tetap "tidak tercatat" di §8A): r1 blob WebGL speed .8 tanpa satuan; r2 stack scroll-driven tanpa detik (tilt 14, blur n*6 px, stagger .06 tanpa satuan). Semua nilai ini HANYA di section ini, TIDAK mengisi kolom Durasi §8A (status §8A r1/r2 tetap Terverifikasi dengan durasi "tidak tercatat"; r3–r5 tetap BELUM).
