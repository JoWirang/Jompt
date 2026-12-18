# Spesifikasi Replika 1:1 — Ridgeline 46 — https://ridgeline46.example

Gabungan No. 854 (DPS batch 131, Lapa; DPS #654). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. PENUH. Tidak ada modal cookie yang terlihat.

## 1. Ringkasan

- Nama situs: Ridgeline 46
- URL: https://ridgeline46.example
- Jenis: situs satu viewport berisi gambar garis isometris rak tinggi dengan model arsitektur mini, buku, tangga, dan papan bersandar. Jenis usaha tidak tertangkap dari teks yang terlihat (hanya "_arrova" dan "_a").
- Bahasa: tidak ada teks berbahasa yang tertangkap selain "_arrova" dan "_a".
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Satu viewport tetap; halaman TIDAK scroll sama sekali (scroll dan End tidak berpengaruh).
- Kiri atas: wordmark "_arrova".
- Tengah layar: gambar garis isometris rak tinggi — seluruh isi situs.
- Papan bersandar bertuliskan "_a" di bawah rak.
- Tidak ada menu, tidak ada header terpisah, tidak ada footer yang terlihat.
- Urutan halaman: wordmark "_arrova" — gambar rak.

## 3. Warna & Tipografi

- Latar putih polos; gambar garis hitam tipis; satu kata tebal hitam "_arrova" sans-serif.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Tidak ada header terpisah; hanya wordmark "_arrova" di kiri atas.
- Tidak ada navigasi yang terlihat; kanan atas kosong putih.
- Hover "_arrova": tidak ada perubahan terlihat.

## 5. Hero

- Hero = seluruh situs: gambar garis isometris rak tinggi dengan model arsitektur mini, buku, tangga, dan papan bersandar.
- Intro: huruf raksasa "Ridgeline 46" memenuhi layar saat load (tertangkap di tengah intro pada load ke-2; setelah ~15 detik berubah ke homepage). Intro ini adalah loader, TIDAK dibangun.

## 6. Section demi section

- Tidak ada section; satu viewport tetap berisi gambar rak.
- Model rumah kecil di rak tengah-kiri dan papan bersandar "_a" di bawah rak: saat hover, objek langsung terisi hitam pekat (gambar garis putih berubah hitam pekat; "_a" berubah putih) — instant swap, tanpa gerak.
- Drag rak: tidak ada rotasi atau gerakan.
- Satu-satunya tombol tanpa nama tertutup canvas sehingga tidak bisa diklik.

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- "_arrova"
- "_a"
- "Ridgeline 46" (huruf raksasa intro/loader saja; tidak dibangun)
- Teks alamat/kontak ada di page data tetapi TIDAK terlihat di screenshot mana pun — TIDAK dikutip di sini (lihat §12).

## 8. Animasi & Interaksi

- Intro/preloader huruf raksasa "Ridgeline 46": loader (BELUM).
- Hover model rumah kecil + papan bersandar "_a": isi hitam pekat seketika, tanpa gerak (BELUM).
- Hover logo "_arrova": tidak ada perubahan terlihat (BELUM).
- Drag rak: tidak ada rotasi atau gerakan (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Huruf raksasa "Ridgeline 46" (intro/preloader) | Huruf besar muncul lalu rak tampil | BELUM | tidak tercatat | Loader — TIDAK dibangun; nilai terminal (hideLogo 1,5 detik; fadeOut 0,65 detik delay 3,5 detik; dst.) terminal-only, bukan fill |
| 2 | Hover | Model rumah kecil di rak tengah-kiri + papan bersandar "_a" | Isi hitam pekat (garis putih berubah hitam; "_a" putih) | BELUM | tidak tercatat | Instant swap, tanpa gerak; KETIDAKCOCOKAN: CSS menyatakan transition 0,33 detik pada hover fill — status BELUM parent berlaku, 0,33 detik terminal-only (lihat §11) |
| 3 | Hover | Logo "_arrova" kiri atas | Perubahan apa pun | BELUM | tidak tercatat | Tidak ada perubahan terlihat; tidak ada aturan hover pada logo di CSS terminal |
| 4 | Drag | Rak (gambar isometris) | Rotasi / gerakan saat di-drag | BELUM | tidak tercatat | Tidak ada rotasi atau gerakan; tidak ada durasi drag/rotasi di CSS terminal |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman Kedua

- TIDAK ADA halaman kedua yang bisa dibuka dari kontrol yang terlihat. Klik model rumah hitam dan papan "_a" hitam tidak navigasi ke mana pun; satu-satunya tombol tanpa nama tertutup canvas dan tidak bisa diklik; tidak ada tombol menu yang terlihat (kanan atas kosong putih).
- Karena itu tidak ada halaman kedua yang dibangun (JANGAN karang).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Satu viewport tetap, halaman TIDAK scroll sama sekali — build sebagai satu viewport tanpa scroll (tinggi viewport penuh, tanpa scroll).
- Intro huruf raksasa "Ridgeline 46" = loader — TIDAK dibangun.
- Efek hover isi-hitam (§8A baris 2, BELUM): dibangun sebagai instant swap (tanpa gerak) — hover langsung mengisi hitam, "_a" berubah putih.
- KETIDAKCOCOKAN terminal vs observasi (§8A baris 2): CSS menyatakan `#models>g>*` punya `transition: .33s ease-in-out` pada fill/stroke, tetapi observasi browser mencatat isi-hitam sebagai instant swap tanpa gerak. Status BELUM parent yang berlaku; nilai 0,33 detik dicatat terminal-only di section INSPEKSI TERMINAL pada prompt, BUKAN fill §8A.
- Gambar rak = seluruh situs — dibangun sebagai placeholder ilustrasi berlabel, tanpa menggambar ulang detail isi rak yang tidak terverifikasi; model rumah dan papan "_a" dibangun sebagai elemen hover di dalam placeholder.
- Hasil final reload TIDAK TERKONFIRMASI: reload diterapkan tetapi tab berulang kali gagal mengembalikan tampilan (browser read error) bahkan setelah tunggu 10 detik; homepage sudah tertangkap dua kali sebelumnya.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal atau strip cookie yang terlihat.
- Teks alamat/kontak ada di page data tetapi TIDAK terlihat di screenshot mana pun — TIDAK dikutip sebagai copy teramati dan TIDAK dibangun di replika.
- Tidak ada H1 di homepage (temuan terminal).
