# Laporan Beda — Maren Lind Craft (gabungan No. 1099)

Perbandingan antara situs asli (laporan inspeksi batch 180) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video showreel hero (§8A r1) | Frame berubah terus dalam satu load: biru kosong, adegan kubus gelap dengan berkas cahaya, "G" bertitik dengan dua lingkaran merah menyala, atrium gedung, krem dengan bebatuan garis; video 27,167 detik, 1280×720, 30 fps, autoplay + loop | Area video yang frame-nya berganti mengikuti urutan frame yang teramati dalam satu loop 27,167 detik + §11 | Tidak — §8A r1 Terverifikasi, FILL 27,167 detik |
| 2 | Homepage | Kartu dig.ai (§8A r2) | Label berubah antar capture: "Age 28" / "Beauty influen…", lalu "24K avg. Likes", lalu keempat label sekaligus; terminal: kartu HANYA gambar WebP statis, bukan video | Kartu gambar statis dengan label yang berganti tiap 5 detik (stand-in, dinyatakan §11) + §11 | Tidak — §8A r2 Terverifikasi, durasi "tidak tercatat"; 5 detik/label adalah stand-in, bukan nilai terukur |
| 3 | Homepage | Kartu Baz (§8A r3) | Lettering "baz" di satu capture, frame gelap polos dengan bentuk lilac di capture berikutnya; terminal: kartu HANYA gambar WebP statis, bukan video | Kartu gambar statis yang berganti antara lettering "baz" dan frame gelap dengan bentuk lilac tiap 5 detik (stand-in, dinyatakan §11) + §11 | Tidak — §8A r3 Terverifikasi, durasi "tidak tercatat"; 5 detik/label adalah stand-in, bukan nilai terukur |
| 4 | Homepage | Strip logo klien (§8A r4) | Satu set logo di capture pertama, set bergeser di capture belakangan, tapi posisi scroll juga berbeda; terminal: 36 logo statis, tanpa mekanisme gerak otonom | Strip statis 36 logo tanpa gerak otonom + §11 | Tidak — §8A r4 BELUM (demote parent, terkonfirmasi terminal) |
| 5 | Homepage | Reveal heading hero (§8A r5) | Baris kedua terpotong setengah di load 1, lengkap di load 2 — beda antar load | Heading lengkap tanpa animasi reveal + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Header floating pill (§8A r6) | Datar di atas, menjadi pill mengambang saat scroll; tanpa gerak tertangkap saat diam | Header menjadi floating pill saat scroll dengan transisi halus 0,45 detik (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Hover "Start a project" (§8A r7) | Outline pink menjadi solid pink dengan teks hitam; instant fill swap | Hover mengubah outline pink menjadi solid pink dengan transisi halus 0,12 detik (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r7 BELUM |
| 8 | Homepage | Hover kartu CloudZone (§8A r8) | Tidak ada perubahan khusus hover; hanya video kartu yang terus memutar | Dibangun tanpa efek hover khusus + §11 | Tidak — §8A r8 BELUM |
| 9 | /work/mave | Video hero Mave (§8A r9) | Posisi kuda berbeda antara kunjungan pertama dan reload — beda antar load | Kuda di satu posisi tetap; heading ditumpuk area video apa adanya + §11 | Tidak — §8A r9 BELUM |
| 10 | Homepage | Overflow horizontal | Scrollbar horizontal terlihat di bawah viewport pada capture grid karya; halaman overflow horizontal | Grid dibangun dengan lebar melampaui tepi (overflow horizontal dipertahankan) + §11 | Tidak — perilaku asli |
| 11 | /work/mave | Heading ditumpuk video | Video hero menumpuk heading: "Moving at the [video] pace of change" | Heading ditumpuk area video apa adanya + §11 | Tidak — perilaku asli |
| 12 | Homepage | Pop-up cookie | Pop-up kecil kanan-bawah "We have cookies. Want some?" dengan "Yes" dan "Nope"; menutupi sebagian kartu saat scroll | TIDAK dibangun; teks hanya dicatat di §12 spesifikasi/prompt | Tidak — banner cookie tidak pernah dibangun |
| 13 | Homepage | Badge di atas kartu karya | Tidak pernah legibel di screenshot mana pun (terpotong di atas kartu) | Tidak dikutip, tidak dibangun + §11 | Tidak — tidak teramati |
| 14 | Homepage | Baris copyright footer | Tidak terlihat di screenshot (di bawah wordmark terpotong) | Tidak dikutip, tidak dibangun + §11 | Tidak — tidak teramati |
| 15 | Homepage | Teks terpotong | "Beauty influen…", "and pri…", "REACH O…", "RVICES ↗", "We are a team of creators who bring", "strat…" terpotong di tepi screenshot | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu dig.ai dan Baz (§8A r2–r3, Terverifikasi): perubahan label teramati nyata, tapi terminal membuktikan keduanya gambar WebP statis tanpa video dan tanpa mekanisme gerak — mekanisme asli tidak teridentifikasi, durasi "tidak tercatat". Build memakai stand-in siklus ganti label **5 detik per label**, dinyatakan nilainya di §11 spesifikasi, prompt, dan laporan-beda ini.
- Strip logo (§8A r4, BELUM — demote parent): 36 logo statis tanpa mekanisme gerak otonom — dibangun strip statis tanpa gerak + §11.
- Reveal heading hero (§8A r5, BELUM) dan video hero Mave (§8A r9, BELUM): beda antar load — dibangun state akhir/statis + §11.
- Header pill (§8A r6, BELUM) dan hover "Start a project" (§8A r7, BELUM): nilai terminal-only 0,45 detik dan 0,12 detik dipakai di build sebagai transisi halus tanpa klaim §8A; §8A tetap "tidak tercatat" + §11.
- Hover kartu CloudZone (§8A r8, BELUM): tanpa perubahan khusus hover — dibangun tanpa efek hover + §11.
- Pop-up cookie "We have cookies. Want some?" — tidak pernah dibangun; teks hanya di §12 + §11.
- Badge di atas kartu karya dan baris copyright footer — tidak teramati; tidak dikutip, tidak dibangun + §11.
- Video showreel hero (r1): hanya total 27,167 detik yang terukur; pembagian waktu per frame di dalam loop bukan nilai terukur + §11.
