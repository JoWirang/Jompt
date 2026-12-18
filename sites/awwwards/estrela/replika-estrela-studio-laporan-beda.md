# Laporan Beda — Axis Collective North (gabungan No. 736)

Perbandingan antara situs asli (laporan inspeksi batch 108) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loading counter | Angka naik 0, lalu 2 dan 3, lalu 4 dan 5, lalu 9 dan 9 sebelum hero muncul | Tidak dibangun sebagai overlay (loading indicator, §8A r1 BELUM) | Tidak — preseden loader 606/608/616 tidak dibangun |
| 2 | Homepage | Bentuk kaca 3D hero | Bentuk berubah dari dua slab diagonal menjadi bentuk bintang berlengan (isi video loop) | Bentuk kaca dianimasikan morph dengan stand-in 3 detik (§11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat; 3 detik adalah stand-in, bukan nilai terukur |
| 3 | Homepage | Nav pill | Pill penuh berubah menjadi logo + ellipsis saat scroll | Pill menciut menjadi logo + ellipsis saat scroll | Tidak — §8A r3 BELUM; kandidat terminal .6s ragu, bukan fill |
| 4 | Homepage | Showreel Featured Work | Foto bergerak sideways, posisi horizontal berbeda | Strip foto bergeser mengikuti scroll (scroll-driven, tanpa angka, §11) | Tidak — §8A r4 Terverifikasi, durasi tidak tercatat; gerakan scroll-driven adalah stand-in |
| 5 | Homepage | Heading "Who / we are" | Huruf blur lalu tajam; "Who" tajam sementara "we are" masih blur, lalu keduanya tajam | Heading blur→tajam dengan stand-in 0,6 detik (§11) | Tidak — §8A r5 Terverifikasi, durasi tidak tercatat; 0,6 detik adalah stand-in, bukan nilai terukur |
| 6 | Homepage | Huruf raksasa footer | Huruf berpindah ke posisi tersebar berbeda | Posisi huruf mengikuti scroll (scroll-driven, tanpa angka, §11) | Tidak — §8A r6 Terverifikasi, durasi tidak tercatat; kandidat terminal 1.31s ragu, bukan fill |
| 7 | Homepage | Jam footer | Waktu berjalan "07:48:46 (GMT+2)" → "07:49:00 (GMT+2)" | Jam JS asli (GMT+2, update tiap detik) | Tidak — jam live asli, bukan stand-in |
| 8 | Homepage | Carousel testimoni | Tidak ada perubahan pada kartu tengah | Dibangun statis, kartu tengah + kartu samping terpotong sebagian, tanpa rotasi | Tidak — §8A r8 BELUM |
| 9 | Homepage | Hover "Work" / "About" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8 BELUM |
| 10 | Homepage | Hero | "A people first" / "digital studio" / "Scroll to discover our world" di atas hitam | Dibangun apa adanya; bentuk kaca diganti placeholder video | Tidak |
| 11 | Homepage | "Inside Axis Collective North" | "Crafting competitive" / "digital experiences" + paragraf pengantar | Dibangun apa adanya | Tidak |
| 12 | Homepage | Featured Work | "Featured Work" + "Design without compromise. Explore our blend of digital product design, website design, and branding." + "All Work •" + kartu proyek (finchoice, Yucca, Packaging, Retail, Fit) | Dibangun apa adanya; foto proyek diganti label placeholder [GAMBAR — …] | Tidak |
| 13 | Homepage | "What we do" | "Digital Product Design" 01, "Website & Ecommerce Design" 02 + deskripsi, "Branding Design & Strategy" 03 | Dibangun apa adanya | Tidak |
| 14 | Homepage | Testimoni | "Some words from our valued clients" + kutipan Craig Newborn, "Former CEO, PayJustNow" | Dibangun apa adanya; kartu samping sebagai placeholder terpotong | Tidak |
| 15 | Homepage | FAQ | 6 pertanyaan, jawaban collapsed | Pertanyaan dibangun sebagai daftar collapsed; jawaban tidak dibangun | Tidak — jawaban tidak teramati (§12) |
| 16 | Homepage | Footer | "Contact Us •" / "Tell us about your project." / "Let's collaborate." / "+27 (0) 78 054 8476" / "Write Us" / "Newsletter Signup" / "Site index" / "Social" | Dibangun apa adanya; "Newsletter Signup" sebagai teks statis, tanpa form fungsional | Tidak |
| 17 | /work | Halaman kedua | "All Work", "Work filter", caption "FIND YOUR PERFECT FIT" dan "Adaptable and Resilient like the Yucca Plant." | Dibangun sebagai view kedua di file yang sama (klik "Work" atau "All Work •") | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Morph bentuk kaca hero (§8A baris 2, Terverifikasi): hero adalah video loop; morph adalah isi video, bukan CSS — durasi tidak tercatat. Stand-in build 3 detik hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Showreel sideways (§8A baris 4, Terverifikasi): gerakan horizontal scroll-driven (JS); tidak ada durasi CSS. Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Heading blur→tajam (§8A baris 5, Terverifikasi): tidak ada transition/blur pada judul About homepage di CSS. Stand-in build 0,6 detik (preseden 639) hanya stand-in — §8A tetap "tidak tercatat".
- Huruf raksasa footer (§8A baris 6, Terverifikasi): kandidat terminal 1.31s adalah durasi opacity+blur, bukan perpindahan posisi yang diamati — ragu, bukan fill. Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Jam footer (§8A baris 7, Terverifikasi): jam live JS — build jam JS asli (GMT+2), bukan stand-in.
- Loading counter (§8A baris 1, BELUM): loading indicator — tidak dibangun sebagai overlay (preseden 606/608/616).
- Judul proyek Featured Work 01–04 (§12): tidak terbaca di screenshot — tidak dikutip dan tidak dibangun.
- Jawaban FAQ (§12): collapsed, tidak terlihat — tidak dibangun.
- Fragmen footer "Axis Collective North 3h" dan "9:41" (§12): fragmen tidak jelas — tidak dibangun.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
