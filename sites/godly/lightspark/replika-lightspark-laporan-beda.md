# Laporan Perbedaan — Mintline Works

- **URL:** https://mintlineworks.example
- **JENIS SITUS:** Company profile / landing page (Fintech — infrastruktur pembayaran, homepage panjang + halaman Agent Accounts)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header | Logo putih mirip asterisk (gambar), tanpa wordmark teks | Logo ditampilkan sebagai karakter asterisk "✳" yang bisa diklik kembali ke homepage | Tidak bisa diperbaiki — logo asli berupa gambar | Low |
| 2 | Homepage | Hero | Label samar "Deposit", "Agent checkout", "Issue a card" — pucat dan sulit dibaca dengan latar gelap | Label ditampilkan sebagai teks kecil abu gelap di bawah tombol hero | Tidak perlu diperbaiki | Low |
| 3 | Homepage | Banner cookie | Kotak kanan bawah dengan teks verbatim + tombol "Got it" dan "Manage"; ada di hero dan seksi tengah, tidak terlihat di screenshot footer | Banner ditampilkan fixed kanan bawah di kedua view (homepage dan Agent Accounts), termasuk saat footer terlihat; tombol data-dead | Perbedaan kecil — di situs asli banner tidak terlihat di screenshot footer; tidak bisa dipastikan apakah banner hilang di footer atau hanya tidak tertangkap screenshot | Low |
| 4 | Homepage | Kartu produk | Citra lanskap bernada hangat yang lembut dan blur di kartu produk (oranye, hijau, kuning) | Kartu hanya berisi teks (nomor, judul, body); citra tidak dirender | Tidak bisa diperbaiki — aset gambar asli tidak tersedia dan sangat blur di capture | Low |
| 5 | Homepage | "Built for everyone" | Baris creators terpotong di tepi kanan ("Luca €730…" fragmen terakhir yang terbaca) | Hanya fragmen "Luca €730…" yang ditampilkan, dengan penanda terpotong | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 6 | Homepage | Footer | Baris legal terpotong: "© 2022–2026 Mintline Works Group, Inc. Mintline Works is a financial technology company. Mintline Works and its…" | Baris legal ditulis persis sampai titik terpotong, dengan penanda "[terpotong di sini — akhirannya BELUM TERAMATI]" | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 7 | Homepage | Animasi | Tidak ada animasi yang terkonfirmasi jelas bergerak; label samar hero tidak terlihat berubah antara kedua load | Tidak ada animasi yang diimplementasikan; seksi tampil statis | Tidak perlu diperbaiki — tidak ada gerakan yang terverifikasi untuk ditiru | Low |
| 8 | Homepage + Agent Accounts | Header / tombol / link | Efek klik dropdown "What we do" / "Who we serve" / "About us", "View docs", "Log in", "Contact", "Book a demo", "Try playground", "Get started today", "Talk with sales", "Got it", "Manage", link footer: BELUM TERAMATI | Semua dibuat data-dead, kecuali kartu "01 Agent accounts" dan link footer "Agent accounts" yang mengganti view ke Agent Accounts, dan klik logo kembali ke homepage | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 9 | Homepage | Dropdown header | Isi dropdown "What we do", "Who we serve", "About us" BELUM TERAMATI | Hanya label dropdown di nav; isi tidak dikarang | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 10 | Agent Accounts | Heading | Sub-copy terpotong: "Accounts for every agent. Each can hold cards, a real balance, under your brand, with enforceable li…" | Sub-copy ditulis persis sampai titik terpotong, dengan penanda BELUM TERAMATI | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 11 | Agent Accounts | Mockup chat | Mockup chat untuk Muse, Grit Bot, Instinct, dot dengan tampilan chat asli | Mockup dibuat sebagai kartu teks dengan isi verbatim dan opsi sebagai pill | Tidak bisa diperbaiki — tampilan chat asli berupa gambar/mockup | Low |
| 12 | Agent Accounts | Diagram | Diagram visual dengan label-label, daftar rail, stablecoin, dan BTC | Label ditampilkan sebagai pill teks yang dikelompokkan (label diagram, Banks and local rails, Stablecoins on any chain, Native BTC) | Tidak bisa diperbaiki — diagram asli berupa visual | Low |
| 13 | Agent Accounts | Mockup saldo | Mockup saldo "You have $1,250.00. Here’s where things stand." / "Muse balance Balance $1,250.00 Available to spend" | Mockup dibuat sebagai kartu teks dengan isi verbatim | Tidak bisa diperbaiki — mockup asli berupa visual | Low |
| 14 | Semua | Warna & tipografi | Latar hitam, teks putih, teks sekunder abu pucat; nama font tidak dipublikasikan | Warna memakai nama warna CSS generik (black, white, lightgrey, dimgrey); font generik sans-serif | Tidak perlu diperbaiki — tidak ada hex atau nama font yang dikarang | Low |
| 15 | Semua | Responsif | Observasi hanya di satu ukuran desktop | Build dibuat untuk lebar desktop; perilaku tablet/mobile tidak ditiru | Tidak bisa diperbaiki tanpa observasi ulang | Low |
