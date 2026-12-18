# Spesifikasi — X iOS Dark Mode (batch 270, #1348, galeri)

- galeri: https://vespera52.example (redirect ke https://vespera52.example)
- Judul halaman galeri: "Vespera 52 iOS Dark Mode Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh latar layar hitam solid (dark mode sejati); semua teks dan ikon putih atau abu-abu muda, kecuali satu tombol "GET" biru terang dan satu pill "BriefcaseOps West" putih.

## §2 Header & footer
- Status bar (baris atas, putih di atas hitam): "9:41" di ujung kiri; di ujung kanan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (baterai ditampilkan hampir penuh). Tengah baris status bar polos hitam — tidak ada pill Dynamic Island atau outline notch yang bisa dibedakan dengan latar hitam.
- Baris header aplikasi, tepat di bawah status bar: di ujung kiri, avatar foto profil lingkaran kecil (foto seorang pria) dengan titik biru kecil di tepi kanan atasnya; di tengah, ikon roket/peluncuran kecil diikuti "Auto" putih tebal dengan chevron bawah kecil "⌄" (kontrol pemilih model); di ujung kanan, dua ikon outline putih — jam dengan panah berlawanan arah jarum jam (riwayat) dan persegi dengan pensil diagonal (compose/chat baru).
- Bar navigation bawah (hitam, di paling bawah layar, lima ikon outline putih TANPA label): ikon rumah/home di ujung kiri; ikon kaca pembesar/pencarian; di tengah, logo Nova lingkaran yang digaris; ikon lonceng (notifikasi); ikon amplop/mail di ujung kanan. Di bawah bar navigation hanya ada strip pendek hitam sampai sudut bawah membulat.

## §3 Hero & bagian layar
- Banner download (kartu persegi panjang membulat abu-abu gelap dengan outline abu-abu tipis, membentang hampir seluruh lebar layar): di kiri, logo Nova (tanda lingkaran yang digaris / mirip "Ø") putih/abu-abu; di kanannya, dua baris teks — putih tebal "Download the Nova app" pada baris pertama dan abu-abu lebih kecil "Access advanced Nova features" pada baris kedua; di ujung kanan, tombol pill membulat biru terang dengan teks putih "GET".
- Area kosong utama (hamparan besar hitam polos, kira-kira setengah tinggi layar): di tengahnya, satu logo Nova lingkaran yang digaris abu-abu gelap samar, jauh lebih besar dari logo banner dan sangat rendah kontras dengan hitam — layar adalah empty state tanpa percakapan, tanpa teks sapaan, tanpa contoh prompt, dan tanpa konten lain. Panah mouse-pointer putih kecil terlihat di tengah area hitam ini, sedikit ke kanan dari tengah — itu bagian dari screenshot yang ditangkap itu sendiri, TIDAK dibangun sebagai kursor.
- Baris kartu saran (tiga kartu membulat abu-abu gelap berdampingan, tepat di atas bar input): "Create Images" (ikon gambar bertumpuk di atas teks) / "Edit Image" (ikon pensil diagonal di atas teks) / "Try Voice Mode" (ikon bar audio/equaliser vertikal di atas teks) — kartu ketiga terpotong di tepi kanan gambar sumber sendiri (border kanan kartu dan konten di luarnya hilang, kartu tampak lebih lebar dari ruang yang ditampilkan).
- Bar composer / input (persegi panjang membulat abu-abu gelap, lebar penuh, di bawah kartu): teks placeholder abu-abu "Ask anything" di kiri atas; ikon paperclip (lampiran) kecil di kiri bawah di dalam bar; di kanan bawah di dalam bar, tombol pill membulat putih berisi ikon bar audio kecil dan teks hitam "BriefcaseOps West".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Auto".
- Banner: "Download the Nova app", "Access advanced Nova features", "GET".
- Kartu saran: "Create Images", "Edit Image", "Try Voice Mode" (terpotong di sumber).
- Composer: "Ask anything", "BriefcaseOps West".
- H1: TIDAK ADA (0 — tidak ada heading di layar).

## §5 Formulir
- Tidak ada formulir (composer "Ask anything" adalah placeholder bar input, bukan formulir terisi).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header aplikasi — avatar + "Auto" + ikon (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Banner download Nova + tombol "GET" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Area kosong utama — logo Nova samar (statis, empty state) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris kartu saran "Create Images" / "Edit Image" / "Try Voice Mode" (statis; kartu ketiga terpotong di sumber) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Bar composer "Ask anything" + pill "BriefcaseOps West" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar, logo Nova, dan ikon dibangun sebagai bentuk/glyph CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Vespera 52 iOS Dark Mode Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dark Mode", "Switching to Dark Mode", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (444.952 byte) — CSS-nya milik galeri, bukan layar Vespera 52, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Kartu saran ketiga ("Try Voice Mode") terpotong di gambar sumber galeri sendiri — lebar penuh kartu dan konten apa pun di luar tepi kanan tidak bisa diamati atau dipulihkan; dibangun terpotong sebagaimana ditampilkan.
- Dynamic Island, jika ada, tidak bisa dibedakan dari status bar hitam — pulau hitam menyatu dengan status bar hitam.
- Panah mouse-pointer putih kecil di area kosong adalah bagian dari screenshot yang ditangkap itu sendiri — TIDAK dibangun sebagai kursor.
- Pill mengambang "See similar" galeri menutupi tengah bar navigation bawah (ikon pencarian dan ikon Nova tengah) di tampilan halaman; saat halaman di-scroll, area layar diredupkan oleh overlay halaman. Keduanya efek halaman galeri, bukan konten layar.
- Membuka URL CDN gambar secara langsung gagal dengan error DNS browser ("name not resolved") — observasi dilakukan diperbesar di halaman galeri; tidak menghalangi observasi.
- Tidak ada home indicator, tombol kembali, label tab bar, keyboard, tombol kirim, tombol mikrofon di composer (hanya "BriefcaseOps West"), atau tutup/hapus "×" di banner download Nova.
