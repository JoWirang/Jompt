# Spesifikasi — Clearway 305 iOS Clearway 305 (batch 263, #1312, galeri)

- galeri: https://clearway305.example
- Judul halaman galeri: "Clearway 305 iOS Clearway 305 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: halaman profil Clearway 305 (latar atas cokelat/hitam sangat gelap, bawah putih) yang diredupkan di balik dialog modal putih di tengah layar. Dialog menempati tengah layar dan tumpang tindih dengan baris statistik dan daftar di bawah. Di bawah dialog: daftar redup di area putih, lalu ruang putih kosong besar sampai sudut bawah membulat layar.

## §2 Header & footer
- Status bar (paling atas, teks/ikon putih di atas area atas yang sangat gelap): kiri "9:41" dengan indikator panah/lokasi kecil tepat di kanannya; kanan, berurutan, bar sinyal seluler, ikon Wi-Fi, ikon baterai. Tidak ada notch atau potongan Dynamic Island yang jelas terlihat — tengah atas seragam gelap.
- Baris navigasi atas (di bawah status bar, ikon/teks putih di atas gelap): chevron/panah kembali di ujung kiri; ikon bagikan (persegi dengan panah ke atas) dan ikon tiga titik "more" di ujung kanan.
- Tidak ada header aplikasi lain, tidak ada footer aplikasi, tidak ada navigation/tab bar bawah, tidak ada home indicator.

## §3 Hero & bagian layar
- Header profil (di tengah): foto profil berbentuk perisai dengan outline/border oranye dan lencana/centang oranye kecil di tepi kanan atasnya; subjek foto tidak jelas pada resolusi ini. Di kanannya: "SUBSCRIBER SINCE 2024" (huruf kapital oranye kecil), nama "Kai Morrow" (teks putih tebal besar), bio "don't be misled I am not having fun" (teks putih/abu-abu lebih kecil).
- Baris statistik (empat kolom, label huruf kapital abu-abu kecil): "Following" — "Followers" — "Activities" — "Weekly Streak". ANGKA-angkanya TIDAK TERBACA — hanya bagian atasnya yang terlihat di atas tepi dialog; angka perkiraan (37 / 679 / 1.187 / 76) BUKAN pembacaan terverifikasi dan TIDAK DIBANGUN. Hanya label yang dibangun.
- Dialog modal di tengah (persegi panjang putih terang bersudut membulat): ikon tutup "×" hitam di kanan atas; ikon outline lonceng di tengah atas di dalam latar lingkaran yang sangat samar; heading "Notifications" (H1, hitam tebal, rata kiri); teks badan "We'll let you know whenever they post an activity. They won't be notified, but they can see which of their followers either favorited or enabled notifications in their Followers list."; baris bawah dua tombol pill berdampingan — "Cancel" (putih, outline oranye, teks oranye) dan "Ok" (oranye solid, teks putih).
- Daftar di bawah dialog (redup, area bawah putih; teks hitam rata kiri, kontrol radio lingkaran kosong di kanan untuk dua baris pertama): "Get notified when they upload an activity", "Mute" (judul tebal + kalimat "Hide their activities and posts from your feed. Clearway 305 won't let them know they're muted."), "Unfollow", "Report activity". Baris terakhir yang terlihat adalah "Report activity"; di bawahnya area besar ruang putih/kosong polos sampai sudut bawah membulat layar.
- Warna: header cokelat/hitam gelap; dialog putih dan sheet bawah; aksen oranye (border/lencana profil, "SUBSCRIBER SINCE 2024", outline/teks "Cancel", tombol oranye solid "Ok"); teks hitam; teks sekunder abu-abu dan overlay peredupan.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "SUBSCRIBER SINCE 2024".
- Nama profil: "Kai Morrow" (bukan H1 — H1 layar adalah heading dialog).
- Bio: "don't be misled I am not having fun".
- Label statistik (tanpa angka): "Following", "Followers", "Activities", "Weekly Streak".
- H1: "Notifications" (satu H1 — heading dialog sebagai judul utama layar).
- Teks badan dialog: "We'll let you know whenever they post an activity. They won't be notified, but they can see which of their followers either favorited or enabled notifications in their Followers list."
- Tombol dialog: "Cancel", "Ok".
- Daftar: "Get notified when they upload an activity", "Mute", "Hide their activities and posts from your feed. Clearway 305 won't let them know they're muted.", "Unfollow", "Report activity".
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
| 2 | Header profil "Kai Morrow" + avatar (statis, redup) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris label statistik (statis; angka tidak terbaca) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Dialog "Notifications" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Cancel" / "Ok" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Daftar di bawah dialog (statis, redup) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto profil dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 305 iOS Clearway 305 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Clearway 305", "Dialog", "Following & Subscribing", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (523.638 byte) — CSS-nya milik galeri, bukan layar Clearway 305, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Keempat angka statistik terpotong — hanya bagian atasnya yang terlihat di atas tepi atas dialog — dan pemotongan ini ada di gambar sumber galeri itu sendiri, bukan hanya di viewport halaman: memperbesar crop dan scroll tidak mengungkapkannya, karena dialog menutupinya di screenshot yang ditangkap. Angka perkiraan (37 / 679 / 1.187 / 76) BUKAN pembacaan terverifikasi — tidak dibangun.
- Subjek foto profil, lencana avatar yang tepat, dan angka statistik tidak terbaca dengan jelas (peredupan + tumpang tindih dialog + resolusi sumber).
- Area putih bawah setelah "Report activity" kosong di gambar sumber; apakah ada item daftar lebih lanjut di bawahnya di aplikasi live tidak bisa ditentukan dari tangkapan ini.
- Tidak ada bottom navigation/tab bar, tidak ada konten home-feed Clearway 305, tidak ada daftar aktivitas, tidak ada peta, tidak ada tombol follow, dan tidak ada home indicator di bawah layar.
