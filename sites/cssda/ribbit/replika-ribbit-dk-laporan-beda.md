# Laporan Beda — Folio System Craft

- **URL:** https://foliosystemcraft.example
- **JENIS SITUS:** Studio motion / agensi animasi
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-16-cssda + replika-ribbit-dk-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video showreel bergerak (astronot / terowongan lingkaran oranye-ungu) | Blok placeholder dengan lingkaran konsentris CSS + deskripsi adegan | Video asli tidak bisa disalin mentah — placeholder adalah pengganti yang disengaja | Medium |
| 2 | Homepage | Header | Tombol "BOOK A MEETING" ada di data halaman kanan atas TAPI TIDAK terlihat di screenshot hero (sudut kanan atas kosong) | Tombol TIDAK ditampilkan di header homepage; hanya di header halaman Projects (pill hijau) dan footer (pill kuning) sesuai yang terlihat | Tidak ada — kedua observasi dicatat, tidak diselesaikan | — |
| 3 | Homepage | Header | Saat scroll, header menciut menjadi pill putih; "CONTACT" tertumpuk / terpotong lingkaran logo | Header menciut menjadi pill putih saat scroll; link terakhir dibuat setengah transparan (meniru tertumpuk) | Tidak ada — penumpukan adalah perilaku yang teramati | — |
| 4 | Homepage | Services | 6 tombol accordion SEMUA tertutup (tidak dibuka); deskripsi hanya terlihat di data halaman | Tombol accordion tertutup; deskripsi ada di panel yang bisa dibuka-tutup dengan klik | Pembukaan accordion tidak teramati — perilaku buka/tutup adalah implementasi standar accordion | Low |
| 5 | Homepage | Strip kolase | 6 gambar masih loading ("pending"); hanya bentuk 3D bergaris kuning-putih terlihat di tengah area cokelat kosong | Blok cokelat kosong + 1 bentuk 3D bergaris kuning-putih | Tidak ada — isi 6 gambar tidak dikarang | — |
| 6 | Homepage | Footer | Jam "Local time" adalah jam live (05:52 → 05:53 antar tampilan) | Jam live via JavaScript (menampilkan jam perangkat) | Nilai awal di HTML adalah snapshot saat observasi | — |
| 7 | Halaman Projects | Filter | Pill "Brand video 1" padahal 2 kartu berlabel "Brand video" (Hi energy, Birdie) | Filter "Brand video" menampilkan kedua kartu; kontradiksi hitungan dicatat di komentar kode + spek | Tidak ada — data kontradiktif, tidak diselesaikan | Low |
| 8 | Halaman Projects | Filter | Satu pill hanya menampilkan "2" (label kategori hilang / tidak tampil) | Pill "2" hadir dan inert (data-dead); label tidak ditebak | Tidak ada — label tidak ditebak | — |
| 9 | Halaman Projects | Kartu | Kartu "Octocube" sebagian di bawah lipatan | Kartu "Octocube" tampil penuh di grid | Isi lengkap kartu tidak terlihat di screenshot — deskripsi hanya dari data halaman | Low |
| 10 | Halaman Projects | Kartu | Kartu memudar masuk dari sangat pucat saat load | Kartu mulai opacity sangat pucat lalu memudar masuk | Durasi kini terukur dari inspeksi terminal (1000ms ease-in-out) — build diperbarui ke nilai itu | Low |
| 11 | Semua halaman | Preloader | Layar lavender / ungu solid; reload samar-samar "Howdy" (~8 detik) | Preloader lavender dengan "Howdy", lalu hilang (durasi placeholder) | Durasi preloader di build adalah placeholder | Low |
| 12 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (serif / sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Video showreel dan foto proyek diganti blok placeholder berwarna deskriptif — gambar / video berhak cipta tidak disalin mentah; replika ini untuk belajar.
- TIDAK ADA cookie banner sama sekali di kedua halaman — build tidak menambahkannya.
- Isi strip kolase di atas footer tidak terlihat (6 gambar "pending") — build tidak mengarang isinya.
- Label kategori pill filter "2" hilang — build tidak menebaknya.
- Isi halaman "ABOUT", "PROCESS", "CONTACT", halaman proyek individual tidak dibuka — build tidak menebaknya.
- Alur accordion, "BOOK A MEETING", "ALL PROJECTS" / "SEE PROCESS" / "Folio System Craft WHO?", filter Projects, thumbnail showreel tidak diklik — build tidak menebaknya (accordion dan filter diimplementasikan dari data spek).
- Jam footer "Local time" adalah jam live — nilai di build adalah jam perangkat saat dibuka.
- Perilaku mobile / tablet: not verified.
