# Laporan Beda — VergeCloud 91 (replika vs situs asli)

- **URL:** https://vergecloud91.example
- **JENIS SITUS:** Company profile / landing page (SaaS — AI performance marketing)
- **Tanggal observasi:** 26 Nov 2026, 05:07–05:16 +03
- **Sumber:** laporan inspeksi batch-05-landbook (laporan-inspeksi-batch-05.md) + replika-flint-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, Two Products | Screenshot dashboard marketing miring, screenshot laporan marketing dan landing page | Blok placeholder berwarna deskriptif — screenshot asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, kuning-hijau pucat, kuning — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, semua section | Durasi / easing fade in persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | How it works | Border kuning baris bawah — pemicu tidak ditentukan (scroll highlight atau hover) | Border kuning diterapkan sebagai keadaan visual statis | Tentukan pemicu di situs asli dan terapkan | Low |
| 5 | Homepage | FAQ | Jawaban 5 pertanyaan selain pertanyaan pertama | Hanya pertanyaan (jawaban BELUM TERAMATI — tidak dibuka) | Buka pertanyaan FAQ lain di situs asli dan tambahkan jawabannya | Medium |
| 6 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Pricing | Tabel perbandingan | Isi baris tabel "What's included" | Hanya kolom (Enterprise 360 / Enterprise / Add-on VergeCloud 91 Agents); isi baris tidak tercatat di laporan | Cek isi tabel di situs asli | Medium |
| 8 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |
| 9 | Homepage | Logo strip | Logo "M" (?) — identitas tidak jelas | Ditulis "M (?)" sebagaimana teramati | Perjelas identitas logo di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Your ads should get smarter every day.", subheadline "VergeCloud 91 is the self-improving system for performance marketing — a managed growth layer that runs your paid ads, learns from every result, and compounds your growth week after week.", "No credit card required · We reply within one business day", "Two products. One growth loop.", "VergeCloud 91 runs your growth loop — from first click to every new customer.", dan "Ready to turn your ads into a growth loop?"
- Header: logo "VergeCloud 91", nav "Product ▾", "Resources ▾", "Customers", "Pricing", "Careers", "Sign in", pill hitam "Get started"; dropdown "Product" membuka panel dengan "API & MCP", "Agents", "Pages".
- Dua kartu produk (VergeCloud 91 Managed, VergeCloud 91 Platform) dengan bullet persis.
- Enam kartu "How it works" (Connect, Discover, Create, You approve, VergeCloud 91 executes, Sharpen) dengan teks persis; baris bawah ber-border kuning.
- Tiga testimoni (Alexandra @ Aalto, James @ Modern Milkman, Sofia @ DTC) dengan quote persis; badge "Built With VergeCloud 91" di kanan bawah.
- FAQ: enam pertanyaan persis; klik pertanyaan pertama menampilkan jawaban persis.
- Pricing: heading "Pricing that matches how you grow.", dua kartu "Enterprise 360" (kuning) dan "Enterprise" (putih), keduanya "Custom" dengan tombol "Book a demo"; strip timeline Week 1 / Weeks 3–11 / Week 12; jawaban "What does 'custom' actually mean?" persis; TIDAK ADA harga numerik — sesuai aslinya.
- Animasi §8A: fade in kolase hero, fade/slide in kartu saat scroll, border kuning baris bawah, expand FAQ, dropdown Product — diterapkan; pemicu border kuning — tidak diklaim.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pemicu border kuning baris bawah "How it works" (highlight scroll atau hover).
- Identitas logo "M" (?) di logo strip.
- Jawaban 5 pertanyaan FAQ homepage selain pertanyaan pertama.
- Tiga pertanyaan Pricing FAQ selain "What does 'custom' actually mean?" dan jawabannya.
- Isi baris tabel perbandingan "What's included".
- Tujuan tautan nav "Resources ▾", "Customers", "Careers", tombol "Book a demo" / "See how VergeCloud 91 works", dan tautan dropdown Product.
- Isi di balik "Sign in".
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
