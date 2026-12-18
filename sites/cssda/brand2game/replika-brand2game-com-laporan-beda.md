# Laporan Beda — Product Mix / PulsePlay (gabungan No. 622)

Perbandingan antara situs asli (laporan inspeksi batch 85) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi atas | logo "PulsePlay" (puzzle hijau limau), "Branded games", "Expo Games", "QR Promo", "Stickers & Emoji", "AI Studio", "For Agencies", "Order a game →", hamburger | Dibangun apa adanya; logo sebagai teks dengan "2" hijau limau | Tidak |
| 2 | Homepage | Baris judul + H1 | "← All games" / "PRODUCT MIX" / "Product Mix" / "Your products in a colourful match-3 game." / "• Puzzle" / "• For customers" / "Order this game →" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Kartu game | "• CORPORATE GAME DEMO" / "Product Mix" / "Line up three matching products." / "Level 1 of 8" / "Play ▶"; papan match-3 isometrik ungu (botol hijau, tas ungu, trainer biru, headphone oranye, wajah tersenyum) | Dibangun apa adanya; papan sebagai grid statis berlabel produk | Tidak — board statis (§11) |
| 4 | Homepage | Hover Order | "Order this game": teks dan panah berubah lavender/ungu; outline tidak berubah | Hover state: teks + panah lavender, tanpa durasi | Tidak — §8A baris 1 BELUM |
| 5 | Homepage | Hover Play | "Play ▶": tidak ada perubahan terlihat; hanya kursor jadi pointer; game tidak dimulai | Tombol statis; klik tidak memulai game | Tidak — §8A baris 2 BELUM |
| 6 | Homepage | Scroll | Tidak ada gerakan; seluruh halaman muat satu viewport | Satu layar, tidak ada animasi scroll | Tidak |
| 7 | Homepage | Footer | Ikon sosial (YouTube, TikTok, LinkedIn); pil "EN" + globe; "PulsePlay is operated by Harbour Lane Limited"; alamat tertutup kartu cookie; "©2026 Harbour Lane Limited. All rights reserved"; "Privacy Policy"; "Terms of Use"; "Cookie settings" | Dibangun apa adanya kecuali baris alamat (tertutup kartu cookie → §12) | Tidak — alamat tidak dibangun (§12) |
| 8 | All games | Halaman kedua | Bar hijau limau miring di tepi atas; "FIND YOUR GAME"; "Branded games." / "For customers. / For colleagues. / For your team."; 6 kartu terlihat (Product Mix, Brand Blocks, Connect the Team, Catch the Mood, Secret Surprise, Team in Orbit) masing-masing dengan "▶ Play demo" dan "Order this game →" | Dibangun sebagai view kedua (klik "← All games"); 6 kartu apa adanya | Tidak |
| 9 | All games | Artefak kursor | Di satu screenshot kursor menutupi "A" sehingga terbaca "FIND YOUR G^ME" | Dibangun "FIND YOUR GAME" | Tidak — artefak kursor, §11 |
| 10 | Semua | Kartu cookie | Kartu gelap kecil di tengah bawah (halaman demo dan varian kedua di "All games"), tidak diklik | Tidak ada di build | Tidak — teks kartu hanya §12 |

## Yang tidak bisa direplika (dan kenapa)

- Tidak ada animasi teramati di halaman ini (§8A 0/2, semua "tidak tercatat"); nilai animasi per-game di inspeksi terminal adalah terminal-only, bukan animasi halaman yang teramati.
- Game tidak dimainkan — board match-3 dibangun statis, tanpa gameplay.
- Kartu cookie hanya §12, tidak dibangun.
- Alamat footer tertutup kartu cookie — tidak dibangun, jangan dilengkapi (§12).
- Kartu game di bawah 6 kartu yang terlihat di "All games" — judulnya tidak dikutip di screenshot mana pun, tidak dibangun (§12).
