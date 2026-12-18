# LAPORAN BEDA — Terra & Clay Nine (terraclaynine.example)

- No. gabungan: 287
- URL: https://terraclaynine.example
- Batch: 18 DPS — observasi 27 Nov 2026
- Build: index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal)

Tabel ini mencatat setiap perbedaan antara replika (build) dan situs asli. Yang tidak tercantum di sini berarti direplika sesuai spesifikasi.

| No. | Aspek | Situs asli (teramati) | Replika (build) | Alasan |
| 1 | Foto produk | Foto produk asli (hitam-putih dan berwarna) | Placeholder berlabel per produk (nama + harga) | Tidak ada aset asli yang dipakai; foto tidak direplika |
| 2 | Hero carousel | 2 slide berpindah otomatis dengan fade/slide; indikator 1 of 2 → 2 of 2 | JS mengganti slide otomatis dengan fade; indikator 1 of 2 / 2 of 2 | Transisi teks kini terukur 1000ms ease-in-out (dari CSS via inspeksi terminal); interval ganti slide otomatis tetap tidak tercatat; interval di build adalah placeholder implementasi |
| 3 | Load fade-in dari abu-abu | Saat reload, area hero abu-abu/kosong dulu lalu konten muncul | TIDAK diimplementasikan sebagai animasi | Perilaku load lambat, bukan animasi (§8A BELUM TERAMATI) |
| 4 | Carousel press "Seen at" | 7 item berputar horizontal | JS memutar 7 item horizontal secara berurutan | Durasi "tidak tercatat"; interval di build adalah placeholder implementasi |
| 5 | Video Inspo | 6 tile video pendek ("BLACK WEEK", durasi 0:29/0:31/0:12/0:30/0:14/0:15, kanal "Terra & Clay Nine") | Tile placeholder berlabel dengan judul + durasi, tanpa playback | Playback tidak terverifikasi saat observasi |
| 6 | Tab "Bestsellers", "Sale", "Sets" | Tab ada; isinya tidak tercatat | Ditampilkan sebagai tombol tanpa perpindahan | Isi tab tidak tercatat; hanya "New Arrivals" yang didokumentasikan |
| 7 | Kontrol "Previous / Next" (tab produk, "Trending Now") | Ada; gerakan otomatis tidak teramati | Ditampilkan; tidak menggerakkan apa pun | Gerakan tidak teramati (§8A BELUM TERAMATI) |
| 8 | Hover tab "Bestsellers" | Terhalang pop-up notifikasi dan banner cookie; efek tidak dapat teramati | Tidak ada efek hover | Sesuai observasi (§8A BELUM TERAMATI) |
| 9 | Banner cookie | Ada (kiri bawah): teks cookie + tombol "Accept all", "No, adjust", "Deny" | TIDAK ada di build | Aturan: banner cookie/persetujuan tidak pernah direplika; teks hanya di spesifikasi §12 |
| 10 | Pop-up notifikasi | Muncul saat scroll: "Allow notifications…" + "No, thank you / Allow" | TIDAK ada di build | Aturan: pop-up tidak pernah direplika; teks hanya di spesifikasi §12 |
| 11 | Laci keranjang | Teks teramati: "Your Cart", "Discounts -", "Total (tax incl.) SAR0.00", "View Shopping Bag", "Checkout" | Hanya tombol "Cart (0)"; laci tidak dibangun | Interaksi membuka laci tidak diuji |
| 12 | Bar pengiriman terpotong | Di layar observasi bar tampak terpotong: "…Under 79.00€: 21…" | Ditampilkan lengkap sesuai teks yang tercatat di laporan ("Free delivery to Saudi Arabia from 149.00€ \| 79.00€–149.00€: just 13.99€ shipping \| Under 79.00€: 21.99€") | Teks lengkap tercatat di laporan; pemotongan di layar adalah efek bar yang bergulir, bukan isi yang hilang |
| 13 | Kutipan "Featured posts" | Terpotong di tengah kalimat ("a…", "Instead, —", "stays p…", "saturated colors —") | Ditampilkan persis seperti terpotong | Jangan dilengkapi |
| 14 | "Sign in" | Tautan; tidak dicoba | Ditampilkan sebagai tautan tanpa fungsi | Tidak ada percobaan masuk |
