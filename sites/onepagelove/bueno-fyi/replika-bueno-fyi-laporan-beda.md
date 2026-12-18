# Laporan Beda — kestrelworks45.example (replika vs asli)

- **URL asli:** https://kestrelworks45.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 37. Semua 107 baris link disalin verbatim dan berurutan dari laporan, beserta kontrol, filter, dan teks dialog "About" lengkap. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Favicon diganti placeholder berlabel.** Ikon situs persegi kecil di kiri tiap baris diganti kotak abu dengan huruf awal nama (mis. "K" untuk Kyle Wayne Benson). Warna tiap favicon asli tidak tercatat satu per satu di laporan, jadi tidak ada yang ditiru.
2. **Pencarian memfilter nama + domain.** Kotak "Search links" di build memfilter daftar berdasarkan nama dan domain yang diketik. Cakupan pencocokan pasti di situs asli BELUM TERAMATI (§8A baris 2).
3. **Tombol filter data-dead.** Pemetaan tiap baris ke kategori (Company / Misc / People) TIDAK tercatat di laporan, jadi tombol "All 107", "Company 32", "Misc 11", "People 64" tidak memfilter apa pun di build; "All 107" tampil aktif sebagai state awal. Angka filter dirender persis seperti di situs asli.
4. **Dialog "About" dibuka/tutup lewat tombol.** Di situs asli dialog muncul di atas daftar yang diredupkan/diblur; di build latar diredupkan dengan panel abu + putih tembus pandang. Isi dialog verbatim penuh.
5. **Baris link membuka domain asli di tab baru.** Di build tiap baris adalah link ke domain yang bersangkutan (target _blank). Efek klik pasti di situs asli BELUM TERAMATI (§8A baris 9).
6. **Pesan "No links match your search."** Pesan ini muncul di build saat pencarian tidak menemukan apa pun — teks ini adalah teks antarmuka build, bukan teks yang tercatat di laporan (laporan tidak mencatat pesan kosong apa pun).

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada heading, tidak ada header/nav konvensional, tidak ada judul situs di halaman, tidak ada footer.
- Tidak ada harga.
- Tidak ada banner cookie.
- Tidak ada popup (selain dialog "About").
- Tidak ada login.
- Tidak ada keranjang atau checkout.

## Yang TIDAK diverifikasi

- Pemetaan baris ke kategori filter (Company / Misc / People) — tombol filter data-dead.
- Perilaku pasti pencarian (cakupan pencocokan).
- Efek klik semua tombol dan link (§8A baris 3–10).
- Warna tiap favicon (diganti placeholder).
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
