# Spesifikasi — Ridgeline 307 iOS Date & Time (batch 280, #1397, Mobbin)

- Mobbin: https://ridgeline307.example
- Judul halaman Mobbin: "Ridgeline 307 iOS Date & Time Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan pemilik proyek 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar ponsel putih. Kartu promo mint/teal-green pucat dengan sudut membulat; daftar pesan dalam container ber-border abu-abu muda tipis dengan sudut membulat dan divider tipis antar baris; TIDAK ADA home indicator, TIDAK ADA tab bar.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "09:41" hitam, dengan titik dua, zero-padded (DENGAN nol di depan). Kanan: bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan pill baterai horizontal, sebagian besar hitam/terisi. Tengah status bar putih polos. Tidak ada notch dan tidak ada Dynamic Island.
- Chevron bawah kecil "∨" di bawah status bar, kiri (tanpa teks).
- Home indicator: TIDAK ADA — tidak ada bar home-indicator yang terlihat di mana pun di gambar sumber.
- Tidak ada tab bar, tombol kembali (selain chevron bawah kecil), kolom pencarian, pengaturan, profil/avatar, atau badge jumlah belum dibaca.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Chevron bawah "∨" kiri.
- Heading (H1): "Notifications".
- Kartu promo (mint/teal pucat): heading tebal dua baris "Earn 1.5% cashback" / "on travel" + tanda tutup "×" di kanan atas kartu; body abu-abu empat baris "Pay with your business card" / "anywhere outside the EEA, UK," / "and Switzerland to get 1.5% back" / "— for up to 12 months."; ilustrasi kecil di kanan (ponsel menampilkan kartu pink/merah dengan lingkaran merah dan kuning, ikon pesawat kecil di lingkaran putih di kanan atas kartu promo, sebagian terpotong di tepi kartu — dibangun sebagai panel ilustrasi tanpa teks).
- Daftar pesan (6 baris), setiap baris ikon amplop melingkar di kiri (mint pucat baris 1, 2, 4, 5, 6; abu-abu pucat/putih baris 3), judul tebal "New Message", body abu-abu "You have received a new message from Ridgeline 307.", tanggal abu-abu:
  - Baris 1: "Sep 24 at 14:28"
  - Baris 2: "Sep 14 at 17:32"
  - Baris 3: "Aug 11 at 00:12"
  - Baris 4: "Aug 03 at 13:29"
  - Baris 5: "Aug 03 at 13:29"
  - Baris 6: "Aug 03 at 13:29" — TERPOTONG di file sumber (hanya bagian atas huruf terlihat, teriris horizontal menembus huruf di tepi bawah membulat gambar); pembacaan hanya terverifikasi sebagian (dari bagian atas huruf + pengulangan identik di baris 4/5).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "09:41".
- "∨" (chevron bawah).
- H1: "Notifications".
- "Earn 1.5% cashback" / "on travel".
- "Pay with your business card" / "anywhere outside the EEA, UK," / "and Switzerland to get 1.5% back" / "— for up to 12 months.".
- "New Message" (×6) / "You have received a new message from Ridgeline 307." (×6) / "Sep 24 at 14:28" / "Sep 14 at 17:32" / "Aug 11 at 00:12" / "Aug 03 at 13:29" / "Aug 03 at 13:29" / "Aug 03 at 13:29" (baris ke-6 terpotong, hanya bagian atas huruf terlihat).

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- Tidak ada harga. "1.5%" dan "12 months" adalah teks penawaran, bukan harga. Tanggal/waktu pesan ("Sep 24 at 14:28" dst.) adalah teks statistik/waktu, bukan durasi.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "09:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Chevron bawah + heading "Notifications" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu promo "Earn 1.5% cashback" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ilustrasi kecil kartu promo (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris pesan 1–3 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris pesan 4–5 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris pesan 6 terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi kartu promo dan ikon amplop dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 307 iOS Date & Time Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Date & Time".
- Terminal: halaman Mobbin terdownload (553.633 byte) — CSS-nya milik Mobbin, bukan layar Ridgeline 307, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Baris ke-6 daftar pesan TERPOTONG di file sumber — gambar sumber berakhir di tengah baris, baris tanggal teriris horizontal menembus huruf (hanya bagian atas terlihat). Tanggal baris ke-6 "Aug 03 at 13:29" hanya terverifikasi sebagian (dibaca dari bagian atas huruf + pengulangan identik di baris 4/5); dibangun terpotong sebagaimana ditampilkan.
- Tidak ada baris pesan lebih lanjut di bawah baris 6 di gambar sumber — gambar berakhir begitu saja; apakah ada lebih banyak pesan di aplikasi Ridgeline 307 yang sebenarnya tidak bisa ditentukan dari layar ini.
- Pill "See similar" milik Mobbin menutupi sebagian besar baris ke-6 di viewport awal (judul berkurang menjadi "New") — efek viewport, bukan bagian layar; setelah scroll, judul dan body baris ke-6 sepenuhnya terlihat (tanggalnya tetap terpotong sumber).
- Pointer mouse sempat menutupi ujung "card" di "Pay with your business card" di screenshot awal — pointer browser, bukan bagian layar; wording terbaca bersih setelah kursor digeser.
