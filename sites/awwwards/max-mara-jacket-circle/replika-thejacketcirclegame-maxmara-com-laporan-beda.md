# Laporan Beda — Pebble Craft

- **URL:** https://pebblecraft.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-27-awwwards (laporan-inspeksi-batch-27.md) + replika-thejacketcirclegame-maxmara-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS, tanpa aset eksternal, tanpa preview/gambar; tanpa JS — situs aslinya sepenuhnya statis)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://pebblecraft.example) sebagai satu tampilan layar penuh: wordmark "Pebble Craft" tengah atas, headline raksasa "The Max Pebble Craft" (italic) di atas "Pebble Craft CIRCLE" (kapital tegak besar berjarak), subtitle italic, baris bawah "Turn on audio for an immersive gaming experience.", dan bar cookie hitam "Notice" di bawah (menutupi baris bawah, seperti di load kedua).
- Semua teks di build disalin verbatim dari laporan, termasuk teks cookie lengkap dengan "at any time You can consent" tanpa titik setelah "time".
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- Build tidak punya JS inline — tidak ada yang perlu di-node --check.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif: coral, darkred, dimgrey, black, white; font hanya sans-serif / serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Latar & huruf | Latar coral-merah solid, huruf merah gelap (burgundy gelap) | Nama warna CSS deskriptif: coral + darkred | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 2 | Bar cookie | Muncul di load kedua; load pertama TIDAK menampilkan banner | Bar cookie selalu tampil (keadaan load kedua), menutupi baris "Turn on audio…" | Keadaan load kedua yang direplika; perbedaan load 1 / load 2 dicatat di sini dan di spek §7.5. |
| 3 | Baris "Turn on audio…" | Tertutup banner cookie di load kedua | Tertutup bar cookie (bar fixed di bawah menutupi baris itu) | Sesuai keadaan load kedua. |
| 4 | Kontrol teks halaman | "0/5", tombol "toggle navigator", tombol tanpa nama, tombol "open jackets slider" hanya ada di teks halaman — TIDAK terlihat di screenshot mana pun | TIDAK diwujudkan sebagai konten tampil; hanya dicatat sebagai komentar HTML di dalam file build + didokumentasikan di spek §7.6/§12 dan di laporan ini | Sesuai aturan: teks data-halaman tidak masuk build sebagai konten tampil. |
| 5 | Klik kontrol | Klik "open jackets slider" ditolak (tidak terlihat); klik "toggle navigator" ditolak (tertutup lapisan lain); klik paragraf judul tidak terjadi apa-apa | Tidak ada kontrol yang bisa diklik di build (tidak ada elemennya) | Hasil klik yang teramati adalah "tidak terjadi apa-apa" — build mereplika keadaan itu dengan tidak menyediakan kontrolnya. |
| 6 | Halaman kedua | TIDAK bisa dicapai — hanya intro satu layar | Tidak ada halaman kedua di build | Tidak dikarang. |
| 7 | Animasi | Layar sepenuhnya statis ~4 menit; tidak ada animasi loading, tidak ada elemen bergerak, tidak ada marquee | Build statis (tanpa JS, tanpa animasi) | Sesuai observasi. |
| 8 | Tombol cookie | "Learn more and customize" dan "Accept" tidak diklik saat observasi | Tombol ditampilkan dengan data-dead (tidak melakukan apa-apa) | Efek kliknya BELUM TERAMATI. |
| 9 | Harga | TIDAK ADA harga di mana pun | Tidak ada harga di build | Tidak dikarang. |
| 10 | Footer | TIDAK ADA footer | Tidak ada footer di build | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi game / jackets slider — tidak bisa dibuka (banner cookie tidak boleh ditutup).
- TIDAK ADA arti / perilaku counter "0/5" — hanya ada di teks halaman.
- TIDAK ADA tombol audio — tidak ada tombol audio yang terlihat di situs aslinya.
- TIDAK ADA efek klik tombol cookie — tidak diklik saat observasi.
- TIDAK ADA halaman kedua, footer, harga, atau login — tidak dikarang.
