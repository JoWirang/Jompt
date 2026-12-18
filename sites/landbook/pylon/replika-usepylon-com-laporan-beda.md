# LAPORAN BEDA — REPLIKA vs SITUS ASLI: Traceline Digital (tracelinedigital.example)

- Nomor gabungan: 288 — Batch 18 DPS (Landbook)
- URL asli: https://tracelinedigital.example
- Halaman kedua: Pricing (https://tracelinedigital.example)

| No. | Item | Situs asli (laporan) | Replika (build) | Keterangan |
| 1 | Load fade-in hero | Saat reload, hero tampil kosong/putih dulu, lalu konten fade in | Fade-in diterapkan via CSS/JS pada load | Durasi asli "tidak tercatat"; durasi fade di build adalah placeholder implementasi |
| 2 | Scroll fade/slide-in | Section, kartu, dan grid integrasi fade/slide in saat masuk viewport | Diterapkan via IntersectionObserver + kelas CSS | Durasi dan jarak geser asli "tidak tercatat"; nilai di build adalah placeholder implementasi |
| 3 | Hover tab "Intake" | Hover 2× — tidak ada perubahan terlihat; "Set up" tetap terpilih | Tab selain "Set up" inert (tidak berpindah panel) | Sesuai observasi: perlu klik untuk berganti tab; perilaku klik tidak teramati |
| 4 | Logo/integration marquee | Logo statis; tidak ada marquee auto-scroll | Logo dan grid integrasi statis | Sesuai observasi |
| 5 | Hover hero CTA/form | Tidak diuji selain hover navigasi; tidak ada efek tercatat | Tidak ada efek hover khusus pada form hero | Sesuai observasi |
| 6 | Grid integrasi | Grid sangat panjang, nama berulang seperti di halaman | Urutan lengkap nama direproduksi termasuk pengulangan | Logo asli diganti tile teks berlabel (placeholder) |
| 7 | Form email hero | Kolom "What's your work email?" + "Book a demo" | Kolom dan tombol tampil; tombol tidak berfungsi mengirim | Perilaku kirim tidak teramati |
| 8 | Banner cookie (halaman Pricing) | Muncul kanan bawah di halaman Pricing, teks lengkap + tombol "Reject" / "Accept" | TIDAK direplika di build; teks hanya di spesifikasi §12 | Aturan: banner persetujuan tidak pernah direplika |
| 9 | Teks AI credits | Terpotong di halaman ("automated resolution, l…", "or buy credits as you…") | Tetap terpotong di titik yang sama | Lanjutan tidak dikarang |
| 10 | Tabel "Features by tier" | Tabel perbandingan Included/—/"Credits required" yang panjang, tidak direproduksi penuh di laporan | Hanya nama 17 grup yang ditampilkan sebagai daftar | Isi sel tabel tidak tercatat di laporan |
| 11 | Panel tab kanal | Tab "Inbox", "Slack", "Email", "Chat", "Phone" tidak diklik | Tombol tab inert | Isi panel tidak teramati |
| 12 | Warna | Putih, hitam, latar hero berbelang ungu muda / biru pucat, aksen ungu/violet, bintang hijau | Diterapkan dengan nama warna CSS (tanpa kode warna) | Tidak ada kode warna yang dipublikasikan situs |
| 13 | Tipografi | Sans-serif polos; heading besar tebal; label kecil kapital | Keluarga generik sans-serif | Tidak ada nama font yang tercatat |
| 14 | Gambar/foto | Logo perusahaan, latar hero berbelang | Semua diganti placeholder berlabel | Tidak ada aset eksternal |
