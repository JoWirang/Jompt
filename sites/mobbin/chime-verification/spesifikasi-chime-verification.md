# Spesifikasi — Alder Systems 14 iOS Alder Systems 14 (batch 281, #1401, Mobbin)

- Mobbin: https://aldersystems14.example
- Judul halaman Mobbin: "Alder Systems 14 iOS Alder Systems 14 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Area atas redup hijau gelap (konten home/akun di belakang sheet); sheet putih bawah dengan sudut atas membulat menutupi kira-kira dua pertiga bawah; TIDAK ADA status bar (bagian atas gambar sumber ter-crop), TIDAK ADA tab bar, TIDAK ADA home indicator.

## §2 Header & footer
- Status bar: TIDAK TERLIHAT — bagian atas gambar sumber ter-crop; tidak ada waktu ("9:41" maupun "09:41") yang bisa diverifikasi untuk layar ini. Tidak ada ikon sinyal, Wi-Fi, atau baterai yang terlihat.
- Notch / Dynamic Island: tidak ada yang terlihat; ketiadaannya tidak bisa diambil sebagai bukti tentang aplikasi aslinya karena bagian atas gambar ter-crop.
- Sheet putih: sudut atas membulat; tidak ada navigation bar, tombol kembali, tombol tutup (X), atau ikon pengaturan di sheet.

## §3 Bagian layar
- Latar redup hijau gelap: "$0 >" (terpotong di tepi atas), pill "Add money" (kanan atas), "Unlock SpotMe >", "Savings", "$0", "Get 1.00% APY >".
- Sheet putih: ilustrasi amplop hijau besar dengan tanda centang putih di atas latar persegi membulat hijau pucat, dengan bentuk sparkle/bintang putih kecil di sekitarnya (panel CSS).
- Heading (H1): "Verify your email".
- "Please verify your email to continue."
- "Send a new Alder Systems 14 email to" + "b…@aldersystems14.com" (termasking: huruf "b" + titik + "@aldersystems14.com"; jumlah persis titik masking tidak bisa ditetapkan).
- Tombol hijau "Verify email now" (hijau terang/cerah, teks gelap).
- "This is not my email" / "Need help?".

## §4 Heading & teks (urutan baca, semua SEEN)
- "$0 >" (terpotong di tepi atas).
- "Add money".
- "Unlock SpotMe >" / "Savings" / "$0" / "Get 1.00% APY >".
- H1: "Verify your email".
- "Please verify your email to continue."
- "Send a new Alder Systems 14 email to" / "b…@aldersystems14.com".
- "Verify email now".
- "This is not my email" / "Need help?".

## §5 Formulir
- Tidak ada form isian di layar ini (tidak ada digit kode verifikasi, kotak entri kode, keyboard, atau timer "resend").

## §6 Harga
- Jumlah uang adalah teks statistik ("$0" dua kali, "Get 1.00% APY"), bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Latar redup hijau gelap "$0 >" / "Add money" / "Unlock SpotMe >" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris "Savings" / "$0" / "Get 1.00% APY >" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi amplop hijau + centang (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Verify your email" + instruksi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Email termasking "b…@aldersystems14.com" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Verify email now" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tautan "This is not my email" / "Need help?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi amplop dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga; jumlah uang adalah teks statistik.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 14 iOS Alder Systems 14 Screen" (teks heading DOM dirangkai "ChimeiOSVerification Screen" karena logo inline; wording yang terlihat "Alder Systems 14 iOS Alder Systems 14 Screen"), breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Alder Systems 14", "Illustration".
- Terminal: halaman Mobbin terdownload (558.195 byte) — CSS-nya milik Mobbin, bukan layar Alder Systems 14, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- URL gambar dilaporkan host images.unsplash.com (tidak terduga untuk screenshot Mobbin — dicatat sebagaimana diamati, URL TIDAK dibangun).
- Status bar TIDAK ADA di layar ini — bagian atas gambar sumber ter-crop; "9:41" yang terlihat di halaman adalah milik thumbnail carousel aplikasi lain dan TIDAK dibangun.
- Baris atas "$0 >" terpotong menembus di tepi atas gambar sumber — dibangun terpotong; baris di atasnya (jika ada) tidak ada di file.
- Email termasking: jumlah persis titik masking tidak bisa ditetapkan — dibangun sebagai "b…@aldersystems14.com" (satu elipsis), tanpa klaim jumlah.
- Tidak ada digit kode verifikasi, kotak entri kode, keyboard, atau timer "resend" di layar.
