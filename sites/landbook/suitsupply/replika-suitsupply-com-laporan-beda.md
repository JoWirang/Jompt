# Laporan Beda — Hearth & Mill Press (hearthmillpress.example)

- Nomor gabungan: 320 (DPS-500 #120), Landbook.
- Sumber: laporan inspeksi batch 24 (observasi live 27 Nov 2026) + inspeksi terminal batch 24 (27 Nov 2026).
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Header: menu, search, "Hearth & Mill Press" di tengah, akun, favorit, keranjang. Header transparan dengan teks putih di atas hero dan berubah menjadi putih dengan teks hitam saat scroll — sebagai keadaan scroll (JS), bukan animasi.
2. Judul halaman "Tailored Suits & Custom Suits for Men" sebagai H1 tersembunyi (sr-only), sesuai situs asli (H1 memakai class sr-only di HTML mentah).
3. Hero: placeholder foto berlabel (pria bersetelan double-breasted mustard bernyanyi ke mikrofon vintage, pemain trompet, tirai beludru hijau, lampu panggung hangat); tautan di sisi kiri: "New Arrivals", "Suits", "Pants", "Knitwear & Sweaters", "Coats & Vests", "Jackets & Blazers", "Tuxedos", "Shirts", "Polos & T-Shirts", "Shoes", "Accessories".
4. "Latest in Suits" (placeholder foto), "Tuxedo Collection", "The Outerwear Guide", "The Gift Edit" sebagai placeholder berlabel.
5. Blok layanan hitam: "Don't just fit in, find your own perfect fit.", "Get personalized styling and fit advice.", "The most comprehensive Custom Made program.", "Skip the fitting room with Size Passport.", "Alterations by our expert in-store tailors."
6. "Find your nearest store" "Visit one of our 150 stores worldwide" "for customizations, fittings & styling advice." "Find store"; "Get personal style advice" "Have a style or fit question? Chat online or book an appointment in our store." "Ask a style expert"; "Free shipping & returns" "Enjoy free shipping on every order." "Or pick-up in your nearest store."; "Get your perfect fit" "In-store alterations done within" "30 minutes to 3 days."; "Get the latest on products and styling" dengan kolom email.
7. Footer: kontak "WhatsApp:" "+31 655 110 516", "Call:" "+1 844 328 9234" "FREE", "Email:" "hello@hearthmillpress.example"; kolom "Shop By", "Support", "Services", "About"; negara "US", bahasa "English".
8. Halaman Suits sebagai tampilan kedua di file yang sama (tautan "Suits" di hero): "Suits for Men", "Whether it's a lightweight, unconstructed cotton... Read more" [terpotong di data halaman, apa adanya], carousel kategori "Classic Suits", "Perennial Suits", "Winter Suits", "Luxury Suits", "Wedding Suits", "Tuxedo Suits", "Wrinkle-Free Suits", "Filter", 6 produk dengan harga dan detail verbatim, bagian "Men's Suits" dan "Men's Suits FAQ".

## Yang tidak direplika / berbeda

1. Dialog cookie ("Cookie settings" — "By choosing 'Accept', you agree to the storing of cookies …" — tombol "Accept All", "Only necessary cookies", "Settings") TIDAK ada di build (hanya §12 spesifikasi).
2. Semua foto (hero, koleksi, produk) adalah placeholder berlabel, bukan gambar asli.
3. Hover menu/search tidak terverifikasi (terhalang dialog cookie di observasi) — di build menu dan search tampil sebagai kontrol tanpa dropdown yang diklaim.
4. Tombol carousel ("Previous"/"Next") di halaman Suits tidak diuji di observasi — di build tampil sebagai kontrol tanpa perilaku yang diklaim.
5. Durasi animasi: situs ini jujur statis (0 Terverifikasi); semua sel durasi "tidak tercatat". Nilai CSS terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt final.
6. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
