# Laporan Beda — Nori Pantry Collective (gabungan No. 1028)

Perbandingan antara situs asli (laporan inspeksi batch 166) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Nori Pantry Collective", "Integrations", "Industries", "Pricing", "Learn", "Contact Sales", "Book a demo" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "Visual Product Merchandising Tool for eCommerce", subteks, "Book a demo", "No credit card required", screenshot produk | Dibangun apa adanya; screenshot sebagai placeholder berlabel [GAMBAR ...] (§8A r1 BELUM) | Tidak — §8A r1 BELUM |
| 3 | Homepage | Logo platform | "Mercato", "storefrontly", "WOOCART" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Langkah "01"–"04" | "01 Create account", "02 Connect your store", "03 Manage your catalog", "04 Approve & publish to LIVE" | Dibangun apa adanya, statis (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Fitur + panel aturan | "Drag-and-Drop & Product Sequencing", "Smart catalog variety rules", panel "Limitation Rule" ("Where Subcategory", "Sneakers", "And Brand", "Strider", "Limit", "Up to 5 per page", "Up to 5 next to each other", "Cancel", "Save"), "Global Sort Options", "Manage poor-selling products", "Manage low-stock and out-of-stock products", "Add dynamic product list blocks to any place" | Dibangun apa adanya, statis (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 6 | Homepage | Benefits | "Benefits", "Compatibility", "Simplified merchandising", "No Coding Required", "Built-in emulator", "Backup feature", "Round-the-clock support" | Dibangun apa adanya | Tidak |
| 7 | Homepage | CTA + blog + FAQ | "All eCommerce CMS platforms supported", "Ready to level up your store management?", "NO Coding needed, Plug-&-Play."; "Latest from the blog" tiga artikel; "FAQ" delapan pertanyaan | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer | Kolom Company / Integrations / Industries, "© 2023 Nori Pantry Collective" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Hover "Pricing" dan "Book a demo" | Tidak ada perubahan terlihat setelah hover | Dibangun statis, tanpa perubahan hover | Tidak — §8A r2–r3 BELUM |
| 10 | Homepage | Dropdown "Integrations", "Industries", "Learn" | Tidak dibuka; tidak ada gerak dropdown teramati | Tidak dibangun | Tidak — §8A r5 BELUM |
| 11 | Pricing | Halaman kedua | "Nori Pantry Collective pricing", "Pay for what you use. No hidden costs, and no extra charges. You only pay for the number of products in your catalog.", "We have helped over 700 merchants manage thouthands of products and update their catalogs multiple times a day.", pilihan ukuran katalog, "FREE", "BUSINESS", "$19" "per month", "$29" "per month", "ADVANCED", "Up to 50 category included", "Up to 5 category included" | Dibangun sebagai view terpisah di file yang sama; ejaan "thouthands", "Up to 50 category included", "Up to 5 category included" ditulis persis | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Screenshot produk asli — dibangun sebagai placeholder berlabel [GAMBAR ...].
- Dropdown "Integrations", "Industries", "Learn" — tidak dibuka saat observasi, tidak dibangun (§8A r5 BELUM).
- Hero (§8A r1, BELUM): screenshot tampil diam — build menampilkan placeholder diam, tanpa gerak.
- Hover "Pricing" dan "Book a demo" (§8A r2–r3, BELUM): tanpa perubahan terlihat — build tanpa perubahan hover. Nilai terminal (`.btn` background-color `.2s`) hanya di section INSPEKSI TERMINAL prompt, tidak dipetakan sebagai fill.
- Step cards / feature sections (§8A r4, BELUM): konten muncul saat scroll, tanpa slide/fade tertangkap — build menampilkan konten statis, scroll-driven tanpa durasi.
- Ejaan Pricing ditulis persis seperti terlihat ("thouthands", "Up to 50 category included", "Up to 5 category included"); teks datar screenshot tidak selalu memisahkan isi kartu paket dan baris tabel perbandingan, jadi beberapa baris ditampilkan dalam urutan seperti dikutip di §7 spec. Angka "$29" "per month" muncul tanpa label paket yang terpisah jelas; build menampilkan kedua harga ("$19" dan "$29") seperti dikutip, tanpa menambah label.
- Tidak ada teks cookie/privacy yang terlihat di screenshot Nori Pantry Collective mana pun.
- Tidak ada stand-in di build situs ini. Semua baris §8A BELUM; tidak ada baris Terverifikasi.
