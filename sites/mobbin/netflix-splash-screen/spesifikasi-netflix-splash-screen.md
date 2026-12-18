# Spesifikasi — Lumen Craft 23 iOS Lumen Craft 23 Screen (batch 260, #1298, Mobbin)

- Mobbin: https://lumencraft23.example
- Judul halaman Mobbin: "Lumen Craft 23 iOS Lumen Craft 23 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar hitam pekat solid. Ruang hitam kosong besar di atas dan di bawah logo — kira-kira 45% atas dan 35% bawah layar sepenuhnya kosong. Wordmark "Lumen Craft 23" di tengah horizontal, tepat di bawah titik tengah vertikal. Home indicator putih di dekat bawah.

## §2 Header & footer
- Status bar (paling atas, putih di atas hitam): waktu "9:23" di ujung kiri berwarna putih; di ujung kanan, tiga ikon putih berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (persegi panjang membulat dengan tonjolan kecil, tampak hampir penuh). Tidak ada notch atau potongan Dynamic Island yang terlihat; status bar berada di atas strip hitam polos dan sudut atas screenshot membulat.
- Tidak ada header aplikasi, tidak ada footer aplikasi.

## §3 Hero & bagian layar
- Logo/wordmark (satu-satunya grafik, di tengah secara horizontal, berada tepat di bawah titik tengah vertikal layar): kata "Lumen Craft 23" dengan huruf sans-serif huruf kapital semua yang besar, tebal, condensed, berwarna merah Lumen Craft 23 terang. Huruf-hurufnya berada pada lengkungan yang sangat halus — huruf luar ("L" dan "3") berada sedikit lebih rendah dari huruf tengah. Wordmark adalah satu-satunya teks/grafik di badan layar.
- Efek halus tepat di bawah wordmark: pita gradien horizontal abu-abu sangat gelap yang samar (goresan lembut, lebar, kontras rendah yang membentang hampir selebar layar, memudar di tepinya), seperti refleksi lantai atau bayangan halus di bawah logo. Pita itu nyaris tidak lebih terang dari latar hitam.
- Bawah: home indicator putih — pill/bar horizontal putih pendek dan tipis yang di tengah dekat tepi bawah, tepat di atas sudut bawah layar yang membulat. Di bawahnya hanya ada strip hitam sempit sampai tepi bawah.
- Warna: latar hitam pekat; teks dan ikon status bar putih; wordmark merah terang; home indicator putih; pita samar di bawah logo abu-abu sangat gelap di atas hitam.
- Tidak ada tombol, tautan, call-to-action, heading, teks badan, tagline, ilustrasi, foto, avatar, spinner, indikator progres, atau elemen navigasi yang muncul di layar. Tidak ada teks "Get started", "Sign in", "Skip", atau semacamnya.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:23".
- H1: "Lumen Craft 23" (satu H1 — wordmark sebagai judul utama layar).
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:23" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Wordmark "Lumen Craft 23" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pita refleksi di bawah wordmark (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Latar hitam kosong atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Latar hitam kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (wordmark dibangun sebagai teks CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Lumen Craft 23 iOS Lumen Craft 23 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Lumen Craft 23 Screen", "Button", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (546.005 byte) — CSS-nya milik Mobbin, bukan layar Lumen Craft 23, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tag "Button" Mobbin adalah klasifikasi Mobbin; tidak ada tombol di layar itu sendiri.
- Saat gambar ponsel di-scroll keluar dari tampilan, Mobbin menerapkan overlay peredupan abu-abu/putih translusen di atasnya (latar hitam lalu terbaca abu-abu sedang dan logo merah sebagai merah koral yang lebih muda). Ini adalah efek scroll Mobbin, bukan bagian layar Lumen Craft 23 — layar sebenarnya hitam, sebagaimana terlihat setiap kali gambar berada di atas viewport. Layar dibangun hitam.
- Tidak ada notch, Dynamic Island, nama operator, panah lokasi, Bluetooth, atau ikon alarm di status bar.
- Tidak ada yang terpotong, tertutup, atau tidak terbaca di layar pada keadaan sebenarnya (hitam). Satu-satunya hal yang pernah menutupi sebagian gambar ponsel adalah UI Mobbin sendiri: pill mengambang "See similar" di area bawah pada beberapa posisi scroll, dan overlay peredupan abu-abu.
