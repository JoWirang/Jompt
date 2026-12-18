# Spesifikasi — Harbor Craft 14 iOS Delete (batch 265, #1321, Mobbin)

- Mobbin: https://harborcraft14.example
- Judul halaman Mobbin: "Harbor Craft 14 iOS Delete Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih polos. Heading "Remove Wallet" di tengah atas, subteks dua baris di bawahnya, celah putih besar, kartu wallet gradien merah-pink di tengah (lebar sekitar dua pertiga layar), celah putih besar lagi, blok peringatan abu-abu sangat pucat di dekat bawah, tombol pill "Continue" merah koral lebar penuh, home indicator gelap di dekat bawah.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" di ujung kiri berwarna hitam tebal; di ujung kanan, tiga ikon hitam berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (pill hitam terisi, tampak hampir penuh). Tidak ada notch atau potongan Dynamic Island yang terlihat; status bar berada di atas strip putih polos dan sudut atas screenshot membulat.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada tab bar.

## §3 Hero & bagian layar
- Kartu wallet (satu-satunya blok warna besar, di tengah, sudut membulat, gradien merah terang ke pink — merah-pink lebih terang di kiri/atas, sedikit lebih dalam pink-merah di kanan/bawah): kiri atas ikon asterisk / seperti matahari putih kecil (titik tengah dengan jari-jari pendek yang memancar); kanan atas teks putih kecil "0xdeaf…fb8b" diikuti ikon salin putih kecil (dua persegi yang tumpang tindih); kiri bawah teks putih "Sam's" tebal di baris pertama dan "$17.94" dengan berat reguler lebih kecil tepat di bawahnya; kanan bawah pill putih tembus pandang kecil berisi tanda centang hijau/putih kecil dan teks putih "Backed Up".
- Blok peringatan (di dekat bawah, di dalam persegi panjang membulat abu-abu sangat pucat, hampir putih): segitiga peringatan abu-abu muda samar kecil (segitiga dengan tanda seru) di tengah di atas teks; teks peringatan abu-abu muda kecil dua baris: "Make sure you've backed up your wallet manually or with iCloud, otherwise you will lose access forever." Teks ini rendah kontras tetapi terbaca saat diperbesar; kesamarannya ada di sumber.
- Tombol utama: pill merah koral terang (ujung sepenuhnya membulat), lebar penuh dalam margin samping layar, teks putih tebal di tengah: "Continue" — satu-satunya tombol di layar.
- Bawah: home indicator abu-abu gelap/hitam — pill/bar horizontal pendek dan tebal yang di tengah dekat tepi bawah.
- Warna: latar putih; teks utama hitam; subteks abu-abu sedang; kartu wallet gradien merah-pink dengan teks putih; blok peringatan abu-abu sangat pucat dengan teks abu-abu muda; tombol merah koral dengan teks putih; home indicator abu-abu gelap/hitam.
- Tidak ada tombol kembali, tombol tutup ("X"), tautan "Cancel", chevron kembali, checkbox, toggle, kolom input, keyboard, ilustrasi, foto, atau avatar di layar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Remove Wallet" (satu H1 — heading di tengah).
- Subteks: "This wallet will be permanently removed from your device."
- Kartu wallet: "0xdeaf…fb8b", "Sam's", "$17.94", "Backed Up".
- Blok peringatan: "Make sure you've backed up your wallet manually or with iCloud, otherwise you will lose access forever."
- Tombol: "Continue".

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Saldo wallet yang ditampilkan: "$17.94".
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Remove Wallet" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Subteks "This wallet will be permanently removed from your device." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu wallet gradien (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Blok peringatan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (kartu wallet dan ikon dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Saldo wallet "$17.94" (nilai yang ditampilkan di layar).
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 14 iOS Delete Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Delete", "Deleting & Removing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (534.317 byte) — CSS-nya milik Mobbin, bukan layar Harbor Craft 14, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Teks peringatan abu-abu muda rendah kontras — disengaja di sumber, dibangun abu-abu muda.
- Saat gambar ponsel di-scroll keluar dari tampilan, Mobbin menerapkan overlay peredupan putih di atasnya (heading, subteks, dan kartu wallet tampak tercuci). Ini adalah efek scroll Mobbin, bukan bagian layar Harbor Craft 14 — layar dibangun dengan warna penuh sebagaimana terlihat pada posisi scroll awal.
- Tidak ada notch, Dynamic Island, nama operator, panah lokasi, Bluetooth, atau ikon alarm di status bar.
- Tidak ada yang terpotong, tertutup, atau tidak terbaca di layar pada keadaan sebenarnya. Satu-satunya hal yang pernah menutupi sebagian gambar ponsel adalah UI Mobbin sendiri: pill mengambang "See similar" di area bawah pada posisi scroll awal.
