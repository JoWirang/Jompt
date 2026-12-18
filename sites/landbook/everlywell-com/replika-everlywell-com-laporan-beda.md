# Laporan Beda — Bramble & Oak Lab (gabungan No. 1050)

Perbandingan antara situs asli (laporan inspeksi batch 170) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline hero berputar (§8A r1) | Slide berubah antar screenshot satu load; transisi mid-fade tertangkap ("Feeling bloated?" ghosted). Durasi terukur terminal: keluar 520 ms, masuk 950 ms (slide-up + fade + blur). Interval antar slide: tidak tercatat | Dibangun berputar dengan durasi terukur (keluar 520 ms, masuk 950 ms) dan stand-in interval rotasi 4 detik per slide — nilai stand-in 4 detik dinyatakan di §11 spec, §11 prompt, dan laporan-beda ini; §8A tetap "tidak tercatat" untuk interval | Tidak — r1 Terverifikasi; interval stand-in dinyatakan |
| 2 | Homepage | Slide hero ke-4 "Feeling bloated?" (§8A r1) | Hanya tertangkap mid-transition dengan baris kedua tidak lengkap ("Order your own" / "test" buram) | Tidak dibangun sebagai slide; build hanya memutar 3 slide yang lengkap + §11 | Tidak — baris kedua tidak lengkap |
| 3 | Homepage | Hover "Gut health" (§8A r2) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hover "Hormones" (§8A r3) | Latar pill beige muda muncul di belakang "Hormones" | Dibangun tanpa efek hover (pill tidak dibangun sebagai animasi) | Tidak — §8A r3 BELUM (hover colour swap tanpa gerak) |
| 5 | Homepage | Harga "Most ordered" (§8A r4) | Placeholder loading (batang abu-abu) diganti "Price unavailable right now." | Dibangun dengan state akhir "Price unavailable right now." + §11 | Tidak — §8A r4 BELUM (loading state) |
| 6 | Homepage | Video Bramble & Oak Lab 360 (§8A r5) | Tombol "Pause video" terlihat; tidak ada perubahan frame yang tertangkap | Dibangun sebagai placeholder video statis dengan label, bukan video yang diputar + §11 | Tidak — §8A r5 BELUM |
| 7 | Homepage | Carousel ulasan (§8A r6) | Tombol "Pause the reviews" terlihat; tidak ada perubahan slide yang tertangkap | Ulasan dibangun sebagai daftar statis + §11 | Tidak — §8A r6 BELUM |
| 8 | Homepage | Harga kartu | Hampir semua kartu "Price unavailable right now." (bukan harga); hanya Bramble & Oak Lab 360 "$399/year" dan "$399/yr" | Ditulis persis begitu; "$399/year" / "$399/yr" hanya di kartu/bagian Bramble & Oak Lab 360 + §11 | Tidak |
| 9 | Homepage | Gambar produk "Most ordered" | 4 gambar produk gagal dimuat di satu posisi scroll (kartu tampil sebagai panel krem kosong) | Keempat kartu bawah (Visby, Bramble & Oak Lab 360, Ferritin, ApoB) dibangun sebagai placeholder gambar dengan label gagal dimuat + §11 | Tidak — gambar asli gagal dimuat di observasi |
| 10 | Homepage | Strip cookie hijau-bawah | Strip non-covering di bawah setiap screenshot; menutupi baris bawah tiap section; teks di §12 | TIDAK dibangun; teksnya hanya di §12 spec/prompt | Tidak — banner cookie tidak pernah dibangun |
| 11 | /products/hormone-health/ | Halaman kedua Hormones | "Hormone tests" / "Check the hormones behind energy, mood, sleep, cycles, and sex drive." / "Shop all 33 tests" / "Hormone tests for women and men" / "Two clear first steps, each with the tests to begin with." | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Interval rotasi hero (§8A r1, Terverifikasi): tidak tercatat di terminal — build memakai stand-in 4 detik per slide, dinyatakan di §11 spec, §11 prompt, dan laporan-beda ini; §8A tetap "tidak tercatat" untuk interval.
- Slide hero ke-4 ("Feeling bloated?"): baris kedua tidak lengkap (mid-transition) — tidak dibangun sebagai slide + §11.
- Video Bramble & Oak Lab 360 (§8A r5, BELUM): tidak ada frame change yang tertangkap — dibangun placeholder video statis + §11.
- Carousel ulasan (§8A r6, BELUM): tidak ada slide change yang tertangkap — dibangun daftar statis + §11.
- Harga "Most ordered" (§8A r4, BELUM): loading state — dibangun state akhir "Price unavailable right now." + §11.
- 4 gambar produk gagal dimuat: dibangun sebagai placeholder dengan label gagal dimuat + §11.
- Strip cookie: teks hanya di §12; TIDAK dibangun.
- Teks di bawah strip cookie (baris bawah tiap section, termasuk bagian bawah footer): tertutup strip di semua screenshot; tidak dikarang.
