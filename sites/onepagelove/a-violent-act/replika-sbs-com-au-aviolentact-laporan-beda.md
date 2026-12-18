# Laporan Beda — Meridian Pay Group (gabungan No. 562, DPS #362)

Perbandingan antara situs asli (laporan inspeksi batch 73) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — huruf hero terisi/terungkap bertahap | Huruf "Meridian Pay Group" terisi/terungkap bertahap, ilustrasi muncul bertahap; load ke-2 masih sebagian terbentuk setelah 18 detik | Huruf hero tampil penuh sejak awal; pengungkapan bertahap tidak direplika | Tidak — durasi reveal "tidak tercatat" (§8A Terverifikasi), digerakkan canvas/JS; tidak dikarang |
| 2 | Homepage | Scroll — chapter list + chapter aktif | Chapter list muncul + chapter aktif jadi gelap + garis bawah kuning seiring scroll | Scroll-spy: daftar chapter muncul (opacity, 500ms ease-out) dan chapter aktif jadi gelap + garis bawah kuning mengikuti posisi scroll | Tidak — durasi 500ms ease-out terukur (§8A baris 2 Terverifikasi); perubahan warna/underline chapter aktif sendiri tidak terukur (diungkap §11) |
| 3 | Homepage | Hover — chapter list | Di-hover 2× ("02 THE THREE FLATMATES", "03 THE EVIDENCE"); tidak ada perubahan warna terlihat | Hover tidak mengubah apa pun yang terlihat | Tidak — gerakan tidak teramati (terminal: hover opacity 0ms, instan) |
| 4 | Homepage | Klik chapter 02 | Ganti instan ke indeks chapter layar penuh | Klik "02 THE THREE FLATMATES" langsung menampilkan indeks chapter (tanpa transisi) | Tidak — navigasi instan (§8A BELUM TERAMATI) |
| 5 | Homepage | Hero | "Meridian Pay Group" huruf raksasa krem berpola garis-garis di latar biru gelap; "Meridian Pay Group" kiri bawah; "Share Post" kanan atas | Dibangun verbatim; huruf tampil polos krem (pola garis-garis ilustrasi tidak direplika) | Tidak — pola garis adalah efek ilustrasi di dalam huruf |
| 6 | Homepage | Cerita Arjun Vale + Martin Crane | "Arjun Vale claims he slept through the first murder and was woken by the second. Acquitted after eight years in prison, he is now a free man — but the case of the 2003 student murders in Harbour City remains unsolved." / "Martin Crane is an award-winning national investigative journalist and author. During his investigation into the brutal murders of Tomas Lin and Kai Yeung, he travelled to Port Kestrel to meet with Arjun Vale." | Dibangun verbatim; potret keduanya memakai placeholder berlabel "[Foto]" | Tidak — potret adalah aset gambar |
| 7 | Homepage | Daftar chapter | 14 entri: "01 THE MURDERS", "TRIPLE ZERO", "THE DAYS PRIOR", "02 THE THREE FLATMATES", "FLATMATES", "THE ARREST", "03 THE EVIDENCE", "THE TRIAL", "GUILTY", "THE NEXT 2 YEARS", "RETRIAL", "04 REASONABLE DOUBT", "APPEAL UPHELD", "NO JUSTICE" | Dibangun verbatim sebagai menu sticky kiri | Tidak |
| 8 | Homepage | Nav chapter tidak bisa diklik sebelum scroll | Navigasi chapter tidak bisa diklik sebelum halaman di-scroll ke bawah | Tautan chapter baru bisa diklik setelah pengguna menggulir melewati hero | Tidak — stand-in perilaku yang teramati (§11) |
| 9 | Homepage | Garis progres putus-putus | Garis putus-putus di tepi kanan | Dibangun sebagai garis putus-putus dekoratif statis di tepi kanan | Tidak — pergerakannya seiring scroll tidak teramati terpisah |
| 10 | Indeks chapter (second view) | Panel indeks layar penuh | Panel biru gelap kiri "Meridian Pay Group", chapter 01–04, "02 THE THREE FLATMATES" disorot biru gelap + garis bawah kuning, lainnya abu-abu pucat, "Meridian Pay Group" kiri bawah | Dibangun sebagai second view (klik "02 THE THREE FLATMATES"); klik judul "Meridian Pay Group" di panel kembali ke cerita | Tidak — jalur kembali adalah stand-in (§11); cara kembali yang teramati tidak tercatat |
| 11 | Homepage | Klik chapter selain 02 | Tidak teramati di laporan | Klik chapter lain menggulir ke bagian ceritanya (stand-in navigasi) | Tidak — perilaku klik chapter lain tidak teramati; hanya 02 yang teramati membuka indeks |
| 12 | Semua | Footer/credits + timeline | Tidak tercapai dalam screenshot yang terbaca | Tidak ada di build | Tidak — tidak teramati (§12) |
| 13 | Semua | Video footage interview | Dikreditkan di halaman, tapi tidak ada video yang terlihat memutar | Tidak ada video di build | Tidak — tidak ada video yang terlihat memutar (§12) |
| 14 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Pengungkapan huruf hero yang bertahap saat load: digerakkan canvas a canvas animation library + a tween library, durasi tidak terukur dari terminal; hero di build tampil penuh sejak awal.
- Footer/credits dan bagian timeline: tidak tercapai dalam screenshot yang terbaca; tidak dibangun.
- Video footage interview: dikreditkan tapi tidak terlihat memutar; tidak ada video di build.
- Potret Arjun Vale / Martin Crane dan blok foto/keterangan: aset gambar; build memakai placeholder berlabel.
- Panel artikel 1s/1.5s di CSS terminal adalah transisi panel artikel, bukan indeks chapter — tidak dipakai untuk klik chapter 02 (§8A baris 4 tetap "tidak tercatat").
- Perubahan chapter aktif (gelap + underline kuning) tidak punya durasi CSS yang cocok; hanya kemunculan chapter list yang terukur 500ms ease-out dan dipakai di §8A baris 2.
