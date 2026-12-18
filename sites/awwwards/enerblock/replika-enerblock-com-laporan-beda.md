# Laporan Beda — Halcyon Co (replika vs situs asli)

- **URL:** https://halcyonco.example
- **JENIS SITUS:** Situs perusahaan energi terdistribusi / blockchain (Weebly) — halaman statis dengan halaman About
- **Tanggal observasi:** 27 Nov 2026, Env 1 08:28–09:17 +03
- **Sumber:** laporan inspeksi DPS batch 07 (laporan-inspeksi-batch-07-dps.md) — bagian No. 232 — + replika-enerblock-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | About | Gambar | Foto/ilustrasi turbin angin dan panel surya di atas tangan, dan ilustrasi jaringan hijau | Placeholder berlabel deskriptif dengan caption "Picture" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, hijau, abu gelap-kehijauan — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage, About | Semua | Homepage + About sebagai halaman terpisah (URL berbeda: / dan /about.html) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 4 | Homepage | Paragraf pengantar | Paragraf muncul dua kali di teks halaman (satu per copy layout) | Satu copy paragraf yang terlihat saja | Tidak perlu diperbaiki — copy kedua adalah duplikat layout, bukan konten tambahan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "home", "about", "contact" (huruf kecil), "Halcyon Co", "UNLOCKING DISTRIBUTED POTENTIAL", "Put More Energy In Your Hands", "Halcyon Co's patented Power Electronics architecture delivers the highest operating efficiencies for distributed energy storage systems. Our plug-and-play solution easily installs in existing energy systems, without the need for system re-design.", "The Halcyon Co Solution", "Blockchain Enabled", "Harmonizing Grid Infrastructure", "Halcyon Co offers simple integration, secure control, and complete transparency in the management of distributed energy systems.", "© Copyright Halcyon Co LLC 2019. All Rights Reserved.", "POWERED BY Create your own unique website with customizable templates. Get Started", serta seluruh teks halaman About ("Halcyon Co is building the premier distributed energy network using proven technology, an innovative business model, and the world's leading blockchain platform.", "HARDWARE EFFICIENCY", "Advanced Power Electronics", "Behind-the-Meter Grid Services", "Off-Grid Backup Power", "Simple Integration with Installed Systems", "BLOCKCHAIN FLEXIBILITY", "Secure Transactive Energy Platform", "IoT Device Interoperability", "Maintains Anonymity and Privacy", "Simple, User-Defined Rules", "NETWORK TRANSPARENCY", "Autonomous Modernized Grid Ecosystem", "Reduces Utility Costs and Increases ROI", "Delivering Value without Disruption").
- Situs statis: hover tautan navigasi menampilkan garis bawah hijau tanpa perubahan warna teks; scroll tanpa gerakan — diterapkan apa adanya, tanpa animasi yang dikarang.
- Kontradiksi dipertahankan apa adanya: situs menampilkan diri sebagai perusahaan saat ini sementara setiap halaman berhak cipta 2019 dan membawa footer Weebly; "BLOCKCHAIN" (heading) vs "Blockchain" (di tempat lain).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "contact" (tautan tidak berfungsi di build, ditandai data-dead).
- Gambar About: satu gambar sempat masih memuat pada pengambilan sampel pertama (sudah termuat pada scroll berikutnya); gambar diganti placeholder berlabel.
- Durasi / easing semua animasi (tidak tercatat; situs ini 0 gerakan Terverifikasi).
- Tablet dan mobile: not verified.
