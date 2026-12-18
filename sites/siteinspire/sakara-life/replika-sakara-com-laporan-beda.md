# Laporan Beda — Loom & Field Digital (replika vs situs asli)

- **URL:** https://loomfielddigital.example
- **JENIS SITUS:** e-commerce nutrisi/kesehatan
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-13-siteinspire (laporan-inspeksi-batch-13.md) + replika-sakara-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman produk Metabolism Super Powder sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, produk | Hero, produk, artikel | Foto / video asli (perempuan sweater krem memegang mangkuk pink, foto produk, foto artikel) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto/video asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Hero, announcement bar | Carousel hero 2 slide dan announcement bar 3 pesan berputar dengan interval asli | Interval rotasi placeholder (5 detik di build) — interval persis tidak tercatat di observasi | Ukur interval persis dari situs asli bila memungkinkan | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | "Recommended Reading" | Gambar artikel ke-4 ada di halaman (tidak terlihat di posisi scroll itu) | Placeholder berlabel "gambar kartu keempat tidak terlihat di posisi scroll itu (BELUM TERAMATI)" | Scroll ke posisi artikel ke-4 di situs asli dan tambahkan gambarnya | Low |
| 5 | Homepage | "Science-Backed Supplements" | Panel gelap dengan foto bahan + caption "The Science of Feeling Good" + kalimat (sebagian terpotong di capture) | Panel gelap dengan catatan "kalimat di area ini terpotong di capture — BELUM TERAMATI" | Baca kalimat lengkap panel gelap di situs asli dan tambahkan | Low |
| 6 | Semua | Semua | Homepage + halaman produk sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman produk sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Hero | Durasi / easing transisi carousel hero persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Announcement bar 3 pesan berputar: "Use code HOLIDAY26 at checkout for 25% off Level II: Detox, Pack of Weeks, the first week of a Signature Nutrition Program Subscription, and select supplements. Exclusions apply. SHOP HOLIDAY SALE" / "Free shipping on all orders" / "HOLIDAY26: 25% off Level II: Detox, Pack of Weeks, the first week of a Signature Nutrition Program Subscription, and select supplements."
- Header: nav "Shop", "Meal Programs", "Learn", "About Us"; wordmark "Loom & Field Digital" di tengah; kanan "Search", "Log In", "Cart (0)".
- Cookie banner verbatim ("We use cookies and similar technologies to run this website...") dengan tombol "Decline", "Accept all cookies", link "Cookie Preferences"; "Decline" diklik.
- Pop-up full-screen "Unlock Mystery Offer" ("Enter email to unlock", "Reveal Your Gift", "GET A FREE GIFT FROM OUR HOLIDAY WISHLIST", "NO THANKS") — ditutup tanpa isi; teaser kecil "Unlock Offer" tetap di kiri bawah.
- Hero carousel 2 slide: slide 1 "LEVEL II: DETOX" / "Rejuvenation > Deprivation" / "A 5-day doctor-designed reset that rebuilds your gut, metabolism, and energy from the inside out. No juice cleanse. No hunger." / "25% OFF WITH CODE HOLIDAY26" / "START YOUR DETOX" / "The detox your body actually wants." / "LEVEL II: DETOX" / "25% OFF" / "Your 5-day, doctor-designed detox program."; slide 2 "Self-Care Is a Gift" / "Now through November 30, save 25% on select supplements, the first week of Signature Nutrition Programs, Level II: Detox, and Packs of Weeks. Treat yourself (or someone you love) with code HOLIDAY26." / "SHOP HOLIDAY SALE" / "START YOUR DETOX". Tombol "Pause" + dot carousel.
- "SHOP OUR BEST SELLERS" + "SHOP ALL": 5 produk (Metabolism Super Powder "30 servings (2-pack) — From $98" + "30-day supply"; Metabolism Super Bar "12 bars — From $57"; The Foundation "1-month supply — $105"; Detox Water Drops "2 pack — $32"; Protein Super Bar "12 bars — From $57") — semua "ADD TO CART" + "BEST SELLER"; panah kanan menggulir baris produk; link "View all".
- "SHOP BY BENEFIT": 7 ubin "Metabolism", "Gut Health", "Detox", "Energy", "Beauty", "Sleep", "Immunity" + link "Shop all products".
- "Science-Backed Supplements" (panel pink pucat, 2 kolom) + body verbatim + tombol "SHOP SUPPLEMENTS", "Our Science"; panel gelap "The Science of Feeling Good" + "Learn More" + tombol "Read More".
- "Recommended Reading" + "View All": 4 artikel (semua kategori "Nutrition") dengan judul verbatim + "Read More".
- Newsletter: heading "Loom & Field Digital", body verbatim, "By entering your email, you agree to Loom & Field Digital's Terms & Privacy Policy.", field "Enter your email address", tombol "SUBSCRIBE".
- Footer: heading "Stay Connected" + body + field "Enter your email" + tombol "SIGN UP"; kolom SHOP (8 link), HELP (6 link), COMPANY (6 link), CONNECT (Instagram, TikTok, YouTube, Facebook, Pinterest); fine print HOLIDAY26 lengkap (pengecualian: Metabolism Super Powder, Metabolism Bite, Metabolism Protein Super Bar, Superfood Popcorn Trio; berlaku sampai November 30, 11:59 PM PT; disclaimer FDA TERPOTONG di "[diagnose, treat, cure]"); "2026 Loom & Field Digital, Inc."; baris copyright paling bawah TIDAK dikarang.
- Halaman produk Metabolism Super Powder: "BEST SELLER", "Metabolism Super Powder", "4.9 (4,000+)", "$98", rasa "Cacao" dan "Chocolate Cacao" (kedua penulisan), body verbatim, "Add 1 scoop to 8 oz of water or your favorite milk. Shake or blend. Enjoy!", opsi "One-time purchase — $98" / "Subscribe & Save — $88.20 — SAVE 10%", frekuensi "Every 30 days", "Every 45 days", "Every 60 days", tombol "ADD TO CART — $98" / "ADD TO CART — $88.20", manfaat "Boosts Metabolism" / "Reduces Cravings" / "Supports Healthy Blood Sugar", trust "Free shipping on orders over $99" / "30-day money-back guarantee" / "No artificial flavors or sweeteners".
- Seksi "What is Metabolism Super Powder?", "How to use", "What makes it different", "Key Ingredients" (10 bahan: Kelp, Green Tea Extract, Ginger, Cinnamon, Chromium, Black Pepper Extract, Probiotics, Prebiotics, Digestive Enzymes, Plant-Based Protein — daftar TERPOTONG), "Benefits", "Reviews" / "4.9 (4,000+)".
- FAQ 14 tanya-jawab verbatim; inkonsistensi internal (FAQ formula lama menjawab dengan DygloFit, Chromax, Capsimax) dicatat KEDUA versinya, tidak direkonsiliasi.
- "You may also like" 3 produk (Metabolism Super Bar From $57, The Foundation $105, Detox Water Drops $32).
- Tidak ada form yang diisi; tidak ada sign-in / login; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kalimat lengkap panel gelap "The Science of Feeling Good" (terpotong di capture).
- Gambar artikel ke-4 "Recommended Reading" di posisi scroll itu.
- Baris copyright paling bawah footer (tidak terlihat penuh).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
