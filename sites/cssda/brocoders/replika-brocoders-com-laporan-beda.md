# Laporan Beda — Replika BriefcaseOps Collective (1158)

- **URL asli:** https://briefcaseopscollective.example
- **Tanggal observasi:** 30 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** Lengkap (§8A: 1/5 Terverifikasi — r1 video hero)
- **Inspeksi terminal:** TERINSPEKSI — HTTP 200; video hero terukur 17,79 detik (autoplay + loop, desktop-only ≥769 px) dan mengisi §8A r1.

## Ringkasan

Build mereplika homepage BriefcaseOps Collective (header sticky, hero video, stats, intro, cases, approach, industri, kontak dengan panel Calendly kosong, footer) dan halaman About us sebagai view terpisah dalam file yang sama. Tombol chat tidak dibangun.

## Perbedaan build vs spesifikasi

1. **Video hero — placeholder statis.** Video hero asli (17,79 detik, autoplay + loop, 3 adegan dalam satu load) tidak disertakan; hero memakai placeholder berlabel "Video placeholder" dengan durasi file terukur. Headline dan tombol tetap di tempat seperti di observasi.
2. **Panel Calendly "Book a call" — area kosong.** Di situs asli panel tampil sebagai kotak putih kosong; build menampilkan area putih kosong dengan tinggi yang sama, tanpa form, kalender, atau teks tambahan.
3. **Tombol chat bulat kanan bawah — TIDAK dibangun.** Tombol itu adalah chat widget; hanya tercatat di §12 spesifikasi.
4. **Foto studi kasus — STAND-IN.** Foto asli tidak disertakan (tanpa aset eksternal); tiap kartu kasus memakai placeholder berlabel "[GAMBAR]".
5. **Halaman About us.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "About us" di navigasi diklik; tautan kembali ke homepage tersedia). Teks sesuai §7.10 spesifikasi.
6. **Hover tautan header dan tombol hero.** Sesuai observasi, tidak ada perubahan terlihat saat hover; build tidak memberi efek hover pada elemen-elemen itu.
7. **Tanpa banner cookie.** Tidak ada banner cookie, modal, atau pop-up di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "AI-powered application modernization", "Modernize your legacy product in weeks, not years", "Legacy software still earns your revenue.", "A condominium management platform serving residents, boards, and property managers. We built the next generation of CondoGenie — migrating thousands of documents and messages from legacy infrastructure to AWS, and replacing the system piece by piece without downtime.", "Rodion Salnik", "CTO and Co-founder at BriefcaseOps Collective", "Sakala tn 10, Kesklinna linnaosa, Harju maakond", dan "© 2014-2026 briefcaseopscollective.example".
- Urutan section homepage dan isi §7 spesifikasi.
- Status §8A: r1 Terverifikasi dengan durasi 17,79 detik (autoplay + loop, desktop-only ≥769 px); r2–r5 BELUM, durasi "tidak tercatat".

## Yang tidak diverifikasi

- Durasi r2–r5 tetap "tidak tercatat".
- Deskripsi studi kasus selain CondoGenie tidak tertangkap (hanya nama).
- Teks tombol chat (chat widget) tidak tercatat.
- Tablet dan mobile: not verified; video hero hanya tampil di desktop ≥769 px (terukur terminal).
