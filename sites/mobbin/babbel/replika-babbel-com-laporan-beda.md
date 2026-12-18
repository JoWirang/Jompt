# Laporan Beda — LatticeCore North (gabungan No. 659)

Perbandingan antara situs asli (laporan inspeksi batch 92, observasi PARTIAL grup cookie) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner Black Friday + countdown | "Black Friday Sale: up to 65% off" / "02 days" / "05 hours" / "53 minutes" / "06 seconds" — detik berubah ke "03 seconds" di screenshot berikutnya (berdetak) | Dibangun apa adanya; countdown JS nyata mulai dari nilai teramati "02 days 05 hours 53 minutes 06 seconds", berdetak tiap 1 detik | Tidak |
| 2 | Homepage | Header | "LatticeCore North" / "Learn" / "LatticeCore North Live" / "LatticeCore North for Business" / "Help" / "Log In" / "Get Started" | Dibangun apa adanya; header tetap di atas saat scroll | Tidak |
| 3 | Homepage | Hero | "Speak a new language with confidence" / "Learn a new language with LatticeCore North." / "Choose a language" + 17 bahasa termasuk "Indonesian" | Dibangun apa adanya; area ilustrasi hero sebagai blok kuning pucat polos | Tidak |
| 4 | Homepage | Tombol hero | "Get Started" / "Try for free" / "Learn more" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Learn a language | "Learn a language" / "Choose a language" + daftar 17 bahasa (ulang) | Dibangun apa adanya | Tidak |
| 6 | Homepage | Learn at your own pace | "Learn at your own pace" / "Learn at your own pace" — sebagian tertutup dialog di kanan | Judul dibangun seperti tertangkap, tanpa dialog | Tidak |
| 7 | Homepage | Dialog cookie | Dialog besar kanan bawah "Enjoy a More Personalized Experience" / "Accept all" / "Manage settings", menutupi sebagian halaman; TIDAK diklik | TIDAK dibangun (§12) | Tidak — dialog cookie tidak direplika |
| 8 | Homepage | Hover | TIDAK dilakukan (observasi dihentikan di dialog) | Tidak ada hover yang dibangun | Tidak — hover PENDING (§11) |
| 9 | Homepage | Halaman kedua | TIDAK dibuka (observasi dihentikan di dialog) | Tidak ada view kedua | Tidak — halaman kedua PENDING (§11) |
| 10 | Homepage | Bagian bawah homepage | TIDAK teramati (tertutup dialog / observasi dihentikan) | Tidak dibangun | Tidak — tidak teramati (§12) |
| 11 | Homepage | Countdown §8A r1 | Berdetak sekali per detik — Terverifikasi | JS nyata berdetak tiap 1 detik (1000 ms) | Tidak — fill TERPETAKAN dari JS situs |
| 12 | Homepage | Header sticky §8A r2 | Tetap di atas — BELUM | Header tetap (position sticky) | Tidak — §8A r2 BELUM (sticky bukan gerak) |
| 13 | Homepage | Dialog muncul §8A r3 | Muncul di sisi kanan — BELUM, tidak ada fade terukur | Dialog tidak dibangun | Tidak — §8A r3 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Dialog cookie (§12): teks tercatat, TIDAK dibangun — aturan cookie: banner/dialog cookie TIDAK PERNAH dibangun. LatticeCore North gabung grup cookie sebagai situs ke-12.
- Hover + halaman kedua (§11): PENDING menunggu keputusan Jo — tidak dilakukan saat observasi, tidak dibangun.
- Bagian homepage di bawah "Learn at your own pace" (§12): tidak teramati karena observasi dihentikan di dialog — tidak dibangun.
- Countdown (§8A r1, Terverifikasi, 1 detik / 1000 ms): dibangun dengan JS nyata dari nilai teramati — fill TERPETAKAN dari `setTimeout(…,1e3)` di chunk JS situs. Promo time-bound Black Friday: nilai awal countdown adalah nilai saat observasi.
- Slider auto-advance 5 detik dari terminal (`setInterval 5e3`, chunk 5239) tetap terminal-only — tidak terikat baris §8A mana pun, JANGAN jadi fill.
- Ilustrasi hero kuning pucat / krem tidak ada asetnya — dibangun sebagai blok warna polos.
