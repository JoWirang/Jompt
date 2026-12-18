# Laporan Beda — Replika Vespera 58 (815)

- **URL asli:** https://vespera58.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL cookie #28 (§8A: semua BELUM)

## Ringkasan

Build mereplika hanya yang tertangkap dari homepage Vespera 58: banner "R-dog is coming in 2027.", pil navigasi "vespera58.example" / "Talk to sales", foto hero Vespera 58 yang diredupkan, dan fragmen headline "…ow," / "…y". Modal cookie TIDAK dibangun; teksnya hanya didokumentasikan di §12 spesifikasi. Scroll, hover, dan halaman kedua tertunda.

## Perbedaan build vs spesifikasi

1. **Modal cookie tidak dibangun.** Sesuai aturan cookie, modal tidak direplika di build. Teks modal hanya ada di §12 spesifikasi sebagai dokumentasi.
2. **Foto hero — placeholder.** Foto Vespera 58 asli tidak disertakan (tanpa aset eksternal). Area hero memakai latar warna bernama berlabel "[GAMBAR]" dengan deskripsi foto (kepala Vespera 58 humanoid putih-hitam, mata cincin bercahaya biru, lampu hijau kecil di sisi, latar interior hangat krem buram) dalam keadaan redup, sesuai observasi.
3. **Fragmen headline.** "…ow," dan "…y" ditulis apa adanya, tidak dilengkapi.
4. **Konten di bawah hero tidak dibangun.** Tidak teramati karena modal menutupi halaman.
5. **Halaman kedua tidak dibangun.** Tidak teramati; tertunda menunggu keputusan Jo.
6. **Tanpa animasi.** Tidak ada gerak yang diklaim; §8A r1–r3 tetap "tidak tercatat" (fade-in modal 0,5 detik + delay 2 detik dari inspeksi terminal tidak dibangun karena modalnya sendiri tidak dibangun).

## Yang sama dengan spesifikasi

- Teks banner "R-dog is coming in 2027." dan "Meet R-dog →" serta pil navigasi "vespera58.example" / "Talk to sales" verbatim dari laporan.
- Urutan section sesuai §6 spesifikasi.

## Yang tidak diverifikasi

- Durasi r1–r3 tetap "tidak tercatat".
- Teks lengkap headline, semua teks di bawah hero, dan tujuan tautan "Talk to sales" / "Meet R-dog →" tidak tercatat.
