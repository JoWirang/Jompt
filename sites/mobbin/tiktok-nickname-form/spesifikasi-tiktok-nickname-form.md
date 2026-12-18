# Spesifikasi — Northbound 99 iOS Northbound 99 (batch 264, #1316, Mobbin)

- Mobbin: https://northbound99.example
- Judul halaman Mobbin: "Northbound 99 iOS Northbound 99". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih polos, kecuali keyboard di bawah (abu-abu muda) dan tombol "Confirm" pink/merah terang. Formulir sign-up satu kolom: header, heading, teks penjelasan, satu input, hitungan, satu tombol utama, lalu keyboard. Home indicator hitam di paling bawah.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" di ujung kiri dengan teks hitam tebal; di ujung kanan, tiga ikon hitam berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (hampir penuh, terisi hitam). Tidak ada notch atau Dynamic Island yang digambar; sudut atas screenshot membulat.
- Baris header tepat di bawah status bar: "Skip" abu-abu muda di ujung kiri; "Sign up" hitam tebal di tengah; ikon bantuan "?" kecil berlingkaran di ujung kanan dengan outline abu-abu/hitam.
- Tidak ada header aplikasi lain, tidak ada footer aplikasi; tidak ada tab bar bawah.

## §3 Hero & bagian layar
- Heading hitam tebal besar rata kiri: "Create Northbound 99".
- Teks badan tepat di bawahnya, abu-abu kecil, rata kiri, membungkus tiga baris: "This can be anything you like and can be changed later. If you skip this step, you will be automatically assigned a default Northbound 99."
- Kolom teks di bawahnya, dengan garis bawah abu-abu sangat muda: teks yang dimasukkan "alexsmith" hitam, dengan kursor teks merah/pink tipis tepat setelah huruf "h" terakhir. Di ujung kanan kolom ada ikon "×" (hapus teks) kecil berlingkaran abu-abu muda.
- Hitungan karakter abu-abu kecil rata kiri di bawah kolom: "9/30" (9 dari 30 karakter terpakai; "alexsmith" adalah 9 huruf).
- Tombol lebar penuh dengan sudut membulat, warna pink/merah Northbound 99 terang, teks putih tebal: "Confirm". Tombol berada jauh di bawah hitungan "9/30", di atas celah putih kosong yang besar.
- Keyboard iOS di bawah (latar abu-abu muda, kira-kira #D1D5DB), menempati kira-kira seperempat bawah layar, tombol huruf putih dengan huruf kecil hitam, tombol fungsi abu-abu:
  - Baris 1: q w e r t y u i o p
  - Baris 2: a s d f g h j k l
  - Baris 3: tombol shift (panah ke atas), z x c v b n m, tombol backspace (hapus, "⌫")
  - Baris 4: "123" (abu-abu), tombol emoji/wajah tersenyum (abu-abu), tombol "space" putih lebar di tengah, "return" (abu-abu)
  - Baris 5 (strip bawah, di atas latar keyboard abu-abu): ikon globe (ganti keyboard) di kiri bawah dan ikon mikrofon (dikte) di kanan bawah.
- Home indicator: bar horizontal hitam pendek dan tebal di tengah di paling bawah layar, di bawah strip keyboard.
- Warna: latar putih; teks badan hitam atau abu-abu di atas putih; tombol "Confirm" pink/merah terang (#FE2C55-ish); keyboard abu-abu muda; home indicator hitam.
- Tidak ada ilustrasi, foto, avatar, logo, atau branding Northbound 99 di dalam layar ponsel itu sendiri; satu-satunya gambar adalah ikon keyboard dan ikon "×" dan "?" kecil.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Skip", "Sign up" ("?" adalah ikon, bukan teks).
- H1: "Create Northbound 99" (satu H1).
- Teks badan: "This can be anything you like and can be changed later. If you skip this step, you will be automatically assigned a default Northbound 99."
- Kolom teks: "alexsmith".
- Hitungan: "9/30".
- Tombol: "Confirm".
- Keyboard: "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123", "space", "return" (tombol huruf dibangun sebagai span individual).
- Tidak ada kata lain di layar ponsel.

## §5 Formulir
- Satu kolom teks dengan nilai yang dimasukkan "alexsmith" (nilai demo yang tampil di layar, dibangun apa adanya) + kursor merah/pink + ikon hapus "×" + hitungan "9/30" + tombol "Confirm".
- Tidak ada kolom lain, tidak ada pesan error, tidak ada checkbox, tidak ada tombol "Next".

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Create Northbound 99" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom teks "alexsmith" + kursor (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Confirm" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (keyboard dan ikon dibangun sebagai bentuk/teks CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 99 iOS Northbound 99", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Browsing Tutorial", "Creating Account", "Onboarding", "Selecting & Choosing", "Watching Video", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (507.377 byte) — CSS-nya milik Mobbin, bukan layar Northbound 99, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Varian Northbound 99 lain yang sempat tampak di SATU crop pertama yang diperbesar (tampilan berbeda dari layar yang dilaporkan) TIDAK TERVERIFIKASI — saat screenshot yang sama diambil ulang dan halaman di-reload, halaman secara konsisten menunjukkan layar "Create Northbound 99 / alexsmith / 9/30 / Confirm" yang dilaporkan di sini; varian itu diperlakukan sebagai pengiriman sesaat, bukan konten layar ini, dan TIDAK dibangun.
- Pill "See similar" Mobbin sempat menutupi baris space-bar keyboard di tampilan halaman awal; itu efek halaman, bukan konten layar — keyboard dibangun penuh.
- Nilai "alexsmith" adalah nilai yang tampil di layar sumber; hitungan "9/30" cocok dengan 9 huruf "alexsmith".
- Tidak ada notch, Dynamic Island, nama operator, panah lokasi, Bluetooth, atau ikon alarm di status bar.
