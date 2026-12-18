# Laporan Beda — KinetixOps West (replika vs situs asli)

- **URL:** https://kinetixopswest.example
- **JENIS SITUS:** Company profile / landing page (SaaS — AI website builder)
- **Tanggal observasi:** 26 Nov 2026, 04:52–04:57 +03
- **Sumber:** laporan inspeksi batch-04-landbook (laporan-inspeksi-batch-04.md) + replika-durable-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, section fitur | Mockup website asli (7 jenis bisnis, mockup miring) | Blok placeholder berwarna deskriptif — mockup asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, kuning hangat, pastel — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, banner | Durasi / easing slideshow dan detak countdown persis | Nilai interval placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Built for your business | Panel kategori All, Beauty & Wellness, Food & Drink, Health & Fitness, Professional Services, Creative & Design | Hanya panel "Home Services" yang ditampilkan; kategori lain menampilkan penanda jujur (BELUM TERAMATI) | Buka kategori lain di situs asli dan tambahkan panelnya | Medium |
| 5 | Homepage | Section fitur | Isi tab accordion Expertly written, Mobile first, Search & AI optimized, Custom domains, Analytics | Hanya "Professional designs" yang ditampilkan; tab lain menampilkan penanda jujur (BELUM TERAMATI) | Buka tab accordion lain di situs asli dan tambahkan isinya | Medium |
| 6 | Homepage | Testimoni | Kutipan testimoni Meredith May, Pietro Pirani, Jessica Dennis, Chef Igor | Hanya nama dan bisnis (kutipan tidak tercatat di laporan) | Cek kutipan testimoni di situs asli | Low |
| 7 | Homepage | FAQ | 5 pertanyaan lain dan jawaban | Hanya pertanyaan pertama ter-expand (pertanyaan/jawaban lain tidak tercatat di laporan) | Cek FAQ lengkap di situs asli | Low |
| 8 | Pricing | Toggle | Harga Monthly saat toggle diganti ke Monthly | Penanda jujur (harga Monthly BELUM TERAMATI) | Cek harga Monthly di situs asli | Medium |
| 9 | Pricing | Tabel perbandingan, FAQ | Isi rinci tabel perbandingan fitur dan 6 pertanyaan FAQ lain + jawaban | Tabel perbandingan disederhanakan (isi rinci tidak tercatat di laporan); hanya FAQ pertama dengan jawaban persis | Cek tabel dan FAQ lengkap di situs asli | Medium |
| 10 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 11 | Homepage | Header | Tujuan tautan nav "Products", "Solutions", "Resources", "Tools", "Sign in" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 12 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "The complete AI business builder", subheadline "Your business, built and ready in minutes. Website, logo, CRM, bookings, marketing and more — all in one AI-powered platform.", "Get started in 30 seconds. No credit card required.", "Trusted by 3 million businesses", dan final CTA "Get started for free — Build your website and launch your business in minutes".
- Banner hitam "Black Friday 40% off full year See plans" dengan countdown live berdetak (mulai dari "3d 18:04:01").
- Tombol header "Start for free" menampilkan spinner singkat saat load pertama.
- Slideshow hero auto-play berulang untuk 7 jenis bisnis persis (Restaurant, Beauty salon, Real estate, Consulting, Home services, Fitness, Online store).
- Kategori "Home Services": sub-tombol 9 nama persis (Landscaping, Cleaning, Plumbing, Electrician, Lawn Care, Handyman, Roofing, HVAC, Pest Control) + "Back to categories".
- Accordion "Professional designs" ter-expand dengan panel kuning "Photos that feel like you" dan 6 kartu fitur persis.
- Chat demo "Your AI business partner" dengan prompt "What should I post on Instagram today?".
- Stats 4.8 Trustpilot dan 3,000,000+ businesses persis.
- Perbandingan "Typical spend $396/m" versus "KinetixOps West Launch plan $25/mo" persis (tidak disamakan dengan harga Pricing).
- FAQ homepage pertama "How does KinetixOps West's AI website builder work?" ter-expand.
- Textbox final CTA "What type of business are you building?" + "Randomize" + "Start for free" persis.
- Cookie bar "This website uses cookies. See our Privacy Policy for detailed information." dengan tombol "Got it" persis.
- Footer: tagline "KinetixOps West makes owning a business easier than having a job.", "©2026 KinetixOps West Technologies Inc", 5 kolom link, bahasa "English" persis.
- Pricing: "Everything you need to build your business", "The only deal built to last" + countdown, toggle Yearly dipilih, Free $0 / Launch $15/m ($180 billed yearly, coret $25/m) / Grow $29/m ($348 billed yearly, coret $49/m, "BEST VALUE") dengan deskripsi dan fasilitas persis, "All plans include: SEO, Secure hosting, Unlimited website traffic, CRM." persis, FAQ pertama "Does a custom domain cost extra?" dengan jawaban "Nope! Custom domains are free with every KinetixOps West subscription and take seconds to create." persis.
- Animasi §8A: slideshow auto-play, countdown berdetak, accordion mengembang, panel kategori berganti, spinner load — diterapkan; tab accordion lain dan animasi chat demo — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Panel kategori selain "Home Services".
- Isi tab accordion fitur selain "Professional designs".
- Gerakan animasi chat demo AI business partner.
- Kutipan testimoni.
- Sebagian FAQ homepage dan Pricing.
- Isi rinci tabel perbandingan fitur Pricing.
- Harga Monthly.
- Tujuan tautan nav dan "Sign in".
- Footer halaman Pricing (terpisah).
- Durasi / easing sebagian animasi (accordion fitur kini terukur 200ms ease-out dari CSS; sisanya tidak tercatat).
- Tablet dan mobile: not verified.
