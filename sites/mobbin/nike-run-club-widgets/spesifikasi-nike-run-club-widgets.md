# Spesifikasi — Vespera 48 Run Club iOS Widgets (batch 274, #1366, Mobbin)

- Mobbin: https://vespera48.example
- Judul halaman Mobbin: "Vespera 48 Run Club iOS Widgets Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot smartphone portrait tinggi: seluruh layar abu-abu muda pucat polos; dua widget oranye terang di bagian atas; dua pertiga bawah layar kosong abu-abu muda. Sudut atas dan bawah membulat. Tidak ada home indicator.

## §2 Header & footer
- Status bar (tepi atas, latar abu-abu muda): kiri "9:41" hitam (dengan titik dua); kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai berbentuk pill horizontal (terisi gelap), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada navigation bar bawah, tab bar, tombol kembali, kolom pencarian, app dock, ikon aplikasi, tanggal, widget cuaca atau kalender, kontrol lari (start/pause/stop), peta, grafik, daftar, konten profil atau pengaturan, atau tombol apa pun di layar ponsel.
- Tidak ada bar home indicator di bawah layar.

## §3 Bagian layar
- Widget besar, persegi panjang membulat oranye terang, lebar hampir penuh, di dekat atas layar. Di dalamnya, kiri atas, label kecil "Total Miles", dan di bawahnya dengan huruf hitam tebal sangat besar dan condensed "40.53". Di kanan atas widget ada logo outline berbentuk perisai yang berisi kata "RUN" di atas tanda centang melengkung. Di bawah angka, label "Orange", lalu track progres horizontal tipis (abu-abu kecokelatan) dengan segmen terisi hitam pendek di ujung kirinya dan titik penanda putih kecil di sepanjangnya, dan di bawah track teks "52.05 mi to 1st milestone".
- Widget kecil, persegi oranye terang, di bawah widget besar, di kiri, menempati sekitar paruh kiri lebar. Tata letak sama: "Total Miles" di atas, "40.53" dengan huruf hitam tebal besar di bawahnya, lalu "Orange", lalu track progres horizontal tipis dengan segmen terisi hitam yang sangat pendek di ujung kirinya, dan di bawahnya teks "114.8 mi to Green". Tidak ada logo di widget yang lebih kecil ini, dan paruh kanan baris ini adalah ruang abu-abu kosong.
- Di bawah kedua widget, sisa layar — kira-kira dua pertiga bawah — sepenuhnya abu-abu muda pucat kosong, tanpa teks, ikon, tombol, dock, tab bar, atau widget lain.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Widget besar: "Total Miles", "40.53", "RUN", "Orange", "52.05 mi to 1st milestone".
- Widget kecil: "Total Miles", "40.53", "Orange", "114.8 mi to Green".
- TIDAK ADA H1 di layar — layar hanya berisi widget statistik; angka "40.53" adalah teks statistik, BUKAN heading.

## §5 Formulir
- Tidak ada kolom input atau tombol.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Widget besar oranye — label "Total Miles" + angka "40.53" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Logo perisai "RUN" + tanda centang melengkung di widget besar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Widget kecil oranye — label "Total Miles" + angka "40.53" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Track progres widget besar + widget kecil (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Teks "52.05 mi to 1st milestone" + "114.8 mi to Green" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Ruang kosong abu-abu muda dua pertiga bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (widget oranye dan logo perisai "RUN" dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Vespera 48 Run Club iOS Widgets Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Layar ini TIDAK punya tag di bawah gambar di halaman Mobbin.
- Terminal: halaman Mobbin terdownload (420.923 byte) — CSS-nya milik Mobbin, bukan layar Vespera 48 Run Club, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada H1 di layar; angka "40.53" adalah teks statistik, BUKAN heading dan BUKAN durasi. "52.05 mi to 1st milestone" dan "114.8 mi to Green" adalah teks statistik, BUKAN durasi.
- Tidak ada home indicator di layar ini; tidak ada tab bar, navigation bar, tombol, atau widget lain selain dua widget oranye.
- Tingkat isi persis ikon baterai tidak terbaca presisi (tampak terisi gelap, tanpa persentase); proporsi persis progress bar di kedua widget tidak terbaca presisi (hanya segmen hitam pendek di kiri track tipis, plus penanda putih kecil di track widget besar, yang dilaporkan) — keduanya tidak ditebak.
- Tile logo Vespera 48 Run Club di samping H1 Mobbin dirender sebagai persegi pucat yang hampir kosong, jadi tidak ada detail logo di sana yang bisa dibaca; ini rendering halaman, bukan gagal load.
