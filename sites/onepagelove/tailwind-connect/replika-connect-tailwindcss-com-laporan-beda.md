# Laporan Beda — Beacon Labs 736 (gabungan No. 900)

Perbandingan antara situs asli (laporan inspeksi batch 140) dan build replika di `index.html`. Situs FULL, §8A 1/3.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero fade-in | Fade-in dari hitam ke terang penuh saat load; tertangkap mid-transition (load 1 hitam penuh, load 2 redup/samar) | Dibangun sebagai animasi fade-in CSS asli saat load dengan nilai terukur: intro + wordmark 3 detik delay 1 detik; overlay beam 3 detik delay 0,75 detik; aurora 5 detik delay 1 detik easeOut; tiket/backdrop 1,5 detik easeInOut; latar body hitam | Tidak — §8A r1 Terverifikasi, fill terminal |
| 2 | Homepage | Wordmark | "Beacon Labs 736" huruf kecil sangat besar (SVG) | Dirender sebagai teks "Beacon Labs 736" besar tebal huruf kecil | Tidak — aproksimasi media, dicatat di §11 |
| 3 | Homepage | Kartu tiket | Kartu putih di atas, hitam di bawah; "Loomworks Hall", "12 Mill Lane S", "In-person", "150 guests", teks ajakan, barcode; STATIS (sudut identik saat hover) | Dibangun STATIS, tanpa tilt/mouse-follow; barcode sebagai placeholder berlabel di bagian bawah hitam | Tidak — §8A r2 BELUM |
| 4 | Homepage | Pill sold out | "Beacon Labs 736 is sold out" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Intro | "Beacon Labs 736" / "Be a part of the first official Beacon Labs 736 CSS event." + 2 paragraf | Dibangun apa adanya | Tidak |
| 6 | Homepage | Event details | Location / Date and time / Admission dengan nilai verbatim | Dibangun apa adanya | Tidak |
| 7 | Homepage | Schedule | 3 item timeline dengan waktu, judul, deskripsi verbatim | Dibangun apa adanya | Tidak |
| 8 | Homepage | FAQS | 5 tanya-jawab verbatim, termasuk "hello@beaconlabs736.example" | Dibangun apa adanya; email bergaris bawah hanya saat hover (instant, tanpa transition) | Tidak — §8A r3 BELUM |
| 9 | Homepage | Link hotel | "The Linen Rooms", "Halden Hotel" bergaris bawah secara default | Dibangun bergaris bawah secara default | Tidak |
| 10 | Homepage | Latar aurora + peta samar | Aurora ungu/cyan dengan peta samar di belakang hero | Blok dekoratif warna bernama umum (aproksimasi); tanpa peta detail | Tidak — aproksimasi warna bernama, bukan hex |
| 11 | — | Halaman kedua | loomworkshall.example/venues/ (EKSTERNAL, tab baru) | TIDAK dibangun; hanya didokumentasikan di §9 spec | Tidak |
| 12 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 13 | — | Footer/navigasi | Tidak ada | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Wordmark SVG (§11): aslinya SVG — build merender sebagai teks besar (aproksimasi media).
- Latar aurora + peta samar: dibangun sebagai blok dekoratif warna bernama umum (aproksimasi); peta samar tidak digambar detail.
- Kartu tiket (§8A baris 2, BELUM): dibangun STATIS — nilai kode tilt (transitionSpeed 500, tilt maks 5°) hanya terminal-only, tidak teramati, tidak dibangun.
- Underline hover email (§8A baris 3, BELUM): instant swap — build tanpa transition.
- Halaman kedua loomworkshall.example: EKSTERNAL — didokumentasikan saja, tidak dibangun.
- Final reload mengembalikan posisi scroll tengah halaman — perilaku browser, bukan bagian halaman; tidak direplika.
- Tidak ada stand-in berdurasi di build — semua angka waktu animasi load adalah nilai terukur (fill §8A baris 1).
- Nilai terminal lain (loop orbs 6 detik, garis scan barcode 3,35 detik, garis glow 5 detik, hover glow 0,5 detik, beam-fade 10 detik, spin 1 detik) — terminal-only, elemennya tidak teramati sebagai baris §8A / tidak dipakai di homepage; tidak dibangun.
