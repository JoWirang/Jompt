# Laporan Beda — LatticeCore

- **URL:** https://latticecore.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-28-awwwards (laporan-inspeksi-batch-28.md) + replika-oryzo-ai-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://latticecore.example) sebagai satu halaman panjang: intro load (close-up cakram gabus + lingkaran ukur putus-putus + bar dimensi oranye, lalu zoom-out ke hero), header ("LatticeCore" + "INTRO" / "FEATURES" / "PRODUCT" / "CONTACT" + tab vertikal "LatticeCore MODEL"), hero ("MADE FOR MUGS. BUILT FOR TABLES." + "LatticeCore" + body + "DESIGNED BY LUSION, THE AWARD-WINNING DESIGN STUDIO." + "The world's most unnecessarily sophisticated cork coaster." + "SCROLL TO CONTINUE" + thumbnail "LatticeCore PLAY"), "INTRO — LatticeCore ISN'T JUST A COASTER." ("IT'S A 3D MODEL. NOT A COASTER."), seksi cakram edge-on, "FEATURES" — "Powered by AI*", "Unnecessarily sophisticated", "Invisible by design", "So portable, it's wearable" (filmstrip), spread majalah ("ISSUE NO. 00124" … "LatticeCore AN OPEN-WEIGHT MODEL DESIGNED TO BE LIGHTWEIGHT AND EASY TO CARRY."), "THERMODYNAMIC STABILITY" (formula TDM + setting CREATIVE / BALANCED / DETERMINISTIC), "Now 37.9% More Circular" (RoPE), 4 kartu spek FEATURES, seksi Product ("CHOOSE YOU OWN" + "PICK YOUR COLOR"), Reviews (5 review), dan footer ("WE CAUGHT YOUR ATTENTION WITH A NON-EXISTENT PRODUCT…" + newsletter + disclaimer fiksi).
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Intro load | Close-up cakram gabus polos + lingkaran ukur putus-putus + bar dimensi oranye di atas hijau zaitun, tanpa teks; setelah ~8 detik settle ke hero | Overlay intro dengan cakram gabus (bentuk CSS) + lingkaran putus-putus + bar oranye, lalu memudar ke hero setelah beberapa detik | Keadaan loading dipertahankan; waktu transisi adalah implementasi, bukan durasi teramati. |
| 2 | Foto hero & ilustrasi | Foto top-down tatakan gabus di atas cutting mat hijau di meja kayu, dengan stylus dan craft knife; tangan memegang tatakan di frame bertepi pelangi; gambar log pohon gabus | Panel deskriptif ("[foto: tatakan gabus di atas cutting mat hijau…]", dst.) | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 3 | Rotasi 3D tatakan | Tatakan berputar 3D dari top-down ke edge-on dan kembali saat scroll | Cakram (bentuk CSS) berputar/miring mengikuti scroll via JS | Gerakan adalah implementasi; arah putaran sesuai laporan. |
| 4 | Filmstrip wearable | Filmstrip gambar bergerak horizontal melintasi seksi "So portable, it's wearable" | Strip gambar deskriptif bergerak horizontal via animasi CSS | Gerakan adalah implementasi; isi strip adalah panel deskriptif, bukan gambar asli. |
| 5 | Pil thank-you berputar | Cincin pil gelap berputar bertuliskan "MERCI", "GRAZIE", "多謝", "SALAMAT PO", "ДЯКУЮ", "GRACIAS" | Cincin pil dengan 6 label yang sama, berputar via animasi CSS | Label pil verbatim; gerakan adalah implementasi. |
| 6 | Seksi Product | Dari text layer halaman; tidak tercapai sebagai pemberhentian visual yang berbeda saat scroll; nama warnanya tidak terbaca | Ditampilkan dengan kotak caveat kuning: "CHOOSE YOU OWN" + "PICK YOUR COLOR" + teks yang terbaca + catatan nama warna tidak terbaca | Preseden Bulgari (batch 25): konten teks-halaman ditampilkan dengan caveat, bukan sebagai konten tampil yang terverifikasi. |
| 7 | Baris terpotong | Akhir kartu "100% PLANT-BASED" ("bull…"), akhir kutipan GOL D. ROGER ("togethe"), akhir baris kartu power-draw ("guilt f…"), akhir disclaimer ("NO PRODUCTS ARE FOR"), baris Product ("…is the best model out there. Trust me bro.", "…present LatticeCore") | Semua ditampilkan persis sampai titik terpotong, dengan penanda [terpotong di sini] | Tidak ada yang dilengkapi. |
| 8 | Kontradiksi | "Powered by AI*" / "the best model out there" / "AN OPEN-WEIGHT MODEL" vs "*No, it isn't…" dan footer "produk tidak ada dan tidak dijual"; "37.9% More Circular" vs "Perfectly Round, Seriously"; "[ 4.9/5 ]" / "[ 364 ]" vs rating individual 5/5 ×4 dan 4.5/5 | Kedua sisi ditampilkan apa adanya | Tidak direkonsiliasi. |
| 9 | Typo asli | "CHOOSE YOU OWN" (bukan "YOUR"), "DESIGNED TO BE STARDOUT", "spacewithout", "GENERAL ENQUIRES:" (bukan "ENQUIRIES") | Disalin persis seperti di laporan | Typo tidak diperbaiki. |
| 10 | Warna | Latar krem/beige hangat, panel hijau zaitun/gelap, heading hitam, aksen oranye, frame pelangi, seksi reviews cokelat gelap | Nama warna CSS deskriptif saja (beige, darkolivegreen, olive, black, darkorange, orange, saddlebrown, white, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | TIDAK ADA harga di mana pun di situs | Tidak ada harga di build | Tidak dikarang. |
| 12 | Banner cookie | Tidak ada banner cookie yang terlihat | Tidak ada banner cookie di build | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA nama warna di seksi Product ("PICK YOUR COLOR") — tidak terbaca di tampilan, tidak dikarang.
- TIDAK ADA kelanjutan baris yang terpotong (kartu plant-based, kutipan GOL D. ROGER, baris power-draw, disclaimer, baris Product) — hanya sampai titik terpotong.
- TIDAK ADA efek klik "INTRO" / "FEATURES" / "CONTACT", "LatticeCore PLAY", "LatticeCore MODEL", "Copy URL", "Subscribe to newsletter", link footer, dan pemilih warna — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA hasil interaksi selain klik "PRODUCT" di nav yang melompat ke area reviews.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.
