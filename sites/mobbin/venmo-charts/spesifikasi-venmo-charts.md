# Spesifikasi — Velora 47 iOS Charts (batch 277, #1385, Mobbin)

- Mobbin: https://velora47.example
- Judul halaman Mobbin: "Velora 47 iOS Charts Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Gambar ponsel adalah persegi panjang putih dengan sudut membulat dan border abu-abu muda tipis, di tengah di kartu Mobbin putih. Latar layar ponsel putih seluruhnya.

## §2 Header & footer
- Status bar (atas ponsel, latar putih): kiri, "9:41" dengan titik dua (bukan titik); kanan, berurutan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai horizontal hitam solid. Tidak ada persentase baterai yang ditampilkan. Tidak ada cut-out notch atau Dynamic Island yang terlihat di gambar.
- Tidak ada tab bar, navigation bawah, home indicator, kolom pencarian, logo atau wordmark Velora 47 di dalam layar ponsel, nama pengguna, avatar, saldo, atau total portofolio selain harga Bitcoin, tanggal selain waktu status bar "9:41", atau toggle Buy/Sell selain tombol "Buy" tunggal dan tombol swap melingkar.
- Home indicator: TIDAK ADA. Tidak ada bar home-indicator hitam atau abu-abu yang terlihat di bawah layar ponsel.

## §3 Bagian layar
- Di bawah status bar, di kiri, chevron kiri abu-abu "<" (tombol kembali). Tidak ada judul yang ditampilkan di sampingnya.
- "Bitcoin" — teks hitam tebal kecil, rata kiri.
- "$64,167.13" — harga hitam tebal besar, rata kiri, tepat di bawah "Bitcoin".
- "- $2,156.81 (3.25%) Past week" — teks kecil di bawah harga; "- $2,156.81 (3.25%)" merah, "Past week" abu-abu.
- Chart garis merah yang tipis dan bergerigi mengisi tengah layar, tanpa sumbu, gridline, label sumbu, atau titik data yang terlihat. Chart dimulai di tepi kiri pada titik tinggi, jatuh curam ke titik rendah di kiri tengah, lalu naik tidak merata ke tepi kanan, berakhir tinggi di kanan. Garis chart terpotong oleh tepi kiri dan kanan gambar. Chart dibangun sebagai SVG inline.
- Baris pemilih rentang waktu, kiri ke kanan: "24h", "1w", "1m", "6m", "1y", "All". "1w" terpilih: teks putih di atas pill hitam. Yang lain teks hitam/abu-abu di atas putih.
- "Price alerts" — teks abu-abu/hitam kecil di kiri — dengan toggle switch di kanan. Toggle mati: track putih dengan knob melingkar abu-abu gelap di kiri.
- Ikon melingkar oranye dengan simbol Bitcoin "₿" putih, rata kiri.
- "What is Bitcoin (BTC)?" — heading tebal abu-abu/hitam di bawah ikon oranye.
- "• Bitcoin was created to be a new kind of digital" — baris pertama teks body abu-abu kecil, dimulai dengan bullet "•".
- "currency that could be sent directly from one person" — baris kedua teks yang sama, dengan descender-nya terpotong oleh garis horizontal tipis di gambar sumber (lihat §12); sisa kalimat tidak terlihat.
- Tombol persegi panjang biru terang yang lebar dan sepenuhnya membulat dengan teks putih "Buy", dekat bawah ponsel.
- Di kanan "Buy", tombol melingkar kecil dengan outline biru/abu-abu muda tipis dan ikon double-arrow / swap biru (dua panah horizontal yang menunjuk ke arah berlawanan).
- Di bawah "Buy" hanya ada ruang putih kosong sampai sudut bawah membulat gambar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Bitcoin".
- H1: "$64,167.13".
- "- $2,156.81 (3.25%) Past week".
- Pemilih rentang: "24h", "1w", "1m", "6m", "1y", "All".
- "Price alerts".
- "What is Bitcoin (BTC)?".
- "• Bitcoin was created to be a new kind of digital" / "currency that could be sent directly from one person" (baris kedua terpotong di sumber).
- Tombol: "Buy".

## §5 Formulir
- Tidak ada formulir (toggle "Price alerts" adalah saklar tampilan, bukan kolom input).

## §6 Harga
- Harga Bitcoin "$64,167.13" dan perubahan "- $2,156.81 (3.25%)" adalah teks statistik, BUKAN durasi.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Harga H1 "$64,167.13" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Chart garis merah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Pemilih rentang waktu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Toggle "Price alerts" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Penjelasan "What is Bitcoin (BTC)?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Buy" + tombol swap (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (chart dibangun sebagai SVG inline, ikon Bitcoin sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- "$64,167.13", "- $2,156.81 (3.25%)" — teks statistik, bukan durasi.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 47 iOS Charts Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Charts", "Product Detail", "Segmented Control", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (439.301 byte) — CSS-nya milik Mobbin, bukan layar Velora 47, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Paragraf "What is Bitcoin (BTC)?" terpotong di file sumber Mobbin itu sendiri, bukan hanya di viewport halaman: setelah scroll sehingga seluruh bawah ponsel terlihat, baris kedua "currency that could be sent directly from one person" masih terpotong di descender-nya oleh garis horizontal tipis, dan tidak ada teks lebih lanjut yang muncul di bawahnya sebelum tombol "Buy". Kalimat karena itu tidak bisa dilengkapi dari layar ini; build membangung dua baris persis sebagaimana ditampilkan, tanpa melengkapi kalimat.
- Tertutupnya tombol "Buy" di tampilan awal hanya efek viewport (pill mengambang "See similar" tumpang tindih); setelah scroll, tombol "Buy" penuh dan tombol swap melingkar di sampingnya jelas terlihat — build memakai keduanya penuh.
- Detail apa pun di dalam persegi abu-abu pucat di samping H1 Mobbin (gambar "Velora 47 logo") tidak terbaca — persegi tampak kosong/pucat di screenshot; tidak dibangun.
- Apakah pill mengambang "See similar" dimaksudkan untuk bertahan atau menghilang saat scroll tidak terverifikasi (ada di tampilan awal, tidak ada di screenshot yang di-scroll belakangan).
- Bentuk persis garis chart (posisi titik-titik) adalah perkiraan visual dari tangkapan — garis merah bergerigi tanpa sumbu/gridline/label; tidak ada nilai data yang ditampilkan di chart.
