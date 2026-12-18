# Spesifikasi — Cinder Works Collective iOS Cinder Works Collective (batch 265, #1325, Mobbin)

- Mobbin: https://cinderworkscollective.example
- Judul halaman Mobbin: "Cinder Works Collective iOS Cinder Works Collective". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi, latar putih, teks/ikon hitam, dengan sudut membulat di atas. Status bar di atas, header aplikasi dengan wordmark "Cinder Works Collective" di tengah, baris stories, header post, foto post lebar penuh, baris aksi, jumlah like, caption, navigation bar bawah, dan home indicator.

## §2 Header & footer
- Status bar (latar putih, teks/ikon hitam): "9:41" di kiri atas berwarna hitam; Dynamic Island hitam berbentuk pill di tengah paling atas; di kanan atas, ikon sinyal seluler, Wi-Fi, dan baterai (garis hitam/filled di atas putih). Tidak ada nama operator, tanggal, lokasi, atau ikon status lain yang terbaca.
- Header aplikasi (latar putih, di bawah status bar): wordmark script hitam "Cinder Works Collective" di tengah; di kanan, dua ikon outline hitam kecil — hati outline (notifikasi) dan ikon Messenger/pesawat kertas outline; sebuah ikon outline kecil juga muncul di ujung kiri baris ini pada ketinggian yang sama, tetapi terlalu kecil untuk diidentifikasi dengan yakin dari gambar yang dirender — digambarkan secara generik sebagai ikon outline kecil, bentuknya TIDAK ditebak. Tidak ada search bar, tidak ada tombol "+" / create di header ini.
- Navigation bar bawah (latar putih, ikon hitam, di atas home indicator): lima ikon — rumah terisi (Home, aktif/terpilih), kaca pembesar (Search), ikon film-clapper/Reels, tas belanja (Shop), dan di ujung kanan foto profil lingkaran kecil berwarna (avatar) seorang pria.
- Home indicator: bar horizontal hitam pendek dan tebal di tengah paling bawah di atas latar putih.

## §3 Hero & bagian layar
- Baris stories (latar putih, tepat di bawah header, dengan garis pembagi abu-abu muda tipis di bawahnya): baris horizontal avatar story lingkaran, masing-masing dengan cincin gradien pink/oranye/kuning kecuali yang pertama: "Your story" — foto berwarna lingkaran seorang pria, lencana "+" biru kecil yang tumpang tindih di tepi kanan bawah, label "Your story" di bawahnya dengan teks hitam kecil; lalu empat foto potret lingkaran berwarna lagi dengan cincin gradien, dan lingkaran kelima terpotong di tepi kanan layar; label username di bawahnya terlalu kecil untuk dibaca dengan andal pada ukuran yang dirender — hanya "Your story" yang jelas terbaca; username story lainnya TIDAK dibangun.
- Header post (latar putih): di kiri, avatar lingkaran hitam kecil berisi huruf putih "NYT" (logo New York Times); di kanannya, dua baris "nytimes" hitam tebal, di bawahnya "Original audio" dengan teks abu-abu lebih kecil; di ujung kanan, ikon "…" (opsi lainnya) horizontal.
- Foto post (fotografi berwarna, lebar penuh layar): adegan acara White House — di tengah-kanan, seorang pria berjas gelap berdiri di belakang mimbar/podium gelap yang memuat Seal of the President of the United States berbentuk lingkaran; dua pria berjas gelap berdiri di kiri podium dengan latar tirai emas/beige, dengan dedaunan hijau/tanaman di sisinya; latar depan dipenuhi punggung kepala anggota audiens; teks kecil pada presidential seal TIDAK terbaca. Foto dibangun sebagai panel warna CSS (tanpa `<img>`).
- Baris aksi (latar putih, di bawah foto): di kiri, tiga ikon outline hitam — hati outline (like), balon percakapan outline (komentar), pesawat kertas outline (bagikan/kirim); di ujung kanan, satu ikon bookmark outline hitam (simpan); tidak ada jumlah pada baris ini.
- Jumlah like: "1,583 likes" hitam tebal di bawah baris aksi.
- Caption (teks hitam, "nytimes" tebal, sisanya reguler, "more" abu-abu di akhir), tepat dua baris: "nytimes Former President Barack Obama returned to" / "the White House on Tuesday to celebrate a... more" — pemotongan dengan "..." dan "more" abu-abu adalah bagian dari layar Cinder Works Collective itu sendiri — dibangun terpotong persis sebagaimana ditampilkan.
- Warna: seluruh layar latar putih; semua teks/ikon aplikasi hitam atau abu-abu gelap kecuali "Original audio" dan "more" abu-abu sedang, lencana "+" biru pada "Your story", avatar story berwarna, foto post, dan avatar profil; foto post adalah satu-satunya blok warna besar.
- Tidak ada tombol "+" / create di navigation bar bawah atau header; tidak ada kolom pencarian; tidak ada baris "View all comments"; tidak ada jumlah komentar, jumlah bagikan, atau timestamp (mis. "2h") di bawah caption; tidak ada post kedua di bawah caption pertama — feed terpotong setelah caption pertama; tidak ada label follow/sponsored; tidak ada story-viewer atau overlay lain.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Wordmark (BUKAN heading): "Cinder Works Collective".
- Baris stories: "Your story" (satu-satunya label yang terbaca).
- Header post: "NYT", "nytimes", "Original audio".
- Jumlah like: "1,583 likes".
- Caption: "nytimes Former President Barack Obama returned to the White House on Tuesday to celebrate a... more".
- H1: 0 — tidak ada H1 di layar ini. Wordmark "Cinder Works Collective" adalah wordmark, bukan heading; "nytimes" adalah username.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + Dynamic Island (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header wordmark "Cinder Works Collective" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris stories (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Foto post White House (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris aksi + "1,583 likes" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Caption "nytimes Former President Barack Obama..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Navigation bar bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto post dan avatar dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works Collective iOS Cinder Works Collective", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Home", "Adding & Creating", "Recording Audio & Video", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (472.415 byte) — CSS-nya milik Mobbin, bukan layar Cinder Works Collective, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Username story setelah "Your story" tidak terbaca; ikon outline kecil di ujung kiri header tidak bisa diidentifikasi; teks seal tidak terbaca; baris kedua caption di luar "the White House on Tuesday to celebrate a..." tidak bisa dipulihkan (sengaja terpotong oleh Cinder Works Collective dengan "... more" di sumber itu sendiri).
- Terpotong di gambar sumber itu sendiri (bagian dari layar Cinder Works Collective): lingkaran story paling kanan terpotong di tepi kanan (baris stories bisa di-scroll horizontal); caption terpotong dengan "... more"; kepala audiens di bawah foto post terpotong oleh bingkai foto itu sendiri.
- Tidak ada video/durasi/state interaktif yang bisa diamati (gambar statis — sifat asetnya, bukan kegagalan).
- Tidak ada tanggal, versi aplikasi, atau metadata tangkapan di halaman Mobbin.
