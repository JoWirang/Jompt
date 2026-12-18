# Laporan Beda — Meridian Studio 225 (replika vs situs asli)

- **URL:** https://meridianstudio225.example
- **JENIS SITUS:** Fotografi pernikahan / photography collective (galeri)
- **Tanggal observasi:** 29 Nov 2026 ~22:18 Makkah
- **Sumber:** laporan inspeksi DPS batch-183-dps-siteinspire (laporan-inspeksi-batch-183-dps.md) + replika-www-ausrineweddings-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Gallery sebagai view terpisah dalam file yang sama, dengan galeri auto-advance + countdown + counter)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Gallery | Foto galeri | Foto pernikahan asli (satu foto berlilin yang termuat; foto lain tidak termuat / layar hitam) | Kotak placeholder gelap dengan blok cahaya lilin hangat warna amber deskriptif — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu pucat, amber — bukan kode hex); font memakai keluarga generik serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Gallery | Auto-advance | Interval antar slide = data-timeout (tidak terbaca; default library 4 detik) | Interval 4 detik/slide dipakai sebagai STAND-IN — nilai ini adalah default library Cycle2, BUKAN nilai terukur situs (lihat §11 spec). §8A r4 tetap "interval antar slide tidak tercatat" | Baca data-timeout galeri dari situs asli bila memungkinkan | Medium |
| 4 | Gallery | Countdown | Countdown 3 → 2 → 1 lalu mentok di "1" (guard JS $i>0) | Direproduksi di build: countdown berdetak 1 detik sekali 3 → 2 → 1 lalu berhenti di "1", JANGAN reset ke 3 | — (sudah sama) | — |
| 5 | Gallery | Interstitial hitam | Auto-advance macet di interstitial hitam sekitar 15 detik; countdown mentok "1" sementara counter naik; navigasi dan counter sempat lenyap (i25–i26) | Direproduksi di build: setelah slide terakhir, interstitial hitam ~15 detik dengan countdown mentok "1" sementara counter terus naik; navigasi disembunyikan selama interstitial | Verifikasi durasi macet persis di situs asli | Low |
| 6 | Gallery | Kalimat intro | Kata "those" lebih redup, seperti di tengah fade (hanya satu screenshot; selesai atau tidak BELUM) | Kata "those" dirender lebih redup dari baris di atasnya; penyelesaian fade-nya BELUM (tidak dikarang selesai) | Tangkap fade intro sampai selesai di situs asli | Low |
| 7 | Gallery | Hover HOME | Navigasi dan counter hilang; layar hitam seluruhnya (penyebab tidak dapat dipastikan) | Hover "— HOME" di build tidak menghilangkan navigasi (penyebab BELUM — tidak direproduksi sebagai karangan) | Tetapkan penyebab hilangnya nav/counter di situs asli | Low |
| 8 | Semua | Semua | Homepage + Gallery sebagai halaman terpisah (URL berbeda) | Satu file index.html; Gallery sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Homepage | Badge reCAPTCHA | Badge reCAPTCHA kecil kanan-bawah tanpa teks terbaca | Badge ditampilkan sebagai kotak kecil tanpa teks (tanpa teks karangan) | — (sudah sama) | — |
| 10 | Gallery | Form kontak | Tidak ada teks form kontak di screenshot mana pun | Tidak ada form kontak di build (tidak dikarang) | Buka "INQUIRE" di situs asli dan kutip isi form | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Homepage: "GALLERY" kiri, "AUŠRINE" tengah, "INQUIRE" kanan di atas latar awan gelap.
- Gallery: "— HOME", "INQUIRE —", kalimat perkenalan "Meridian Studio 225 is an exclusive" / "photography collective, serving" / "those" dengan "those" lebih redup, counter "1 — 30".
- Countdown "CONTINUING IN: 3" → "CONTINUING IN: 1" berdetak tiap 1 detik (setInterval 1e3, mulai $i=3); indikator slide-up 1 detik cubic-bezier(1,0,0,1) — §8A r3 Terverifikasi, durasi terisi identik di spec dan prompt.
- Slide counter naik 1 → 7 → 10 → 14 → 16 → 19 (cycle-after tulis #current tiap ganti slide); transisi slide scrollVert 2 detik easeInOutExpo — §8A r4 Terverifikasi, durasi terisi identik di spec dan prompt; interval antar slide tetap "tidak tercatat".
- Klik "GALLERY" memuat slide 1 normal: foto pernikahan berlilin, "— HOME", "INQUIRE —", "1 — 30".
- Hover "INQUIRE": tidak ada perubahan tampak.
- Tidak ada banner cookie yang dibangun (tidak ada teks cookie/privacy yang terlihat di screenshot mana pun).
- Stand-in §11 hadir di spec, prompt, dan laporan-beda ini: (a) interval auto-advance 4 detik/slide = default library Cycle2, BUKAN nilai terukur situs; (b) countdown mentok di "1" (guard $i>0), build mereproduksi dan tidak reset ke 3.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Penyelesaian fade kalimat intro setelah kata "those".
- Penyebab navigasi dan counter hilang saat hover "HOME".
- Interval antar slide galeri yang sebenarnya (data-timeout tidak terbaca).
- Isi foto-foto galeri selain satu foto pernikahan berlilin (slide 1).
- Tujuan klik "INQUIRE" dan isi form kontak.
- Durasi / easing baris §8A selain r3 dan r4 (tidak tercatat).
- Tablet dan mobile: not verified.
