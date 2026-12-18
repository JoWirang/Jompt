# Laporan Beda — Tidewater Goods Co

- **URL:** https://tidewatergoodsco.example (tidak ada redirect)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-26-awwwards (laporan-inspeksi-batch-26.md) + replika-indigo-laboratory-it-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika homepage sebagai view utama + toko Tidewater Goods Co sebagai view terpisah dalam satu file, dibuka lewat link "SHOP ONLINE".
- Semua teks di build disalin verbatim dari laporan: intro/gerbang ("Welcome to Tidewater Goods Co…" + "ENTER THE EXPERIENCE" + "CONTINUE WITHOUT SOUND"), header ("THE MAKER", "CONTACT", "Mute sound" / "With sound", "Unable to play media.", "Pause video"), hero ("5 TALES OF BEING" + "Tidewater Goods Co"), [INTRO] "THE INVISIBLE ECHO" + body, kelima tale (heading, tagline, teks dekoratif terpisah, awal paragraf orang pertama/[STORY]/[CRAFTING] sampai titik potong, cincin unggulan + spek material, "The sound within", "THE COLLECTION", kutipan maker, "THE MAKER", "SHOP ONLINE", "LET'S TALK", "THE MAKER (LIVIA)"), footer ("FROM FIVE, EVERYTHING BEGINS." + "©2026-MARINALAB"), banner cookie "Notice" lengkap, dan seluruh halaman Tidewater Goods Co (23 item + harga USD, announcement, review Marco, About, metode pembayaran, footer Tidewater Goods Co).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Intro → gerbang | Intro "Tidewater Goods Co" blur di bidang violet, lalu gerbang sambutan hitam; load 2 maju sendiri ke hero tanpa klik kedua | Intro tampil, lalu gerbang muncul via JS; tombol "ENTER THE EXPERIENCE" masuk ke situs; gerbang juga maju sendiri setelah beberapa detik (jeda di build hanya aproksimasi presentasi, bukan klaim durasi asli) | Perilaku dipertahankan. |
| 2 | Foto-foto | Foto hero, foto tiap tale, foto Livia Serra, foto produk Tidewater Goods Co | Panel teks dengan deskripsi tiap foto | Tanpa aset eksternal; tidak ada foto yang dikarang. |
| 3 | Video hero | Area video menampilkan "Unable to play media." (tidak berputar di browser observasi) | Panel "[video — Unable to play media.]" + kontrol "Pause video" (data-dead) | Isi video tidak dikarang. |
| 4 | Panel/foto tale meluncur saat scroll | Panel dan foto tale meluncur/muncul saat scroll berjalan | Tale tampil sebagai blok seksi; efek reveal via JS saat scroll (aproksimasi) | Perilaku dipertahankan secara aproksimasi. |
| 5 | "LET'S TALK" terpotong cookie | Link "LET'S TALK" sebagian terlihat, terpotong di tepi bawah panelnya oleh notice cookie | Banner cookie tampil terbuka di kanan bawah dan menutupi sebagian area link "LET'S TALK" | Sesuai tampilan asli. |
| 6 | Paragraf terpotong | Semua paragraf orang pertama, [STORY], [CRAFTING], dan kutipan maker Pulse/Whisper/Resonance/Sub-noise terpotong di tampilan baca | Disalin sampai titik potongnya saja, dengan penanda "(terpotong di tampilan baca — jangan dilengkapi)" | Tidak dilengkapi, tidak dikarang. |
| 7 | Kutipan Rhythm | Lengkap dari screenshot | Lengkap, ditandatangani "THE MAKER" | Verbatim. |
| 8 | "tracesand" vs "traces and" | Pembacaan mentah "tracesand"; screenshot memberi "traces and" | Dipakai "traces and"; varian mentah dicatat di spek §7.4 | Sesuai laporan. |
| 9 | "THE COLLECTION" | Disebut 5 item per tale; Rhythm mendaftar 6 item | Rhythm 6 item, tale lain 5 item — dicatat apa adanya | Tidak disamaratakan. |
| 10 | "Song progress" + "Play" | Slider di 0 dan tombol "Play" di tiap tale; efeknya BELUM TERAMATI | Ditampilkan; semua data-dead | Efek tidak dikarang. |
| 11 | "CONTINUE WITHOUT SOUND", kontrol suara, link tale, "THE MAKER", "REQUEST INFO" | Ada di halaman; efek kliknya BELUM TERAMATI | Ditampilkan; semua data-dead | Efek tidak dikarang. |
| 12 | Banner cookie | Kotak putih kanan bawah, tampil terbuka; tombol tidak diklik | Tampil terbuka; tombol data-dead | Sesuai keadaan saat observasi. |
| 13 | Toko Tidewater Goods Co | 23 item + harga USD; Chains Ring $40.15 gambarnya gelang; "Last updated on Feb 23, 2020" vs "On Tidewater Goods Co since 2021" / "5 years on Tidewater Goods Co" | View terpisah lengkap dengan 23 item + harga, catatan gambar Chains Ring, dan ketiga tanggal/kontradiksi dicatat apa adanya | Tidak direkonsiliasi. |
| 14 | Warna | Intro hitam + biru violet terang, panel tale krem pucat/off-white, latar foto biru-abu redup dan teal berdebu, tombol cookie violet terang | Nama warna CSS deskriptif saja (black, blueviolet, darkviolet, violet, lavender, beige, ivory, slategrey, darkslategrey, teal, darkcyan, white, dimgrey, grey, lightgrey, gainsboro, lightyellow, gold) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 15 | Harga homepage | TIDAK ADA harga di homepage (hanya "REQUEST INFO") | Tidak ada harga di view homepage | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA harga di homepage — tidak dikarang.
- TIDAK ADA kelanjutan paragraf yang terpotong — tidak dilengkapi.
- TIDAK ADA isi video hero — tidak dikarang (hanya penanda "Unable to play media.").
- TIDAK ADA efek klik "CONTINUE WITHOUT SOUND", kontrol suara, link tale, slider "Song progress"/"Play", tombol "THE MAKER", link "LET'S TALK", "REQUEST INFO", dan tombol banner cookie — semua data-dead karena efeknya BELUM TERAMATI.
- TIDAK ADA foto asli — diganti panel deskriptif.
