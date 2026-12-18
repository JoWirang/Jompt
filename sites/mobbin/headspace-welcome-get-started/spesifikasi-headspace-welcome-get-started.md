# Spesifikasi — Harbor Craft 50 iOS Harbor Craft 50 & Get Started (batch 262, #1307, Mobbin)

- Mobbin: https://harborcraft50.example
- Judul halaman Mobbin: "Harbor Craft 50 iOS Harbor Craft 50 & Get Started Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi, latar putih polos di seluruh layar, dengan ruang putih kosong besar antara status bar dan heading, dan lagi antara teks badan dan ilustrasi. Heading rata kiri ~22% ke bawah; teks badan tepat di bawahnya; tiga titik carousel di tengah ~35% ke bawah; ilustrasi besar menempati kira-kira sepertiga tengah-bawah layar (~45–82% ke bawah); tombol "Continue" ~86–91% ke bawah; home indicator ~93% ke bawah.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" di kiri atas; di kanan atas, berurutan, ikon sinyal seluler (empat bar menanjak), ikon kipas Wi-Fi, dan ikon baterai yang ditampilkan penuh/hitam. Tidak ada notch dan tidak ada Dynamic Island — tepi atas datar, dengan waktu dan ikon di sudut dan ruang putih kosong di antaranya. Tidak ada nama operator, lokasi, atau ikon status lain.
- Tidak ada header aplikasi, tidak ada footer aplikasi. Home indicator hitam — bar horizontal hitam pendek dan tebal di tengah di paling bawah layar aplikasi.

## §3 Hero & bagian layar
- Ilustrasi (besar, di bawah titik-titik): tiga potret foto orang yang tersenyum, masing-masing dipotong dengan latar bentuk abstrak membulat yang terang dan datar, disusun dalam kelompok longgar, dengan bentuk dekoratif kecil di sekitarnya:
  - Kiri atas: pria berambut gelap pendek dan berkacamata, tersenyum lebar, memakai kemeja biru gelap dengan pola putih kecil, dengan latar bentuk blob membulat biru terang.
  - Kanan atas: wanita berambut keriting abu-abu/gelap, tersenyum, memakai kemeja kotak-kotak biru-putih, dengan latar bentuk blob persegi membulat pink terang.
  - Tengah bawah-kiri: wanita berambut kepang panjang, tersenyum lebar, memakai kemeja berpola muda dengan kerah biru pucat, dengan latar bentuk blob membulat kuning terang.
  - Dekorasi: busur pelangi (garis pink, kuning, dan oranye/merah) yang masuk dari tepi paling kiri di samping pria; setengah lingkaran biru kecil dan bentuk abu-abu pucat/putih di tepi paling kanan di samping wanita berbaju pink; bintang/sparkle kuning kecil berujung empat di tepi kanan, sejajar dengan potret bawah; dan gelembung percakapan oranye dengan tiga titik putih di dalamnya, tepat di kanan kepala potret bawah.
  - Ilustrasi meluber melewati tepi kiri dan kanan layar — pelangi di kiri dan bentuk biru/abu-abu di kanan terpotong oleh tepi layar di file sumber itu sendiri.
- Potret foto dibangun sebagai panel warna CSS (bukan foto, tanpa `<img>`); blob biru/pink/kuning dan dekorasi dibangun sebagai bentuk CSS.
- Warna: latar putih; teks arang gelap/hitam; tombol biru terang; blob biru terang, pink terang, kuning terang; gelembung oranye.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "We’re better together" (satu H1 — besar, tebal, arang gelap/hitam, rata kiri, satu baris, dengan apostrof keriting di "We’re").
- Teks badan (lebih kecil, berat reguler, abu-abu gelap/hitam, rata kiri, tepat di bawah heading, membungkus dalam dua baris): "You’re joining millions of people caring for / their minds." — dikutip persis, jeda baris setelah "for". Apostrof di "You’re" keriting.
- Tombol: "Continue" (satu-satunya tombol layar — pill biru terang lebar penuh, teks putih di tengah).
- Tidak ada kata lain yang muncul di layar aplikasi itu sendiri.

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
| 2 | Heading "We’re better together" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks badan "You’re joining millions..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Titik-titik carousel 3 halaman (statis; halaman tengah) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ilustrasi tiga potret + dekorasi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 50 iOS Harbor Craft 50 & Get Started Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Harbor Craft 50 & Get Started", "Creating Account", "Onboarding", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (513.815 byte) — CSS-nya milik Mobbin, bukan layar Harbor Craft 50, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Di bawah layar aplikasi, hanya di file sumber: file 720×1680 punya strip arang gelap tambahan di bawah layar ponsel (di bawah home indicator), berisi, di kiri, logo lingkaran oranye Harbor Craft 50 dan kata "Harbor Craft 50", dan, di kanan, teks "curated by" diikuti logo Mobbin dan "Mobbin". Ini strip watermark/footer Mobbin di file, bukan bagian layar aplikasi Harbor Craft 50, dan tidak terlihat di tampilan ponsel berbingkai Mobbin di halaman — TIDAK dibangun.
- Warna hex persis tidak dinyatakan di halaman Mobbin — warna di build adalah deskripsi visual, bukan nilai yang dinyatakan.
- Pill "See similar" Mobbin menutupi tengah tombol "Continue" di tampilan halaman dan efek peredupan saat scroll memudarkan bagian atas gambar; keduanya efek halaman, bukan di file sumber, dan tombol penuh dikonfirmasi di tampilan file langsung — layar dibangun lengkap.
- Tidak ada tombol kembali, "Skip", "Log in", "Sign up", kolom email/password, atau tombol lain selain "Continue". Tidak ada navigation bar bawah, tab bar, atau header/navigasi dalam aplikasi. Tidak ada logo aplikasi, wordmark Harbor Craft 50, dan kolom pencarian di dalam layar aplikasi itu sendiri. Tidak ada baris kedua teks tombol, teks syarat/privasi, dan cetakan kecil.
