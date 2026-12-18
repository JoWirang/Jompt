# Laporan Beda — Clearway 32

- **URL:** https://clearway32.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md) + replika-restate-dev-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://clearway32.example) dengan halaman Pricing (https://clearway32.example) sebagai view terpisah dalam satu file (navigasi "Pricing" berpindah ke view Pricing; footer identik di kedua view).
- Semua teks di build disalin verbatim dari laporan: bar pengumuman ("Clearway 32 announces $20M Series A" + "Read more" + "X"), header pill (logo + "Docs", "Use Cases", "Clearway 32 Cloud", "Pricing", "Company", "Blog" + GitHub "4.7k" + "Talk to us" + "Login"), hero ("Agent-native durable execution" / "for anything you build." + sub-teks + "Get Started" + "Read the docs" + ilustrasi game pixel retro + "Clearway 32 Mode" / "Press space to start" + label angka "502", "422", "500"), strip logo ("TRUSTED BY TEAMS AT" + "SAP Roche Shopify MongoDB PAVE TELUS BELL Air Liquide Delos FLEX Roche SAP"), tabel perbandingan "Clearway 32 vs. the alternative" (3 kolom, 6 baris), "Build what you want. The right way." (6 building block + daftar 01–06), seksi kode ("Durable execution. Just code." + tab TypeScript terpilih + blok kode 7 baris + "Quickstart" / "Docs" + catatan), baris statistik (5 item, "120K+ active deployments" berulang di awal dan akhir) + diagram "Clearway 32 Cloud" + caption, "Why teams choose Clearway 32" (3 kartu), carousel testimoni ("Loved by developers" / "What they're saying", "Group 3 of 21", 3 kutipan lengkap), FAQ homepage (6 pertanyaan, jawaban tertutup), CTA penutup ("Ready to build something that never breaks?" + "Get Started" / "Talk to Sales"), footer ("The Durable Runtime for your Agents and Backends" + "©2026 Clearway 32. All rights reserved." tanpa spasi setelah "©2026" + kolom PRODUCT / COMPANY / LEGAL / RESOURCES), halaman Pricing ("Simple usage-based pricing" + 5 kartu plan + estimator nilai default + tabel "Compare plans" 13 baris + "Volume discounts" 4 baris + "What is an action?" 8 item + FAQ Pricing + penutup "Need help deciding?" terpotong + "Ready to get started?"), dialog cookie ("We use cookies" + teks + "Accept" / "Reject" / "Manage preferences" / "Privacy Policy").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik monospace untuk blok kode).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Ilustrasi hero game pixel retro | Scene game pixel/arcade retro: bukit hijau, bangunan putih di kanan, pohon pinus gelap di kiri, matahari kuning pucat, sprite karakter kecil, helikopter kuning, label angka "502", "422", "500", bentuk bintang kecil, bar gelap "Clearway 32 Mode" / "Press space to start" / "Clearway 32" di kanan bawah | Panel berwarna (bukit hijau, bangunan putih, pohon pinus, matahari kuning pucat, helikopter kuning sebagai bentuk CSS/teks) + label angka + bar gelap "Clearway 32 Mode" / "Press space to start" / "Clearway 32" | Tanpa aset eksternal; ilustrasi diganti panel berwarna + deskripsi teks. Game tidak dimulai di kedua versi (statis). |
| 2 | Baris statistik | "120K+ active deployments" muncul dua kali (pertama dan terakhir) di teks halaman yang ditangkap | Ditampilkan 5 item, "120K+ active deployments" di awal dan akhir, persis seperti spek | Duplikasi dipertahankan apa adanya, bukan "diperbaiki" jadi 4 item. |
| 3 | Diagram "Clearway 32 Cloud" | Diagram menampilkan "Clearway 32 Cloud" terhubung ke "Clearway 32 Server" dan ke layanan + caption "Clearway 32 Cloud — The fastest way to run Clearway 32. Deploy in minutes, scale to millions." | Panel dengan kotak "Clearway 32 Cloud" → "Clearway 32 Server" → layanan sebagai teks + caption yang sama | Tanpa aset eksternal; diagram direpresentasikan sebagai kotak teks. |
| 4 | Badge "SOC 2 Certified" di footer | Gambar badge "SOC 2 Certified" di kolom RESOURCES | Ditulis sebagai teks "SOC 2 Certified" (badge) di samping "Clearway 32 Trust Center (SOC 2 certified)" | Tanpa aset eksternal; gambar badge diganti teks. |
| 5 | Kartu testimoni Pinterest / Airbnb | Teks kutipan terpotong di tampilan otomatis, tidak sepenuhnya terbaca | Ditampilkan sebagai kartu dengan atribusi "Senior Software Engineer, Pinterest" dan "Staff Software Engineer, Airbnb" + penanda bahwa kutipannya terpotong/tidak terbaca | Kutipan tidak dikarang; penanda adalah penanda verifikasi, bukan bagian situs asli. |
| 6 | FAQ homepage | 6 pertanyaan, jawaban tertutup/tidak diperluas (tidak diklik) | 6 pertanyaan sebagai accordion tertutup; jawaban tidak ditampilkan (BELUM TERAMATI) | Jawaban tidak dikarang. |
| 7 | FAQ Pricing | Tertutup, hanya baris pertama tiap jawaban terlihat; jawaban "Can I self-host Clearway 32?" lengkap | Pertanyaan + baris pertama jawaban saja (terpotong persis seperti spek); jawaban "Can I self-host Clearway 32?" lengkap | Tidak ada jawaban yang dilengkapi. |
| 8 | Catatan "What is an action?" | "Durable actions that contain data payloads (e.g., steps, RPC, state) consume one action per started…" (TERPOTONG) | Ditampilkan terpotong persis seperti di spek | Tidak dilengkapi. |
| 9 | Penutup Pricing "Need help deciding?" | "Excited about Clearway 32 but still wondering what option fits best? Looking for specific details on ent…" (TERPOTONG) | Ditampilkan terpotong persis seperti di spek | Tidak dilengkapi. |
| 10 | Dialog cookie | Muncul pada load kedua, kanan bawah, dibiarkan terbuka; menutupi tepi kanan kartu Enterprise di halaman Pricing | Muncul setelah reload (simulasi load kedua) di kanan bawah kedua view; tombol data-dead (tidak menutup); di view Pricing menutupi tepi kanan kartu Enterprise | Perilaku "muncul pada load kedua" direpresentasikan dengan menampilkan dialog setelah reload halaman; dialog tidak ditutup dengan Accept. |
| 11 | Estimator Pricing | Nilai default ditampilkan; input TIDAK diubah | Nilai default ditampilkan ("1,000,000", "3", "2" "GB", hasil Starter $75/mo); input tidak mengubah hasil (tampil sebagai nilai default) | Estimator tidak dibuat interaktif menghitung ulang — nilai default adalah snapshot observasi. |
| 12 | Bar pengumuman | "Clearway 32 announces $20M Series A" + "Read more" + "X" (Dismiss announcement); dibiarkan apa adanya, tidak ditutup | Ditampilkan di atas setiap view; tombol "X" dan "Read more" data-dead (tidak menutup) | Sesuai observasi: bar tidak ditutup. |
| 13 | Link belum teramati | "Docs", "Use Cases", "Clearway 32 Cloud", "Company", "Blog", "Login", "Read more", "Talk to us", "Get Started", "Read the docs", "Quickstart", "Docs", "Talk to Sales", "Contact Sales", "Get Started for Free", "Explore Clearway 32 Cloud", semua link footer — tidak dibuka/diklik | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali "Pricing" yang berpindah ke view Pricing dalam file yang sama | Membuka view Pricing adalah perilaku yang terverifikasi di observasi. |
| 14 | Tab "Java" / tab "Bring Your Own Cloud" | Tab "TypeScript" terpilih; tab "Java" tidak diklik. Tab "Clearway 32 Cloud" terpilih; tab BYOC tidak diklik | Tab "Java" dan tab BYOC ditampilkan sebagai tab tidak terpilih, data-dead | Isi di balik kedua tab BELUM TERAMATI. |
| 15 | Warna | Latar biru-abu sangat pucat, heading biru gelap, aksen/tombol biru terang, header/footer arang gelap, kartu putih, bar pengumuman biru terang | Nama warna CSS deskriptif saja (white, black, darkslategray, steelblue, royalblue, lightsteelblue, gainsboro, dimgrey, green, gold, palegoldenrod, darkgreen, forestgreen, seagreen, skyblue, lightgreen, khaki, darkkhaki) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA ikon search, cart, atau bahasa di header — tidak ditambahkan.
- TIDAK ADA video autoplay di homepage — tidak ditambahkan (hero statis, game tidak dimulai).
- TIDAK ADA jawaban FAQ yang terbuka — tidak ditambahkan.
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer — tidak ditambahkan.
- TIDAK ADA form yang diisi — tidak ditambahkan (input estimator hanya menampilkan nilai default).
- TIDAK ADA transaksi / pembelian.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Teks kutipan testimoni Pinterest dan Airbnb — tetap terpotong di build.
- Jawaban 6 FAQ homepage — tetap tertutup di build.
- Jawaban FAQ Pricing di luar baris pertama (kecuali "Can I self-host Clearway 32?") — tetap terpotong di build.
- Catatan "What is an action?" dan penutup "Need help deciding?" — tetap terpotong di build.
- Baris kode di luar 7 baris yang dikutip di laporan — tidak ditambahkan di build.
- Isi di balik link yang tidak dibuka saat observasi (lihat baris 13 di atas).
- Isi di balik tab "Java" dan tab "Bring Your Own Cloud".
- Efek klik kontrol Previous/Next carousel dan accordion FAQ.
- Efek klik tombol dialog cookie ("Accept" / "Reject" / "Manage preferences").
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build).
- Efek hover pada tombol/link.
- Animasi masuk teks section saat scroll (fade/slide) — tidak teramati di observasi, tidak ditambahkan.
- Gerakan gameplay hero — game tidak dimulai di observasi, tidak dibuat bergerak di build.

## 5. KESIMPULAN

- Build mereplika homepage + halaman Pricing dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: ilustrasi hero game dan diagram diganti panel/teks deskriptif; badge SOC 2 ditulis sebagai teks.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.
