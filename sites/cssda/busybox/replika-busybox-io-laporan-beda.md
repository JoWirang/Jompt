# Laporan Beda — SyncHarbor Studio (gabungan No. 613)

Perbandingan antara situs asli (laporan inspeksi batch 83) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader persentase | Preloader hitam ke oranye terbakar/merah, kubus "B", crosshair, persentase "051%", "092%", "063%", "093%", "098%"; load pertama ~13 detik, reload ~28 detik macet dekat 98% | Preloader overlay hitam-oranye dengan kubus "B" dan persentase awal "051%", hilang saat halaman siap; waktu tunggu 13 detik / ~28 detik tidak direplika | Tidak — §8A BELUM; nilai "051%" dan waktu load dinyatakan di §11 spec dan di sini |
| 2 | Homepage | Scroll section fade-in | Section fade-in saat memasuki tampilan | Kartu section fade-in dengan opacity 0,7 detik cubic-bezier(.22,1,.36,1) | Tidak — §8A baris 2 TERPETAKAN, nilai fill |
| 3 | Solutions | Rows highlight satu-satu | Baris highlight satu demi satu (baris aktif terang, lainnya redup) | Baris aktif berganti saat scroll dengan opacity 0,6 detik cubic-bezier(.22,1,.36,1) | Tidak — §8A baris 3 TERPETAKAN, nilai fill |
| 4 | Process | Pinned maju langkah demi langkah | Section Process pinned, 5 langkah muncul satu demi satu saat scroll | Section Process sticky/pinned, langkah aktif berganti saat scroll (tanpa durasi yang diklaim) | Tidak — §8A Terverifikasi, "tidak tercatat"; terminal KANDIDAT (bukan pinned-scroll) |
| 5 | Process | Garis vertikal naik seperti bar chart | Garis vertikal pucat naik dari bawah layar seperti bar chart selama Process | Garis vertikal di hero yang memanjang dengan top/bottom 1,4 detik cubic-bezier(.65,0,.35,1) | Tidak — §8A baris 5 TERPETAKAN (dengan catatan elemen: sumbu vertikal hero, bukan grafik batang literal) |
| 6 | Nav | Hover Solutions | Kata bergaris bawah dan asterisk pindah, tampil "Solutions,*" | Hover Solutions: underline + asterisk pindah ke Solutions | Tidak — §8A BELUM |
| 7 | Nav | Hover Book a call | Lingkaran kursor di atas kata "call", underline tetap, asterisk kembali ke "Home" | Hover Book a call: kursor membesar di atas link, asterisk kembali ke "Home" | Tidak — §8A BELUM |
| 8 | Homepage | Custom cursor lingkaran | Lingkaran biru pucat/putih besar mengikuti pointer, menutupi teks di bawahnya | Lingkaran kursor mengikuti pointer dengan transform 0,35 detik cubic-bezier(.22,1,.36,1); membesar saat di atas link | Tidak — §8A baris 8 TERPETAKAN, nilai fill |
| 9 | Header | Header collapse ke hamburger | Header mengecil: logo kiri, hamburger tengah, "Book a call" kanan saat scroll | Header mengecil saat scroll (nav penuh tersembunyi, hamburger tampil) | Tidak — §8A BELUM |
| 10 | Homepage | Hero | Logo "SyncHarbor Studio®"; nav "Home*,", "Solutions,", "Process,", "Work,", "Book a call ↗"; label "Less Admin, More Closing"; H1 "Sales Automations / for busy law firms"; teks "Law firms are converting more clients and / reducing administrative workload with / automations and systems integrations."; "hello@syncharborstudio.example" | Dibangun apa adanya; helai oranye sebagai latar placeholder | Tidak |
| 11 | Homepage | The Problem + Solutions | Tiga kartu Problem verbatim (§7 spec); heading Solutions "One system. Doing / the selling for you." + lima baris verbatim | Dibangun apa adanya; kubus/diagram sebagai placeholder berlabel | Tidak |
| 12 | Homepage | What you actually get back | Background oranye/merah, heading "What you / actually get back", empat item verbatim | Dibangun apa adanya | Tidak |
| 13 | Homepage | What we actually build + CTA | "What we / actually build", empat item verbatim ("Built around you" expanded); CTA "Stop giving enquiries / away to competing law firms" + "Book a call* ↗" | Dibangun apa adanya; kubus bercahaya sebagai placeholder berlabel | Tidak |
| 14 | Homepage | Footer | "SyncHarbor Studio®", "Sales Automations / for busy law firms", "Book a call", Navigation Home*/Solutions*/Process*/Work*, Social Linkedin*/Clutch*/X*, Legal Privacy Policy*/Terms & Conditions*/Cookie Policy*, "© 2026 SyncHarbor Studio. All Rights Reserved.", "Back to top" | Dibangun verbatim dengan asterisk | Tidak |
| 15 | Semua | Halaman kedua | Tidak ada halaman kedua standalone; nav = anchor; "Book a call" eksternal HubSpot | Nav adalah anchor ke section yang sama; "Book a call" menaut ke URL HubSpot yang dicatat di §9/§11 (tidak dibangun isinya) | Tidak — §9/§11 |

## Yang tidak bisa direplika (dan kenapa)

- Preloader (§8A baris 1, BELUM): waktu tunggu asli 13 detik / ~28 detik tidak direplika sebagai waktu tunggu; build menampilkan persentase awal "051%" lalu hilang saat halaman siap (§11).
- Process pinned (§8A baris 4, Terverifikasi, "tidak tercatat"): tidak ada `position: sticky` / `pinned` di CSS terminal; build memakai section sticky yang maju langkah demi langkah tanpa durasi yang diklaim.
- Garis vertikal (§8A baris 5): elemen terpetakan adalah sumbu vertikal hero, bukan grafik batang literal — build memakai garis vertikal hero dengan nilai fill 1,4 detik.
- Isi link "Book a call" eksternal (HubSpot) dan halaman legal footer tidak dibuka — hanya didokumentasikan (§12).
- Kubus 3D, diagram, dan helai oranye adalah placeholder berlabel, bukan aset asli.
- Tidak ada cookie banner — tidak dibangun.
