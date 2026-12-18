# Laporan Beda — briefcaseopsstudio.example (replika vs situs asli)

- **URL:** https://briefcaseopsstudio.example
- **JENIS SITUS:** Company profile / landing page (SaaS — on-brand AI imagery)
- **Tanggal observasi:** 26 Nov 2026, 04:52–04:57 +03
- **Sumber:** laporan inspeksi batch-04-landbook (laporan-inspeksi-batch-04.md) + replika-exactly-ai-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, How it works, Platform, Enterprise | Foto asli (wanita di meja, foto langkah, foto produk Kave Home, kartu USB-C / hard drive) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (cokelat hangat, oranye-merah, hijau sage, abu-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Platform, Enterprise | Durasi / easing carousel dan accordion persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Enterprise | Isi accordion "Premium support and onboarding", "Ready for vendor approval", "API and integrations" | Hanya "Security and compliance" yang ditampilkan; item lain menampilkan penanda jujur (BELUM TERAMATI) | Buka item accordion lain di situs asli dan tambahkan isinya | Medium |
| 5 | Homepage | FAQ | Daftar lengkap 18 pertanyaan dan jawaban | Hanya 4 pertanyaan contoh (daftar lengkap tidak tercatat rinci di laporan) | Cek daftar FAQ lengkap di situs asli | Low |
| 6 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Header | Tujuan tautan nav "Industries", "Showcase", "Case studies", "Log in" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Pricing | FAQ | Daftar lengkap 18 pertanyaan dan jawaban | Penanda jujur (daftar lengkap tidak tercatat rinci di laporan) | Cek daftar FAQ lengkap di situs asli | Low |
| 9 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "AI automation for your brand's daily creative work. Across design, illustration and photography.", "Trusted by teams at" dengan 8 logo persis, 3 langkah "How briefcaseopsstudio.example works" persis, "One platform, every creative need", "Built for every team", "Built for enterprise. Ready for procurement.", "The tool professionals actually want to use", dan "Your creative engine, our API. Build our AI into your products."
- Testimoni: 6 kutipan disalin APA ADANYA yang terpotong "…" oleh situsnya sendiri — tidak dilengkapi, tidak ditebak lanjutannya.
- Contoh code editor "const API_BASE = "https://briefcaseopsstudio.example"" persis.
- FAQ homepage: heading "Still have questions? Take a look at our FAQ." persis.
- Footer: "© briefcaseopsstudio.example 2026. All rights reserved." dan tiga kolom link persis; chat bubble kanan bawah ada.
- Harga homepage: Pilot £500/mo, Team £5,000/mo, Enterprise Custom (POUNDSTERLING) persis.
- Pricing: heading "Bring AI into your creative work to automate routine tasks", badge "Work with us — 14K companies" dan "Including — 110+ enterprises", "For free — 30-minute workflow assessment and custom demo using your assets", 3 kartu paket dengan fasilitas persis, tabel perbandingan kredit persis (tambahan kredit £10 per 100; 150 kredit ≈ 600 gambar / ~96 video; 2,500 kredit ≈ 10.000 gambar / ~1.595 video).
- Carousel showcase auto-play dengan tombol pause merah; klik pause menghentikan carousel.
- Accordion "Security and compliance": kartu gambar besar mengembang (kartu hijau sage: port USB-C melingkar untuk API; hard drive bercahaya untuk Security) dengan kilatan putih singkat saat gambar reload.
- Animasi §8A: carousel auto-play, accordion mengembang, kilatan putih, hover state — diterapkan; gerakan video di kartu "Video" — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan video di kartu "Video".
- Daftar lengkap 18 pertanyaan FAQ dan jawaban.
- Isi accordion enterprise selain "Security and compliance".
- Tujuan tautan nav dan "Log in".
- Isi di balik "Start for free" / "Book a demo" / chat bubble.
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
