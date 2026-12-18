# Spesifikasi — Aperture Journal Co iOS Video Aperture Journal Co (batch 259, #1295, Mobbin)

- Mobbin: https://aperturejournalco.example
- Judul halaman Mobbin: "Aperture Journal Co iOS Video Aperture Journal Co Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Gambar statis, bukan video yang bisa diputar. Aset Mobbin adalah satu screenshot statis (gambar HTML). Tidak ada gerakan, tidak ada video Aperture Journal Co di halaman Mobbin, dan tidak ada gambar video yang terlihat: seluruh area video berwarna hitam solid, tanpa aktor, adegan, ilustrasi, teks subtitle, atau foto yang terlihat — frame hitam dengan kontrol Aperture Journal Co di atasnya.
- ORIENTASI: bingkai ponsel adalah portrait, tapi Aperture Journal Co di dalamnya adalah landscape, ditampilkan diputar 90° berlawanan jarum jam. Semua teks Aperture Journal Co berjalan vertikal dalam tampilan Mobbin, dibaca dari bawah ke atas, dan bar pause tampak horizontal. Memutar gambar 90° searah jarum jam mengembalikan bacaan landscape yang dimaksud: bar pause menjadi vertikal, seek bar vertikal di kanan menjadi seek bar horizontal di sepanjang bawah, dan teks menjadi horizontal. Build mengikuti tampilan Mobbin (atas ke bawah dalam tampilan portrait), dengan pemetaan landscape dicatat di §12.
- Bingkai dan latar: layar ponsel portrait dengan sudut membulat, mengisi bingkai, bezel/tepi hitam. Latar layar hitam solid seluruhnya, dari tepi ke tepi. Tidak ada status bar iOS sama sekali — tidak ada waktu, sinyal, Wi-Fi, baterai, notch, Dynamic Island, atau home indicator. Tidak ada navigation bar atau tab bar yang terlihat.

## §2 Header & footer
- Tidak ada header/footer aplikasi; tidak ada status bar.

## §3 Hero & bagian layar
- Semua teks di layar, berurutan atas ke bawah sebagaimana ditampilkan (tampilan portrait):
  1. "57:35" — kanan atas, angka sans-serif putih kecil, ditulis vertikal (dibaca bawah ke atas).
  2. "Skip Intro" — tengah-kanan atas, teks putih di atas tombol persegi panjang gelap, ditulis vertikal.
  3. "Next Ep." — sisi kanan, putih, ditulis vertikal.
  4. "Audio & Subtitles" — sisi kanan, putih, ditulis vertikal.
  5. "Episodes" — sisi kanan, putih, ditulis vertikal.
  6. "Speed (1x)" — sisi kanan, putih, ditulis vertikal.
  7. "Clip" — sisi kanan, lebih bawah, putih, ditulis vertikal.
  8. "10" — di dalam kontrol rewind lingkaran tengah atas.
  9. "10" — di dalam kontrol forward lingkaran tengah bawah.
  10. "Common People" — kiri bawah, putih, ditulis vertikal, dengan tanda kutip: "Common People" (kutip pembuka di ujung bawah, kutip penutup di ujung atas). Ini adalah teks episode/judul.
- Tidak ada teks lain di layar. Khususnya tidak ada angka waktu yang sudah berlalu, tidak ada "00:00", tidak ada nomor episode, tidak ada season, tidak ada sinopsis, dan tidak ada persentase volume.
- Tata letak dan kontrol, atas ke bawah sebagaimana ditampilkan:
  - Sudut kiri atas: ikon "X" putih (tutup).
  - Di bawah "X", menyusuri tepi kiri: ikon gembok outline putih (badan persegi panjang dengan titik kecil, loop gembok di kirinya sebagaimana ditampilkan) — kunci orientasi/layar.
  - Di bawah gembok: ikon outline putih kecil ketiga, dideskripsikan secara persis karena maknanya tidak pasti pada resolusi ini: persegi kecil tegak di atas dengan bar/base horizontal di bawahnya, seperti huruf "L" / layar kecil di atas dudukan. Ikon ini tidak berlabel dan tidak diberi nama/fungsi.
  - Tengah-kanan atas: tombol "Skip Intro" — persegi panjang abu-abu gelap/hitam dengan border abu-abu muda/putih tipis, teks vertikal putih, menjorok dari tepi kanan, di atas seek bar.
  - Tengah, bertumpuk vertikal: (a) kontrol rewind lingkaran outline putih dengan panah melengkung berlawanan jarum jam dan "10" di tengah; (b) ikon pause besar di tengah persis — dua bar putih tebal horizontal (dua bar vertikal saat diputar ke landscape); (c) kontrol forward lingkaran outline putih dengan panah melengkung searah jarum jam dan "10" di tengah. Ketiganya berjarak rata menyusuri tengah layar, dengan ruang hitam besar di sekitarnya.
  - Tepi kiri, tengah: tiga tombol lingkaran abu-abu arang gelap dalam kolom vertikal, masing-masing dengan ikon jempol outline putih. Atas ke bawah sebagaimana ditampilkan: ikon double-thumbs-up ("love") — dua jempol yang tumpang tindih; satu ikon thumbs-up; satu ikon thumbs-down (terbalik dari yang tengah). Ini adalah kontrol rating yang disebutkan di teks alt Mobbin. Letaknya menjorok dari tepi kiri, kira-kira di tengah tinggi, dengan celah sekitar satu diameter tombol di antara keduanya.
  - Tepi kanan, atas ke bawah: kolom vertikal lima item menu, masing-masing ikon putih dengan label putih yang ditulis vertikal di samping/di atasnya, berjarak rata. Atas ke bawah: "Next Ep." dengan ikon next-track/segitiga play (segitiga dengan bar vertikal); "Audio & Subtitles" dengan ikon speech-bubble/kotak caption (persegi panjang dengan garis); "Episodes" dengan ikon persegi panjang bertumpuk/daftar; "Speed (1x)" dengan ikon gauge/speedometer lingkaran; "Clip" dengan ikon gunting. Label tiap item berada di atas ikonnya sebagaimana ditampilkan; diputar ke landscape tiap label berada di kanan ikonnya.
  - Tepi kanan, seek bar: track vertikal tipis, lurus, abu-abu gelap yang membentang hampir sepanjang tinggi layar, dari tepat di bawah "57:35" di atas sampai dekat tepi bawah. Tidak ada bagian merah yang sudah diputar yang terlihat di sepanjangnya. Di ujung bawahnya ada satu titik/playhead lingkaran merah solid, lebih besar dari lebar track, berada tepat di atas tepi bawah layar. Satu-satunya timecode yang ditampilkan adalah "57:35" di ujung atas track ini.
  - Kiri bawah: judul "Common People" (dikutip, vertikal, putih), dan di bawahnya, di sudut kiri bawah sekali, logo "A" Aperture Journal Co merah terang, ditampilkan menyamping sebagaimana ditampilkan (tegak saat gambar diputar 90° searah jarum jam ke landscape).
  - Bawah, tepat di atas "A": kontrol kecerahan. Ikon matahari putih kecil (lingkaran dengan sinar pendek) di ujung kirinya, diikuti track slider horizontal sebagaimana ditampilkan (vertikal di landscape). Track berwarna abu-abu gelap pada bagian kirinya dan putih pada bagian kanannya, dengan ujung membulat dan tanpa kenop thumb yang terlihat. Sekitar dua perlima track berwarna abu-abu gelap dan sekitar tiga perlima berwarna putih.
