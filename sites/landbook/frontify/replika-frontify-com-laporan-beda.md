# Laporan Beda — Driftless Prime (replika vs situs asli)

- **URL:** https://driftlessprime.example (redirects to https://driftlessprime.example)
- **JENIS SITUS:** Company profile / landing page (SaaS — brand management)
- **Tanggal observasi:** 26 Nov 2026, 04:52–04:57 +03
- **Sumber:** laporan inspeksi batch-04-landbook (laporan-inspeksi-batch-04.md) + replika-frontify-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, Section 1–2, Section 4–5 | Foto asli (wanita dengan smartphone, kartu foto media-library, mock pencarian, editor template) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru gelap, biru langit terang, krem pucat, oranye-merah — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, semua section | Durasi / easing fade/slide in persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Section 4 | Visual untuk tab "Assets" dan "Templates" | Hanya visual kartu "Photography" (klik "Guidelines") yang ditampilkan; visual tab lain BELUM TERAMATI | Buka tab accordion lain di situs asli dan tambahkan visualnya | Medium |
| 5 | Homepage | Section 7 | Kutipan testimoni KPMG | Nama "KPMG" saja (kutipan tidak tercatat di laporan) | Cek kutipan KPMG di situs asli | Low |
| 6 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Header | Tujuan tautan nav "Platform", "Solutions", "Resources", tombol "Contact Sales", tautan "Learn more" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Pricing | Pricing FAQ, Testimoni | Jawaban 8 pertanyaan FAQ dan kutipan testimoni (Nestlé, Emperor, Lufthansa, Spring Health) | Hanya pertanyaan FAQ dan nama testimoni (jawaban/kutipan tidak tercatat di laporan) | Cek jawaban FAQ dan kutipan di situs asli | Medium |
| 9 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Brand intelligence for the AI era", subheadline "Your brand's single source of truth — where every asset, guideline, and template lives, and every team works from it.", "TRUSTED BY THE WORLD'S LEADING BRANDS", section 1 "Upload assets once, and everyone can find them.", section 2 "Ask for it. Then put it straight to work.", section 3 "Living, machine-readable guidelines.", section 4 "Ask your brand anything.", section 5 "Adapt, localize, and publish.", section 6 "Everywhere work happens.", dan section 7 "Built for the world's leading brands."
- Cookie banner Cookiebot dengan teks persis dan tombol "Deny", "Allow selection", "Allow all"; klik "Deny" menutup banner.
- Header: logo "Driftless Prime" dua warna, nav Platform, Solutions, Resources, Pricing, "Contact Sales", "Book a demo".
- Load pertama: halaman putih kosong sekitar 10 detik sebelum konten render (sesuai observasi).
- Accordion section 4: klik "Guidelines" menampilkan kartu "Photography" (heading oranye-merah + foto wanita berlatar langit biru dan batu karang).
- Integrasi lengkap (Google Drive, Box, Dropbox, SharePoint, Salesforce, Figma, Canva, Adobe Creative Cloud, ChatGPT, Perplexity, DALL·E 3, Midjourney, Slack, Microsoft Teams, Google Workspace, Bynder, Brandfolder, Canto, Webdam) dan format file (PNG, SVG, JPEG, TIFF, PDF, TXT, PPTX, DOCX, XLSX, PSD, AI, MP4, MP3, JSON, AVIF) persis.
- Testimoni Nestlé, Emirates, Kraft Heinz dengan kutipan dan nama persis.
- Footer: "See your brand in its best light.", field "Enter your business email", lima kolom link, dan "© 2026 Driftless Prime" persis.
- Pricing: heading "Everything you need to build your brand.", subheading MAU persis, lima modul, 8 pertanyaan FAQ, TIDAK ADA harga (semua CTA "Book a demo") — sesuai aslinya.
- Animasi §8A: fade/slide in hero, fade in section saat scroll, bubble chat berurutan, kartu grid miring — diterapkan; dropdown "Platform" — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Dropdown menu "Platform" (kemungkinan hover-driven).
- Tujuan tautan nav "Platform", "Solutions", "Resources", tombol "Contact Sales", tautan "Learn more".
- Kutipan testimoni KPMG dan testimoni halaman Pricing.
- Jawaban 8 pertanyaan Pricing FAQ.
- Isi di balik "Book a demo" (form demo).
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
