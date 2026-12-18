# Laporan Beda — Fi (iOS Signup)

- **URL Mobbin:** https://voxelforgedigital.example
- **JENIS:** Layar aplikasi iOS — signup / login, langkah memasukkan email, dengan keyboard iOS terbuka
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Keyboard iOS | Keyboard sistem iOS yang berfungsi (mengetik mengubah isi field) | Layout statis tombol; menekan tombol tidak mengubah isi field (perilaku mengetik belum teramati) | Tidak ada — keyboard sistem tidak bisa direplika fungsinya di HTML statis | Low |
| 2 | Layar aplikasi | Suggestion bar keyboard | Bar abu-abu muda dengan ikon kunci kecil + teks "Passwords" | Teks "Passwords" dengan ikon kunci placeholder | Ganti ikon kunci dengan yang sama seperti aslinya | Low |
| 3 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 4 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Header dengan chevron kembali di lingkaran putih kecil di kiri dan judul "Signup/Login" bold hitam terpusat.
- Heading "Enter your email" dan subtext "Create an account or log in using your email address." (verbatim).
- Field email: outline membulat dengan border tipis gelap, label kecil mengambang "Email", nilai "hello@voxelforgedigital.example" dengan kursor teks tipis setelah ".com", dalam state fokus / aktif.
- Jarak kosong putih besar antara field dan tombol.
- Tombol pill lebar penuh hitam "Continue" putih tepat di atas keyboard.
- Keyboard iOS di bagian bawah (kira-kira 40% bawah): suggestion bar "Passwords", baris huruf qwerty, baris bawah "123", spasi, "@", ".", return, dan baris ikon (emoji, globe, mikrofon).
- Tidak ada home indicator yang terlihat (keyboard menempati tepi bawah).
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 4 belum teramati) — keyboard meluncur naik, kursor berkedip, umpan balik ketuk tombol "Continue", transisi ketuk chevron kembali; semua durasi "tidak tercatat".
- Tujuan tombol "Continue" dan chevron kembali.
- Perilaku mengetik, suggestion "Passwords", dan langkah setelah email.
- Ukuran persis frame ponsel dan tiap elemen.
