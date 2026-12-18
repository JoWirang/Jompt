# Spesifikasi — Velora 853 iOS Charts (batch 263, #1315, galeri)

- galeri: https://velora853.example
- Judul halaman galeri: "Velora 853 iOS Charts Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi, latar abu-abu sangat muda/off-white. Susunan: status bar di atas; tombol kembali melingkar dan dua tombol melingkar kecil di kanan atas; di tengah, ilustrasi tubuh manusia tanpa wajah (muscle chart) dengan highlight oranye, membentang dari atas layar hingga mendekati tengah-bawah; tiga label pill putih ("Biceps", "Shoulders", "Chest") di kanan bawah, di samping kaki bawah tubuh; di paling bawah, sheet putih dengan thumbnail perisai, "K1 Runs", dan tanggal. Tidak ada navigation/tab bar bawah dan tidak ada home indicator.

## §2 Header & footer
- Status bar (atas, lebar penuh, teks/ikon hitam di atas abu-abu muda): kiri, "9:41" dengan panah lokasi kecil yang mengarah ke timur laut tepat di kanannya; kanan, bar sinyal seluler, ikon Wi-Fi, dan ikon baterai terisi hitam. Tidak ada notch/Dynamic Island — status bar berada di antara sudut atas membulat.
- Di bawah status bar, di kiri, tombol lingkaran putih dengan chevron kiri "<" hitam; di kanan atas, dua tombol lingkaran putih: satu berisi "•••" (tiga titik horizontal) dan satu berisi panah lingkaran terbuka (panah melengkung, kepala panah di sisi kanan atas).
- Sheet putih bawah: bagian atasnya, pegangan drag abu-abu sedang pendek dan tebal di tengah; di bawahnya, thumbnail perisai kecil (border oranye/merah, foto seseorang di dalamnya, lencana centang oranye kecil menumpang di kanan bawahnya) di kiri; di kanannya, "K1 Runs" tebal, lalu tanggal kecil "June 2, 2026 at 4:13 PM" dengan ikon kecil sebelum tanggal yang tidak jelas bentuknya pada resolusi ini.
- Tidak ada tab bar bawah, tidak ada home indicator, tidak ada tombol "Get Started", dan tidak ada tombol aksi di dalam sheet.

## §3 Hero & bagian layar
- Ilustrasi tubuh manusia tanpa wajah (muscle chart, menghadap depan, tegak dengan lengan lurus di sisi tubuh), digambar sebagai outline abu-abu tipis dengan bentuk otot: kepala oval polos tanpa wajah (tanpa mata, hidung, atau mulut); bahu lebar; lengan lurus di sisi; dada dan perut; kaki lurus hingga telapak kaki telanjang di bawah.
- Highlight oranye: kedua otot dada (pectorals), kedua tutup bahu/deltoid depan, dan lengan atas luar. Otot lain (perut, lengan bawah, paha, betis) berwarna abu-abu muda.
- Tiga label pill putih dengan teks hitam, berurutan dari atas ke bawah di sisi kanan bawah, di samping kaki bawah tubuh (bukan di samping dada/bahu): "Biceps" (paling atas, di samping kaki bawah), "Shoulders" (tengah), "Chest" (paling bawah, di samping pergelangan kaki). Tidak ada garis penghubung yang terlihat antara label dan bagian tubuh — label berdiri sendiri.
- Warna: latar abu-abu sangat muda/off-white; outline otot abu-abu; highlight oranye; sheet putih; teks hitam/abu-abu; thumbnail perisai border oranye/merah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Tombol: "<", "•••".
- Label pill (urutan tampil persis): "Biceps", "Shoulders", "Chest".
- Sheet: "K1 Runs", "June 2, 2026 at 4:13 PM".
- TIDAK ADA H1: tidak ada teks heading di layar — hanya label, "K1 Runs", dan tanggal. TIDAK ADA wordmark Velora 853, TIDAK ADA judul aplikasi, TIDAK ADA grafik, graf, sumbu, angka, atau statistik (meskipun tag galeri "Charts").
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
| 2 | Tombol kembali + tombol "•••" + tombol panah lingkaran (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi tubuh muscle chart (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label pill "Biceps" / "Shoulders" / "Chest" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Sheet bawah "K1 Runs" + tanggal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Latar abu-abu muda (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (tidak terukur dari tangkapan layar) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi tubuh dan thumbnail perisai dibangun sebagai bentuk/panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 853 iOS Charts Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Charts", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (414.191 byte) — CSS-nya milik galeri, bukan layar Velora 853, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada grafik, graf, sumbu, angka, atau statistik di layar — tag galeri "Charts" tidak berhubungan dengan isi yang terlihat. Tidak ada judul aplikasi di layar; tidak ada logo atau wordmark Velora 853 di dalam layar.
- Ikon kecil sebelum tanggal di sheet tidak terbaca jelas pada resolusi ini; dibangun sebagai ikon kecil generik di depan tanggal. Detail kecil wajah dan postur tidak jelas pada ukuran yang ditampilkan; orang di thumbnail perisai juga tidak terbaca jelas — dibangun sebagai panel warna CSS.
- Tidak ada navigation/tab bar bawah, tidak ada home indicator, tidak ada search bar, dan tidak ada tombol lain selain chevron kembali, tombol "•••", dan tombol panah lingkaran.
