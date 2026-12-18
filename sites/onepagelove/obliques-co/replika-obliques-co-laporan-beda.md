# Laporan Beda — Draftline Group (gabungan No. 1129)

Perbandingan antara situs asli (laporan inspeksi batch 186) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero graphic load-in (§8A r1) | Area mint kosong di load 1, grafis silinder tampil penuh di load 2 dan reload akhir setelah jeda — blank → penuh antar load tanpa mid-state | Grafis tampil penuh sebagai state akhir yang teramati (placeholder CSS tumpukan silinder, karena grafis asli embed Spline 3D) + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat"; terminal: tidak ada durasi load-in di kode |
| 2 | Homepage | Hover "En savoir plus" (§8A r2) | Pill berubah dari lime dengan teks gelap menjadi hitam solid dengan teks putih | Hover swap lime→hitam dengan transisi 150 ms (nilai terminal-only) + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 3 | Homepage | Hover "Travailler avec nous" (§8A r3) | Tidak ada perubahan yang terlihat (sudah hitam) | Dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Values marquee (§8A r4) | Teks berada di posisi potong yang berbeda di screenshot berurutan | Marquee beranimasi 20 detik/putaran (fill §8A dari terminal) + §11 | Tidak — §8A r4 Terverifikasi, 20 detik/putaran |
| 5 | Homepage | Scroll reveal (§8A r5) | Section muncul saat di-scroll ke sana, tapi tidak ada satu elemen pun yang tertangkap dalam dua state berbeda dalam satu load | Section dibangun statis, tanpa reveal; wipe tirai terminal-only 1,2 dtk TIDAK dipakai + §11 | Tidak — §8A r5 BELUM, durasi "tidak tercatat" |
| 6 | Homepage | Klik "En savoir plus" (§8A r6) | Smooth scroll 1641 px ke anchor "#services", mendarat di "Vision stratégique et numérique" | Link anchor ke #services dengan smooth scroll, tanpa klaim durasi; Lenis lerp 0,1 terminal-only (tanpa satuan, bukan ms) + §11 | Tidak — §8A r6 BELUM, durasi "tidak tercatat" |
| 7 | Homepage | Kotak cookie | Kotak kecil kiri-bawah, hadir di setiap load dan posisi scroll; menutupi kartu putih pertama "Accompagnement", sebagian baris statistik, sebagian wordmark footer | TIDAK dibangun sama sekali; teks kotak hanya dicatat di §12 spesifikasi/prompt + §11 | Tidak — kotak cookie bukan grup cookie dan tidak pernah dibangun |
| 8 | Homepage | Statistik "10+ / Collaborateurs spécialisés" | Tersembunyi di balik kotak cookie — TIDAK dikutip sebagai terlihat | TIDAK dibangun, tidak dikutip sebagai terlihat + §11/§12 | Tidak — tersembunyi, bukan terlihat |
| 9 | Homepage | Form kontak + infolettre | Field terlihat dengan placeholder; tidak ada field yang diisi | Field dan tombol "Envoyer" dibangun data-dead (tidak diisi, tidak disubmit) + §11 | Tidak — form tidak diisi di observasi |
| 10 | Homepage | Footer wordmark | Wordmark raksasa "Draftline Group" terpotong di tepi bawah, terlihat "BLIQUES"; huruf "O" hitam raksasa di atas blok lime | Wordmark dibangun dengan blok lime "O" + "BLIQUES", terpotong di bawah + §11 | Tidak |
| 11 | Homepage | Header | Logo "Draftline Group"; "● Travailler avec nous" | Dibangun sama persis; "Travailler avec nous" data-dead (tujuan klik BELUM TERAMATI) + §11 | Tidak |
| 12 | Homepage | Section "Accompagnement ingénieux" | 4 kartu putih dengan teks yang dikutip di laporan | Keempat kartu dibangun dengan teks yang sama + §11 | Tidak |
| 13 | Homepage | Steps 01–03 | "Vision stratégique et numérique" / "Planification sur mesure" / "Transformation et changement" + 5 bullet di bawah langkah 03 | Dibangun sama persis; section steps = anchor #services + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Grafis hero Spline 3D (r1, BELUM): embed 3D yang dimuat async, blank di load 1 — dibangun sebagai placeholder CSS tumpukan silinder hitam dengan ujung oval lime/putih/lilac/biru + §11; terminal mengonfirmasi tidak ada durasi load-in di kode.
- Hover "En savoir plus" (r2, BELUM): colour swap lime→hitam — dibangun dengan transisi 150 ms terminal-only; §8A tetap BELUM.
- Hover "Travailler avec nous" (r3, BELUM): tidak ada perubahan — dibangun tanpa efek hover; terminal mengonfirmasi tombol sudah hitam sehingga swap tidak menghasilkan perubahan terlihat + §11.
- Scroll reveal (r5, BELUM): tidak ada elemen yang tertangkap dalam dua state — dibangun statis; wipe tirai terminal-only 1,2 dtk tidak dipakai + §11.
- Klik "En savoir plus" (r6, BELUM): smooth scroll 1641 px — dibangun anchor #services dengan smooth scroll tanpa klaim durasi; Lenis lerp 0,1 terminal-only bukan ms + §11.
- Kotak cookie: tidak dibangun sama sekali; teks hanya di §12 + §11. Kotak ini BUKAN grup cookie (kotak kecil, tidak menutupi halaman).
- Statistik "10+ / Collaborateurs spécialisés": tersembunyi di balik kotak cookie — tidak dibangun, tidak dikutip sebagai terlihat + §11/§12.
- Form kontak dan infolettre: tidak diisi dan tidak disubmit di observasi — dibangun data-dead + §11.
- Nilai marquee "Éco…": terpotong di tepi screenshot, tidak dilengkapi — tidak dibangun sebagai nilai terpisah + §12.
- Tujuan klik "Travailler avec nous" dan "LinkedIn": BELUM TERAMATI (tidak diklik) — dibangun data-dead + §11.
