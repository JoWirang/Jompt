# Laporan Beda — Nori Pantry Prime (gabungan No. 388)

Perbandingan antara situs asli (laporan inspeksi batch 38 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Pita pengumuman | "BUY ANY Nori Pantry Prime, GET A TOTE AND BEANIE FOR FREE" | Sama, verbatim | Tidak |
| 2 | Homepage | Header | Logo "Nori Pantry Prime", menu "Nori Pantry Prime 33" / "Nori Pantry Prime 38" / "Bundles" / "Straps" / "About", "My Account", "Search", "Cart" | Sama, verbatim; tautan data-dead | Tidak |
| 3 | Homepage | Hero | "A watch that tells time the way kids learn it." + subjudul + "Shop Nori Pantry Prime 33" / "Shop Nori Pantry Prime 38" + "From $99", foto jam kuning/hijau besar | Sama, verbatim; foto jam diganti lingkaran jam stand-in (kuning/hijau, jarum statis), tanpa gambar | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 4 | Homepage | Baris logo pers | "Forbes", "Esquire", "Wall Street Journal.", "KIDS.", "New York Family", "Cool Mom Picks", "Forbes" — statis di screenshot bermenit-menit terpisah | Sama, verbatim, sebagai baris STATIS | Tidak — sesuai pengamatan browser; marquee 60s/46s dari CSS hanya tercatat di terminal (§12) |
| 5 | Homepage | How it works | "Move the time", "Slide the blocks", "Tell the time", "Watch the time", "Run a Nori Pantry Prime fast demo", "The minute hand is a block. Slide it to the time you want." | Sama, verbatim | Tidak |
| 6 | Homepage | Meet the Nori Pantry Prime 33 | "Meet the Nori Pantry Prime 33", "A watch that grows with your kid.", "Shop Nori Pantry Prime 33", "From $99" | Sama, verbatim | Tidak |
| 7 | Homepage | Why a Nori Pantry Prime? | "Built like a tank", "Easy as 1-2-3", "Swiss movement", "Water resistant" | Sama, verbatim | Tidak |
| 8 | Homepage | Move the time | "Move the time", "Drag the slider to see how the blocks move.", "Try it: Move the slider" | Sama, verbatim; slider menggerakkan label Nori Pantry Prime menit saat digeser (interaksi, tanpa durasi) | Tidak |
| 9 | Homepage | Real kids / Every Nori Pantry Prime | "Real kids. Real Nori Pantry Prime.", "Watch how kids learn to tell time with Nori Pantry Prime.", "10 year battery", "Sapphire crystal", "Water resistant to 100m", "Swiss movement" | Sama, verbatim | Tidak |
| 10 | Homepage | Shop by color | "Yellow", "Green", "Blue", "Pink", "Black" | Sama, verbatim, sebagai kotak warna | Tidak |
| 11 | Homepage | What parents say | Ulasan bintang 5, sebagian terpotong ("My daughter loves her Nori Pantry Prime…", "Best gift ever…", "My son learned to tell time in a week…") | Sama, hanya kutipan yang tercatat; tidak dikarang lanjutannya | Tidak |
| 12 | Homepage | FAQ | 4 pertanyaan ("What age is Nori Pantry Prime for?" s.d. "What is the warranty?"); jawaban tidak tercatat | Pertanyaan saja, tanpa jawaban yang dikarang | Tidak |
| 13 | Homepage | Newsletter | "Get 10% Off Your First Order", "And get in on the latest Nori Pantry Prime news, product drops, and exclusive deals.", "your-email@noripantryprime.com", "Join" | Sama, verbatim; tombol "Join" tidak mengirim apa pun | Tidak |
| 14 | Homepage | Pop-up diskon | "Time for 20% Off" muncul saat scroll | TIDAK di build — hanya §12 | Tidak — pop-up tidak direplika |
| 15 | Homepage | Kotak hadiah | "You have gifts", "Unlock a reward", "Win a prize", "Get 20% OFF", "GET20% OFF", "Close" | TIDAK di build — hanya §12 | Tidak — pop-up/teaser tidak direplika |
| 16 | Homepage | Produk | "Nori Pantry Prime 33 — From $99", "Nori Pantry Prime 38 — From $109", "Nori Pantry Prime 33 + Strap Bundle", "Straps — From $19" | Sama, verbatim | Tidak |
| 17 | Homepage | Footer | Menu / More Links / Why Nori Pantry Prime? / Stay in touch, "Currency", "Saudi Arabia (SA $)", "© Nori Pantry Prime 2026" | Sama, verbatim | Tidak |
| 18 | About | Teks founder | Teks James & Neil lengkap verbatim (§10 spec) | Sama, verbatim, sebagai bagian About di build | Tidak |
| 19 | Semua | Cookie banner | Tidak ada yang terlihat | Tidak ada di build | Tidak |
| 20 | Semua | Animasi | Tidak ada gerakan terukur; bagian muncul instan; logo pers statis | Build statis; tidak ada fade/slide/marquee | Tidak — sesuai pengamatan; nilai terminal 60s/46s dan heroFade 1s hanya tercatat di §8A sebagai terminal-only |

## Yang tidak bisa direplika (dan kenapa)

- Foto jam hero dan foto-foto produk: foto asli tidak bisa dipakai di file mandiri — jam diganti lingkaran stand-in statis.
- Pop-up diskon "Time for 20% Off" dan kotak hadiah: tidak direplika di build (hanya §12), sesuai aturan pop-up.
- Jawaban FAQ dan kelanjutan kutipan ulasan tidak tercatat di laporan — tidak dikarang.
- Harga persis per varian warna tidak seluruhnya terbaca di layar — hanya harga yang tercatat yang dipakai.
- KONTRADIKSI (tidak direkonsiliasi): CSS terminal mencatat marquee logo pers 60s (logo-bar, `ticker`) / 46s (blok-press, `press-run`) dan `heroFade` 1s untuk kemunculan saat scroll, tetapi observasi browser melihat logo statis dan bagian muncul instan. Build mengikuti pengamatan browser (statis, instan); nilai terminal hanya tercatat di §8A sebagai terminal-only dan di §12.
