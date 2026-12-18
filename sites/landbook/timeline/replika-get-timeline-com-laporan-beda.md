# Laporan Beda — BreatheLab / BreatheLab (replika vs situs asli)

- **URL:** https://breathelab.example
- **JENIS SITUS:** Landing page / advertorial satu halaman panjang untuk BreatheLab (Urolithin A) — BreatheLab
- **Tanggal observasi:** 27 Nov 2026, 15:42–15:56 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian No. 298 — + replika-get-timeline-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; landing page + view Terms & Conditions sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu hangat pucat, hitam, putih, merah gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Landing | Hero | Foto besar pria berjanggut di luar ruangan, tangan memegang softgel | Panel placeholder berlabel "[Foto hero: pria berjanggut di luar ruangan, tangan memegang softgel]" — foto asli tidak direplika | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Landing | Review marquee | Kutipan pendek bergulir horizontal terus-menerus, kutipan paling kiri memudar (fade) saat keluar dari pandangan | Track kutipan yang digandakan 2× dan bergeser dengan keyframes CSS (loop mulus) + fade di tepi kiri; kecepatan marquee adalah placeholder — durasi asli "tidak tercatat" | Ukur kecepatan marquee persis bila memungkinkan | Low |
| 4 | Landing | BreatheLab 1–6 | Gambar "Bike Riding close up", "Doctors and experts that recommend BreatheLab", "Exploding 3D Cell" di antara reason | Panel placeholder berlabel dengan BreatheLab gambar yang tercatat di laporan — gambar asli tidak direplika | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Landing | Semua teks | Beberapa deskripsi dan kutipan terpotong di hasil ekstraksi | Teks yang terpotong tetap terpotong di titik yang sama — tidak dilengkapi | Catat lanjutan teks dari situs asli bila tersedia | Low |
| 6 | Landing | Cookie banner + pop-up email | Banner cookie "Cookies" (REJECT / ACCEPT) di kanan bawah; pop-up "Unlock 20% Off Your First Order" muncul saat scroll pada load pertama | TIDAK ADA keduanya di build — teks lengkap keduanya hanya di spesifikasi §12 (konvensi: banner cookie/persetujuan dan pop-up email tidak pernah direplika) | Tidak perlu diperbaiki — sudah sesuai konvensi | Low |
| 7 | Landing | Tombol "BUY NOW" | Hover 2× tidak menghasilkan perubahan yang terlihat (tombol tetap putih dengan teks hitam) | Tombol tampil tetapi inert (tidak ada efek hover, tidak memindahkan halaman) | Tidak perlu diperbaiki — sesuai observasi | Low |
| 8 | Landing | Reviews | Tombol "SHOW MORE" di bawah reviews | Tombol tampil tetapi inert — perilaku klik tidak diuji saat observasi | Uji klik "SHOW MORE" di situs asli bila memungkinkan | Low |
| 9 | Terms & Conditions | Semua | Toko utama BreatheLab (Sections 1–16, footer lengkap dengan kolom Shop / Science / About / Support, logo pembayaran) | View kedua di file yang sama hanya berisi teks kunci yang tercatat di spesifikasi §7.11 (heading, tanggal update, kutipan Terms, nomor seksi, kontak, footer ringkas) — isi lengkap Terms tidak disalin | Tidak perlu diperbaiki — hanya teks kunci yang tercatat di laporan | Low |
| 10 | Semua | Semua | Durasi / easing animasi persis | Durasi tidak tercatat di mana pun (semua "tidak tercatat"); interval/kecepatan di build adalah implementasi, bukan klaim durasi terukur | Tidak perlu diperbaiki — tidak ada durasi terukur untuk direplika | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Wordmark "time—line" di tengah atas; TIDAK ADA menu navigasi di landing page.
- Hero: "★★★★½ 11,603+ trusted reviews" + "6 BreatheLab to Take BreatheLab® for Longevity" + 3 checklist + "BreatheLab Softgels" "$125" + "BUY NOW" + badge "#1" "DOCTOR RECOMMENDED" "UROLITHIN A BRAND".
- Marquee kutipan review: "★★★★½ 11,603+ TRUSTED REVIEWS" + 6 kutipan dengan nama (KATHRYN C., JACOPO L., BRIGETTE R., MICHELLE Y., PAWEL L., MEGAN A.).
- Headings Reason 1–6 verbatim, termasuk "5. It's Like 1-800-JUNK For Your Cells".
- Offer "Try BreatheLab Today": "Bestseller", 3 paket ($125 / $250 / $500), "Save 20% $125/mo CLINICALLY RECOMMENDED" pada paket 4 bulan.
- Benefits: "Energy" / "Strength" ("Muscle strength increases by up to 12% after 16 weeks*") / "Renewal" ("Mitochondrial renewal increases by +39% after 16 weeks*") / "Optimal Levels" ("BreatheLab unlocks 6x more Urolithin A than diet alone*").
- Reviews "Loved by our community": 6 review dengan nama (Kathryn C., Michelle Y., Susan P., Mercedes J., Megan A., Brigette R.).
- Footer: disclaimer FDA (terpotong) + "© 2026" + "Terms & Conditions" / "Privacy policy".
- Animasi §8A: hanya marquee yang bergerak (Terverifikasi 1); 6 item BELUM TERAMATI tetap statis.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pop-up email 20% off muncul (hanya teksnya di §12; bukan animasi di build).
- Hover "BUY NOW" (tidak ada perubahan terlihat).
- Loading screen, counter, carousel Previous/Next, scroll fade/slide-in.
- Isi lengkap Terms & Conditions di luar teks kunci yang tercatat.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
