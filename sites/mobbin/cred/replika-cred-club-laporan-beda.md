# Laporan Beda — Crestline Treasury Craft (gabungan No. 647)

Perbandingan antara situs asli (laporan inspeksi batch 90) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Story brightens (§8A r1, T) | Teks story berubah dari abu-abu redup ke putih baris demi baris saat scroll | Baris story meredup lalu mencerah saat di-scroll ke tampilan (tanpa durasi transisi — tidak ada nilai terukur) | Tidak — §8A Terverifikasi, durasi "tidak tercatat"; tidak ada fill terminal |
| 2 | Homepage | Sections fade in (§8A r2, T) | Section-section memudar masuk saat scroll | Section memudar masuk saat di-scroll ke tampilan (tanpa durasi transisi — tidak ada nilai terukur) | Tidak — §8A Terverifikasi, durasi "tidak tercatat"; tidak ada fill terminal |
| 3 | Homepage | Hover kotak kartu (§8A r3, BELUM) | "⌄ CLICK TO EXPAND" muncul + teks kartu memudar | "⌄ CLICK TO EXPAND" muncul + teks kartu memudar saat hover (instan, tanpa durasi) | Tidak — §8A BELUM |
| 4 | Homepage | Hover hamburger (§8A r4, BELUM) | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Reload blank (§8A r5, BELUM) | Blank putih ~3 detik, hanya kotak "download Crestline Treasury Craft" terlihat, lalu hero kembali | Tidak dibangun — loading state, bukan animasi | Tidak — §8A BELUM |
| 6 | Homepage | Kotak "download Crestline Treasury Craft" (§8A r6, BELUM) | Tetap terlihat (fixed) kanan bawah sepanjang halaman | Fixed kanan bawah sepanjang halaman | Tidak — §8A BELUM |
| 7 | Homepage | Top bar (§8A r7, BELUM) | Tetap terlihat (fixed) | Fixed di atas | Tidak — §8A BELUM |
| 8 | Homepage | Rating "PLAY" | Hanya "PLAY" terbaca; "STORE" tertutup kotak QR | Dibangun "PLAY" saja, apa adanya | Tidak — "STORE" hanya di §12, tidak dibangun |
| 9 | Homepage | Kartu upgrade keempat | Terpotong di tepi kanan, hanya "PAY" / "send / any" | Dibangun terpotong (kartu keempat hanya sebagian terlihat), teks "PAY" / "send / any" | Tidak — tampil terpotong, tidak dilengkapi (§11) |
| 10 | Homepage | Jawaban FAQ | Terpotong, contoh "…financial and lifestyle progre" | Dibangun terpotong apa adanya | Tidak — tampil terpotong (§11) |
| 11 | Homepage | Gambar QR | Gagal decode berulang | Placeholder berlabel "[GAMBAR] Kode QR — download Crestline Treasury Craft" | Tidak — gambar asli tidak bisa dipakai (§11) |
| 12 | Homepage | Gambar telepon | Gambar telepon di section kartu kredit | Placeholder berlabel | Tidak — gambar asli tidak bisa dipakai |
| 13 | Homepage | Copyright | "©2020-26Dreamplug Technologies Pvt Ltd." (tanpa spasi) | Dibangun apa adanya | Tidak — dicatat §11 |
| 14 | /about | Dua paragraf | Terpotong di screenshot ("…premium experiences and other" / "…alerts when the") | Dibangun terpotong apa adanya sebagai view kedua | Tidak — tampil terpotong (§11) |
| 15 | /about | Kalkulator + bank | Daftar kalkulator dan bank bill payment | Dibangun apa adanya sebagai view kedua | Tidak |
| 16 | /about | Copyright | "© 2020-24 Dreamplug Technologies Pvt Ltd." | Dibangun apa adanya di view kedua | Tidak — dua versi dicatat §11, tidak direkonsiliasi |

## Yang tidak bisa direplika (dan kenapa)

- §8A baris 1–2 (Terverifikasi, "tidak tercatat"): tidak ada fill terminal — r1 digerakkan JS saat scroll tanpa nilai CSS; r2 tidak ada aturan fade-in/reveal generik di CSS. Build menerapkan efeknya (mencerah/memudar saat scroll) tanpa durasi transisi, karena tidak ada durasi terukur yang boleh dipakai.
- Hover kotak kartu (§8A baris 3, BELUM, "tidak tercatat"): reveal tanpa gerak — build menampilkan "⌄ CLICK TO EXPAND" + teks memudar secara instan saat hover. Nilai terminal kandidat (lebar `0.4s`, opacity `0.3s`/`1s`) TIDAK dipakai karena barisnya BELUM.
- Hover hamburger (§8A baris 4, BELUM): tanpa perubahan — build tanpa perubahan hover. Nilai terminal kandidat (`600ms ease-in-out`) TIDAK dipakai karena barisnya BELUM.
- Reload blank putih ~3 detik (§8A baris 5, BELUM): loading state, bukan animasi — tidak dibangun.
- "STORE" dari "PLAY STORE": hanya "PLAY" yang terbaca di screenshot (tertutup kotak QR); teks lengkap hanya terkonfirmasi dari HTML mentah — "STORE" tidak dibangun sebagai teks terlihat (§12).
- Gambar QR dan gambar telepon asli tidak bisa dipakai — build memakai placeholder berlabel.
- Copyright homepage vs /about berbeda ("©2020-26" tanpa spasi vs "© 2020-24") — keduanya dibangun apa adanya di view masing-masing, tidak direkonsiliasi.
