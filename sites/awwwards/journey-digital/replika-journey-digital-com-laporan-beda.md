# Laporan Beda — Index Weekly

- **URL:** https://indexweekly.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-25-lapa-awwwards (laporan-inspeksi-batch-25.md) + replika-journey-digital-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://indexweekly.example) sebagai view utama + halaman Work (https://indexweekly.example) sebagai view terpisah dalam satu file, dibuka lewat link "SEE ALL WORK".
- Semua teks di build disalin verbatim dari laporan: hero ("Index Weekly" + "Brave Navigators [logo tangan-dengan-bintang] for Bold Journeys." + jam live + "[LET'S CHAT]"), "GLOBAL" / "HUMAN CENTRED" / "AI ENABLED", "WHAT WE DO" ("Design & Index Weekly, Built for Change." + layanan [4.1]–[4.6]), "WORK" ("Made for Now & What's Next" + 3 tile kasus + "SEE ALL WORK"), "FRESH OFF THE PRESS" ("We love big ambitions…" + "The Only Icebreaker You'll Ever Need"), "AWARDS" (20/3/3/3), "THOUGHTS" (3 artikel), footer (alamat AKR/LDM + link + bar krem), dan seluruh halaman Work (H1 "MADE FOR NOW & WHAT'S NEXT" + grid 23 tile termasuk pengulangan).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Jam live hero | Jam live Index Weekly/Index Weekly; load pertama 21:33 / 08:33, reload 04:07 / 15:07 (hubungan terbalik) | Jam JavaScript zona Pacific/Index Weekly dan Europe/Index Weekly, nilai awal snapshot observasi 21:33 / 08:33 | Data dinamis; kedua nilai observasi dicatat di spek §7.1 dan §12. |
| 2 | Foto-foto | Foto selfie grup (Limmo), foto rugby hitam-putih, foto jejak cahaya putih (footer), foto gelap logo "N&V" | Panel teks dengan deskripsi tiap foto | Tanpa aset eksternal; tidak ada foto yang dikarang. |
| 3 | "GLOBAL" / "HUMAN CENTRED" / "AI ENABLED" | Masing-masing berulang 5 kali di data halaman | Ditampilkan satu kali + penanda bahwa masing-masing berulang 5 kali di data halaman | Pengulangan tidak diduplikasi di tampilan. |
| 4 | "The Only Icebreaker You'll Ever Need" | Berulang 27 kali di data halaman | Ditampilkan satu kali + penanda bahwa baris ini berulang 27 kali di data halaman | Pengulangan tidak diduplikasi di tampilan. |
| 5 | Tile "Motion+" (halaman Work) | Gambar tile tetap putih kosong — masih loading/pending saat capture | Tile putih kosong dengan label "[tile tetap putih kosong — masih loading/pending saat capture]" | Sesuai keadaan saat capture. |
| 6 | Pengulangan tile di grid Work | "Air Southern" 3×, "Rowan Healthcare" 2×, "VCB BioPharma" 2×, "Steiner Electric" 3×, "SkyMedic" 2× | Semua pengulangan di-render sebagai tile terpisah (total 23 tile) | Sesuai data halaman. |
| 7 | Hover tile Limmo | Hover memunculkan label "[ EXPLORE PROJECT ↗ ]" | Label muncul saat hover (CSS) | Perilaku dipertahankan. |
| 8 | Grafik tangan-dengan-bintang | Terlihat di dekat tengah viewport di beberapa screenshot, di posisi kursor (gerakan mengikutinya BELUM TERAMATI) | Ditampilkan sebagai penanda "[logo tangan-dengan-bintang]" di hero dan footer; tidak ada grafik yang mengikuti kursor | Gerakan mengikuti kursor tidak dikarang. |
| 9 | Kontradiksi jam | Kedua nilai dicatat (21:33/08:33 vs 04:07/15:07) | Nilai awal 21:33/08:33 + catatan kontradiksi di laporan ini dan spek §12 | Tidak direkonsiliasi. |
| 10 | Warna | Hero biru teal sangat gelap, latar abu sangat muda, logo peach pucat, angka dan cap tangan hijau limau, bar kontak krem, footer hitam | Nama warna CSS deskriptif saja (darkslategrey, whitesmoke, peachpuff, yellowgreen, beige, black, white, gainsboro, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | TIDAK ADA harga di mana pun | Tidak ada harga di build | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA harga — tidak dikarang.
- TIDAK ADA isi menu "[ MENU ]" (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA isi halaman About / Services / Thoughts / Newsletter / Contact / Careers (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA isi gambar tile "Motion+" — tetap kosong seperti saat capture.
- TIDAK ADA grafik tangan-dengan-bintang yang mengikuti kursor — gerakan mengikutinya BELUM TERAMATI.
- TIDAK ADA efek klik "[LET'S CHAT]", layanan [4.1]–[4.6], "Read Now", dan link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA banner cookie — tidak ditambahkan.
