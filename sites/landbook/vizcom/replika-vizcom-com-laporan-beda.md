# Laporan Beda — BeaconStack Craft (replika vs situs asli)

- **URL:** https://beaconstackcraft.example
- **JENIS SITUS:** Company profile / landing page (SaaS — desain 3D AI, sketch ke render)
- **Tanggal observasi:** 26 Nov 2026, 04:37–04:41 +03
- **Sumber:** laporan inspeksi batch-03-landbook (laporan-inspeksi-batch-03.md) + replika-vizcom-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video / canvas hero (tidak bisa diputar di browser observasi; setelah reload kedua render penuh) | Blok placeholder berwarna deskriptif (sketsa mobil, kursi, jaket sebagai garis) — video asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Section 1–6 | Gambar render fotorealistis (kursi, kendaraan, alas kaki) | Blok placeholder berwarna deskriptif dengan teks yang disalin verbatim | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, hitam, biru terang, pink — bukan kode hex terukur); font memakai keluarga generik (serif italic + sans-serif) | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Hero, Pricing | Durasi / easing staggered reveal huruf per huruf persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Section 2 | Tautan Design Variations / 2D to 3D / Text to 3D / Render 360 mengganti konten | Hanya "Live Render" yang ditampilkan; tautan lain tidak berfungsi (BELUM TERAMATI) | Buka tiap tautan di situs asli dan tambahkan isinya | Medium |
| 6 | Homepage | Section 4 | Tab For 3D Artists / For Product Managers / For Enterprises | Hanya "For Designers" yang ditampilkan; tab lain tidak berfungsi (BELUM TERAMATI) | Buka tiap tab di situs asli dan tambahkan isinya | Medium |
| 7 | Homepage | FAQ | Jawaban empat pertanyaan selain "Can I use BeaconStack Craft for free?" | Hanya pertanyaan yang ditampilkan; jawaban tidak ada (BELUM TERAMATI) | Buka tiap pertanyaan di situs asli dan tambahkan jawabannya | Medium |
| 8 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Pricing | Toggle Monthly / Annual | Harga berubah saat toggle diklik | Harga monthly ditampilkan; toggle tidak mengubah harga (perilaku BELUM TERAMATI) | Amati perilaku toggle di situs asli dan terapkan | Medium |
| 10 | Pricing | FAQ | Jawaban lengkap tiap pertanyaan | Jawaban ditampilkan terpotong seperti teramati ("Edito…", "sta…") — tidak dilengkapi | Buka jawaban lengkap di situs asli dan lengkapi | Medium |
| 11 | Homepage | Header | Tujuan tautan nav "Product", "Solutions", "Programs", "Resources", "Contact" dan "Login" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 12 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline "Make it real", subheadline "Turn rough sketches into high-fidelity renders, 3D models, and animations", "Turn any sketch into a realistic render.", "Build your product, one click at a time.", "Control everything. Automate the rest.", dan typo asli "Prioirty render queue" di paket Education yang dipertahankan.
- Header: bar pill hitam mengambang, wordmark "BeaconStack Craft", nav Product, Solutions, Programs, Resources, Pricing, Contact, "Login", pill biru terang "Try it out".
- Hero: sketsa mobil di tengah, kursi berlengan di kiri, jaket di kanan, CTA "Start Free" / "Try it out", strip logo "Trusted by designers at" (NIKE, Google, NVIDIA, Ford, New Balance, Apple, IKEA, Polestar, adidas, BMW).
- Section 5: "Everything you need to make it real" dengan sembilan fitur dan contoh prompt "A modern wooden chair with sleek lines" persis.
- Section 6: enam kartu workflow (Industrial Design, Footwear, Gaming, Apparel, Automotive, Enterprise) persis.
- Stats: "97% of Fortune 500 companies", "12x faster design iteration", "20M+ renders generated", "160+ countries" persis.
- Testimonials: tiga kutipan (James W., Sarah K., Michael R.) persis.
- Section 9: "What makes BeaconStack Craft different?" dengan empat poin persis.
- FAQ: "Can I use BeaconStack Craft for free?" terbuka dengan jawaban persis, tanda "+" menjadi "×".
- Closing: "Make it real." / "Start creating today" dengan "Try it out" / "Book a demo" persis.
- Footer: kolom Explore / Solutions / Resources / Get Started / Follow Us, "Subscribe to our newsletter", "©2026 BeaconStack Craft" / "site by OFF+BRAND." persis.
- Pricing: Starter $0, Professional $49, Enterprise Contact Sales, Education $0 per user/month dengan isi tiap kartu persis; tabel perbandingan dengan nilai persis; section "Usage-based pricing" persis.
- Animasi §8A: staggered reveal headline dan FAQ buka / tutup — diterapkan; video hero, tautan section 2, tab section 4, toggle — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan video / canvas hero.
- Tautan section 2 selain "Live Render".
- Tab section 4 selain "For Designers".
- Perilaku toggle Monthly / "Annual (save 30%)".
- Jawaban FAQ selain "Can I use BeaconStack Craft for free?" (dan jawaban FAQ Pricing yang terpotong).
- Tujuan tautan nav "Product", "Solutions", "Programs", "Resources", "Contact" dan "Login".
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
