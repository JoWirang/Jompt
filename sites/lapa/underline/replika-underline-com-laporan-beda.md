# Laporan Beda — Kestrel Works 63 (replika vs situs asli)

- **URL:** https://kestrelworks63.example
- **JENIS SITUS:** Situs penyedia internet fiber (layanan konsumen + bisnis)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** Teramati penuh (homepage + halaman kedua Homes)
- **Sumber:** laporan inspeksi DPS batch 180 Lapa (laporan-inspeksi-batch-180-dps.md) — bagian No. 1098 — + replika-underline-com-spesifikasi.md + terminal-inspeksi-batch-180.md (bagian 1098)
- **Build yang dibandingkan:** index.html (satu file; homepage + view Homes)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (teal gelap, hijau terang, hijau limau, krem, ungu, oranye — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto skyline kota asli + lencana shield emas | Placeholder deskriptif "[FOTO] skyline kota" + lencana teks "BEST IN BUSINESS 2026" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Hero | Logo + foto skyline tidak render di load 1, muncul di load 2 | Build memakai state settle (logo + foto ter-render) | Tidak perlu diperbaiki — state settle adalah keadaan akhir situs | Low |
| 4 | Halaman Homes | Semua gambar | 7 gambar dilaporkan gagal load/decode padahal render di screenshot | Gambar dibangun ter-render (state settle, sesuai screenshot) | Tidak perlu diperbaiki — sesuai yang terlihat di screenshot | Low |
| 5 | Halaman Homes | Kartu cek alamat | Kartu punya scrollbar vertikal sendiri, tombol submit di bawah lipatan kartu | Kartu dibangun dengan overflow vertikal dan tombol submit di bawah lipatan; form tidak diisi | Sudah sama — keadaan asli direplika | Low |
| 6 | Homepage | Header | Dropdown "Who we serve" menutupi label "VOTED" | Dropdown hover dibangun menutupi huruf "V" pada "VOTED" | Sudah sama — keadaan asli direplika, bukan diperbaiki | Low |
| 7 | Homepage | Sebelum award | Celah putih besar sebelum kartu award | Celah putih besar dibangun apa adanya | Sudah sama — keadaan asli direplika | Low |
| 8 | Homepage | Hero | Heading "Better internet." / "Better everything." tidak tertangkap di screenshot yang dikirim | Heading tidak dibangun | Observasi ulang viewport tersebut bila ada | Low |
| 9 | Homepage | Header, footer | Tautan "LOGIN", "GET CONNECTED", "Read more →", pill layanan selain "HOMES", link footer menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 10 | Homepage | Semua | Fragmen teks terpotong di tepi screenshot (mis. "connectivity", "Above and beyond,", "m/co", label tab audiens) | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero lengkap (load 2), enam kartu layanan, lima kartu audiens, section "Above and beyond", kartu award, footer, dan seluruh halaman Homes (banner promo, "Nobody loved their home internet." / "Until now.", poin, kartu cek alamat).
- Dropdown "Who we serve" menutupi "VOTED"; pill "HOMES" jadi hijau solid saat hover; celah putih besar sebelum kartu award; scrollbar kartu cek alamat dengan tombol submit di bawah lipatan — semua dibangun apa adanya.
- Tidak ada teks cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/7 Terverifikasi, semua BELUM — tidak ada animasi yang diklaim di build; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Heading "Better internet." / "Better everything.".
- Pergeseran gradien hero teal, gradien mist kartu award, dan gradien violet halaman Homes sebagai gerak (tidak ada keyframes gradien di CSS — gradien statis).
- Gerak dropdown "Who we serve" dan fill pill "HOMES" sebagai animasi timed (keduanya instant).
- Tujuan tautan "LOGIN", "GET CONNECTED", "Read more →", pill layanan selain "HOMES", dan link footer.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
