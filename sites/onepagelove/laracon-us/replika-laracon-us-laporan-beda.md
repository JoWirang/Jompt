# Laporan Beda — Alder Systems 164 (gabungan No. 1150)

Perbandingan antara situs asli (laporan inspeksi batch 190) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Nama situs | Situs kini menyebut dirinya "Alder Systems 164", BUKAN "Alder Systems 164" (label daftar salah) | Dibangun dengan nama "Alder Systems 164" di judul tab dan teks; label "Alder Systems 164" dicatat di spesifikasi, tidak dipakai di build + §11 | Tidak — label daftar salah, dicatat, jangan "diperbaiki" |
| 2 | Homepage | Area video hero (§8A r1) | Hitam di load pertama dan kosong di load kedua, poster ("Alder Systems 164 25 US") baru muncul belakangan; tidak konsisten antar load | Dibangun sebagai area video hitam statis dengan poster "Alder Systems 164 25 US" + §11 | Tidak — §8A r1 BELUM; lebar video scroll-driven scrub, tanpa durasi tetap |
| 3 | Homepage | Video autoplay (§8A r2) | Video berubah dari state hitam/poster ke frame speaker yang sedang bermain; readout maju "0:20 / 4:02" → "0:30 / 4:02" dalam satu load | Area video statis dengan poster, judul "Alder Systems 164 US, the fl", caption "I created Laravel kind of for myself at", readout "0:20 / 4:02"; video TIDAK diputar + §11 | Tidak — §8A r2 Terverifikasi (video 242 detik / 4:02); tidak ada aset video eksternal di build |
| 4 | Homepage | Hover tombol (§8A r3) | Tidak ada perubahan yang terlihat di screenshot | Dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM; hover tanpa transition = instan |
| 5 | Homepage | Sticky header (§8A r4) | Bar header putih dengan "Alder Systems 164" dan "WATCH THE TALKS ↗" terlihat di atas section notify hitam; halaman bergerak ke footer | Header dibangun sticky di atas halaman + §11 | Tidak — §8A r4 BELUM; sticky header ganti class instan |
| 6 | Homepage | Hero | "Alder Systems 164" raksasa hitam memenuhi lebar dan terpotong di bawah viewport; "THE FLAGSHIP EVENT FOR WEB ARTISANS"; "CALLING ALL WEB ARTISANS. COME READY TO LEVEL UP, LEAVE READY TO SHIP." | Dibangun verbatim; "Alder Systems 164" raksasa terpotong di bawah viewport + §11 | Tidak |
| 7 | Homepage | Section notify | "LOOKING AHEAD" / "GET NOTIFIED WHEN Alder Systems 164 2027 GOES LIVE" / "BE THE FIRST TO HEAR ABOUT TICKET SALES, THE CALL FOR SPEAKERS, AND EVERYTHING ELSE WE'VE GOT PLANNED." / "FIRST NAME" / "COMPANY EMAIL*" / "By submitting this form, you agree to our terms. You can opt-out anytime." / "SUBMIT" | Dibangun verbatim; field input kosong, tombol "SUBMIT" data-dead + §11 | Tidak |
| 8 | Homepage | Footer | "Laravel" (wordmark merah) / "THE FLAGSHIP EVENT" / "FOR WEB ARTISANS" / "© Alder Systems 164 LARAVEL" / "ALL RIGHTS RESERVED" | Dibangun verbatim + §11 | Tidak |
| 9 | Playlist YouTube (eksternal) | Halaman kedua | "WATCH THE TALKS" membuka tab baru playlist "Alder Systems 164 US Alder Systems 164 – Boston, MA" ("by Laravel", "Playlist • 24 videos • 1,688 views", "Play all", 7 video terdaftar) | TIDAK dibangun; didokumentasi di §7.6 spesifikasi/prompt + §11 | Tidak — halaman kedua eksternal, dokumentasi saja |
| 10 | Homepage | Menu mobile 300 ms (terminal-only) | Terminal: `x-transition` enter/leave 300 ms slide | TIDAK dipakai di build desktop + §11 | Tidak — terminal-only, bukan baris §8A |
| 11 | Homepage | Animasi ping 1 detik (terminal-only) | Terminal: `.animate-ping` 1 detik ada di CSS tapi TIDAK dipakai di homepage | TIDAK dipakai di build + §11 | Tidak — class tidak dipakai di homepage |

## Yang tidak bisa direplika (dan kenapa)

- Video autoplay (r2, Terverifikasi): video 242 detik (4:02, YouTube embed `TerPvIv3M4g`, autoplay+mute+loop) — video TIDAK diputar di build karena tidak ada aset video eksternal; area video dibangun statis dengan poster, judul/caption terpotong, dan readout "0:20 / 4:02" + §11.
- Load area video (r1, BELUM): hitam/kosong antar load, poster muncul belakangan — dibangun satu state tetap (poster) + §11.
- Hover tombol (r3, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover; terminal mengonfirmasi hover tanpa transition = instan + §11.
- Sticky header (r4, BELUM): ganti class instan — header dibangun sticky tanpa animasi pergantian warna + §11.
- Halaman kedua = playlist YouTube EKSTERNAL — didokumentasi di §7.6, JANGAN dibangun + §11.
- Form "FIRST NAME" / "COMPANY EMAIL*": TIDAK diisi dan TIDAK disubmit — field kosong, tombol "SUBMIT" data-dead + §11.
- Nama situs: label daftar "Alder Systems 164" salah — build memakai "Alder Systems 164" seperti situs live + §11.
- Menu mobile 300 ms dan animasi ping 1 detik: terminal-only, tidak dipakai di build + §11.
