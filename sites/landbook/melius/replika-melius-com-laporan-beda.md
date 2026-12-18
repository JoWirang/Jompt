# Laporan Beda — VergeCloud Prime (replika vs situs asli)

- **URL:** https://vergecloudprime.example
- **JENIS SITUS:** Company profile / landing page (SaaS — AI-native operating system untuk kreator)
- **Tanggal observasi:** 26 Nov 2026, 04:37–04:41 +03
- **Sumber:** laporan inspeksi batch-03-landbook (laporan-inspeksi-batch-03.md) + replika-melius-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Kolase mengambang tile foto / video (trainer pink, wanita berbicara ke kamera, kursi hijau, pria di kantor) | Blok placeholder berwarna deskriptif dengan caption tile yang disalin verbatim — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Showcase | Gambar wanita bersweater garis dengan kontrol video ("Watch a full campaign") dan foto fashion di panel Fashion | Blok placeholder berwarna deskriptif dengan teks panel yang disalin verbatim | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu terang, hitam, oranye-merah, kuning pucat — bukan kode hex terukur); font memakai keluarga generik (serif + sans-serif) | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Hero, Pricing | Durasi / easing fade in headline dan tile persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Showcase | Panel tab Product / Brand / Film | Hanya panel "Marketing" dan "Fashion" yang ditampilkan; tab lain tidak berfungsi (BELUM TERAMATI) | Buka tiap tab di situs asli dan tambahkan isinya | Medium |
| 6 | Homepage | FAQ | Jawaban enam pertanyaan selain "Is VergeCloud Prime free?" | Hanya pertanyaan yang ditampilkan; jawaban tidak ada (BELUM TERAMATI) | Buka tiap pertanyaan di situs asli dan tambahkan jawabannya | Medium |
| 7 | Homepage | Pricing | Harga berubah saat toggle Individual / Team atau Annual / Monthly diklik | Harga kartu annual ditampilkan; toggle tidak mengubah harga (perilaku BELUM TERAMATI) | Amati perilaku toggle di situs asli dan terapkan | Medium |
| 8 | Homepage | Pricing | Pilihan radio kredit 110K / 300K / 600K mengubah isi kartu Professional | Radio 300K ditampilkan tercentang; klik radio tidak mengubah apa pun (perilaku BELUM TERAMATI) | Amati perilaku radio di situs asli dan terapkan | Medium |
| 9 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Pricing | Show more | Kontrol "Show more" membuka konten tambahan | Kontrol ditampilkan terlipat; isinya tidak ada (BELUM TERAMATI) | Buka kontrol di situs asli dan tambahkan isinya | Medium |
| 11 | Pricing | FAQ | Jawaban delapan pertanyaan halaman Pricing | Hanya pertanyaan yang ditampilkan; jawaban tidak ada (BELUM TERAMATI) | Buka tiap pertanyaan di situs asli dan tambahkan jawabannya | Medium |
| 12 | Homepage | Header | Tujuan tautan nav "Product", "Solutions", "Company", "Creator Program", "Enterprise" dan "Sign In" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 13 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Create anything you imagine", subheadline "VergeCloud Prime is the AI-native operating system for creatives — a canvas for ideas, content, and brands. Create, direct, and produce from one place.", "No credit card required" / "Free plan available", dan panel chat agen "I'm thinking of a product launch for our new skincare line. Can you help me create a campaign?" / "VergeCloud Prime is on it" persis.
- Header: bar hitam mengambang, wordmark "VergeCloud Prime", nav Product, Solutions, Company, Creator Program, Enterprise, Pricing, pill kuning pucat "Sign In", pill oranye-merah "Start for Free".
- Logo strip: "Powering creative work at" dengan dua belas nama brand persis.
- Showcase: tab Marketing / Fashion dengan panel persis ("Make on-brand ads with AI agents", "Bring your fashion ideas to life.").
- Canvas: "The canvas that thinks with you" dengan tiga panel persis.
- Teams: "Built for teams that create" dengan tiga kartu persis.
- How it works: "01 Describe your idea", "02 Watch it take shape", "03 Refine and ship" dengan body persis.
- Testimonials: tiga kutipan (Sarah L., James M., Elena R.) persis.
- Pricing: KETIGA versi harga dicatat verbatim tanpa direkonsiliasi — kartu Creator US$17 / Growth US$43 / Professional US$248, tabel Creator $18 / Growth $45 / Professional $99+, FAQ "Paid plans start at $18 per month".
- FAQ: "Is VergeCloud Prime free?" terbuka dengan jawaban persis.
- Closing: "Ready to create something extraordinary?" / "Join thousands of creatives building the future with VergeCloud Prime." persis.
- Footer: blok newsletter "Don't miss out" / "Enter your email for news and updates", lima kolom link, "Status: Up" / "© 2026 VergeCloud Prime AI, Inc." persis.
- Pricing: marquee "EXACTLY AS YOU IMAGINED" hanya di halaman Pricing.
- Animasi §8A: fade in hero, marquee, pergantian panel showcase, FAQ buka / tutup — diterapkan; toggle, radio kredit, "Show more" — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku toggle Individual / Team dan Annual / Monthly.
- Pilihan radio kredit 110K / 300K / 600K.
- Kontrol "Show more" di halaman Pricing.
- Tab showcase Product / Brand / Film.
- Jawaban FAQ selain "Is VergeCloud Prime free?" (homepage) dan FAQ halaman Pricing.
- Tujuan tautan nav "Product", "Solutions", "Company", "Creator Program", "Enterprise" dan "Sign In".
- Footer halaman Pricing (terpisah).
- Durasi / easing sebagian animasi (FAQ kini terukur 300ms ease-quart-in-out dari CSS; sisanya tidak tercatat).
- Tablet dan mobile: not verified.
