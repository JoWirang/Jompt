# Laporan Beda — Northstack 44 (replika vs asli)

- **URL asli:** https://northstack44.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 37. Semua teks yang tercatat verbatim di laporan disalin ke build, termasuk pernyataan-pernyataan esai, angka-angka studi, dan isi halaman kedua The Data Drop. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika (gambar asli tidak bisa dipakai ulang, animasi hanya didekati) atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Figur antrean diganti bentuk CSS.** Barisan figur antrean kecil berwarna di hero dibangun ulang sebagai bentuk CSS sederhana (lingkaran + badan) dalam warna merah redup, biru, kuning, hijau, cokelat — ilustrasi asli tidak bisa dipakai ulang. Jumlah dan pose figur asli tidak tercatat di laporan, jadi jumlah figur di build adalah pendekatan.
2. **Paragraf esai panjang tidak dirender.** Laporan menyatakan paragraf esai panjang terpotong di ekstraksi dan tidak direproduksi kata-per-kata; hanya heading, pernyataan tarik dan kalimat yang dikutip verbatim yang diklaim penuh. Build hanya berisi pernyataan-pernyataan itu — tidak ada paragraf karangan yang ditambahkan.
3. **Stats band tanpa pemetaan seksi.** Laporan tidak mencatat pemetaan tiap angka studi ke seksi tertentu, jadi semua angka dirender dalam satu stats band, tanpa klaim pemetaan.
4. **Bar progres statis.** Bar progres hijau tipis di paling atas dirender statis; gerakannya tidak terverifikasi beranimasi (§8A baris 1 BELUM TERAMATI).
5. **Strip "Read by people at" statis.** Daftar 20 nama dirender dua kali seperti di situs asli, tapi statis — gerakan bergulirnya tidak terverifikasi (§8A baris 3 BELUM TERAMATI).
6. **Teks gate "Unlock the rest" ditulis sampai titik terpotong.** "…unsubscribe a…" — tidak dilengkapi.
7. **Tombol "Subscribe" hero Data Drop tidak mengirim apa pun.** Alur setelah email diisi dan tombol diklik BELUM TERAMATI; di build tombol data-dead.
8. **Semua link/tombol lain data-dead.** Efek klik "Stories", "The Hidden Tab", "northstack44.example", "the data drop", "Subscribe" (footer), "Long Story Short", "Stories", "Financial reports", "Subscribe" (header Data Drop), "See all 175 →", "See all 163 →", "Play today's", "Close ×" BELUM TERAMATI — di build tidak terjadi apa-apa saat diklik.
9. **Kontradiksi angka dicatat kedua sisi.** "166 stories" vs "See all 175" vs "See all 163" dirender seperti ditampilkan, tidak direkonsiliasi.

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada harga (angka £18,000 / £27,000 / £250m adalah angka-angka studi esai, bukan harga jual).
- Tidak ada banner cookie.
- Tidak ada popup.
- Tidak ada login.
- Tidak ada keranjang atau checkout.

## Yang TIDAK diverifikasi

- Gerakan bar progres atas, band figur antrean, dan strip "Read by people at" (§8A baris 1–3).
- Efek klik semua tombol dan link (§8A baris 4–13).
- Alur lengkap newsletter setelah tombol diklik; isi di balik gate "Unlock the rest".
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
- Paragraf esai panjang di antara pernyataan verbatim (tidak direproduksi di laporan, tidak dirender di build).
