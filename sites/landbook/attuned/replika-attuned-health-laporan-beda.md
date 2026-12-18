# Laporan Beda — Kopi Senja Digital (replika vs situs asli)

- **URL:** https://kopisenjadigital.example
- **JENIS SITUS:** Toko e-commerce layanan tes kesehatan (scan wellness / endurance dari sampel rambut dan air liur) — Kopi Senja Digital (dulu Ruti)
- **Tanggal observasi:** 27 Nov 2026, 12:42–12:56 UTC (15:42–15:56 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian No. 296 — + replika-attuned-health-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Countdown sale | Nilai live yang berdetak per menit ("Ends in 3d 16h 17m" lalu "16h 13m" ~4 menit kemudian) | Countdown JS live yang menghitung mundur ke Senin 23:59 ET berikutnya dan berdetak per menit; nilai awalnya dihitung saat load, bukan nilai observasi yang di-hardcode | Tidak perlu diperbaiki — nilai observasi memang tidak boleh di-hardcode karena live | Low |
| 2 | Homepage | Video hero | Video ruang tamu Natal 1990-an, TV membalik pesan, lampu peri / garland, autoplay + looping | Panel placeholder berlabel dengan deskripsi video ("A 1990s Christmas living room: a vintage TV on a sideboard flips between a yellow 30% off every kit") + indikator "playing" kecil; bukan file video | Ganti placeholder dengan tangkapan/video asli bila tersedia | Medium |
| 3 | Homepage | Manifesto | Kalimat panjang muncul kata demi kata, abu-abu pucat → hitam saat scroll; kalimat lengkap tidak tercatat (terpotong dalam ekstraksi) | Kalimat yang sama sampai titik potong ("…strengths. Through"), kata demi kata berubah abu-abu pucat → hitam saat scroll via IntersectionObserver | Lengkapi kalimat bila teks lengkap tersedia | Low |
| 4 | Homepage | Mega-menu WELLNESS | Panel besar terbuka saat hover, berisi tautan produk dan gambar | Panel yang sama terbuka saat hover (muncul seketika, tanpa transisi) dengan teks dan harga yang sama; gambar diganti label teks | Tidak perlu diperbaiki — gerakan buka tidak teramati | Low |
| 5 | Homepage | Section fade/slide | Section-section fade/slide masuk saat scroll | Fade/slide masuk via IntersectionObserver (durasi transisi CSS adalah placeholder — durasi asli "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Marquee Endurance | "Kopi Senja Digital SMARTER ·" dan "RECOVER BETTER ·" bergulir horizontal, loop terus | Dua marquee CSS yang bergulir horizontal, teks diulang 4× seperti di situs asli (kecepatan marquee adalah placeholder) | Ukur kecepatan persis dari situs asli bila memungkinkan | Low |
| 7 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, hitam, merah gelap, hijau sage pucat — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 8 | Semua | Semua gambar | Foto/gambar situs asli (hero, kit, "Runners at night", foto Josh) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 9 | Homepage | Hero | Dua gambar hero dilaporkan gagal loading/decoding pada load kedua di browser observasi | Semua panel tampil normal di build (tidak direproduksi kegagalannya) | Tidak perlu diperbaiki — kegagalan itu kemungkinan lingkungan observasi | Low |
| 10 | Homepage | Reload | Reload mempertahankan posisi scroll (kembali ke footer) | Reload build kembali ke atas (perilaku browser standar) | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar pengumuman merah gelap: "Our only sale of the year. Every kit is 30% off through Monday at 11:59pm ET." + countdown live + "Apply 30% off".
- Navigasi sticky: WELLNESS / ENDURANCE / START HERE / LEARN — "Kopi Senja Digital" — SEARCH / ACTIVATE / ACCOUNT / Cart (0) + "Skip to content".
- Hero hitam: "BLACK FRIDAY TO CYBER MONDAY" — "Only sale of the year." — "Use code ATTUNED30 at checkout" — "Shop the kits 30% off" — "Play to win a free scan →".
- Trust strip: "Thousands of people helped" — "Hair and saliva, collected at home" — "No blood draw, no clinic" — "Results in about one week" — "SHOP THE SCANS".
- Tiga kartu scan: Wellness $349 / Food & Supplement $89 / Endurance $299 dengan deskripsi dan tombol "Add to cart" yang sama.
- How it works 01/02/03, Results 01–04, testimoni (Sarah H. / Cole. C. / Amanda R.), marquee Endurance, "A NOTE FROM JOSH", newsletter "Stay in tune.", footer lengkap dengan "© 2026 Kopi Senja Digital, LLC".
- Halaman About: 4 langkah proses, "Josh Blatchford, Kopi Senja Digital Founder & Lyme Warrior", "I was spending nearly $30k/year on my health…", ADVISORY BOARD, reviews 5.0 / 21 reviews, "Ruti Saved Me Life. Literally." [sic].
- Animasi §8A: countdown berdetak, video hero looping, manifesto kata-per-kata, fade/slide scroll, dua marquee diterapkan; mega-menu, underline hover, loading screen, counter lain ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi.
- Tidak ada audio di build (tidak ada tag audio, tidak ada autoplay).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan buka mega-menu WELLNESS (slide/fade) — panel hanya tampil.
- Efek hover selain underline pada tautan — underline saja, tanpa gerakan.
- Loading screen — tidak terlihat pada kedua load.
- Counter angka lain selain countdown sale.
- Isi pesan TV dalam video hero selain "30% off every kit".
- Kalimat-kalimat yang terpotong dalam ekstraksi (video, "within 14", "Or save 5% with a subscrip", manifesto, kutipan Sarah H., disclaimer footer).
- Perilaku klik tombol "Add to cart" / "Take the quiz" / "Shop the kits 30% off" — tombol inert di build.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
