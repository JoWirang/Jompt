# Laporan Beda — Loom Works One (replika vs situs asli)

- **URL:** https://loomworksone.example
- **JENIS SITUS:** Portfolio / galeri (visual artist & graphic designer)
- **Tanggal observasi:** 29 Nov 2026
- **Sumber:** laporan inspeksi DPS batch-184-dps-siteinspire (laporan-inspeksi-batch-184-dps.md) + replika-emitakahashi-ca-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Thumbnail View sebagai view terpisah di URL yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Kolom kiri | Media proyek (gambar/video) seharusnya tampil di kolom kiri lebar | Kolom kiri putih kosong — media tidak pernah render saat observasi (0 gambar ter-decode di list view), jadi build mereplika keadaan kosong itu | Bila media asli tersedia, isi kolom kiri dengan gambar/video asli | Medium |
| 2 | Homepage | Header, perkenalan | Karakter Jepang asli (mis. nama dalam huruf Jepang) | Klaster kotak hitam kecil sebagai penanda area garbled — teks Jepangnya tidak dikarang | Tampilkan karakter Jepang asli bila font/rendering memungkinkan | Medium |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu pucat — bukan kode hex terukur); font memakai keluarga generik serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Semua section | Durasi / easing animasi persis | Tidak ada animasi timed di build — semua §8A BELUM, durasi "tidak tercatat" | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Thumbnail View | Thumbnail view menampilkan thumbnail proyek (12 gambar ter-decode setelah beralih) | Toggle hanya mengganti label header ("Thumbnail View ⊕" ↔ "List View"); kolom kiri tetap putih kosong karena thumbnail tidak pernah terlihat di screenshot | Tampilkan thumbnail asli bila tersedia | Medium |
| 6 | Homepage | Footer | "© 2026 Loom Works One. All Rights Reserved." muncul berulang di screenshot sepanjang scroll | Satu footer di bawah halaman | Sesuaikan bila struktur footer asli terverifikasi berbeda | Low |
| 7 | Homepage | Header | Tautan "instagram", "are.na", "hello@loomworksone.example" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Semua | Semua | Seksi Press & Features, Awards & Grants, Last Updated (ada di struktur situs) | Tidak ada di build (tidak terjangkau saat observasi — tidak dikarang) | Observasi sampai seksi tersebut dan tambahkan isinya | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Layout dua kolom: kolom kiri lebar putih kosong, kolom kanan informasi yang lebih sempit; garis tipis abu-abu pucat antar section.
- Header "Loom Works One", "Thumbnail View ⊕", "Information" (italic), "hello@loomworksone.example", "instagram", "are.na" persis.
- Teks perkenalan persis termasuk "is a visual artist & graphic designer based in Tiohtià:ke/Mooniyang/Montréal. Her practice seamlessly blends glyph design, typography," dan "rooted in craft, material exploration, and collaboration."
- "Latest Trails" (4 baris), "Select Clients", "Collaborators", "Education" persis.
- Blok proyek persis: Cloudhaven "Above the Clouds" (2026), Northlight Pictures Logo Animation (2026), Mara Velde "Oda" (2026), Tunnel Mound Comeback (2025), Plain Person (2025), SOLENNE: Fabrics of the Future (2024), Ridgeline Japan: VIEW FINDERS (2025), Organa: Ksha-sha (2024), KACHI-BUWA (2024), termasuk kalimat yang terpotong di tepi bawah screenshot.
- "Group Exhibitions/Shows" dan "Talks & Workshops" persis.
- Footer "© 2026 Loom Works One. All Rights Reserved." persis.
- Toggle "Thumbnail View" ↔ "List View" berfungsi sebagai instant swap (tanpa animasi), sesuai §8A r4 BELUM.
- Animasi §8A: 0 Terverifikasi, 6 BELUM — tidak ada animasi yang dikarang di build.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi, jumlah, dan urutan media proyek (gambar/video) di kolom kiri.
- Teks Jepang yang garbled (isi aslinya tidak terbaca di screenshot).
- Seksi Press & Features, Awards & Grants, Last Updated.
- Tujuan tautan "instagram", "are.na", "hello@loomworksone.example".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
