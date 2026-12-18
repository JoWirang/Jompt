# Laporan Beda — Mateo Cruz Collective (replika vs situs asli)

- **URL:** https://mateocruzcollective.example
- **JENIS SITUS:** Situs studio desain digital, brand dan teknologi (portofolio karya)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Studio, dibuka langsung via URL)
- **Sumber:** laporan inspeksi DPS batch 189 OnePageLove (laporan-inspeksi-batch-189-dps.md) — bagian No. 1144 — + replika-kaleidografik-com-spesifikasi.md + terminal-inspeksi-batch-189.md (bagian 1144)
- **Build yang dibandingkan:** index.html (satu file; homepage carousel horizontal + view Studio)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Carousel | Video hero dan video karya (Vimeo, lazy Blazy) — tidak jalan di browser observasi, hanya still frame | Still frame placeholder berlabel "[GAMBAR] foto/video still" — video asli tidak disalin dan tidak diputar | Ganti placeholder dengan video asli bila tersedia | Medium |
| 2 | Homepage | Carousel | Carousel Flickity fade dengan autoPlay per-carousel (interval 400/500/1000/1500/2000) dan pergantian slide instan (opacity 0 ms) | Strip horizontal yang digerakkan wheel (scrollLeft -= delta/1.5); tidak ada auto-advance | Tambahkan auto-advance instan per interval bila perilaku autoPlay perlu direplika | Low |
| 3 | Homepage | Navigasi | Klik "Studio" hanya mengubah underline + me-reset carousel; halaman Studio dibuka langsung via URL /studio/ | Klik "Studio" membuka view Studio di build (agar halaman kedua dapat dilihat) | Tidak perlu diperbaiki — perilaku klik asli adalah keadaan satu klik, bukan navigasi; view Studio disediakan agar isinya dapat dilihat | Low |
| 4 | Studio | Panel lanjutan | Panel-panel Studio lanjutan ada tapi TIDAK TERTANGKAP (kontrol "Next Slide Navigation" tertutup, tidak bisa diklik) | Panel lanjutan tidak dibangun | Observasi ulang panel lanjutan bila kontrol dapat diklik; sampai saat itu biarkan tidak dibangun | Low |
| 5 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu sangat pucat, hitam, abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Carousel | Foto/video karya asli (panel tengah besar yang buram + panel sisi) | Placeholder deskriptif berlabel "[GAMBAR] foto/video still" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 7 | Homepage | Header | Tautan "Play" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Carousel | Teks tepi-kanan panel terpotong ("global community that empowers individua" dst) | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 9 | Homepage | Footer | Tidak ada footer yang terjangkau (scroll vertikal berhenti setelah langkah pertama) | Tidak ada footer di build | Tidak perlu diperbaiki — sesuai observasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: navigasi "Work" "Studio" "Play" + "+44 (0)117 329 0708" + "hello@mateocruzcollective.example", watermark "Mateo Cruz Collective" / "Mateo Cruz Collective Graf", judul carousel "Richard Luxton" "Richard Luxton +" "New Balance x Versus" "The Player's Lounge" "HUSK 9" "Sound Off" "Work, About, Contact", teks panel terpotong, serta teks halaman Studio "A digital design, brand and technology studio." "We partner with visionary brands and creative studios around the world to build thoughtfully beautiful websites." dan poster "I LIKE IT. WHAT IS IT?".
- Homepage berupa carousel horizontal pinned: viewport pertama kosong abu pucat, satu langkah scroll memunculkan carousel, scroll vertikal lanjutan tidak menggerakkan halaman (wheel dibajak jadi scroll horizontal).
- Custom cursor: dot hitam 16×16 px mengikuti pointer; hover panel karya memperbesar dot (expand 350 ms) dan panah carousel muncul (opacity 200 ms + delay 150 ms).
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/7 Terverifikasi; 7 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Play".
- Isi panel-panel Studio lanjutan (kontrol Next tertutup).
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
