# Spesifikasi — Clearway 22 iOS Clearway 22 (batch 269, #1344, Mobbin)

- Mobbin: https://clearway22.example
- Judul halaman Mobbin: "Clearway 22 iOS Clearway 22 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih / abu-abu sangat pucat. Header "Clearway 22" di atas; label "Recent Activity"; daftar 5 item aktivitas; tab bar bawah tiga item; home indicator di bawah.

## §2 Header & footer
- Status bar (atas layar, teks/ikon hitam di atas putih): waktu "9:41" di ujung kiri; di ujung kanan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai. TIDAK ada Dynamic Island/notch/camera cut-out — tengah atas layar putih kosong (terverifikasi di screenshot yang diperbesar).
- Header (di bawah status bar, latar putih): "Clearway 22" hitam tebal besar, rata kiri; tombol lingkaran abu-abu muda berisi tiga titik horizontal ("…") di kanan atas baris yang sama. Pembagi horizontal abu-abu muda tipis di bawah header.
- Tab bar bawah (di atas home indicator, latar abu-abu muda/pucat): tiga item berjarak merata — "Home" (ikon rumah/orang abu-abu dengan lencana lingkaran merah "1", label "Home" di bawahnya), "Clearway 22" di tengah (ikon lonceng abu-abu, label "Clearway 22" di bawahnya — tab terpilih, lonceng ditampilkan abu-abu), dan "You" di kanan (avatar lingkaran warna-warni + titik hijau kecil, label "You" di bawahnya).
- Home indicator: bar horizontal abu-abu gelap pendek di tengah, di bagian paling bawah, di bawah tab bar.

## §3 Hero & bagian layar
- Label bagian (teks abu-abu kecil, rata kiri, di bawah pembagi): "Recent Activity".
- Daftar (5 item, masing-masing dengan avatar foto lingkaran di kiri, teks hitam tebal di tengah, dan timestamp abu-abu kecil di ujung kanan):
  1. Foto wanita berambut panjang gelap, atasan putih, latar bergaris — "Send a message to your new friend, kyia 🤍!" — "22h" — tombol "Send Message".
  2. Avatar kyia yang sama — "kyia 🤍 accepted your friend request." — "1d" — tombol "Send Message".
  3. Foto wanita dengan penutup kepala biru — "Techie Girl (Ui/Ux) accepted your friend request." — "2d" — tombol "Send Message".
  4. Foto wanita berambut gelap dengan atasan hitam — "Alex accepted your friend request." — "2d" — tombol "Send Message".
  5. Foto wanita tersenyum dengan rambut teal/biru dan topi hijau — "Grace Ling! mentioned you in Design Buddies 🐰 - 👀 announcements:" — "3d" — pesan yang dikutip di bawah, menjorok ke dalam, teks reguler lebih kecil dengan garis kutip vertikal abu-abu muda tipis di kirinya:
     - "hey buddies! we've been cooking up some wonderful events and more for you! 🥳"
     - "@clearway22" (warna tautan biru/ungu)
     - "-- **🌿 Events **__"
     - "• **[Online] dream jobs are a scam**"
     - "(Wed Sep 4, 3 pm PT (UTC-7)): https://" — URL berlanjut "luma.com/…" tetapi terpotong di tepi bawah daftar DI FILE SUMBER SENDIRI (lihat §12).
- Tombol "Send Message": tombol pill putih dengan border abu-abu muda, di bawah teks item, menjorok ke kolom teks. Ada di item 1–4 (item 5 tidak punya tombol ini).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Clearway 22" (satu H1).
- Tombol header: "…".
- Label bagian: "Recent Activity".
- Item 1: "Send a message to your new friend, kyia 🤍!"; "22h"; "Send Message".
- Item 2: "kyia 🤍 accepted your friend request."; "1d"; "Send Message".
- Item 3: "Techie Girl (Ui/Ux) accepted your friend request."; "2d"; "Send Message".
- Item 4: "Alex accepted your friend request."; "2d"; "Send Message".
- Item 5: "Grace Ling! mentioned you in Design Buddies 🐰 - 👀 announcements:"; "3d"; "hey buddies! we've been cooking up some wonderful events and more for you! 🥳"; "@clearway22"; "-- **🌿 Events **__"; "• **[Online] dream jobs are a scam**"; "(Wed Sep 4, 3 pm PT (UTC-7)): https://"; "luma.com/…" (terpotong).
- Tab bar: "Home"; "1"; "Clearway 22"; "You".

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
| 2 | Header "Clearway 22" + tombol "…" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Label "Recent Activity" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar 5 item aktivitas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pesan dikutip item 5 (statis, terpotong di sumber) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Bottom tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar dan ikon dibangun sebagai teks/bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 22 iOS Clearway 22 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Date & Time", "Stacked List", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (542.113 byte) — CSS-nya milik Mobbin, bukan layar Clearway 22, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- URL di pesan yang dikutip item 5 terpotong di file sumber sendiri: "(Wed Sep 4, 3 pm PT (UTC-7)): https://" lalu "luma.com/…" terpotong di tepi bawah daftar; tidak ada yang bisa dibaca di bawah baris itu. Akhir URL tidak bisa dipulihkan.
- Bagian atas "For you / Following / Friend suggestions / Follow back" yang tampak di load pertama TIDAK bisa diverifikasi di screenshot yang tersimpan mana pun (pemeriksaan ulang screenshot tersimpan pada pembesaran 2× secara konsisten hanya menunjukkan daftar "Recent Activity") — TIDAK dibangun, dicatat di §12 saja.
- Tidak ada Dynamic Island/notch di tengah atas — tengah atas putih kosong terverifikasi di screenshot yang diperbesar.
- Tidak ada tab "For you"/"Following", tidak ada bagian "Friend suggestions", tidak ada tautan "See all", tidak ada tombol "Follow back", tidak ada panah kembali, tidak ada ikon pencarian, tidak ada roda gigi pengaturan, tidak ada tombol compose, tidak ada kolom pencarian, tidak ada titik unread selain lencana merah "1" di Home.
- Efek halaman yang BUKAN konten layar: pill "See similar" menutupi bagian bawah gambar ponsel saat scroll, dan overlay peredupan menggelapkan halaman saat scroll.
