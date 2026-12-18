# Laporan Beda — Reel & Sound Reel & Sound the Reel & Sound (gabungan No. 627)

Perbandingan antara situs asli (laporan inspeksi batch 86) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro layar penuh | Biru gelap + 12 label pill melayang + "Loud isn't the same as true...", lalu berganti ke hero (teramati saat reload) | Intro dibangun dengan nilai terukur: cloud 5.228s, open .968s, pop .22s, unit .58s masuk / .36s keluar; lalu berganti ke hero | Tidak — §8A Terverifikasi, nilai terukur; bukan stand-in |
| 2 | Homepage | Stories video layar penuh | Maju sendiri antar klip (phone di sink chat "Valentino", wanita di perpustakaan, klip gym); Escape tidak menutup | Tiga klip sebagai placeholder video; berpindah hanya via "Previous story" / "Next story" — TIDAK maju otomatis | Tidak — §8A Terverifikasi tapi "tidak tercatat"; tidak ada stand-in durasi auto-advance (§11) |
| 3 | Homepage | Section revealed with movement | Section revealed with movement saat masuk viewport | Section tampil langsung, tanpa animasi reveal | Tidak — §8A Terverifikasi, "tidak tercatat" |
| 4 | Homepage | Hover "Watch the film" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Hover "Today's challenge" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 6 | Homepage | Pill bawah fixed | Pill putih "Connect", "Reset", "Get support", "EN" tetap fixed bawah tengah | Pill dibangun fixed | Tidak — §8A BELUM |
| 7 | Homepage | Feedback pop-up 2× | Muncul 2× dengan pertanyaan berbeda; ditutup via Close, tidak dijawab | Tidak dibangun (§12 saja) | Tidak — §8A BELUM; pop-up tidak pernah dibangun |
| 8 | Homepage | Hero + H1 | "Reel & Sound the Reel & Sound up connection"; "Welcome", "A message from Reel & Sound USA", "Watch the film", "Today's challenge" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Inner Reel & Sound | "We all have Inner Reel & Sound that can get in the way of reaching out.", "Don't ask for help. Don't text first. Don't be too eager. Don't be cringe…" | Dibangun apa adanya, terpotong seperti aslinya | Tidak |
| 10 | Homepage | Daily Connection Challenge | "November 28", "Ask a family member what they were worried about at your age.", "SCRATCH TO REVEAL", "Done" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Connection Starter Pack | Kartu prompt, tab, "Save prompt", "Saved cards 0" | Dibangun apa adanya; "Saved cards 0" statis | Tidak |
| 12 | Homepage | Send it / Reset / Events / Go deeper / Get support | Teks §6 | Dibangun apa adanya; teks terpotong tetap terpotong | Tidak |
| 13 | Homepage | Powered by / Reel & Sound Advisory Board | 10 nama dikutip + "View more" | 10 nama dibangun; nama lain tidak dibangun | Tidak — nama lain §12 |
| 14 | Homepage | Join the movement / footer | Teks §6; "Securing inves…" terpotong | Dibangun apa adanya | Tidak |
| 15 | Homepage | Cookie card "Your privacy matters" | Card kecil kiri bawah; tidak diklik | Tidak dibangun (§12 saja) | Tidak — banner cookie tidak pernah dibangun |
| 16 | Homepage | Widget "Verify you are human" + "Verifying..." | Terlihat di footer / kanan bawah; tidak diklik | Tidak dibangun (§12 saja) | Tidak |
| 17 | Eksternal | Halaman kedua reelsound.example | "Members across sectors unite for a common goal" + sub-teks | Hanya didokumentasikan di §9; tidak dibangun | Tidak — halaman kedua eksternal hanya didokumentasikan |

## Yang tidak bisa direplika (dan kenapa)

- Intro (§8A baris 1, Terverifikasi): nilai terukur cloud 5.228s, open .968s, pop .22s, unit .58s masuk / .36s keluar dipakai langsung di build — bukan stand-in.
- Stories auto-advance (§8A baris 2, Terverifikasi, "tidak tercatat"): playback video tanpa durasi CSS — build TIDAK memajukan klip otomatis; tidak ada stand-in durasi. Perpindahan klip hanya via tombol Previous/Next.
- Reveal section (§8A baris 3, Terverifikasi, "tidak tercatat"): gerak teramati tapi tanpa durasi — build tampil langsung.
- Video/foto asli tidak bisa dipakai — build memakai placeholder berlabel ("Video placeholder — …" / "[GAMBAR] …").
- Halaman kedua eksternal tidak dibangun — hanya didokumentasikan.
- Cookie card, feedback pop-up, dan widget verifikasi tidak dibangun — teksnya hanya di §12.
