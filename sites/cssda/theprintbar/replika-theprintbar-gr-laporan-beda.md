# Laporan Beda — Cairn Provisions Systems (gabungan No. 626)

Perbandingan antara situs asli (laporan inspeksi batch 86) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "Make stickers" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 2 | Homepage | Hover "Stickers" nav | Tidak ada perubahan terlihat | Tanpa perubahan saat hover; klik membuka view kedua (halaman stiker) | Tidak — §8A BELUM |
| 3 | Homepage | Section muncul saat masuk viewport | Section muncul saat masuk viewport | Section tampil langsung, tanpa animasi reveal | Tidak — §8A BELUM ("tidak tercatat"); tidak ada stand-in |
| 4 | Homepage | Header fixed + pill "-10% first order" fixed | Header tetap fixed di atas; pill tetap fixed kiri bawah | Header dan pill dibangun fixed | Tidak — §8A BELUM |
| 5 | Homepage | Discount pop-up load pertama | Muncul menutupi tengah halaman; ditutup via X | Tidak dibangun (§12 saja) | Tidak — §8A BELUM; pop-up tidak pernah dibangun |
| 6 | Homepage | Bar atas, header, hero | "Free shipping in Greece on orders over €70"; H1 "Stickers, e-shop packaging & laser-cut creations with your design."; "Online Cairn Provisions Systems shop · Greece"; "Make stickers" / "All products"; "☆ 5.0 on Google", "Free proof", "Own workshop" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Banner Natal | "Christmas cards with your logo", "26 ready designs or your own · matt 300 gsm · from 50 pieces", "See designs →" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Grid kategori | 7 kartu dengan harga "from €0.03" sampai "from €4.50" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Panel QR | "Create a free QR code", "From link or text · PNG · free", "Make a QR code →", "QR codes are free forever.", "No email needed." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Ready packs | Starter €15.00 (was €20.00), Basic €29.00 (was €39.00), Pro €49.00 (was €69.00) | Dibangun apa adanya | Tidak |
| 11 | Homepage | How it works + panduan stiker | 4 langkah masing-masing | Dibangun apa adanya | Tidak |
| 12 | Homepage | Kartu "Free QR code", "Packaging that sells", "Cards that get opened", "Christmas cards" | Hanya judul yang dikutip di observasi | Hanya judul yang dibangun, dengan placeholder berlabel; isi tidak dikarang | Tidak — isi tidak teramati (§11) |
| 13 | Homepage | "What customers are saying", "Why Cairn Provisions Systems?", "Ready to Cairn Provisions Systems?" | Judul section teramati; isi tidak dikutip verbatim | Hanya judul yang dibangun, dengan placeholder berlabel; isi/testimoni tidak dikarang | Tidak — isi tidak teramati (§11) |
| 14 | Homepage | Footer | Alamat, telepon, email, tautan; copyright sebagian tertutup cookie strip | Dibangun apa adanya; baris copyright tidak dilengkapi | Tidak — §12 |
| 15 | Homepage | Cookie strip | Strip kecil bawah tengah; "Necessary only" / "Accept" tidak diklik | Tidak dibangun (§12 saja) | Tidak — banner cookie tidak pernah dibangun |
| 16 | Stickers | Heading halaman kedua | "Custom sticker printing w…" terpotong oleh cookie strip | Dibangun terpotong persis "Custom sticker printing w…" | Tidak — tampilkan terpotong (§12) |
| 17 | Stickers | 8 kartu stiker | "Round stickers — from€0.06 / pc" dst., tanpa spasi setelah "from" | Dibangun apa adanya, "from€0.06" tanpa spasi | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- §8A 0/5 Terverifikasi — semua baris BELUM, semua durasi "tidak tercatat": tidak ada nilai terminal yang masuk §8A (nilai terminal `fxup .6s`, `wpin .35s`, `.wbadge .2s`, marquee `mq 40s` semuanya kandidat / terminal-only, bukan fill).
- Tidak ada stand-in untuk situs ini: build tidak memakai durasi/interval apa pun; section tampil langsung.
- Cookie strip dan discount pop-up tidak dibangun — teksnya hanya di §12.
- Isi kartu-kartu, testimoni, "Why Cairn Provisions Systems?" dan "Ready to Cairn Provisions Systems?" tidak dikutip verbatim di observasi — tidak dikarang; hanya judul + placeholder berlabel yang dibangun.
- Foto hero/produk asli tidak bisa dipakai — build memakai placeholder berlabel.
