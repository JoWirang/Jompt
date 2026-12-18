# Laporan Beda — Lumen Craft Studio (replika vs situs asli)

- **URL:** https://lumencraftstudio.example
- **JENIS SITUS:** Situs produk kendaraan listrik — sepeda motor Lumen Craft Studio listrik "Lumen Craft Studio EXR" (Lumen Craft Studio)
- **Tanggal observasi:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 12 (laporan-inspeksi-batch-12-dps.md) — bagian No. 260 — + replika-rideradian-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Our Story sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar/video | Foto hero motor kuning-hitam, area video gelap besar, video rilis | TANPA gambar/video sama sekali — build hanya teks dan blok berwarna deskriptif; area video berupa placeholder berlabel dengan tombol play inert | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu pucat, kuning terang, ungu, biru — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero fade-in | Setelah reload, blank putih sekitar 14 detik lalu hero fade-in (14 detik = delay loading, BUKAN durasi animasi) | Hero fade-in via CSS saat load dengan durasi placeholder; delay blank 14 detik TIDAK direplika sebagai jeda | Ukur durasi fade-in persis bila memungkinkan; delay loading bukan elemen desain | Low |
| 4 | Homepage | Tombol "X" | Tombol "X" bundar putih diklik 1× — tidak ada efek terlihat | Tombol ditampilkan dan inert (klik tidak mengubah apa pun — sama seperti yang teramati) | Tidak perlu diperbaiki — fungsi sebenarnya tidak tercatat | Low |
| 5 | Homepage | Video tengah | Area video gelap besar dengan tombol play tengah dan "00:00 / 00:00"; "Unable to play media" di browser observasi | Placeholder berlabel dengan tombol play inert dan "00:00 / 00:00"; tidak ada elemen video/audio yang memutar | Tidak perlu diperbaiki — perilaku autoplay/loop tidak teramati | Low |
| 6 | Homepage | Video rilis | Tombol play besar "Play release video 2:56" — tidak memulai pemutaran di browser observasi | Tombol play ditampilkan dan inert | Tidak perlu diperbaiki | Low |
| 7 | Homepage | Banner privasi | Banner "Privacy Settings" / "Deny" / "Accept All" di kanan bawah | TIDAK ADA di build — masuk §12 saja | Tidak perlu diperbaiki — banner dibiarkan tidak disentuh saat observasi | Low |
| 8 | Homepage | Foto hero gagal load | Foto hero besar dilaporkan gagal load/decode pada satu tampilan | Kondisi gagal load tidak direplika — build selalu tampil penuh | Tidak perlu diperbaiki — kondisi load yang gagal bukan elemen desain | Low |
| 9 | Semua | Semua | Tombol "Discover EXR", "Lumen Craft Studio +", "Explore the bike", "Configure now", "Download spec sheet", "Subscribe", dan tautan MENU/SOCIALS mengarah ke tujuan masing-masing | Semua tombol/tautan itu inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "Discover EXR" | "Lumen Craft Studio" (ungu, tengah) | "Our story" "Support" "Careers" | tombol kuning "Lumen Craft Studio +"; tombol "X" bundar putih di kanan atas.
- Hero: "A new era of Lumen Craft Studio starts here." / "Discover our path ↓" / tombol play besar ("Play release video 2:56"); counter/indicator "01/50" dan "50/50" seperti yang teramati.
- "Built to go beyond limits." + paragraf Lumen Craft Studio EXR.
- Seksi produk: "Overview" "Performance" "Battery" "Storage" "Design" "App" "Maintenance" "Specs" + angka "80 km/h" "5.8 kWh" "1.5 h" "30 L" "132 kg" "890 mm" "120 Nm" "14.5 kW" + teks App / Maintenance / Specs.
- "Be the first on the line" + "From €14,450 - Reserve now for €99" + "Explore the bike" "Configure now".
- Footer: "Explore beyond limits." "Lumen Craft Studio now" / MENU / SOCIALS / newsletter "Stay up to date with our newsletter" "Subscribe" / "© 2026 | Lumen Craft Studio" "Terms & conditions" "Privacy policy" "Privacy settings" "Co-funded by EU" "Website by UNCOMMON".
- Our Story: "OUR STORY" + "For riders who go further. …" + "But that freedom is fading. Tracks close.Noise isn't accepted. …" + 5 benefit + "Built in The Netherlands. …" + asal 2017 + juara MotoE 2018 + "this succesful team" + "The team behind Lumen Craft Studio." + "This story doesn’t end in a garage. …" + "Built by engineers. Tested by champions." (Lucas Dolfing) + "What drives us" + "Be the first on the line" + "From €14,450 - Reserve now for €99" + "© 2026 | Lumen Craft Studio".
- Kontradiksi dipertahankan apa adanya: "01/50" vs "50/50"; "succesful"; "Tracks close.Noise isn't accepted."
- Animasi §8A: hero fade-in diterapkan; tombol "X", video tengah, hover "Lumen Craft Studio", scroll, looping — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku autoplay/loop video tengah dan video rilis (tidak memutar di browser observasi — JANGAN dinyatakan situs asli tanpa video).
- Fungsi sebenarnya tombol "X" bundar putih.
- Efek hover tombol "Lumen Craft Studio".
- Tujuan tautan "Discover EXR", "Support", "Careers", "Technical specs", "Download press kit", "Explore the bike", "Configure now", "Download spec sheet", "Subscribe", tautan MENU dan SOCIALS di footer.
- Durasi / easing semua animasi (tidak tercatat; blank ~14 detik adalah delay loading, bukan durasi animasi).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
