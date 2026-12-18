# Laporan Beda — Forma Lab Co (gabungan No. 361)

Perbandingan antara situs asli (laporan inspeksi batch 33 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Forma Lab Co" di kiri, "Ydelser", "Festivaler", "Om os", "Kontakt" di tengah-kanan, tombol hamburger di ujung kanan; header ikut tergulir (tidak sticky) | Sama, verbatim; hamburger kontrol data-dead | Tidak |
| 2 | Homepage | Hero | Foto layar penuh (potret hitam-putih seorang perempuan) dengan tulisan raksasa "Forma Lab Co" berwarna putih di atasnya; foto baru muncul setelah beberapa detik (pemuatan lambat) | Blok placeholder netral layar penuh dengan "Forma Lab Co" raksasa putih di atasnya; tampil langsung, tanpa penundaan load | Tidak — foto diganti blok placeholder netral (tanpa aset eksternal); pemuatan lambat bukan animasi |
| 3 | Homepage | Intro | Paragraf rata kanan: "Vi er Forma Lab Co Som i alfabeter, bogstaver, noder og formler. Alfa. Delta. Beta. Chi. Som i 2026 AD og 1956 BC. Herfra henter vi vores kraft. Vi tror på, at alt, hvad der har fundet sted, hvad enten det er musik, videnskab eller samfund, er mere værd at fejre, end man måske skulle tro. Vi tror på at vække historiens relevans til live i moderne udtryksformer. Med begivenheder, medier og formidling på kryds og tværs."; tautan "Lær os bedre at kende" | Sama, verbatim, rata kanan; "Lær os bedre at kende" menampilkan tampilan Om os | Tidak |
| 4 | Homepage | YDELSER | "YDELSER" + "Koncepter, rådgivning, strategiske partnerskaber, events og formidling. Alt det og meget mere hjælper vi vores kunder med." + satu foto besar | Sama, verbatim; foto diganti blok placeholder netral | Tidak |
| 5 | Homepage | FESTIVALER | "FESTIVALER" + "Vi hylder historiens storhed og evige relevans med Golden Days. Bloom er et spirende kærlighedsbrev til byen og videnskaben. Forma Lab Co er festivalernes hjerte og kraftcenter." + dua foto (kerumunan di festival luar ruang; seseorang di ladang saat matahari terbenam) | Sama, verbatim; dua foto diganti blok placeholder netral | Tidak |
| 6 | Homepage | Paragraf tim | "Mød teamet der giver Forma Lab Co kant og serverer den rette blanding af kundskab, vildskab og lidenskab for historien. Vil du være en del af holdet? Skriv til os." + "Kontakt os" | Sama, verbatim | Tidak |
| 7 | Homepage | Footer | "Store Kongensgade 40, 4. sal", "1264 København K", "hello@formalabco.example", "Kontakt", "Cookies", wordmark raksasa terpotong yang menampilkan "BC" di tepi bawah | Sama, verbatim; wordmark "Forma Lab Co" raksasa digeser hingga yang terlihat "BC" di tepi bawah | Tidak |
| 8 | Om os | Teks | Teks lengkap verbatim: intro tiga paragraf, tiga prinsip bernomor ("1. Krydsblomstring får alt til at spire", "2. Det er ganske enkelt", "3. Dannelse er en dyd"), "Kontakt os", "Bestyrelse", "I bestyrelsen for Forma Lab Co sidder:" + 6 nama bestyrelse dengan peran; footer sama seperti homepage; satu foto besar kerumunan di bawah pepohonan di bawah sinar matahari | Sama, verbatim, sebagai tampilan kedua di file yang sama (klik "Om os" menampilkannya, "Forma Lab Co" kembali ke homepage); foto diganti blok placeholder netral; "Om os" bergaris bawah sebagai halaman aktif | Tidak |
| 9 | Semua | Animasi | Tidak ada animasi bergerak yang teramati; load foto lambat, kemunculan saat scroll, hover tanpa perubahan, footer "BC" statis — semua BELUM TERAMATI (§8A 0/4) | Tidak ada animasi di build; semua elemen tampil statis | Tidak |
| 10 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto bagian "YDELSER", dua foto bagian "FESTIVALER", dan foto halaman Om os: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build.
- Transisi CSS `.video__button` opacity .4s: tidak ada tombol video yang terlihat di browser, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Tombol hamburger tidak dibuka saat observasi — di build, hamburger adalah kontrol data-dead.
- Tautan "Ydelser", "Festivaler", dan "Kontakt" tidak dibuka saat observasi — di build, ketiganya adalah tautan data-dead.
