# Laporan Beda — Traceline

- **URL:** https://traceline.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-30-awwwards (laporan-inspeksi-batch-30.md) + replika-cofounder-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://traceline.example) sebagai view utama: header (logo "Traceline" + nav pill "How to / Start / Build / Sell / Scale" + "Resources" + "Pricing" + tombol hitam "Run a company"), hero (scene taman pixel-art + heading "Traceline lets you run an entire company with AI" + subheading + "Run a company" / "Copy Setup Prompt"), strip case-study (4 nama + panah), baris "over 10,650 companies are running on Traceline", seksi platform + organisation-chart + board LAUNCH, seksi "LAUNCH. GROW. OPERATE." (tab Launch/Grow/Operate + mock dashboard), seksi "Build across industries" (grid word-search + daftar kata), seksi guide "Traceline's Playbook" (Chapter 3 + Chapter 4), seksi tooling (daftar tool lengkap seperti terlihat, termasuk duplikat), dan footer ("Run an entire company with AI agents" + kolom link + "Copyright © 2026 The Common Reasoning Company Of Port Alder" + "Design by Studio Altair" + strip rumput pixel + kartu bunga matahari pixel dengan lebah).
- Build juga mereplika HALAMAN KEDUA "Pricing" (https://traceline.example) sebagai view terpisah dalam satu file: heading "Traceline pricing", kartu plan "$ 40 / month", "Your credits. Ready when you need them." (3 blok), tabel perbandingan "The $11,000+/month stack from $40/month", disclaimer, paragraf infrastruktur, dan FAQ (7 tanya-jawab) + footer yang sama.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Ilustrasi pixel-art | Scene taman pixel-art (langit biru, awan putih blocky, pohon/rumput hijau, skyline kota, laptop), bunga matahari pixel, strip rumput pixel, antena satelit (Chapter 3), kereta (Chapter 4), lebah | Panel deskriptif ("[pixel-art park scene: …]") + bentuk blok CSS sederhana (awan putih, strip rumput hijau, bunga matahari kuning) | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 2 | Angka dashboard | Keadaan awal sebelum scroll (Open Rate 4%, Opened 3, Unopened 6, Sent 0, Delivered 0, Bounced 0%, Replied 0%; Sign ups 211, DAU 9.262, MAU 44.264, Live users 2,843) → setelah scroll (58%, 47, 34, 81, 79, 10%, 6%; 234, 10.291, 49.182, 2,845 → berdetak 2,851) | Nilai awal ditampilkan, lalu menghitung naik ke nilai akhir saat seksi masuk viewport; live users berdetak +1 berkala dari 2,845 | Perilaku count-up dan ticking adalah yang teramati; kecepatan animasi adalah implementasi, bukan durasi teramati. |
| 3 | Tab "Operate" | Isi tab "Operate" BELUM TERAMATI (tidak tercatat di laporan) | Tab "Operate" bisa diklik dan menampilkan catatan "[isi tab Operate BELUM TERAMATI]" | Tidak ada konten tab Operate yang dikarang. |
| 4 | Grid word-search | Hanya tiga baris awal tercatat ("Q W E A I S D R P L A T F O R M", "O S H A E G E N T S B L O C S E", "G H O R R F O U R C M Y S R G"); baris selanjutnya tidak tercatat lengkap | Tiga baris awal ditampilkan + catatan baris selanjutnya tidak tercatat | Tidak ada baris grid yang dikarang. |
| 5 | Daftar tool | Daftar sangat panjang dengan banyak nama berulang (dicatat seperti terlihat) | Seluruh daftar dirender sebagai chip, termasuk semua duplikat (nama disimpan dalam array JS di file yang sama) | Tidak dideduplikasi; tidak ada tool yang ditambah. |
| 6 | Case-study | Kartu hanya nama + panah; body deskriptif terpotong ("…") | Kartu hanya nama + panah | Body tidak dikarang. |
| 7 | FAQ Pricing | Teks 7 tanya-jawab tercatat lengkap; perilaku mengembang/menutup BELUM TERAMATI | Ketujuh tanya-jawab ditampilkan semua sekaligus | Perilaku accordion tidak ditebak; semua jawaban terlihat. |
| 8 | Duplikasi tombol | Tombol "Run a company" terduplikasi di data halaman (dan beberapa tombol lain) | Tombol ditampilkan sekali per lokasi (header, hero, footer) | Apakah duplikasi itu nyata di layar atau artefak ekstraksi tidak terverifikasi; tidak ada tombol ganda yang dikarang. |
| 9 | String ganjil | "Common-reasoning-company/superoptimizers" hanya dari teks halaman; penempatan di layar tidak terverifikasi | String dicatat di bawah seksi word-search dengan label data-halaman | Tidak ditempatkan sebagai elemen visual. |
| 10 | Warna | Latar krem/off-white hangat, teks gelap, baris sekunder abu-abu, tombol pill hitam, langit biru, rumput hijau, bunga matahari kuning, badge hijau | Nama warna CSS deskriptif saja (beige, black, white, grey, dimgrey, skyblue, green, yellow, gold) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | Homepage: tidak ada harga. Pricing: "$ 40 / month", "$40 in credits every month", tabel perbandingan ~$4,000/mo dst. | Semua harga ditampilkan persis di tempatnya | Tidak ada harga yang diubah atau ditambah. |
| 13 | Board LAUNCH | Laporan mencantumkan tahap ("Idea stage 1/1", "Initial stage 0/3", "Identity stage 0/4") dan kartu-kartu tugas secara terpisah; pengelompokan kartu ke tahap tidak eksplisit di laporan | Kartu dikelompokkan mengikuti urutan laporan dan hitungan tahap (1 + 3 + 4 = 8 kartu) | Pengelompokan mengikuti urutan dan hitungan yang tercatat; bukan karangan isi. |
| 12 | Judul tab | Homepage "Traceline lets you run an entire company with AI"; halaman Pricing "Pricing — Traceline" | Judul tab berubah via JS saat ganti view (judul tab halaman kedua TIDAK dimasukkan sebagai heading di build) | Sesuai aturan: judul tab bukan konten build. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA body deskriptif kartu case-study — terpotong di observasi.
- TIDAK ADA isi tab "Operate" — tidak tercatat di laporan.
- TIDAK ADA baris grid word-search selain tiga baris awal — tidak tercatat lengkap.
- TIDAK ADA halaman "How to", "Start", "Build", "Sell", "Scale", "Resources", "Research", "Careers", "Privacy Policy", "Terms of Service", "Docs", "Support" — tidak dibuka saat observasi (link-nya data-dead).
- TIDAK ADA efek klik "Run a company", "Copy Setup Prompt", "Start with an AI roadmap", "See the playbook ↓", "Download full guide", "Read the guide", "Estimate your usage with the pricing calculator", "See service rates and the pricing calculator", link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA isi halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
