# Laporan Beda — LatticeCore Studio (gabungan No. 440)

Perbandingan antara situs asli (laporan inspeksi batch 48 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Wordmark putih "LatticeCore Studio" + mark kecil; nav abu-abu "Products", "Partners", "Developers", "Resources", "Company"; "Sign In" (abu-abu), "Demo" (oranye-merah) | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | Latar hitam; headline "LatticeCore Studio is the embedded financial OS" / "powering businesses on your platform" ("LatticeCore Studio is" oranye-merah, sisanya putih); subhead abu-abu "Smart embedded tools that keep your customers' cash flowing so they never need to go anywhere else"; tombol oranye "Book a demo" kiri bawah; foto besar wanita berkepang di kanan; label kecil "scroll" tengah bawah | Sama, verbatim; hero pinned full-screen (tinggi satu viewport, tetap di tempat saat scroll); foto berupa placeholder berlabel | Tidak |
| 3 | Homepage | Menu Products | Klik "Products" membuka menu instan, semua grup mengembang sekaligus: Products: "Capital"; Partners: "Our partners", "Small business"; Developers: "Experience", "Documentation"; Resources: "Articles", "Press", "News", "FAQs", "Media Kit", "API Docs"; Company: "About", "Leadership", "Careers", "Contact" | Sama, verbatim; menu terbuka instan tanpa transisi | Tidak |
| 4 | Homepage | Bagian bawah | TIDAK PERNAH terlihat — scroll tidak bergerak melewati hero yang pinned; teks tidak dikutip | TIDAK dibangun — hanya §12 | Tidak — jangan direkonstruksi |
| 5 | Homepage | Footer | Tidak tercapai di screenshot mana pun; tidak ada teks footer yang dikutip | TIDAK dibangun | Tidak |
| 6 | Homepage | Animasi §8A | 0/5 terverifikasi — scroll pinned, menu instant, loading Capital, hover Demo, reload; semua BELUM, durasi tidak tercatat | Tanpa animasi; tidak ada gerakan yang ditambahkan | Tidak |
| 7 | Homepage | Cookie banner | Tidak ada banner cookie yang terlihat | TIDAK dibangun | Tidak |
| 8 | Capital | Headline + subhead | "LatticeCore Studio is capital that drives growth for you and your customers" ("LatticeCore Studio is" oranye-merah), "Give your customers fast, frictionless access to capital so they can grow faster. Because when they grow, so do you." | Sama, verbatim, sebagai view kedua dalam file yang sama | Tidak |
| 9 | Capital | Tombol | "Watch the video" (abu-abu gelap), "Book a demo" (oranye) | Sama, verbatim | Tidak |
| 10 | Capital | Kartu Capital Offer | Pill "Available", "$30,000" dari "$100,000", progress bar, "30% Requested", "Available 70%", kartu-kartu bertumpuk, panel gradien merah-ke-biru | Sama, verbatim; progress bar 30% | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Bagian bawah homepage (global solution, logo partner, kartu produk, statistik, studi kasus, footer) tidak bisa diverifikasi lewat screenshot karena scroll tidak maju melewati hero yang pinned — TIDAK dibangun, TIDAK direkonstruksi dari page data; hanya §12.
- Footer homepage tidak tercapai — tidak ada teks footer yang dikutip, tidak dibangun.
- Foto hero berupa blok placeholder netral berlabel — tidak ada foto asli yang dipakai.
- Delay loading hitam ~10 detik sebelum halaman Capital tampil adalah perilaku loading, bukan animasi terukur — tidak dibangun sebagai animasi.
- Durasi generik dari CSS (token Chakra 100/150/200/300/400 ms, opacity 0,3 s ease-in-out) adalah nilai CSS situs, BUKAN klaim bahwa item §8A.1–5 punya durasi — kelima item §8A tetap "tidak tercatat".
- Durasi keyframe `optimizedMapScroll` tidak tercatat (tidak ada pemakaian `animation:` yang mengacunya di CSS yang terambil).
- Judul halaman (title tag) homepage tidak dikutip verbatim dalam laporan — tidak dikarang.
- Tidak ada banner cookie yang terlihat di situs ini — tidak ada yang dibangun.
