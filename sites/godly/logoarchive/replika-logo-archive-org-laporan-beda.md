# Laporan Beda — Vespera Plus (replika vs situs asli)

- **URL:** https://vesperaplus.example
- **JENIS SITUS:** Arsip / direktori logo online (logo book)
- **Tanggal observasi:** 29 Nov 2026 ~11:07 Makkah
- **Sumber:** laporan inspeksi batch-120-dps-godly (laporan-inspeksi-batch-120-dps.md) + replika-logo-archive-org-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Log in sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam pekat, putih, abu-abu, kuning terang, abu-abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Pill-pil logo kecil inline di dalam headline | Blok placeholder kecil berlabel (isi pill tidak tercatat di laporan) | Cek isi pill persis di situs asli | Low |
| 3 | Homepage | App preview | Jendela browser + mockup ponsel berisi logo dan caption kecil | Blok placeholder berlabel dengan teks preview yang terbaca; caption kecil di grid tidak ada (tidak terbaca di observasi) | Cek caption kecil di situs asli | Low |
| 4 | Homepage | Paragraf + tile logo | Lima logo Pentagram asli | Lima blok placeholder abu-abu berlabel "Logo" — logo asli tidak disalin | Ganti placeholder dengan logo asli bila tersedia | Medium |
| 5 | Homepage | Join band | Pill kuning dengan teks | Pill kuning tanpa teks (teks pill tidak tercatat di laporan) | Cek teks pill di situs asli | Low |
| 6 | Homepage | Semua section | Durasi / easing animasi persis (transisi enter wrapper 1,2 detik, reveal tile 0,45 detik, dsb. — nilai terminal) | Tidak ada animasi yang dibangun — semua baris §8A BELUM, durasi tetap "tidak tercatat" di replika | Nilai terminal dicatat di section INSPEKSI TERMINAL; jangan bangun animasi dari nilai itu selama baris §8A BELUM | Low |
| 7 | Homepage | Hero | Load pertama: halaman hitam ~8 detik, hanya top bar, lalu hero muncul | Halaman langsung menampilkan hero (load hitam tidak dibangun) | Amati ulang mekanisme load bila diperlukan; load hitam adalah loading, bukan animasi terverifikasi | Low |
| 8 | Homepage | Pricing | Kontradiksi harga: CTA hero "£8.22/month" vs kartu Standard "£8.33 per month (billed annually)" | Keduanya tampil apa adanya, tidak direkonsiliasi | Tidak ada — kontradiksi dicatat dua arah sesuai spesifikasi | — |
| 9 | Homepage | Pricing | Toggle Monthly / Annually, tombol plan, pill tag Discover | Toggle dan tombol tampil statis; perilakunya tidak ditebak (BELUM TERAMATI) | Amati perilaku toggle / tombol / pill di live browser | Medium |
| 10 | Homepage | Hero | Tujuan klik "Get started for only £8.22/month" dan "See pricing" | Tombol tidak berfungsi di build (tujuan BELUM TERAMATI — hanya di-hover) | Cek tujuan tautan di situs asli | Low |
| 11 | Semua | Semua | Homepage + Log in sebagai halaman terpisah (URL berbeda) | Satu file index.html; Log in sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 12 | Log in | Log in | Isi di balik sign-in | Tidak ada (tanpa sign-in) | Jangan tambahkan sampai teramati dari luar | Low |
| 13 | Homepage | Semua | Tidak ada footer (halaman berakhir di Discover) | Tidak ada footer | Tidak ada | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "The only logo book you'll ever need. As used by the world's best design teams.", "Featuring 5500 carefully curated logos. New logos added daily.", "Get started for only £8.22/month", "See pricing", dan "Special discount for students."
- Top bar: "L.A" kiri, pill gelap "Log in" kanan.
- App preview: "Introducing the world's largest logo book.", "Designed by Laurent Rousseau", "For Les Fourrures in 1984", "Canada Fur Fashion 1984 1980s", "Symmetrical Animals Figurative Open Static Fox", "Discover similar logos", "Add to collection Info".
- Testimonial: "What others are saying" + kutipan Jack Watson, Brand Designer, persis.
- Join band: "Join thousands of designers getting inspired daily", "Endless logo inspiration at your fingertips", dan paragraf "Get access to a comprehensive, carefully researched and growing archive of modernist logos categorised and tagged to inspire, educate and encourage best practices in logo design."
- Community submissions: "New / Community submissions", "Submit your best work to join the greatest.", dan paragraf persis.
- Pricing: Standard £8.33, Student £4.58, Studio & Organization £165 — ketiganya "per month (billed annually)" — dengan semua fitur persis; toggle "Monthly" / "Annually" tampil.
- Discover: kata raksasa "Discover" + pill tag "Nature Human Geometric Art Science Sports Typographic Music Pixel Triangle Symmetrical".
- Halaman Log in: "Welcome back", "Continue with email", "or", "Continue with Google", "Do not have an account yet? Sign up first. Forgot password?"
- Tidak ada footer di replika, sesuai situs asli.
- Animasi §8A: tidak ada yang dibangun — semua 4 baris BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Caption kecil di dalam grid preview app.
- Isi pill-pil logo kecil inline di headline hero.
- Teks pill kuning di join band.
- Isi masing-masing dari lima tile logo.
- Perilaku toggle Monthly / Annually.
- Perilaku tombol plan ("Get started", "Learn more").
- Perilaku pill tag Discover.
- Tujuan klik "Get started for only £8.22/month" dan "See pricing".
- Isi di balik Log in (setelah sign-in).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
