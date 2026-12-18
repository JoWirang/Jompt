# Spesifikasi — Bramble Labs 19 iOS Bramble Labs 19 (batch 259, #1294, Mobbin)

- Mobbin: https://bramblelabs19.example
- Judul halaman Mobbin: "Bramble Labs 19 iOS Bramble Labs 19 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Dara 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot smartphone portrait tinggi: status bar dan header Bramble Labs 19 hitam di atas; kartu pembatalan di tengah-atas; kartu "What to watch before you leave" di bawahnya mengisi sisa layar yang terlihat, dengan heading, tombol, dan grid poster bertumpuk vertikal dan di tengah. Bagian bawah gambar TIDAK punya sudut membulat, TIDAK ada home indicator, TIDAK ada navigasi bawah — gambar berakhir di tengah poster (lihat §12).

## §2 Header & footer
- Status bar (latar hitam, teks/ikon putih): "9:41" di kiri atas; di kanan atas, bar sinyal seluler, ikon Wi-Fi, dan ikon baterai.
- Header aplikasi (latar hitam): chevron/panah kembali putih yang menunjuk ke kiri di kiri; "Bramble Labs 19" huruf kapital merah, di tengah; di kanan, "X" putih di dalam tombol lingkaran abu-abu gelap.
- Tidak ada footer aplikasi.

## §3 Hero & bagian layar
- Latar halaman di bawah header: abu-abu sangat muda / off-white.
- Kartu 1 — putih, sudut membulat dengan border abu-abu muda tipis dan padding internal yang lega:
  - Heading, hitam tebal, rata kiri: "Cancel" (H1 — judul utama layar).
  - Di kanan atas kartu yang sama, dash/minus horizontal gelap kecil (kontrol collapse).
  - Teks badan, abu-abu gelap, berat reguler: "Cancelling your membership means losing access to personalised recommendations."
  - Tombol hitam lebar penuh dengan sudut membulat, teks putih: "Finish Cancellation".
- Celah, lalu Kartu 2 — putih, sudut membulat dengan border abu-abu muda tipis:
  - Heading, hitam tebal, di tengah: "What to watch before you leave".
  - Tombol di bawahnya, abu-abu muda, sudut membulat, teks hitam, menjorok dari tepi kartu: "Return to watching".
  - Di bawah tombol, grid tiga kolom thumbnail poster portrait dengan celah kecil, per baris:
    - Baris 1, kiri: poster foto seorang pria berseragam polisi; teks "Harbor Precinct", lalu "New Season" merah, lalu "Coming Soon" putih/abu-abu muda.
    - Baris 1, tengah: poster bergaya anime seorang gadis; teks "Starlit Oath", lalu "Recently Added" putih.
    - Baris 1, kanan: poster seorang wanita berbaju era lampau; teks "Ashworth Hall", lalu "New Season" merah.
    - Baris 2, kiri: poster dengan sosok seperti robot; teks "Gears + Ghosts" putih.
    - Baris 2, tengah: poster gelap; teks "Dark Glass" putih.
    - Baris 2, kanan: poster dua orang muda; teks "Turned Around" putih, lalu "Recently Added" putih.
    - Baris 3 (terpotong — lihat §12), kiri: foto seorang pria muda di luar ruangan; teks di atas "HOW TO RAISE A WYVERN" putih.
    - Baris 3, tengah: foto dua orang tersenyum; teks sebagian terbaca "brick…" putih (judul "brick-ish").
    - Baris 3, kanan: foto dua orang berkemeja hijau/kuning; teks di bawah "Somebody" putih.
- Warna di layar: header hitam dan tombol hitam "Finish Cancellation"; wordmark "Bramble Labs 19" merah dan label "New Season" merah; kartu putih, teks/ikon status bar putih, dan judul poster putih; latar halaman abu-abu sangat muda; tombol "Return to watching" abu-abu muda; heading/teks tombol hitam; teks badan abu-abu gelap. Poster adalah foto — dibangun sebagai blok/panel warna CSS dengan judul sebagai teks, tanpa gambar.
- Tidak ada logo atau ilustrasi selain wordmark "Bramble Labs 19" dan foto poster.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Bramble Labs 19".
- H1: "Cancel" (satu H1 — judul utama layar).
- "Cancelling your membership means losing access to personalised recommendations."
- "Finish Cancellation".
- "What to watch before you leave".
- "Return to watching".
- "Harbor Precinct", "New Season", "Coming Soon", "Starlit Oath", "Recently Added", "Ashworth Hall", "New Season", "Gears + Ghosts", "Dark Glass", "Turned Around", "Recently Added", "HOW TO RAISE A WYVERN", "brick…" (sebagian), "Somebody".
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
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Bramble Labs 19" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu "Cancel" + tombol "Finish Cancellation" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu "What to watch before you leave" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Grid poster baris 1–2 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Grid poster baris 3 (terpotong di gambar sumber; statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (poster dibangun sebagai blok/panel warna CSS dengan judul sebagai teks, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 19 iOS Bramble Labs 19 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 19", "Cancel", "Canceling Subscription", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (520.333 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 19, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Meski judul Mobbin adalah "Bramble Labs 19", ini BUKAN layar sukses pasca-pembatalan: tidak ada tanda centang, tidak ada pesan konfirmasi "cancelled", tidak ada nomor konfirmasi, tidak ada nama akun atau email, tidak ada harga, dan tidak ada tanggal berakhirnya membership. Satu-satunya kata pembatalan adalah kalimat yang dikutip di §3.
- Baris ketiga poster terpotong di gambar sumber itu sendiri: hanya kira-kira setengah atas sampai dua pertiga dari ketiga poster itu yang terlihat, dan bagian bawahnya, label apa pun di bawahnya, tepi bawah bingkai ponsel, dan home indicator apa pun tidak ada. Gambar berakhir mendadak pada tepi horizontal lurus tepat di bawah area heading "Explore similar screens" di halaman Mobbin, jadi tidak dapat ditentukan apakah ada poster atau konten lain yang mengikuti di layar Bramble Labs 19 asli — tidak dilengkapi.
- Poster tengah di baris bawah hanya sebagian terbaca ("brick…"), jadi judul lengkapnya dan label apa pun di bawahnya tidak dapat dibaca dengan pasti.
- Tidak ada navigation bar bawah, tab bar, kolom pencarian, ikon profil, pengaturan, atau chrome Bramble Labs 19 lain yang terlihat.
