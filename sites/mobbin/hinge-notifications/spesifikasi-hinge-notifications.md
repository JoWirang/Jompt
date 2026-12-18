# Spesifikasi — Halcyon Co 84 iOS Halcyon Co 84 (batch 283, #1413, Mobbin)

- Mobbin: https://halcyonco84.example
- Judul halaman Mobbin: "Halcyon Co 84 iOS Halcyon Co 84 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat dan border tipis terang di atas latar halaman putih Mobbin. Latar putih; kartu utama "Likes You" abu-abu sangat muda; kartu baris kedua putih/abu-abu sangat muda (kiri) dan pink-beige pucat (kanan). Tab bar arang gelap dengan sudut bawah membulat; home indicator putih di bawah tab bar.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan). Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai. Tidak ada persentase baterai. Tidak ada notch dan tidak ada Dynamic Island — area antara waktu dan ikon kanan polos putih.
- Home indicator: ADA — bar horizontal putih di tengah di bawah tab bar, terlihat setelah pill "See similar" di-scroll menjauh.
- Tab bar: ADA — arang gelap, hanya ikon (tanpa label teks), badge "50+" (pill ungu) dan "3" (lingkaran ungu).

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- H1: "Likes You" (heading tebal besar). Kata "Halcyon Co 84" TIDAK ada di layar ponsel itu sendiri — hanya di H1 Mobbin dan alt gambar.
- "Your profile is seen sooner" diikuti ikon info "i" kecil dalam lingkaran.
- Ikon urut/filter kecil (slider horizontal dengan panah bawah) di kiri chip "Recent".
- Chip filter: "Recent" (isi hitam, teks putih — terpilih), "Your type", "Last active", "Nea" (TERPOTONG di tepi kanan layar; kata lengkap tidak terbaca — dibangun persis "Nea", tidak dilengkapi).
- "Liked your photo" (miring, di dalam gelembung percakapan abu-abu muda).
- Kartu foto (panel): orang duduk di bangku dekat kolam/dek (wajah tertutup oval abu-abu, atasan tanpa lengan hitam bergambar, celana pendek denim, trainer putih, tato lengan).
- "Ivan" (nama tebal).
- Baris kedua, hanya bagian atasnya terlihat di atas tab bar: "Liked your photo" (kartu kiri) dan "You just met the fun…" (kartu kanan, berakhir dengan elipsis).
- Tab bar: kiri ke kanan, ikon "H" (Halcyon Co 84), garis bintang, ikon mirip hati dengan badge "50+", ikon mirip gelembung percakapan dengan badge "3", dan ikon avatar lingkaran abu-abu. Tanpa label teks di bawah ikon.
- "Nea", "You just met the fun…", dan baris kedua yang setengah tersembunyi terpotong DI DALAM file gambar sumber itu sendiri, bukan oleh viewport Mobbin — scroll halaman Mobbin mengungkap tepi bawah penuh gambar (tab bar dan home indicator) namun teks-teks itu tetap terpotong, dan baris kedua tetap setengah tersembunyi di belakang tab bar di dalam gambar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Likes You".
- "Your profile is seen sooner".
- "Recent" / "Your type" / "Last active" / "Nea".
- "Liked your photo" (gelembung).
- "Ivan".
- "Liked your photo" (baris kedua kiri) / "You just met the fun…" (baris kedua kanan).
- Tab bar: "50+" / "3" (badge, tanpa label).

## §5 Formulir
- Chip filter ("Recent" terpilih) — bukan formulir input.
- Tidak ada kolom pencarian, tombol call-to-action, atau kontrol tersegmentasi selain chip filter.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Likes You" + "Your profile is seen sooner" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Chip filter "Recent" / "Your type" / "Last active" / "Nea" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu foto "Liked your photo" + "Ivan" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris kedua setengah tersembunyi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tab bar + badge "50+" / "3" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator putih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (kartu foto dibangun sebagai panel berlabel, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 84 iOS Halcyon Co 84 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Chip", "Misc".
- Terminal: halaman Mobbin terdownload (409.479 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 84, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Carousel: halaman live hanya berisi 8 kartu, bukan 18 (diverifikasi di struktur halaman — tepat 8 elemen `<article>` — dan dengan scroll strip sampai ujung). 10 kartu yang hilang tidak dikarang.
- Chip filter keempat hanya terbaca "Nea" — kata lengkapnya tidak dilengkapi dari konteks; kartu kanan baris kedua berakhir di "You just met the fun…" dengan sisanya tidak terbaca.
- Dua ikon tab bar ber-badge tidak punya label, jadi fungsi persisnya tidak bisa dikonfirmasi hanya dari layar (hanya dideskripsikan bentuknya).
- Perilaku thumbnail carousel: satu klik tombol "Scroll right" mengubah thumbnail terlihat dari setiap kartu yang terlihat menjadi layar lain dari app yang sama; klik selanjutnya tidak mengubah apa-apa. Judul dan tag dicatat dari struktur tautan yang stabil, bukan dari thumbnail yang berubah itu.
- Kursor panah hitam di atas chip "Your type" di screenshot adalah pointer browser, bukan bagian dari layar Halcyon Co 84.
- Pill "See similar" milik Mobbin pada awalnya menutupi tengah tab bar ponsel — scroll mengungkap tab bar penuh; pill TIDAK dibangun.