- Warna: latar layar hitam solid. Semua teks dan ikon Aperture Journal Co putih. Lingkaran kontrol rating abu-abu arang gelap (kira-kira #333) dengan ikon putih. Tombol "Skip Intro": isi abu-abu sangat gelap/hitam dengan border abu-abu muda/putih tipis dan teks putih. Track seek abu-abu gelap; playhead dan "A" Aperture Journal Co merah terang Aperture Journal Co (merah yang sama untuk keduanya). Track kecerahan abu-abu gelap dan putih; ikon matahari putih. Tidak ada warna lain di layar.
- Tipografi dan spasi: huruf sans-serif putih kecil yang bersih dipakai untuk semua label dan untuk "57:35" dan angka "10". Tata letaknya sangat renggang: sebagian besar layar adalah hitam kosong, dengan kontrol terbatas di tepi kiri, tepi kanan, kolom tengah, dan sudut kiri bawah. Ada ruang lega antara kontrol rewind/pause/forward tengah dan antara item menu kanan.
- Semua ikon dibangun sebagai bentuk CSS, tanpa gambar.

## §4 Heading & teks (urutan baca, semua SEEN)
- "57:35", "Skip Intro", "Next Ep.", "Audio & Subtitles", "Episodes", "Speed (1x)", "Clip", "10", "10", "Common People".
- H1: tidak ada (0 H1 — layar Aperture Journal Co tidak punya heading; "Common People" adalah teks judul episode, bukan heading).

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kontrol tengah (rewind "10" / pause / forward "10", statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Tombol rating tepi kiri (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Menu tepi kanan ("Next Ep." / "Audio & Subtitles" / "Episodes" / "Speed (1x)" / "Clip", statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Seek bar + playhead merah (statis; tidak ada bagian yang sudah diputar) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Skip Intro" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Judul "Common People" + logo "A" + kontrol kecerahan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (frame hitam statis; tidak ada video di build) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 `<video>` di build (sumber adalah screenshot statis dari frame video; area video hitam polos). Iframe: 0. Gambar: 0 `<img>` (semua ikon dan kontrol dibangun sebagai bentuk CSS, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Aperture Journal Co iOS Video Aperture Journal Co Screen", teks alt gambar Mobbin "Aperture Journal Co iOS Video Aperture Journal Co Screen containing Rating Control UI element", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Video Aperture Journal Co", "Watching Video", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (457.258 byte) — CSS-nya milik Mobbin, bukan layar Aperture Journal Co, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Orientasi: build mengikuti tampilan Mobbin (teks vertikal, bar pause horizontal). Memutar gambar 90° searah jarum jam mengembalikan bacaan landscape yang dimaksud.
- Ikon ketiga menyusuri tepi kiri tidak dapat dikenali dengan pasti dari resolusi yang tersedia; bentuknya dideskripsikan di §3 bukan dinamai. Ikon "Audio & Subtitles" juga dideskripsikan berdasarkan bentuknya.
- Tidak ada status bar iOS: tidak ada waktu, tanggal, sinyal, Wi-Fi, baterai, notch, atau home indicator.
- Tidak ada gambar video: tidak ada adegan, aktor, set, ilustrasi, atau foto — area video hitam polos.
- Tidak ada tombol play (ikon pause yang ditampilkan); tidak ada waktu yang sudah berlalu, persentase progres, penanda chapter, atau bagian yang ter-buffer di seek bar.
- Tidak ada kontrol volume: tidak ada ikon speaker, slider volume, atau persentase volume (satu-satunya slider adalah slider kecerahan di kiri bawah).
- Tidak ada panah kembali (hanya "X"), tidak ada nomor episode/season, tidak ada deskripsi, tidak ada ikon cast/streaming nirkabel yang dapat dikenali dengan pasti, tidak ada hitung mundur "Up next" / episode berikutnya, dan tidak ada subtitle atau teks dialog.
