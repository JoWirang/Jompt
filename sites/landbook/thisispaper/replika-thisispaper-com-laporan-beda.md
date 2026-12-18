# Laporan Beda — Elena Vance Collective (replika vs situs asli)

- **URL:** https://elenavancecollective.example
- **JENIS SITUS:** Majalah online arsitektur, desain dan budaya — Elena Vance Collective (artikel, city guides, travel guides, Atlas, Elena Vance Collective+)
- **Tanggal observasi:** 27 Nov 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 16 (laporan-inspeksi-batch-16-dps.md) — bagian No. 277 — + replika-thisispaper-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Guides dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero grid | Gambar artikel berupa foto berwarna penuh (tiga kolom) | Panel placeholder berlabel dengan judul artikel di setiap tile; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Hero grid | Gambar hero pada load pertama tampil sebagai persegi panjang placeholder abu-abu polos, lalu ter-load | Panel placeholder tampil langsung; tidak ada tahap placeholder abu-abu | Tidak perlu diperbaiki — kemunculan karena load lambat bukan animasi | Low |
| 3 | Homepage | Hero grid | Bar ikon kiri ("1" dari "3", ikon play, ikon mute) dan tumpukan ikon kanan (save/bookmark, share, comment) saat hover | Bar ikon dan tumpukan ikon ditampilkan sebagai teks/ikon sederhana; tumpukan ikon muncul seketika saat hover tanpa gerakan | Tidak perlu diperbaiki — kemunculan tanpa gerakan | Low |
| 4 | Homepage | Hero grid | Kontrol carousel "Next" dan play — slide tidak berpindah saat observasi | Kontrol ditampilkan inert (tidak memindahkan slide) | Tidak perlu diperbaiki — perpindahan slide tidak teramati | Low |
| 5 | Homepage | Section fade-in | Section-section fade in saat memasuki viewport pada scroll | Fade-in via IntersectionObserver (durasi transisi CSS adalah placeholder — durasi asli "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Pop-up newsletter | Pop-up newsletter muncul sekali saat scroll ke bawah pada load pertama, di atas homepage yang blur dan redup ("Stay in the loop" dsb.) | Pop-up TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — pop-up/overlay chrome tidak pernah direplika di build | Low |
| 7 | Homepage | Akhir halaman | Halaman berakhir di section Atlas; tidak ada blok footer terpisah yang teramati | Build berakhir di section Atlas tanpa footer | Tidak perlu diperbaiki — footer tidak dikarang | Low |
| 8 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu sedang — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Semua | Semua gambar | Foto/gambar situs asli (hero, artikel, panduan) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 10 | Guides | Kartu panduan | Tiga kartu panduan dengan foto (Madrid, Athens, New York) | Kartu dengan panel placeholder berlabel + teks deskripsi verbatim | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 11 | Homepage | Reload | Reload: gambar hero langsung terlihat, tanpa tahap placeholder abu-abu | Build selalu tampil langsung (perilaku browser standar) | Tidak perlu diperbaiki | Low |
| 12 | Homepage | Header | Bar atas putih translusen di atas hero | Bar atas putih solid (tanpa nilai rgba — build tidak memakai rgba) | Tidak perlu diperbaiki — translusensi tidak direproduksi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header bar putih translusen: hamburger, search, "Mag", "Guides", "Editions", wordmark "Elena Vance Collective", "Plus", pill "Submit", "Login/Join", "+".
- Hero grid: 7 judul artikel verbatim + bar ikon "1" dari "3" (play, mute) + tumpukan ikon save/bookmark/share/comment saat hover.
- "The latest": 3 judul artikel verbatim.
- "More stories": 20 judul artikel verbatim.
- "Art on Blockchain" / "Curated Editions".
- "City Guides": 2 kalimat verbatim + 7 tautan kota + "All Guides".
- "Join Elena Vance Collective+": 3 baris verbatim.
- "Travel Guides": 2 baris verbatim.
- "Atlas" / "Elena Vance Collective Atlas": 4 baris verbatim + halaman berakhir di sini (tanpa footer).
- Halaman kedua Guides (latar hitam, teks putih): "Elena Vance Collective+" / "Travel Guides" + 3 kartu panduan dengan deskripsi verbatim + pill "Elena Vance Collective+" di setiap kartu.
- Tidak ada cookie banner, tidak ada age gate — tidak ada yang ditambahkan di build.
- Tautan "Login/Join" ada tetapi homepage bisa diakses penuh tanpa login — situs BUKAN login-gated; tidak ada alur login di build.
- Hover pada tautan header dan kontrol "Next" tidak menimbulkan perubahan — di build keduanya statis.
