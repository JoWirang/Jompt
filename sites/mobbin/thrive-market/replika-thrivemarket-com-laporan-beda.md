# Laporan Beda — Kanso Objects Craft (gabungan No. 656)

Perbandingan antara situs asli (laporan inspeksi batch 92) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar penawaran | "$60 off: $10 on your first 6 orders" terlihat di load 1 saja, hilang setelah reload | Bar dibangun seperti di load 1; kontradiksi dicatat KEDUA cara di §11 spec + prompt | Tidak — kontradiksi antar load, jangan direkonsiliasi |
| 2 | Homepage | Header sticky | Header + bar penawaran tetap di atas saat scroll | Header sticky dibangun (posisi, tanpa durasi) | Tidak — §8A BELUM, sticky bukan gerak |
| 3 | Homepage | Hover "How It Works" | Bergaris bawah setelah hover | Teks nav dibangun; underline hover tidak dianimasikan | Tidak — §8A BELUM |
| 4 | Homepage | Hover "Get Started" | Tidak ada perubahan warna/state terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Gambar muncul saat scroll | Gambar muncul saat scroll; tidak ada gerak terukur | Gambar/placeholder tampil statis tanpa animasi kemunculan | Tidak — §8A BELUM; `fade-in-up .8s`/`.36s` kandidat terminal-only, JANGAN dipakai sebagai fill |
| 6 | Homepage | Carousel "Shop our most-loved products" | Panah carousel tidak diklik; tidak ada pergantian slide teramati | 8 kartu produk dibangun semua; panah menggeser baris produk (tanpa durasi karangan) | Tidak — §8A BELUM; `marquee-scroll 15s/30s/60s` kandidat terminal-only, tidak terikat carousel (`carousel` 0× di HTML) |
| 7 | Homepage | Kartu produk | "Kanso Objects Craft Organic Extra Virgin Olive Oil" / "Member: $8.99" / "Retail: $13.99" ; "Kanso Objects Craft Avocado Oil" / "Member: $7.49" / "Retail: $10.99" ; "Kanso Objects Craft Organic Extra Virgin Coconut Oil" / "Member: $5.99" / "Retail: $8.49" ; "Kanso Objects Craft Chocolate Peanut Butter Bars" / "Member: $1.79" / "Retail: $2.49" ; "Kanso Objects Craft Organic Oats" / "Member: $3.49" / "Retail: $4.99" ; "Kanso Objects Craft Organic Extra Virgin Olive Oil Spray" / "Member: $4.99" / "Retail: $7.99" ; "Kanso Objects Craft Organic Sea Salt" / "Member: $1.99" / "Retail: $3.49" ; "Kanso Objects Craft Black Beans" / "Member: $1.99" / "Retail: $2.99" | Dibangun apa adanya, harga retail dicoret | Tidak |
| 8 | Homepage | Tile diet/nilai | "Vegan" / "Gluten-Free" / "Keto" / "Paleo" / "Clean" / "Keto" (duplikat) / "Organic" / "Raw" / "Soy-Free" / "Non-GMO" / "Whole 30" | Dibangun apa adanya, termasuk tile "Keto" kedua | Tidak |
| 9 | Homepage | "Over $X [terpotong]" | Angka terpotong di tepi screenshot | Dibangun terpotong sebagai "Over $X" | Tidak — JANGAN dilengkapi |
| 10 | Homepage | "We've saved members $X [terpotong]" | Angka terpotong di tepi screenshot | Dibangun terpotong sebagai "We've saved members $X" | Tidak — JANGAN dilengkapi |
| 11 | Homepage | Hero | "Tired of inflated grocery prices?" / "Healthy essentials delivered. Low prices guaranteed." / "Yes! Start saving now" / "No thanks, I like overpaying" / "Members Save $30 / On Every Order" | Dibangun apa adanya; foto diganti placeholder [GAMBAR] | Tidak |
| 12 | Homepage | "How It Works" | "Grocery shopping made easy." / "Shop with confidence" / "Save money, effortlessly" / "Get it delivered fast" | Dibangun apa adanya | Tidak |
| 13 | Homepage | "Quality you can trust" | "We ban 1,000+ ingredients not allowed in our products." + 4 kalimat verifikasi/audit | Dibangun apa adanya | Tidak |
| 14 | Homepage | "Kanso Objects Craft Gives" | "We help families facing food insecurity, one membership at a time." / "See how we give back" / "We make healthy, affordable food accessible to all." / "Give now" / "Give back" / "Get started" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Footer | "Shop" / "Membership" / "About Us" / "Help" / "Customer Service" + tautan legal / "© 2026 Kanso Objects Craft" | Dibangun apa adanya | Tidak |
| 16 | /how-it-works | Halaman kedua | "Shopping for healthy groceries has never been easier." / "Shop smart" / "Save" / "Get it fast" / "1. Shop" / "2. Save" / "3. Enjoy" + detail tiap langkah | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Bar penawaran (§11): terlihat di load 1, hilang setelah reload — kontradiksi antar load dicatat KEDUA cara; build menampilkan versi load 1.
- Gambar muncul saat scroll (§8A baris 4, BELUM, "tidak tercatat"): `fade-in-up .8s ease-out forwards` / `fade-in-up .36s cubic-bezier(.22,1,.36,1) both` ada di CSS terminal tapi kandidat — tidak terikat ke elemen teramati, JANGAN dipakai sebagai fill; build menampilkan gambar statis.
- Carousel (§8A baris 5, BELUM, "tidak tercatat"): `marquee-scroll 15s/30s/60s linear infinite` ada di CSS terminal tapi `carousel` 0× di HTML dan `marquee` hanya 2× — tidak terikat ke carousel produk; build memakai panah geser tanpa durasi karangan.
- Banner scroll-timeline (terminal-only): `tmBannerExpand` / `tmBackgroundColorFill` dengan `animation-range:0 130px` adalah scroll-timeline, bukan durasi waktu — tidak dipakai sebagai durasi.
- Angka "Over $X" dan "We've saved members $X" terpotong di screenshot — tidak dilengkapi.
- Foto produk dan foto hero diganti placeholder berlabel [GAMBAR] sesuai konvensi.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini — tidak ada yang dibangun.
