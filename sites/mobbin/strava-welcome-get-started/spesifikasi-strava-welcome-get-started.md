# Spesifikasi — Solstice Works 878 iOS Solstice Works 878 & Get Started (batch 262, #1310, galeri)

- galeri: https://solsticeworks878.example
- Judul halaman galeri: "Solstice Works 878 iOS Solstice Works 878 & Get Started Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar adalah foto luar ruangan full-bleed yang menempati kira-kira 60% atas layar, dengan bagian bawah putih yang menempati kira-kira 40% bawah. Kartu putih bersudut membulat berada di tengah di atas batas antara keduanya, tumpang tindih dengan keduanya. Tidak ada bingkai/bezel ponsel yang terlihat di gambar — screenshot itu sendiri adalah konten layar dari tepi ke tepi.

## §2 Header & footer
- Status bar (tepi atas, teks/ikon hitam di atas langit pucat foto): waktu "9:41" di kiri atas; di kanan atas, berurutan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (hampir penuh, outline hitam dengan isi hitam). Tidak ada notch dan tidak ada Dynamic Island — tepi atas adalah tepi lurus dan datar di atas foto, tanpa potongan.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada home indicator (tidak ada pill putih/hitam di tepi bawah di atas strip atribusi).

## §3 Hero & bagian layar
- Foto (kira-kira 60% atas, lebar penuh): adegan kelompok luar ruangan di siang hari di rumput kering. Di kiri, wanita dalam tampilan profil/tiga-perempat, tersenyum, memakai kacamata hitam, atasan lengan panjang oranye di atas lapisan bermotif merah/putih, dan celana pendek hitam, dengan rambut gelapnya dikuncir dan kedua lengan terangkat di atas kepala, tangan terbuka seolah high-five. Di kanan, dua orang terlihat sebagian/terpotong oleh tepi kanan: satu memakai atasan lengan panjang abu-abu gelap/hitam dan celana pendek gelap dengan topi dan kacamata hitam bernuansa oranye, lengan terangkat; orang kedua di tepi paling kanan, sebagian besar di luar bingkai, dengan tato yang terlihat di paha dan celana pendek merah. Langit biru-hijau pucat/berkabut. Foto adalah latar layar, bukan ilustrasi.
- Foto dibangun sebagai panel warna CSS (gradien langit biru-hijau pucat ke rumput kering + siluet abstrak) — bukan foto, tanpa `<img>`.
- Wordmark "Solstice Works 878": besar, tebal, putih, huruf kapital semua, di tengah secara horizontal di sepertiga atas foto, berada di atas orang/langit, kira-kira seperlima tinggi layar. Ini satu-satunya teks di atas foto. Wordmark BUKAN heading.
- Kartu putih (di tengah, sudut membulat, bayangan lembut; atasnya kira-kira sepertiga ke bawah layar dan bawahnya tepat di atas headline di bawah):
  - Baris atas kartu, kiri ke kanan: kata "Close" teks abu-abu gelap kecil di kiri; kata "Run" teks hitam tebal kecil di tengah; ikon roda gigi/pengaturan (cog) di kanan.
  - Di bawahnya, peta yang mengisi sebagian besar setengah atas kartu: peta taman hijau muda dengan jalan/jalur putih, garis rute putus-putus hijau gelap, area danau/air biru pucat di kanan bawah, titik/pin lokasi biru kecil, dan dua penanda lingkaran hijau gelap kecil. Label peta kecil dan hanya sebagian terbaca pada resolusi ini: "Cedar Dr" (kanan atas peta), "Linden Park" (tengah-kiri), "The Meadowmere" (tengah bawah); satu label biru kecil lain di dekat tengah tidak terbaca dengan andal — TIDAK dibangun (tidak ditebak). Pill pegangan drag horizontal abu-abu muda pendek berada di tengah tepat di bawah peta.
  - Di bawah peta, heading hitam tebal "Choose a Sport".
  - Di bawahnya, sub-heading tebal kecil "Your Top Sports", lalu baris empat ikon olahraga lingkaran dengan label di bawah masing-masing, kiri ke kanan: (1) ikon sepeda, label "Ride"; (2) ikon sepatu lari oranye di atas lingkaran oranye pucat, label "Run" oranye — ini yang terpilih/disorot; (3) ikon sepatu hiking, label "Hike"; (4) ikon ski bersilang, label "Ski". Lingkaran pertama, ketiga, dan keempat abu-abu pucat; hanya "Run" yang oranye. Ikon dibangun sebagai bentuk CSS (aproksimasi).
  - Di bawahnya, sub-heading tebal kecil "Water Sports", lalu dua baris, masing-masing dengan ikon garis kecil di kiri dan label: ikon garis bergelombang dengan "Swim", dan ikon papan selancar dengan "Surf". Kartu berakhir tepat di bawah "Surf", dengan tepi bawah membulat dan garis pembagi tipis di atas "Water Sports".
