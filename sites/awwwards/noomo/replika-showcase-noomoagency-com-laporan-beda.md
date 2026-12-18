# Laporan Beda — Forma Lab Works (replika vs situs asli)

- **URL:** https://formalabworks.example
- **JENIS SITUS:** Showcase portofolio agensi — satu canvas Forma Lab Works yang di-pin, 9 proyek lewat kristal kaca yang berputar
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (local time), Env 1
- **Sumber:** laporan inspeksi DPS batch 11 (laporan-inspeksi-batch-11-dps.md) — SITE 3 — + replika-showcase-formalabworks-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view case study Coinvault & Coast Sails dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Preloader | Layar hitam, logo "Forma Lab Works" pixel kiri bawah, persentase menghitung 0% → 16% → 25% → 40% → 100% selama sekitar 110 detik; load pertama stuck di 0% selama 20+ detik | Preloader hitam dengan logo "Forma Lab Works" dan counter JS yang menghitung 0% → 100% (kecepatan hitung adalah placeholder — progres asli disampling pada interval, bukan satu angka yang terukur) | Tidak perlu diperbaiki — durasi asli "tidak tercatat" | Low |
| 2 | Homepage | Hero / canvas Forma Lab Works | Canvas Forma Lab Works asli: starfield hitam, gugusan kubus/bola kaca di tengah yang berputar pelan terus-menerus; gambar/teks proyek dibiaskan lewat kristal | Panel placeholder berlabel (hitam, starfield digambarkan dengan titik-titik, gugusan bentuk kaca digambarkan dengan kotak/lingkaran berlabel "Kristal kaca (placeholder)") yang berputar pelan via CSS; bukan Forma Lab Works asli | Ganti placeholder dengan canvas Forma Lab Works asli bila tersedia | High |
| 3 | Homepage | Hero statement | Scroll memajukan statement hero ("STEP INTO THE YEAR" / "Forma Lab Works 2025." / "WE TURNED EVERY SCREEN INTO A STORY" / "WEB 3D, MOTION & INTERACTIVE EXPERIENCES") sementara hero di-pin | Statement berganti saat scroll (IntersectionObserver), hero di-pin via CSS sticky; urutan statement sama | Tidak perlu diperbaiki | Low |
| 4 | Homepage | Proyek 1–9 | Sembilan proyek satu per satu, gambar/teks dibiaskan lewat kristal kaca; pil biru nama proyek melayang di atas kristal saat transisi | Sembilan proyek satu per satu (kartu berlabel dengan nama, deskripsi, dan pil tag yang sama); pil biru nama proyek melayang saat transisi (CSS); gambar diganti placeholder berlabel | Ganti placeholder dengan gambar proyek asli bila tersedia | Medium |
| 5 | Homepage | Label kecil hero | Label "Forma Lab Works WEBSITES", "DIGITAL STORYTEL…" [cut off], "WEB EXPERI…" [cut off] — sebagian tersembunyi di balik kristal, terpotong | Label yang sama, terpotong di titik yang sama, tanpa dilengkapi | Tidak perlu diperbaiki — teks memang terpotong di observasi | Low |
| 6 | Homepage | Sound toggle | Toggle suara ada di top bar (ikon suara) | Toggle tampil sebagai kontrol statis; tidak ada audio, tidak ada tag audio | Tidak perlu diperbaiki — bunyi tidak direplika sesuai aturan | Low |
| 7 | Homepage | "GET STARTED" | Klik melompat langsung ke proyek pertama (Coinvault x Bay Hawks); lompatan instan | Klik melompat langsung ke proyek pertama (scroll instan); tanpa gerakan | Tidak perlu diperbaiki — lompatan memang instan | Low |
| 8 | Homepage | Hover "Agency" | Kata berubah biru dan mendapat underline; tautan nav lain tetap putih | Hover mengubah warna menjadi biru dan underline (perubahan warna/garis saja, tanpa gerakan) | Tidak perlu diperbaiki | Low |
| 9 | Halaman kedua | Case study Coinvault & Coast Sails | Halaman terpisah di formalabworks.example dengan nav "WORK", "AI TRANSFORMATION", "OUR STORY", "LABS", "INSIGHTS", "CONNECT", latar abu-abu biru pucat | View kedua dalam file yang sama (latar abu-abu biru pucat, teks hitam) dengan nav dan konten yang sama; dibuka dari tombol "VIEW CASE STUDY" | Tidak perlu diperbaiki — view kedua dalam satu file sesuai arsitektur replika | Low |
| 10 | Halaman kedua | Contact form | Field "Your name", "Your email", "Your project is about", "PROJECT BUDGET (USD)", radio "50K–100K", "100K–300K", "300K+", tombol "SEND", "THANK YOU" (tidak diisi) | Form yang sama tampil statis; tombol "SEND" inert (tidak mengirim apa-apa) | Tidak perlu diperbaiki — form memang tidak diisi saat observasi | Low |
| 11 | Semua | Gambar header | Logo, ikon suara, dan panah send-email dilaporkan browser sebagai "unavailable / loading or decoding failed" di beberapa capture, meskipun logo tetap tampil secara visual | Logo dan ikon digambarkan sebagai teks/placeholder berlabel | Ganti dengan aset asli bila tersedia | Low |
| 12 | Semua | Durasi animasi | Tidak ada durasi yang terukur dalam milidetik (preloader disampling pada interval; putaran kristal dan transisi tidak diukur) | Durasi transisi CSS (putaran kristal, transisi proyek) adalah placeholder | Ukur durasi persis dari situs asli bila memungkinkan | Low |
