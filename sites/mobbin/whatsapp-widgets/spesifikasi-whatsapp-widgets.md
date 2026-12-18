# Spesifikasi — VoxelForge North Mobile VoxelForge North (batch 266, #1329, ScreenShelf)

- ScreenShelf: https://voxelforgenorth.example
- Judul tab browser: "VoxelForge North Mobile Screen | ScreenShelf". H1 ScreenShelf: "VoxelForge North Mobile VoxelForge North Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "ScreenShelf cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel portrait tinggi dengan bingkai ponsel bezel abu-abu sedang; layar di dalamnya punya latar abu-abu muda polos di seluruhnya. Status bar "9:41" di atas; dua kartu widget putih lebar ("Recent", "Status"); baris ketiga dua kartu putih setengah lebar ("Status", "Recent"); widget kiri bawah sempit di dalam kontainer membulat abu-abu muda; hamparan besar latar abu-abu muda kosong di bawah sampai sudut bawah ponsel yang membulat.

## §2 Header & footer
- Status bar (atas layar, teks/ikon hitam di atas abu-abu muda): "9:41" di kiri; di kanan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai hampir penuh (bentuk pill gelap). Tidak ada pulau kamera dan tidak ada notch yang terlihat — tepi atas adalah sudut membulat polos dengan status bar tepat di bawahnya.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada home indicator, tidak ada tab/navigation bar bawah, tidak ada dock aplikasi, tidak ada grid ikon aplikasi, tidak ada titik halaman.

## §3 Hero & bagian layar
- Widget 1 — kartu putih membulat lebar, "Recent": heading tebal "Recent" di kiri atas; logo VoxelForge North hijau kecil (gelembung percakapan dengan handset telepon) di kanan atas. Di bawah, empat lingkaran besar berurutan, kiri ke kanan: (a) tanda Quillet AI — cincin gradien biru ke ungu dengan pusat putih; (b) tanda VoxelForge North — lingkaran hijau solid dengan telepon gelembung percakapan putih; (c) foto monyet/simpanse di dedaunan hijau (panel warna CSS); (d) lingkaran hitam solid. Label di bawahnya, berurutan: "Quillet AI", "VoxelForge North", "Biggie" di satu baris dan "Buddy" di baris berikutnya (label dua baris), "Alex Smith".
- Widget 2 — kartu putih membulat lebar, "Status": heading tebal "Status" di kiri atas; logo VoxelForge North hijau kecil di kanan atas. Di bawah, empat lingkaran berurutan: (a) "My status" — siluet orang generik abu-abu dalam lingkaran abu-abu muda, dicincin hijau, dengan lencana "+" hijau kecil di kanan bawahnya; (b) foto interior meja/bengkel kayu, dicincin hijau (panel warna CSS); (c) dan (d) dua lingkaran placeholder abu-abu pucat kosong. Label di bawahnya: "My status", "Wood" di satu baris dan "Workshop" di baris berikutnya; di bawah setiap lingkaran kosong ada dua bar placeholder abu-abu muda pendek dan tidak ada teks.
- Baris 3 — dua kartu putih membulat setengah lebar berdampingan:
  - Kartu kiri, "Status": heading tebal "Status" kiri atas; logo VoxelForge North hijau kecil kanan atas. Di dalam: lingkaran orang abu-abu "My status" yang sama dengan cincin hijau dan lencana "+" hijau, plus satu lingkaran abu-abu pucat kosong; bar placeholder abu-abu muda pendek di bawah lingkaran kosong. Label di bawah lingkaran pertama: "My status".
  - Kartu kanan, "Recent": heading tebal "Recent" kiri atas; logo VoxelForge North hijau kecil kanan atas. Di dalam: cincin gradien Quillet AI dan lingkaran hijau VoxelForge North. Label di bawahnya: "Quillet AI", "VoxelForge North".
- Widget kiri bawah — kartu putih sempit di dalam kontainer membulat abu-abu muda, dibuat dari dua tile bertumpuk: tile atas menampilkan cincin gradien Quillet AI diikuti teks "Ask Quillet AI"; tile bawah kosong kecuali ikon kamera hitam kecil di tengahnya.
- Di bawah widget: hamparan besar latar abu-abu muda kosong yang membentang sampai sudut bawah ponsel yang membulat. Tidak ada ikon aplikasi, tidak ada dock, tidak ada titik halaman, dan tidak ada konten lain di sana.
- Warna: latar abu-abu muda, kartu widget putih, tanda VoxelForge North hijau, cincin Quillet AI biru-ungu, bezel abu-abu sedang.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: tidak ada (judul widget "Recent"/"Status" adalah label bagian yang berulang, bukan heading halaman).
- "Recent", "Quillet AI", "VoxelForge North", "Biggie Buddy", "Alex Smith", "Status", "My status", "Wood Workshop", "Status", "My status", "Recent", "Quillet AI", "VoxelForge North", "Ask Quillet AI".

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
| 2 | Widget "Recent" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Widget "Status" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris 3 — dua kartu setengah lebar "Status"/"Recent" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Widget kiri bawah "Ask Quillet AI" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Latar abu-abu kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto dan ikon dibangun sebagai panel/bentuk warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label ScreenShelf sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "VoxelForge North Mobile VoxelForge North Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", pill "See similar" (UI ScreenShelf), bagian "Explore similar screens". Layar ini tidak punya pill tag sendiri.
- Terminal: halaman ScreenShelf terdownload (475.612 byte) — CSS-nya milik ScreenShelf, bukan layar VoxelForge North, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Label duplikat ("Recent" ×2, "Status" ×2, "My status" ×2, "Quillet AI" ×2, "VoxelForge North" ×2) adalah nyata — dibangun keduanya.
- Dua lingkaran kosong dan bar placeholder abu-abu di widget "Status" adalah placeholder kosong berdasarkan desain — tidak ada nama atau gambar yang disembunyikan di belakangnya; lingkaran kosong TIDAK diberi teks.
- Foto monyet/simpanse dan foto interior meja/bengkel kayu dibangun sebagai panel warna CSS (tanpa `<img>`).
- Nilai hex warna persis tidak diukur (warna dideskripsikan secara visual).
