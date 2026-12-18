# Laporan Beda — Halftone Studio Group

- **URL:** https://halftonestudiogroup.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-23-lapa (laporan-inspeksi-batch-23.md) + replika-halftonestudiogroup-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://halftonestudiogroup.example) dengan halaman Case Studies (https://halftonestudiogroup.example) sebagai view terpisah dalam satu file (navigasi "case studies" berpindah ke view Case Studies; "home" kembali ke homepage; footer identik di kedua view).
- Semua teks di build disalin verbatim dari laporan: header ("Halftone Studio Group." + "home" / "case studies" / "what we do" / "who we are" / "news" / "contact"), hero ("global creative studio." + "we turn aesthetics into experiences" + "tech that's light as air" + tombol play), "Case studies" ("CASE STUDIES" / "OUR WORK" + 5 kartu), showreel ("Showreel 2025" / "OUR SHOWREEL" + "Discover how we craft digital experiences for the world's most ambitious brands." + "Play showreel"), "Games" ("GAMES" / "PLAY. WITH. PURPOSE." + teks + "Yarrow Labs" / "More on games"), "What we do" ("WHAT WE DO" / "We bring standout immersive experiences to everyone, everywhere." + paragraf TERPOTONG + "More on what we do"), seksi tim (paragraf TERPOTONG + "More on who we are"), "News" ("NEWS" / "LATEST INSIGHTS" + "Discover all news" + 3 item tanpa tahun), newsletter ("Give an email, get the newsletter." + "Subscribe"), footer ("Halftone Studio Group" + "GLOBAL CREATIVE STUDIO" + "OFFICES" + "BUSINESS" + "SAY HI" + "CONTACT FORM" + "FOLLOW US"), halaman Case Studies ("a closer look at the work." + "projects worth making" / "experiences worth sharing" + "FILTER" + 8 kartu case + "Load more"), kartu "Cookie consent" (teks lengkap + "ALLOW ALL" / "DENY" / "SHOW DETAILS").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Gambar showreel hero | Gambar showreel besar dengan tombol play putih melingkar; screenshot pertama hampir seluruhnya hitam sementara media termuat | Panel abu gelap (darkslategray) dengan tombol play putih melingkar + caption deskripsi; tanpa jeda hitam saat load | Tanpa aset eksternal; gambar diganti panel berwarna + deskripsi teks. Showreel tidak diputar di kedua versi. |
| 2 | Gambar case-study (5 kartu homepage + 8 kartu halaman Case Studies) | Foto/gambar tiap case | Panel abu (gainsboro) dengan label teks nama case | Tanpa aset eksternal; foto diganti panel berwarna + label teks. |
| 3 | Efek scroll-pinned hero | Headline hero tetap menutupi gambar showreel saat scrolling | Headline memakai position: sticky (top 80px) di atas panel showreel | Representasi scroll-pinned dengan CSS sticky. |
| 4 | Gambar case-study meluncur masuk | Gambar meluncur masuk ke tampilan saat scroll | Kartu memakai IntersectionObserver: opacity/translate berubah saat masuk viewport | Representasi efek masuk saat scroll; durasi transisi di build adalah representasi, bukan nilai teramati. |
| 5 | Transisi ke halaman Case Studies | Halaman sempat menampilkan hero homepage selama transisi sebelum merender | Pergantian view instan (tanpa flash hero) | Flash transisi tidak direplika. |
| 6 | Paragraf "What we do" | "Well-made. Well-designed. Packaged in a way people will actually use. And not just use, share. We be…" (TERPOTONG) | Ditampilkan terpotong persis seperti di spek + penanda "Paragraf TERPOTONG" | Tidak dilengkapi. |
| 7 | Paragraf seksi tim | "redefining the interactive sp…" (TERPOTONG) | Ditampilkan terpotong persis seperti di spek + penanda "Paragraf TERPOTONG" | Tidak dilengkapi. |
| 8 | Frasa "CONTACT FORM" | Screenshot: "Reach out using our cool contact form·" (dengan spasi); data halaman: "Reach out usingour cool" (tanpa spasi) | Ditampilkan versi dengan spasi + catatan tentang versi tanpa spasi | Kedua bentuk dicatat; tidak ada yang "diperbaiki". |
| 9 | Tombol "FILTER" / "Load more" / "Subscribe" / play showreel | Tidak diklik — fungsinya BELUM TERAMATI | Semua data-dead (tidak melakukan apa-apa) | Fungsi tidak dikarang. |
| 10 | Link belum teramati | "what we do", "who we are", "news", "contact", "More on games", "More on what we do", "More on who we are", "Discover all news", "Yarrow Labs", link footer "FOLLOW US" — tidak dibuka | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali "home" dan "case studies" yang berpindah view dalam file yang sama | Membuka view Case Studies adalah perilaku yang terverifikasi di observasi. |
| 11 | Kartu "Cookie consent" | Kartu hitam di kanan bawah di setiap tampilan; dibiarkan apa adanya, tidak ada yang diklik | Ditampilkan di kanan bawah di kedua view; tombol "ALLOW ALL" / "DENY" / "SHOW DETAILS" data-dead (tidak menutup kartu) | Sesuai observasi: kartu tidak ditutup. |
| 12 | Warna | Hitam dan putih dominan, tone fotografi abu-hijau pucat, kartu cookie hitam | Nama warna CSS deskriptif saja (white, black, darkslategray, gainsboro, lightgrey, dimgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA login / sign-in — tidak ditambahkan.
- TIDAK ADA tahun pada tanggal berita — tidak ditambahkan.
- TIDAK ADA video yang diputar — tidak ditambahkan (showreel statis).
