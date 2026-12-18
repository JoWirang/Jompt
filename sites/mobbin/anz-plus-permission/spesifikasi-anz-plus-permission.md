# Spesifikasi — ANZ Plus iOS Bramble Labs 61 (batch 257, #1281, Mobbin)

- Mobbin: https://bramblelabs61.example
- Judul halaman Mobbin: "ANZ Plus iOS Bramble Labs 61 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar priming notifikasi ANZ Plus iOS. Atas: status bar iOS, lalu hamparan besar ruang abu-abu pucat kosong (kira-kira sepertiga atas layar), satu ilustrasi menara lonceng/jam kecil di tengah-atas, satu heading dua baris di tengah tepat di bawahnya, satu teks isi tiga baris di tengah, lalu hamparan besar ruang kosong lagi (kira-kira seperempat tinggi layar) sampai tombol utama di dekat bawah dan "Maybe Later" di bawahnya.
- Tidak ada bar navigasi atas, kontrol kembali atau tutup, indikator progres, tab bar, footer, kolom input, atau formulir di layar.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar.

## §3 Hero & bagian layar
- Latar layar abu-abu sangat pucat seragam dengan nuansa lilac/abu-abu samar. Teks dan ilustrasi di tengah dalam satu kolom, ruang vertikal kosong sangat lega.
- Ilustrasi: menara lonceng/jam kecil bergaya — atap segitiga miring biru terang, badan menara vertikal krem/off-white, bukaan melengkung di dekat atas berisi lonceng kuning keemasan, rak/bar horizontal biru terang di bawah lonceng, dan di bawahnya permukaan jam bundar putih dengan jarum biru gelap/hitam menunjuk lurus ke atas (kira-kira jam 12) dan jarum merah kecil menunjuk ke bawah-kanan (kira-kira jam 5); bayangan lembut di dasar menara. Dibangun sebagai bentuk CSS, tanpa gambar.
- Tombol utama (di dekat bawah, membentang hampir selebar layar di dalam margin samping, pill dengan ujung sepenuhnya membulat, biru ANZ sedang-gelap solid, teks putih di tengah): "Turn On Notifications".
- Aksi sekunder (di tengah di bawah tombol, lebih kecil, biru, hanya teks, tanpa border atau isi latar): "Maybe Later".
- Tepi bawah: layar berakhir dengan latar abu-abu pucat yang sama dan sudut membulat. Tidak ada bar home-indicator yang terlihat di gambar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai (hitam di atas abu-abu pucat).
- Heading (di tengah, hitam tebal, dua baris): "Get secure, real-time" / "notifications".
- Teks isi (di tengah, abu-abu sedang, tiga baris): "Receive security alerts and handy" / "updates when you spend with your card," / "get paid and so much more."
- Tombol: "Turn On Notifications"; aksi sekunder: "Maybe Later".
- H1: heading layar "Get secure, real-time notifications" (satu H1).

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ilustrasi menara lonceng/jam (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Get secure, real-time notifications" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks isi "Receive security alerts..." (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Turn On Notifications" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Maybe Later" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi menara dan ikon dibangun sebagai bentuk CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ANZ Plus iOS Bramble Labs 61 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 61", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin, sempat menutupi "Maybe Later" sebelum scroll), bagian "Explore similar screens".
- Tidak ada logo ANZ atau ANZ Plus di layar; tidak ada prompt izin sistem iOS (tidak ada dialog "Allow"/"Don't Allow") — ini layar priming di dalam aplikasi, bukan lembar izin sistem.
- Nilai hex warna yang persis tidak dinyatakan di halaman Mobbin dan tidak diukur — warna di build dijelaskan berdasarkan penampilan di laporan (abu-abu pucat/lilac, biru terang, krem, kuning keemasan, biru sedang-gelap), bukan kode hex yang dikarang.
- Terminal: halaman Mobbin terdownload (566.674 byte) — CSS-nya milik Mobbin, bukan layar ANZ Plus, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
