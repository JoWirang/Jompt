# Laporan Beda — Forma Studio Plus (gabungan No. 368)

Perbandingan antara situs asli (laporan inspeksi batch 34 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Layar penuh hitam pekat | Hitam pekat (named colour, tanpa kode hex) | Tidak |
| 2 | Homepage | Persegi entry | Satu persegi panjang horizontal bergaris tipis di tengah layar | Sama; persegi dengan outline tipis putih di tengah layar | Tidak |
| 3 | Homepage | Teks di dalam persegi | "Forma Studio Plus" di kiri di dalam persegi panjang | Sama, verbatim, di kiri di dalam persegi | Tidak |
| 4 | Homepage | Lingkaran | Lingkaran kecil di tengah persegi panjang; tidak terlihat bergerak atau berputar selama ~20 detik | Sama; lingkaran kecil statis di tengah persegi | Tidak |
| 5 | Homepage | Garis loading | Garis progres tipis di sepanjang tepi bawah persegi; tumbuh dari sekitar sepertiga lebar menjadi hampir selebar penuh setelah ~20 detik lalu berhenti | Sama; garis tipis di tepi bawah persegi, tumbuh lambat dari sekitar sepertiga ke hampir penuh lalu berhenti (simulasi JS — diungkap di §11; §8A tetap BELUM karena ini indikator loading, durasi tidak tercatat) | Tidak |
| 6 | Homepage | Teks di bawah gate | "By entering you agree to the use of cookies and third-party services." dengan teks sangat kecil | Sama, verbatim, teks sangat kecil di bawah persegi; direplika karena bagian dari layar gate itu sendiri, bukan banner yang menutupi konten | Tidak |
| 7 | Homepage | Tombol ENTER | Ada di page code sebagai tombol, tidak terlihat di layar; hover/klik berdasarkan referensi ditolak sebagai "covered" | Tidak ada tombol ENTER yang terlihat di build | Tidak |
| 8 | Homepage | Scroll | Halaman tidak bisa di-scroll; upaya scroll tidak mengubah apa pun | Satu layar tanpa scroll | Tidak |
| 9 | Semua | Cookie banner / pop-up / loader grafis | Tidak ada yang ditampilkan | Tidak ada di build | Tidak |
| 10 | Halaman kedua | Gate proyek | Entry gate hitam yang identik; hanya "Forma Studio Plus" yang terlihat | Build hanya menampilkan gate; halaman kedua tidak dibuka terpisah karena gate-nya identik | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Seluruh homepage di balik gate tidak pernah terlihat di browser — build adalah gate itu sendiri; tidak ada konten di balik gate yang direplika.
- Daftar 28 proyek (29 baris teks, satu judul duplikat) hanya ada di page code — hanya dicatat di §12 spec, tidak dibangun sebagai konten halaman.
- "PLAY PAUSE", "Back", "NEXT PROJECT", "More", "Next", "Prev" hanya ada di page code — tidak dibangun sebagai konten terlihat.
- Garis loading di build adalah simulasi JS (tumbuh lambat lalu berhenti di hampir penuh); durasi sebenarnya tidak tercatat dan garis itu adalah indikator loading, bukan animasi.
- Keyframes `progress`/`pulse`/`blink`/`blinkSubtle` dari CSS tidak direplika sebagai gerakan — durasi `progress`/`blinkSubtle` tidak ditemukan pasangannya dan `pulse` .8s tidak dapat dipetakan pasti ke lingkaran yang teramati statis.
