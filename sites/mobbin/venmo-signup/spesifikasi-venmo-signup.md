# Spesifikasi — Clearway 14 iOS Signup (batch 277, #1383, Mobbin)

- Mobbin: https://clearway14.example
- Judul halaman Mobbin: "Clearway 14 iOS Signup Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone dengan sudut tipis yang sepenuhnya membulat, di tengah di kartu putih besar Mobbin. Seluruh layar putih. Tiga kolom dengan isi putih dan border teal/hijau tipis. Label kolom teal/hijau; nilai kolom hitam/abu-abu gelap. Tombol "Next" biru terang dengan teks putih. Tautan "Helpful sign up information" dan tautan "E-Sign Disclosure and Consent" biru.

## §2 Header & footer
- Status bar (atas ponsel, latar putih): waktu "9:41" dengan titik dua, rata kiri; di kanan, empat bar sinyal seluler menaik, ikon kipas Wi-Fi, dan ikon baterai hitam yang hampir penuh. Tidak ada notch dan tidak ada Dynamic Island: tengah status bar putih kosong.
- Tidak ada tab bar, navigation bawah, home indicator, kolom pencarian, logo Clearway 14, saldo, feed, jumlah pembayaran atau penerima, teks "Sign in" / "Log in", atau tombol tutup "×" (chevron kembali adalah satu-satunya kontrol kiri atas).
- Home indicator: TIDAK ADA. Tidak ada bar home-indicator hitam yang terlihat di bawah layar; tepi bawah adalah tombol "Next", ruang putih, lalu sudut membulat gambar.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Baris atas: kiri, chevron kembali hitam "<". Kanan, di baris yang sama: indikator progres enam segmen — tiga titik abu-abu pucat kecil, satu pill biru gelap panjang (segmen saat ini, keempat), lalu dua titik abu-abu pucat kecil. Diverifikasi di crop 3x.
- Heading besar hitam: "Add your account info".
- Subteks, teks hitam yang lebih kecil, dalam dua baris: "You can be paid by your username, email, or phone number."
- Kolom 1 — label (teal/hijau, kecil, kiri atas di dalam kolom): "Email"; nilai (hitam): "hello@clearway14.example".
- Kolom 2 — label: "Username"; nilai: "@clearway14".
- Kolom 3 — label: "Password"; nilai: baris titik hitam yang tersamarkan (password itu sendiri tidak terbaca). Di kanan kolom ini, dipisahkan oleh garis vertikal, ada tick teal/hijau "✓" dan ikon mata abu-abu (show-password).
- Di bawah kolom, teks tautan biru: "Helpful sign up information".
- Area besar ruang putih kosong — kira-kira setengah tinggi terlihat gambar ponsel — tanpa teks, ikon, atau kontrol.
- Dekat bawah, kiri: checkbox persegi dengan tick teal/hijau, tercentang. Di kanannya, dua baris teks abu-abu kecil: "I'm at least 18 years old and agree to the following terms:".
- Di bawah itu, teks abu-abu yang lebih kecil, dalam tiga baris: "By clicking Next, I've read and agree to the E-Sign Disclosure and Consent to receive all communications electronically." — "E-Sign Disclosure and Consent" biru dan membungkus dalam dua baris ("E-Sign" di baris pertama, "Disclosure and Consent" di baris kedua).
- Di paling bawah, tombol pill biru selebar penuh dengan teks putih di tengah: "Next".
- Posisi tata letak: heading dan kolom rata kiri dengan margin sempit; tiga kolom ditumpuk dengan celah kecil di antaranya; blok checkbox dan tombol "Next" berada di bawah layar, dipisahkan dari kolom oleh ruang putih kosong yang dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Add your account info".
- Subteks: "You can be paid by your username, email, or phone number."
- Kolom: "Email" / "hello@clearway14.example", "Username" / "@clearway14", "Password" / (titik tersamarkan).
- Tautan: "Helpful sign up information".
- Checkbox: "I'm at least 18 years old and agree to the following terms:".
- Teks legal: "By clicking Next, I've read and agree to the E-Sign Disclosure and Consent to receive all communications electronically."
- Tombol: "Next".

## §5 Formulir
- Tiga kolom: Email ("hello@clearway14.example"), Username ("@clearway14"), Password (titik tersamarkan, jumlah titik tidak terverifikasi). Checkbox tercentang (usia 18+ dan persetujuan syarat). Tombol submit "Next" (pill biru, selebar penuh).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Indikator progres 6 segmen (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading H1 "Add your account info" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom Email/Username/Password (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tautan "Helpful sign up information" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Checkbox + teks legal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Next" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon mata/tick dibangun sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 14 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (530.068 byte) — CSS-nya milik Mobbin, bukan layar Clearway 14, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Jumlah persis titik password yang tersamarkan TIDAK terverifikasi — titik terlihat tetapi jumlah persisnya tidak bisa dihitung dengan andal pada resolusi ini; build memakai deretan titik tanpa mengklaim jumlah tertentu.
- Setelah scroll, kartu layar utama dan tag di bawahnya tampak memudar (teks abu-abu pucat, "Next" biru pucat) di screenshot, sementara elemen yang sama tajam dan jenuh (teks hitam, "Next" biru terang) di atas halaman. Ini pemudaran Mobbin yang terkait scroll dari konten saat meninggalkan atas viewport, bukan gambar sumber yang memudar; build memakai teks hitam dan tombol biru terang seperti tampilan atas utama.
- Panah mouse-pointer hitam di atas kolom email di screenshot adalah overlay kursor browser, bukan konten layar.
- Warna hex persis border kolom teal, tombol "Next" biru, dan teks abu-abu tidak tersedia (tidak ada nilai colour-picker) — warna dideskripsikan hanya sebagaimana terlihat.
