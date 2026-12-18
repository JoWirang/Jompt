# Laporan Beda — Kestrel Studio

- **URL:** https://kestrelstudio.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-30-awwwards (laporan-inspeksi-batch-30.md) + replika-wearefred-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://kestrelstudio.example) sebagai satu viewport tetap: panel cookie/consent navy gelap (load pertama, menutupi ~27% kanan), header (logo bertangga hijau gelap + "Menu +"), hero ("An independent creative studio for branding, digital & placemaking." + body + "SCROLL" + "REAL ESTATE / BRANDING" + blob metalik iridescent + panel kanan showreel "[PLAY SHOWREEL - LOADS VIDEO]"), ikon gear cookie kecil (pojok kanan bawah), dan menu overlay (7 item + sosial + "CAREERS" + "LEGAL & POLICIES" + "KestrelZINE" + strip bawah hijau gelap).
- Build juga mereplika HALAMAN KEDUA "Work" (https://kestrelstudio.example) sebagai view terpisah dalam satu file: transisi layar hitam + logo bertangga ("K E / S T / R"), filter ("VIEW ALL" + 5 kategori), 20 proyek (serif besar + angka superscript merah gelap), foto "Featured Work preview" (placeholder deskriptif), "ARCHIVE" + kontrol chevron (atas abu-abu/disabled, bawah hitam).
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Panel cookie | Panel navy gelap menutupi ~27% kanan di load pertama; ditutup hanya dengan X (toggle tetap Off); setelah itu ikon gear kecil di pojok kanan bawah; di reload panel penuh tidak muncul lagi | Panel tampil saat load; X menutup panel dan menampilkan ikon gear; sessionStorage mengingat panel sudah ditutup sehingga di reload berikutnya dalam sesi yang sama hanya ikon gear yang tampil; tombol "Do Not Accept" / "Accept" / "Manage" dan toggle data-dead | Perilaku reload direplika apa adanya; tidak ada persetujuan cookie yang diberikan di build. |
| 2 | Blob metalik | Blob iridescent besar (ungu, biru, pink) berputar dan berubah bentuk perlahan; bentuk dan orientasi berbeda di setiap screenshot | Blob CSS (gradien radial ungu/biru/pink) dengan animasi putar dan morph (border-radius berubah) yang berjalan terus | Gerakan dipertahankan; bentuk pastinya adalah interpretasi CSS dari deskripsi visual. |
| 3 | Rotasi heading hero | Heading penuh "An independent creative studio for branding, digital & placemaking."; di reload tertangkap tengah transisi "An independent creative" / "studio for branding," + "1." di bawahnya; daftar lengkap kata yang diputar BELUM TERAMATI | Heading penuh ditampilkan sebagai keadaan awal; kata deskriptif ("branding," / "digital" / "placemaking.") berputar dengan counter "1." / "2." / "3." di bawahnya | Hanya tiga kata deskriptif yang muncul di heading teramati yang dipakai untuk rotasi — tidak ada kata baru yang dikarang. |
| 4 | Logo bertangga | Logo kotak bertangga hijau gelap; wordmark "Kestrel Studio" digambar dari bentuk bertangga itu | Glif bertangga CSS (tiga anak tangga hijau gelap) + teks "Kestrel Studio" di sampingnya sebagai wordmark | Bentuk tangga adalah interpretasi CSS dari deskripsi visual. |
| 5 | Menu overlay | Menu terbuka dengan transisi slide/panel; isi 7 item + sosial + "CAREERS" + "LEGAL & POLICIES" + "KestrelZINE" + strip bawah hijau gelap; warna latar overlay tidak tercatat di laporan | Overlay hitam (warna dominan situs) dengan transisi slide; strip bawah hijau gelap sesuai catatan; "Work 01" pindah ke view Work; item lain data-dead | Warna latar overlay adalah asumsi dari palet dominan situs (hitam) — dicatat di spek §12. |
| 6 | Transisi ke Work | Layar hitam penuh + logo bertangga beranimasi masuk ("K E / S T / R" bertumpuk) selama beberapa detik | Overlay hitam dengan huruf "W E" / "A R E" / "F" bertumpuk yang fade-in, lalu view Work tampil | Durasi transisi adalah implementasi, bukan durasi teramati ("beberapa detik" menurut laporan). |
| 7 | Foto "Featured Work preview" | Foto interior kantor (dinding teal gelap dengan gambar berbingkai, kursi kulit merah, tanaman besar, orang buram berjalan lewat) | Panel deskriptif ("[foto: interior kantor — dinding teal gelap dengan gambar berbingkai, kursi kulit merah, tanaman besar, orang buram berjalan lewat]") | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 8 | Thumbnail showreel | Thumbnail gradien hijau pucat dengan sudut merah gelap, caption "[PLAY SHOWREEL - LOADS VIDEO]" | Panel gradien hijau pucat dengan sudut merah gelap + caption yang sama; klik data-dead | Efek kliknya BELUM TERAMATI. |
| 9 | Heading "Work" | Ada di struktur halaman tapi TIDAK terlihat di screenshot viewport (data halaman saja) | TIDAK ada di build | Sesuai aturan: teks data-halaman saja masuk §12, bukan build. |
| 10 | Warna | Hitam ~73% kiri, panel abu pucat ~27% kanan, navy gelap (cookie), hijau gelap (logo + strip menu), merah gelap (superscript), ungu/biru/pink (blob), putih (halaman Work) | Nama warna CSS deskriptif saja (black, white, lightgrey, darkgreen, darkred, navy, purple, blue, pink, teal, dimgrey, grey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | Tidak ada harga di mana pun | Tidak ada harga di build | — |
| 12 | Judul tab | Homepage "Kestrel Studio Brand Studio UK \| Kestrel Studio"; halaman Work "Real Estate Branding Work \| Projects \| Kestrel Studio" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |
| 13 | Scroll homepage | Satu viewport tetap, scroll tidak menggerakkan apa pun | View homepage memakai overflow hidden (tidak bisa di-scroll); view Work bisa di-scroll untuk daftar 20 proyek | Perilaku scroll homepage dipertahankan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA heading "Work" di view Work — hanya data halaman, tidak terlihat di viewport (spek §12).
- TIDAK ADA halaman "Studio", "Services", "CGI", "KestrelHUG", "Thoughts", "Contact" — tidak dibuka saat observasi (hanya label menunya; link-nya data-dead).
- TIDAK ADA efek klik "Do Not Accept" / "Accept" / "Manage" / toggle cookie / ikon gear / "[PLAY SHOWREEL - LOADS VIDEO]" / "SCROLL" / filter Work / nama proyek Work / "ARCHIVE" / chevron — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA daftar lengkap kata rotasi heading hero — hanya tiga kata deskriptif dari heading teramati yang dipakai.
- TIDAK ADA isi halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
