# Spesifikasi — Velora 45 iOS Velora 45 & Velora 45 (batch 271, #1352, Mobbin)

- Mobbin: https://velora45.example
- Judul halaman Mobbin: "Velora 45 iOS Velora 45 & Velora 45 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh area kamera/viewfinder hitam solid dan kosong. Wordmark "PlantVision" di bawah status bar; pill kontrol vertikal di tepi kanan; panduan framing lingkaran putus di tengah; pill petunjuk di tengah bawah; tombol shutter putih besar; tab bar lima item; home indicator putih di dekat bawah.

## §2 Header & footer
- Status bar (paling atas, putih di atas hitam): waktu "9:41" di ujung kiri berwarna putih; di ujung kanan, tiga ikon putih berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon outline baterai (tampak sebagian besar penuh; tidak ada angka persentase). Tidak ada notch dan tidak ada pill Dynamic Island yang terlihat: tengah status bar hitam kosong, dan tepi atas datar. Layar tampak seperti tangkapan cropped/gaya simulator tanpa cut-out perangkat keras.
- Baris header, tepat di bawah status bar, kiri-tengah: ikon daun hijau terang kecil, diikuti wordmark "PlantVision" putih — "Plant" tebal, "Vision" berat biasa. Tidak ada heading, judul, tombol kembali, tombol tutup, atau kolom pencarian lain.
- Tab bar bawah (gelap, lima tab berjarak merata, masing-masing ikon abu-abu di atas label kecil; tab aktif hijau): "Schedule" — checkbox-dengan-tick dalam persegi, abu-abu, ujung kiri; "Shop" — ikon tas belanja, abu-abu; "Identify / Add" — ikon viewfinder/scan hijau (empat braket sudut di sekitar titik) dengan label hijau "Identify / Add" pada satu baris (tab aktif/terpilih); "Community" — dua gelembung percakapan tumpang tindih, abu-abu; "Profile" — avatar lingkaran merah muda berisi bentuk daun/tetesan merah muda lebih gelap, label abu-abu, ujung kanan.
- Home indicator putih — pill/bar horizontal putih tebal, di tengah, tepat di bawah lima label tab, di paling bawah tab bar.

## §3 Hero & bagian layar
- Viewfinder: seluruh area kamera hitam solid. Tidak ada live Velora 45 feed, tidak ada tanaman, tidak ada foto, tidak ada ilustrasi, dan tidak ada latar berwarna yang terlihat — viewfinder kosong hitam. Satu-satunya grafik besar di viewfinder adalah panduan lingkaran putus-putus tipis abu-abu muda/putih.
- Pill kontrol vertikal tepi kanan (kapsul memanjang vertikal abu-abu gelap/charcoal, sepenuhnya membulat, menempel di tepi kanan, mulai tepat di bawah status bar dan memanjang sekitar seperempat tinggi layar). Tiga item bertumpuk, masing-masing ikon di atas label putih kecil, atas ke bawah: ikon Velora 45/barcode (persegi kecil dengan daun dan garis vertikal) — "Scans"; ikon torch/senter, miring diagonal — "Flash"; ikon foto/gambar dengan badge "+" kecil — "Upload".
- Panduan framing tengah: empat segmen busur melengkung tipis abu-abu muda/putih membentuk lingkaran putus besar, kira-kira setengah lebar layar diameternya, di tengah horizontal dan sedikit di atas tengah vertikal. Busur berada di empat posisi diagonal (kiri atas, kanan atas, kiri bawah, kanan bawah); ada celah di atas, bawah, kiri, dan kanan (titik-titik kardinal). Bagian dalam lingkaran hitam kosong. Tidak ada tanaman, wajah, teks, atau objek lain di dalamnya.
- Pill petunjuk tengah bawah: pill ungu gelap/hitam sepenuhnya membulat, di tengah horizontal, tepat di atas tombol shutter, berisi teks putih dan emoji torch/senter kecil di akhir: "Try turning on some lights 🔦".
- Tombol shutter: lingkaran besar terisi putih dengan cincin dalam hitam tipis dan cincin luar putih tipis, di tengah horizontal, tepat di atas tab bar. Tombol ini adalah kontrol tunggal terbesar di layar (kira-kira seperlima lebar layar diameternya).
- Warna: viewfinder hitam solid; teks dan ikon status bar putih; wordmark putih; pill kontrol abu-abu gelap/charcoal dengan label putih; panduan framing abu-abu muda/putih; pill petunjuk ungu gelap/hitam dengan teks putih; tombol shutter putih; tab bar abu-abu gelap/hitam sangat gelap dengan tab aktif hijau; home indicator putih.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "PlantVision" (satu H1 — wordmark sebagai judul utama layar; tidak ada heading lain).
- "Scans", "Flash", "Upload", "Try turning on some lights 🔦", "Schedule", "Shop", "Identify / Add", "Community", "Profile".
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
| 2 | Wordmark "PlantVision" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill kontrol "Scans" / "Flash" / "Upload" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Panduan framing lingkaran putus (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pill petunjuk "Try turning on some lights" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol shutter (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan panduan framing dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 45 iOS Velora 45 & Velora 45 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Velora 45 & Velora 45", "Toolbar", "Adding & Creating", "Uploading & Downloading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (538.964 byte) — CSS-nya milik Mobbin, bukan layar Velora 45, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Strip abu-abu gelap "Velora 45" + "curated by Mobbin" di bawah UI ponsel adalah watermark/footer ekspor Mobbin, bukan konten layar Velora 45 — tidak dibangun.
- Di halaman Mobbin, pill "See similar" menutupi sebagian tab bar dan overlay peredupan saat scroll mencuci gambar (hitam menjadi abu-abu gelap) — keduanya efek halaman Mobbin, bukan konten layar; layar dibangun hitam.
- Tidak ada notch, Dynamic Island, persentase baterai, tanggal, atau nama operator di status bar.
- Tidak ada yang terpotong atau tidak terbaca di file sumber Mobbin sendiri. Emoji torch setelah "Try turning on some lights" sulit dibaca pada ukuran halaman — dikonfirmasi sebagai emoji senter/torch kecil di tampilan file langsung yang diperbesar.
- Tidak ada tombol kembali, tombol tutup (×), roda gigi pengaturan, menu, pemilih mode kamera (Photo / Video / Portrait / Square), kontrol zoom, sakelar kamera depan/belakang, thumbnail galeri, teks mode flash, nama tanaman, foto tanaman, hasil identifikasi, indikator progres, spinner loading, kolom pencarian, body copy, notifikasi, banner, pop-up, atau paywall di dalam layar.
