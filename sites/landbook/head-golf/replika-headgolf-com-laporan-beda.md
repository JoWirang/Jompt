# Laporan Beda — Loom & Field 83 (replika vs situs asli)

- **URL:** https://loomfield83.example
- **JENIS SITUS:** Toko online pakaian Loom & Field 83 — Loom & Field 83
- **Tanggal observasi:** 27 Nov 2026, Env 1
- **Sumber:** laporan inspeksi DPS batch 22 (laporan-inspeksi-batch-22-dps.md) — bagian No. 307 — + replika-headgolf-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About Us dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero slideshow | Slide 1 → slide 2 berganti isi dan foto saat klik "Go to slide 2"; penanda "1 / 2" menjadi "2 / 2" | Slide berganti saat klik "Go to slide 2" / "Go to slide 1"; penanda ikut berubah; pergantian tanpa gerakan slide/fade yang dideskripsikan (durasi asli "tidak tercatat") | Tidak perlu diperbaiki | Low |
| 2 | Homepage | Hero slideshow | Kontrol "Pause slideshow" ada; perubahan slide otomatis tidak terlihat selama observasi | Tombol "Pause slideshow" tampil tetapi inert (tidak ada auto-advance yang terverifikasi) | Uji interval auto-advance pada situs asli bila teramati; sampai saat itu biarkan inert | Low |
| 3 | Homepage | Hero | Foto hero (pria berbaju hijau mengayunkan stik Loom & Field 83 dengan latar langit cerah) | Panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 4 | Homepage | Mega-menu MEN | Panel putih lebar penuh terbuka seketika saat hover "MEN" | Menu terbuka saat hover (CSS, tanpa gerakan) | Tidak perlu diperbaiki | Low |
| 5 | Homepage | Baris produk | Empat kartu "Signature Polo" dengan harga terpotong di teks halaman ("$119.00 USD" / "$109.00 USD" ×3) | Empat kartu "Signature Polo" dengan harga yang sama, ditandai terpotong; lanjutannya tidak dilengkapi | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 6 | Homepage | Dialog newsletter | Dialog "JOIN THE LIST" muncul di kanan bawah pada load pertama, ditutup dengan Close control | Dialog TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — dialog pop-up tidak pernah direplika di build | Low |
| 7 | Homepage | SHOP THE COLLECTION | Judul "SHOP THE COLLECTION" terpotong di teks halaman | Judul tampil terpotong di titik yang sama | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 8 | About Us | Paragraf 2 | Paragraf "Designed for both the course and beyond…" tercatat DUA KALI di teks aksesibilitas halaman (duplikasi data halaman) | Paragraf tampil SATU kali di build | Tidak perlu diperbaiki — duplikasi hanya dicatat di §12 spesifikasi | Low |
| 9 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih abu-abu sangat pucat, hitam, merah tua — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 10 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 11 | Semua | Animasi | 1 animasi terverifikasi (pergantian slide hero saat klik); 5 BELUM TERAMATI | Pergantian slide berfungsi saat klik; sisanya statis tanpa gerakan | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar pengumuman merah: "BLACK Loom & Field 83 ONLY" — "50% OFF SELECT STYLES" — "30% OFF EVERYTHING ELSE" — "ENDS Loom & Field 83 11:59 PM PT" — "Close".
- Header: "MEN" "WOMEN" "JOURNEY" "FABRICS" "BLACK Loom & Field 83" (merah), logo tengah "HEAD", kanan "ACCOUNT" "SEARCH" "CART (0)".
- Hero slide 1: "BLACK Loom & Field 83" — "UP TO 50% OFF" — "50% OFF SELECT STYLES 30% OFF EVERYTHING ELSE" — "SHOP BLACK Loom & Field 83" — "ENDS Loom & Field 83 AT 11:59 PM PT".
- Hero slide 2: "BLACK Loom & Field 83 ONLY" — "50% OFF SELECT STYLES 30% OFF EVERYTHING ELSE" — "NO CODE NEEDED" — "FREE GIFT WITH PURCHASE" — "FREE SOCKS WITH $150+ FREE CAP WITH $250+ FREE POLO WITH $300+ *While supplies last" — "SHOP BLACK Loom & Field 83".
- Mega-menu MEN: "SHOP MEN" "SHOP BY CATEGORY" "MORE TO EXPLORE" + daftar tautan lengkap.
- "SHOP BY CATEGORY" — "MEN" "WOMEN" "ACCESSORIES".
- "SHOP THE LOOK" — "The Full Fit" — "A refined take on athleticism, featuring our best-selling polo and pants in Midnight, Olive and Glacier."
- "FIT FOR THE COURSE AND BEYOND" — "OUR FABRICS" — "Lightweight fabrics, a refined fit, and versatile styling designed to move with you, on and off the course." — "SHOP OUR FABRICS".
- "EXPLORE THE JOURNEY" — "THE Loom & Field 83 JOURNEY" — "OUR FABRICS".
- Footer "JOIN THE LIST": "Join the list to get 15% off your first order" / "Email Address" / "SUBSCRIBE" / "By subscribing you agree to Loom & Field 83's Privacy Policy and Terms of Service apply." / "Loom & Field 83 is under license by Hele Management LLC" — "© Loom & Field 83. All rights reserved 2025".
- Halaman kedua About Us: keempat paragraf verbatim ("ABOUT US" — "Loom & Field 83").
- Tidak ada cookie banner, tidak ada login gate, tidak ada age gate — tidak ada yang ditambahkan di build.
- Hover kartu produk "Signature Polo" tidak menimbulkan perubahan — di build kartu statis.
- Tidak ada scroll fade/reveal — build statis saat scroll.
