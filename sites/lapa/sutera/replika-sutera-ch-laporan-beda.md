# Laporan Beda — Klara Holm Plus

- **URL:** https://klaraholmplus.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md) + replika-sutera-ch-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://klaraholmplus.example) dengan overlay proyek 01 sebagai view terpisah dalam satu file (URL yang sama, sesuai aslinya).
- Semua teks di build disalin verbatim dari laporan: judul tab, header ("Klara Holm Plus" / "CHANGE REALITY" / "LOCAL TIME" / "ZUR 08 03 AM"), hero ("Reality, By Design" + "Klara Holm Plus" + "/25" + 6 baris berulang masing-masing dua kali + "[ CORE THREADS OF MY WORK ]" + 4 item), "NOT A STUDIO — JUST ME" (terpotong), "DESIGNING CONNECTIONS BETWEEN HUMANS AND MACHINES" (+ "SYMBIOSIS.🤝"), "ESSENTIALLY" (terpotong) + baris "THAT IS THE MEANING OF “REALITY BY DESIGN”…" + strip "LAB REALITY -", "Building foundations…", "I’VE GOT A TATTOO…" (terpotong), "MY RESET BUTTON…" (terpotong), "CURRENTLY IN SWITZERLAND" / "HUMAN-MACHINE INTERACTION DESIGN LEAD" / "↳ SUPERVISED BY" / "YUKI" / "— MAINTAINING HEALTHY HUMAN-DOG SYMBIOSIS.", "/02" (terpotong) + dua paragraf lengkap, "Some Project Examples" (9 proyek + daftar 9 judul berurutan), "Lectures, Talks & Writing" (+ ETH Zürich / ZHdK / RCA + "Meta Horizon Human Interface Guidelines" / "Medium"), footer ("CURRENTLY IN ZURICH, SWITZERLAND" + "Klara Holm Plus WEBSITE 2025 — MADE BY" + "OKEY STUDIO" + "REACH OUT TO ME" / "OVER HERE AT:" + "LINKEDIN" / "INSTAGRAM" / "TOP"), overlay proyek 01 (2 paragraf + 8 link pill).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik monospace untuk teks gaya mesin tik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Layar loading | "Klara Holm Plus" besar glitch/distorsi + counter "9%" → "34%" → "100%" di kiri bawah; muncul di kedua load; tetap terlihat di screenshot untuk sementara meskipun teks halaman sudah ada di dokumen | Counter 9% → 34% → 100% di kiri bawah + glitch CSS (text-shadow merah/cyan + geser) pada wordmark; lalu layar fade dan menghilang | Jeda antar angka di build adalah pilihan representasi (durasi asli tidak tercatat). Efek glitch asli tidak bisa direplika persis tanpa aset; representasi CSS dipakai. |
| 2 | Gambar hero | Scene 3D terang dan jenuh: lanskap abstrak hijau-kuning-pink, figur seperti kelinci putih, pintu/lengkung gelap, bentuk tanah merah-oranye, langit pink-oranye pucat | Panel gradien hijau-kuning-pink dengan deskripsi scene sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel (bukan gambar asli). |
| 3 | Gambar proyek (9) + gambar seksi lainnya | Gambar nyata ("Hand with metrics", "Tony Stark using a holographic arm", "Chain link", "Robot Arm", "Face of a Statue", "Biologic Icon", "Image of coding", "A fluffy ball spinning in 3D", "A woman drinking her coffee on a surfboard", "Yuki - Stella's dog", "Rock with purple vegetation", "Pen Picto", "Flower stem", "Flower leaf", "Enter key", "Klara Holm Plus Logo", "Jennifer Aniston waving hello") | Panel berwarna dengan deskripsi gambar sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel. |
| 4 | Video panel proyek 01 | Dua video terlihat jalan/berganti frame; video atas scene meja VR (obor/api emas, mug biru, kunci emas kecil, label "Palm Grab" dan "Combination Mug"); video bawah "Interaction SDK Samples" (logo Meta, dua tangan, kontrol pause/mute/fullscreen) | Dua panel hitam dengan label + kontrol tertulis sebagai teks ("pause / mute / fullscreen"); tidak ada video yang benar-benar jalan | Tanpa aset eksternal; video tidak bisa direplika. Label dan kontrol ditulis sebagai teks. |
| 5 | Paragraf terpotong (6) | Terpotong di ekstraksi; lanjutannya tidak dilaporkan | Ditampilkan terpotong persis seperti di spek + catatan kecil bahwa lanjutannya tidak terbaca | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 6 | Jam lokal header | "ZUR 08 03 AM" di layar ("ZUR0803AM" di ekstraksi teks tampilan berikutnya — artefak ekstraksi) | Ditampilkan "ZUR 08 03 AM" (statis, snapshot observasi) | Jam tidak berjalan live di build; bentuk "ZUR0803AM" tidak dipakai sebagai teks utama. |
| 7 | Tombol "CHANGE REALITY" | Tampil di header; efek klik tidak dijelaskan di laporan | Ditampilkan sebagai tombol, data-dead (tidak melakukan apa-apa saat diklik) | Efek klik tidak dikarang — BELUM TERAMATI. |
| 8 | Strip "LAB REALITY -" | Baris marquee berulang: "LAB REALITY - LAB REALITY - LAB REALITY - LAB REALITY - LAB REALITY - LAB REALITY - LAB REALITY - LA" | Strip marquee dengan teks yang sama, diulang dua kali untuk loop animasi | Teks yang tampil sama dengan spek; pengulangan untuk loop adalah kebutuhan animasi. |
| 9 | Klik proyek 02–09 | Tidak diklik saat observasi — isi overlay-nya BELUM TERAMATI | Kartu proyek 02–09 data-dead (tidak membuka apa-apa) | Tidak dikarang overlay untuk proyek 02–09. |
| 10 | Kontrol "TOP" | Ada di kaki halaman; tidak diklik saat observasi | Tombol "TOP" menggulir ke atas halaman | Perilaku scroll-to-top adalah representasi dari label kontrolnya; efek klik aslinya tidak diuji. |
| 11 | Heading "Lectures, Talks & Writing" | Di ekstraksi teks ditampilkan sebagai elemen heading kosong; label terlihat di struktur halaman | Ditampilkan sebagai heading biasa + catatan kecil bahwa heading ini ditampilkan sebagai elemen kosong di ekstraksi | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 12 | Warna | Latar putih, teks hitam, panel proyek biru terang, gambar warna-warni | Nama warna CSS deskriptif saja (white, black, dodgerblue, green, yellow, pink, blueviolet, saddlebrown, sandybrown, hotpink, darkgreen, dimgrey, peru, lightgrey, red, cyan) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 13 | Link belum teramati | "LINKEDIN", "MEDIUM", "INSTAGRAM", "CYBERNETIC", "YUKI", "Pen Picto", "Enter key", "OKEY STUDIO", 8 link pill proyek 01 — tidak dibuka | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali proyek 01 yang membuka overlay di file yang sama | Membuka overlay proyek 01 adalah perilaku yang terverifikasi di observasi. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA cookie banner, TIDAK ADA popup, TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer — tidak ditambahkan.
- TIDAK ADA baris copyright terpisah selain "Klara Holm Plus WEBSITE 2025 — MADE BY OKEY STUDIO".
- TIDAK ADA form — tidak ditambahkan.
- TIDAK ADA sign-in / login, TIDAK ADA transaksi.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Lanjutan 6 paragraf terpotong (§12 spek) — tetap terpotong di build.
- Efek klik tombol "CHANGE REALITY".
- Isi di balik link yang tidak dibuka saat observasi (lihat baris 13 di atas).
- Isi overlay proyek 02–09.
- Durasi layar loading dan semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build; jeda transisi di build adalah pilihan representasi, bukan klaim durasi asli).
- Efek hover pada tombol/link.
- Animasi masuk teks section saat scroll (fade/slide) — tidak teramati di observasi, tidak ditambahkan.
- Jam lokal "ZUR 08 03 AM" adalah snapshot observasi 26 Nov 2026 — bukan jam live.

## 5. KESIMPULAN

- Build mereplika homepage + overlay proyek 01 dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: gambar dan video diganti panel/teks deskriptif; glitch direpresentasikan dengan CSS; jam lokal statis.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.
