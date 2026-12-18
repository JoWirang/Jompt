# Laporan Beda — BriefcaseOps 66

- **URL:** https://briefcaseops66.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-31-godly (laporan-inspeksi-batch-31.md) + replika-auxia-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://briefcaseops66.example) sebagai view utama: bar pengumuman ("BriefcaseOps 66 Launches Agent Studio →"), header (wordmark "BriefcaseOps 66" + mark petir + nav "Products / About / Documentation / Blog / 日本語" + tombol hitam "Request a demo"), hero ("The Agentic Marketing Platform" + sub-copy + tombol "Request a demo" + panel demo), "Trusted by the world's best brands" (baris logo), "The Agent Studio" (4 kartu: Build / Deploy / Optimize / Govern), "Why teams choose BriefcaseOps 66" (3 proof point), "Built for every team" (3 kartu), statistik (counter live), "What our customers say" (carousel 4 kutipan), CTA penutup, dan footer ("© 2026 BriefcaseOps 66. ALL RIGHTS RESERVED." + kolom link + "hello@briefcaseops66.example").
- Build juga mereplika HALAMAN KEDUA "About Us" (https://briefcaseops66.example) sebagai view terpisah dalam satu file: hero hitam ("The intelligence behind every customer interaction"), statistik (counter live), "POWERING JOURNEYS THAT DRIVE RESULTS" + body, "OUR VALUES" (5 values), "OUR TEAM" (tombol "See open roles"), dan footer yang sama.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Panel demo hero ("ASK AGENT" / "AI DECISIONING") | Panel ada tapi blur/abu-abu di load pertama (hanya persona pertama berteks gelap); di reload area kosong krem pucat lalu fade in, kartu "ASK AGENT" masih blur; teks panel hanya dari ekstraksi teks halaman | Panel gelap ditampilkan sebagai panel blur (blok-blok abu-abu buram, tanpa teks yang terbaca); teks panel TIDAK dirender sebagai teks visual | Sesuai aturan: teks yang hanya dari ekstraksi (penempatan di layar tidak terverifikasi) masuk §12 saja, bukan build visual. |
| 2 | Counter statistik | Nilai berubah tiap capture: homepage 198 billion / 200 billion, 69M+, 99; About capture 185B, 64M+, 92; ekstraksi teks About 198 B, 69 M+, 99; body copy "over 100 billion" | Homepage: counter menghitung naik 198 → 200 billion saat masuk viewport; "69M+" dan "99" statis. About: counter menghitung naik 185 → 198 billion (nilai ekstraksi teks sebagai akhir); "64M+" dan "92" statis. Body copy "over 100 billion" ditampilkan persis di tempatnya | Semua nilai capture dicatat di spek sebagai keadaan berbeda; animasi count-up adalah yang teramati; kecepatan animasi adalah implementasi, bukan durasi teramati. |
| 3 | Label statistik blur | Label "Automated decisions" tampak blur/abu-abu di tengah scroll di satu capture, angka tajam | Label ditampilkan terbaca (tidak di-blur) | Label terbaca di ekstraksi teks; keadaan blur tengah-scroll adalah keadaan transien, dicatat di spek §12. |
| 4 | Baris logo "Trusted by the world's best brands" | Logo hanya gambar — tidak ada nama brand sebagai teks | Baris placeholder logo (kotak abu-abu berlabel "[logo]") tanpa nama brand | Tidak ada nama brand yang dikarang. |
| 5 | Kutipan customer | Hanya role singkat, tanpa nama lengkap atau nama perusahaan | 4 kutipan + role singkat persis seperti di spek | Tidak ada nama yang ditambah. |
| 6 | Warna | Latar krem pucat, teks hampir hitam, angka dan aksen biru terang, label kapital gaya typewriter, panel gelap, tombol hitam | Nama warna CSS deskriptif saja (beige, black, white, dimgrey, lightgrey, dodgerblue, darkslategrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 7 | Harga | Tidak ada harga di mana pun di homepage | Tidak ada harga di build | — |
| 8 | Judul tab | Homepage "BriefcaseOps 66 \| The Agentic Marketing Platform"; About "About BriefcaseOps 66 \| AI-Native Customer Interaction Platform" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |
| 9 | Klik yang belum teramati | "Request a demo", bar pengumuman, "Products", "Documentation", "Blog", "日本語", "See open roles", link footer, "Run agent" | Semua dibuat data-dead | Efek klik tidak ditebak. |
| 10 | Carousel customer-story | Kartu scroll horizontal sendiri (carousel bergerak) | Carousel auto-scroll dengan 4 kartu; tombol navigasi tidak ada di aslinya dan tidak dibuat | Perilaku auto-scroll adalah yang teramati. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA teks panel demo hero sebagai teks visual — teksnya hanya §12 (lihat No. 1 di atas).
- TIDAK ADA halaman "Products", "Documentation", "Blog", "日本語", "Careers" — tidak dibuka saat observasi (link-nya data-dead).
- TIDAK ADA nama brand di baris logo (hanya gambar di aslinya).
- TIDAK ADA nama lengkap atau nama perusahaan pada kutipan customer.
- TIDAK ADA banner cookie atau popup — tidak ada di aslinya.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
