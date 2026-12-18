# Laporan Beda — Halcyon Co Nine

- **URL:** https://halcyonconine.example (redirect ke https://halcyonconine.example)
- **JENIS SITUS:** Perusahaan ubin / keramik Quebec (bahasa Prancis)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-17-cssda + replika-ceragres-ca-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto lebar penuh interior berubin (dinding tangga berubin persegi kecil beige/cokelat + lantai berubin cokelat gelap) | Blok placeholder tan dengan deskripsi foto | Foto asli tidak bisa disalin mentah | Medium |
| 2 | Homepage | Hero | Headline raksasa outline abu pucat/putih "CONCRÉTISER VOS IDÉES" (dua baris) | Teks outline CSS (transparent + text-stroke lightgrey) | Tidak ada | — |
| 3 | Homepage | Hero | Teks pengantar TERPOTONG: "Depuis 1990, Halcyon Co Nine contribue à donner forme à des espaces pensés pour durer, où le design, la mat…" | Disalin persis, terpotong | Tidak ada — jangan dilengkapi | — |
| 4 | Homepage | Hero | Load pertama screenshot seluruhnya putih kosong (0 gambar ter-decode); hero baru tampil pada observasi kedua | Build langsung menampilkan hero | Tidak ada — kondisi load pertama tidak direplikasi | Low |
| 5 | Homepage | Hero | Tengah headline hero tertutup dialog cookie di SEMUA screenshot | Dialog cookie tampil di tengah menutupi hero (sampai ditutup) | Tidak ada — keadaan yang sama direplikasi | — |
| 6 | Homepage | Nos projets | 4 kartu proyek (deskripsi foto hanya kartu 1–2 di laporan) | Blok placeholder; kartu 3–4 tanpa deskripsi foto (tidak tercapture) | Tidak ada — jangan dilengkapi | Medium |
| 7 | Homepage | 35 ANS D'EXPERTISE | Seksi foto dapur/ruang makan + "35 ANS D'EXPERTISE" + paragraf perusahaan (teks paragraf ada di teks halaman; di screenshot redup di balik dialog cookie; TIDAK tercapture verbatim di laporan) | Blok catatan "[Paragraf tentang perusahaan — TIDAK tercapture verbatim di laporan; tidak dilengkapi.]" | Tidak ada — jangan dikarang | — |
| 8 | Homepage | Notre offre | 6 tile dengan foto (deskripsi foto dari laporan) | Blok placeholder dengan deskripsi foto dari laporan | Foto asli tidak bisa disalin mentah | Medium |
| 9 | Homepage | Footer | Footer putih/abu-abu muda dari TEKS HALAMAN (dialog cookie menutupi tengah screenshot) + strip "35 ans d'expertise" / "9 succursales au Québec" / "35 000+ produits" (angka produk hanya terlihat sebagian) | Footer dari teks halaman + strip dengan caveat angka produk | Tidak ada — sumber dan caveat dicatat | — |
| 10 | Halaman Projects | Hero | Area hero abu-abu muda polos tanpa gambar/judul yang terlihat di screenshot pertama | Blok lightgrey kosong di atas heading | Tidak ada | — |
| 11 | Halaman Projects | Grid | 17 kartu proyek (deskripsi foto hanya kartu 1–2 di laporan) | 17 kartu teks; kartu 3–17 tanpa deskripsi foto (tidak tercapture) | Tidak ada — jangan dilengkapi | Medium |
| 12 | Semua halaman | Cookie | Dialog putih di tengah + halaman redup, ada di kedua load dan halaman Projects; tombol "Personnaliser" / "Accepter tout" TIDAK diklik kapan pun | Overlay redup + dialog di tengah; tombol menutup dialog | Tombol tidak diklik di observasi — di build tombol menutup dialog agar navigasi bisa dipakai | Low |
| 13 | Semua halaman | Header | Header putih TIDAK sticky (hanya tampil di atas halaman) | Header statis (bukan sticky) | Tidak ada | — |
| 14 | Semua halaman | Animasi | TIDAK ADA gerakan yang teramati sama sekali di kedua halaman | Tidak ada animasi di build | Tidak ada | — |
| 15 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto (hero, kartu proyek, foto dapur, tile "Notre offre") diganti blok placeholder berwarna deskriptif — foto berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Teks pengantar hero "Depuis 1990, Halcyon Co Nine contribue à donner forme à des espaces pensés pour durer, où le design, la mat…" TERPOTONG di teks halaman — build tidak melengkapinya.
- Angka "35 000+ produits" hanya terlihat sebagian di capture — TIDAK ditegaskan sebagai angka terverifikasi; jangan jadikan angka pasti.
- Footer diambil dari teks halaman — dialog cookie menutupi tengah screenshot saat scroll.
- Deskripsi foto kartu proyek 3–17 di halaman Projects TIDAK tercapture di laporan — build tidak melengkapinya; hanya kartu 1 dan 2 yang punya deskripsi foto.
- Paragraf perusahaan di seksi "35 ANS D'EXPERTISE" TIDAK tercapture verbatim di laporan — build tidak melengkapinya.
- Alur menu dropdown "PRODUITS" / "COMMERCIAL", filter proyek, link "Voir tout" / "À propos de nous" / "Contactez-nous" / "EN", form newsletter, dialog cookie: BELUM TERAMATI (tidak diklik).
- Bagian atas halaman Projects adalah area hero abu-abu muda polos tanpa gambar/judul yang terlihat di screenshot pertama.
- Load pertama screenshot seluruhnya putih kosong (0 gambar ter-decode); hero baru tampil pada observasi kedua.
- Perilaku mobile / tablet: not verified.
