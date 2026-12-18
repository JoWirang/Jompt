# Spesifikasi — Ridgeline 70 iOS Ridgeline 70 & Report (batch 265, #1324, Mobbin)

- Mobbin: https://ridgeline70.example
- Judul halaman Mobbin: "Ridgeline 70 iOS Ridgeline 70 & Report Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: status bar di atas, baris header dengan chevron kembali, judul "Report technical problem" di tengah, dan teks "Send" di kanan. Di bawah header ada pembagi tipis, lalu area entri teks putih besar (kira-kira setengah tinggi layar) dengan teks yang diketik "feature test" diikuti karet teks biru tipis. Di atas keyboard ada baris lampiran dengan dua pill abu-abu/biru muda pucat: "Screenshot" dan "Upload". Bagian bawah layar diisi keyboard iOS dengan latar abu-abu muda. Gambar berakhir di baris globe/mikrofon keyboard dengan sudut bawah membulat tepat di bawahnya.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): "9:41" hitam tebal di kiri; di kanan, bar sinyal seluler (empat bar naik), ikon kipas Wi-Fi, dan baterai berbentuk pill hitam terisi (tampak hampir penuh). Tidak ada potongan Dynamic Island atau notch, tidak ada lubang hitam; tidak ada ikon lokasi, alarm, VPN, atau status lain.
- Header (di bawah status bar, hitam di atas putih, dengan pembagi tipis di bawahnya): chevron "<" yang menghadap kiri di kiri; judul tebal di tengah "Report technical problem"; teks "Send" dengan berat reguler di kanan. "Send" adalah teks biasa — BUKAN tombol terisi dan BUKAN biru; state aktif/nonaktifnya tidak dapat ditentukan dari warna saja (tidak diklaim).
- Tidak ada footer aplikasi, tidak ada tab bar, tidak ada home indicator.

## §3 Hero & bagian layar
- Area entri teks: latar putih, kira-kira setengah tinggi layar. Di kiri atas, teks hitam reguler "feature test", diikuti langsung oleh karet teks vertikal biru tipis setelah kata "test". Sisanya seluruhnya putih kosong — tidak ada placeholder, label, jumlah karakter, toolbar pemformatan, atau teks lainnya.
- Baris lampiran (tepat di atas keyboard): dua tombol pill lebar berwarna abu-abu/biru muda pucat yang bersebelahan di atas latar putih — kiri ikon kamera + "Screenshot"; kanan ikon gambar/unggah + "Upload".
- Keyboard iOS (latar abu-abu muda, tombol putih dengan tepi/ bayangan abu-abu lembut, huruf kecil): Baris 1 (10 tombol): "q w e r t y u i o p"; Baris 2 (9 tombol, menjorok ke dalam): "a s d f g h j k l"; Baris 3: tombol shift (ikon panah atas garis luar), "z x c v b n m", tombol hapus (⌫ — "x" di dalam garis kotak); Baris 4: "123", tombol emoji (garis luar wajah tersenyum), tombol spasi putih lebar dengan "EN" abu-abu kecil samar di ujung kanannya, tombol return (ikon panah kiri melengkung ↵); Baris bawah (di bawah baris huruf, dengan latar keyboard abu-abu muda yang sama): ikon globe/dunia di ujung kiri, ikon mikrofon di ujung kanan, ruang abu-abu kosong di antaranya.
- Warna: area aplikasi + teks putih; keyboard abu-abu muda pucat; semua tombol putih; semua teks/ikon hitam/abu-abu gelap kecuali karet teks biru setelah "feature test".
- Tidak ada foto profil, nama pengguna, postingan, foto, ilustrasi, avatar, daftar alasan laporan, tombol radio, checkbox, tombol kirim, atau pesan kesalahan. Tidak ada frasa "Ridgeline 70 & Report" di dalam layar ponsel itu sendiri — frasa itu hanya muncul di H1 dan tag Mobbin di luar gambar; di dalam ponsel satu-satunya heading adalah "Report technical problem".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Report technical problem" (satu H1 — judul di tengah baris header).
- Header kanan: "Send" (teks biasa, bukan tombol terisi).
- Area entri teks: "feature test".
- Baris lampiran: "Screenshot", "Upload".
- Keyboard: "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "a", "s", "d", "f", "g", "h", "j", "k", "l", "z", "x", "c", "v", "b", "n", "m", "123", "EN".
- Tombol shift, hapus, emoji, return, globe, mikrofon, kamera, dan unggah adalah ikon, bukan teks.

## §5 Formulir
- Area entri teks dengan teks yang diketik "feature test" — bukan kolom input kosong; tidak ada label atau placeholder.
- Tidak ada tombol kirim yang terverifikasi (teks "Send" tidak diklaim sebagai tombol aktif).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Report technical problem" + "Send" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks yang diketik "feature test" + karet teks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris lampiran "Screenshot" / "Upload" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Perilaku karet teks berkedip (tidak teramati dari tangkapan statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>`.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 70 iOS Ridgeline 70 & Report Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Ridgeline 70 & Report", "Reporting", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Frasa "Ridgeline 70 & Report" HANYA ada di H1/tag Mobbin, TIDAK di dalam layar — tidak dibangun sebagai teks layar.
- Terminal: halaman Mobbin terdownload (509.225 byte) — CSS-nya milik Mobbin, bukan layar Ridgeline 70, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tombol keyboard dibangun sebagai span individual (seperti b264 Nickname Form); baris tombol yang digabung tidak dibangun sebagai string tunggal.
- Panah hitam kecil yang terlihat di tengah area teks putih kosong pada beberapa screenshot adalah kursor mouse browser, BUKAN bagian dari gambar layar.
- Persentase baterai yang tepat dan nilai hex abu-abu yang tepat tidak bisa dibaca; state "Send" tidak bisa ditentukan.
- Tidak ada yang terpotong atau tidak terbaca di gambar sumber itu sendiri. Penampakan terpotong berasal dari viewport halaman + pill "See similar" yang tumpang tindih + peredupan scroll — efek halaman, bukan sumber.
- Kartu "Explore similar screens" yang disebutkan dari struktur halaman (nama aplikasi + tag) hanya dicantumkan dari struktur halaman, bukan observasi layar.
