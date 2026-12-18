# Laporan Beda — Fieldnote Guild Systems (gabungan No. 459, DPS #259)

Perbandingan antara situs asli (laporan inspeksi batch 52) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Black intro/preloader → reveal | Layar hitam sepenuhnya pada load pertama, setelah scroll, di bawah (End), dan di awal load kedua; baru ter-render setelah reload + hover/waktu; lalu konten memudar/muncul | Layar hitam saat load, lalu reveal dengan 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) | Tidak — durasi layar hitam asli tidak terukur (placeholder di build); durasi reveal sesuai terminal |
| 2 | Homepage | Hero split image | Kiri interior bata + banquette kulit merah; kanan meja beton + burrata, pesto, tomat; "Fieldnote Guild Systems" di atas, "Bello. & Buono." di tengah, serif putih | Dibangun terbagi dua; foto diganti placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 3 | Homepage | Header | Hamburger kiri atas, ikon sosial kanan atas; hover tidak menghasilkan perubahan saat halaman masih hitam | Dibangun; hamburger tanpa isi menu (tidak teramati) | Tidak — isi menu tidak teramati |
| 4 | Homepage | RESTAURANTS | Bagian hitam; "Belmonte" serif putih raksasa di tengah; entri "Terrasse", "Saint-Orvel" dengan foto | Dibangun; foto entri diganti placeholder berlabel | Tidak |
| 5 | Homepage | Footer | Hitam; monogram "F" krem; kolom "RESTAURANTS" / "EN LIVRAISON UNIQUEMENT" / "LA STORIA"; "Mentions légales - Liste des allergènes" / "Crédits" (sebagian tertutup cookie box) | Dibangun lengkap | Tidak |
| 6 | Homepage | Cookie box Prancis | "Nous utilisons des cookies…" + "J'accepte" / "Je refuse" / "Changer mes préférences"; menutupi "Crédits" | Tidak ada di build (hanya di spec §12) | Tidak — cookie box tidak pernah direplika |
| 7 | Belmonte | Transisi halaman | Layar putih/kosong → layar hitam + tangan garis-putih kecil → reveal: panel kiri hitam basilika bukit garis putih + "Belmonte" miring, kanan foto pelayan dengan dua pizza | Dibangun sebagai view kedua: layar hitam + tangan garis-putih statis, lalu reveal panel kiri + placeholder foto kanan | Tidak — durasi transisi asli "tidak tercatat"; tangan statis karena browser tidak memverifikasi gerakannya |
| 8 | Belmonte | Bagian bawah | Tidak teramati | Tidak dibangun | Tidak — tidak teramati |
| 9 | Semua | Gerakan lain | Tidak ada gerakan lain yang terukur dari tangkapan layar | Statis | Tidak |
| 10 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto interior, foto meja burrata, foto entri restoran, foto pelayan dengan pizza, gambar garis basilika bukit dan tangan: diganti placeholder berlabel; tidak ada gambar asli di build.
- Cookie box Prancis: tidak pernah direplika — teksnya hanya di spec §12.
- Durasi total layar hitam intro: asli "panjang" tetapi tidak terukur sebagai satu angka — durasi hitam di build adalah placeholder implementasi; hanya durasi reveal 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) yang terukur (terminal).
- Keyframes `hand 2s infinite` tercatat di terminal, tetapi browser tidak memverifikasi tangan bergerak — tangan di build statis, dan §8A transisi Belmonte tetap "tidak tercatat".
- Isi menu hamburger dan bagian bawah halaman Belmonte: tidak teramati — tidak dibangun.
