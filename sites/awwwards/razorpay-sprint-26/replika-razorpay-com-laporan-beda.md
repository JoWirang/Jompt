# Laporan Beda — Halcyon Co Digital (No. 261)

- **Sumber:** laporan inspeksi DPS batch 13 (laporan-inspeksi-batch-13-dps.md) — bagian Site 1 (No. 261) — + replika-halcyoncodigital-com-spesifikasi.md
- **URL:** https://halcyoncodigital.example
- **Tanggal:** 27 Nov Halcyon Co Digital

## Yang berbeda dari situs asli (dan kenapa)

1. **Scene 3D hero disederhanakan.** Situs asli menampilkan scene 3D wireframe (globe, botol, tas, roti, bentuk buah, bar chart, panel mock) yang bergerak/berputar terus dan berubah posisi saat scroll. Build memakai bentuk-bentuk wireframe sederhana (div berbingkai) yang berputar pelan via CSS dan bergeser saat scroll. Ini representasi, bukan WebGL asli. Durasi putaran di build adalah nilai placeholder build — durasi asli "tidak tercatat".
2. **Loading bar memakai durasi placeholder.** Bar biru mengisi lalu hero muncul, sesuai yang teramati; durasi pengisian di build adalah nilai placeholder karena durasi asli tidak tercatat.
3. **Teks visual-only ditampilkan sebagai panel mock-up berlabel.** Teks mock chat "pantrycloud", angka dashboard ("₹2,80,000", "CONVERSION RATE 68%", dst.), dan teks "GLOBAL CHECKOUT" / "MAGIC CHECKOUT" tampil di dalam panel berlabel "[mock-up visual]" — teks-teks ini terlihat di screenshot mock-up 3D/canvas situs asli, bukan di text layer halaman.
4. **Ticker tidak dianimasikan.** Ticker "Halcyon Co Digital ticker" tampil statis sebagai strip berlabel; gerakannya tidak terukur di screenshot observasi (BELUM TERAMATI), jadi tidak dibuat gerakannya.
5. **Indikator scroll statis.** "SCROLL TO SEE 100+ UPDATES" tampil tanpa pulsing, sesuai observasi (BELUM TERAMATI).
6. **Hover tanpa efek.** "GET ACCESS", "EXPLORE", dan "READ MORE" tidak menunjukkan perubahan warna/ukuran saat hover di observasi (BELUM TERAMATI); di build hover tidak memberi efek visual.
7. **Tautan "READ MORE" inert.** Tidak ada tautan "READ MORE" yang diklik saat observasi, jadi di build tautan-tautan itu tidak mengarah ke mana pun (data-dead); konten detail produk di baliknya tidak direplika. Kartu seksi 03 tidak menampilkan label "READ MORE" karena laporan tidak mencatat label itu di seksi 03.
8. **Slideshow halaman kedua statis.** Kontrol Previous / Next di hero halaman kedua tampil disabled seperti saat observasi; slide yang tampil adalah slide pertama ("Sell in India. Settle Globally. Without an India Entity."). Rotasi slide tidak dibuat karena timing-nya tidak tercatat.
9. **Navigasi muncul setelah hero.** Sesuai observasi: navigasi atas tidak terlihat di hero paling atas, muncul setelah scroll ke seksi bernomor; seksi aktif di-highlight biru terang. Di build ini diimplementasikan dengan scroll listener.
10. **Tidak ada cookie banner.** Tidak ada cookie banner yang teramati di situs asli, jadi build tidak menampilkan banner apa pun.
11. **Tidak ada audio.** Build tidak memakai tag audio dan tidak ada autoplay suara.

## Yang sama dengan situs asli

- Semua teks homepage dan halaman kedua disalin verbatim dari laporan, termasuk kata-kata yang menempel di hasil ekstraksi ("Yourbusinesshasanewco-founderandit'sAI-native." dan sejenisnya), typo "Sandwhich", "Rupay", dan footer "Copyright © Halcyon Co Digital FTX26".
- Kontradiksi internal dipertahankan apa adanya: varian nama "Halcyon Co Digital'26" / "Halcyon Co Digital/26" / "Halcyon Co Digital 26" vs "FTX26"; tiga pasang deskripsi duplikat kata-per-kata; "Agentic Business Banking" di 01/E dan di seksi 06; "100+ Launches" vs "100+ UPDATES".
- Teks yang terpotong di laporan disalin hanya sampai titik potong.
- Urutan seksi, label navigasi, kutipan, dan semua item (4 + 6 + 4 + 4 + 5 + 11 + 12 + 12 + 4 + 11) lengkap.
