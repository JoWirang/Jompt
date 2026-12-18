# Spesifikasi — Booking.com iOS Solstice Stay 56 (batch 283, #1414, Mobbin)

- Mobbin: https://solsticestay56.example
- Judul halaman Mobbin: "Booking.com iOS Solstice Stay 56 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Konten ponsel mengisi gambar dari tepi ke tepi. Pita header biru gelap di atas; badan putih di bawah; separuh bawah layar kosong putih. Tidak ada home indicator, tidak ada tab bar.

## §2 Header & footer
- Status bar: waktu "9:41" (tanpa nol di depan), teks PUTIH di kiri atas di header biru gelap. Ikon kanan, berurutan: bar sinyal seluler, Wi-Fi, baterai.
- Notch / Dynamic Island: tidak ada — bagian atas adalah pita biru gelap solid tanpa potongan.
- Home indicator: TIDAK ADA — bagian bawah gambar (sudut membulat, putih kosong) terlihat penuh setelah scroll, dan tidak ada bar home indicator di gambar sumber itu sendiri.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Pita header biru gelap (gaya #003580) di atas; badan putih di bawah.
- "< Back" (putih, di pita biru gelap).
- H1: "Verify your email address" (heading tebal).
- "We sent a Solstice Stay 56 code to" diikuti tebal "hello@solsticestay56.example." lalu "Enter this code to continue." (alamat email tebal; kalimat membungkus tiga baris).
- Enam kotak kode, kiri ke kanan: "F", "V", "E", "V", "4", "C" — lima pertama ber-border abu-abu muda; kotak terakhir ("C") ber-border biru, yaitu kotak fokus/aktif.
- Tombol biru: "Verify email" (teks putih), selebar penuh.
- Teks abu-abu kecil: "Didn't get an email? Check your spam folder or request another code in 27 seconds" ("27 seconds" adalah teks yang tercetak di layar, BUKAN durasi terukur — interval tunggu kirim ulang yang dinyatakan di layar, preseden pengecualian "8s" batch 281).
- Tautan biru di tengah: "Back to sign-in".
- Area putih kosong besar di bawah "Back to sign-in" (kira-kira separuh bawah layar kosong putih).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "< Back".
- H1: "Verify your email address".
- "We sent a Solstice Stay 56 code to hello@solsticestay56.example. Enter this code to continue."
- "F" / "V" / "E" / "V" / "4" / "C" (kotak kode).
- "Verify email".
- "Didn't get an email? Check your spam folder or request another code in 27 seconds".
- "Back to sign-in".

## §5 Formulir
- Enam kotak input satu karakter dalam satu baris (kode verifikasi "[credential:610bb06b-623c-4d2e-80df-c1df212a3a3b]" — huruf/angka sebagaimana tercetak).
- Tombol "Verify email".
- Tidak ada kolom lain (tidak ada kolom password, nama, atau telepon).

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" putih di pita biru (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "< Back" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Verify your email address" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Teks "We sent a Solstice Stay 56 code to..." + email tebal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Enam kotak kode "F" "V" "E" "V" "4" "C" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Verify email" + tautan "Back to sign-in" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tunggu kirim ulang "request another code in 27 seconds" — interval tunggu yang DINYATAKAN aplikasi (27 detik, dinyatakan di layar, bukan diukur) | 27 detik (dinyatakan di layar, bukan diukur) | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon status bar dan kotak kode dibangun sebagai bentuk CSS/teks, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Booking.com iOS Solstice Stay 56 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Solstice Stay 56", "Text Field", "Creating Account", "Logging In", "Onboarding".
- Terminal: halaman Mobbin terdownload (531.243 byte) — CSS-nya milik Mobbin, bukan layar Booking.com, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Baris §8A 7 (tunggu kirim ulang 27 detik) adalah pengecualian stated-wait yang sama seperti preseden batch 281 ("This code should arrive within 8s"): interval yang DINYATAKAN di layar, bukan diukur/dites — Durasi saja terisi 1, Easing "tidak tercatat".
- Carousel: terhitung 19 kartu di halaman, bukan 18 seperti yang dinyatakan di brief. Satu kartu tidak dihapus untuk memaksakan hitungan 18.
- URL gambar bytescale lengkap terpotong di tampilan inspeksi elemen, jadi URL lengkap tidak bisa dicatat verbatim; hanya bagian yang terlihat dan format .webp yang dilaporkan — URL lengkap TIDAK dibangun.
- Alt per kartu carousel hanya diverifikasi eksplisit untuk kartu Cleo AI ("Cleo AI iOS screen"); untuk kartu similar-screen lain judul diambil dari nama tautan kartu, dan teks terlihat di bawah setiap thumbnail hanya nama brand.
- Nomor layar "#1414" tidak tercetak di mana pun yang terlihat di halaman; satu-satunya pengenal yang ditampilkan adalah UUID di URL.
- Pill "See similar" milik Mobbin pada awalnya menutupi area putih kosong bawah gambar ponsel dan tidak menutupi teks — scroll mengungkap sudut bawah membulat gambar ponsel; pill TIDAK dibangun.
- Tidak ada tanggal terbit, jumlah tampilan, atau jumlah like di halaman Mobbin untuk layar ini.
