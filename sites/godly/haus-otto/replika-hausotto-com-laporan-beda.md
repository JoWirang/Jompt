# Laporan Beda — Chronicle Nine Press (gabungan No. 364)

Perbandingan antara situs asli (laporan inspeksi batch 33 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Chronicle Nine Press" (bergaris bawah) dan "Info" di kiri atas; dua titik kecil (satu hitam, satu cokelat-krem) di kanan atas pada tampilan hero; header tetap terlihat saat menggulir (sticky) | Sama; header sticky; "Chronicle Nine Press" bergaris bawah; dua titik hitam dan cokelat-krem di kanan atas | Tidak |
| 2 | Homepage | Hero | Serif raksasa "Chronicle Nine Press"; sub-baris "Chronicle Nine Press is an artist and design duo working across the fields of industrial- and object design, space and creative direction." | Sama, verbatim; hero serif raksasa | Tidak |
| 3 | Homepage | Tabel proyek | Judul kolom "Chronicle Nine Press" / "Client/Collaborator" / "Case" / "Year ↓" / "Presskit"; 27 baris 2019–2025; tiap baris tautan "Download presskit" | Sama, 27 baris verbatim lengkap; judul kolom bisa diklik untuk mengurutkan | Tidak |
| 4 | Homepage | Hover baris | Baris yang di-hover berubah hitam, baris lain abu-abu pucat, satu foto proyek besar muncul di tengah di atas tabel; perubahan instan, tanpa gerakan slide/fade yang tertangkap | Sama: baris hitam, baris lain abu-abu pucat, blok placeholder foto muncul di tengah — semuanya instan, tanpa transisi | Tidak — foto pratinjau diganti blok placeholder netral (tanpa aset eksternal) |
| 5 | Homepage | Load | Tanpa loader, tanpa gerakan intro; muat ulang sempat timeout sekali saat halaman masih stabil dan browser memulihkan posisi guliran | Tidak ada animasi load di build | Tidak |
| 6 | Homepage | Scroll | Tabel bergulir normal; tidak ada gerakan yang dipicu guliran | Guliran normal | Tidak |
| 7 | Homepage | Pemberitahuan cookie | "This website uses cookies. If you continue to use the website, we will assume that you agree." / "Yes" / "No" / "More" / "Imprint" di bagian bawah | Tidak ada di build (teks hanya §12) | Tidak |
| 8 | Info/About | Isi | Teks lengkap verbatim: intro dua paragraf, "Services" (Industrial Design, Space, "Creativ & Art Direction", Concept & Strategy, Consultancy & Research), "Slected Clients" (Nils Holger Moormann, Hugo Boss, Magazin, Bottone, IBA 27, GK-Software), Exhibitions 2025, Past Exhibitions, Awards, Office (Gaisburgstraße 12B, 70182 Stuttgart), Contact (hello@chronicleninepress.example, +49 (0) 15229631 485, @chronicleninepress.Chronicle Nine Press), Selected Press, Workshops/Lectures/Events, "©H-O 2025 V1.2-DE", "Imprint"; expander "+" tidak diklik | Sama, sebagai tampilan kedua di file yang sama (klik "Info" menampilkannya); "+" tampil statis, tidak diklik | Tidak |
| 9 | Semua | Animasi | §8A 0/4: hover instan, scroll normal, load instan, header sticky — semuanya BELUM TERAMATI | Tidak ada animasi gerak di build | Tidak |
| 10 | Semua | Nilai CSS terminal | Semua transisi .5s ease; fadeIn 1s (cookie + wrapper proyek); anomali verbatim `transition:height 200 ease` | Tidak dipakai di build — browser tidak melihat gerakan fade/slide saat hover, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto pratinjau proyek saat hover: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build.
- Nilai CSS semua transisi .5s ease dan fadeIn 1s: browser tidak melihat gerakan fade/slide saat hover, jadi nilai itu hanya tercatat di section INSPEKSI TERMINAL dan tidak direplika sebagai animasi di build; hover di build tampil instan.
- Bagian hover di laporan menyebut baris "IBA Markers" dan "Deconstructing Icons" yang tidak ada di daftar 27 baris — disalin apa adanya seperti di laporan, tidak diubah/dilengkapi.
- Judul proyek dan "Download presskit" adalah tautan yang tidak diklik di sesi observasi — di build keduanya tautan data-dead.
