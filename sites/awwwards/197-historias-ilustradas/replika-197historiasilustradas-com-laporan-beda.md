# Laporan Beda — Maren Lind (replika vs situs asli)

- **URL:** https://marenlind.example
- **JENIS SITUS:** Editorial / Galeri ilustrasi (portfolio / galeri)
- **Tanggal observasi:** 27 Nov 2026, 07:44–07:57 +03
- **Sumber:** laporan inspeksi DPS batch-01-dps-awwwards (laporan-inspeksi-batch-01-dps.md) + replika-197historiasilustradas-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Sobre el proyecto sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grid potret | 197 ilustrasi potret asli (pink, merah, oranye, biru, hijau, kuning, ungu) | Blok placeholder berlian berwarna deskriptif — ilustrasi asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu-putih pucat, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Intro, grid | Durasi / easing mengetik dan reveal grid persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Grid potret | 197 potret bernomor dengan label nama | Hanya 1–50 verbatim + pola berlanjut sampai "197. Julián Arrieta" + contoh terpotong "51. Franklin Javi…" dan "61. Franklin el"; nama 51–197 lainnya tidak ditampilkan (BELUM TERAMATI) | Kutip nama 51–197 dari situs asli dan tambahkan | Medium |
| 5 | Homepage | FILTROS | Baris list lengkap (197 obras) | Hanya baris list 1–5 (baris lain BELUM TERAMATI) | Kutip baris list 6–197 dari situs asli | Low |
| 6 | Semua | Semua | Homepage + Sobre el proyecto sebagai halaman terpisah (URL berbeda) | Satu file index.html; Sobre el proyecto sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Header, kontrol bawah | Tujuan tautan "[ GRILLA ]", "[ LISTADO ]", "[ GALERÍA ]" dan kontrol "BUSCAR", "BUSCAR OBRA", "ES", "EN" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Footer | Footer (tidak tercapai setelah scroll 10+ layar) | Tidak ada footer di build (BELUM TERAMATI — tidak dibuat karangan) | Scroll sampai footer di situs asli dan tambahkan isinya | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Intro mengetik huruf demi huruf kalimat pertama lengkap "Entre las décadas de 1970 y 1980, tanto Valmarin como Northmere atravesaron dictaduras cívico-militares que marcaron profundamente a sus sociedades." dengan "[OMITIR]" di tengah bawah dan "ES / EN" di kanan bawah; klik "[OMITIR]" menghilangkan intro dan menampilkan grid.
- Header "Maren Lind", "[ GRILLA ]", "[ LISTADO ]", "[ GALERÍA ]", "SOBRE EL PROYECTO" persis.
- Heading "Maren Lind" persis.
- Grid: 50 potret bernomor 1–50 dengan label verbatim persis ("1. Bruno Alvarán" sampai "50. Mateo Brandán"), pola berlanjut sampai "197. Julián Arrieta", contoh terpotong "51. Franklin Javi…" dan "61. Franklin el".
- Kontrol bawah "FILTROS [+]", "BUSCAR", "BUSCAR OBRA", "BUSCAR", "ES", "EN" persis.
- Tampilan FILTROS hitam: "197 obras encontradas", "FILTROS [+]", "Buscar", "BUSCAR OBRA", 8 label filter persis, baris list 1–5 persis ("1 Bruno Alvarán Ilustración: Nora, Vera y Alma" dst.).
- Halaman Sobre el proyecto: semua paragraf verbatim persis seperti di laporan, termasuk "SOBRE EL PROYECTO", "Este proyecto nace en 2024…", "¿Por qué 197?", "La Comisión para la Calma (COMICALMA)…", "Detrás de las ilustraciones", "Participantes del Taller de Ilustración FDU - UdelP", "Ilustradores invitados de Valmarin y Northmere".
- Kontradiksi dicatat apa adanya di kedua sisi: entri "176. Omar Cardal", "177. Lidia Amalia", "178. Primo Etchevar" dua kali (sekali berurutan dan sekali lagi setelah "197. Julián Arrieta"); kala "había una persona" (lampau) vs "su memoria sigue presente" (kini).
- Animasi §8A: teks intro mengetik, grid mengembang saat scroll, tampilan berubah ke list/filter hitam — diterapkan; transisi klik "[OMITIR]", efek hover pada potret, footer — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Nama-nama grid 51–197 selain pola berlanjut + contoh terpotong + "197. Julián Arrieta".
- Baris list FILTROS selain 1–5.
- Efek hover pada potret.
- Gerakan transisi saat klik "[OMITIR]".
- Footer.
- Tujuan tautan "[ GRILLA ]", "[ LISTADO ]", "[ GALERÍA ]" dan kontrol "BUSCAR", "BUSCAR OBRA", "ES", "EN".
- Teks intro lengkap selain kalimat pertama.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
