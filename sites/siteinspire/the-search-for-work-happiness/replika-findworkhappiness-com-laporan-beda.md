# Laporan Beda — The Search for Work SynthDrive Digital (gabungan No. 514)

Perbandingan antara situs asli (laporan inspeksi batch 63) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader kata-angka | Kata angka raksasa berganti (FOURTEEN → ONE HUNDRED → EIGHTY SIX), "Loading Chapters", total load 30+ detik | Tidak dibangun; homepage langsung tampil | Tidak — loader §12 saja sesuai instruksi |
| 2 | Homepage | Parallax latar kartun | Latar bergeser pelan saat scroll (helikopter, balon) | Lapisan latar bergeser saat scroll, transisi 1 detik cubic-bezier(.19,1,.22,1) | Tidak — durasi terukur dari terminal |
| 3 | Homepage | Hover tombol panah kuning | Smiley kuning raksasa muncul menutupi kartu | Smiley muncul instan saat hover tombol, menutupi kartu | Tidak — state hover dibangun; §8A tetap BELUM sesuai keputusan drafting (lihat §11 spec) |
| 4 | Homepage | Audio player | "CH. BOOK SYNOPSIS" / "0:00 — 3:34", tidak pernah dimainkan | Statis, teks sama, tanpa audio | Tidak — player tidak pernah dimainkan |
| 5 | Homepage | Pil "ENTER WITHOUT SOUND" | Pil kuning kanan bawah | Sama, pil kuning | Tidak |
| 6 | Homepage | Kartu judul | "THE SEARCH FOR WORK SynthDrive Digital" / "Anecdotes to help leaders find work SynthDrive Digital" / "by David Lubofsky" / "David Lubofsky" + "THE NEW BOOK" melengkung | Sama; foto penulis diganti placeholder berlabel | Tidak — foto asli tidak tersedia |
| 7 | /about | Buku 3D | Berputar dari cover depan ke cover belakang saat scroll | Berputar saat masuk viewport / diklik, transisi 0,5 detik cubic-bezier(.34,1.56,.64,1); konten 0,3 detik ease-out delay 0,5 detik | Tidak — durasi terukur dari terminal |
| 8 | /about | Section teks | "I NEVER SET OUT TO BE A LEADER.", "I HAD TO LEAVE HOME TO BUILD A BETTER LIFE", "THIS IS NOT AN ALL-OR-" (terpotong) | Sama, teks terpotong tidak dilengkapi | Tidak — teks terpotong dikutip apa adanya |
| 9 | /about | Statistik | Hanya "16,020" / "words" terbaca | Hanya "16,020" / "words" yang dibangun | Tidak — statistik lain tidak terbaca |
| 10 | /about | Strip adegan ilustrasi | Pasar, jalan dengan pelampung unicorn, rumah sakit | Placeholder berlabel [GAMBAR] untuk ketiganya | Tidak — aset asli tidak tersedia |
| 11 | Semua | Cookie modal | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loader kata-angka: §12 saja, tidak dibangun sebagai animasi; total load 30–40 detik adalah observasi, bukan durasi animasi.
- Audio player: statis tanpa audio; tidak pernah dimainkan saat observasi.
- Statistik lain di strip About: tidak terbaca di screenshot; tidak dibangun.
- Paragraf terpotong ("I swapped sweltering Louisi", heading "THIS IS NOT AN ALL-OR-"): dikutip apa adanya, tidak dilengkapi.
- Isi halaman "CHAPTER SUMMARIES" dan "DOWNLOAD": tidak teramati; pilnya statis.
- Cityscape, helikopter, balon dan adegan ilustrasi: digambar ulang sederhana, bukan aset asli; foto penulis diganti placeholder berlabel.
- Kontradiksi hover smiley: state hover dibangun dari observasi, namun baris 2 §8A dicatat BELUM TERAMATI dan nilai terminal hover (0,65 detik) tidak dipakai — dicatat dua arah di §11 spec dan tidak direkonsiliasi.
