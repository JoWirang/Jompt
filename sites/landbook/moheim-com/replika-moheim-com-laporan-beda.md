# Laporan Beda — Terra & Clay Digital (gabungan No. 1033)

Perbandingan antara situs asli (laporan inspeksi batch 167) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | "Terra & Clay Digital", "ABOUT", "DESIGNERS", "PRODUCTS", "STORIES", "NEWS", "SHOPS", "CASES", "ONLINE STORE" | Dibangun apa adanya; hanya "ABOUT" yang membuka view | Tidak |
| 2 | Homepage | Slideshow hero | Slide "SWING BIN" / "INTERIOR / ACCESSORIES" / "01 / 03" → "SIGNS" / "03 / 03" antar screenshot satu load; load 2 tampil "STONEWARE MUG" / "02 / 03" (§8A r1 Terverifikasi, r2 BELUM) | Dibangun dengan 3 slide; auto-advance tiap 5 detik + transisi 1 detik (§8A r1, terukur terminal); mulai dari slide 1 "SWING BIN" | Tidak |
| 3 | Homepage | Loading screen | Layar abu-abu penuh dengan cincin + "Terra & Clay Digital" di setiap awal load; reload final masih di loading screen (§8A r3 BELUM) | TIDAK dibangun — build langsung menampilkan homepage | Tidak — loader tidak dibangun sesuai aturan |
| 4 | Homepage | Newsletter atas | "NEWSLETTER" / "let's subscribe" | Dibangun apa adanya | Tidak |
| 5 | Homepage | ABOUT US | "ABOUT US", "Let Terra & Clay Digital bring “little luxuries” into your everyday life.", "Minimalism and simplicity.", "Terra & Clay Digital products all share this simple and pure philosophy.", "They are designs that can be cherished for a long time and that have a refined appearance.", "They are created by envisioning high-quality, harmonious everyday surroundings.", "We hope to bring a touch of luxury to your everyday life.", "Terra & Clay Digital is committed to craftsmanship and sustainability in its manufacturing process.", "ABOUT US" | Dibangun apa adanya | Tidak |
| 6 | Homepage | PRODUCTS | "PRODUCTS 35" / "01 / 05" — tidak ada nama produk yang terlihat di screenshot ini | Dibangun apa adanya; tanpa nama produk | Tidak |
| 7 | Homepage | STORIES / DESIGNERS / SHOPS | "STORIES 60", "Stories", "VIEW ALL"; "DESIGNERS", "About Designers", "VIEW ALL"; "SHOPS", "Find Shops", "VIEW ALL" | Dibangun apa adanya; foto sebagai kotak berlabel [GAMBAR] | Tidak |
| 8 | Homepage | NEWS | "NEWS 320" + 3 item (2026.11.19, 2026.11.04 ×2) | Dibangun apa adanya | Tidak |
| 9 | Homepage | CASE / ONLINE STORE | "CASE 12", "Places with Terra & Clay Digital products", "VIEW ALL"; "ONLINE STORE", "Click here to Buy", "ONLINE STORE" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Newsletter bawah | "NEWSLETTER", "Want to get the news from Terra & Clay Digital?", "Subscribe for our newsletter here!", "Enter your e-mail address", "Sign up" | Dibangun apa adanya (form tidak mengirim) | Tidak |
| 11 | Homepage | Footer | "Terra & Clay Digital", "HOME", "ABOUT", "DESIGNERS", "PRODUCTS", "STORIES", "NEWS", "SHOPS", "CASES" (terakhir terpotong di tepi bawah), "SO PLUS COMPANY, Ltd.", "81-1-40 Nagocho, Fukui-shi, Fukui-ken 918-8034, Japan", "TEL 0120-291-550", "FAX 0776-50-0112", "CONTACT US" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Panel cookie kanan-bawah | Panel kecil non-covering, tidak diklik | TIDAK dibangun — teksnya hanya di §12 | Tidak — sesuai aturan cookie |
| 13 | Homepage | Section bawah muncul saat scroll | Section dan gambar muncul setelah scroll, area kosong besar di antaranya (§8A r4 BELUM) | Section tampil berurutan, tanpa area kosong tiruan | Tidak — §8A r4 BELUM |
| 14 | Homepage | Hover footer | Tidak ada gerak, paling banyak peredupan (§8A r5 BELUM) | Tanpa efek hover | Tidak — §8A r5 BELUM |
| 15 | About | Halaman kedua | Awalnya kosong hijau pucat lalu muncul setelah tunggu; "ABOUT", "Let Terra & Clay Digital bring “little luxuries” into your everyday life.", "Minimalism and simplicity.", "Terra & Clay Digital products all share this simple and pure philosophy." | Dibangun sebagai view terpisah; konten tampil langsung | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto produk asli — dibangun sebagai kotak berlabel [GAMBAR].
- Loading screen (cincin + "Terra & Clay Digital") — TIDAK dibangun sesuai aturan.
- Panel cookie kanan-bawah — TIDAK dibangun; teksnya hanya di §12 spesifikasi/prompt.
- Slide hero berbeda antar load (§8A r2, BELUM): build memulai dari slide 1 dan maju otomatis tiap 5 detik.
- Area kosong besar antar section saat scroll (§8A r4, BELUM): scroll-driven — build menampilkan section berurutan.
- Hover footer (§8A r5, BELUM): tanpa gerak — build tanpa efek hover.
- Jam/slideshow (§8A r1, Terverifikasi): interval 5 detik + transisi 1 detik terukur dari inspeksi terminal; build memakai nilai yang sama. Tidak ada stand-in di build situs ini.
- Halaman Designers / Products / Stories / News / Shops / Cases / Online Store — tidak dibuka → tidak dibangun.
