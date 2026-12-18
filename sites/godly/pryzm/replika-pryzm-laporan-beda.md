# Laporan Beda — Atelier Nord Prime

- **URL:** https://ateliernordprime.example
- **JENIS SITUS:** Company profile / landing page (desain tool — homepage panjang + Inspiration Gallery sebagai halaman kedua; pricing ada sebagai seksi di homepage, bukan halaman terpisah)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat.
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://ateliernordprime.example) sebagai view utama: header tipis (wordmark "Atelier Nord Prime" + "Inspiration" / "Lab" / "Pricing" + pill "Open studio"), hero showcase artwork dengan headline di dekat BAWAH layar pertama ("The quickest way to make anything look good." + baris pendukung + tombol "Open studio — it's free" + catatan "No sign-up needed to try"), strip ticker/label 10 kata, "Inspiration, on tap." (9 tile galeri + link "Browse Inspiration →"), "One studio. Every background you'll ever need." (3 bullet), "Made to be tuned. Built to be shipped.", "LAB" / "Try it before you commit." (tombol "Open Lab" dan "Open studio"), "FLOW" / "Your backgrounds, organized.", seksi "Pricing" (toggle Monthly terpilih / Yearly −20% + 3 kartu plan Free $0 / Pro $12 / Team $29 + "Prices in USD. Cancel anytime."), FAQ (6 pertanyaan saja, jawaban tertutup), CTA penutup ("Make something beautiful today."), dan footer (3 kolom link + "© 2026 Atelier Nord Prime. All rights reserved." + "Made for designers, by designers.").
- Build juga mereplika HALAMAN KEDUA "Inspiration Gallery" (https://ateliernordprime.example) sebagai view terpisah dalam satu file: app shell dengan sidebar kiri ("Atelier Nord Prime" wordmark serif besar + "Studios — Studio / Lab / Flow" + "Library — Inspiration / My work" + "Documentation" / "Give Feedback" / "Collapse" / "Sign in"), heading "Inspiration Gallery" + subheading, filter 8 item ("All" terpilih), 9 tile galeri yang sama, tombol "Load more".
- §8A spek ↔ prompt final: IDENTIK (4 Terverifikasi / 11 BELUM TERAMATI, 15 baris).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna deskriptif; font hanya serif/sans-serif generik).
- Durasi terukur dari inspeksi terminal: muncul saat load (page-appear) 500 ms ease-out. Durasi lain masih "tidak tercatat".

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Artwork background | Artwork gradien/glass/grain asli (gambar) | Panel deskriptif dengan gradien dari warna bernama (magenta, violet, indigo, biru, hijau, merah-oranye, pastel) + label "[artwork: …]" | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 2 | Artwork hero cross-fade | Cross-fade saat load | Tiga layer artwork berputar dengan cross-fade berkala | Sesuai aslinya. |
| 3 | Headline di bawah layar pertama | Headline di dekat bawah layar pertama | Hero-copy diposisikan di bawah area artwork (bottom) | Sesuai aslinya. |
| 4 | Deskripsi galeri "Violets" | "…bleeding color through a soft chromatic edge a…" (terpotong di tengah kata) | Sama persis, tidak dilengkapi | Sesuai aslinya. |
| 5 | Deskripsi galeri "Candy Dither" | "…fade into black through o…" (terpotong di tengah kata) | Sama persis, tidak dilengkapi | Sesuai aslinya. |
| 6 | Link "Pricing" di nav | Anchor ke seksi pricing di homepage (bukan halaman terpisah) | Anchor ke seksi #pricing di view homepage | Sesuai aslinya. |
| 7 | Halaman 404 /pricing | Judul "Page not found \| Atelier Nord Prime", heading "404", teks "This page doesn't exist. It might have been moved, or the address is wrong.", tombol "Back to home" | Tidak dirender sebagai view (tidak ada link yang mengarah ke sana di replika) | Dicatat di spek §12; tidak ada halaman 404 yang bisa dicapai dari nav replika, karena nav asli pun tidak mengarah ke /pricing sebagai halaman. |
| 8 | Toggle pricing Monthly / Yearly −20% | Toggle tampil, "Monthly" terpilih; animasi/efek klik BELUM TERAMATI (tidak diklik) | Toggle tampil dengan "Monthly" terpilih; klik data-dead (tidak mengubah harga) | Efek klik BELUM TERAMATI, jadi data-dead. |
| 9 | FAQ | 6 pertanyaan, jawaban tertutup | 6 pertanyaan saja, data-dead | Sesuai aslinya. |
| 10 | Tile galeri | Tiap tile punya artwork + judul + deskripsi + tag (+ badge "PRO" di 4 tile) | Sama, dengan panel deskriptif sebagai pengganti artwork | Badge "PRO" dipertahankan di Ink Facet, Violets, Purple Haze, Spectrum Pane. |
| 11 | Filter galeri | 8 filter tampil; efek klik BELUM TERAMATI | 8 filter tampil ("All" terpilih); klik data-dead | Sesuai aslinya. |
| 12 | Tombol "Load more" | Tampil di bawah grid Gallery; efek klik BELUM TERAMATI | Tampil; klik data-dead | Sesuai aslinya. |
| 13 | Link "Sign in" | Hanya terlihat di bawah sidebar kiri tampilan app; tidak dipakai | Tampil di sidebar; klik data-dead | Sesuai aslinya. |
| 14 | Semua tombol CTA ("Open studio", "Open Lab", "Start free", "Go Pro", "Go Team") | Efek klik BELUM TERAMATI | Semua data-dead | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sengaja, sesuai spek §11–§12)

- Halaman 404 /pricing tidak dirender sebagai view (lihat No. 7 di atas).
- Isi Studio / Lab / Flow (app) — hanya namanya yang tercatat di nav/sidebar.
- Isi halaman Documentation, Give Feedback, About, Contact, Privacy, Terms — BELUM TERAMATI.
- Jawaban FAQ — tertutup, BELUM TERAMATI.
- Banner cookie — tidak ada di situs asli selama observasi, jadi tidak dibuat.
