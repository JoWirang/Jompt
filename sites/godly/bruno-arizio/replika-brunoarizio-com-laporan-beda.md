# Laporan Beda — Studio—BA / Julian Weber 47 (gabungan No. 355)

Perbandingan antara situs asli (laporan inspeksi batch 31 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader | Load pertama: halaman pucat yang sepenuhnya kosong; reload: logo hitam kecil muncul di tengah (dua lingkaran hitam yang tumpang tindih dengan celah putih kecil berbentuk lensa); klik logo menampilkan konten homepage | Sama: layar loader kosong dengan logo dua lingkaran hitam di tengah; klik logo menampilkan konten homepage seketika, tanpa slide atau fade | Tidak |
| 2 | Homepage | Header | Header tetap: kiri "Julian Weber 47", tengah "Selected Works" dan "General Info", kanan "● CET 04:11 PM" (maju ke 04:12 PM selama kunjungan) | Sama, verbatim; jam ditulis sebagai teks statis "● CET 04:11 PM", tidak berdetak | Tidak — jam adalah angka statis, bukan animasi |
| 3 | Homepage | Intro | "Julian Weber 47 is a globally recognized designer and creative director based in the Netherlands, working at the intersection of design, art and photography. His body of work is permeated by a strong emphasis on visual rhythm, space and tension in attempt to create for the senses beyond the immediate perception." "For inquiries:" "hello@julianweber47.example" | Sama, verbatim | Tidak |
| 4 | Homepage | Rel thumbnail | Rel kiri sempit, thumbnail kecil ditumpuk vertikal dengan label sangat samar; hanya "Van Moof / S5 and A5 Launch" jelas terbaca hitam; persegi panjang hitam besar di tengah-kanan tetap hitam | Sama: thumbnail blok placeholder netral dengan label abu-abu sangat pucat, "Van Moof S5 and A5 Launch" hitam; persegi panjang hitam besar tetap hitam | Tidak — thumbnail diganti blok placeholder netral |
| 5 | Homepage | Hover thumbnail | Hover dua kali tidak menghasilkan perubahan terlihat | Hover thumbnail tidak mengubah apa pun di build | Tidak |
| 6 | Halaman Info | Isi | Bio penuh, "Talks, Interviews, & Publications", "Recent Work", "Fields of Practice", "Awards & Recognition" (termasuk "2x FWAWWWARDS"), "Further Information", "© 2024 Julian Weber 47", "E-mail" "," "Instagram" "," "X" "," "Linkedin" "," "Are.na" "," "Savee" "," "Behance", "Development by" "Jason Bradley"; logo dua lingkaran hitam besar di kiri bawah | Sama, verbatim, sebagai tampilan kedua di file yang sama (klik "General Info" menampilkannya); teks tampil statis seluruhnya | Tidak |
| 7 | Halaman Info | Scroll | Section-section bawah menjadi teks hitam yang terbaca hanya setelah scroll ke bawah — kemunculan saat scroll, tanpa fade atau slide | Teks tampil statis seluruhnya, tanpa reveal saat scroll | Tidak — kemunculan saat scroll, tanpa gerakan yang teramati |
| 8 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Thumbnail dan persegi panjang hitam: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build; video/preview persegi panjang hitam tidak pernah diputar atau muncul di browser.
- Nilai CSS reveal/clip-path 1000ms: browser tidak melihat gerakan reveal apa pun, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL dan tidak direplika sebagai animasi di build.
- Jam header adalah angka statis yang berubah per menit, bukan animasi — di build ditulis sebagai teks statis "● CET 04:11 PM", tidak berdetak.
- CSS lengkap situs tidak terambil dari homepage (hanya blok `<style>` kritis + Typekit) — nilai di luar blok itu tidak tercatat.
