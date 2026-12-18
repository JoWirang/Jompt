# Laporan Beda — Studio Vesper Digital

- **URL:** https://studiovesperdigital.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md) + replika-kononenkogroup-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://studiovesperdigital.example) sebagai satu halaman panjang: layar loading (angka hitam besar menghitung naik di layar putih, lalu fade in), header (wordmark tiga baris "Studio Vesper Digital / Studio Vesper Digital / Studio Vesper Digital" + "Index, Work, About, Contact"), hero (foto layar penuh + "Studio Vesper Digital"), "Services" (6 layanan + paragraf intro), "Projects" (carousel 10 proyek), "Stats" (15+ / 490+ / 40K / Over 80+ / Over 20+), "From sketch to implementation" (3 paragraf), "Awards" (DIDUPLIKASI — dua blok identik), "Publications" (DIDUPLIKASI — dua blok identik), "Contact" (teks + "Call us: +7 000 000-00-00" + 14 kantor), footer (nav footer + "© 2026 Studio Vesper Digital" + "All rights reserved" + wordmark "Studio Vesper Digital" ber-outline besar); plus halaman Work sebagai view kedua (grid 10 proyek dengan koma ribuan + toggle "Grid / List / Gallery").
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama via script; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Layar loading | Layar putih polos + angka hitam besar di kiri bawah menghitung naik ("77" load 1, "67" reload, "60" di teks halaman); angka akhir tidak pernah terlihat mencapai 100; lalu foto hero fade in | Counter JS menghitung 0 → 77 lalu overlay memudar ke hero | Angka akhir 77 adalah nilai yang sempat terlihat di load 1; durasi adalah implementasi, bukan durasi teramati. |
| 2 | Foto hero & foto proyek | Foto rumah/gedung berlapis logam abu-abu; 10 foto proyek carousel; 10 foto proyek halaman Work | Panel deskriptif ("[foto: …]", dst.) | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 3 | Carousel proyek | Foto proyek slide horizontal dalam carousel saat scroll | Carousel horizontal yang bisa di-scroll (overflow-x) | Model interaksi dipertahankan (bukan carousel klik). |
| 4 | Wordmark "Studio Vesper Digital" ber-outline | Teks sangat besar ber-outline/transparan bergerak di bagian bawah saat scroll | Teks outline (transparent + text-stroke) yang bergeser mengikuti scroll via JS | Gerakan adalah implementasi; arah sesuai laporan. |
| 5 | Stats "Over 80+ awards" / "Over 20+ publications" | Angka "80+" / "20+" dengan label "Over 80+ awards" / "Over 20+ publications" (frasa redundan seperti ditampilkan) | Angka besar "Over 80+" / "Over 20+" dengan label kecil "awards" / "publications" | String verbatim "Over 80+ awards" dan "Over 20+ publications" utuh saat teks build dibaca; angka tidak diduplikasi secara visual. |
| 6 | Duplikasi Awards & Publications | Masing-masing blok muncul DUA KALI, identik, di homepage | Kedua blok ditampilkan dua kali, identik | Duplikasi dipertahankan, bukan digabung. |
| 7 | Kontradiksi nama/luas proyek | Homepage: "Aksu Hotel — 58079 m²" (tanpa koma ribuan); halaman Work: "Aksu Hotel Ornament Stone — 58,079 m²" (dengan koma ribuan) | Kedua penulisan ditampilkan di view masing-masing | Tidak direkonsiliasi. |
| 8 | Label "Visit" (halaman Work) | Ada di teks halaman, tidak terlihat di screenshot (hover-only) | Ditampilkan dengan catatan kecil "(hover-only, tidak terlihat di screenshot)" | Label tidak disembunyikan; status tampilnya dicatat jujur. |
| 9 | Toggle "Grid / List / Gallery" | Pill toggle kecil di tengah bawah halaman Work; efek kliknya BELUM TERAMATI | Ditampilkan sebagai pill dengan data-dead | Tidak ada fungsi yang dikarang. |
| 10 | Form kontak | Disebut di teks ("through the form on this page"); isinya BELUM TERAMATI | Tidak ada form di build | Isi form tidak dikarang. |
| 11 | Typo asli | "Millenium" (bukan "Millennium"), "Order desgin" di footer nav, "Сoncept, facade" (C gaya Cyrillic) | "Millenium" dan "Order desgin" disalin persis | "Сoncept, facade" hanya tercatat di spek §12 (detail layanan yang tidak terpetakan ke seksi spesifik) — tidak dimasukkan ke build agar tidak menempel di tempat yang salah. |
| 12 | Warna | Latar putih, teks hitam, heading serif hitam, wordmark outline, fotografi muted (abu-abu, beige, hijau, kayu gelap) | Nama warna CSS deskriptif saja (white, black, grey, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 13 | Harga | TIDAK ADA harga (hanya luas dalam meter persegi) | Tidak ada harga di build | Tidak dikarang. |
| 14 | Banner cookie | Tidak ada banner cookie yang terlihat | Tidak ada banner cookie di build | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi form kontak — hanya disebut di teks, isinya BELUM TERAMATI.
- TIDAK ADA efek klik "Index", "About", "Contact", "View all projects", toggle "Grid / List / Gallery", kartu proyek / label "Visit", dan link footer nav — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA angka akhir counter loading (tidak pernah terlihat mencapai 100).
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.
