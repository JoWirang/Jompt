# Laporan Beda — Driftless Group

- **URL:** https://driftlessgroup.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-31-godly (laporan-inspeksi-batch-31.md) + replika-serro-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://driftlessgroup.example) sebagai view utama: header (mark bundar bergaris + wordmark "Driftless Group" + nav "How It Works · Features · Personas · Pricing · Resources" + tombol outline "Book a Demo"), hero ("Stay a Team" dengan spasi huruf lebar + sub-copy + tombol "Book a Demo" / "Watch the film" + panel dashboard "TPM agent"), "How it works" (4 langkah), "Features" (4 kartu), "Personas" (4 kartu), "The coordination layer for engineering", "ROI DELIVERED ON DAY ONE" (3 baris + progress bar), "Case studies", "Integrations", "Move faster, stay aligned." / "Book a Demo", dan footer ("© 2026 Driftless Group. All rights reserved." + kolom "Coordination" + "Proudly Built By Operators In the USA" + "For a Partnership hello@driftlessgroup.example").
- Build juga mereplika HALAMAN KEDUA "Pricing" (https://driftlessgroup.example) sebagai view terpisah dalam satu file: eyebrow "PRICING / BUILT TO SCALE", heading "Plans & pricing", intro, 3 kartu plan (STARTUP $0 + $45/kursi, GROWTH $1,500 + $55/kursi, ENTERPRISE Custom), catatan kontrol overage, "EVERY PLAN INCLUDES" (6 item), "A few more answers." (5 pertanyaan, tertutup), penawaran penutup "LIMITED-TIME OFFER" (kode BUILDTOGETHER + tombol "Copy code"), dan baris footer.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Heading hero | "Stay a Team" dengan spasi huruf lebar (teks halaman "S t a y  a  T e a m"); load pertama heading absen lalu muncul setelah jeda; reload huruf fade in satu per satu (tertangkap "Stay a Tea") | Heading memakai letter-spacing lebar; huruf-huruf fade in satu per satu saat load, lalu tampil penuh "Stay a Team" | Durasi terukur dari inspeksi terminal: 2000 ms cubic-bezier(0.16, 1, 0.3, 1), delay +30 ms per huruf; build memakai nilai itu. |
| 2 | Animasi scramble ROI | Angka ROI scramble/count; persentase tertangkap ":92%" dalam perjalanan ke "100%"; string acak "VO^I4DG 2&RDI!V!V5MK" adalah artefak animasi, BUKAN copy | Persentase menghitung 92% → 100% dengan karakter acak sementara di awal animasi (karakter acak digenerate, bukan string artefak yang dicatat); label 3 baris verbatim tampil settle | String artefak TIDAK pernah dirender sebagai teks final; animasi scramble berakhir di label yang sudah settle. |
| 3 | Kontradiksi harga Startup | Kartu Startup "$0 / month platform fee with limited-time code BUILDTOGETHER" vs penawaran penutup "$200 monthly" yang "waived for good" | Kedua angka ditampilkan di tempatnya masing-masing, plus catatan kontradiksi di bawah kartu Startup | Tidak direkonsiliasi. |
| 4 | FAQ "A few more answers." | Hanya pertanyaan, jawaban tertutup; perilaku mengembang/menutup BELUM TERAMATI | 5 pertanyaan ditampilkan sebagai daftar tertutup (jawaban tidak dirender, karena tidak tercatat) | Tidak ada jawaban FAQ yang dikarang; perilaku accordion tidak ditebak. |
| 5 | Panel dashboard "TPM agent" | Panel gelap besar: "TPM agent", "Planning a sprint", "Sprint 24" + angka "18", "Current week 4 of 6", "Feature prioritisation is taking longer than expected.", "Current objective: 3.11/5" | Panel gelap dengan semua teks di atas, persis | — |
| 6 | Warna | Latar hitam, teks off-white pucat, aksen dan progress bar biru terang, label kapital gaya typewriter biru | Nama warna CSS deskriptif saja (black, white, whitesmoke, dimgrey, grey, dodgerblue, darkslategrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 7 | Harga | Homepage: tidak ada harga. Pricing: Startup $0 + $45/kursi, Growth $1,500 + $55/kursi, Enterprise Custom | Semua harga ditampilkan persis di tempatnya | Tidak ada harga yang diubah atau ditambah. |
| 8 | Judul tab | Homepage "Driftless Group"; Pricing "Plans & pricing \| Driftless Group" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |
| 9 | Klik yang belum teramati | "Book a Demo", "Watch the film", nav "How It Works" / "Features" / "Personas" / "Resources", "Get started", "Copy code", link footer | Semua dibuat data-dead | Efek klik tidak ditebak. |
| 10 | Heading "Move faster" terpotong | Di satu screenshot scroll, heading terpotong di tepi atas oleh header sticky (posisi scroll, bukan cacat halaman) | Heading ditampilkan penuh | Keadaan terpotong adalah posisi scroll, dicatat di spek §12. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA string artefak scramble "VO^I4DG 2&RDI!V!V5MK" sebagai teks final — itu artefak animasi, bukan copy.
- TIDAK ADA jawaban FAQ "A few more answers." — hanya pertanyaan yang tercatat di laporan.
- TIDAK ADA halaman "How It Works", "Features", "Personas", "Resources", "Why Driftless Group", "Use Cases", "Security" — tidak dibuka saat observasi (link-nya data-dead).
- TIDAK ADA banner cookie atau popup — tidak ada di aslinya.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
