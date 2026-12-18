# Laporan Beda — ArcadeNine (gabungan No. 729)

Perbandingan antara situs asli (laporan inspeksi batch 106) dan build replika di `index.html`. Status situs: PARTIAL (grup cookie #23).

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Foto hero (§8A r1) | Foto berganti sendiri — freestyle skier mid-flip di malam hari → wanita muda tersenyum bersweater garis → pria muda berjas dengan tangan ke mulut (tanpa reload antara wanita dan pria) | Video placeholder berlabel dengan 3 frame yang berganti tiap 4 detik (siklus penuh 12 detik, STAND-IN §11); hero adalah video autoplay Mux (terminal), durasi loop tidak tercatat | Tidak — §8A r1 Terverifikasi, durasi tetap "tidak tercatat"; siklus 12 detik adalah stand-in, bukan fill |
| 2 | Homepage | Loader % (§8A r2) | Loader hitam dengan persentase emas, tertangkap 63%, 49%, 46% | Tidak ada loader yang dibangun; build langsung mulai dari hero | Tidak — §8A r2 BELUM |
| 3 | Homepage | Page dimming (§8A r3) | Halaman terang di awal, meredup abu-abu gelap di akhir sesi; perubahan tidak tertangkap bergerak; header dan dialog cookie tetap terang | Build TIDAK meredupkan halaman; dimming hanya dicatat di §11 spec | Tidak — §8A r3 BELUM |
| 4 | Homepage | Footer reveal (§8A r4) | Footer terungkap di bawah fold (wordmark, lalu kolom, lalu alamat); tanpa gerak tertangkap | Footer dibangun statis terungkap apa adanya, tanpa animasi reveal | Tidak — §8A r4 BELUM; nilai CSS terukur (nav-title 0,6 detik + nav-link 0,8 detik) DITOLAK sebagai fill oleh parent, hanya tercatat di section INSPEKSI TERMINAL prompt final |
| 5 | Homepage | Hover (§8A r5) | Tidak teramati — 3 percobaan hover ("Models" 2×, "MODELS (+)" 1×) ditolak "covered" | Tanpa efek hover; tertunda menunggu Jo | Tidak — §8A r5 BELUM |
| 6 | Homepage | Header | "Talents, Models, Blog, Agency" / "Contact" / "My Cast (0)" / "EN" / "ArcadeNine" emas di tengah | Dibangun apa adanya; "Blog" sebagai label tanpa navigasi (§9) | Tidak |
| 7 | Homepage | Hero | "WE ARE" / "ArcadeNine®" / "WE ELEVATE VOICES THAT SHAPE CULTURE: BUILDING INFLUENCE, IMPACT, AND LASTING LEGACY." di atas foto hitam-putih dengan kurva orbit emas | Dibangun apa adanya; foto diganti video placeholder 3 frame | Tidak |
| 8 | Homepage | Manifesto | "ArcadeNine® IS A CULTURE-FIRST TALENT MANAGEMENT AGENCY ELEVATING TALENT THROUGH BRAND PARTNERSHIPS, CREATIVE GROWTH, AND GLOBAL INFLUENCE." / "Manifesto ›" / "History ›" / "Our Vision ›" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Kategori | "MODELS (+)" / "INFLUENCERS" / "ATHLETES" / "ENTERTAINERS" / "GAMERS" / paragraf kantor Los Angeles, New York City, Miami, Toronto, Montreal / "Featured / PROFILES" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Featured profiles | 8 profil dengan nama + "SOCIAL REACH" (374.6K / 450.7K / 3.8K / 310.3K / 6.7M / 5.1M / 1.4M / 558.3K) + baris "ArcadeNine® crafts career-defining strategies that turn individuality into sustained success." | Dibangun apa adanya; foto potret diganti label placeholder [GAMBAR — portrait] | Tidak |
| 11 | Homepage | Casting | "CAST YOUR PROFILES" + paragraf + "Go to My Cast" + langkah One / Two / Three | Dibangun apa adanya | Tidak |
| 12 | Homepage | Get in touch | "GET IN TOUCH" + paragraf + "Contact us" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Latest articles | 4 kartu artikel dengan headline, tag, pill "Read" + bar "MORE ARTICLES" | Dibangun apa adanya; foto kartu diganti label placeholder [GAMBAR — article image] | Tidak |
| 14 | Homepage | Footer | Wordmark "ArcadeNine" raksasa + 5 kolom link + newsletter + alamat Los Angeles dan Toronto + "©2026" / "LinkedIn" / "Instagram" / "EN" | Dibangun apa adanya, kecuali alamat Montreal (tersembunyi di balik dialog cookie, §11) dan item kolom yang terpotong (§12) | Tidak |
| 15 | Homepage | Dialog cookie | Kartu putih kanan bawah: "We use cookies" + teks persetujuan + "Accept all" / "Reject all" / "Manage Individual preferences" | TIDAK dibangun; teks hanya dicatat di §12 spec | Tidak — dialog cookie tidak pernah dibangun |
| 16 | — | Halaman kedua (Blog) | Tidak dikunjungi — klik "Blog" ditolak "covered" | Tidak ada view halaman kedua di build | Tidak — tertunda menunggu Jo |

## Yang tidak bisa direplika (dan kenapa)

- Video hero asli (Mux HLS, terminal) — video asli tidak bisa di-embed — dibangun sebagai video placeholder berlabel dengan siklus stand-in 12 detik (§11); durasi §8A r1 tetap "tidak tercatat".
- Dialog cookie — TIDAK dibangun; teks hanya dicatat di §12 spec.
- Alamat Montreal — tersembunyi di balik dialog cookie, tidak tertangkap secara visual — TIDAK dibangun, tertunda menunggu Jo (§11).
- Halaman kedua (Blog) — klik ditolak "covered" — TIDAK dikunjungi dan TIDAK dibangun (§9).
- Hover "Models" / "MODELS (+)" — percobaan ditolak "covered" — TIDAK teramati dan TIDAK dibangun (§11).
- Item kolom footer yang terpotong di screenshot — hanya dicatat di §12 spec, TIDAK dibangun.
- Loader % — TIDAK dibangun (§11).
- Page dimming — perubahan tidak tertangkap bergerak — TIDAK dibangun sebagai animasi (§11).
