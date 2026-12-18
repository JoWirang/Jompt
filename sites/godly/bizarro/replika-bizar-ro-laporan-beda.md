# Laporan Beda — Elena Vance Nine (gabungan No. 387)

Perbandingan antara situs asli (laporan inspeksi batch 38 + addendum observasi ulang Env 2 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar | Layar hitam penuh di Env 1 maupun Env 2 (Elena Vance Nine tidak tersedia di kedua environment) | Sama — layar hitam penuh | Tidak |
| 2 | Homepage | Logo | "Elena Vance Nine" kiri atas, sangat samar (Env 1 dan Env 2) | Sama, kiri atas | Tidak |
| 3 | Homepage | Kanan atas | Env 1: menu "Projects" / "Info" / "About" (samar). Env 2: "Download for Mac, Windows and Linux. hello@elenavancenine.example", tanpa menu terlihat | Build memakai yang terlihat di Env 2: "Download for Mac, Windows and Linux. hello@elenavancenine.example" (tautan Mac / Windows / Linux / hello@elenavancenine.example); menu "Projects" / "Info" / "About" Env 1 dicatat di §12 spesifikasi sebagai kontradiksi antar environment, tidak dibangun sebagai menu | Tidak — kontradiksi dicatat kedua-duanya di §12 |
| 4 | Homepage | Tengah layar | "This experience needs WebGPU." | Sama, verbatim, huruf serif, di tengah layar | Tidak |
| 5 | Homepage | Kiri bawah | Env 1: hanya "Elena Vance Nine is a Creative Elena Vance Nine." Env 2: tiga baris — "Elena Vance Nine is a Creative Elena Vance Nine." / "His work includes Apple, Airbnb, Active Theory," / "National Design Studio, UNIT9 and independent studios." | Sama dengan Env 2 (tiga baris, verbatim); baris Env 1 adalah baris pertama yang sama | Tidak |
| 6 | Homepage | Kanan bawah | Empat titik kecil "...." (tombol suara, tanpa label terlihat; label "Turn sound on" hanya di kode halaman) | Sama, "...." tanpa label; tombol tidak berfungsi, tanpa audio | Tidak |
| 7 | Homepage | Daftar 60 proyek | Ada di struktur halaman, TIDAK terlihat di layar, tidak dapat diklik (tertutup kanvas) | Tidak dibangun sama sekali — hanya §12 spesifikasi | Tidak — page-data-only, bukan menu terlihat |
| 8 | Homepage | Ejaan klien | Di kode halaman "ActiveTheory" / "NationalDesignStudio" (tanpa spasi); di layar "Active Theory" / "National Design Studio" (dengan spasi) | Build memakai ejaan layar (dengan spasi) | Tidak — kedua ejaan dicatat di §12 |
| 9 | Homepage | Fade-in load | Dua keadaan teramati: sangat redup → terang penuh (gerakan antara tidak tertangkap); CSS: `.chrome { transition: opacity 1.2s .6s }` | Fade-in opacity 1.2s, delay 0.6s, dari sangat redup ke terang penuh; easing memakai bawaan (ease) karena tidak tertulis eksplisit di CSS | Tidak — §8A #1 tetap BELUM TERAMATI (gerakan antara tidak tertangkap di observasi) |
| 10 | Homepage | Hover tautan | Env 1: hover tautan menu "covered" (tertutup kanvas). Env 2: garis bawah putih tipis muncul "instan"; CSS: `.link:after` scaleX 0→1 dalam 600ms, cubic-bezier(.19,1,.22,1) | Garis bawah tumbuh via scaleX 600ms, cubic-bezier(.19,1,.22,1) | Tidak — §8A #2 tetap BELUM TERAMATI (observasi menyebut "instan"); kontradiksi Env 1 vs Env 2 dicatat di §12 |
| 11 | Homepage | Hover logo + tombol suara | Tanpa perubahan terlihat | Tanpa perubahan di build | Tidak |
| 12 | Homepage | Scroll | Halaman tidak bergeser, tidak ada konten baru | Halaman tidak bergeser (`overflow: hidden`) | Tidak |
| 13 | Homepage | Animasi otomatis | Tidak ada animasi otomatis/loop/gerakan kanvas/video/indikator loading | Tidak ada di build | Tidak |
| 14 | Elena Vance Nine Toys | Halaman kedua | "Elena Vance Nine is not available in this browser." (tengah layar); Env 2 juga: logo "Elena Vance Nine" tengah atas, tombol "i" kanan atas, tombol "<" dan ">" bawah tengah | Tidak dibangun sebagai halaman terpisah — hanya §12 spesifikasi | Tidak — halaman kedua hanya §12 |
| 15 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Konten portofolio (daftar 60 proyek, galeri, gambar proyek): tidak pernah tampil di Env 1 maupun Env 2 karena Elena Vance Nine tidak tersedia di browser observasi — build adalah layar hitam seperti teramati; 60 tautan proyek hanya tercatat di §12 spesifikasi.
- Halaman kedua Elena Vance Nine Toys ("Elena Vance Nine is not available in this browser."): juga terblokir Elena Vance Nine — hanya §12, tidak dibangun sebagai halaman terpisah.
- Label "Turn sound on": hanya ada di kode halaman, tidak terlihat di layar — tombol suara di build hanya berupa empat titik "....", tanpa label dan tanpa audio.
- Animasi equalizer `bars` 0.9s dari CSS hanya berjalan saat tombol suara aktif (`[aria-pressed=true]`) — tombol tidak diklik di observasi, jadi tidak teramati, tidak diisi ke §8A #5, dan tidak dibangun.
- Menu "Projects" / "Info" / "About" yang terlihat samar di Env 1 tetapi tidak terlihat di Env 2: kontradiksi antar environment dicatat di §12 spesifikasi; build memakai tampilan Env 2 (baris unduhan/email di kanan atas) karena observasi ulang Env 2 yang paling lengkap.
- Easing fade-in load tidak tertulis eksplisit di CSS (transition ditulis `opacity 1.2s .6s` tanpa easing) — build memakai easing bawaan (ease); durasi §8A #1 tetap 1200ms dengan delay 600ms dari CSS, status tetap BELUM TERAMATI.
