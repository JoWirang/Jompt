# Spesifikasi — Ridgeline 877 iOS Reviews & Ridgeline 877 (batch 258, #1286, galeri)

- galeri: https://ridgeline877.example
- Judul halaman galeri: "Ridgeline 877 iOS Reviews & Ridgeline 877 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Satu layar iPhone portrait tinggi di dalam bingkai ponsel dengan sudut membulat. Seluruh latar layar hitam (sheet di bawah status bar hitam / hitam-abu-abu sangat gelap). Semua teks di layar berwarna putih kecuali label "Submit", yang hitam di atas putih. Tidak ada tab bar, bar navigasi, kolom pencarian, atau logo Ridgeline 877 sebagai elemen layar terpisah.
- Tata letak: atas = status bar + bar emas + "Cancel"; tengah = ruang kosong besar, lalu artwork persegi di tengah, "Rate show", dan lima bintang yang berkelompok rapat tepat di atas tengah; bawah = ruang kosong besar, lalu satu pill "Submit" di tengah di dekat tepi bawah. Desain sangat jarang dan simetris, sebagian besar layar berupa ruang hitam kosong.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar. Tidak ada home indicator di bawah "Submit".

## §3 Hero & bagian layar
- Status bar: latar hitam, teks/ikon putih. Kiri: "9:41". Kanan, berurutan: bar sinyal seluler, kipas Wi-Fi, outline baterai (sebagian besar penuh). Tidak ada potongan notch atau Dynamic Island yang terlihat; sudut atas layar/bingkai membulat.
- Bar emas tipis: tepat di bawah status bar, bar horizontal tipis berwarna emas zaitun / mustard dengan ujung membulat, membentang hampir selebar layar, sedikit masuk dari tepi. Tepi atasnya berada di paling atas sheet gelap di bawahnya; terlihat seperti tepi atas bottom sheet atau bar progres/pemisah. Tidak ada teks di atasnya; fungsinya tidak dinyatakan di layar.
- "Cancel": teks putih kecil, berat reguler, rata kiri, tepat di bawah bar emas, di dekat kiri atas sheet gelap.
- Ruang hitam kosong besar: area kosong panjang antara "Cancel" dan artwork, kira-kira sepertiga tinggi layar.
- Artwork podcast (persegi, di tengah, tepat di atas tengah vertikal): sampul persegi dengan sudut sedikit membulat, lebarnya kira-kira sepertiga lebar layar. Foto plus pola grafis:
  - Latar: pola geometris segitiga/belah ketupat berwarna oranye, kuning, biru pucat, dan biru navy gelap.
  - Tengah: wanita pirang tersenyum berambut sebahu, memakai atasan hijau gelap dan celana magenta/pink, sedang duduk.
  - Atas sampul, huruf kapital putih kecil: "A Ridgeline 877 PODCAST".
  - Huruf kapital putih besar di tengah: "GOOD" pada satu baris, "HANG" pada baris berikutnya.
  - Di bawahnya, huruf kapital putih yang lebih kecil: "WITH ROBIN PARKS".
  - Sudut kiri atas sampul: bentuk gelembung percakapan putih kecil yang berisi logo lingkaran biru-kuning.
  - Sudut kiri bawah, teks putih sangat kecil, sebagian terbaca: "THE HOLLOW".
  - Sudut kanan bawah: badge/logo emas/cokelat kecil, terlalu kecil untuk dibaca (teksnya tidak dikarang).
- Dibangun sebagai bentuk CSS (pola gradien + teks + sosok abstrak), tanpa gambar.
- "Rate show": teks putih tebal, di tengah, tepat di bawah artwork, dengan celah kecil di atas bintang.
- Lima bintang: satu baris horizontal di tengah dari lima bintang lima titik besar yang identik, terisi putih solid, berjarak sama, tepat di bawah "Rate show". Kelimanya sama-sama putih; tidak ada bintang outline saja, setengah, emas, atau yang dibedakan dengan cara lain, dan tidak ada angka atau hitungan di sampingnya.
- Ruang hitam kosong besar: area kosong panjang antara bintang dan tombol, kira-kira sepertiga tinggi layar. Tidak ada teks, kolom, atau ilustrasi di sini.
- "Submit": di dekat bawah, di tengah: tombol pill putih yang sepenuhnya membulat (bentuk kapsul) dengan teks hitam tebal bertuliskan "Submit". Tombol lebih lebar daripada tingginya (kira-kira tiga kali lebih lebar daripada tinggi). Tidak ada tombol lain di sampingnya.
- Tepi bawah: hitam polos di bawah "Submit" sampai bawah layar. Tidak ada bar home-indicator yang terlihat, dan tidak ada teks atau ikon lain yang muncul di bawah "Submit".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Cancel".
- Artwork: "A Ridgeline 877 PODCAST", "GOOD", "HANG", "WITH ROBIN PARKS", "THE HOLLOW" (sebagian terbaca).
- H1: "Rate show" (judul layar).
- Lima bintang (tanpa teks).
- "Submit".
- Tidak ada teks lain di layar.

## §5 Formulir
- Tidak ada formulir. Tidak ada kolom teks, ulasan tertulis, atau keyboard.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Bar emas tipis (statis; fungsi tidak berlabel) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | "Cancel" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Artwork podcast (gambar statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Rate show" + lima bintang (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Submit" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (artwork dibangun sebagai bentuk CSS, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 877 iOS Reviews & Ridgeline 877 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Reviewing & Rating", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Tampilan abu-abu sedang pada bagian bawah layar saat di-scroll di halaman galeri adalah efek overlay/rendering halaman galeri, BUKAN bagian layar Ridgeline 877 — replika memakai hitam sesuai file gambar dasar (WebP 720 × 1681 px) yang hitam seluruhnya. Pill "See similar" galeri sempat menutupi sebagian tombol "Submit" di viewport atas; file gambar langsung menunjukkan "Submit" secara penuh.
- Strip footer file mentah (logo Ridgeline 877 + "Ridgeline 877" + "curated by" + logo galeri) adalah branding galeri pada file, bukan konten Ridgeline 877 di layar — tidak dibangun.
- Teks kecil di kiri bawah ("THE HOLLOW") dan kanan bawah artwork, serta logo lingkaran kecil di kiri atasnya, tidak sepenuhnya terbaca pada ukuran yang ditampilkan; kata-kata/desain persisnya di luar yang dikutip di atas tidak dapat dikonfirmasi — teks badge kanan bawah tidak dikarang.
- Terminal: halaman galeri terdownload (506.352 byte) — CSS-nya milik galeri, bukan layar Ridgeline 877, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada ulasan tertulis, angka rating, rating rata-rata, hitungan rating, "/5", persentase, atau hitungan ulasan di layar.
