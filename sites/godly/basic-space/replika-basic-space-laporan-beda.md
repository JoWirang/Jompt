# Laporan Beda — cairnprovisionsgroup.example (gabungan No. 380)

Perbandingan antara situs asli (laporan inspeksi batch 36 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip atas + header | Strip biru "Download the app to get the full experience" (bergaris bawah); header "cairnprovisionsgroup.example" + "Sellers", "All", "Design", "Art", "Womens", "Mens", "cairnprovisionsgroup.example NY" + "Search", "Account", "Cart" | Sama, verbatim; strip biru, header lengkap | Tidak |
| 2 | Homepage | New Arrivals | 13 produk (7 + 6) verbatim, penjual + judul + harga; tombol panah kanan untuk menggeser baris | Sama, verbatim, 13 kartu; gambar sebagai kotak placeholder netral; panah menggeser baris secara instan | Tidak |
| 3 | Homepage | Tiga bagian fitur | "Obsessively Curated" + "Shop the new luxury featuring the best of the best in Design, Style, and Art." + "Shop Now"; "Sellers You Can Trust" + "Access our exclusive community of trusted sellers, hand-picked by our team." + "Shop Sellers"; "Shipping Tailored to You" + "We take extra care with your orders with custom shipping options and premium, white glove service offered at checkout." + "Learn More" | Sama, verbatim | Tidak |
| 4 | Homepage | Footer newsletter | Section footer ASLI: "Subscribe to our newsletter for early access and exclusive content" + kolom "Email address..." + tombol panah submit | Sama, verbatim; dibangun; pengiriman dicegah | Tidak |
| 5 | Homepage | Footer | "© 2026 cairnprovisionsgroup.example Inc. All rights reserved."; "Own The Future."; tautan "FAQ", "Contact Us", "Instagram", "Press", "Legal & Policies", "Register / Sign In", "Orders", "Terms & Conditions", "Careers" | Sama, verbatim | Tidak |
| 6 | Homepage | Pop-up member | "Become a member for early access and exclusive content. Join The Club" — muncul instan, ditutup via X | TIDAK di build — hanya §12 | Tidak — pop-up tidak direplika |
| 7 | Homepage | Pop-up newsletter | "Subscribe to our newsletter instead." + "Join 100,000+ collectors and creators..." + "Sign Up" + "No thanks, I'll just browse." — muncul instan setelah pop-up pertama ditutup | TIDAK di build — hanya §12 (berbeda dari section newsletter footer yang dibangun) | Tidak — pop-up tidak direplika |
| 8 | Homepage | Panel Amanda | "Hi, I'm Amanda, your VIC advisor. What can I help you discover today?" + "Close assistant"; collapse menjadi tab vertikal "Ask Amanda" | TIDAK di build — hanya §12 | Tidak — panel asisten tidak direplika |
| 9 | Homepage | Hover Sellers / All | Hover 2× masing-masing: tidak ada perubahan, menu tidak terbuka terlihat | Tidak ada efek hover di build (statis) | Tidak |
| 10 | Homepage | Scroll | Baris produk + 3 bagian fitur muncul biasa, tanpa fade/slide/parallax | Sama; konten muncul biasa saat scroll, tanpa animasi | Tidak |
| 11 | Homepage | Load | Halaman muncul seketika; gambar produk sempat pending/blank lalu termuat | Sama; tampil seketika; gambar sebagai placeholder netral | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 12 | FAQ | Halaman kedua | "FAQ" lengkap; sebagian jawaban [cut off] → BELUM TERAMATI | Didokumentasikan di spesifikasi §10; tidak dibangun sebagai halaman terpisah di build | Tidak — build hanya homepage |
| 13 | Semua | Cookie banner | Tidak ada yang terlihat selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kedua pop-up (member + newsletter) dan panel Amanda + tab "Ask Amanda": HANYA §12, tidak dibangun — pop-up bukan bagian halaman, dan section newsletter footer (§7) adalah elemen berbeda yang dibangun.
- Gambar produk: sempat pending/blank saat load — build memakai kotak placeholder netral + penjual/judul/harga verbatim, tanpa gambar.
- Daftar panjang kategori di bawah "All": ada di data halaman tetapi menu lengkapnya tidak terlihat terbuka — hanya §12, tidak dibangun.
- Jawaban FAQ yang [cut off] BELUM TERAMATI — tidak dilengkapi; hanya fragmen jawaban "Shipping & Delivery" yang terlihat yang direproduksi di spesifikasi §10.
- Kandidat durasi CSS panel Amanda (lebar 200ms / transform 250ms, launcher 220ms) dicatat sebagai kandidat saja di section INSPEKSI TERMINAL pada prompt final — observasi mencatat collapse instan, sehingga nilai itu TIDAK dimasukkan ke durasi §8A; semua durasi §8A tetap "tidak tercatat" dan build statis.
- Class `animate-*` (0.5–2.4s) hampir tidak dipakai elemen homepage mana pun; satu-satunya `animate-fade-out-up` di HTML ada di JSON LiveView untuk modal `#LoginOrSignUp`, bukan pop-up homepage — tidak dipakai.
