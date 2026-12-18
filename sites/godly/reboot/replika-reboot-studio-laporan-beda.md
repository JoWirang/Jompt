# Laporan Beda — OpenDesk Learn Co (gabungan No. 333)

Perbandingan antara situs asli (laporan inspeksi batch 27 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Latar putih polos, satu kolom rata tengah | Latar putih polos, satu kolom rata tengah | Tidak |
| 2 | Homepage | Kalimat pembuka | "We build world-class marketing sites for software startups." dalam teks sangat besar | Sama, verbatim, dengan reveal kata per kata mengikuti scroll | Tidak |
| 3 | Homepage | Logo Framer inline | Kotak membulat biru terang (logo Framer) inline di kalimat pembuka; dua gambar logo kecil gagal termuat/decode di lingkungan ini | Dua kotak biru terang kosong inline di kalimat pembuka sebagai placeholder | Tidak — posisi inline persis tidak tercatat di laporan; placeholder dipakai seperti terlihat, tanpa gambar yang dikarang |
| 4 | Homepage | Caption gambar | "album cover album cover album cover Framer" dalam teks kecil yang berulang | Sama, verbatim | Tidak |
| 5 | Homepage | Baris gambar tim | Enam gambar persegi kecil "album cover" dengan tiga nama tim | Enam kotak abu-abu netral sebagai placeholder gambar | Tidak — foto asli tidak direplika |
| 6 | Homepage | Nama tim | "Weareatight-knitteam" / "Ivan\|Design Director" / "Toni\|Sr. Software Engineer" / "Adri\|Design Engineer" / "with8+yearsofexperiencehelpingfoundersshowcasehowgoodtheirproductsreallyare." (semua tanpa spasi seperti ter-render) | Sama, verbatim, tanpa spasi | Tidak |
| 7 | Homepage | Area video | Persegi panjang putih membulat, menampilkan "Unable to play media.", tidak terputar | Persegi panjang putih membulat dengan teks "Unable to play media." | Tidak |
| 8 | Homepage | Daftar disiplin | "Buildinggreatsitesinvolvesmanydisciplines." / "Design." / "Engineering." / "Branding." / "Copywriting" / "." / "Video." / "3D" / "." / "Interaction." | Sama, verbatim, satu per baris; "Engineering." hitam dengan titik teal saat terungkap | Tidak |
| 9 | Homepage | Reveal kata per kata | Kata-kata abu-abu muda pucat berubah hitam satu per satu mengikuti scroll; "Video." tertangkap separuh hitam separuh abu-abu di tengah transisi | Kata berubah hitam saat dicapai scroll (ambang 80% viewport); tidak ada keadaan "separuh hitam" karena tiap kata berubah utuh | Tidak — keadaan transisi sesaat tidak dapat direplika sebagai keadaan tetap |
| 10 | Homepage | Pernyataan penutup | "Pullingeverythingtogethercomesattheexpenseofyourproduct.Yourteamshouldneverstopshipping.That'swherew" (terpotong persis di situ) / "Wedesignandbuildtheperfectsiteforyourproduct." / "Wemovefast,whileensuringthehighestlevelofcraft,attentiontodetailandperformance." / "Projectsstartat8weeks." / "Yourproductdeservesabettersite." | Sama, verbatim, terpotong persis di "That'swherew" | Tidak |
| 11 | Homepage | Ikon inline | Lingkaran hijau "100"; kalender tumpang tindih "DEC" (tegak) dan "NOV" (miring); ikon jendela browser putih kecil — semua statis | Lingkaran hijau "100", tab merah "DEC"/"NOV" tumpang tindih, ikon jendela browser — ditampilkan sebagai satu baris ikon di antara pernyataan penutup | Tidak — posisi inline persis di dalam kalimat tidak tercatat di laporan; ikonnya sendiri direplika seperti terlihat |
| 12 | Homepage | Pil mengambang | Pil hitam "See work +" tetap di tengah bawah viewport saat scroll | Pil hitam "See work +" tetap (fixed) di tengah bawah | Tidak |
| 13 | Homepage | "Book a call" | Tautan bergaris bawah di section penutup; hover 2x tanpa perubahan terlihat | Tautan bergaris bawah, data-dead; tanpa efek hover | Tidak |
| 14 | Homepage | Pil atas | "Hiring · Web Designer" | Sama, verbatim | Tidak |
| 15 | Footer | Teks footer | "Designed in Barcelona" / "for a global audience." / "Drop us a line at" / "hello@opendesklearnco.example" / "." / "Follow us on" / "or tune in our" / "radio." / "© OpenDesk Learn Co 2025" | Sama, verbatim | Tidak |
| 16 | Halaman kedua | Book a call (opendesklearnco.example) | Halaman booking opendesklearnco.example eksternal: "Intro call | OpenDesk Learn Co | opendesklearnco.example", "15m", "Google Meet", "Asia/Riyadh", kalender November/Desember 2026, waktu tersedia 13:00–21:15 | Tidak direplika di build (layanan pihak ketiga, §12 saja); "Book a call" adalah tautan data-dead | Tidak |
| 17 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 18 | Semua | Durasi reveal | Tidak tercatat (Framer Motion, mengikuti posisi scroll; tidak ada durasi CSS) | Reveal mengikuti posisi scroll tanpa durasi; §8A tetap "tidak tercatat" | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Keadaan transisi "separuh hitam separuh abu-abu" pada "Video." adalah momen sesaat saat scroll — build mengubah tiap kata secara utuh saat dicapai scroll.
- Posisi inline persis dua kotak logo Framer dan ikon-ikon penutup di dalam kalimat tidak tercatat di laporan — build menempatkannya di dalam/di dekat kalimat seperti terlihat, tanpa mengarang gambar.
- Halaman kedua opendesklearnco.example: layanan booking pihak ketiga — hanya didokumentasikan, tidak direplika.
- Dialog "See work +" tidak dibuka saat observasi — tidak ada isinya yang direplika.
