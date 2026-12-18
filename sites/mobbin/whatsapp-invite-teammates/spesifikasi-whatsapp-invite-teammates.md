# Spesifikasi — NightRun Group Mobile NightRun Group (batch 266, #1326, ScreenShelf)

- ScreenShelf: https://nightrungroup.example
- Judul tab browser: "NightRun Group Mobile Screen | ScreenShelf". H1 ScreenShelf: "NightRun Group Mobile NightRun Group Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "ScreenShelf cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel portrait tinggi: status bar hitam solid di atas; di bawahnya strip abu-abu sangat muda dengan grabber pill (tepi atas sheet/modal); header "Add members"; kolom pencarian; kartu kontak terpilih putih; daftar kontak di atas latar abu-abu sangat muda; indeks alfabet hijau di tepi kanan; hamparan abu-abu sangat muda kosong di bawah; home indicator hitam di dekat bawah.

## §2 Header & footer
- Status bar (paling atas, putih di atas hitam): waktu "9:41" di ujung kiri berwarna putih; di ujung kanan, tiga ikon putih berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (outline, tanpa persentase; tingkat pengisian persis tidak terbaca). Tidak ada notch atau potongan pulau kamera yang terlihat; bar hitam tidak terputus, hanya sudut atas screenshot membulat.
- Tepat di bawah status bar: strip abu-abu sangat muda dengan grabber pill pendek abu-abu lebih gelap yang di tengah secara horizontal — tepi atas/pegangan sheet/modal yang ditampilkan.
- Header layar (di atas latar abu-abu sangat muda): "Cancel" di kiri dengan teks gelap; di tengah, tebal "Add members" dengan "2/1,023" abu-abu lebih kecil tepat di bawahnya; "Next" di kanan dengan teks tebal gelap. "Cancel" dan "Next" tampak hitam/gelap, bukan hijau atau biru.
- Tidak ada footer aplikasi; home indicator hitam — pill/bar horizontal hitam pendek dan tebal yang di tengah tepat di atas sudut bawah layar yang membulat.

## §3 Hero & bagian layar
- Kolom pencarian: persegi panjang abu-abu muda yang sepenuhnya membulat membentang hampir selebar penuh, dengan ikon kaca pembesar di kiri dan teks placeholder abu-abu "Search name or number".
- Kartu kontak terpilih: persegi panjang membulat putih di bawah kolom pencarian yang berisi dua avatar lingkaran besar berdampingan, masing-masing dengan lingkaran abu-abu kecil berisi "×" putih yang tumpang tindih di tepi kanan atasnya, dan label nama hitam kecil di bawahnya — kiri: lingkaran mint/teal dengan siluet orang generik teal gelap, label "Alex"; kanan: lingkaran lavender/ungu pucat dengan siluet orang generik ungu, label "Sam". Sisa kartu di kanan "Sam" adalah ruang putih kosong.
- Daftar kontak, di atas latar abu-abu sangat muda: header bagian abu-abu kecil "L" di atas baris putih membulat — lingkaran lavender kecil dengan siluet orang ungu di kiri, nama hitam tebal "Sam Lee", dan lingkaran hijau solid dengan tanda centang putih di ujung kanan (tanpa subtitle); header bagian abu-abu kecil "S" di atas baris putih membulat — lingkaran mint/teal kecil dengan siluet orang teal gelap di kiri, nama hitam tebal "Alex Smith" dengan subtitle abu-abu lebih kecil "Available" di bawahnya, dan lingkaran hijau solid dengan tanda centang putih di ujung kanan.
- Indeks alfabet: kolom vertikal huruf hijau terang kecil di tepi kanan ekstrem layar, berjalan "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z #" dari atas ke bawah. "A" mulai sejajar dengan baris "Sam Lee"; "#" berakhir kira-kira tiga perempat jalan ke bawah layar.
- Di bawah "Alex Smith": hamparan besar latar abu-abu sangat muda kosong — tidak ada kontak, teks, tombol, atau gambar lagi — sampai bawah layar.
- Warna: status bar dan home indicator hitam; latar layar abu-abu sangat muda; kolom pencarian abu-abu muda, kartu kontak terpilih dan baris kontak putih; avatar mint/teal dan lavender; lingkaran centang hijau; nama hitam tebal; teks sekunder abu-abu ("2/1,023", "Available", huruf bagian, placeholder pencarian); indeks alfabet hijau.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Add members" (satu H1 — judul header layar).
- "Cancel", "2/1,023", "Next", "Search name or number", "Alex", "Sam", "L", "Sam Lee", "S", "Alex Smith", "Available", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "#".

## §5 Formulir
- Kolom pencarian dengan placeholder "Search name or number" (tidak ada teks yang diketik). Tidak ada tombol kirim.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar hitam "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Add members" + "Cancel"/"Next" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom pencarian "Search name or number" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu kontak terpilih "Alex"/"Sam" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Daftar kontak "Sam Lee"/"Alex Smith" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Indeks alfabet A–Z + "#" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar dan ikon dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label ScreenShelf sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "NightRun Group Mobile NightRun Group Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "NightRun Group", "Adding & Creating", "Inviting NightRun Group & Friends", pill "See similar" (UI ScreenShelf), bagian "Explore similar screens".
- Terminal: halaman ScreenShelf terdownload (494.623 byte) — CSS-nya milik ScreenShelf, bukan layar NightRun Group, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada baris kontak selain "Sam Lee" dan "Alex Smith" — tidak ada kontak yang terlihat untuk huruf selain L dan S, meskipun indeks lengkap A–Z + # ditampilkan.
- Tidak ada tombol "NightRun Group" / kirim, tidak ada nama grup, ikon grup, atau area composer pesan, tidak ada keyboard, tidak ada tab bar bawah.
- Tidak ada logo NightRun Group atau branding aplikasi di dalam layar; kedua avatar adalah siluet orang generik, bukan foto.
- Tingkat pengisian persis ikon baterai tidak terbaca; dimensi piksel gambar sumber tidak dinyatakan halaman.
