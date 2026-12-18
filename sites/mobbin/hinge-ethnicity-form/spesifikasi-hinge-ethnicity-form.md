# Spesifikasi — Alder Systems 18 iOS Alder Systems 18 (batch 282, #1406, Mobbin)

- Mobbin: https://aldersystems18.example
- Judul halaman Mobbin: "Alder Systems 18 iOS Alder Systems 18". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar putih di seluruh layar ponsel. Status bar di atas; baris progres; judul serif tebal; daftar tujuh baris etnisitas dengan kotak centang di kanan; baris "Visible on profile"; baris "Wondering why we ask this? Learn more." + tombol lingkaran ungu; home indicator hitam di paling bawah.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan, hitam). Kanan: bar sinyal seluler, Wi-Fi, baterai (terisi hitam). Tidak ada notch dan tidak ada Dynamic Island: status bar adalah strip putih bersih tanpa cutout.
- Home indicator: ADA — bar horizontal hitam di tengah di paling bawah.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Baris progres: titik hitam kecil di tepi kiri paling ujung (TERPOTONG oleh tepi kiri gambar), ikon dalam lingkaran (lingkaran berisi loop dalam; maknanya tidak terverifikasi — dibangun sebagai ikon dalam lingkaran, tanpa label fitur tertentu), lalu sekitar 13 titik kecil abu-abu muda yang membentang ke kanan.
- Judul (H1): "What’s your Alder Systems 18?" — serif tebal besar. Apostrof keriting (’), persis sebagaimana di laporan.
- Daftar tujuh baris (label kiri, kotak centang persegi kanan, garis pemisah abu-abu muda tipis): "Native American" (kosong), "Pacific Islander" (kosong), "South Asian" (kosong), "Southeast Asian" (DICENTANG — ungu dengan centang putih), "White/Caucasian" (kosong), "Other" (kosong), "Prefer not to say" (kosong).
- Baris "Visible on profile": kotak persegi ungu yang dicentang di kiri + teks abu-abu kecil.
- Baris bawah: "Wondering why we ask this? Learn more." — "Wondering why we ask this?" abu-abu muda, "Learn more." tautan ungu.
- Tombol lingkaran ungu solid di kanan bawah, berisi chevron ">" putih, tanpa teks.
- Home indicator sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "What’s your Alder Systems 18?".
- "Native American" / "Pacific Islander" / "South Asian" / "Southeast Asian" / "White/Caucasian" / "Other" / "Prefer not to say".
- "Visible on profile".
- "Wondering why we ask this? Learn more.".

## §5 Formulir
- Daftar pilihan etnisitas (tujuh baris, kotak centang); "Southeast Asian" dicentang.
- Toggle visibilitas: kotak centang "Visible on profile" (dicentang).
- Tidak ada tombol teks "Continue" — satu-satunya kontrol maju adalah tombol lingkaran ungu ">" tanpa label.
- Tidak ada kolom pencarian, keyboard, atau kolom input teks.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "What’s your Alder Systems 18?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris progres (titik + ikon lingkaran + ~13 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar tujuh baris etnisitas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Visible on profile" + "Wondering why we ask this? Learn more." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol lingkaran ungu ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan chevron dibangun sebagai karakter/bentuk CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 18 iOS Alder Systems 18", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin terdownload (496.560 byte) — CSS-nya milik Mobbin, bukan layar Alder Systems 18, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Titik progres pertama di tepi kiri paling ujung TERPOTONG oleh tepi kiri gambar sumber — dibangun terpotong; makna ikon dalam lingkaran (loop dalam) tidak terverifikasi — dibangun sebagai ikon dalam lingkaran tanpa label fitur tertentu.
- Hanya tujuh baris etnisitas yang terlihat di layar — tidak ada opsi lain yang ditambahkan.
- Nilai hex warna persis tidak diverifikasi (hanya dideskripsikan putih, hitam, abu-abu muda, ungu); ungu dibangun sebagai #6a3fb5 sebagai pendekatan.
- Pill "See similar" milik Mobbin pada awalnya sebagian menutupi baris bawah "Wondering why we ask this? Learn more." — scroll mengungkapnya; pill TIDAK dibangun.
- Tidak ada potongan teks lain di file sumber; semua teks layar lengkap dan terbaca.
