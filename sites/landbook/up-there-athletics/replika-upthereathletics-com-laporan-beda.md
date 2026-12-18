# Laporan Beda — Arunika Lab (arunikalab.example)

- Nomor gabungan: 319 (DPS-500 #119), Landbook.
- Sumber: laporan inspeksi batch 24 (observasi live 27 Nov 2026) + inspeksi terminal batch 24 (27 Nov 2026).
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Bar pengumuman hitam, teks hijau terang: "adidas Adizero Evo SL ATR by UT x UTA | Live Now" berulang, bergeser ke samping (marquee). Kecepatan geser di build adalah placeholder implementasi (tidak terukur; tidak tercatat di laporan maupun di data terminal).
2. Header: "Arunika Lab®" ("Arunika Lab" hijau), "Shop", "Brands", "News", "SEARCH", "USD $", ikon akun dan tas.
3. Garis bawah "Brands" muncul saat hover — sebagai keadaan hover (CSS), bukan animasi.
4. Hero dua panel sebagai placeholder berlabel (sepatu norda di atas kerikil; pelari adidas).
5. "LATEST" dengan 6 produk dan harga AUD verbatim: "Satisfy PeaceShell™ Running Cap – Ghost" "$90.00 AUD", "Hoka Mafate X" "$359.99 AUD", "Nike Pegasus Premium" "$310.00 AUD", "adidas Adizero Evo SL ATR" "$320.00 AUD", "Hoka Rocket X Trail" "$380.00 AUD", "Satisfy MothTech™ T-Shirt" "$230.00 AUD".
6. "SEASONAL" dengan 6 judul verbatim; "NEWS" bertanggal "24.11.26", "20.11.26", "18.11.26", "10.11.26", "07.11.26", "23.10.26".
7. Label vertikal "UP Arunika Lab" di tepi kanan halaman.
8. Footer: alamat dan jam kedua toko, telepon, "ONLINE ENQUIRIES" "hello@arunikalab.example", tautan "ABOUT US", "TERMS AND CONDITIONS", "RETURNS AND EXCHANGES", "SHIPPING AND DELIVERY", "PRIVACY AND COOKIES POLICY", "SITEMAP", "PAYMENTS" "MASTERCARD" "VISA" "AMEX" "PAYPAL" "AFTERPAY" "ZIP PAY", newsletter footer "SIGN UP TO OUR NEWSLETTER" "FOR CONSTANT UPDATES:", "INSTAGRAM", "FACEBOOK", "TO TOP".
9. Halaman About Us sebagai tampilan kedua di file yang sama (tautan "ABOUT US" di footer): "About Us", kedua lokasi dengan jam dan kontak, "GET DIRECTIONS", awal cerita "Arunika Lab was born from a love of running and a belief that everyone belongs on the start l" [terpotong di data halaman, apa adanya]; gambar utama sebagai placeholder berlabel (masih memuat di observasi).

## Yang tidak direplika / berbeda

1. Tidak ada banner cookie di situs ini (tidak terlihat) — tidak ada yang direplika.
2. Pop-up newsletter ("Don't get left behind..." "Never miss a release, sale or event." "First Name" / "Last Name" / "Enter Your Email..." "Road" / "Trail" / "Both" "Sign Up" …) TIDAK ada di build (hanya §12 spesifikasi), meskipun geseran masuknya terverifikasi — pop-up tidak pernah direplika.
3. Semua foto (hero, produk, About) adalah placeholder berlabel, bukan gambar asli.
4. Hover "Shop" di header tidak membuka dropdown — sesuai observasi (tidak ada yang terbuka).
5. Hover produk "LATEST" pertama tidak mengubah apa pun — sesuai observasi.
6. Durasi animasi: tidak ada durasi yang terukur untuk marquee maupun geseran pop-up (tidak ada nilai marquee/pop-up di data terminal); semua sel durasi "tidak tercatat".
7. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
