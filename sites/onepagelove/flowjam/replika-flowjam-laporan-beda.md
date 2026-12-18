# LAPORAN BEDA — Oakhaven Studio Prime (pengganti SAMI #122)

- URL: https://oakhavenstudioprime.example (final: https://oakhavenstudioprime.example)
- JENIS SITUS: Company profile / landing page studio video launch + halaman Portfolio
- Tanggal observasi: Kamis 26 Nov 2026, 21:03–21:13 Makkah, Environment 1
- Catatan: warna dideskripsikan dengan kata-kata saja, "described, no hex published"; tidak ada nama font yang dicatat.

## Perbedaan yang diketahui (bukan cacat — dicatat jujur)

1. **Video asli diganti placeholder berlabel.** Semua video launch (17 kartu homepage + 53 item Portfolio) adalah video sungguhan di situs asli; di build berupa still placeholder berlabel dengan kontrol "Hover to play" / "Unmute video" data-dead dan seek bar statis. Seek bar statis di build tidak bergerak; waktu seek yang tercatat di spesifikasi (Augur 0:11, Cloudfall 0:10, Bitmoor 0:14) adalah nilai saat observasi, bukan live.
2. **Animasi hover video hanya visual.** Di situs asli hover memutar video; di build hover hanya menampilkan seek bar + tombol mute (CSS), video tidak diputar karena tidak ada video.
3. **Fade-in testimoni diimplementasikan sebagai transisi opacity** (abu-abu pucat → gelap penuh via IntersectionObserver). Kecepatan/durasi = pilihan implementasi; durasi asli "tidak tercatat".
4. **Teks link tertulis ganda di laporan dirender satu kali.** Laporan menulis "See Pricing See Pricing", "Book a call Book a call", "See all launches See all launches", "Order Video Order Video", "Show more Show more" — kemungkinan dua tautan berdampingan atau teks + label; di build masing-masing dirender satu kali. Bentuk ganda dicatat di spesifikasi §12.
5. **Daftar nama klien hero "+ Hundreds more" tampil 2× di laporan** — di build daftar klien dirender satu kali.
6. **Kalimat terpotong di capture tidak dilengkapi.** Kalimat hero, dua paragraf About, semua kutipan testimoni, semua jawaban FAQ, dan teks "About" di footer ditulis sampai titik potong dan ditandai "[terpotong di capture, tidak dilengkapi]".
7. **Pricing tidak berfungsi sebagai kalkulator.** Opsi terpilih tampil hitam ditekan sesuai observasi; klik opsi tidak mengubah harga (efek klik BELUM TERAMATI di situs asli, jadi tidak diimplementasikan).
8. **Spinner loading kartu Thinkwell tidak direproduksi** — itu loading, bukan animasi konten; kartu Thinkwell dirender seperti kartu lain.
9. **Gambar "Northgate Accelerator" di blok CTA berupa placeholder berlabel**, bukan gambar asli.
10. **Logo perusahaan di sidebar berupa teks** (nama perusahaan sebagai pil teks), bukan logo gambar asli.
11. **Footer "London / San Francisco"** — di spesifikasi dicatat sebagai "Studio in" "London, UK" ". Also in San Francisco, working with clients worldwide."; di build dirender sebagai satu kalimat "Studio in London, UK. Also in San Francisco, working with clients worldwide." dengan heading "London / San Francisco" — isi sama, pemisah disatukan.
12. **Kontradiksi dipertahankan kedua sisi** (tidak direkonsiliasi): "over 100 videos" (FAQ) vs 53 item Portfolio; "Jamforge" (kutipan) vs "Jamforje" (baris peran); tanggal About tumpang tindih 2023–now / 2024–2026 / 2021–2025; "4 Slots / Month" (film vs distribution tidak jelas).
13. **Warna hanya deskripsi kata-kata** (latar krem pucat, teks hitam, pil pink terang, panel footer hitam) — tidak ada kode hex yang dipakai; grain halus pada latar tidak direproduksi.
14. **Responsif tablet/mobile BELUM TERAMATI** — build memakai layout desktop.

## Tabel verifikasi (Fase 4)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
|---:|---|---|---|---|---|---|
| 1 | Homepage | Launches | Video asli yang diputar saat hover/terlihat | Placeholder berlabel, seek bar statis | Tidak bisa diperbaiki tanpa aset video asli | Low |
| 2 | Homepage | Hero | Kalimat "Our videos have generated … launch videos f" berlanjut di layar | Ditulis sampai titik potong + tanda terpotong | Perlu observasi ulang untuk kelanjutan kalimat | Medium |
| 3 | Homepage | FAQ | Jawaban lengkap (terpotong di capture) | Pembuka jawaban + tanda terpotong | Perlu observasi ulang untuk jawaban lengkap | Medium |
| 4 | Homepage | Reviews | Kutipan testimoni lengkap (terpotong di capture) | Kata pembuka + tanda terpotong | Perlu observasi ulang untuk kutipan lengkap | Medium |
| 5 | Homepage | Pricing | Efek klik opsi (tidak diuji) | Data-dead, harga tidak berubah | Perlu observasi ulang dengan klik (tanpa transaksi) | Low |
| 6 | Homepage | Hero | Link tertulis ganda ("See Pricing See Pricing") | Dirender satu kali | Konfirmasi di situs asli apakah dua tautan | Low |
| 7 | Portfolio | Grid | 53 item dengan video asli | 53 item dengan placeholder berlabel | Tidak bisa diperbaiki tanpa aset video asli | Low |
