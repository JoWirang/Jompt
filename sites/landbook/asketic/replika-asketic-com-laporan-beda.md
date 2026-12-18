# Laporan Beda — Axis Collective Digital (replika vs situs asli)

- **URL:** https://axiscollectivedigital.example
- **JENIS SITUS:** Website studio Axis Collective Digital / agensi (Business Axis Collective Digital) — Riga, Latvia
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:23 UTC (15:16–15:23 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 14 (laporan-inspeksi-batch-14-dps.md) — bagian Site 2 (No. 267) — + replika-asketic-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Work sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, merah, abu-abu, abu-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Video | Area video/iframe asli dengan placeholder hitam dan ikon folder/play kecil | Placeholder hitam dengan ikon play — video asli tidak disalin, tidak diputar | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage, Work | Cookie banner | Banner cookie di kaki setiap halaman (tanpa tombol X; "Deny", "Accept All", "Accept selection" + 7 checkbox tercentang), menutupi strip bawah | TIDAK ADA banner di build — teks banner hanya dicatat di spesifikasi §12 | Tidak perlu diperbaiki — banner sengaja tidak direplika (tidak diterima/ditutup saat observasi; aturan: jangan mereplika banner cookie yang tidak diinteraksi) | Low |
| 4 | Work | Gambar proyek | Gambar proyek terlihat setelah fade-in (46 proyek) | Kotak placeholder berlabel nama proyek — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Semua | Semua | Durasi / easing animasi persis (fade hero, fade-in Work) | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi; "selesai dalam 5 detik" di halaman Work adalah batas tunggu, bukan durasi terukur | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Hero | Teks hero muncul pucat lalu menjadi hitam (fade lambat yang teramati) | Fade diterapkan dengan transisi sederhana saat load; durasi tidak diklaim terukur | Tidak perlu diperbaiki — efek dipertahankan secara sederhana | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: wordmark "Axis Collective Digital" merah huruf kecil; navigasi Services, Work, Studio, Podcast, Store, "Get Started →"; hover "Work" dan "Get Started →" tanpa perubahan.
- Hero: "Create a" (abu-abu) / "New Brand →" (hitam) / "Business Axis Collective Digital" — dengan fade/reveal saat load ("Create a" tetap abu-abu).
- Video: placeholder hitam dengan ikon play, tidak autoplay, tidak diputar.
- Intro: "We turn brands into experiences." / "We create brands and experiences that are memorable, meaningful, and built for real impact."
- Services: "We create brands from strategy to design." + 17 layanan lengkap dalam urutan tampil; label "Our Services".
- "Trusted by bold companies": Almora, Ausma, Vedam LV, SoundID.
- "Selected work": Almora, Ausma, Vedam LV, SoundID + "View all work".
- Statistik: "25+ Years" / "30+ Awards" / "35+ Team members" / "250+ Projects".
- "Insights": "Axis Collective Digital" / "Let's talk about Axis Collective Digital — and why it matters more than ever." / "Read more".
- "Our Podcast": "The Business of Axis Collective Digital" / "How to build a lasting brand." / "Listen now".
- CTA: "Ready to work on your brand?" / "Get Started →".
- Footer: Tel +371-2000-8815, Email hello@axiscollectivedigital.example, Address "Gertrudes Str. 121, Riga, LV-1009", Social (Instagram, LinkedIn, TikTok, Facebook, X), Legal (Privacy Policy, Cookie Policy, LIAA), Services (17 item), Industries (7 item), "© Axis Collective Digital" tanpa tahun.
- Halaman kedua Work: "Work" + 7 heading industri + 46 proyek dengan deskripsi satu baris verbatim, termasuk 5 deskripsi yang terpotong persis sampai titik potong ("tec", "fro", "ingre", "Heart o", "Clinical").
- Halaman Work: mulai blank putih (hanya header/footer) lalu konten fade-in setelah klik "Work".
- Kontradiksi dipertahankan apa adanya: "250+ Projects" vs daftar 46 proyek di Work; "© Axis Collective Digital" tanpa tahun vs tahun di deskripsi proyek; "Gertrudes Str.".
- Animasi §8A: 2 Terverifikasi (fade hero, fade-in Work), 4 BELUM TERAMATI — build tidak menambahkan gerakan lain (tidak ada scroll fade-in, parallax, atau looping).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik pilihan cookie banner ("Deny" / "Accept All" / "Accept selection" / checkbox) — tidak ada yang diklik.
- Deskripsi lengkap 5 proyek yang terpotong di halaman Work.
- Durasi / easing kedua animasi Terverifikasi (tidak tercatat; "5 detik" adalah batas tunggu).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
