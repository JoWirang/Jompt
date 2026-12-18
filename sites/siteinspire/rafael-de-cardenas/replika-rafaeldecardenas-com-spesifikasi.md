# Spesifikasi Replika 1:1 — Papertrail Craft de Papertrail Craft — https://papertrailcraft.example

Gabungan No. 489 (DPS #289, batch 58, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:38 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Profile). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal atau age gate yang teramati.

## 1. Identitas

- Nama situs: Papertrail Craft
- URL: https://papertrailcraft.example
- Jenis: situs praktik desain multidisiplin, homepage kolase + halaman kedua Profile (/profile).
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam sangat besar, huruf condensed.
- Tile kolase diawali blok warna solid (hijau gelap, cokelat taupe, hijau-abu pucat) sebelum foto termuat.
- Tidak ada kode hex yang dicatat; nama font kustom tercatat di terminal (lihat bagian 11) — tidak dipakai sebagai nama font di build.

## 3. Header dan navigasi

- Navigasi atas: "Papertrail Craft Ltd", "SELECTEDWORK", "PROFILE" — ditulis tanpa spasi seperti render.
- Tidak ada menu lain yang teramati di homepage.

## 4. Hero

- Kolase foto dengan huruf hitam sangat besar.
- Headline: "DREAM BABY DREAM" dengan garis tipis melingkar di bawahnya, dan "Papertrail Craft DE Papertrail Craft Ltd" dalam huruf hitam besar bertumpuk di kanan.
- "DREAM BABY DREAM" tidak ada di HTML SSR (JS-rendered) — drafting tetap mengacu laporan browser (lihat bagian 11).

## 5. Isi homepage

- Kolase foto: mula-mula beberapa tile tampil sebagai blok warna solid hijau gelap, cokelat taupe, dan hijau-abu pucat; setelah menunggu, foto termuat di tile-tile itu, termasuk ruang makan dengan kursi kayu dan langit-langit berkubah putih berusuk dengan seluncuran spiral.
- Load kedua: kolase atas termuat dengan foto terlihat, termasuk interior malachite hijau zamrud di kiri dan ruangan berpanel kayu di bawahnya, dengan tulisan "DREAM BABY DREAM" dan "Papertrail Craft DE Papertrail Craft Ltd" yang sama.
- Homepage adalah kolase yang sangat panjang; panjang penuhnya dan footer tidak teramati — lihat bagian 12.
- Satu tile taupe besar masih belum teramati termuat pada load pertama.

## 6. Footer

- Footer homepage tidak pernah teramati di screenshot — lihat bagian 12.

## 7. Halaman kedua — Profile (https://papertrailcraft.example)

- Screenshot mendarat di tengah halaman pada daftar yang panjang.
- Kolom kiri, verbatim: "Papertrail Craft Ltd IS A MULTIDISCIPLINARY PRACTICE FOUNDED BY Papertrail Craft DE CÁRDENAS IN 2006. BASED IN NEW YORK CITY AND WORKING GLOBALLY, WE PROVIDE SERVICES WITHIN DESIGN AND INTERIORS, ART ADVISORY, FURNITURE DESIGN AND BRAND DEVELOPMENT ON COMMERCIAL AND RESIDENTIAL PROJECTS."
- "54 W 21ST ST., SUITE 1208, NEW YORK, NY 10010"
- "CONTACT: hello@papertrailcraft.example +1 212 965 8755"
- "INSTAGRAM NEWSLETTER"
- Kolom kanan, huruf hitam condensed sangat besar, ujung daftar press — "WIRED", "WSJ. MAGAZINE", "WWD" — diikuti "CLIENTS:" dan, sejauh terlihat di screenshot: "ANDRE BALAZS PROPERTIES", "AU PONT ROUGE", "BACCARAT", "BALICE HERTLING GALLERY", "BARNEYS NEW YORK", "CARTIER", "CHRISTIE'S", "CORCORAN SUNSHINE", "CROQUIS", "DELFINA DELETTREZ", "DEMISCH DANANT", "DORNBRACHT", "EDIE PARKER", "EQUINOX", "FORD MODELS", "GENTLE MONSTER", "GLOSSIER", "GOLDMAN PROPERTIES", "HBO", "HFZ CAPITAL", "JNBY", "KARTELL", "LVMH", "NEW MUSEUM", "NIKE", "NORDSTROM", dan "RELATED GROUP" terpotong di bawah. Sisa daftar tidak teramati — lihat bagian 12.

## 8. Animasi

- Load / tunggu: foto kolase fade/lazy-load dari blok warna solid menjadi foto penuh.
- Load halaman Profile: halaman tampak berada di tengah daftar yang berulang / auto-scroll terus-menerus — hanya "tampak" berulang, tidak teramati jelas.
- Hover 2× (pada "SELECTEDWORK" dan "PROFILE"): tidak ada perubahan yang terlihat.
- Tidak ada animasi timed lain yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Collage fade/lazy-load — collage photographs fade in from solid colour blocks to full photographs | Page load / wait, homepage collage | Terverifikasi | 0.2s cubic-bezier(.215,.61,.355,1) |
| 2 | Auto-scroll list — Profile CLIENTS / PRESS lists appeared to sit mid-list in a continuously repeating / auto-scrolling list | Page load, Profile | BELUM TERAMATI (hanya "tampak" berulang, tidak teramati jelas) | tidak tercatat |
| 3 | Hover (SELECTEDWORK, PROFILE) | Hover, top navigation | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: nav ("Papertrail Craft Ltd", "SELECTEDWORK", "PROFILE") — kolase foto + "DREAM BABY DREAM" + "Papertrail Craft DE Papertrail Craft Ltd" — kolase panjang ke bawah (tile foto termuat dari blok warna solid). Halaman kedua Profile: teks praktik (kolom kiri) + alamat + kontak + "INSTAGRAM NEWSLETTER" — daftar press dan "CLIENTS:" (kolom kanan).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- "DREAM BABY DREAM" tidak ada di HTML SSR (0 kemunculan "DREAM"/"BABY" di HTML mentah) — teks kolase dirender lewat JS; drafting tetap mengacu laporan browser, dan headline dibangun di build seperti yang teramati di browser.
- Durasi collage fade 0.2s cubic-bezier(.215,.61,.355,1) berasal dari aturan `.lazy` di terminal — nilai terukur yang cocok dengan gerakan yang terverifikasi browser.
- `introAnim` 1.6s cubic-bezier(.215,.61,.355,1) di terminal adalah animasi intro `.project-slider`, BUKAN kolase homepage — tidak dipakai untuk baris kolase di §8A.
- Auto-scroll daftar Profile tidak terkonfirmasi dari terminal (tidak ada keyframes/marquee/interval untuk daftar di CSS/JS yang diperiksa) — tetap BELUM TERAMATI dan tidak dianimasikan di build.
- Footer homepage tidak pernah teramati — tidak dibangun di build.
- Nama font kustom tercatat di terminal (lihat INSPEKSI TERMINAL di prompt) — tidak dipakai sebagai nama font di build; build memakai keluarga generik saja.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Kata besar "FUTURE" sebagian terlihat, terpotong di tepi kiri — tidak dibangun sebagai teks terpotong di build.
- Footer homepage tidak pernah teramati di screenshot.
- Sisa daftar CLIENTS/PRESS di halaman Profile tidak teramati di screenshot — hanya nama-nama yang tercantum di bagian 7 yang dibangun.
- Satu tile taupe besar masih belum teramati termuat pada load pertama — di build tile kolase dibangun sebagai placeholder berlabel.
