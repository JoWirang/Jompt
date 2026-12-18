# Laporan Beda — Solstice Works Collective (gabungan No. 726)

Perbandingan antara situs asli (laporan inspeksi batch 106, retry Env 2) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kubus 3D hero | Zoom, rotasi, pindah, pecah jadi blok, menyebar, rata jadi platform saat scroll | Kubus blok dibangun; transform mengikuti posisi scroll (stand-in scroll-driven tanpa angka, §11) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; scroll-driven, bukan durasi waktu |
| 2 | Homepage | Helix DNA antar layanan | Rotasi dan scale, dari tepi kanan hingga memenuhi layar antar layanan | Helix dibangun; rotasi/scale mengikuti posisi scroll (stand-in scroll-driven tanpa angka, §11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat |
| 3 | Homepage | Kapsul sebelum kontak | Dua kapsul dengan kubus mengambang berubah posisi jadi satu kapsul tengah | Dua kapsul dibangun; transisi jadi satu kapsul dengan stand-in 0,6 detik (§11) | Tidak — §8A r3 Terverifikasi, durasi tidak tercatat; 0,6 detik adalah stand-in, bukan nilai terukur |
| 4 | Homepage | Hover NETWORK/email | Tidak ada perubahan terlihat (2×); underline sudah ada | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Loading screen | Layar sage-green statis; tidak hilang sendiri dalam 30 detik di kedua load; konten muncul setelah 1× scroll | Tidak dibangun; build mulai langsung dari hero | Tidak — §8A r5 BELUM; preseden 606/608/616 |
| 6 | Homepage | Heading/statistik muncul | Teks muncul seiring scroll, tanpa gerak gradual yang tertangkap | Teks dibangun apa adanya, tanpa animasi reveal terukur | Tidak — §8A r6 BELUM |
| 7 | Homepage | Hero + section Changing + statistik | "Solstice Works" / "Solstice Works Collective" / "VALMONT - FRANCE" / "SCROLL TO DISCOVER" / "DATA DRIVEN GMP. MEANINGFUL IMPACT." / "CHANGING THE WAY QUALITY AND COMPLIANCE ARE MANAGED" / "75% OF RE-ENGAGEMENT RATE" / "UP TO 10 PROJECTS IN PARALLEL" / "STEP IN WITHIN 15 DAYS WHEN URGENT" | Dibangun apa adanya; kubus dan helix diganti blok/kurva placeholder | Tidak |
| 8 | Homepage | Layanan 01/02/04 | Teks Audit, Consulting, Project Management lengkap verbatim | Dibangun apa adanya | Tidak |
| 9 | Homepage | Layanan 03 Training | Body text tidak terbaca di screenshot mana pun | Hanya label "03 TRAINING" + pill "GET IN TOUCH"; tanpa body text | Tidak — §12, tidak teramati |
| 10 | Homepage | FAQ | 5 pertanyaan + "VIEW" + "FAQ CTR: 7" + "SCROLL A LITTLE MORE"; jawaban tidak dibuka | Pertanyaan dibangun apa adanya; jawaban tidak dibangun | Tidak — §12, jawaban tidak dibuka |
| 11 | Homepage | Panel kontak | "READY TO GET TO WORK?" / "LET'S GET IN TOUCH!" / email / alamat / telepon / "NETWORK" / "[COPYRIGHT 2026 - Solstice Works Collective]" / "LEGAL MENTIONS" / "CARVED OUT OF PASSION BY PAPER LANTERN" | Dibangun sebagai view panel kontak di file yang sama (klik "CONTACT US") | Tidak |
| 12 | Halaman kedua (overlay, URL tetap) | "Our Story" | Panel gelap, foto hitam-putih gedung kantor di kiri, teks pendiri di kanan, ikon pillar kecil | Dibangun sebagai view kedua di file yang sama (klik "OUR STORY"); foto diganti label placeholder [GAMBAR — gedung kantor modern bertingkat, hitam-putih] | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kubus 3D scroll (§8A baris 1, Terverifikasi): durasi tidak tercatat dari observasi maupun terminal (kata "cube" 0× di CSS/HTML; JS-driven via --progress, tanpa durasi CSS). Stand-in build scroll-driven tanpa angka hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Helix DNA (§8A baris 2, Terverifikasi): durasi tidak tercatat (kata "helix" 0× di CSS/HTML; JS-driven via --progress). Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Kapsul 2 → 1 (§8A baris 3, Terverifikasi): durasi tidak tercatat (kata "capsule" 0× di CSS/HTML; JS-driven via mask --progress). Stand-in build 0,6 detik hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Loading screen (§8A baris 5, BELUM): tidak hilang sendiri dalam 30 detik di kedua load; tidak dibangun (preseden 606/608/616); build mulai dari hero.
- Training (03) body text, nama 6 pillar, jawaban FAQ (§12): tidak terbaca / tidak dibuka di observasi — tidak dikutip dan tidak dibangun.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
