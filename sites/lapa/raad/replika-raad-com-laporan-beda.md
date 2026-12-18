# Laporan Beda — VantageGrid Co (replika vs situs asli)

- **URL:** https://vantagegridco.example
- **JENIS SITUS:** Platform data drone — The Drone Data Platform for Global Industry
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:38 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 47 (laporan-inspeksi-batch-47-dps.md) — bagian Site 5 (No. 435) — + replika-raad-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (black, white, lightgrey, dimgrey, darkslategrey — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto udara gelap ladang/jalan di latar hero | Hero latar hitam polos tanpa foto (tidak ada gambar latar) | Ganti dengan foto udara asli bila tersedia | Medium |
| 3 | Homepage | TRUSTED BY | Label "TRUSTED BY" terbaca; logo perusahaan blank / masih loading (persegi gelap kosong) | Label "TRUSTED BY" dibangun dengan strip kosong di bawahnya (tanpa logo) | Tidak perlu diperbaiki — logo tidak terbaca di screenshot; jangan dikarang | Low |
| 4 | Homepage | ORDER WALKTHROUGH | Panel gelap besar dengan gambar mirip peta dan peta kecil di bawah | Panel dengan placeholder "[GAMBAR] map-like image with a small map at the bottom" | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 5 | Homepage | Coverage | Area peta/statistik berupa bidang gelap kosong (loading) | Bidang gelap kosong (tanpa angka coverage) | Tidak perlu diperbaiki — angka coverage tidak terbaca di screenshot; jangan dikarang | Low |
| 6 | Homepage | See the platform in action | Gambar platform gelap lebar dengan peta/toolbar kecil di bawah | Placeholder "[GAMBAR] wide dark platform image with a small map/toolbar at the bottom" | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 7 | Homepage | What our customers say | Kartu kutipan pelanggan; teks kutipan tidak terbaca pada skala screenshot | Heading "What our customers say" dibangun tanpa teks kutipan | Observasi ulang teks kutipan bila memungkinkan, lalu tambahkan | Low |
| 8 | Homepage | Fixed header | Navigasi atas tetap terlihat saat scroll (posisi tetap) | Navigasi atas dibuat sticky (position: sticky) — posisi tetap, tanpa gerakan animasi | Tidak perlu diperbaiki — sesuai §8A no. 3 (fixed header, bukan animasi) | Low |
| 9 | Semua | Semua | Durasi / easing animasi persis | TIDAK ADA animasi di build — §8A 0/3; durasi generik CSS dari inspeksi terminal (mis. marquee 38s, scan 6.5s) TIDAK dipakai sebagai durasi §8A | Tidak perlu diperbaiki — sesuai §8A 0/3 | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: logo "VantageGrid Co", "FOR INDUSTRIES ⌄", "FOR PILOTS ⌄", "RESOURCES ⌄", "SIGN IN" (pill outline), "ORDER NOW" (pill outline).
- Hero (versi BROWSER): "The Drone Data Platform for Global Industry" + sub-headline + tombol "Order Now" / "View Coverage" + tautan "How it works" / "Learn more" + statistik "16,000+ / Vetted pilots", "70+ / Countries", "24H / Capture time", "40+ / Data types".
- "How to order aerial data": langkah 01/02/03 verbatim + kolom kanan "ORDER WALKTHROUGH" ("A quick preview of the VantageGrid Co ordering experience.", "Try the interactive demo").
- Coverage: "How fast is VantageGrid Co in your area?" + "Check coverage, pricing and delivery times instantly."
- "See the platform in action": langkah 01/02/03 verbatim.
- "How it works": langkah 1/2/3 verbatim.
- "Your data, where you work": 8 tile integrations ("TerraMap Pro", "OpenMapper", "DraftCore", "Buildform", "Planet Lens Engine", "BucketStore", "Cirrus Cloud", "VaultStore").
- "Industries we serve": 8 tile ("Financial Services", "Construction", "Utilities", "Telecoms & Fiber", "Solar", "Industrial & Commercial Properties", "Insurance", "Dock-based Solutions").
- Closing CTA: "Start capturing your world in high resolution" + "Order Now" / "Contact Sales" + "No credit card required • Cancel anytime".
- Footer: "VantageGrid Co" + "Professional drone services for mission-critical operations." + kolom INDUSTRIES / RESOURCES / COMPANY + "© 2026 VantageGrid Co. All rights reserved." + "Privacy Policy · Terms of Service".
- Halaman About: "About VantageGrid Co" + "Our company" (4 paragraf) + "Our vision" + "Our approach" (Seamless execution / End-to-end / Quality assurance / Data hub, not just data capture — berakhir "sync it straight to your own BucketStore, Cirrus Cloud, or" terpotong apa adanya) + "Only talk to sales if you want to" + "AI Agent Friendly" + "Ubiquity — 16,000+ drones under management. Global data availability in less than 24 hours." + Leadership team (Rowan Hale, Milo Venn, Dara Quill, Sol Brenner).
- Varian H1 HTML mentah ("Satellites take pictures. VantageGrid Co answers questions." + "From $200 … 2 cm GSD … under 48 hours") TIDAK dipakai sebagai hero; hanya dicatat di spec §12 — kedua versi tidak direkonsiliasi.
- Animasi §8A: 0 Terverifikasi, 3 BELUM — build tidak mengandung gerakan apa pun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Nama perusahaan logo "TRUSTED BY" (blank/loading di screenshot).
- Angka coverage / peta coverage (bidang gelap kosong di screenshot).
- Teks kutipan pelanggan (tidak terbaca pada skala screenshot).
- Durasi animasi apa pun (§8A 0/3); durasi generik CSS di section INSPEKSI TERMINAL prompt.md bukan durasi §8A.
- Ukuran font-size H1 spesifik; sumber file font (tidak ada @vantagegridco-face/woff2 di file yang terunduh).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
