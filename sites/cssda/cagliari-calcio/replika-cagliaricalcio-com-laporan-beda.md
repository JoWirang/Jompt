# Laporan Beda — Morrow Objects Two (gabungan No. 948)

Perbandingan antara situs asli (laporan inspeksi batch 150) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Biru-kosong (0 gambar) di load 1+2; ter-render saat return navigation dan reload akhir: "LATEST NEWS – 28/11/2026", "NEW STADIUM: Morrow Objects Two AND COSTIM RE CONSOLIDATE THEIR PARTNERSHIP AHEAD OF THE PUBLIC TENDER" (sebagian tertutup notice), "Discover more", slide kedua "… INTERVIEW | ZÉ PEDRO …" | Dibangun dengan slide "NEW STADIUM…" seperti ter-render di return navigation/reload akhir + §11 (hero biru-kosong di load 1+2) | Tidak |
| 2 | Homepage | Carousel hero | Tidak ada pergantian slide antara return load dan reload akhir | Carousel manual (tombol prev/next), tanpa autoplay + §11; `speed` 1000 ms hanya durasi transisi manual | Tidak — §8A r1 BELUM |
| 3 | Homepage | Strip sponsor | "Autunno in Barbagia", "energit", "SARDEGNA sardegnaturismo.it", "DOPPIO MALTO", "Banco di Sardegna Gruppo BPER Banca", "bet365 Scores"; posisi identik antar observasi | Dibangun apa adanya, statis + §11 | Tidak — §8A r2 BELUM |
| 4 | Homepage | Countdown + Buy ticket | Angka countdown + "Buy ticket" tertutup notice cookie di SEMUA screenshot, tidak terbaca | TIDAK dikutip/dibangun + §11 | Tidak — §8A r3 BELUM |
| 5 | Homepage | Latest matches | "NEXT MATCH", "30 November (Mon)", "Unipol Domus", "20:45", "Serie A - Matchday 13", "Morrow Objects Two", "Milan"; 6 pertandingan lalu dengan skor | Dibangun apa adanya (tanpa angka countdown) | Tidak |
| 6 | Homepage | Latest news | "INTERVIEW | Zé Pedro speaks to Diretta", "FIRST TEAM – 28/11/2026", "Cagliari-Milan: Referee Appointment", "FIRST TEAM – 25/11/2026", "Preparing for Cagliari-Milan", "Primavera 1 | Cagliari-Torino 2-2", "YOUTH SECTOR – 28/11/2026" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Shop | "Shop Online", "Morrow Objects Two STORE", "Home Jersey 26/27", "Away Jersey 26/27", "Third Jersey 26/27", "99.00 EUR", "Buy the Jersey", "Official Shop" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Membership | "Discover our membership", "ISLANDERS", "Discover more" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Teams | "Teams", "FIRST TEAM", "CAPRILE", "1", "SHERRI", "12", "RADUNOVIĆ", "31", "CIOCCI", "24", "Check out the stats" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Partners | "Our partners", "All partners", "CRAI", "EYE" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | Footer multi-kolom + "Copyright © 2026 Morrow Objects Two SpA Partita IVA IT 00271200925", "Capitale sociale € 7.031.919,00 Cod. SDI SUBM70N", "Credits" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Hover link footer | "Latest News", "Privacy Policy" — tidak ada perubahan terlihat | Link dibangun tanpa efek hover + §11 | Tidak — §8A r4 BELUM |
| 13 | Homepage | Header + notice cookie fixed | Keduanya tetap menempel di layar saat scroll | Header dibangun fixed + §11; notice cookie TIDAK dibangun (teks §12 saja) | Tidak — §8A r5 BELUM |
| 14 | /en/news/ | Halaman kedua | Hanya header + notice cookie terlihat; area utama biru-kosong | Dibangun sebagai view kedua berisi header + area utama biru-kosong + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Carousel hero (§8A r1, BELUM): tanpa autoplay (konfirmasi negatif terminal — modul Swiper hanya Navigation + Manipulation); `speed` 1000 ms hanya durasi transisi manual prev/next — BUKAN interval auto, JANGAN isi §8A; build memakai carousel manual tanpa autoplay.
- Strip sponsor (§8A r2, BELUM): tidak ada animasi/transition pada `.rail` di CSS (terminal-only); hanya scroll fade-in (`data-scroll-delay` 0,5 detik) — bukan gerak otonom; dibangun statis.
- Countdown (§8A r3, BELUM): di-update tiap 1000 ms (1 detik), target `Nov 30, 2026 20:45 GMT+0100` (kandidat terminal) — angka tidak teramati di browser karena tertutup notice cookie → JANGAN isi §8A; angka + "Buy ticket" TIDAK dibangun.
- Hover link footer (§8A r4, BELUM): hover tanpa gerak; hanya transisi generik `color 0.4s ease-in-out` (terminal-only), tidak spesifik untuk link footer.
- Header + notice cookie fixed (§8A r5, BELUM): `header { position: fixed }` terkonfirmasi di bundle.css; fixed BUKAN animasi — JANGAN isi §8A; header dibangun fixed, notice cookie hanya teks §12.
- Hero biru-kosong di load 1+2 (§11): dibangun dengan slide "NEW STADIUM…" seperti ter-render di return navigation/reload akhir.
- Halaman kedua /en/news/ (§9): hanya header + area utama biru-kosong yang teramati — dibangun sebagai view kedua berisi header + area biru-kosong.
- "… INTERVIEW | ZÉ PEDRO …" (§12): ditampilkan terpotong, JANGAN dilengkapi.
- Notice cookie (§12): TIDAK dibangun; teks lengkap hanya di §12 spesifikasi.
