# Laporan Beda — Clearway Craft

- **URL:** https://clearwaycraft.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-28-awwwards (laporan-inspeksi-batch-28.md) + replika-brand-clearwaycraft-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://clearwaycraft.example) sebagai view utama + halaman Logo (https://clearwaycraft.example) sebagai view terpisah dalam satu file, dibuka lewat tile "Logo".
- Semua teks di build disalin verbatim dari laporan: label vertikal tepi kiri ("Brand Clearway Craft" / "Logo"), hero ("At Clearway Craft, our Brand Clearway Craft help us infuse everything we make with identity." + "From icons to illustration, logos to language, this collection is the foundation for how Clearway Craft looks, feels, and sounds." + "Brand Clearway Craft"), 8 tile kategori (Framework, Voice, Logo, Typography, Iconography, Color, Imagery, Motion), kartu cookie lengkap ("We use cookies to provide, improve, protect and promote our services. …" + "Customize cookies" + "Decline" + "Accept All" + "×"), dan halaman Logo lengkap ("Our logo is the most instantly recognizable symbol of the brand" + "115°" / "65°", "System", "The Clearway Craft logo has two expressions-", "Version A" / "The full logo", "Version B" / "The tab", "TheTab is aplane.", "Planes are at the heart of our visualidentity", elemen interaktif tab, footer link).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Intro load line-drawing | Saat reload hanya outline kotak biru bergaris dan garis grid, tanpa teks; lalu teks muncul | Body mulai dengan class "intro-hidden" (teks/ tile/ kartu cookie opacity 0); JS menghapus class setelah load + 400 ms sehingga teks memudar masuk | Perilaku dipertahankan; durasi fade adalah implementasi (durasi asli tidak tercatat). |
| 2 | Mark kotak terbuka biru | Mark kotak terbuka biru besar di atas hero | SVG outline kotak terbuka (stroke biru) | Tanpa aset eksternal; bentuk mark digambar ulang sebagai outline. |
| 3 | Gambar kecil di tile | Tiap tile punya gambar kecil + label | Label + "[gambar kecil]" di tiap tile | Tanpa aset eksternal; isi gambar tidak teramati detailnya, hanya dideskripsikan sebagai gambar kecil. |
| 4 | Grid garis biru pucat | Grid garis biru pucat tipis di atas putih | repeating-linear-gradient garis lightblue tiap 120 px (horizontal + vertikal) | Tanpa aset eksternal; jarak grid adalah pendekatan visual. |
| 5 | Diagram sudut mark Logo | Diagram mark kotak biru kecil di kanan menampilkan "115°" dan "65°" | Kotak outline biru (tanpa atas) + teks "115°" dan "65°" | Sudut ditampilkan sebagai teks, bukan diagram sudut terukur. |
| 6 | Body "Version A" / "Version B" / "Planes" terpotong | Terpotong di ekstraksi ("It’s the foundational logo…", "word mark s…", "across platforms a…") | Ditampilkan sampai titik potong yang sama + penanda "[terpotong di sini; sisanya tidak terbaca di tampilan]" | Tidak dilengkapi. |
| 7 | "TheTab is aplane." / "visualidentity" | Seperti diekstrak, tanpa spasi | Ditampilkan persis tanpa spasi | Typo/artefak ekstraksi asli dipertahankan, tidak "diperbaiki". |
| 8 | "withidentity." / "loo" | Artefak ekstraksi teks browser dari dua kalimat hero | Tidak ada di build; build memakai wording penuh seperti ditampilkan halaman | Artefak ekstraksi dicatat di spek §12, bukan teks tampil. |
| 9 | Menu ("Partner Info" + "0 Framework" … "7 Motion") | Terdaftar di menu (laporan) | TIDAK ada di build; tombol "Navigation menu" data-dead | Tampilan menu saat terbuka BELUM TERAMATI (preseden menu overlay Aramco batch 27: §12 saja). |
| 10 | Elemen interaktif tab | Label: "An interactive element that showcases how the Clearway Craft tab remains at the center of Clearway Craft ads." | Label yang sama sebagai kotak ber-border, data-dead | Efek interaksinya BELUM TERAMATI — hanya labelnya yang tercatat. |
| 11 | Footer homepage | TIDAK TERCAPAI — tile-tile adalah bagian bawah halaman | Tidak ada footer di view homepage | Tidak ditambahkan. |
| 12 | Warna | Putih; biru kuat; tile navy gelap, kuning, biru pucat/cyan, oranye-merah, hijau limau, oranye, magenta/pink gelap, lavender pucat | Nama warna CSS deskriptif saja (white, lightblue, blue, navy, yellow, orangered, limegreen, orange, magenta, lavender, lightgrey, dimgrey, black) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 13 | Harga | TIDAK ADA harga atau nominal di mana pun | Tidak ada harga di build | Tidak dikarang. |
| 14 | Kartu cookie | Kartu putih kiri bawah + "Customize cookies" + "Decline" + "Accept All" + "×", dibiarkan apa adanya | Kartu yang sama; semua tombol data-dead (tidak ada efek klik) | Efek klik BELUM TERAMATI — tidak dibuat. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi halaman seksi "0 Framework", "1 Voice", "3 Typography", "4 Iconography", "5 Color", "6 Imagery", "7 Motion" — tidak dibuka saat observasi; tile-tile itu data-dead.
- TIDAK ADA tampilan menu terbuka ("Partner Info" + daftar seksi) — hanya tercatat di spek §12; tombol "Navigation menu" data-dead.
- TIDAK ADA efek klik kartu cookie ("Customize cookies", "Decline", "Accept All", "×") dan link footer halaman Logo — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA kelanjutan body "Version A", "Version B", dan "Planes" yang terpotong — tidak dikarang.
- TIDAK ADA footer di view homepage — tidak tercapai di situs asli.
- TIDAK ADA harga, login, form, keranjang, atau checkout — tidak dikarang.
