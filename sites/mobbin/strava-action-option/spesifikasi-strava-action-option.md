# Spesifikasi — Bramble Labs 45 iOS Bramble Labs 45 (batch 263, #1311, galeri)

- galeri: https://bramblelabs45.example
- Judul halaman galeri: "Bramble Labs 45 iOS Bramble Labs 45 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: halaman profil Bramble Labs 45 yang diredupkan di balik Bramble Labs 45 sheet putih bawah. Bagian atas (profil) berlatar gradien cokelat-abu-abu redup; bagian bawah adalah Bramble Labs 45 sheet putih lebar penuh dengan sudut atas membulat, menempati kira-kira sepertiga bawah layar, diikuti ruang putih kosong besar sampai sudut bawah membulat ponsel.

## §2 Header & footer
- Status bar (paling atas, teks/ikon putih di atas latar gradien cokelat-abu-abu redup): waktu "9:41" di ujung kiri; di ujung kanan, tiga ikon putih berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (outline horizontal, sebagian besar penuh). Tidak ada notch atau potongan Dynamic Island yang terlihat; tengah status bar kosong.
- Baris atas di bawah status bar: chevron kembali "<" hitam tipis di kiri; ikon bagikan (persegi dengan panah ke atas) dan ikon tiga titik horizontal "•••" di kanan, keduanya hitam.
- Tidak ada header aplikasi lain, tidak ada footer aplikasi, tidak ada tab bar bawah, tidak ada home indicator.

## §3 Hero & bagian layar
- Header profil (di bawah baris atas, kiri): avatar berbentuk perisai/heksagon dengan border oranye tebal, berisi foto seseorang (rambut gelap, atasan olahraga gelap, lengan terangkat); lencana lingkaran oranye solid kecil dengan centang putih tumpang tindih di tepi kanan atas avatar. Di kanan avatar: "SUBSCRIBER SINCE 2024" (huruf kapital abu-abu kecil), di bawahnya nama "Kai Morrow" (H1, hitam tebal besar).
- Bio di bawah nama: "don't be misled I am not having fun" (huruf kecil, tanpa titik).
- Baris statistik (empat kolom): "Following" / "77", "Followers" / "670", "Activities" / "1,103", "Weekly Streak" / "76" — label abu-abu kecil di atas angka hitam tebal besar.
- Tombol pill outline oranye "Following" dengan chevron bawah oranye kecil "⌄" di kanannya.
- Strip foto (baris horizontal empat thumbnail persegi bersudut membulat): pertama setang sepeda/tampilan bersepeda (gelap, tangan dan detail kuning); kedua foto malam sangat gelap dengan tangan/lengan terangkat; ketiga adegan jalanan malam gelap dengan sepeda; keempat sebagian terpotong di tepi kanan ponsel dengan teks putih "All media" di atasnya.
- Bramble Labs 45 sheet bawah (putih, sudut atas membulat, tanpa grab-handle): lima baris, masing-masing judul hitam rata kiri, subtitle abu-abu kecil bila ada, dan kontrol di tepi kanan:
  1. "Add to Favorites" — "See their new activities at the top of your Feed" — ikon bintang outline.
  2. "Turn on Notifications" — "Get notified when they upload an activity" — lingkaran kosong.
  3. "Mute" — "Hide their activities and posts from your feed. Bramble Labs 45 won't let them know they're muted." (dua baris) — lingkaran kosong.
  4. "Unfollow" — judul saja.
  5. "Report activity" — judul saja.
- Di bawah "Report activity": ruang putih kosong besar sampai sudut bawah membulat ponsel.
- Warna: latar status/profil cokelat-abu-abu redup/abu-abu; border avatar dan tombol "Following" oranye; nama/angka profil hitam; label/subtitle abu-abu; sheet putih dengan judul hitam dan subtitle abu-abu; bintang/lingkaran outline hitam di atas putih.
- Tidak ada tombol "Cancel", tidak ada tutup "×" di sheet, tidak ada chevron atau panah di "Unfollow" atau "Report activity".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "SUBSCRIBER SINCE 2024".
- H1: "Kai Morrow" (satu H1 — nama profil sebagai judul utama layar).
- Bio: "don't be misled I am not having fun".
- Statistik: "Following" / "77", "Followers" / "670", "Activities" / "1,103", "Weekly Streak" / "76".
- Tombol: "Following".
- Strip foto: "All media".
- Sheet: "Add to Favorites", "See their new activities at the top of your Feed", "Turn on Notifications", "Get notified when they upload an activity", "Mute", "Hide their activities and posts from your feed. Bramble Labs 45 won't let them know they're muted.", "Unfollow", "Report activity".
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
| 2 | Header profil "Kai Morrow" + avatar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris statistik 4 kolom (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Following" + strip foto (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bramble Labs 45 sheet 5 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang putih kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar dan thumbnail foto dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 45 iOS Bramble Labs 45 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 45", "Favoriting & Pinning", "Following & Subscribing", "Muting", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (505.054 byte) — CSS-nya milik galeri, bukan layar Bramble Labs 45, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Thumbnail foto keempat terpotong di tepi kanan ponsel di file sumber galeri itu sendiri (bagian kanannya dan akhir "All media" berada di luar gambar); foto avatar dan thumbnail kecil dan gelap sehingga detail foto halus tidak dideskripsikan lebih dari ringkasan.
- Peredupan di atas profil adalah bagian dari scrim sheet layar Bramble Labs 45 sendiri (profil latar sengaja diredupkan di balik Bramble Labs 45 sheet), sedangkan peredupan tambahan seluruh gambar ponsel saat scroll adalah efek halaman galeri — tidak dibangun.
- Tidak ada tab bar bawah Bramble Labs 45 (Home, Maps, Record, Groups, Profile), tidak ada home indicator, tidak ada tombol "Cancel" atau tutup "×" di sheet.
- Persentase baterai yang tepat tidak ditampilkan (hanya ikon baterai).
