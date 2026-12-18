# Laporan Beda — SignalBoard

- **URL:** https://signalboard.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md) + replika-sharplink-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://signalboard.example) dengan halaman ETH Dashboard (https://signalboard.example) sebagai view terpisah dalam satu file.
- Semua teks di build disalin verbatim dari laporan: pemberitahuan cookie di atas, header ("SignalBoard" + "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "ETH DASHBOARD"), hero ("Ethereum with an Edge" + dua tombol + "PROUDLY LISTED ON" / "Nasdaq" + paragraf intro + kartu berita "COMPANY NEWS" / "OCT 27, 2026" / "SignalBoard to Host Q3 2026 Earnings Call November 9 at 8:30 AM ET"), "Key Metrics" (tab "SBET" / "ETH" + label sumbu "$8"–"$0" + "TOTAL ETH HOLDINGS" "896,476" + "STAKING REWARDS" "32,293 ETH" + "Data as of Nov 23, 2026 09:00 AM ET" + "Source: Etherscan"), 3 kartu proposition lengkap, "ETH, the most promising asset class for the next decade" + teks lengkap, "Leadership" (foto Joseph Lubin + "Joseph Lubin" / "Chairman" + teks lengkap + "Learn more about us →"), "Opportunity" (3 kartu lengkap + metrik "4.16" / "ETH per 1,000 shares"), kartu CTA "ETH Dashboard" + teks + dua tombol, "News" (6 press-release lengkap + "VIEW PRESS RELEASE"), "FAQ" (heading saja), footer (sign-up + Nasdaq/SBET + "NAVIGATION" + "SOCIAL" + "BACK TO TOP" + "© 2026 SignalBoard INC. ALL RIGHTS RESERVED"), dashboard (12 metrik + "Securities market data last updated: November 25, 2026 7:59:34 PM ET" + baris tebal disclaimer verbatim + ringkasan disclaimer berlabel parafrase).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Pemberitahuan cookie | Di ATAS homepage: "THIS WEBSITE USES COOKIES TO IMPROVE YOUR EXPERIENCE. BY CONTINUING TO BROWSE THE SITE YOU AGREE TO OUR PRIVACY POLICY" + tombol "X" di kanan; dibiarkan apa adanya — TIDAK diterima dan X TIDAK diklik | Teks yang sama di atas homepage; tombol "X" data-dead (tidak menutup banner) | X tidak dibuat menutup banner karena perilaku kliknya tidak diuji saat observasi. |
| 2 | Hero: bentuk "S" biru menyala | Bentuk "S" biru menyala samar di tengah gradien biru gelap-hitam | Huruf "S" raksasa warna dodgerblue dengan opacity rendah di tengah hero | Representasi tanpa aset; bentuk aslinya adalah grafis, bukan huruf. |
| 3 | Grafik garis "Key Metrics" (homepage) | Kartu gelap dengan grafik garis; label sumbu "$8", "$6", "$4", "$2", "$0" | Representasi garis sederhana (polyline) dengan label sumbu yang sama | Bentuk garis adalah representasi; data titiknya tidak terpublikasi di laporan, jadi garis digambar sebagai ilustrasi bentuk, bukan klaim data. |
| 4 | Foto Joseph Lubin | Foto pria berjanggut berjas gelap, latar gelap, tangan terkatup | Panel abu-abu dengan deskripsi foto sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel (bukan foto asli). |
| 5 | Objek 3D perak metalik ("Opportunity") | Objek 3D perak metalik besar (bentuk reflektif, berputar/cairan-logam) yang tetap terlihat saat scroll | Lingkaran gradasi putih-perak-abu (radial-gradient nama warna) yang sticky di kanan saat scroll | Tanpa aset 3D; bentuk dan gerakan putar/cairan tidak direplika, hanya sifat fixed/terlihat saat scroll. |
| 6 | Dashboard: status "LOADING..." | Awalnya "LOADING..." lalu nilai live tampil | Saat view dashboard dibuka pertama kali, "LOADING..." tampil lalu nilai muncul setelah jeda singkat | Jeda di build adalah pilihan representasi (durasi tidak tercatat). |
| 7 | Dashboard: grafik SBET/ETH | Grafik Mei–Nov (sumbu 4–12) dan grafik 1.5K–3K | Hanya label grafik sebagai teks di kartu ("Grafik Mei–Nov, sumbu 4–12" / "Grafik 1.5K–3K") | Grafik dashboard tidak digambar ulang — datanya tidak terpublikasi di laporan; tidak dikarang bentuknya. |
| 8 | Disclaimer dashboard | Baris tebal verbatim + isi disclaimer berupa RINGKASAN (parafrase) di laporan | Baris tebal dikutip verbatim; isi disajikan sebagai ringkasan dengan label jelas "RINGKASAN ISI DISCLAIMER (parafrase — BUKAN kutipan verbatim kata-per-kata)" | Sesuai catatan Tole di laporan: isi disclaimer JANGAN disajikan sebagai kutipan verbatim. |
| 9 | Seksi "FAQ" | Heading SAJA — pertanyaan/jawaban tidak tertangkap | Heading "FAQ" + catatan kecil bahwa pertanyaan/jawaban tidak tertangkap | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. Tidak ada pertanyaan FAQ yang dikarang. |
| 10 | Tab "SBET" / "ETH" | SBET terpilih; tab "ETH" tidak diklik — BELUM TERAMATI | Tab "SBET" terpilih (aktif); tab "ETH" data-dead | Pergantian grafik saat tab diklik tidak dikarang. |
| 11 | Kontrol "More information" (i) | Tiap metrik dashboard punya kontrol "More information" (i); tidak diklik | Ditampilkan sebagai teks "More information (i)", data-dead | Fungsinya tidak dikarang — BELUM TERAMATI. |
| 12 | Form sign-up | Field "Enter your email" + tombol "SIGN UP SIGN UP" (tidak diisi, tidak dikirim) | Field + tombol yang sama; tombol data-dead (tidak mengirim) | Tidak ada pengiriman form di build. |
| 13 | Layar putih sebelum hero ter-render | Pada load pertama halaman awalnya tampil layar putih kosong di screenshot sebelum hero gelap ter-render | Tidak direpresentasikan sebagai layar putih terpisah (build langsung menampilkan hero dengan animasi fade-in) | Peristiwa render sesaat; animasi fade-in hero di build adalah representasi masuknya hero, bukan klaim layar putihnya. |
| 14 | Warna | Latar biru gelap/hitam pekat, teks putih, aksen biru terang, merah/pink untuk "NOT LIVE OUTSIDE MARKET HOURS" | Nama warna CSS deskriptif saja (midnightblue, darkblue, black, white, dodgerblue, deepskyblue, lightgrey, pink, lightgreen, silver, grey, dimgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. "NOT LIVE OUTSIDE MARKET HOURS" memakai pink (merah/pink di spek). |
| 15 | Link belum teramati | "ABOUT", "INVESTORS", "OPPORTUNITY", "NEWS", "Learn more about us →", "VIEW PRESS RELEASE" (6 item), "PRIVACY POLICY", "TERMS OF USE", link sosial ("Facebook", "Twitter", "LinkedIn"), "BACK TO TOP", "SEE INVESTOR INFORMATION →" — tidak dibuka | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali "ETH DASHBOARD" dan "EXPLORE THE DASHBOARD →" yang membuka view dashboard di file yang sama, dan "BACK TO TOP" yang menggulir ke atas | Membuka view dashboard adalah representasi halaman dashboard yang memang ada; "BACK TO TOP" adalah representasi dari label tombolnya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA popup, TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA ikon search, cart, akun, atau bahasa di header — tidak ditambahkan.
- TIDAK ADA pertanyaan/jawaban FAQ — tidak dikarang.
- TIDAK ADA alamat pos, email, atau telepon di footer — tidak ditambahkan.
- TIDAK ADA form yang diisi atau dikirim.
- TIDAK ADA sign-in / login, TIDAK ADA transaksi.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Pertanyaan/jawaban FAQ (teks dan model interaksi: accordion atau tampil semua).
- Perilaku tab "ETH" di kartu "Key Metrics" (apakah grafik berubah saat diklik).
- Fungsi kontrol "More information" (i) tiap metrik dashboard.
- Isi di balik link yang tidak dibuka saat observasi (lihat baris 15 di atas).
- Layout mobile/menu — tidak diuji.
- Semua nilai dashboard adalah snapshot data live saat observasi 26 Nov 2026 (terakhir diperbarui "November 25, 2026 7:59:34 PM ET") — jangan diklaim masih berlaku sekarang.
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build; jeda "LOADING..." dan transisi di build adalah pilihan representasi, bukan klaim durasi asli).
- Animasi penggambaran garis grafik Key Metrics saat load — BELUM TERAMATI.
- Efek hover pada tombol/nav — BELUM TERAMATI.

## 5. KESIMPULAN

- Build mereplika homepage + halaman ETH Dashboard dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: foto, objek 3D, dan grafik diganti panel/teks deskriptif; disclaimer disajikan sebagai ringkasan berlabel, bukan kutipan verbatim.
- Tidak ada teks, angka, harga, tanggal, atau elemen yang dikarang di luar laporan.
