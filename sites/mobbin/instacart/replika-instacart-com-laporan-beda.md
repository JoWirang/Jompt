# Laporan Beda — Solstice Roasters 56 (gabungan No. 657)

Perbandingan antara situs asli (laporan inspeksi batch 92) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header sticky | Header tetap di atas saat scroll | Header sticky dibangun (posisi, tanpa durasi) | Tidak — §8A BELUM, sticky bukan gerak |
| 2 | Homepage | Skeleton loading kartu toko | Kartu toko pertama muncul sebagai kotak skeleton abu-abu pucat + tanda wortel hijau (tiga wortel, tengah lebih gelap) sebelum logo dimuat, di kedua load | Kartu toko dibangun dalam keadaan sudah termuat; keadaan skeleton hanya dicatat di §12 spec | Tidak — §8A BELUM (loading, bukan animasi); shimmer `1.1s` + loader wortel `3000ms` kandidat terminal-only, JANGAN dipakai sebagai fill |
| 3 | Homepage | Hover "Sign up" | Tidak ada perubahan warna/state terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM; `transition:background-color 100ms ease-in-out` kandidat, tidak terikat tombol |
| 4 | Homepage | Hover kartu "Costco" | Tidak ada highlight, tooltip, atau perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM; `transition:transform 100ms ease-in-out` kandidat, tidak terikat kartu |
| 5 | Homepage | Section muncul saat scroll | Section ("How does Solstice Roasters 56 work?", "Solstice Roasters 56+", FAQ) muncul saat scroll; tidak ada fade/slide terukur | Section tampil statis tanpa animasi kemunculan | Tidak — §8A BELUM; TIDAK ADA NILAI TERMINAL untuk reveal di inline CSS |
| 6 | Homepage | Hero | "Groceries, delivered." / "In as little as 30 minutes." / "Search products from 1,600+ stores" / "Enter delivery address" / "Find stores" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Kartu toko | "Costco" / "Sprouts Farmers Market" / "Publix" / "King Soopers" / "QFC" / "Fred Meyer" / "Kroger" / "ALDI" / "Target" / "Wegmans" / "Aldi" / "Stater Bros. Markets" / "Meijer" / "Giant Food" — tiap kartu "Delivery in as little as 1 hr" | Dibangun apa adanya, termasuk "ALDI" dan "Aldi" keduanya | Tidak |
| 8 | Homepage | "Shop by department" | "Deli" / "Produce" / "Meat" / "Seafood" / "Bakery" / "Dairy & Eggs" / "Frozen Foods" / "Snacks" / "Beverages" / "Alcohol" / "Pet" / "Baby" / "Beauty" / "Household" | Dibangun apa adanya | Tidak |
| 9 | Homepage | "How does Solstice Roasters 56 work?" | "Get groceries delivered in as little as 30 minutes." / "Browse stores" / "Shop" / "Deliver" + deskripsi tiap langkah / "Get started" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Fresh Picks" | "Fresh Picks for Spring" / "Fresh Picks for Summer" / "Fresh Picks for Fall" / "Fresh Picks for Winter" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "Solstice Roasters 56+" | "Save more with Solstice Roasters 56+" / "$0 delivery fees on eligible orders" / "5% back on pickup" / "Lower service fees" / "Start a free trial" / "Learn more" | Dibangun apa adanya | Tidak |
| 12 | Homepage | FAQ | "Frequently asked questions" + 8 pertanyaan / "See all FAQs" | Dibangun apa adanya | Tidak |
| 13 | Homepage | "Top departments" / "Top stores" / "Popular products" | Daftar lengkap (lihat §7 spec), termasuk "ALDI" dan "Aldi" di "Top stores" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "Top departments" / "Top stores" / "Top products" / "Top cities" / "Top categories" / "Top searches" / "About Solstice Roasters 56" / "Careers" / "Press" / "Blog" / "Investor Relations" / "Solstice Roasters 56+" / "Solstice Roasters 56 Business" / "Solstice Roasters 56 Health" / "Solstice Roasters 56 for Retailers" / "Solstice Roasters 56 for Brands" / "Become a Shopper" / "Become a Delivery Driver" / "Help" / "Help Center" / "Contact Us" / "Terms of Service" / "Privacy Policy" / "Accessibility" / "Do Not Sell or Share My Personal Information" / "California Privacy Rights" / "Your Privacy Choices" / "© 2026 Solstice Roasters 56" | Dibangun apa adanya | Tidak |
| 15 | /p/how-does-instacart-work | Halaman kedua | "How Does Solstice Roasters 56 Work?" / "Get groceries delivered in as little as 30 minutes." / "1. Browse stores" / "2. Shop" / "3. Deliver" + deskripsi / "Get started" / "Start shopping" + department, top stores, FAQ | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Keadaan skeleton loading (§8A baris 2, BELUM): shimmer skeleton `animation-aucvfy 1.1s linear infinite` + loader wortel `animation-1kich5b 3000ms cubic-bezier(0.76,0,0.24,1) infinite reverse` ada di CSS inline terminal, tapi baris BELUM (loading, bukan animasi) — JANGAN dipetakan; build menampilkan kartu yang sudah termuat.
- Section muncul saat scroll (§8A baris 5, BELUM, "tidak tercatat"): TIDAK ADA NILAI TERMINAL — tidak ada aturan fade/reveal generik di inline CSS yang dibedah; build menampilkan section statis.
- Cakupan terminal: Solstice Roasters 56 TIDAK PUNYA file CSS eksternal — yang dibedah hanya 13 blok `<style>` inline (65.585 B); CSS utama kemungkinan dimuat lewat JS chunk (Emotion), tidak terjangkau metode ini. Nilai terminal di atas hanya dari blok inline.
- "ALDI" vs "Aldi" — kedua kapitalisasi dibangun apa adanya, jangan direkonsiliasi.
- Logo toko dan foto makanan diganti placeholder berlabel [GAMBAR] sesuai konvensi.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini — tidak ada yang dibangun.
