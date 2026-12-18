# Laporan Beda — Draftline North

- **URL:** https://draftlinenorth.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-griflan-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://draftlinenorth.example) dengan halaman Agency (https://draftlinenorth.example) sebagai view terpisah dalam satu file (navigasi "Agency" berpindah ke view Agency; testimoni, kartu pers, dan footer yang sama menyusul di halaman Agency).
- Semua teks di build disalin verbatim dari laporan: header ("Work (28)" + "Agency" + "Services" + sub-item + "Toggle menu" + "Draftline North" + "Join our workshop" + "Let's Connect"), hero ("Helping our partners build original brands that shine." + kata berputar + "For ambitious brands ready to scale." + "Start a Project" + "Draftline North Play 01:20"), paragraf intro (spasi ganda sebelum "SaaS"), carousel statistik (10 item × 3 pengulangan), "Crafting brands that hit hard." (paragraf terpotong di "From"), "Selected work" (6 kartu + "View All Work"), "We know what we're good at!" ("BRANDING / DIGITAL / MOTION"), "You win. We grin." (8 kartu pers, termasuk typo "drypto winter"), "Recent Clients" (30 nama + caption "Mortage"), "Client Confessions" (11 testimoni), footer (deskripsi + "Let's Connect" + "Partnering with ambitious brands & inspiring people." + "856.816.6159" + "610.952.1398" + "hello@draftlinenorth.example" + "Instagram, Linkedin, X" + "Copyright 2026 Draftline North Design Inc. All Rights Reserved"), halaman Agency ("We measure our excellence by your success." + 2 paragraf body + 5 prinsip + 11 anggota tim + penutup + testimoni + kartu pers + footer).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Gambar proyek (6 kartu "Selected work") | Gambar proyek ilustrasi warna-warni | Panel ber-border berlabel "[gambar proyek — meluncur masuk saat scroll]" | Tanpa aset eksternal; gambar diganti panel deskriptif. |
| 2 | Strip video "Draftline North Play 01:20" | Strip video di bawah hero | Panel merah gelap berlabel "Draftline North Play 01:20 — [strip video, tidak diputar]" | Isi video BELUM TERAMATI; tidak diputar di build. |
| 3 | Ilustrasi tangan mematahkan papan kayu (heading Agency) | Ilustrasi tangan mematahkan papan kayu di antara "excellence" dan "by" | Label "[ilustrasi tangan mematahkan papan kayu]" di antara "excellence" dan "by" | Tanpa aset eksternal; ilustrasi diganti label teks. |
| 4 | Logo kotak merah kecil (ilustrasi tangan) di atas nav kiri | Logo kotak merah kecil (ilustrasi tangan) muncul saat scroll | Kotak merah gelap berlabel "[tangan]" di atas nav kiri | Tanpa aset eksternal; logo diganti label teks. |
| 5 | Dropdown "Services" | Sub-item "Overview, Branding, Digital, Motion, Brand Guide, Labs"; dropdown tidak dibuka saat observasi | Sub-item ditampilkan sebagai daftar kecil di bawah "Services" (selalu terlihat) | Efek buka/tutup dropdown BELUM TERAMATI; di build sub-item ditampilkan terbuka agar isinya tidak hilang. |
| 6 | Kata hero berputar | Kata tengah berputar SaaS / E-Commerce / B2C / B2B dalam frasa "for ___ brands." | Kata berputar tiap 2 detik (JavaScript); frasa "for [kata] brands." | Interval 2 detik adalah implementasi di build, bukan durasi teramati (durasi asli "tidak tercatat"). |
| 7 | Strip statistik bergeser horizontal | Strip bergeser horizontal; 10 item yang sama berulang tiga kali dalam teks halaman | Strip marquee CSS (animasi 40 detik, 10 item diulang 3× dalam satu track) | Kecepatan marquee adalah implementasi di build, bukan durasi teramati. |
| 8 | Intro hitam | Teks samar ("...elping ...rands shine") memudar masuk, lalu hero | Overlay hitam dengan teks samar yang sama, memudar setelah 1,2 detik | Teks samar adalah keadaan tengah animasi, bukan teks final; durasi fade adalah implementasi. |
| 9 | Tombol "Let's Connect" yang lengket | Tombol lengket menutupi carousel statistik di satu posisi scroll | Tombol "Let's Connect" tetap (fixed) di kanan bawah di kedua view + tombol di header dan footer | Posisi fixed adalah aproksimasi perilaku lengket yang teramati. |
| 10 | Semua tombol CTA ("Start a Project", "Request a Proposal", "Learn About Our Agency", "Learn More", "View Our Services", "View All Work", "Join our workshop", "Toggle menu", "Let's Connect", "Work (28)") | Tombol/link ada; efek kliknya BELUM TERAMATI | Ditampilkan sebagai tombol/tautan data-dead | Efek klik BELUM TERAMATI. |
| 11 | Spasi ganda sebelum "SaaS" di paragraf intro | "for  SaaS brands." (spasi ganda verbatim) | "for &nbsp;SaaS brands." — dirender sebagai dua spasi | Spasi ganda dipertahankan lewat entity non-breaking space agar tidak dilipat HTML. |
| 12 | Testimoni + kartu pers di halaman Agency | Testimoni, kartu pers, dan footer yang sama seperti homepage menyusul | 11 testimoni + 8 kartu pers + footer ditampilkan lengkap di view Agency | Sesuai observasi (pengulangan lengkap). |
| 13 | Warna | Latar nyaris hitam, heading serif krem pucat, tombol merah-oranye terang | Nama warna CSS deskriptif saja (black, white, beige, darkred, darkgrey, dimgrey, lightgrey, orangered) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 14 | Harga | TIDAK ADA harga yang ditampilkan di mana pun | Tidak ada harga di build | Sesuai observasi; tidak ada harga yang dikarang. |
| 15 | Kontradiksi | Hugo "7%" (statistik) vs "6–7%" (testimoni); Suzy Welch "within five months" vs "since 5 months of launch"; kata hero berputar mengubah klaim | Kedua sisi dicatat di build (angka 7% di strip statistik, "6–7%" di testimoni Hugo; kedua versi Suzy Welch di strip dan testimoni) dan di spek §12 | Tidak direkonsiliasi. |

## 3. YANG TIDAK DIBUAT (sesuai spek)

- Tidak ada harga di mana pun (tidak terverifikasi / tidak ditampilkan di situs asli).
- Tidak ada banner cookie (tidak ada di situs asli).
- Tidak ada popup (tidak ada di situs asli).
- Tidak ada kelanjutan paragraf "Crafting brands that hit hard." (terpotong di "From").
- Tidak ada halaman "Work (28)" (tidak dibuka saat observasi).
