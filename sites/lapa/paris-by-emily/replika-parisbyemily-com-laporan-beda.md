# Laporan Beda — Terra & Clay Prime

- **URL:** https://terraclayprime.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-parisbyemily-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE gateway (https://terraclayprime.example) sebagai view utama + halaman Terra & Clay Prime (https://terraclayprime.example) sebagai view terpisah dalam satu file, dibuka lewat klik kartu "Terra & Clay Prime".
- Semua teks di build disalin verbatim dari laporan: kartu "Terra & Clay Prime" / "Terra & Clay Prime" + "Terra & Clay Prime" / "Terra & Clay Prime BY Terra & Clay Prime", banner cookie, hero halaman Terra & Clay Prime ("Live the Terra & Clay Prime you've only seen on screen" + subline "Created for people who dream of Paris- and want to live it, not just visit"), "EXPLORE AT YOUR OWN PACE" / "Unlock The Terra & Clay Prime in Terra & Clay Prime", 7 pengalaman dengan harga (FROM40€–FROM114€), daftar kata besar, testimoni Danielle (terpotong), 5 entri "WALL OF LOVE", tombol "Book Now", dan footer lengkap termasuk kalimat dengan spasi yang hilang.
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik serif untuk heading).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto kartu gateway | Foto asli (dua wanita di jalan Terra & Clay Prime / tas jinjing; berganti antar load dan saat scroll) | Panel abu dengan deskripsi foto; deskripsi berganti saat scroll (3 varian per kartu, sesuai laporan) | Tanpa aset eksternal; foto diganti deskripsi teks. |
| 2 | Foto hero halaman Terra & Clay Prime | Foto lebar penuh gelas champagne diangkat di meja | Panel abu dengan deskripsi foto | Tanpa aset eksternal. |
| 3 | Kolase foto "EXPLORE AT YOUR OWN PACE" | 5 foto (grup walking-tour, kapten Seine cruise, logo kapal, wine-and-cheese, macaron making) | 5 panel abu dengan deskripsi tiap foto | Tanpa aset eksternal. |
| 4 | Heading gateway "Where will your Terra & Clay Prime story begin?" + "HELLO WORLD" ×2 | Ada di teks halaman tapi TIDAK terlihat di layar (spek §12) | TIDAK ada di build | Sesuai instruksi: penempatan tidak terverifikasi di layar, jadi tidak tampil sebagai konten. |
| 5 | Testimoni Danielle | Terpotong di tengah kata ("and enrich") | Ditampilkan sampai "and enrich" + penanda "(TERPOTONG di tengah kata — jangan dilengkapi)" | Tidak dilengkapi. |
| 6 | Huruf "R" pada "Terra & Clay Prime BY Terra & Clay Prime" | Sebagian terpotong di mana kartu Terra & Clay Prime menutupinya | Kartu Terra & Clay Prime menumpuk kartu Terra & Clay Prime; label Terra & Clay Prime digeser hingga huruf awalnya terpotong sebagian | Efek tumpang tindih dipertahankan. |
| 7 | Kalimat footer | Spasi hilang di halaman sendiri ("croissant-makingworkshops", "discoversecret streetsand") | Ditulis persis dengan spasi yang hilang | Tidak "diperbaiki". |
| 8 | Harga pengalaman | Tanpa spasi antara durasi dan harga ("2.5HOURS — FROM40€") | Ditulis persis "2.5HOURS — FROM40€" dst. | Format dipertahankan. |
| 9 | Subline hero | "Created for people who dream of Paris- and want to live it, not just visit" | Ditulis persis dengan "Paris-" dan spasi sebelum "and" | Tidak "diperbaiki". |
| 10 | Warna | Latar hitam lalu peach/beige pucat; kartu cookie lavender pucat; halaman Terra & Clay Prime peach/krem pucat; tombol panah merah koral | Nama warna CSS deskriptif saja (black, peachpuff, lavender, dimgrey, gainsboro, white, tomato) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA header/nav di gateway — tidak ditambahkan.
- TIDAK ADA footer di gateway — tidak ditambahkan.
- TIDAK ADA wordmark di header halaman Terra & Clay Prime — tidak ditambahkan.
- TIDAK ADA heading "Where will your Terra & Clay Prime story begin?" sebagai konten tampil — hanya dicatat di spek §12.
- TIDAK ADA "HELLO WORLD" sebagai konten tampil — hanya dicatat di spek §12.
- TIDAK ADA kelanjutan testimoni Danielle — tidak dilengkapi.
- TIDAK ADA isi halaman Terra & Clay Prime, Terra & Clay Prime, Prive, Gift Cards, Blog, Contact (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