- Bagian bawah putih (di bawah foto/kartu):
  - Headline hitam di tengah dengan wajah serif/sans campuran besar (berat reguler, sentence case): "Track your active life in one place."
  - Di bawahnya, di tengah, indikator halaman/carousel empat titik: titik pertama oranye, tiga lainnya abu-abu gelap/hitam — yaitu halaman 1 dari 4.
  - Di bawahnya, tombol pill lebar penuh (membulat penuh) oranye terang dengan teks putih tebal di tengah: "Join for free".
  - Di bawahnya, di tengah, teks oranye tanpa latar tombol (tautan/teks tombol): "Log in".
- Warna: foto dalam nuansa luar ruangan alami (atasan oranye, celana pendek gelap, rumput hijau, langit biru-hijau pucat); kartu putih dan bagian bawah putih; teks hitam; oranye (oranye terang mirip #FC4C02) dipakai untuk ikon/label "Run" yang terpilih, titik halaman pertama, tombol "Join for free", dan "Log in"; peta hijau/biru; strip atribusi arang gelap.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Wordmark: "Solstice Works 878" (bukan heading).
- Kartu: "Close", "Run", "Choose a Sport", "Your Top Sports", "Ride", "Run", "Hike", "Ski", "Water Sports", "Swim", "Surf".
- Label peta: "Cedar Dr", "Linden Park", "The Meadowmere".
- H1: "Track your active life in one place." (satu H1 — headline di tengah di bagian bawah putih).
- Tombol: "Join for free".
- Tautan: "Log in".
- Strip atribusi (bukan konten layar): "Solstice Works 878" dan "curated by galeri".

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
| 2 | Foto luar ruangan + wordmark "Solstice Works 878" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu putih: "Close" + "Run" + peta (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | "Choose a Sport" + "Your Top Sports" + 4 ikon (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Water Sports" + "Swim" + "Surf" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Headline + 4 titik + "Join for free" + "Log in" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto dan peta dibangun sebagai panel/bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 878 iOS Solstice Works 878 & Get Started Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Solstice Works 878 & Get Started", "Creating Account", "Onboarding", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (567.865 byte) — CSS-nya milik galeri, bukan layar Solstice Works 878, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Strip bawah file sumber (atribusi galeri, melekat di file gambar, bukan bagian UI aplikasi Solstice Works 878): strip horizontal arang gelap/hitam di paling bawah file 720×1680, berisi di kiri logo Solstice Works 878 persegi oranye (tanda "A" Solstice Works 878 putih) diikuti kata putih "Solstice Works 878", dan di kanan teks putih "curated by" diikuti logo galeri putih dan kata "galeri" — TIDAK dibangun.
- Foto ter-crop oleh bingkai di kedua sisi di file sumber itu sendiri — orang-orang di kanan terpotong di tengah badan di tepi kanan, dan wanita di kiri terpotong di tepi kiri — dan baris olahraga kartu putih berakhir di "Surf" tanpa olahraga lebih lanjut yang terlihat (kartu mungkin bisa di-scroll, tetapi tidak ada scrollbar yang ditampilkan).
- Label peta terkecil ada di file tetapi terlalu kecil/buram untuk dibaca dengan andal pada resolusi yang diberikan (satu label air biru di tengah tidak terbaca); itu batasan resolusi file sumber, bukan crop tampilan halaman — label itu tidak dibangun.
- Apakah daftar "Choose a Sport" berlanjut di bawah "Surf" tidak bisa ditentukan dari satu screenshot statis ini, karena tidak ada scrollbar atau baris lebih lanjut yang ditampilkan.
- Tidak ada tab bar / navigasi bawah; tidak ada home indicator bar; tidak ada panah kembali; tidak ada tautan "Skip"; tidak ada kolom pencarian; tidak ada kolom formulir; tidak ada tombol login sosial; tidak ada teks syarat, privasi, usia, atau langganan/harga; tidak ada tutup "×" di layar utama itu sendiri (kartu punya teks "Close"); tidak ada affordance notifikasi, profil, atau pengaturan selain ikon roda gigi kecil di dalam kartu putih; tidak ada headline kedua atau paragraf badan selain "Track your active life in one place."
- Pill "See similar" galeri dan overlay gelap saat scroll adalah efek halaman galeri, bukan konten layar — tidak dibangun.
