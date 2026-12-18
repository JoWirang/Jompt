# Spesifikasi Replika 1:1 — Forma Studio Plus — https://formastudioplus.example

Gabungan No. 368 (DPS-500 #168, DPS batch 34, Godly). Diobservasi live 27 Nov 2026, browser cloud, viewport desktop 1919×998. Homepage dimuat 2× (load awal + reload), ditunggu tambahan ~20 detik dalam dua kali tunggu, upaya scroll dilakukan, tombol "ENTER" dicoba di-hover dan diklik berdasarkan referensi (ditolak sebagai "covered"), lingkaran tengah ditahan 3 detik di halaman kedua, satu halaman kedua dibuka lewat navigasi langsung. Tidak ada form yang diisi, tidak ada login, tidak ada banner cookie yang diterima/ditutup.

## 1. Identitas

- Nama situs: Forma Studio Plus (Forma Studio Plus).
- URL: https://formastudioplus.example
- Jenis: studio / portofolio.
- Bahasa: Inggris.
- Entry-gated: situs tidak pernah lolos dari entry gate di browser ini. BUKAN login-gated, bukan age gate, bukan blokir bot atau DNS/timeout — kontrol "ENTER" tertutup/tidak responsif dan gate tidak pernah terbuka pada kedua muatan meski garis loading sudah mencapai lebar penuh.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hitam, teks putih, garis putih tipis pada persegi panjang entry.
- Hurufnya sans-serif polos, berjarak, huruf kapital semua, kecil dan ringan.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header, menu, atau footer yang terlihat dan bisa dijangkau.
- Hanya ada entry gate; tombol "ENTER" dan "PLAY PAUSE" hanya ada di page code.

## 4. Hero

- Tidak ada hero terpisah; seluruh layar adalah entry gate.

## 5. Isi homepage

- Layar penuh hitam pekat dengan satu persegi panjang horizontal bergaris tipis di tengah.
- Di dalam persegi panjang, di kiri: "Forma Studio Plus".
- Di tengah persegi panjang: sebuah lingkaran kecil.
- Di sepanjang tepi bawah persegi panjang: sebuah garis progres tipis.
- Di bawah gate, dengan teks sangat kecil: "By entering you agree to the use of cookies and third-party services." (tautan "cookies and third-party services" tidak diklik).
- Kata "ENTER" (ada di page code sebagai tombol) tidak terlihat di layar.
- Tidak ada harga.

## 6. Footer

- Tidak ada footer yang terlihat; hanya teks kecil di bawah gate (lihat §5).

## 7. Halaman kedua — https://formastudioplus.example

- Judul halaman: "MERIDIAN MOTORS MODEL NEUTRAL III MOTION — Forma Studio Plus", dicapai dengan navigasi langsung ke alamat proyek yang diambil dari code homepage.
- Halaman ini menampilkan entry gate hitam yang identik. Teks terlihat di layar: hanya "Forma Studio Plus" di dalam persegi panjang.
- Di page code: heading "MERIDIAN MOTORS", heading "MERIDIAN MOTORS MODEL NEUTRAL III MOTION", tautan "Back", "NEXT PROJECT", tombol "More", "Next", "Prev", "PLAY PAUSE", "By entering you agree to the use of cookies and third-party services.", tautan "GLOSSWELL YOU".
- Animasi di halaman ini: garis progres loading yang sama; lingkaran tengah juga ditahan selama 3 detik dan tombol Enter ditekan — keduanya tidak membuat situs terbuka, dan tidak ada gerakan lain yang teramati.

## 8. Animasi

- Garis progres tipis di bawah persegi panjang entry tumbuh dari kiri ke kanan saat situs dimuat — dari sekitar sepertiga lebar tak lama setelah muat ulang menjadi hampir selebar penuh setelah sekitar 20 detik — lalu berhenti. Garis loading ini adalah indikator loading, bukan animasi — status: BELUM. Durasi: tidak tercatat (diamati sepanjang waktu tunggu, bukan diukur waktunya, dan garis itu macet di lebar penuh).
- Lingkaran kecil di tengah persegi panjang tidak terlihat bergerak atau berputar di screenshot mana pun selama sekitar 20 detik. Status: BELUM.
- Tidak ada gerakan lain yang terlihat; halaman tidak bisa di-scroll (upaya scroll tidak mengubah apa pun).
- Tidak ada grafik loader, tidak ada banner cookie, tidak ada pop-up, tidak ada pesan error.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Garis progres tipis di bawah persegi panjang entry tumbuh dari kiri ke kanan saat situs dimuat (dari sekitar sepertiga lebar menjadi hampir selebar penuh, lalu berhenti) | Load, entry gate | BELUM TERAMATI (indikator loading, bukan animasi) | tidak tercatat |
| 2 | Lingkaran kecil di tengah persegi panjang entry | Load, entry gate | BELUM TERAMATI (tidak terlihat bergerak atau berputar) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 2 animasi.

## 9. Alur

- Tombol "ENTER" tidak bisa di-hover berdasarkan referensi — browser melaporkannya sebagai "covered" — dan mengkliknya berdasarkan referensi juga ditolak sebagai "covered".
- Gate tidak pernah terbuka pada kedua muatan.
- Halaman kedua dicapai dengan navigasi langsung ke alamat proyek dari code homepage; gate identik ditampilkan di sana.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Situs tidak pernah lolos dari gate di browser ini — seluruh homepage di balik gate tidak terlihat dan tidak direplika; build adalah gate itu sendiri.
- Garis loading di build adalah SIMULASI JS: tumbuh lambat dari sekitar sepertiga lebar ke hampir penuh lalu berhenti, meniru yang teramati — durasi sebenarnya tidak tercatat dan garis itu adalah indikator loading, bukan animasi; §8A tetap BELUM.
- Tombol "ENTER" tidak terlihat di layar — build TIDAK menampilkan tombol ENTER yang terlihat.
- Lingkaran di build statis, seperti teramati.
- "PLAY PAUSE", "Back", "NEXT PROJECT", "More", "Next", "Prev" hanya ada di page code — tidak dibangun sebagai konten terlihat.
- Teks cookie di bawah gate DIREPLIKA di build karena teks itu adalah bagian dari layar gate itu sendiri yang terlihat, bukan banner yang menutupi konten (pengecualian dari aturan banner cookie).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Daftar proyek hanya ada di page code, tidak terlihat di layar (29 baris teks proyek dari page code; file hasil menyebut 28 artikel proyek — satu judul, "MERIDIAN MOTORS — ELECTRIC INTELLIGENCE", muncul dua kali di page code, nomor 7 dan 12, sehingga jumlah judul unik adalah 28):
  1. "MERIDIAN MOTORS MODEL NEUTRAL III MOTION"
  2. "GLOSSWELL YOU"
  3. "NOWHERE — 2025"
  4. "SQUAREPLOT — A TALE OF TWO CITIES"
  5. "MERIDIAN MOTORS MODEL NEUTRAL — III"
  6. "Forma Studio Plus X BEYOND THE PRINTER"
  7. "MERIDIAN MOTORS — ELECTRIC INTELLIGENCE"
  8. "NIKO — WINNERS STAY"
  9. "MERIDIAN MOTORS — SENSUAL PURITY"
  10. "NOWHERE X MONTCLAIR — 3:33"
  11. "Forma Studio Plus — THE NEW IDENTITY"
  12. "MERIDIAN MOTORS — ELECTRIC INTELLIGENCE"
  13. "MERIDIAN MOTORS — DEFYING LABELS"
  14. "MERIDIAN MOTORS — VISION ARC"
  15. "DIESELO X NOWHERE"
  16. "MERIDIAN MOTORS MODEL NEUTRAL — II"
  17. "MERIDIAN MOTORS — CLIMATE NEUTRALITY 2039"
  18. "MERIDIAN MOTORS — THE NEW EQX"
  19. "NOWHERE X FESTIVAL DE RIVIERA"
  20. "MERIDIAN MOTORS — THE NEW R-CLASS"
  21. "YELLOW DOT — BRAND IDENTITY"
  22. "A NEW ERA OF MOBILITY — MERIDIAN MOTORS"
  23. "MERIDIAN MOTORS MODEL NEUTRAL — I"
  24. "MERIDIAN MOTORS — VISION AVR"
  25. "XERO COPY — SET THE PAGE FREE"
  26. "LUFTWING — DISCOVER A NEW WORLD"
  27. "MERIDIAN MOTORS — THE FUTURE OF MOBILITY"
  28. "MERIDIAN MOTORS — THE NEW K-CLASS"
  29. "MERIDIAN MOTORS — VISION EQ SILVER ARROW"
- Heading-heading di page code: "PROJECTS", "Forma Studio Plus", dan "ENTER".
- Keyframes `progress`, `pulse`, `blink`, `blinkSubtle` ada di CSS (lihat section INSPEKSI TERMINAL pada prompt.md) — durasi `progress`/`blinkSubtle` tidak ditemukan pasangannya di CSS, dan `pulse` .8s tidak dapat dipetakan pasti ke lingkaran — tidak ada yang direplika sebagai gerakan di build.
- Tidak ada banner cookie yang ditampilkan; satu-satunya penyebutan cookie adalah pemberitahuan kecil di gate itu sendiri.
