# Prompt Replika 1:1 — VergeCloud Two (vergecloudtwo.example)

Replika situs VergeCloud Two (gabungan No. 383) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — VergeCloud Two (vergecloudtwo.example)

- Nomor gabungan: 383 (DPS-500 #183)
- Sumber: Godly
- Jenis: Software / SaaS — produk pengolahan dokumen klien.
- URL: https://vergecloudtwo.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 37). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka ("Pricing" — ternyata anchor #pricing di homepage yang sama, bukan halaman terpisah).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: VergeCloud Two
- Deskripsi: situs produk software untuk pengolahan dokumen klien — "Make Every Client Document a Data Asset".
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://vergecloudtwo.example
- Halaman kedua yang dibuka: "Pricing" — https://vergecloudtwo.example — anchor di homepage yang sama, bukan URL terpisah.
- Navigasi header: "Home", "Pricing", tombol "Request Demo".

## 3. Header & Navigasi

- Atas halaman: logo "VergeCloud Two" di kiri atas; "Home", "Pricing" di tengah atas; tombol pil hitam "Request Demo" di kanan atas.
- Hover ("Home", "Pricing", "Request Demo", masing-masing 2×): tidak ada perubahan terlihat di screenshot — tidak ada underline, perubahan warna, atau panel yang muncul.
- Mengklik "Pricing": halaman melompat seketika ke bagian pricing (anchor "#pricing" di halaman yang sama); tidak ada gerakan scrolling yang tertangkap.

## 4. Hero

- Tengah halaman: judul besar "Make Every Client Document a Data Asset", paragraf pendek "VergeCloud Two redefines how you manage client-facing processes, bringing smart automation to every document interaction.", dan panel demo produk besar di atas latar pink lembut.
- Panel demo hero adalah elemen bergerak utama situs (lihat §8).

## 5. Bagian Homepage

- Baris kartu fitur di bawah hero, verbatim:
  - "Reduce cycles by 75%", "No more back-and-forth emails requesting corrections", "Just valid, verified documents on the first try.", "No more “please update your docs”."
  - "Extract, analyze, and process data from a wide range of client documents, from PDFs to images and even handwritten notes."
  - "Smart verification for online forms", "If you use online forms to collect documents from clients, we'll verify them instantly. No more manual checking."
  - "No More Forms!", "No more manual data organization. VergeCloud Two takes care of it all, providing you with filled PDF forms, CRM entries, and more, automatically.", "Say goodbye to tedious client-facing forms. VergeCloud Two extracts the required info from your clients' files."
- Bagian cara kerja: "Here's how VergeCloud Two works", "It's as easy as pie", dengan:
  - "Step 1", "Submit anything", "Clients upload or send documents in any format (PDFs, images, scans, etc.)"
  - "Step 2", "VergeCloud Two gets to work", "Our intelligent platform automatically extracts, verifies, and structures the necessary data."
  - "Step 3", "Access your data, instantly", "Receive validated information organized and delivered where you need it – CRM, spreadsheets, or other systems."
- Grid kartu manfaat, verbatim:
  - "Instant document verification. Check for required data points in real time."
  - "Cut processing time by weeks: instant feedback means no waiting."
  - "Integrates with your forms"
  - "Immediate document feedback"
  - "Clear audit trail of all submissions"
  - "Focus on customers, not paperwork"
  - "Reduce cycles by 75%"
  - "Transparent requirements"
  - "Free up your team"
  - "Keep using your favorite tools"
- Catatan: "Reduce cycles by 75%" muncul dua kali di situs — sekali di kartu fitur (§5 atas) dan sekali di grid manfaat — kedua kemunculan dicatat apa adanya, bukan kesalahan ketik.

## 6. Pricing

- Judul bagian: "VergeCloud Two quickly pays for itself.", "Choose a plan that fits your team's needs".
- Kartu "Basic", "from $289/month", "Advanced automation and integrations for scaling businesses.", tombol "Get in touch".
- Kartu "Enterprise", "custom pricing", "Custom solutions for large teams and complex operations.", tombol "Get in touch".
- Pricing BUKAN halaman terpisah — ini bagian dari homepage yang dicapai lewat anchor "#pricing".

## 7. Footer

- Bagian penutup hitam: "Automate your", "client-facing workflows", tombol "Request demo".
- Footer: "Home", "Pricing", tautan sosial (dua tautan tanpa nama), "+1 302 212 0010", "hello@vergecloudtwo.example", "2261 Market Street #4410 San Francisco, CA 94114".

## 8. Animasi & Interaksi

- Panel demo hero bersiklus otomatis (lihat §8A #1): berputar sendiri melalui beberapa keadaan — pertama "Upload a Document" / "Waiting for file...", lalu layar pemilih file ("Select invoice to Upload", "Downloads", "F-2025-0172.pdf" terpilih), lalu "Analyzing Invoice..." dengan spinner biru, lalu kembali lagi. Keadaan sudah berubah dalam sepuluh detik menunggu setelah reload, dan kembali di "Analyzing Invoice..." setelah scroll kembali ke atas. Ini demo rekaman yang berulang, bukan upload live. Durasi loop penuh: tidak tercatat. Waktu per perubahan keadaan: tidak tercatat.
- Spinner biru kecil di samping "Analyzing..." / "Analyzing Invoice..." di dalam demo adalah indikator loading di dalam demo, bukan animasi konten (lihat §8A #2).
- Hover nav: tidak ada perubahan terlihat (lihat §8A #3).
- Klik "Pricing": lompatan instan ke anchor #pricing, bukan gerakan scroll (lihat §8A #4).
- Scroll: bagian-bagian muncul saat di-scroll ke tampilan; tidak ada gerakan scroll-triggered yang terukur durasinya (lihat §8A #5).
- Tidak ada elemen bergerak lain yang terlihat.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Panel demo hero bersiklus otomatis (Upload → pilih file → Analyzing Invoice... → kembali; demo rekaman berulang, bukan upload live) | Otomatis, hero | TERVERIFIKASI | tidak tercatat |
| 2 | Spinner biru di demo ("Analyzing..." / "Analyzing Invoice...") | Otomatis, di dalam panel demo | BELUM TERAMATI (indikator loading, bukan animasi konten) | tidak tercatat |
| 3 | Hover nav (Home / Pricing / Request Demo) | Hover 2×, header | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 4 | Klik Pricing: lompat instan ke anchor #pricing | Klik, header | BELUM TERAMATI (lompatan instan, bukan gerakan scroll) | tidak tercatat |
| 5 | Scroll: bagian muncul saat masuk tampilan | Scroll, homepage | BELUM TERAMATI (tanpa gerakan terukur) | tidak tercatat |

Terdokumentasi: 1. Belum teramati: 4.

## 9. Warna & Tipografi

- Latar putih; teks hitam; panel hero pink lembut; logo mark hijau; tombol gradasi merah ke ungu.
- Bagian penutup dan tombol "Request Demo" di header hitam dengan teks putih.
- Huruf besar dan tebal untuk judul utama, sedang dan tebal untuk judul bagian, kecil dan polos untuk teks isi.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Pricing (#pricing)

- URL: https://vergecloudtwo.example — anchor di homepage yang sama, bukan halaman terpisah.
- Semua teks yang terlihat di tampilan itu, verbatim: "VergeCloud Two quickly pays for itself.", "Choose a plan that fits your team's needs", "Basic", "from $289/month", "Advanced automation and integrations for scaling businesses.", "Get in touch", "Enterprise", "custom pricing", "Custom solutions for large teams and complex operations.", "Get in touch", "Automate your", "client-facing workflows", "Request demo".
- Animasi di sana: tidak ada yang teramati; lompatan ke bagian itu instan.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tab "Upload", "Analyze", "Verification" di panel demo adalah bagian dari demo otomatis — tidak diklik selama observasi; di build tab-tab itu adalah bagian dari siklus demo otomatis, bukan kontrol yang berfungsi.
- Panel demo dibangun bersiklus via JS dengan nilai simulasi netral (tiap keadaan tampil 4 detik; spinner berputar 1 detik per putaran) — nilai-nilai ini SIMULASI yang diungkap di sini dan di laporan-beda; §8A tetap "tidak tercatat" karena durasi asli tidak terukur dan hidup di data IX2 situs (lihat INSPEKSI TERMINAL di prompt final).
- Pada beberapa screenshot belakangan, logo dan gambar hero dilaporkan gagal dimuat, meskipun panel demo dan teks tetap terlihat — di build, logo dan gambar diganti placeholder netral berupa teks "VergeCloud Two" dan panel demo, tanpa gambar.
- "Request Demo", "Request demo", dan "Get in touch" tidak berfungsi di build (data-dead); tidak ada formulir demo yang dibangun.
- Bagian-bagian dibangun statis saat scroll (tanpa reveal) — keadaan awal scroll-reveal `translate3d(0, 24px, 0)` memang terkonfirmasi di 6 atribut `style=` inline situs (lihat INSPEKSI TERMINAL), tetapi durasi reveal-nya tidak ada di CSS, jadi tidak ada gerakan reveal yang direplika.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie dan tidak ada pop-up yang muncul selama observasi.
- Teks panel demo selengkapnya, verbatim, sesuai perubahan keadaan yang teramati: "Upload a Document", "Drop files to upload", "or browse files", "Waiting for file...", "Analyzing Invoice...", "Select invoice to Upload", "Downloads", "F-2025-0172.pdf", "F-2025-0171.pdf", "F-2025-0170.pdf", "Upload", "Analyze", "Verification", "Analyzing...".
- Nilai 0.8s (800 ms) di CSS situs hanya milik spinner lightbox Webflow (`.w-lightbox-spinner`), BUKAN spinner demo — jangan dipakai untuk §8A #2 (lihat INSPEKSI TERMINAL di prompt final).
- Nilai 200 ms (`.navbar-link`, opacity) di CSS adalah transisi hover generik Webflow; observasi mencatat TIDAK ADA perubahan terlihat pada hover nav, jadi nilai itu tidak dimasukkan ke §8A — hanya tercatat di section INSPEKSI TERMINAL.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://vergecloudtwo.example — dicek terminal 27 Nov 2026, homepage 31.788 byte, HTTP 200, platform Webflow. File CSS: `beau-3ea7c0.webflow.shared.dd5c09190.css` (193.673 karakter); blok `<style>` inline 91 karakter (kosong/tidak berisi aturan).
- Durasi (token mentah → ms) dari webflow.css:
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi hover generik Webflow (39×): `.navbar-link` (opacity), `.dropdown-toggle`, `.button`, `.dropdown-link`, `.dropdown-cta`, `.footer-menu-link`, `.white-link`, `.social-link`, `.play-video`, `.tab-link`, `.slider-button`, `.form-input`, `.app-store-button`, `.accordion-item`, `.remove-button`, `.open-search-modal`, `.heading-h5.link`, dsb. | **200 ms** (`.2s`) | — | webflow.css |
  | `.1s` (2×) | **100 ms** | — | webflow.css |
  | `.3s` (1×) | **300 ms** | — | webflow.css |
  | `.w-lightbox-spinner` — spinner lightbox Webflow, BUKAN spinner demo | **800 ms** (`.8s`), linear, infinite, keyframes `spin` | **linear** | webflow.css |
  | Keyframes | hanya `spin` (satu-satunya) | — | webflow.css |
  | Easing di file | `linear` ×8, `ease` ×4; tidak ada `cubic-bezier` | — | webflow.css |
- Font: nama typeface situs TIDAK TERTULIS di CSS — semua memakai variabel (`var(--fonts--heading-font)` ×5, `var(--fonts--badge-font)` ×2, `var(--fonts--body-font)` ×1); sisanya fallback generik (`sans-serif` ×3, `monospace` ×1, `serif` ×1, `Arial`/`Helvetica Neue`/`Helvetica`/`Ubuntu`/`Segoe UI`/`Verdana` ×1, `Geist` ×1 dari reset Webflow, `webflow-icons` ×1). Jadi nama typeface situs: tidak tercatat (hanya dari variabel CSS).
- Warna (token hex, 40 unik, 234 total — terbanyak): `#fff` ×27, `#3898ec` ×27 (biru default Webflow), `#ddd` ×26, `#fafafa` ×22, `#999` ×21, `#e6e6e6` ×17, `#0000000f` ×16, `#000` ×8, `#222` ×6, `#ccc` ×5, `#75869600` ×5, `#333` ×4, `#0000001a` ×4, `#ffdede` ×4 (pink lembut — panel hero), `#c8c8c8` ×3, `#0000004d` ×3, `#666` ×3, `#f5f5f5` ×3, `#5d6c7b` ×2, `#0082f3` ×2, `#f6f4f1` ×2, `#ffffff26` ×2, `#ff8308` ×2, `#ff5043` ×2 (merah-oranye tombol gradasi), `#392bd5` ×2 (ungu tombol gradasi), `#e8e6e3` ×2, `#ff0` ×1, `#aaadb0` ×1, `#e2e2e2` ×1, `#eee` ×1, `#f3f3f3` ×1, `#ea384c` ×1, `#758696` ×1, `#000000e6` ×1, `#2895f7` ×1, `#ffffffd6` ×1, `#00000080` ×1, `#38dd2f` ×1, `#ffc31e` ×1, `#000000d9` ×1.
- Breakpoint: `767px` ×6, `479px` ×6, `991px` ×4, `768px` ×1 (breakpoint standar Webflow).
- Radius: `var(--gaps-radius--default-border-radius)` ×67 (nilainya di variabel — tidak tertulis di file ini), `3px` ×21, `50%` ×16, `0` ×7, `4px` ×6, `200px` ×4, `2px` ×3, `6px` ×2, `var(--gaps-radius--bento-gap)` ×2, `100%` ×1, `800px` ×1, `100px` ×1.
- Ukuran teks: `14px` ×34, `16px` ×7, `20px` ×7, `17px` ×6, `18px` ×4, `33px` ×4, `24px` ×3, `40px` ×3, `28px` ×3, `38px` ×2, `32px` ×2, `12px` ×2, `56px` ×2, `2em` ×1, `80%` ×1, `75%` ×1, `1em` ×1, `10px` ×1, `15px` ×1, `79px` ×1.
- H1 / container / grid: `h1 { margin-top: 20px; font-size: 38px; line-height: 44px; }` (dan varian `margin-top: 0; font-weight: 700`); `.heading-h1 { font-family: var(--fonts--heading-font); font-size: 56px; font-weight: 500; line-height: 1.1em; letter-spacing: -.02em; }` (→ `40px` di breakpoint); `.heading-h1.marquee-text` / `.long-text` `33px`; `.w-container { max-width: 940px; margin: auto; }`, `.w-row`, `.w-col` (1–12, 8.33333% per kolom).
- Inline style: 6 atribut `style="..."`, semuanya keadaan awal scroll-reveal Webflow: `transform: translate3d(0, 24px, 0) scale3d(1,1,1) …` (elemen mulai 24px di bawah posisi akhir) — TANPA durasi; durasinya hidup di data interaksi Webflow (file JS), bukan di CSS. Homepage memakai banyak `data-w-id` (interaksi Webflow/IX2) — durasi interaksi tersebut tidak ada di CSS.
- Kaitan dengan §8A (383: 1/5):
  - §8A #1 panel demo hero bersiklus otomatis: TIDAK ADA pewaktuan di CSS maupun di HTML homepage (tidak ada `w-slider`/`w-tabs`/`autoplay`/`setInterval` di HTML; siklus digerakkan data IX2 di `webflow.js`, yang tidak termasuk metode inspeksi terminal ini) → durasi loop maupun per-state tetap "tidak tercatat".
  - §8A #2 spinner biru di demo: satu-satunya `spin` di CSS adalah `.w-lightbox-spinner` (`.8s` = 800 ms, linear, infinite) — itu spinner lightbox, BUKAN spinner demo → tidak ada nilai yang cocok; tetap "tidak tercatat".
  - §8A #3 hover nav (tidak ada perubahan terlihat): `.navbar-link` punya `transition: opacity .2s` (200 ms) — kandidat transisi hover, tetapi observasi mencatat TIDAK ADA perubahan terlihat, jadi jangan tetapkan sebagai durasi §8A. Nilai 200 ms hanya tercatat di sini.
  - §8A #4 klik Pricing (lompat instan ke `#pricing`): tidak ada durasi scroll di CSS → tetap "tidak tercatat" (lompatan instan konsisten dengan tidak adanya transisi scroll).
  - §8A #5 scroll (section muncul): keadaan awal `translate3d(0, 24px, 0)` terkonfirmasi di 6 atribut `style=` inline, tetapi durasi reveal-nya tidak ada di CSS → tetap "tidak tercatat".
  - Nilai `.2s` (200 ms) adalah transisi hover generik Webflow (39×) — sah dicatat sebagai nilai CSS, tetapi tidak terikat ke satu animasi §8A yang terverifikasi.

---

## GENERATION PROMPT

Bangun replika 1:1 situs VergeCloud Two sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan header ("VergeCloud Two", "Home", "Pricing", tombol pil hitam "Request Demo"), hero ("Make Every Client Document a Data Asset" + paragraf + panel demo produk di latar pink lembut yang bersiklus otomatis melalui keadaan "Upload a Document" / "Waiting for file...", pemilih file "Select invoice to Upload" / "Downloads" / "F-2025-0172.pdf" terpilih, lalu "Analyzing Invoice..." dengan spinner — tiap keadaan 4 detik, spinner 1 detik per putaran, KEDUANYA nilai simulasi yang diungkap, §8A tetap "tidak tercatat"), kartu fitur, bagian "Here's how VergeCloud Two works" / "It's as easy as pie" (Step 1–3), grid manfaat (termasuk "Reduce cycles by 75%" dua kali, apa adanya), bagian pricing "#pricing" ("Basic" "from $289/month", "Enterprise" "custom pricing", masing-masing tombol "Get in touch"), bagian penutup hitam "Automate your" / "client-facing workflows" + "Request demo", dan footer dengan kontak lengkap. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Klik "Pricing" melompat instan ke bagian pricing (anchor). Bagian-bagian statis saat scroll (tanpa reveal). "Request Demo", "Request demo", dan "Get in touch" tidak berfungsi (data-dead). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
