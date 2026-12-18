# Laporan Perbedaan — Ledgerly East

- **URL:** https://ledgerlyeast.example
- **JENIS SITUS:** Company profile / landing page (SaaS — retention engine untuk game F2P, homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Baris logo "The retention engine trusted by" | Logo perusahaan hanya gambar (FunPlus, scopely, Product Madness, HUTCH, Playtika, Rovio, MINICLIP, GAMEE sebagian terlihat di tepi) | Nama logo ditampilkan sebagai label teks ber-border; "GAMEE" ditampilkan penuh | Tidak bisa diperbaiki — logo asli berupa gambar; "GAMEE" sebagian terpotong di situs asli | Low |
| 2 | Homepage | Hero | Tiga kartu mockup ponsel dengan gambar game-art (pink terang, merah, oranye, kuning) | Kartu dibuat sebagai blok teks deskriptif dengan isi verbatim ("Charm players back with a nudge", "Hey First Name, play now and claim your Gem Bundle Reward!", "PLAY NOW", "Login Rewards", "Daily Log-in Day 2 of 5", "Daily Reward", "Claim") | Tidak bisa diperbaiki — aset gambar asli tidak tersedia | Low |
| 3 | Homepage | "Every channel. Every message." | Area visual besar dengan mockup ponsel dan mockup dashboard | Mockup ponsel ditampilkan sebagai teks "Charm players back with a nudge"; mockup dashboard ditampilkan sebagai tabel angka verbatim (termasuk duplikasi "$2,449,041.82" dan "LTV 31%") | Tidak bisa diperbaiki — aset gambar asli tidak tersedia | Low |
| 4 | Homepage | Strip dashboard | Strip di tepi kanan terpotong — angka hanya terlihat sampai "$2,449,041.82", kartu kanan sebagian di luar viewport | Semua angka yang terbaca ditampilkan lengkap sebagai tabel | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 5 | Homepage | Video (3 video) | Video menampilkan pesan browser "Unable to play media." di browser observasi; gerakan tidak bisa diverifikasi | Tidak ada video yang dirender (gerakan tidak terverifikasi) | Tidak bisa diperbaiki — gerakan video BELUM TERAMATI | Low |
| 6 | Homepage | Testimoni | Kutipan pertama sebagian tertutup sticky header di satu posisi scroll | Keempat kutipan ditampilkan lengkap dan verbatim | Tidak perlu diperbaiki — teks tetap lengkap | Low |
| 7 | Homepage | Animasi | Tidak ada animasi yang terkonfirmasi jelas bergerak; seksi sekadar muncul saat di-scroll | Tidak ada animasi yang diimplementasikan; seksi tampil statis | Tidak perlu diperbaiki — tidak ada gerakan yang terverifikasi untuk ditiru | Low |
| 8 | Homepage + Pricing | Header / tombol / link | Efek klik Book a demo, See pricing, Log in, nav Product/Blog/About, Subscribe, link footer: BELUM TERAMATI | Semua dibuat data-dead, kecuali nav "Pricing" / tombol "See pricing" / link footer "Pricing" yang mengganti view ke Pricing, dan klik logo kembali ke homepage | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 9 | Pricing | Kalkulator "Calculate your price" | Slider "Avg. Daily Active Players" (default "10,000", tanda "10k", "100k", "200k", "250k"), toggle "Annual Monthly", toggle "Email add-on"; pada default tidak ada harga yang tampil | Slider ditampilkan sebagai track statis dengan thumb di posisi 10k dan nilai "10,000"; toggle ditampilkan sebagai pill statis; tidak ada harga yang ditampilkan | Tidak bisa diperbaiki — efek geser/klik BELUM TERAMATI; harga memang tidak tampil | Low |
| 10 | Pricing | FAQ | 5 pertanyaan dengan "+" di masing-masing, jawaban tertutup | 5 pertanyaan ditampilkan dengan "+", jawaban tidak dikarang | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 11 | Pricing | Penutup | "Starts at 10k DAU. No caps on messages, profiles, or seats. Automatic volume discounts are applied a…" (terpotong di ekstraksi) | Kalimat ditulis persis sampai titik terpotong, dengan penanda "[terpotong di sini — akhirannya BELUM TERAMATI]" | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 12 | Pricing | "No limits on" | 7 item tampil sekaligus | 7 item ditampilkan sebagai daftar | Tidak perlu diperbaiki | Low |
| 13 | Semua | Warna & tipografi | Warna dideskripsikan dengan kata-kata saja; nama font tidak dipublikasikan | Warna memakai nama warna CSS generik (ivory, black, lightpink, green, lightblue, peachpuff); font generik sans-serif/monospace | Tidak perlu diperbaiki — tidak ada hex atau nama font yang dikarang | Low |
| 14 | Semua | Responsif | Observasi hanya di satu ukuran desktop | Build dibuat untuk lebar desktop; perilaku tablet/mobile tidak ditiru | Tidak bisa diperbaiki tanpa observasi ulang | Low |
