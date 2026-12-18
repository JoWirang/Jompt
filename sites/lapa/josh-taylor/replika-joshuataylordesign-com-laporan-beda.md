# Laporan Beda — Maren Lind Systems

- **URL:** https://marenlindsystems.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-23-lapa (laporan-inspeksi-batch-23.md) + replika-joshuataylordesign-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://marenlindsystems.example) sebagai SATU HALAMAN — tidak ada halaman kedua, tidak ada navigasi, tidak ada footer.
- Semua teks di build disalin verbatim dari laporan: heading "Maren Lind Systems" di tengah atas, headline "I design products, brands & teams that solve billion dollar problems.", 4 kartu peran (Hedra / SOLANA / credit karma / EVERNOTE lengkap dengan jabatan, periode, dan deskripsi), "Snapshots" (11 gambar + video "Breakpoint test"), "About" (4 paragraf + "Let's build something amazing together." + email "hello@marenlindsystems.example" + ikon "X (Twitter)" dan "LinkedIn").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik serif untuk headline).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Video hero pria berjalan | Video pria berbeanie merah dan atasan hijau berjalan melintasi latar pucat (ber-loop; pose berbeda antar tampilan) | Animasi CSS: figur berjalan melintasi panggung abu pucat (beanie merah, atasan hijau) secara ber-loop | Tanpa aset eksternal; video diganti animasi CSS + deskripsi teks. |
| 2 | Empat kartu peran | Kartu dengan foto/gambar + teks peran | Kartu putih dengan teks peran lengkap; tanpa foto | Tanpa aset eksternal; foto kartu diganti panel teks. Kartu data-dead (klik tidak menavigasi), sesuai observasi. |
| 3 | Gambar "Snapshots" | Grid 11 gambar (render phone dan bentuk abstrak) + video "Breakpoint test" | 11 panel abu berlabel "Snapshot" + 1 panel gelap berlabel "Breakpoint test" | Tanpa aset eksternal; gambar diganti panel berlabel. Tidak ada caption yang dikarang. |
| 4 | Video "Breakpoint test" | Tidak diputar — isinya BELUM TERAMATI | Panel data-dead (tidak memutar apa-apa) + penanda BELUM TERAMATI | Isi video tidak dikarang. |
| 5 | Email "hello@marenlindsystems.example" | Dieja dengan "n" setelah "joshua", persis seperti ditampilkan | Ditampilkan persis "hello@marenlindsystems.example" (mailto) | Ejaan dipertahankan, tidak "diperbaiki". |
| 6 | Ikon "X (Twitter)" / "LinkedIn" | Tidak dibuka — tujuannya BELUM TERAMATI | Ditampilkan sebagai link data-dead (tidak mengarah ke mana-mana) | Tujuan link tidak dikarang. |
| 7 | Footer / copyright | TIDAK ADA footer atau baris copyright — halaman berakhir di seksi About | Tidak ada footer di build; halaman berakhir di seksi About + penanda "TIDAK ADA footer" | Sesuai spek: tidak ditambahkan. |
| 8 | Warna | Latar krem-abu hangat pucat, teks hitam, kartu peran putih dengan teks sekunder abu kecil | Nama warna CSS deskriptif saja (whitesmoke, gainsboro, white, black, lightgrey, dimgrey, darkslategray, darkred, darkgreen) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA menu navigasi — tidak ditambahkan.
- TIDAK ADA halaman kedua — tidak ditambahkan.
- TIDAK ADA footer — tidak ditambahkan.
- TIDAK ADA baris copyright — tidak ditambahkan.
- TIDAK ADA caption pada gambar "Snapshots" — tidak ditambahkan.
- TIDAK ADA banner cookie — tidak ditambahkan.
- TIDAK ADA popup — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
