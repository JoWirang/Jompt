# Laporan Beda — Replika Arunika Systems (811)

- **URL asli:** https://arunikasystems.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 1/8 (§8A: r4 Terverifikasi; r1, r2, r3, r5, r6, r7, r8 BELUM)

## Ringkasan

Build mereplika homepage Arunika Systems (hero, kartu proyek yang berganti saat scroll, bar info empat kolom, strip shop, panel About) dan halaman Projects sebagai view terpisah dalam file yang sama. Paragraf pembuka About TIDAK dikutip dan TIDAK dibangun, sesuai catatan drafting.

## Perbedaan build vs spesifikasi

1. **Bar info footer (r4, Terverifikasi).** Dibangun dengan rotasi visibilitas kolom siklus 30 detik, linear infinite (nilai terukur terminal, hideandseek delay 0 / 7,5 / 15 / 22,5 detik). Geser menyamping teks (moveMarquee 6/8/12/6 detik) hanya saat hover — kolom Expertise 8 detik — dibangun sebagai animasi hover pada tiap kolom.
2. **Kartu proyek berganti saat scroll (r2, BELUM).** Situs asli mengganti kartu saat scroll; build memakai area sticky: scroll vertikal di area kartu mengganti kartu yang tampil (Acayaba → poster → Dada → Quadra → strip shop). Tanpa klaim durasi.
3. **Tone foto hero berbeda antar load (r1, BELUM).** Tidak dibangun; build memakai latar abu-abu pucat statis dengan label placeholder foto. Tanpa klaim durasi.
4. **Latar halaman pucat → hitam (r3, BELUM).** Build memakai latar terang di hero/kartu dan hitam di strip/About/Projects, tanpa transisi; tanpa klaim durasi.
5. **Hover "Projects" (r5, BELUM).** Tautan tampil tanpa efek hover khusus, sesuai observasi (tidak ada perubahan terlihat).
6. **Hover overlay putih / panel About (r6, r7, BELUM).** Tidak dibangun sebagai animasi; overlay dan panel About tampil sebagai konten statis di halaman (panel About di bawah strip shop). Tanpa klaim durasi.
7. **Foto/artwork asli.** Semua foto diganti placeholder berlabel "[GAMBAR] …" dengan latar warna bernama (nama warna saja, tanpa kode hex). Foto portrait About dan foto arsitektur hero tidak disertakan (tanpa aset eksternal).
8. **Teks terpotong.** Teks yang terpotong di laporan ("Com trabalhos publicados em", "Brand D…", fragmen strip shop) ditulis apa adanya tanpa dilengkapi dan tanpa marker "[terpotong]" di build.
9. **Kontradiksi ejaan.** "Rosenberg" (kartu proyek) dan "Ronseberg" (daftar About) keduanya dipakai apa adanya di tempatnya masing-masing, tanpa direkonsiliasi.
10. **Paragraf pembuka About.** Tidak dikutip di spesifikasi dan tidak dibangun, karena tidak pernah legible.
11. **Halaman Projects.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "Projetos" diklik; "← Kembali" kembali ke homepage). Grid hitam berisi nama-nama proyek sesuai laporan.
12. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "R$ 800", "100x120 cm", "A vida é como um sopro —", dan kedua ejaan Rosenberg/Ronseberg di tempatnya masing-masing.
- Rotasi visibilitas kolom footer 30 detik linear infinite + marquee hover 6/8/12/6 detik — sesuai §8A dan inspeksi terminal.
- Urutan section dan isi halaman Projects sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r1, r2, r3, r5, r6, r7, r8 tetap "tidak tercatat".
- Tujuan tautan "Publicações", "Sobre", "Instagram", "English": tidak tercatat.
