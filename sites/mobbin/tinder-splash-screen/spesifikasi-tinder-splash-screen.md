# Spesifikasi — Vespera 50 Splash Screen (batch 261, #1304, galeri layar)

- galeri layar: https://vespera50.example
- Judul halaman galeri layar: "Vespera 50 Splash Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik proyek 23 Nov 2026: "galeri layar cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel tegak tinggi dengan sudut membulat di keempat sisinya, tanpa bezel ponsel atau bingkai perangkat di sekelilingnya.

## §2 Header & footer
- Status bar (tepi atas, teks/ikon putih di atas gradien oranye): di kiri, waktu "9:41" putih; di kanan, berkelompok, ikon bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (baterai tampak hampir penuh). Tidak ada notch dan tidak ada potongan potongan kamera yang terlihat — tepi atas adalah tepi lurus yang berkelanjutan dengan sudut membulat, dan item status bar berada langsung di atas gradien.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada bar home indicator di bawah — area bawah adalah gradien bersih di bawah baris "from HarborGroup". Kartu layar serupa lain di halaman yang sama (aplikasi lain di galeri) menampilkan bar home-indicator hitam di thumbnail-nya, jadi ketiadaannya di sini ada di gambar sumber Vespera 50 itu sendiri, bukan artefak pemotongan tampilan halaman.

## §3 Hero & bagian layar
- Latar: gradien vertikal halus yang mengisi seluruh layar. Oranye terang di atas, bergradasi melalui oranye-pink / koral di tengah menjadi pink yang lebih lembut dan sedikit lebih pucat di bawah. Tidak ada pola, foto, ilustrasi, atau elemen latar lain.
- Tengah, sedikit di atas tengah vertikal: satu logo api Vespera 50 putih besar. Bentuknya api bergaya yang dikenal, putih solid, dengan ujung runcing yang melengkung ke kanan di atas dan badan membulat; menempati kira-kira seperempat lebar layar dan merupakan satu-satunya grafik besar di layar. Tidak ada wordmark "Vespera 50" di mana pun di layar — hanya simbol api.
- Di dekat bawah, di tengah, baris kecil teks putih: "from HarborGroup". Terbaca, kiri ke kanan: kata huruf kecil "from", lalu monogram kecil putih HarborGroup, lalu "HarborGroup" dengan huruf kapital M dan kapital G tanpa spasi. Teksnya kecil (jauh lebih kecil dari api), dalam sans-serif ringan, dan berada tidak jauh di atas tepi bawah, jauh dari sudut bawah layar yang membulat.
- Warna: gradien oranye terang → koral → pink lembut; teks dan ikon status bar putih; logo api putih solid; teks "from HarborGroup" putih.
- Tidak ada tombol, tautan, atau call-to-action apa pun (tidak ada "Log in", "Sign up", "Continue", atau semacamnya). Tidak ada navigation bar bawah, tab bar, atau navigasi apa pun. Tidak ada potongan kamera, notch, atau potongan kamera; tidak ada ikon aplikasi, ilustrasi, foto, atau grafik sekunder. Tidak ada tagline, nomor versi, dan tidak ada spinner loading atau indikator progres.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Baris bawah: "from HarborGroup".
- H1: TIDAK ADA — layar tidak punya teks heading (hanya logo api sebagai grafik dan baris kecil "from HarborGroup"); tidak ada `<h1>` di build.
- Tidak ada teks, heading, tombol, ikon, atau label lain di layar.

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
| 2 | Gradien latar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Logo api Vespera 50 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | "from HarborGroup" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ruang kosong atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (logo api dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Vespera 50 Splash Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Splash Screen", "Creating Account", "Logging In", "Onboarding", "Searching & Finding", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri layar terdownload (631.843 byte) — CSS-nya milik galeri layar, bukan layar Vespera 50, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Nilai warna gradien yang tepat adalah deskripsi visual, bukan nilai yang dinyatakan di halaman.
- Saat halaman di-scroll, bagian atas gambar ponsel perlahan diredupkan/dipudarkan dengan overlay putih saat melewati area header — efek halaman galeri layar, bukan konten layar; layar dibangun dengan gradien penuh.
- Tidak ada yang terpotong atau tidak terbaca di gambar ponsel itu sendiri: seluruh gambar terlihat dengan scroll — status bar di atas dan baris "from HarborGroup" serta sudut bawah yang membulat semuanya terlihat penuh dan terbaca di crop yang diperbesar. Satu-satunya penutup gambar adalah chrome halaman galeri layar: pill mengambang "See similar" di kanan bawah dan overlay peredupan/pudar putih di atas saat scroll.
