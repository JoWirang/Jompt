# Laporan Beda — OrbitDesk Lab (gabungan No. 790)

Perbandingan antara situs asli (laporan inspeksi batch 118) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "OrbitDesk Lab" warna-warni (lingkaran merah, biru, kuning, ungu), pill abu-abu "Blog", pill biru terang "Get the App" | Dibangun apa adanya; logo sebagai huruf berwarna; pill "Blog" abu-abu, pill "Get the App" biru terang | Tidak |
| 2 | Homepage | Hero | "Sell more," "Stress less with OrbitDesk Lab." "The only social selling app that boosts sales and customer loyalty." | Dibangun apa adanya | Tidak |
| 3 | Homepage | Video | Poster grid kotak warna-warni di sekeliling ikon Instagram + tombol play hitam; kosong abu-abu pucat pada load pertama, ada pada load kedua | Dibangun sebagai poster placeholder (grid kotak warna + tombol play); keadaan blank load pertama TIDAK dibangun sebagai keadaan terpisah | Tidak — §11 |
| 4 | Homepage | Supercharge | "Supercharge Your Instagram Business and Unlock More Hours in Your Day." + paragraf Growth Mode | Dibangun apa adanya sebagai kartu putih | Tidak |
| 5 | Homepage | Grafik abstrak | Grafik abstrak warna-warni besar | Diganti placeholder berlabel; tidak ada aset eksternal | Tidak — §11 |
| 6 | Homepage | Toko online | "Create a Free, Professional Online Store in 3 Simple Steps." + paragraf + mockup telepon biru ("9:41" "Back" "Products and Services") | Dibangun apa adanya; mockup sebagai panel biru berisi teks | Tidak |
| 7 | Homepage | Manajemen order | "Streamline Your Business with Efficient Order Management and Conversation Automation." + paragraf + mockup biru ("Search" "Filter" "Sort" "Categories" "Manage" "Brownies" "Cake" "Coffee" "Cookies" "Don…" "Cakes" "PRODUCT" "Custom Wedding Cake" "Cakes" "$TBD" "Custom Birthday Cake" "Ice Cream" "$175" "Caramel Ice Cream" "$175" "Oreo Ice Cream" "$175") + mockup hijau (requests/orders H2DCI8) | Dibangun apa adanya; teks "Don…" dikutip sampai bagian yang terlihat saja | Tidak |
| 8 | Homepage | Growth | "Unleash growth potential and boost revenue." + paragraf + mockup biru "Sales Opportunities" ("Fede Locatelli didn't finish your request form 25 mins ago", "Aleem Nazer DM'd you 14 mins ago", "Joseph Suarez is not buying as frequently", "Pedro Castro commented on a post 3 hours ago", "Kate Hernandez has a…") | Dibangun apa adanya; teks terpotong dikutip sampai bagian yang terlihat saja | Tidak |
| 9 | Homepage | Prizes + panel waitlist | Heading prizes sebagian tertutup panel slide — hanya fragmen "…mpete for prizes. Follow OrbitDesk Lab's advice and earn the …win." dan "…chance to win."; panel hitam "Get yours." "Join the waitlist." "Join Waitlist" | Dibangun apa adanya: fragmen dikutip verbatim, panel hitam menutupi sebagian heading dan slide masuk 0,6 detik saat scroll — durasi 0,6 detik adalah STAND-IN (§11), bukan nilai terukur; §8A r1 tetap "tidak tercatat" | Tidak — §11 |
| 10 | Homepage | Footer + switcher bahasa | "Instagram" "@orbitdesklab OrbitDesk Lab" "Made in Webflow"; switcher "English" dengan bendera Union Jack menempel kiri bawah di setiap layar | Dibangun apa adanya, verbatim; switcher dibangun statis (tidak ada pilihan bahasa lain yang teramati) | Tidak |
| 11 | Homepage | Hover "Get the App" | Biru terang → hijau terang | Dibangun (hover hijau); transisi 0,2 detik dari CSS terminal — baris BELUM, nilai tetap terminal-only, bukan fill §8A | Tidak — §8A BELUM |
| 12 | Homepage | Hover "Blog" | Tanpa perubahan yang terlihat (observasi) — bertentangan dengan CSS yang menyebut hover mengubah pill 0,2 detik (lihat §11 spec) | Dibangun mengikuti observasi: tanpa perubahan hover pada pill "Blog"; kontradiksi dicatat dua arah di §11 spec | Tidak — §11 |
| 13 | Homepage | Panel muncul saat scroll | Panel muncul saat scroll tanpa fade terukur | Panel waitlist muncul lewat slide stand-in (r1); tidak ada reveal lain yang dibangun (r5 BELUM, "tidak tercatat") | Tidak — §8A BELUM |
| 14 | /blog | View kedua | "OrbitDesk Lab Blog" + 3 artikel ("Musarañas Garden…", "Business of the Week: Nómada Superfoods", "Business of the Week: Lunica", semua "August 4, 2023" + "More") + banner pink "COCOmmunity" terpotong kiri; pill "Blog" jadi hitam di halaman ini | Dibangun sebagai view terpisah dalam file yang sama; pill "Blog" hitam di view blog; banner "COCOmmunity" dicatat terpotong | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Sisa heading prizes di balik panel slide — tidak terlihat, tidak dikutip dan tidak dibangun; hanya fragmen yang terlihat.
- Poster video blank load pertama — keadaan loading; build menampilkan poster sebagai keadaan akhir.
- Pilihan bahasa selain "English" — tidak teramati; switcher dibangun statis.
- STAND-IN yang dipakai: slide panel hitam "Get yours." (§8A r1) 0,6 detik — dipilih sendiri, BUKAN nilai terukur; dicatat di §11 spec, §11 prompt, dan di sini; §8A r1 tetap "tidak tercatat" (fill r1 DITOLAK parent karena tidak ada durasi terminal).
- KOREKSI TERMINAL (§8A r3): observasi menyebut hover "Blog" tanpa perubahan; CSS menyebut hover mengubah pill abu menjadi hitam dengan teks putih dalam 0,2 detik — dicatat dua arah, tidak didamaikan; build mengikuti observasi.
- §8A 1/5 (hanya r1 Terverifikasi; r2, r3, r4, r5 BELUM, "tidak tercatat"). Nilai terminal r2/r3 (0,2 detik) tetap terminal-only.
