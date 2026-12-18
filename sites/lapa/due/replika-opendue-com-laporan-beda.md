# Laporan Beda — Threadline Two (replika vs situs asli)

- **URL:** https://threadlinetwo.example
- **JENIS SITUS:** Situs fintech / infrastruktur keuangan global (produk SaaS + API)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** Teramati penuh (homepage + halaman kedua Virtual Accounts)
- **Sumber:** laporan inspeksi DPS batch 180 Lapa (laporan-inspeksi-batch-180-dps.md) — bagian No. 1097 — + replika-opendue-com-spesifikasi.md + terminal-inspeksi-batch-180.md (bagian 1097)
- **Build yang dibandingkan:** index.html (satu file; homepage + view Virtual Accounts)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, biru, abu, hijau limau, lavender, teal gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto membulat asli seorang pria yang meluncur di atas heading | Placeholder deskriptif "[FOTO] foto membulat seorang pria" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Header | Pill "PLATFORM" + "BOOK A CALL" bertumpuk di semua screenshot | Pill dibangun bertumpuk (posisi tumpang tindih) | Sudah sama — keadaan asli direplika, bukan diperbaiki | Low |
| 4 | Homepage | Hero | Intro hero: huruf unclip 1,667 detik + stagger 0,025 detik/huruf dari tengah + delay intro 4,87 detik + foto scale-in 0,5 detik | Intro dibangun dengan nilai terukur yang sama (delay 4,87 detik pada load pertama) | Sudah sama (nilai fill terminal) | Low |
| 5 | Homepage | Coverage | Band biru sebagian besar kosong, tanpa peta | Band biru kosong dibangun apa adanya | Sudah sama — keadaan asli direplika | Low |
| 6 | Homepage | Semua | Celah putih besar antar seksi | Celah putih besar dibangun apa adanya | Sudah sama — keadaan asli direplika | Low |
| 7 | Homepage | Header | Header TIDAK sticky | Header dibangun non-sticky (ikut ter-scroll) | Sudah sama — keadaan asli direplika | Low |
| 8 | Homepage | CTA + footer + Virtual Accounts | Strip cookie kecil kanan-bawah menutupi ujung kanan "BUILD THE FUTURE", sebagian footer, dan sebagian kartu mata uang | Strip cookie TIDAK dibangun (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — sesuai aturan: banner/panel cookie tidak pernah dibangun | Low |
| 9 | Homepage | Kartu Hold | Viewport kartu Hold tidak tertangkap di screenshot yang dikirim | Kartu Hold tidak dibangun dengan teks karangan; dicatat sebagai tidak tertangkap | Observasi ulang viewport kartu Hold bila ada | Low |
| 10 | Homepage | Use cases | Baris use-case 1 tidak tertangkap di screenshot yang dikirim | Baris 1 tidak dibangun; hanya baris 2 | Observasi ulang baris use-case 1 bila ada | Low |
| 11 | Homepage | Footer | Kolom link footer tidak tertangkap di screenshot yang dikirim | Kolom link tidak dibangun | Observasi ulang footer bila ada | Low |
| 12 | Homepage | Hero | Tepi atas foto hero terlihat di satu capture, hilang di dua capture berikutnya pada posisi scroll sama (tidak dijelaskan) | Foto dibangun dalam keadaan settle; kejanggalan dicatat, tidak direplika sebagai gerak | Tidak perlu diperbaiki — penyebab tidak diketahui | Low |
| 13 | Homepage | Header, kartu, footer | Tautan "EXPLORE …", "Read the story", "Licenses & compliance →", "See the full coverage list →" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 14 | Homepage | Semua | Fragmen teks terpotong di tepi screenshot (mis. "n networks", "150+ countries", "Ba…", "MiCA CASP", "Your setup") | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero lengkap, kartu Collect / Convert / Pay Out, fitur 01–06, coverage, use-case baris 2, stories Rizon + Sorbet, tiga kartu lisensi, section developer beserta kode curl, keamanan, timeline 01–04, CTA, footer legal, marquee logo, dan halaman Virtual Accounts.
- Pill "PLATFORM" + "BOOK A CALL" bertumpuk; header tidak sticky; band coverage biru kosong; celah putih besar antar seksi — semua dibangun apa adanya.
- Tidak ada banner/panel cookie yang dibangun; teks strip cookie hanya di §12 spesifikasi.
- Animasi §8A: 1/9 Terverifikasi (r1 hero intro — fill: huruf 1,667 detik + stagger 0,025 detik/huruf dari tengah + delay intro 4,87 detik / 0,2 detik + foto scale-in 0,5 detik); 8 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Viewport kartu Hold, baris use-case 1, kolom link footer.
- Gerak kata aktif biru (COLLECT/HOLD/CONVERT/PAY OUT), item 01–06, fade lisensi, pengisian garis timeline, dan marquee angka/logo sebagai gerak timed (semuanya scroll-linked / instant swap).
- Efek hover "BOOK A CALL" (tidak ada perubahan terlihat) dan gerak dropdown "PRODUCTS" (instant).
- Entrance halaman Virtual Accounts sebagai gerak timed (beda antar load saja).
- Tujuan tautan "EXPLORE …", "Read the story", "Licenses & compliance →", "See the full coverage list →".
- Durasi / easing semua baris BELUM (tidak tercatat).
- Tablet dan mobile: not verified.
