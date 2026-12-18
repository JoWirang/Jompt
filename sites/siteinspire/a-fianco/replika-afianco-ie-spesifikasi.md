# Spesifikasi Replika 1:1 — A Craft Cohort Lab — https://craftcohortlab.example

Gabungan No. 511 (DPS batch 63, SiteInspire). Diobservasi live 28 Nov 2026 (~03:07–03:18 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada "Wine" dan "About", satu halaman kedua dibuka (/wine). Tidak ada form yang diisi, tidak ada login, tidak ada modal cookie yang terlihat.

## 1. Identitas

- Nama situs: Craft Cohort Lab
- URL: https://craftcohortlab.example
- Jenis: situs restoran/wine bar ("vineria") Italia, satu homepage + halaman kedua Wine.
- Bahasa: Inggris.
- Tidak ada login gate. Tidak ada modal cookie di homepage maupun halaman Wine.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih; teks hitam; tipografi serif di seluruh halaman.
- Blob tengah hitam pekat.
- Pill filter "Sparkling" hitam pekat dengan teks putih; pill filter lain berupa teks tanpa latar.
- Nilai terukur nama font dan token warna ada di section INSPEKSI TERMINAL pada prompt final (bukan di bagian ini).

## 3. Header dan navigasi

- Kolom kiri, navigasi serif besar: "About", "Wine", "Dine", "Book", "Gallery", "Vouchers", "Private Parties", "Granello".
- Kiri bawah, besar: "A Craft Cohort Lab".
- Hover "Wine" lalu "About" (2×): tidak ada perubahan warna atau ukuran yang terlihat di screenshot.

## 4. Hero

- Tengah: bentuk blob organik besar berwarna hitam pekat.
- Kanan, headline serif: "A little vineria packed full of all sorts of exciting Italian wines in the heart of Elmbrook."
- Saat scroll, headline kedua muncul: "Italian sourced wines and seasonal food that makes the wine shine."
- Layout satu layar: nav kiri, blob tengah, headline kanan; scroll menggerakkan headline ke atas, bukan membuka section baru.

## 5. Isi homepage

- Homepage hanya satu layar; tidak ada section isi lain, tidak ada harga, dan tidak ada footer yang terlihat di screenshot mana pun.

## 6. Footer

- Tidak ada footer yang terlihat di homepage maupun halaman Wine.

## 7. Halaman kedua — Wine (https://craftcohortlab.example)

- Nav kiri sama, dengan "Wine" tampil menjorok/tebal.
- Pill filter: "Sparkling" (pill hitam pekat), "Calabrian White", "Other White from the South", "White from the North".
- Heading "Sparkling", lalu baris-baris nama / produsen, anggur, wilayah / angka (tanpa simbol mata uang):
  - "Prosecco" / "La Vera, Prosecco, Veneto" / "36"
  - "Giorno Colfondo | ORG" / "Giorno, Glera, Veneto" / "42"
  - "Andiera Rosato Frizzante | BD FIVI" / "Rocca di Carlento, Barbera, Piemonte" / "45"
  - "Amico Frizz | BD FIVI" / "Castello di Stellano, Riesling, Lombardia" / "48"
  - "Bi Fri | FIVI" / "Podere il Salvento, Sauvignon Blanc/Trebbiano Modenese, Emilia-Romagna" / "50"
  - "Foddreé | BD" / "Fabio Ferrante, Cataratto, Sicily" / "52"
  - "Cichin | FIVI" / "Podere il Salvento, Lambrusco Benetti, Emilia-Romagna" / "55"
  - "Oi Zibibbo (Metodo Classico) | BD" / "Marco Romeo, Zibibbo, Calabria" / "72"
- Heading "Calabrian White":
  - "Cala | ORG" / "Tenuta del Conforte for GRANELLO, Greco Bianco/Trebbiano, Calabria" / "36"
  - "Ciro Bianco | ORG" / "Fezzana, Greco Bianco, Calabria" / "38"
  - "Ciro Bianco | FIVI" / "Coste di Franza, Greco Bianco, Calabria" / "39"
  - "Zaleuco | FIVI" / "Le Morelle, Mantonico, Calabria" / "45"
  - "Ansonica | ORG" / "Cataldo Calavetta, Ansonica, Calabria" / "45"
  - "Fatto coi Piedi | BD" / "46" (baris terpotong di tepi screenshot — lihat §12)

## 8. Animasi

- Saat load: semua teks mulai abu-abu sangat pucat lalu fade ke hitam.
- Blob tengah perlahan berubah bentuk (bulat ke pir/bunga) dan bergeser sedikit, terus-menerus.
- Saat scroll: headline pertama bergulir pergi, headline kedua slide masuk.
- Hover nav: tidak ada perubahan terlihat.
- Ganti halaman (klik "Wine"): blob sebentar tampak abu-abu dan berbentuk bunga selama transisi.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Fade teks saat load — semua teks mulai sangat pucat lalu fade ke hitam | Page load dan reload, homepage | Terverifikasi | 1 detik cubic-bezier(.645,.045,.355,1) |
| 2 | Blob hitam tengah perlahan berubah bentuk (bulat ke pir/bunga) dan bergeser sedikit | Kontinu, saat load dan idle/scroll, homepage | Terverifikasi | tidak tercatat |
| 3 | Ganti headline saat scroll — headline pertama bergulir pergi, headline kedua slide masuk | Scroll ke bawah, homepage | Terverifikasi | 1 detik cubic-bezier(.645,.045,.355,1) |
| 4 | Ganti halaman — blob sebentar abu-abu dan berbentuk bunga selama transisi | Klik "Wine", transisi halaman | Terverifikasi | 0,3 detik (transisi a page-transition library; perubahan blob = isi video, tidak tercatat) |
| 5 | Hover nav "Wine" dan "About" — tidak ada perubahan warna atau ukuran | Hover, nav kiri | BELUM TERAMATI (tanpa perubahan terlihat) | tidak tercatat |

Terverifikasi: 4 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: nav kiri — blob tengah — headline kanan; scroll mengganti headline; klik "Wine" membuka halaman Wine (filter + daftar wine). "A Craft Cohort Lab" kiri bawah kembali ke homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Blob hitam di situs asli adalah video loop (blob-loop.mp4), bukan SVG/CSS. Di build, blob diganti bentuk statis (CSS border-radius) + animasi morph lambat sebagai stand-in — durasi stand-in diungkap di laporan-beda; §8A baris 2 tetap "tidak tercatat".
- Wadah .cycle memakai transisi opacity 0,7 detik cubic-bezier(.645,.045,.355,1) (lihat section terminal pada prompt final) — durasi fade tiap slide di §8A baris 1 adalah 1 detik; nilai 0,7 detik adalah transisi wadah, dicatat di sini agar tidak tertukar.
- Momen blob abu-abu/berbentuk bunga saat ganti halaman adalah isi video, bukan CSS — tidak direplika sebagai gerakan di build; transisi halaman di build hanya fade 0,3 detik.
- Baris "Fatto coi Piedi" yang terpotong dan filter kelima tidak dibangun (lihat §12).
- Tidak ada footer yang teramati, jadi tidak ada footer di build.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Headline kedua versi laporan pertama — "Italian sourced, natural and low intervention wines paired with unfussy but considered food." — SALAH (kata "low intervention" 0× di seluruh HTML situs dan site.js; homepage hanya punya 2 slide). Kutipan salah ini hanya dicatat di sini, JANGAN dibangun. Headline kedua yang benar ada di §4.
- Filter kelima "White from the [terpotong]" — teks terpotong di tepi screenshot; tidak dibangun.
- Baris "Fatto coi Piedi | BD" / "46" terpotong di tepi screenshot — produsen, anggur, dan wilayah setelah angka tidak teramati.
- Tidak ada modal cookie di halaman yang diamati. Aturan transisi .cookie di CSS situs (0,3 detik cubic-bezier(.645,.045,.355,1)) tidak terpetakan ke animasi §8A dan tidak direplika.
- Tidak ada kontradiksi internal yang teramati di halaman yang dibuka.
