# Spesifikasi Replika 1:1 — Ridgeline Collective World — https://ridgelinecollective.example

Gabungan No. 631 (DPS batch 87, CSSDA; DPS #431). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll penuh 4× (naik-turun), hover 2×, halaman kedua "Enter the world →" (view internal, URL tetap). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Cookie strip kecil terlihat di tengah halaman, tidak ada tombolnya yang diklik.

## 1. Identitas

- Nama situs: Ridgeline Collective
- URL: https://ridgelinecollective.example
- Jenis: satu view layar penuh + view meadow 3D internal (URL tetap), satu halaman.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; cookie strip kecil terlihat di tengah halaman.

## 2. Struktur

- Satu view layar penuh saja — scroll tidak membuka section apa pun.
- Kanan atas: "Italiano".
- Tengah: beruang kartun besar, dengan "Ridgeline Collective" tertulis di layar kecil di perutnya.
- Di bawah beruang: heading, tombol, dan catatan suara.
- Klik "Enter the world →" mengganti view ke meadow 3D yang lebar (URL tetap).
- Urutan halaman: "Italiano" — beruang — heading — tombol "Enter the world →" — "Best with the sound on"; view kedua: meadow 3D dengan beruang kecil di tengah.

## 3. Warna

- Adegan meadow 3D hijau pucat dan krem.
- Beruang kartun besar berwarna cokelat di tengah.
- Huruf bulat gelap di atas latar pucat.
- Tombol pill gelap.
- Hover tombol memunculkan outline oranye hangat di sekeliling tombol gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading "The world of Ridgeline Collective is ready!" memakai huruf bulat gelap besar.
- "Ridgeline Collective" kecil tertulis di layar di perut beruang.
- "Italiano" kecil di kanan atas.
- "Best with the sound on" kecil di bawah tombol.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu view penuh mengisi seluruh viewport; scroll 4× naik-turun tidak mengubah apa-apa.
- Beruang di tengah, heading dan tombol di bawahnya.
- View kedua (meadow): pemandangan lebar dengan jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, dan beruang kecil di tengah.

## 6. Komponen

- Kanan atas: "Italiano".
- Tengah: beruang kartun besar cokelat; layar kecil di perutnya bertuliskan "Ridgeline Collective".
- Heading: "The world of Ridgeline Collective is ready!"
- Tombol pill gelap: "Enter the world →".
- Di bawah tombol: "Best with the sound on".
- View kedua: meadow 3D — jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, beruang kecil di tengah; satu-satunya teks yang terbaca "Ridgeline Collective" kecil di perut beruang; papan penunjuk (signpost) di adegan itu tidak terbaca.
- Cookie strip: kotak kecil di tengah halaman (lihat §12).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Kanan atas: "Italiano"
- Perut beruang: "Ridgeline Collective"
- Heading: "The world of Ridgeline Collective is ready!"
- Tombol: "Enter the world →"
- Di bawah tombol: "Best with the sound on"
- View kedua: "Ridgeline Collective" (kecil, di perut beruang)

## 8. Animasi

- Tidak ada animasi yang terukur di layar; durasi "tidak tercatat".
- Hover 1 — "Enter the world →": outline oranye hangat muncul di sekeliling tombol gelap (perubahan warna, tanpa gerak).
- Hover 2 — "Italiano": tidak ada perubahan warna atau bentuk yang terlihat di screenshot, hanya kursor berubah jadi pointer.
- Klik "Enter the world →": view berganti ke meadow 3D; tukar view instan, transisi tidak teramati.
- Scroll: tidak ada efek — 4× scroll penuh naik-turun membiarkan view yang sama tidak berubah.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Efek | Status | Durasi | Catatan |
|-----|--------|--------|------|--------|--------|---------|
| 1 | Hover | Tombol "Enter the world →" | Outline oranye muncul di sekeliling tombol | BELUM | tidak tercatat | Perubahan warna, tanpa gerak |
| 2 | Hover | "Italiano" | Tanpa perubahan | BELUM | tidak tercatat | Hanya kursor berubah jadi pointer |
| 3 | Klik | Tombol "Enter the world →" | Ganti view ke meadow 3D (URL tetap) | BELUM | tidak tercatat | Tukar view instan, transisi tidak teramati |
| 4 | Scroll | Seluruh halaman | Tidak ada efek | BELUM | tidak tercatat | Satu view penuh, 4× scroll tidak berubah |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- "Enter the world →" diklik sebagai halaman kedua. URL tidak berubah — tetap https://ridgelinecollective.example — tetapi view berubah ke meadow 3D yang lebar: jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, dan beruang kecil di tengah.
- Satu-satunya teks yang terbaca di view itu adalah "Ridgeline Collective" kecil di perut beruang; papan penunjuk (signpost) di adegan itu tidak terbaca.
- View meadow ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Enter the world →" mengganti view; tidak ada navigasi kembali yang teramati).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Tidak ada baris §8A yang Terverifikasi untuk situs ini (0/4) — tidak ada fill durasi, tidak ada stand-in.
- "Best with the sound on" — build TANPA audio (nol elemen audio); teks dibangun apa adanya sebagai catatan saja.
- Gambar beruang sempat di-flag unavailable oleh pengecekan gambar browser (220 × 312 piksel, di posisi beruang, pada kedua load homepage), meskipun beruang terlihat di screenshot — build memakai placeholder berlabel seperti biasa; gambar asli tidak bisa dipakai.
- Cookie strip kecil di tengah halaman — teksnya hanya di §12, TIDAK dibangun di build.
- Papan penunjuk (signpost) di view meadow tidak terbaca — tidak dibangun; hanya "Ridgeline Collective" kecil di perut beruang yang dibangun di view kedua.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Cookie strip (kotak kecil di tengah halaman) — TIDAK dibangun; teksnya: "Will you help us see how the world is used? With your consent we use Google Analytics." / "Yes, that's fine" / "No, thanks" / "Cookie policy". Tidak ada tombolnya yang diklik.
- Papan penunjuk (signpost) di view meadow — tidak terbaca di screenshot — tidak dibangun.
- Bentuk Italia tombol di HTML statis ("Entra nel mondo", dari inspeksi terminal) — bukan yang teramati di browser — tidak dibangun; yang dibangun "Enter the world →" seperti teramati.
- Elemen intro logo dan adegan arcade/meadow dari CSS terminal (intro logo, animasi rt-*, cp-*, hc-*, wd-coin, arcload) — tidak teramati di screenshot observasi homepage — tidak dibangun.
- Tidak ada teks yang terpotong di situs ini — semua teks terlihat sepenuhnya terbaca.
- Tidak ada banner cookie selain strip kecil di atas; tidak ada newsletter pop-up atau chat widget yang terlihat.
