# Laporan Beda — Northstack Digital (replika vs situs asli)

- **URL:** https://northstackdigital.example
- **JENIS SITUS:** Studio desain untuk perusahaan AI (creative design studio)
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 15 (laporan-inspeksi-batch-15-dps.md) — bagian Site 5 (No. 275) — + replika-forai-design-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Ozone sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, perak/abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Gambar sphere logam cair perak asli (pusaran gelap di dalamnya berubah bentuk/posisi) | Sphere dibuat dengan CSS (lingkaran perak gradasi + pusaran gelap yang bergerak lambat via animasi) — bukan gambar asli | Ganti sphere CSS dengan gambar/video sphere asli bila tersedia | Medium |
| 3 | Homepage | Hero | Durasi intro blur-to-sharp dan durasi loop sphere | Intro blur-to-sharp dan pusaran sphere diimplementasikan dengan nilai transisi placeholder (tidak ada durasi terukur di laporan) | Ukur durasi asli dari situs bila memungkinkan, lalu ganti nilai placeholder | Low |
| 4 | Homepage | Hero | Rendering tidak stabil di browser observasi (load pertama hampir putih kosong, reload blur berat lalu tajam) | Build menampilkan intro blur-to-sharp saat load (bukan halaman putih kosong permanen); ketidakstabilan rendering dicatat di sini, bukan direplika sebagai halaman blank | Tidak perlu diperbaiki — blank load pertama adalah observasi lingkungan | Low |
| 5 | Homepage | "Selected works" | Gambar tiga dimensi perak/abu asli per kartu | Kotak placeholder berlabel per kartu — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 6 | Ozone | Gambar besar | Gambar besar (1909 × 1177 piksel sumber) pending saat sampling, tidak render | Kotak placeholder berlabel "Gambar besar (pending saat observasi, tidak render)" — isi gambar tidak dikarang | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 7 | Homepage | Testimoni | 2 kutipan (nama tidak terlihat di cuplikan) | 2 kutipan ditampilkan tanpa nama (nama tidak dikarang) | Catat nama pemberi testimoni dari situs asli bila tersedia | Low |
| 8 | Homepage | Layanan & Pricing | 6 layanan + 3 paket harga (tanpa deskripsi/detail tercatat) | Nama layanan dan paket harga ditampilkan; deskripsi/detail TIDAK ditambahkan karena tidak tercatat | Catat deskripsi/detail dari situs asli bila tersedia | Low |
| 9 | Homepage | "Archive" | "A collection of our past work." (isi arsip tidak tercatat) | Judul + baris yang sama; isi arsip TIDAK ditampilkan karena tidak tercatat | Catat isi arsip dari situs asli bila tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo "Northstack Digital" (titik hitam + "Northstack Digital"); tengah "Works", "Services", "Pricing", "Testimonials", "Mission", "Archive"; kanan tombol pil hitam "Contact".
- Hero: heading "Design Northstack Digital" (ditampilkan dengan letter-spacing lebar, sesuai varian page list "D e s i g n F o r A I"; ketiga varian spasi dicatat di spesifikasi §7.2 dan §12) / sub-heading "A creative design studio for AI companies." / sphere perak / "Trusted by": DesignRush, Framer, Awwwards, Behance, Dribbble, Product Hunt, CSSDA, FWA.
- "Selected works": Ozone, Apex, Nexus, Lumina, Orbit, Pulse — semua "Website".
- "We take care of design, so you can focus on building AI." + 6 layanan: Branding, Web Design, Product Design, Motion Design, 3D Design, AI Consulting.
- "We make AI products look as good as they work." dan "AI is transforming the world. We help you tell that story." — tampil apa adanya.
- Testimoni "What our clients say": 2 kutipan verbatim ("Northstack Digital helped us launch our product with a website that truly reflects our vision." dan "The team at Northstack Digital is exceptional. They understand AI and design in equal measure.").
- Pricing "Simple, transparent pricing.": Starter $2,500 / Growth $5,000 / Enterprise Custom — per project.
- "Our mission": "To make AI accessible, beautiful, and human."
- "Archive": "A collection of our past work."
- "Let's get started!" + "Start a project".
- Footer: "Northstack Digital · A creative design studio for AI companies." + "hello@northstackdigital.example" + link Works/Services/Pricing/Testimonials/Mission/Archive/Blog/Contact + "Ozone | Northstack Digital". TIDAK ada copyright/tahun (tidak ditambahkan).
- Halaman kedua Ozone: "CLIENT / Ozone", "PROJECT / Website", "WEBSITE / ozone.pro" + "Hundreds of tweets and featured on the most popular design inspiration directories." + "Nominated by the Framer team" / "for Framer Awards 2023" + footer yang sama.
- Animasi terverifikasi diimplementasikan: intro hero blur-to-sharp saat load + pusaran sphere autoplay/looping (durasi placeholder, dicatat di atas).
- Kontradiksi dicatat apa adanya di kedua sisi (lihat spesifikasi §12).
