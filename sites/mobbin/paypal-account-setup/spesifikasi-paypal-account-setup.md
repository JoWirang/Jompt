# Spesifikasi — Alder Systems 16 phone OS Account Alder Systems 16 (batch 279, #1391, Screenfolio)

- Screenfolio: https://aldersystems16.example
- Judul halaman Screenfolio: "Alder Systems 16 phone OS Account Alder Systems 16 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Screenfolio cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar phone OS itu sendiri, disajikan sebagai screenshot phone datar full-bleed dengan sudut atas membulat di tengah di atas kartu Screenfolio putih. Latar layar ponsel putih seluruhnya. Kolom form putih dengan border abu-abu muda; label teks abu-abu kecil, nilai hitam. Track progres abu-abu muda; segmen pertamanya biru. Tombol bawah hitam dengan teks putih (tampilan paling jelas).

## §2 Header & footer
- Status bar (atas ponsel, latar putih): kiri, waktu "9:41" hitam, dengan titik dua (bukan titik). Kanan, hitam: bar sinyal seluler, ikon Wi-Fi, dan ikon baterai. Tidak ada notch dan tidak ada Dynamic Island — status bar adalah strip putih polos.
- Tidak ada logo atau wordmark Alder Systems 16 di dalam ponsel, tidak ada tab bar, tidak ada navigasi bawah, tidak ada keyboard, tidak ada pesan error, tidak ada tombol "Next"/"Continue" selain "Agree and Create Account", tidak ada nomor langkah, tidak ada kolom email/telepon/password, tidak ada kolom tanggal lahir, tidak ada kolom negara, tidak ada checkbox, tidak ada tombol sekunder/tautan.
- Home indicator: TIDAK ADA — tidak ada bar home-indicator hitam yang terlihat di bawah layar ponsel.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Panah kembali "<" (chevron, kiri atas, tanpa teks).
- Indikator progres: empat segmen horizontal pendek dalam satu baris di atas, segmen pertama biru/terisi, tiga lainnya abu-abu pucat — tidak ada teks "Step x of y".
- Heading (H1): "Enter personal info" (tebal hitam besar, rata kiri).
- Kolom-kolom ditumpuk vertikal, selebar penuh, satu per baris: "Legal first name" / "Alex"; "Legal last name" / "Smith"; "Street address" / "1226 Juniper Way" (ikon kaca pembesar/pencarian di kanan di dalam kolom); "Apt., ste., bldg." (label/placeholder abu-abu, kolom kosong — tidak ada nilai yang dimasukkan); "City" / "Alder Park"; "State" / "Calvera" (chevron bawah di kanan di dalam kolom); "ZIP code" / "90917".
- Teks legal kecil, dua baris: "By creating a Alder Systems 16 account, you confirm you're at" / "least 18 years old and agree to our E-Sign Consent" — "E-Sign Consent" tampak biru/bergaris bawah, yaitu tautan, dan baris kedua sebagian tumpang tindih di kakinya oleh tombol di bawah (tumpang tindih ada di gambar sumber, bukan hanya efek viewport).
- Tombol: "Agree and Create Account" (pill selebar penuh di bawah layar ponsel, hitam dengan teks putih di crop paling jelas).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Panah kembali: "<".
- Indikator progres: empat segmen, pertama biru.
- H1: "Enter personal info".
- "Legal first name" / "Alex" / "Legal last name" / "Smith" / "Street address" / "1226 Juniper Way" / "Apt., ste., bldg." / "City" / "Alder Park" / "State" / "Calvera" / "ZIP code" / "90917".
- Teks legal: "By creating a Alder Systems 16 account, you confirm you're at" / "least 18 years old and agree to our E-Sign Consent".
- Tombol: "Agree and Create Account".

## §5 Formulir
- Tujuh kolom form ditumpuk vertikal: Legal first name ("Alex"), Legal last name ("Smith"), Street address ("1226 Juniper Way", ikon pencarian), Apt., ste., bldg. (kosong), City ("Alder Park"), State ("Calvera", chevron bawah), ZIP code ("90917"). Nilai-nilai adalah nilai contoh sebagaimana ditampilkan di screenshot, dibangun apa adanya.

## §6 Harga
- Tidak ada harga, persentase, tanggal, atau jumlah di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Panah kembali "<" + indikator progres (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Enter personal info" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom nama + alamat (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kolom City / State / ZIP code (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Teks legal dua baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Agree and Create Account" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon sinyal/Wi-Fi/baterai, pencarian, dan chevron dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Screenfolio sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 16 phone OS Account Alder Systems 16 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Screenfolio), bagian "Explore similar screens". Tag layar: "Account Alder Systems 16", "Creating Account", "Onboarding".
- Terminal: halaman Screenfolio terdownload (521.584 byte) — CSS-nya milik Screenfolio, bukan layar Alder Systems 16, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Warna tombol bawah TIDAK SEPAKAT: di crop diperbesar tampilan atas yang paling jelas tombol hitam dengan teks putih; di satu crop diperbesar sebelumnya yang diambil setelah scroll, tombol yang sama tampak abu-abu muda dengan teks gelap. Perbedaan itu tidak bisa didamaikan dari tampilan yang diperoleh — build memakai hitam (tampilan paling jelas).
- Kaki baris kedua teks legal tumpang tindih oleh tepi atas tombol "Agree and Create Account" di gambar sumber itu sendiri — dibangun tumpang tindih.
- Pill "See similar" milik Screenfolio menutupi tengah tombol di viewport awal (hanya "A" di kiri dan "nt" di kanan yang terlihat) — efek viewport, bukan bagian layar; wording tombol penuh diverifikasi setelah scroll.
- Tidak ada tanggal/versi, label versi aplikasi, atau jumlah unduhan yang ditampilkan untuk layar ini di halaman Screenfolio.
