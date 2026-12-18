# Spesifikasi Replika 1:1 — Iris Lindholm 75 — https://irislindholm75.example

Gabungan No. 780 (DPS batch 116, Landbook; DPS #580). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, halaman kedua dibuka. Observasi PARTIAL. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang terlihat.

## 1. Identitas

- Nama situs: Iris Lindholm 75
- URL: https://irislindholm75.example
- Jenis: studio desain interior / arsitektur — portofolio proyek hunian, ditampilkan sebagai tumpukan foto full-screen.
- Bahasa: Inggris.
- Observasi PARTIAL: homepage lengkap sebagai tumpukan foto, tetapi load pertama tertahan lama di layar loading; beberapa foto muncul dulu sebagai placeholder pucat; foto pertama tanpa judul terlihat; halaman kedua hanya foto tanpa judul.

## 2. Struktur

- Header: titik biru kecil di kiri atas, "Iris Lindholm 75" huruf kapital kecil biru di kanan atas; "Menu" terlihat di dalam lingkaran biru pucat di kiri atas pada tampilan reload.
- Homepage: tumpukan vertikal foto interior full-screen, masing-masing dengan nama proyek berhuruf serif putih besar di kiri bawah.
- Footer: garis biru dengan "©2026", "Instagram" dan "Site Credit".
- Urutan halaman: header — tumpukan foto proyek full-screen (Los Arcos sampai Hudson Farmhouse) — footer biru.

## 3. Warna

- Foto interior full-screen; judul proyek putih; aksen biru pada titik, "Iris Lindholm 75", dan garis footer; layar loading putih pucat dengan huruf "B" biru di dalam outline oval ganda; placeholder foto krem pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama proyek berhuruf serif putih besar di kiri bawah tiap foto; "Iris Lindholm 75" huruf kapital kecil di kanan atas.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris di atas foto: titik biru kiri, "Iris Lindholm 75" kanan.
- Tiap proyek menempati satu layar penuh (foto full-screen) dengan judul di kiri bawah.
- Footer garis biru satu baris di bawah tumpukan foto.

## 6. Komponen

- Header: titik biru kecil, "Iris Lindholm 75", "Menu" (di dalam lingkaran biru pucat pada tampilan reload).
- Tumpukan foto: 10 judul proyek terlihat, masing-masing satu layar penuh.
- Footer: "©2026", "Instagram", "Site Credit".
- Overlay transisi halaman: huruf "B" biru yang memudar di atas foto saat pindah halaman.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header dan footer: "Iris Lindholm 75" / "Menu" (terlihat di dalam lingkaran biru pucat di kiri atas pada tampilan reload) / "©2026" / "Instagram" / "Site Credit"
- Judul proyek yang terlihat di screenshot, sesuai urutan halaman: "Los Arcos" / "Grove Townhouse" / "Lenox House" / "Sea Ranch Lakes" / "Ponte Vedra" / "The Roads" / "Sound Shore" / "John Lord House" / "San Juan" / "Hudson Farmhouse"
- Foto full-screen pertama (ruang tamu berpanel kayu dengan sofa krem dan bunga kuning) tidak ada judul yang terlihat di screenshot-nya.

## 8. Animasi

- Preloader "B" di layar loading putih pucat, sekitar 35 detik menunggu sebelum foto pertama muncul (BELUM — loading indicator).
- Transisi halaman: overlay logo "B" biru memudar di atas foto saat pindah ke Lenox House (Terverifikasi, §8A r2).
- Scroll: halaman menjepret (snap) antar foto proyek full-screen (BELUM — perilaku scroll, bukan animasi berdurasi).
- Foto proyek muncul dulu sebagai placeholder krem pucat, lalu termuat setelah scroll (BELUM).
- Hover: "Menu" dot dan judul "Lenox House" — tidak ada perubahan warna, underline, atau ukuran yang terlihat (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Preloader "B" | Layar loading putih pucat dengan "B" biru di dalam outline oval ganda, memudar saat foto pertama muncul | BELUM | tidak tercatat | Loading indicator; tunggu ~35 detik adalah waktu muat, bukan durasi animasi; nilai terminal hanya terminal-only |
| 2 | Navigasi | Overlay "B" saat pindah halaman | Logo "B" biru memudar di atas foto saat pindah ke Lenox House | Terverifikasi | 0,4 detik | Fade overlay (fill terminal); hilang dalam tunggu 10 detik di observasi adalah waktu muat halaman, bukan durasi fade |
| 3 | Scroll | Tumpukan foto full-screen | Halaman menjepret (snap) antar foto proyek full-screen | BELUM | tidak tercatat | Perilaku scroll, bukan animasi berdurasi; nilai terminal hanya terminal-only |
| 4 | Load/scroll | Foto proyek | Foto muncul dulu sebagai placeholder krem pucat, lalu termuat | BELUM | tidak tercatat | Nilai terminal hanya terminal-only |
| 5 | Hover | "Menu" dot dan judul "Lenox House" | Tidak ada perubahan warna, underline, atau ukuran yang terlihat | BELUM | tidak tercatat | Nilai terminal hanya terminal-only |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Lenox House — https://irislindholm75.example — dibangun sebagai view terpisah di file yang sama.
- Teks kunci yang terlihat (verbatim dari screenshot): setelah diklik, overlay logo "B" biru memudar di atas foto; setelah tunggu 10 detik halaman hanya menampilkan foto ruang tamu Lenox dengan header yang sama ("Iris Lindholm 75" dan titik biru), dan tidak ada teks judul proyek yang terlihat di screenshot atas itu.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Stand-in: preloader TIDAK dibangun (loading indicator, §8A r1 BELUM) — build langsung menampilkan tumpukan foto.
- Stand-in: foto pertama tanpa judul terlihat — build menampilkan foto pertama sebagai placeholder berlabel tanpa judul, seperti teramati.
- Stand-in: scroll snap dicatat di sini — build berupa tumpukan foto full-screen (satu proyek per layar); snap tidak dibangun sebagai perilaku scroll.
- "Aspen Mountain Retreat" TIDAK dikutip dan TIDAK dibangun — judul itu tidak terlihat di screenshot mana pun (posisinya di antara Ponte Vedra dan The Roads hanya dari page data, bukan screenshot-verified).
- Halaman Lenox House hanya foto, tanpa judul — build menampilkan foto Lenox tanpa judul, seperti teramati; overlay "B" memudar 0,4 detik saat pindah ke view Lenox (nilai terukur terminal, §8A r2).
- Foto-foto yang muncul sebagai placeholder krem pucat lalu termuat — build memakai placeholder berlabel krem pucat untuk tiap foto.
- Tidak ada kontradiksi internal yang ditemukan di situs ini.
- Tidak ada cookie banner, pop-up, atau modal yang terlihat di screenshot.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Preloader "B" di layar loading — TIDAK dibangun (loading indicator).
- "Aspen Mountain Retreat" — tidak screenshot-verified, tidak dikutip, tidak dibangun.
- Judul foto pertama — tidak ada judul yang terlihat di screenshot, tidak dibangun.
- Judul proyek di halaman Lenox House — tidak ada teks judul yang terlihat di screenshot atas halaman itu, tidak dibangun.
- Scroll snap (§8A r3, BELUM), placeholder foto → load (§8A r4, BELUM), hover (§8A r5, BELUM): durasi tidak tercatat — nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- Tampilan selain desktop — not verified, tidak dibangun.
