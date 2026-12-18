# Laporan Beda — Atelier Nord Craft (replika vs situs asli)

- **URL:** https://ateliernordcraft.example
- **JENIS SITUS:** Situs agensi kreatif terintegrasi (portofolio / work)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** Teramati penuh (homepage + halaman kedua Fizzly)
- **Sumber:** laporan inspeksi DPS batch 180 Lapa (laporan-inspeksi-batch-180-dps.md) — bagian No. 1096 — + replika-zero-nyc-spesifikasi.md + terminal-inspeksi-batch-180.md (bagian 1096)
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman Fizzly)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video sizzle-reel asli (23,018 detik, 1920×1080, 24 fps, autoplay + loop) | Area video gelap dengan label "[VIDEO] sizzle-reel" yang frame-nya berganti setelah scroll — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 2 | Homepage | Kartu Fizzly | Video kartu asli (12,000 detik, 3840×2160, 30 fps, autoplay + loop) | Area video dengan label "[VIDEO] kartu Fizzly" yang susunan kalengnya berganti — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, hijau limau, teal, oranye — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Job listings | 3 gambar gagal decode di viewport job listings (gambar asli tidak ter-render) | Tiga placeholder berlabel "[GAMBAR GAGAL DECODE]" | Tidak perlu diperbaiki — sesuai keadaan asli (gambar gagal decode) | Low |
| 5 | Homepage | Hero | Video hero gelap/kosong di atas kedua load, baru mulai setelah scroll | Area video gelap dengan segitiga play; frame mulai berganti setelah scroll | Sudah sama — keadaan asli direplika | Low |
| 6 | Homepage | Setelah Connect | Viewport hitam kosong penuh sebelum FAQ | Section hitam kosong setinggi satu viewport | Sudah sama — keadaan asli direplika | Low |
| 7 | Homepage | FAQ | Heading "FAQS" + 2 pertanyaan pertama tidak tertangkap di screenshot yang dikirim | Heading + 2 pertanyaan pertama tidak dibangun; hanya 4 pertanyaan yang tertangkap | Observasi ulang viewport FAQ bila ada; sampai saat itu biarkan tidak dikutip | Low |
| 8 | Homepage | Layanan | Item layanan 04 tidak tertangkap di laporan | Item 04 tidak dikutip | Observasi ulang bila ada; sampai saat itu biarkan tidak dikutip | Low |
| 9 | Halaman Fizzly | Marquee | Reload pertama halaman blank putih, lalu render | Halaman Fizzly dibangun dalam keadaan ter-render penuh | Tidak perlu diperbaiki — blank adalah keadaan sesaat satu reload, bukan desain situs | Low |
| 10 | Homepage | Footer | Foto tangan asli pada wordmark "Atelier Nord Craft" | Placeholder deskriptif "[GAMBAR] foto tangan" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 11 | Homepage | Header, Connect | Tautan "job board", "INSTAGRAM", kartu kerja selain Fizzly menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 12 | Homepage | Semua | Fragmen teks terpotong di tepi screenshot (mis. "PamperedK", "COOKIES & CRE", "NapH", "rin", "RVA - …", "23 BIL DOLLA BRAN", "PER NTO WORK", "h of Fide", "PEOPLE COME TO US TO:") | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header "Atelier Nord Craft is an integrated creative agency." / "CONTACT", "WE BUILD BREAK" / "THROUGH BRANDS.", semua teks kaleng dan kartu kerja, layanan 01–03 + 05–06, logo klien, job listings, "AROUND THE STUDIO", "CONNECT WITH A Atelier Nord Craft." beserta empat baris kontak, 4 pertanyaan FAQ yang tertangkap, footer "COOKIE SETTINGS" / "© 2026 Atelier Nord Craft, INC." / "PRIVACY POLICY", dan teks halaman Fizzly.
- Wordmark raksasa "Atelier Nord Craft" terpotong di bawah viewport — dibangun apa adanya.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie selain teks footer.
- Animasi §8A: 2/8 Terverifikasi (r1 video hero 23,018 detik; r2 video kartu Fizzly 12,000 detik — keduanya fill dari terminal TERPETAKAN); 6 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Heading "FAQS" + 2 pertanyaan pertama.
- Item layanan 04.
- Playback video kartu ORVA dan Sign Our Book (hanya satu frame tiap kartu).
- Gerak underline di bawah "BREAK".
- Tujuan tautan "job board", "INSTAGRAM", dan kartu kerja selain Fizzly.
- Durasi / easing semua baris BELUM (tidak tercatat).
- Tablet dan mobile: not verified.
