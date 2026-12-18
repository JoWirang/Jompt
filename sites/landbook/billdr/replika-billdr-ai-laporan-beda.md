# Laporan Beda — VantageGrid North (replika vs situs asli)

- **URL:** https://vantagegridnorth.example
- **JENIS SITUS:** Company profile / landing page (SaaS — AI operating system untuk general contractor)
- **Tanggal observasi:** 26 Nov 2026, 04:37–04:41 +03
- **Sumber:** laporan inspeksi batch-03-landbook (laporan-inspeksi-batch-03.md) + replika-billdr-ai-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto blueprint di atas meja kayu (mungkin video latar, tidak ada kontrol play) | Blok placeholder berwarna deskriptif (foto blueprint tiruan) — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | AI workforce | Screenshot dashboard "My projects" | Blok placeholder berwarna deskriptif dengan teks sidebar dan panel yang disalin verbatim | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam arang, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | AI workforce | Durasi / easing pergantian panel tab persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | AI workforce | Panel tab "Billie" (Client Communication) dan "Coming soon" | Tab ditampilkan tetapi panelnya kosong (BELUM TERAMATI — tidak diklik) | Buka tab Billie di situs asli dan tambahkan isinya | Medium |
| 6 | Homepage | FAQ | Jawaban delapan pertanyaan selain "What is VantageGrid North?" | Hanya pertanyaan yang ditampilkan; jawaban tidak ada (BELUM TERAMATI — tidak diklik) | Buka tiap pertanyaan di situs asli dan tambahkan jawabannya | Medium |
| 7 | Homepage | Stats | Carousel "How we can help" (Start / Manage / Grow) | Judul dan tiga label ditampilkan; isi tiap langkah tidak ada (BELUM TERAMATI) | Buka carousel di situs asli dan tambahkan isinya | Medium |
| 8 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Pricing | Kalkulator ROI | Hasil berubah saat nilai input diubah (perilaku kalkulator) | Nilai default dan hasil ditampilkan statis (hitung ulang BELUM TERAMATI) | Amati perilaku hitung ulang di situs asli dan terapkan | Medium |
| 10 | Pricing | Toggle Annual / Monthly | Harga berubah saat toggle diklik | Harga annual ditampilkan; toggle tidak mengubah harga (perilaku BELUM TERAMATI) | Amati perilaku toggle di situs asli dan terapkan | Medium |
| 11 | Homepage | Header | Tujuan tautan nav "Features", "Solutions", "About", "Blog" dan "Login" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 12 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "The AI operating system for general contractors", subheadline "Turn chaos into clarity with an AI-powered platform that handles bidding, scheduling, and client communication — so you can focus on building.", "No credit card required. Free 14-day trial.", dan jawaban FAQ "What is VantageGrid North?" persis.
- Announcement bar: "Introducing VantageGrid North's new AI Agents" — "Learn more ›" persis.
- Header: wordmark "VantageGrid North", nav Features, Solutions, About, Pricing, Blog, "Login", pill hitam "Book a Demo".
- AI workforce: "VantageGrid North AI Agents" / "The new AI workforce for construction" / "Meet your new AI team" / "Bruno, Billie, and more…", tab Bruno dengan "Context to use" dan sembilan toggle tercentang persis.
- Platform: delapan kartu persis (Estimating, Project Management, Scheduling, Invoicing, Client CRM, Document Management, AI Memory, VantageGrid North AI).
- Stats: "6,400+ projects completed", "4.5 average rating", "3.9M invoices sent", "8,400+ projects managed", "$1B+ projects managed" persis.
- Testimonials: dua kutipan (Mike S. dan Ryan T.) persis.
- Closing: "Ready to transform your business?" dan subheadline persis.
- Footer: empat kolom dan baris "© 2026 VantageGrid North, Inc." / "The AI Operating System for General Contractors" persis.
- Pricing: Starter $200/month, Premium $550/month, Titanium $990/month billed annually, Enterprise Custom, dengan isi tiap kartu persis; kalkulator ROI dengan nilai default dan hasil "$4,171 /mo in time saved", "7.6x ROI", "VantageGrid North pays for itself in ~4 days" persis; add-ons persis.
- Animasi §8A: pergantian panel tab Bruno dan lazy loading gambar — diterapkan; FAQ, carousel, toggle, dan kalkulator — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Apakah foto hero adalah video latar.
- Panel tab "Billie" dan "Coming soon".
- Jawaban FAQ selain "What is VantageGrid North?".
- Isi carousel "How we can help".
- Perilaku toggle Annual / Monthly.
- Hitung ulang kalkulator ROI.
- Tujuan tautan nav "Features", "Solutions", "About", "Blog" dan "Login".
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
