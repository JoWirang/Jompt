# Laporan Beda — Medium OpenDesk Learn Lab (gabungan No. 532)

Perbandingan antara situs asli (laporan inspeksi batch 67) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll fade kartu | Kartu fade/slide masuk saat memasuki viewport | Reveal via IntersectionObserver, opacity 520ms ease + transform 680ms cubic-bezier(0.34, 1.56, 0.64, 1), stagger 70ms/kartu (maks. 420ms), dari translateY(34px) scale(0.96) | Tidak — nilai terukur dari CSS situs (§8A baris 3, Terverifikasi) |
| 2 | Homepage | Jam footer live | Jam berdetak, waktu berubah antar tampilan | JS nyata berdetak tiap 1 detik (`setInterval(tick, 1000)`), format 12-jam | Tidak — nilai terukur dari `app.js` (§8A baris 4, Terverifikasi) |
| 3 | Homepage | Load-in kartu | Load pertama hanya judul; load kedua kartu sudah bertumpuk di atas judul | Kartu dirender langsung di tempatnya, tanpa animasi load-in | Tidak — headline mask reveal 920ms bersifat terminal-only; §8A baris 1 tetap BELUM |
| 4 | Homepage | Hover-expand kartu | Kartu melurus, outline hitam dashed, membesar, deskripsi + ↗ muncul; mengempis saat kursor menjauh | Expanded state sebagai :hover (melurus ke 0°, border 2px dashed hitam, membesar, deskripsi + ↗ muncul); transisi hover memakai stand-in 0.25s | Tidak — nilai terminal 220ms tidak dipetakan; §8A baris 2 tetap BELUM; transisi stand-in di-disclose di §11 spec |
| 5 | Homepage | Rotasi kartu saat hover | Observasi: kartu "melurus"; CSS terminal: rotasi genap 2°→4° / ganjil −2°→−4° | Build mengikuti observasi (melurus ke 0°) | Tidak — kontradiksi dicatat dua arah di §11 spec, tanpa direkonsiliasi |
| 6 | Homepage | Warna kartu | Kartu pastel — pink, kuning krem pucat, lilac, biru muda, hijau muda, peach pucat — tanpa pemetaan per kartu | Warna pastel dipakai bergiliran mengikuti urutan palet tersebut | Tidak — pemetaan per kartu adalah stand-in, di-disclose di §11 spec |
| 7 | Homepage | Slider "Rarity level" | Kontrol slider dengan kenop di ujung kiri; label dan nilai angka tidak terlihat; tidak diklik | Kontrol visual statis tanpa label dan tanpa fungsi | Tidak — efek tidak dites (§12) |
| 8 | Homepage | Toggle mode warna | Kontrol garis hitam tipis + kenop bundar; tidak diklik, efek tidak dites | Kontrol garis-tipis-berkenop di bar atas dibangun sebagai slider statis tanpa fungsi | Tidak — efek tidak dites (§12); laporan tidak memisahkan penampakan toggle dari slider "Rarity level" |
| 9 | Homepage | Logo diamond "MR" | Gambar kecil diamond pink "MR" | Dibangun ulang sebagai bentuk diamond dengan teks "MR" | Tidak — gambar asli tidak tersedia |
| 10 | Homepage | Blok email "WHAT'S NEXT?" | Kolom email placeholder "hello@opendesklearnlab.example" + tombol "Get notified" (tidak dipakai) | Kolom input + tombol yang sama; form tidak dikirim ke mana pun | Tidak — konten halaman asli; tidak ada form yang diisi saat observasi |
| 11 | Halaman kedua | ADVICE WANTED (017) | Menaut ke situs eksternal https://opendesklearnlab.example | Tidak dibangun; kartu tidak menaut ke URL eksternal (tidak ada href eksternal di build) | Tidak — halaman eksternal hanya didokumentasikan sebagai URL (§9) |
| 12 | Semua | Harga | Tidak ada harga di homepage | Tidak ada harga di build | Tidak |
| 13 | Semua | Cookie / pop-up / chat | Tidak ada modal cookie, pop-up, atau chat widget yang terlihat | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Load-in kartu: tidak dibangun sebagai animasi; nilai headline mask reveal 920ms bersifat terminal-only.
- Hover-expand: dibangun sebagai state :hover, tetapi §8A tetap BELUM; transisi hover di build memakai stand-in 0.25s (nilai terminal 220ms tidak dipetakan).
- Warna per kartu: palet pastel dipakai bergiliran sebagai stand-in; pemetaan warna asli per kartu tidak tercatat di laporan.
- Slider "Rarity level" dan toggle mode warna: efeknya tidak dites; dibangun sebagai kontrol visual statis tanpa fungsi.
- Halaman kedua eksternal (opendesklearnlab.example): hanya URL yang didokumentasikan, tidak dibangun.
- Harga: tidak ada yang teramati; tidak ada harga di build.
