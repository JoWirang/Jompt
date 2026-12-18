# Spesifikasi — Cinder Works 30 iOS Cinder Works 30 & History (batch 280, #1399, Mobbin)

- Mobbin: https://cinderworks30.example
- Judul halaman Mobbin: "Cinder Works 30 iOS Cinder Works 30 & History Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar ponsel putih. Header dengan H1 di tengah; pill ringkasan di atas daftar history; blok ringkasan abu-abu muda; tombol hijau selebar penuh di bawah; TIDAK ADA home indicator, TIDAK ADA tab bar.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" hitam, dengan titik dua, tanpa nol di depan. Kanan: bar sinyal seluler, simbol Wi-Fi, dan ikon baterai hitam (outline hitam, terisi hitam, hampir penuh). Tidak ada panah lokasi. Tidak ada notch dan tidak ada Dynamic Island.
- Header aplikasi: chevron kembali kiri; H1 "Winter Trip" (tengah, tebal); ikon share kanan atas.
- Home indicator: TIDAK ADA — gambar berakhir tepat di bawah tombol "Add expense".
- Tidak ada tab bar, kolom pencarian, pengaturan, atau profil/avatar.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Heading (H1): "Winter Trip".
- Pill ringkasan: "You owe $5.50" / "Friends owe you $0.75".
- Daftar history:
  - Baris 1: avatar abu-abu; "[nama di-blur] paid you" — nama ditutupi persegi blur abu-abu DI SUMBER, tidak terbaca bahkan di 2× — dibangun sebagai bar redaksi/blur, nama TIDAK PERNAH ditebak; jumlah hijau "+$0.75"; sub "Feb 24 · Ramen noodles · Zelle".
  - Baris 2: "You added expense $1" + sub "Feb 24 · Ramen noodles · Zelle".
  - Baris 3: "You changed the group details on" / "Feb 24" (wrapping, bukan pemotongan).
  - Baris 4: "You created 'Family' group on" / "Feb 24".
- Blok ringkasan: "Split by: Everyone" / "Split equally · 5 people" / "Split total: $5.50".
- Tombol: "Add expense" (hijau selebar penuh).
- Tidak ada potongan file sumber — layar terlihat utuh dari status bar sampai tombol.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Winter Trip".
- "You owe $5.50" / "Friends owe you $0.75".
- "[name blurred] paid you" (nama di-blur di sumber) / "+$0.75" / "Feb 24 · Ramen noodles · Zelle".
- "You added expense $1" / "Feb 24 · Ramen noodles · Zelle".
- "You changed the group details on" / "Feb 24".
- "You created 'Family' group on" / "Feb 24".
- "Split by: Everyone" / "Split equally · 5 people" / "Split total: $5.50".
- "Add expense".

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- Jumlah uang adalah teks statistik ("$5.50", "$0.75", "$1", "+$0.75"), bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Winter Trip" + ikon header (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill ringkasan "You owe $5.50" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris history 1–2 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris history 3–4 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Blok ringkasan "Split by: Everyone" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Add expense" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar dan ikon dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga; jumlah uang adalah teks statistik.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works 30 iOS Cinder Works 30 & History Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Tab", "Adding & Creating", "Inviting Teammates & Friends".
- Terminal: halaman Mobbin terdownload (466.422 byte) — CSS-nya milik Mobbin, bukan layar Cinder Works 30, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Mobbin memberi label "Cinder Works 30" tetapi konten layar adalah history pengeluaran grup bergaya Splitwise — TIDAK ADA branding Cinder Works 30 di dalam ponsel — konten dibangun apa adanya.
- Nama ter-blur: baris 1 history, nama ditutupi persegi blur abu-abu DI SUMBER, tidak terbaca bahkan di 2×; dibangun sebagai bar redaksi/blur, nama TIDAK PERNAH ditebak.
- Baris 3 history "You changed the group details on" / "Feb 24" adalah wrapping (bukan pemotongan) — dibangun dua baris.
- Warna jumlah: "+$0.75" hijau; "You owe $5.50" / "Friends owe you $0.75" abu-abu; "Split total: $5.50" abu-abu gelap/hitam.
