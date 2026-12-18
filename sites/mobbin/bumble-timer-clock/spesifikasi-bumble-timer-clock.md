# Spesifikasi — Clearway 58 iOS Clearway 58 & Clearway 58 (batch 281, #1405, Mobbin)

- Mobbin: https://clearway58.example
- Judul halaman Mobbin: "Clearway 58 iOS Clearway 58 & Clearway 58 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar putih di bagian atas, area keypad abu-abu muda di bagian bawah. Status bar di atas; judul 2 baris; baris nomor telepon; label "Code"; enam kotak kode; baris petunjuk kedatangan kode + tombol lingkaran; keypad putih membulat; home indicator hitam di bawah tombol "0".

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan). Kanan: bar sinyal seluler, Wi-Fi, baterai (hitam di atas putih). Tidak ada notch dan tidak ada Dynamic Island: tengah status bar adalah ruang putih kosong.
- Home indicator: ADA — bar horizontal hitam di tengah di dekat tepi bawah area keypad abu-abu, di bawah tombol "0".
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Judul (H1, 2 baris): "Verify your" / "number" — bold besar, hitam.
- Baris: "Enter code we've sent by text to" / "+16502137379." — diikuti di baris yang sama oleh "Change number" berwarna abu-abu redup. Apostrof lurus.
- Label "Code" (kecil abu-abu, di atas kotak).
- Enam kotak kode kosong, kotak pertama berisi kursor vertikal biru.
- Baris petunjuk: "This code should arrive within 8s" (kiri, di bawah kotak) + tombol lingkaran abu-abu muda dengan chevron/anak panah kanan di kanannya.
- Keypad (tombol putih membulat, angka hitam besar + huruf kecil): "1", "2 ABC", "3 DEF" / "4 GHI", "5 JKL", "6 MNO" / "7 PQRS", "8 TUV", "9 WXYZ" / (sel kiri kosong), "0", hapus ⌫ — "1" dan "0" tanpa huruf.
- Home indicator sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Verify your" / "number".
- "Enter code we've sent by text to" / "+16502137379." / "Change number".
- "Code".
- "This code should arrive within 8s".
- Keypad: "1" / "2 ABC" / "3 DEF" / "4 GHI" / "5 JKL" / "6 MNO" / "7 PQRS" / "8 TUV" / "9 WXYZ" / "0" / hapus (⌫).

## §5 Formulir
- Enam kotak kode kosong (input kode verifikasi); tidak ada digit yang dimasukkan.
- Tidak ada tautan "Resend code", tidak ada pesan error, tidak ada tombol "Continue" lain selain lingkaran panah abu-abu.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Verify your number" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris "Enter code we've sent by text to" + nomor (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label "Code" + enam kotak kode kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keypad (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Petunjuk kedatangan kode "This code should arrive within 8s" — interval kedatangan yang DINYATAKAN aplikasi (batas atas 8 detik, tidak presisi) | 8 detik (batas atas, dinyatakan di layar) | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

**Keputusan pengecualian "8s":** "This code should arrive within 8s" adalah interval kedatangan yang DINYATAKAN oleh aplikasi itu sendiri (janji timing, batas atas "within", tidak presisi) — bukan teks statistik layar. Sesuai aturan terisi, loader/loading screen yang selesai setelah TUNGGU YANG DINYATAKAN terisi Durasi saja 1 bila tunggunya dinyatakan tetapi tidak presisi; pengecualian ini sejalan dengan pengecualian loop-video batch 259/261/272. Baris 7 ditulis Terverifikasi dengan "8 detik (batas atas, dinyatakan di layar)" di sel Durasi dan "tidak tercatat" di sel Easing → #1405 = (4V, 6B, 0X), terisi 7/20. Angka "8s" itu sendiri TIDAK diukur/diuji (tidak ada Clearway 58 yang diamati berjalan) — hanya dilaporkan persis sebagaimana ditampilkan.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (kursor dan chevron dibangun sebagai karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 58 iOS Clearway 58 & Clearway 58 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Clearway 58 & Clearway 58", "Creating Account", "Onboarding".
- Terminal: halaman Mobbin terdownload (552.870 byte) — CSS-nya milik Mobbin, bukan layar Clearway 58, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Nomor "+16502137379." adalah nomor telepon yang tampil di sumber, dibangun sebagaimana ditampilkan (dengan titik di akhir).
- "8s" dilaporkan persis sebagaimana ditampilkan; intervalnya dinyatakan aplikasi, tidak diukur/diuji — lihat keputusan §8A baris 7.
- Tidak ada potongan file sumber; semua baris teks lengkap dan terbaca.
- Tidak ada branding/logo Clearway 58 di dalam ponsel, tidak ada tautan "Resend code", tidak ada digit kode yang dimasukkan, tidak ada pesan error, tidak ada tombol "Continue" lain selain lingkaran panah abu-abu.
