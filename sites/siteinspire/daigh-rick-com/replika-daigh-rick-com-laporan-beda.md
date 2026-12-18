# Laporan Beda — Atelier Nord Nine (gabungan No. 1120)

Perbandingan antara situs asli (laporan inspeksi batch 184) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Huruf logo tersebar → "Atelier Nord Nine" (§8A r1) | Huruf tersebar di tengah pada frame pertama, lalu "Atelier Nord Nine" di atas; bagian intro/preloader dan awal film, tanpa frame antara | "Atelier Nord Nine" langsung di atas sebagai state akhir + §11 | Tidak — §8A r1 BELUM (intro/preloader) |
| 2 | Homepage | Film hero (§8A r2) | Film fullscreen diputar real-time; frame berubah dalam satu load (kolam/taman → rumput → hitam → rumah → bunga putih → pagar hijau → kolam → gerbang → hydrangea); durasi terukur 107,03 detik, loop + muted + autoplay; TIDAK ada scroll-scrub | SATU area video looping berlabel (bukan slideshow) dengan durasi loop 107,03 detik; video asli tidak disematkan (build single-file tanpa aset eksternal) + §11 | Tidak — §8A r2 Terverifikasi, durasi terisi |
| 3 | Homepage | Scroll: film maju + "WHERE BEAUTY GROWS" hilang + teks studio muncul (§8A r3) | Scroll memajukan frame dan teks studio; "WHERE BEAUTY GROWS" hilang setelah scroll pertama dan tidak kembali di Home | State setelah scroll pertama: teks studio tampil, "WHERE BEAUTY GROWS" disembunyikan + §11 | Tidak — §8A r3 BELUM (scroll-linked) |
| 4 | Homepage | Frame hitam awal load 2 | Film hero dimulai dari frame hitam pada load 2 | Area film menampilkan frame pertama load 1 (kolam/taman) + §11 | Tidak — frame awal berbeda antar load |
| 5 | Homepage | Menu overlay (§8A r4) | Menu terbuka di kiri saat hover "Menu", film di belakang meredup; muncul instan tanpa frame slide/fade | Menu overlay terbuka/tertutup sebagai instant swap + §11 | Tidak — §8A r4 BELUM |
| 6 | Homepage | Hover "PLAY FILM ▶" (§8A r5) | Tidak ada perubahan terlihat pada teksnya; hanya frame film di belakang berubah karena film terus diputar | Teks yang sama tanpa perubahan hover + §11 | Tidak — §8A r5 BELUM |
| 7 | /portfolio/ | Gambar Portfolio (§8A r6) | Gambar muncul setelah jeda 6 detik pada kunjungan pertama; tidak muncul pada reload akhir (timed out) | Area gambar Portfolio yang muncul setelah jeda + §11 | Tidak — §8A r6 BELUM (loading) |
| 8 | Homepage | Scroll ke footer/seksi lain | Scroll tidak pernah mencapai footer atau seksi lain; hanya memajukan frame + teks studio | Tidak ada footer/seksi lain yang dibangun | Tidak — perilaku asli |
| 9 | Menu | "Studio", "Where Beauty Grows", "Contact", "Galerie Quillon" | Terlihat di daftar menu, tidak dibuka saat observasi | Tidak dibangun sebagai halaman | Tidak — tidak teramati isinya |
| 10 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Perangkaian huruf logo (§8A r1, BELUM): bagian intro/preloader dan awal film — dibangun "Atelier Nord Nine" langsung di atas sebagai state akhir + §11. Terminal-only: tiap huruf fade 0,4 detik, berurutan dalam 1,5 detik — TIDAK masuk §8A.
- Film hero (§8A r2, Terverifikasi): video asli tidak disematkan — dibangun sebagai SATU area video looping berlabel dengan durasi 107,03 detik, bukan slideshow + §11. Durasi terukur ffprobe: `anf_brand_film_v3_for_web_compressed.mp4`, 107,03 detik, loop + muted + autoplay; TIDAK ada scroll-scrub (film maju karena diputar real-time).
- Scroll (§8A r3, BELUM): scroll-linked — dibangun state setelah scroll pertama (teks studio tampil, "WHERE BEAUTY GROWS" hilang) + §11. Terminal-only: headline opacity 800 ms + delay 380 ms — pemicu di kode adalah hover, bukan scroll; TIDAK masuk §8A.
- Menu overlay (§8A r4, BELUM): muncul instan tanpa frame gerak — dibangun overlay terbuka/tertutup instan + §11. Terminal-only: fadeIn 0,4 detik — TIDAK masuk §8A.
- Hover "PLAY FILM ▶" (§8A r5, BELUM): tidak ada perubahan terlihat — dibangun tanpa perubahan hover + §11. Terminal-only: opacity 600 ms — TIDAK masuk §8A.
- Gambar Portfolio (§8A r6, BELUM): perilaku loading — dibangun area gambar yang muncul setelah jeda; ketidakmunculan saat reload akhir dicatat di §11. Terminal-only: fade 600 ms — TIDAK masuk §8A.
- Frame hitam awal load 2 — dibangun frame pertama load 1 (kolam/taman) + §11.
- Halaman menu lain ("Studio", "Where Beauty Grows", "Contact", "Galerie Quillon") tidak dibuka saat observasi — tidak dibangun.
- Tidak ada stand-in berangka lain di build ini; §8A baris BELUM tetap "tidak tercatat".
- Tidak ada cookie banner, strip, atau modal di situs ini.
