# Laporan Beda — BriefcaseOps Two

- **URL:** https://briefcaseopstwo.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-31-godly (laporan-inspeksi-batch-31.md) + replika-briefcaseops-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://briefcaseopstwo.example) sebagai view utama: header (logo "BriefcaseOps Two" + mark tiga lobus + "Solutions" + "Pricing" + "Blog" + "Trust" + "Log in"; bar sticky dengan "Create account" dan "Book a demo" muncul saat scroll), hero ("Company Brain: Everything Your Company Knows" + sub-copy + "Create account" / "Book a demo" + panel gelap "Search" + "Your knowledge, always connected"), "Trusted by teams at" (baris logo), "Why BriefcaseOps Two" (3 kartu), tile "MCP — now live" (border oranye), "AI answers that are wrong are worse than no answer", grid logo tool (nama/ikon tool seperti tercatat, termasuk duplikat), "SOC 2 Type II", "How BriefcaseOps Two works" (01 Connect / 02 Ask / 03 Trust), testimoni Jonas, "Get started in minutes", FAQ (6 pertanyaan, jawaban tertutup), dan footer (Briefcase Labs ApS + 4 kolom link + "© 2026 BriefcaseOps Two" + "Made in Harbortown, Denmark").
- Build juga mereplika HALAMAN KEDUA "Pricing" (https://briefcaseopstwo.example) sebagai view terpisah dalam satu file: heading "Pricing", intro, kartu "Pro" ("$15/seat/mo") dan kartu "Enterprise" ("Custom pricing") + footer yang sama.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Logo "BriefcaseOps Two" + mark tiga lobus | Logo dengan mark tiga lobus | Wordmark teks "BriefcaseOps Two" + tiga bentuk lobus CSS sederhana | Tanpa aset eksternal; tidak ada logo yang dikarang. |
| 2 | Baris logo "Trusted by teams at" | Logo hanya gambar, tidak ada nama brand sebagai teks | Panel deskriptif "[logo]" berulang, tanpa nama brand | Tidak ada nama brand yang dikarang. |
| 3 | Grafik spiral/lingkaran konsentris pucat | Grafik besar di belakang area hero bawah, statis di screenshot | Lingkaran konsentris CSS pucat di belakang area hero bawah | Tidak ada gerakan yang dikarang; gerakan BELUM TERAMATI. |
| 4 | Animasi hero | Teks hero dan panel search mulai blur lalu menajam jadi fokus saat load | Blur-to-sharp fade-in saat load (blur awal lalu fokus) | Perilaku direplikasi; kecepatan animasi adalah implementasi, bukan durasi teramati. |
| 5 | Tile "MCP" | Tile live berputar melalui state highlight; hanya tile MCP ber-border oranye | Tile MCP ber-border oranye dengan state highlight yang berputar berkala | Perilaku direplikasi; urutan/kecepatan state adalah implementasi. |
| 6 | FAQ | 6 pertanyaan; jawaban tertutup by design | 6 pertanyaan ditampilkan; tombolnya data-dead, jawaban tidak ditampilkan | Jawaban tidak dikarang. |
| 7 | Dropdown "Solutions" | Tombol dropdown; isinya BELUM TERAMATI | Tombol "Solutions" data-dead, isi tidak ditampilkan | Isi dropdown tidak dikarang. |
| 8 | Testimoni | "Jonas" / "Head of Engineering" (nama belakang tidak tampil) | "Jonas" / "Head of Engineering" | Nama belakang tidak ditambah. |
| 9 | Grid logo tool | Grid nama/ikon tool seperti tercatat, termasuk nama yang muncul 2× | Seluruh nama dirender sebagai chip, termasuk semua duplikat (nama disimpan dalam array JS di file yang sama) | Tidak dideduplikasi; tidak ada tool yang ditambah. |
| 10 | Tombol chat ChatBubble | Tombol hitam bundar di kanan bawah sepanjang halaman | Tombol hitam bundar di kanan bawah, data-dead | Efek klik BELUM TERAMATI. |
| 11 | Warna | Latar putih, teks hampir hitam, sub-copy abu-abu, panel gelap, panel abu pucat, tile aksen oranye, tombol pill hitam | Nama warna CSS deskriptif saja (white, black, grey, dimgrey, lightgrey, orange, darkgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 12 | Harga | Homepage: tidak ada harga. Pricing: Pro "$15/seat/mo", Enterprise "Custom pricing" | Semua harga ditampilkan persis di tempatnya | Tidak ada harga yang diubah atau ditambah. |
| 13 | Judul tab | Homepage "Company Brain: Everything Your Company Knows \| BriefcaseOps Two"; Pricing "Pricing \| BriefcaseOps Two" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi dropdown "Solutions" — BELUM TERAMATI.
- TIDAK ADA jawaban FAQ — tertutup by design, tidak tercatat.
- TIDAK ADA efek klik "Create account", "Book a demo", "Log in", "Read our security practices", "Open the Trust Center", tombol chat ChatBubble, dan semua link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA isi halaman "Blog", "Trust", dan halaman-halaman footer — tidak dibuka saat observasi.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
