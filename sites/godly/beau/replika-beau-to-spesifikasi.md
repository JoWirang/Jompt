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
