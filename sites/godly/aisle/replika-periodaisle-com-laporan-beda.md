# Laporan Beda — Tidewater Goods One (gabungan No. 366)

Perbandingan antara situs asli (laporan inspeksi batch 34 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header sticky | Logo kiri, menu "Shop All / Leakproof / Anti-Odor Undies New / Multi-Packs / Bralettes / Reusable Pads", ikon search / account / cart kanan, "TOTAL ITEMS IN CART: 0" | Header menempel dengan logo, menu, dan "Cart" + "TOTAL ITEMS IN CART: 0" | Tidak |
| 2 | Homepage | Bar Black Friday | "BLACK FRIDAY", "Extra 20% off at checkout with code:", "BIGFUN20.", "FREE shipping on orders over $99", "Shop Door Crashers", "Shop Top Deals", "Shop Multi-Packs", "Shop All Sale" | Bar gelap dengan semua teks dan tautan yang sama | Tidak |
| 3 | Homepage | Hero | Foto besar bralette biru pucat dan celana dalam biru di kiri, headline di kanan: "Black Friday Sale", "UP TO", "70% OFF", "SITEWIDE", teks sale, tombol "SHOP LEAKPROOF UNDIES" / "SHOP ALL SALE" | Blok warna polos pengganti foto, semua teks dan kedua tombol sama | Tidak — foto tidak direplika sebagai gambar |
| 4 | Homepage | Strip ulasan | Pita berulang "10,000+ 5-Star Reviews", "5-Star Reviews", "Pads", "Free US Shipping $99+", "60-Day Happiness Guarantee"; statis | Baris statis dengan kelima teks yang sama | Tidak |
| 5 | Homepage | New Arrivals | Carousel produk dengan tombol "Previous" / "Next"; nama dan harga tiap kartu tidak tertangkap jelas | Judul + tombol "Previous" / "Next" + kartu kosong tanpa nama/harga | Tidak — nama/harga tidak tercatat, tidak dikarang |
| 6 | Homepage | Shop by Category | Section ada; nama kategori tidak tercatat di laporan | Hanya judul section | Tidak — nama kategori tidak tercatat |
| 7 | Homepage | Shop by Absorbency | "Light", "Moderate", "Heavy", "Adjustable" | Keempat ubin dengan nama yang sama | Tidak |
| 8 | Homepage | Shop by Flow | Ubin "Heavy Flow", "Medium Flow", "Light Flow", "Spotting", "Postpartum" + harga "FROM $15", "FROM $25", "FROM $15", "FROM $34", "FROM $38", "FROM $19" | Lima ubin bernama dengan harga dalam urutan tampil + satu ubin berisi "FROM $19" tanpa nama flow | Tidak — nama flow ubin keenam tidak tercatat, tidak dikarang |
| 9 | Homepage | Best Sellers | Carousel produk dengan tombol "Previous" / "Next"; nama dan harga tiap kartu tidak tertangkap jelas | Judul + tombol "Previous" / "Next" + kartu kosong tanpa nama/harga | Tidak — nama/harga tidak tercatat, tidak dikarang |
| 10 | Homepage | "You don't need to give anything up." | Dua ubin video, tombol "Watch more", kontrol "Pause", catatan "Automatically displaying next slide"; slide tidak terlihat maju | Dua blok statis + "Watch more"; tanpa video, tanpa kontrol "Pause" | Tidak — video tidak pernah terlihat bergerak |
| 11 | Homepage | Shop Black Friday Deals | Section ada | Hanya judul section | Tidak — isi section tidak tercatat di laporan |
| 12 | Homepage | The Tidewater Goods One Difference | Tiga fitur berikon: "Leakproof, Guaranteed" + "The only FDA-registered leakproof undies in the US"; "Prebiotic Anti-Odor" + "The only anti-odor undies that use prebiotics to stop odor at the source"; fitur ketiga tidak bernama di laporan | Dua fitur dengan teks lengkap; fitur ketiga tidak dibangun | Tidak — fitur ketiga tidak tercatat |
| 13 | Homepage | Certified Safe & Sustainable | Empat logo sertifikasi; "Our fabrics are certified free of harmful chemicals and dyes, so there are no PFAS, no silver, no zinc." | Judul + teks lengkap; tanpa logo | Tidak — logo tidak bernama di laporan |
| 14 | Homepage | Logo-logo pers | Logo pers tampil | Tidak dibangun | Tidak — logo tidak bernama di laporan |
| 15 | Homepage | What People Are Saying | Carousel testimoni, dua kutipan tercatat | Dua kutipan tampil statis | Tidak |
| 16 | Homepage | The Tidewater Goods One Blog | Tiga judul artikel | Tiga judul tampil | Tidak |
| 17 | Homepage | The Tidewater Goods One Club / newsletter | "Join the Tidewater Goods One Club and get 15% off your first order, early access to sales, period education, exclusive content, and more.", "SIGN UP TO STAY IN THE KNOW", kolom "Email", tombol "Sign up" | Semua teks + kolom email + tombol "Sign up" (tidak diisi) | Tidak |
| 18 | Homepage | Footer | Kolom "Shop", "Explore", "Support", tautan-tautan footer, "© 2026", "Tidewater Goods One" | Semua kolom dan tautan tampil; bar bawah "© 2026 Tidewater Goods One" | Tidak |
| 19 | Homepage | Pop-up marketing | "POPUP Form", "UNLOCK AN EXTRA 20% OFF EVERYTHING (INCLUDING SALE)", "BLACK FRIDAY IS ON · UP TO 70% OFF SITEWIDE · EXTRA 20% OFF WITH CODE BIGFUN20 · FREE SHIPPING OVER $99 ·", "UNLOCK YOUR 20% OFF", "No thanks, I'll pay full price"; ditutup dengan "Close dialog" | Tidak ada di build | Tidak — pop-up TIDAK PERNAH direplika; teks lengkap hanya §12 |
| 20 | Homepage | Teaser kiri bawah | "UNLOCK AN EXTRA 20% OFF", tombol "Close teaser"; dibiarkan terbuka | Tidak ada di build | Tidak — teaser TIDAK direplika; teks hanya §12 |
| 21 | Shop All | Halaman kedua | Breadcrumb "Shop > All > Leakproof Underwear", heading "All Leakproof Underwear", teks intro + "#SaveTheTide", 4 tautan kategori, "Filter", "Sort by: Featured", 18 produk dengan sale/regular/diskon | Semua teks + ke-18 produk dengan sale price / regular price / diskon verbatim | Tidak |
| 22 | Semua | Cookie banner | Tidak ada yang terlihat pada tampilan mana pun | Tidak ada di build | Tidak |
| 23 | Semua | Audio | Tidak ada audio | Tidak ada elemen audio di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Nama dan harga kartu produk New Arrivals / Best Sellers: tidak tertangkap dengan jelas di tampilan yang tersimpan — kartu dibangun kosong, tanpa nama/harga yang dikarang.
- Nama flow ubin keenam Shop by Flow: harga "FROM $19" tercatat, namanya tidak — ubin dibangun hanya dengan harga.
- Nama kategori "Shop by Category", nama fitur ketiga "The Tidewater Goods One Difference", nama logo sertifikasi dan logo pers: tidak tercatat di laporan — tidak dibangun.
- Foto hero, foto produk, dan video: tidak direplika sebagai gambar/video — diganti blok warna polos; video tidak pernah terlihat bergerak di browser.
- Pop-up marketing dan teaser: TIDAK PERNAH direplika di build sesuai aturan proyek; teks lengkap hanya di §12 spesifikasi.
- Durasi marquee: nilai `--marquee-speed` tidak ditemukan di CSS maupun HTML — tetap "tidak tercatat".
- Nilai durasi terminal (default 0.24s, fast 0.0625s, medium 0.15s, slow 0.2s; submenu 0.36s; shimmer 1.25s; atc-spin 0.7s; hero-content-in 0.5s) tidak dipetakan ke baris §8A mana pun karena browser tidak melihat gerakan apa pun.
