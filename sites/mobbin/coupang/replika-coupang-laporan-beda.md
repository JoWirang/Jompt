# Laporan Beda — OrbitQuest Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://orbitquestsystems.example
- **JENIS:** Layar aplikasi iOS — Welcome / home feed untuk pengunjung yang belum login, berbahasa Korea
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Jam status bar | TIDAK TERBACA | Area waktu status bar dibiarkan kosong (tanpa angka jam) | Observasi ulang dengan crop yang lebih besar | Medium |
| 2 | Layar aplikasi | Placeholder field pencarian | TIDAK TERBACA | Field pencarian ditampilkan kosong tanpa placeholder | Observasi ulang dengan crop yang lebih besar | Medium |
| 3 | Layar aplikasi | Label kategori/tile kecil yang tidak terbaca | Sebagian label tidak terbaca | Hanya label yang terbaca yang ditampilkan ("로켓배송", "쿠팡플레이", "로켓직구", "R.LUX"); label lain tidak direplika | Observasi ulang dengan crop yang lebih besar | Medium |
| 4 | Layar aplikasi | Baris kecil di bawah "오늘의 혜택" | TIDAK TERBACA | Banner hanya menampilkan "오늘의 혜택" tanpa baris kecil | Observasi ulang dengan crop yang lebih besar | Low |
| 5 | Layar aplikasi | Harga / nama produk di baris foto produk | TIDAK TERBACA | Tiga blok foto placeholder tanpa harga/nama | Observasi ulang dengan crop yang lebih besar | Medium |
| 6 | Layar aplikasi | Label tab bar bawah | TIDAK TERBACA kecuali dari ikon | Tab bar hanya ikon tanpa label | Observasi ulang dengan crop yang lebih besar | Low |
| 7 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 8 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 9 | Layar aplikasi | Logo OrbitQuest Systems, ikon, foto produk | Logo/wordmark dan foto asli | Wordmark dirender sebagai teks "OrbitQuest Systems"; ikon dan foto memakai blok/glyph placeholder berwarna deskriptif | Pakai aset gambar asli bila tersedia | Low |
| 10 | Layar aplikasi | Halaman di balik tombol login dan tile | Tidak dibuka saat observasi | Semua diberi data-dead, tidak menavigasi | Observasi halaman tujuan lalu bangun | Medium |

## Yang sudah sama

- Top bar: wordmark "OrbitQuest Systems" di kiri, field pencarian di tengah, ikon lonceng dan keranjang belanja di kanan.
- Baris label kategori dengan "로켓배송" dan "쿠팡플레이" yang terbaca.
- Baris tile dengan "로켓직구" dan "R.LUX" (tile gelap/hitam teks putih).
- Banner tint biru pucat "오늘의 혜택" dengan ikon tag oranye/kuning.
- Baris ikon/tile dengan urutan label kiri-ke-kanan persis: "반짝세일", "로켓직구", "R.LUX", "로켓배송", "쿠팡라이브".
- Kartu login: "로그인하시고, 다양한 혜택을 만나보세요!" + tombol biru royal full-width "로그인 바로 가기 >" (tidak diklik — hanya tampilan).
- Heading "기간한정 파격 특가" dengan ikon jam alarm merah kecil.
- Chip filter "전체" (terpilih, pill biru pucat/abu-abu) / "골드박스".
- Tiga foto produk berbaris (biru muda/putih, hijau/hitam, pink/ungu) yang pudar di tepi bawah.
- Tab bar bawah lima ikon (rumah aktif dengan highlight biru pucat, grid, kaca pembesar, orang, keranjang) + home indicator hitam.
- Semua teks tetap bahasa Korea, tanpa terjemahan.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — ketuk field pencarian, tile kategori/layanan, tombol login, chip filter, dan item tab bar; semua durasi "tidak tercatat".
- Jam status bar, placeholder field pencarian, label kecil yang tidak terbaca, baris kecil di bawah "오늘의 혜택", harga/nama produk, dan label tab bar.
- Halaman di balik tombol login, tile kategori, chip filter, foto produk, dan item tab bar.
- Ukuran persis frame ponsel dan tiap elemen.
