# Laporan Beda — ArcadeNine Works (gabungan No. 677)

Perbandingan antara situs asli (laporan inspeksi batch 96) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero "A dating app / for the / couples" (§8A r1, Terverifikasi) | Teks tertangkap pucat/blur lalu tajam; kata "open-minded" blur, "couples" tajam di screenshot berurutan — fade/rotasi kata | Fade masuk 1,2 detik + rotasi kata ("curious" → "open-minded" → "couples" → "throuples" → "queers") setiap 5 detik — STAND-IN, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat" | Tidak — stand-in dinyatakan (§11) |
| 2 | Homepage | Video hero (§8A r2, BELUM) | Still foto terlihat di tiap screenshot; kontrol "Pause video" di kiri bawah hero | Dibangun sebagai placeholder video ("Video placeholder — hero video ArcadeNine Works") + tombol "Pause video" + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Baris pill "Explore" (§8A r3, BELUM) | Pill keluar dari kedua tepi screenshot, mengisyaratkan marquee horizontal, tapi posisi tidak tertangkap dalam dua keadaan berbeda | Pill dibangun statis berjejer, tanpa gerak marquee | Tidak — §8A r3 BELUM |
| 4 | Homepage | "Join a community that's for you" | "Join a community that's for you" / "Discover more" / kartu "Events & Socials" / "Ambassadors" / "Members' stories" / "Kesha / A ArcadeNine Works Ambassador" / "Meet our members" | Dibangun apa adanya; foto kartu sebagai label placeholder [GAMBAR ...] | Tidak |
| 5 | Homepage | "Safety first, always" | "Safety first, always" / "From consent-first community norms…" / "Learn more about safety" / "Your safety is our priority…" | Dibangun apa adanya; foto orang di mobil sebagai label placeholder [GAMBAR ...] | Tidak |
| 6 | Homepage | "AFM — A Fucking Magazine" | Section foto "AFM — A Fucking Magazine" | Dibangun apa adanya; foto sebagai label placeholder [GAMBAR ...] | Tidak |
| 7 | Homepage | "Events & Socials" / "In-Person events" | Section gelap dengan foto kerumunan | Dibangun apa adanya; foto kerumunan sebagai label placeholder [GAMBAR ...] | Tidak |
| 8 | Homepage | "Founder's Notes" | "Founder's Notes" / "ArcadeNine Works was founded on the belief…" / "Read our story" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Majalah "A Fucking Magazine" | "A Fucking Magazine" / "AFM is a print publication…" / "ISSUE 3" / "ROOMS WITH A VIEW" / "On newsstands now and available online" / "BUY NOW" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | "Join ArcadeNine Works" / "Download ArcadeNine Works" + QR code / "Exclusive tips / and updates in your inbox!" / kolom email + "Sign me up" / kolom Product, About ArcadeNine Works, Community, Discover, Get The App / "All rights reserved ArcadeNine Works Ltd © 2025" | Dibangun apa adanya; QR code sebagai label placeholder [GAMBAR QR code]; kolom email tidak berfungsi | Tidak |
| 11 | Homepage | Hover "The App" | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak |
| 12 | Homepage | Hover "About ArcadeNine Works" (§8A r5, BELUM) | Tampak dengan latar pill gelap di screenshot, tanpa gerak | Latar pill gelap saat hover, tanpa gerak | Tidak — §8A r5 BELUM |
| 13 | /magazine/ | Halaman kedua (§8A r4, BELUM) | Sampul majalah 3D miring di tengah, pill biru "ISSUE ONE" / "ISSUE TWO" / "ISSUE THREE", tombol "Pause animation", heading "A Fucking Magazine" terpotong di tepi kiri dan bawah, judul artikel "She Wants to Belong in Earth" / "Window Shopping" / "A Bud in a Rose" / "Thin Walls" / "Latest" / "CONVERSATIONS" / "ESSAYS & FEATURES" / "FICTION & POETRY" | Dibangun sebagai view kedua di file yang sama; sampul miring statis sebagai label placeholder [GAMBAR sampul majalah] + tombol "Pause animation"; heading dibangun lengkap (penanda terpotong tidak dipakai di build) | Tidak — §8A r4 BELUM |
| 14 | Homepage | Strip cookie | Strip putih kecil di bawah, teks cookie + tombol "Decline (Necessary Cookies Only)" / "Accept" / "X" | TIDAK dibangun (banner cookie tidak pernah di build); teks di §12 spec | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero fade/rotasi kata (§8A baris 1, Terverifikasi, "tidak tercatat"): TIDAK ADA NILAI TERMINAL — rotasi dikendalikan JS (Storyblok JSON `heroTitleTransitionList: "curious,open-minded,couples,throuples,queers"`); nilai yang mirip di main2.css tidak terpetakan ke homepage (0/72 class main2 terpakai di HTML homepage) — build memakai STAND-IN fade 1,2 detik + rotasi kata 5 detik, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat".
- Video hero (§8A baris 2, BELUM): hanya still frame yang teramati — build sebagai placeholder video + §11, bukan video berfungsi.
- Baris pill "Explore" (§8A baris 3, BELUM): gerak marquee hanya tersirat, tidak tertangkap dalam dua keadaan — build statis, tanpa gerak.
- Sampul majalah /magazine (§8A baris 4, BELUM): hanya satu still miring yang teramati — build statis, tanpa gerak.
- Strip cookie kecil di bawah — TIDAK dibangun (banner cookie tidak pernah di build); teksnya di §12 spec.
- Foto hero (dua orang berdekatan), foto orang di mobil, foto kerumunan, dan sampul majalah — dibangun sebagai label placeholder [GAMBAR ...], bukan foto asli.
- Kolom email footer "Get exclusive updates via email" + tombol "Sign me up" tidak digunakan di observasi — tidak berfungsi di build.
