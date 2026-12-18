# Laporan Beda — LedgerNorth (replika vs asli)

- **URL asli:** https://ledgernorth.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 35. Semua teks yang tercatat di laporan disalin verbatim ke build, termasuk typo testimoni ("LedgerNorth offers a very a smooth onboarding flow for me.", "where could expect it to fail in other apps", "When your in the crypto world", "Get setup instantly", "paid inUSDC") dan semua teks yang terpotong (body fitur "Why LedgerNorth", langkah 01, limit Food delivery dan Gaming). Kontradiksi situs asli disimpan kedua sisi tanpa direkonsiliasi. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Foto/gambar asli diganti placeholder.** Foto hero (ponsel dengan kartu LedgerNorth di atas latar biru dengan token/chip biru), video produk (seseorang memegang ponsel), foto hero Cashback (perempuan muda ber-headphone memegang kantong kertas berisi roti di samping mobil kuning), dan logo partner diganti panel/placeholder deskriptif berwarna dengan label "[image]" / "[video]" / "[photo]". Gambar asli tidak bisa dipakai ulang.
2. **Video produk diganti placeholder statis.** Di situs asli video di seksi produk bermain; di build diganti panel "[video] A person holding a phone" (tidak ada video yang diputar).
3. **Carousel headline hero.** Di situs asli headline berputar otomatis; di build rotasi dibuat dengan interval 3 detik (durasi asli "tidak tercatat" di laporan, jadi nilai ini adalah pendekatan).
4. **Ponsel hero.** Di situs asli ponsel tampil miring/di tengah rotasi; di build ponsel dibuat miring 6° dan bergantian miring −4° setiap 3 detik (pendekatan; sudut dan durasi asli tidak tercatat).
5. **Key i18n mentah kartu Supermarkets dan Everything else.** Di situs asli ketiga kartu (Restaurants, Supermarkets, Everything else) menampilkan raw key yang belum diterjemahkan. Laporan hanya mencatat verbatim key contoh kartu Restaurants ("offersCards.restaurantsCard.title-offersCards.restaurantsCard.subtitle-0") — key itu dirender verbatim di kartu Restaurants. Key untuk kartu Supermarkets dan Everything else tidak tercatat verbatim di laporan, jadi di build kedua kartu itu diberi label jujur "[untranslated text key shown on the live site — key not recorded verbatim]" — key-nya tidak di-invent.
6. **Kalkulator Cashback.** Di build kalkulator menampilkan nilai default "$350" → "$4" seperti tercatat di laporan. Perilaku saat nilai diubah BELUM TERAMATI, jadi kalkulator di build tidak menghitung ulang (nilai statis).
7. **Jawaban FAQ homepage.** Di situs asli jawaban FAQ tertutup; di build hanya 17 pertanyaan yang dirender (jawaban tertutup, tidak bisa dibuka). Teks jawaban yang terlihat di laporan hanya dicatat di spek §7, bukan di build.
8. **Judul "Cashback FAQ".** Daftar aturan di halaman Cashback diberi judul "Cashback FAQ" di build mengikuti penyebutan di laporan ("Cashback FAQ adds rules"); judul persis di layar tidak tercatat di laporan.
9. **Banner cookie hanya di homepage.** Sesuai laporan: banner cookie ada di view homepage, TIDAK ADA di view Cashback.
10. **Bendera Union Jack.** Di header asli "EN" disertai bendera Union Jack; di build hanya teks "EN" (bendera tidak digambar ulang).
11. **Animasi didekati, bukan diukur.** Konten fade/slide in saat scroll direplikasi dengan pendekatan; durasi/easing tidak tercatat di laporan ("tidak tercatat").

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada harga plan / biaya berlangganan yang dipublikasikan (hanya angka cashback, rate tabungan, dan jumlah token/pengguna).
- Tidak ada form, keranjang, atau checkout.
- Tidak ada banner cookie di halaman Cashback.
- Tidak ada popup selain banner cookie di homepage.

## Yang TIDAK diverifikasi

- Efek klik semua tombol dan link (lihat spek §8A baris 5–19).
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
- Body fitur "Why LedgerNorth" yang terpotong, jawaban FAQ yang tertutup, langkah 01 yang terpotong, dan limit Food delivery / Gaming yang terpotong (lihat spek §12).
- Screenshot setelah scroll sangat blur/tidak terbaca di gambar (hanya banner cookie tajam); teks dikutip dari data halaman dan sepenuhnya terbaca di sana (lihat spek §12).
