# Spesifikasi Replika 1:1 — Product Mix / PulsePlay — https://pulseplay.example

Gabungan No. 622 (DPS batch 85, CSSDA; DPS #422). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, halaman dimuat 2× (identik), di-scroll penuh (halaman muat satu viewport; End tidak bergerak lebih jauh), hover 2×, satu halaman kedua dibuka ("All games"). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Kartu cookie kecil di tengah bawah, tidak menutupi halaman, tidak diklik.

## 1. Identitas

- Nama situs: PulsePlay
- URL: https://pulseplay.example
- Jenis: situs demo game bermerek (branded games) — halaman demo satu game (match-3) + halaman kedua daftar game (internal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; kartu cookie kecil, tidak diklik.

## 2. Struktur

- Bar atas: logo + menu + tombol "Order a game →" + hamburger.
- Baris judul: "← All games" / "PRODUCT MIX" (mono kecil) + H1 "Product Mix" + deskripsi + pil + tombol "Order this game →".
- Kartu game besar: papan match-3 isometrik ungu dengan produk.
- Footer: ikon sosial, pil bahasa "EN", teks operator, alamat (tertutup kartu cookie, §12), copyright, tautan legal.
- Halaman kedua "All games": daftar "Branded games." dengan kartu-kartu game.
- Urutan halaman: bar atas — baris judul — kartu game — footer.

## 3. Warna

- Background navy/ungu sangat gelap; heading besar tebal putih; deskripsi lebih kecil abu-abu; hijau limau hanya sebagai aksen (logo, segitiga di "Play demo"); tombol "Play" lilac/lavender pucat; label kecil mono gaya mesin ketik abu-abu; tombol persegi panjang membulat dengan outline tipis.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- H1 besar tebal putih sans-serif, rata kiri.
- Deskripsi lebih kecil abu-abu sans-serif.
- Label kecil mono gaya mesin ketik abu-abu, huruf kapital.
- Logo "PulsePlay": "brand" putih, "2" hijau limau, "game" putih.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar: seluruh halaman, footer termasuk, terlihat dalam satu viewport; tidak ada section di bawah footer.
- Bar atas, lalu baris judul, lalu satu kartu game besar mengisi sebagian besar viewport, lalu footer di bawah.
- Kartu game: papan match-3 isometrik ungu dengan produk (botol hijau, tas ungu, trainer biru, headphone oranye, wajah tersenyum).
- Halaman kedua: tiga kartu per baris.

## 6. Komponen

- Navigasi atas: logo "PulsePlay" (puzzle hijau limau, "brand" putih, "2" hijau limau), link "Branded games", "Expo Games", "QR Promo", "Stickers & Emoji", "AI Studio", "For Agencies", tombol pil outline "Order a game →", tombol hamburger kanan atas.
- Baris judul: "← All games" (pil outline, kiri) / "PRODUCT MIX" (mono kapital kecil abu-abu, kanan).
- H1 "Product Mix" / "Your products in a colourful match-3 game." (abu-abu, kanan H1).
- Pil: "• Puzzle", "• For customers". Tombol, kanan: "Order this game →".
- Kartu game: "• CORPORATE GAME DEMO" (pil kecil), "Product Mix" (besar putih), "Line up three matching products.", divider, "Level 1 of 8", tombol lilac pucat "Play ▶".
- Footer: ikon sosial (YouTube, TikTok, LinkedIn) dalam kotak outline; pil "EN" dengan ikon globe; "PulsePlay is operated by Harbour Lane Limited"; "Headquarters: 7/F, MW Tower, 111 Bonham Strand, Sheung W…" — sisanya tertutup kartu cookie; "©2026 Harbour Lane Limited. All rights reserved"; "Privacy Policy"; "Terms of Use"; "Cookie settings".
- Halaman kedua "All games": bar hijau limau miring tipis di tepi paling atas; "FIND YOUR GAME"; "Branded games." / "For customers. / For colleagues. / For your team."; kartu game (lihat §7).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi atas: "PulsePlay" / "Branded games" / "Expo Games" / "QR Promo" / "Stickers & Emoji" / "AI Studio" / "For Agencies" / "Order a game →"
- "← All games" / "PRODUCT MIX"
- H1: "Product Mix" / "Your products in a colourful match-3 game."
- Pil: "• Puzzle" / "• For customers" / tombol "Order this game →"
- Kartu game: "• CORPORATE GAME DEMO" / "Product Mix" / "Line up three matching products." / "Level 1 of 8" / "Play ▶"
- Footer: "EN" / "PulsePlay is operated by Harbour Lane Limited" / "©2026 Harbour Lane Limited. All rights reserved" / "Privacy Policy" / "Terms of Use" / "Cookie settings"
- Halaman kedua "All games": "FIND YOUR GAME" (di satu screenshot kursor menutupi "A", jadi terbaca "FIND YOUR G^ME" — artefak kursor, lihat §11) / "Branded games." / "For customers." / "For colleagues." / "For your team."
- Kartu halaman kedua (6 kartu terlihat):
  - "Product Mix" — "Match products from your brand's collection." — "8 levels", "Puzzle".
  - "Brand Blocks" — "Complete rows of blocks and score points." — "6 levels", "Falling blocks".
  - "Connect the Team" — "Connect the team's stations into one route." — "8 levels", "Puzzle".
  - "Catch the Mood" — "Catch fruit and put your products in play." — "5 levels", "Arcade".
  - "Secret Surprise" — "Match the pairs to reveal a birthday message from the team." — "5 levels", "Memory game".
  - "Team in Orbit" — "Assign tasks to departments and play as a team." — "5 levels", "Quiz".
  - Masing-masing kartu: ilustrasi, judul, deskripsi, tag kecil dan dua tombol ("▶ Play demo" dan "Order this game →").

## 8. Animasi

- Scroll: tidak ada gerakan — seluruh halaman, footer termasuk, terlihat dalam satu viewport. Tidak ada animasi scroll terlihat.
- Hover 1 — "Order this game": teks dan panah berubah lavender/ungu; outline tombol tidak berubah; tidak ada yang lain berubah.
- Hover 2 — "Play ▶" di kartu game: tidak ada perubahan terlihat — tombol lilac pucat tetap sama; hanya kursor berubah jadi pointer. (Game tidak dimulai.)
- Papan match-3 statis di screenshot. Tidak ada animasi teramati di halaman ini.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua baris §8A "tidak tercatat".

### 8A. Daftar per-animasi

1. Hover — "Order this game" — teks + panah berubah lavender/ungu — BELUM — tidak tercatat — Hover state (warna)
2. Hover — "Play ▶" — tanpa perubahan — BELUM — tidak tercatat — Tanpa perubahan terlihat; hanya kursor berubah jadi pointer

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- "All games" — internal: https://pulseplay.example
- Bar hijau limau miring tipis di tepi paling atas.
- "FIND YOUR GAME" / "Branded games." (besar putih tebal, titik hijau limau) / "For customers. / For colleagues. / For your team."
- Tiga kartu per baris; 6 kartu terlihat di screenshot (teks kartu di §7); masing-masing dengan dua tombol ("▶ Play demo" dan "Order this game →").
- Varian kartu cookie kedua muncul di halaman ini (teks §12, tidak diklik).
- Halaman kedua ini dibangun di build sebagai view kedua (klik "← All games"; kembali via "← All games" / logo).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- "FIND YOUR G^ME" adalah artefak kursor menutupi huruf A — teks yang dibangun "FIND YOUR GAME", artefaknya dicatat di sini.
- Game tidak dimainkan — board match-3 dibangun statis (papan produk, tanpa gameplay); tombol "Play ▶" tidak memulai game.
- Kartu cookie kecil di tengah bawah, tidak menutupi halaman — teks kartu hanya §12, tidak dibangun.
- Tidak ada stand-in berdurasi di build ini (tidak ada animasi teramati; tidak ada nilai stand-in yang dinyatakan).
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Kartu cookie halaman demo — teks hanya di sini, TIDAK dibangun: "Cookies" / "We use cookies to keep the site working and, with your consent, to measure visits." Tombol: "Cookie settings", "Decline", "Allow statistics" (terakhir hijau limau).
- Kartu cookie halaman "All games" — teks hanya di sini, TIDAK dibangun: "Cookies" / "Essential cookies keep the site working. With your consent, Google Analytics measures visits and Microsoft Clarity records sessions on Expo and QR Promo." Tombol: "Learn more", "Essential only", "Accept statistics".
- Alamat footer "Headquarters: 7/F, MW Tower, 111 Bonham Strand, Sheung W…" — sebagian tertutup kartu cookie, sisanya di belakang kartu dan tidak dikutip → tidak dibangun, jangan dilengkapi.
- Kartu game lain di halaman "All games" di bawah 6 kartu yang terlihat — judulnya tidak dikutip di screenshot mana pun → tidak dibangun.
- Gameplay match-3 — game tidak dimainkan saat observasi; board dibangun statis.
