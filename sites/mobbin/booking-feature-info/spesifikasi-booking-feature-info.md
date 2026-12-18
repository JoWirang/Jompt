# Spesifikasi — Booking.com iOS Feature Info (batch 283, #1415, Mobbin)

- Mobbin: https://harborview.example
- Judul halaman Mobbin: "Booking.com iOS Feature Info Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat, di kartu putih. Latar di dalam layar putih, dengan banyak ruang putih kosong. Status bar di atas; "×" kiri atas dan "Help Center" kanan atas; ikon taksi garis biru di tengah; heading tebal rata tengah; badan rata tengah; tiga titik paginasi; "Skip" biru di tengah dekat bawah. Tidak ada home indicator, tidak ada tab bar.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan, hitam). Kanan: bar sinyal seluler, ikon Wi-Fi, dan ikon baterai horizontal terisi hitam.
- Tidak ada notch dan tidak ada Dynamic Island: tidak ada potongan/pill hitam di area status bar; waktu dan ikon berada di latar putih.
- Home indicator: TIDAK ADA — tidak ada bar hitam di bawah layar.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Ikon tutup "×" di kiri atas (tanpa teks); "Help Center" (biru, kanan atas).
- Ikon taksi kecil bergaris biru (tampak depan, dengan papan atap) di tengah di atas heading.
- H1: "Trusted taxis around the world" (heading tebal, dua baris: "Trusted taxis around" / "the world").
- "Airport transfers or city trips – travel with experienced local drivers from our global network of taxi partners" (badan, tiga baris, dengan en dash setelah "trips"; tanpa titik di akhir).
- Tiga titik paginasi di bawah teks badan — yang pertama biru solid, kedua dan ketiga abu-abu.
- "Skip" (biru, di tengah dekat bawah).
- Ada ruang putih baik antara teks badan dan titik-titik maupun di bawah "Skip". Heading dan badan rata tengah.
- Tidak ada teks di layar ponsel itu sendiri yang terpotong. Heading dan badan membungkus lengkap menjadi dua dan tiga baris masing-masing, tanpa elipsis.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Help Center" (ikon "×" di kiri atas, tanpa teks).
- H1: "Trusted taxis around the world".
- "Airport transfers or city trips – travel with experienced local drivers from our global network of taxi partners".
- "Skip".

## §5 Formulir
- Tidak ada formulir, kolom input, atau keyboard.
- Tidak ada tombol utama "Continue"/"Next" atau tombol lain — hanya tautan "Skip".

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "×" + "Help Center" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Trusted taxis around the world" + ikon taksi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Teks badan "Airport transfers..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tiga titik paginasi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | "Skip" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada home indicator / tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon taksi dibangun sebagai bentuk garis CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Booking.com iOS Feature Info Screen", breadcrumb "Explore / Mobile / Screens", tautan logo Booking.com di atas H1, tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Feature Info".
- Terminal: halaman Mobbin terdownload (559.700 byte) — CSS-nya milik Mobbin, bukan layar Booking.com, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Kartu carousel 2 (Citi Bike), 16 (Matter), dan 18 (Places): tautan kartu tidak punya nama/teks dan tidak ada nama gambar di data halaman; judulnya hanya diidentifikasi dari tautan nama app yang tercetak di bawah thumbnail. Judul yang lebih lengkap tidak dikarang.
- Beberapa tag carousel terpotong secara visual di baris kartu (dengan panah luapan "→", mis. "Full-Screen Overlay" dan "Selecting & Choosing" sebagian terpotong di baris terlihat) — itu pemotongan lebar kartu/viewport, bukan di gambar ponsel sumber; wording tag lengkap dicatat dari nama tautan tag di data halaman.
- Kolom atas footer hanya sebagian dalam viewport yang ditangkap; daftar kolom/tautan dicatat dari data halaman, sedangkan baris bawah, "© Mobbin 2018–2026.", Privacy/Terms/Copyright, ikon sosial, dan watermark raksasa "Mobbin" terlihat langsung.
- Kekuatan sinyal persis (jumlah bar) dan level baterai hanya berupa ikon dan tidak dinyatakan sebagai teks; hanya dilaporkan bahwa ikon sinyal, Wi-Fi, dan baterai ada di kanan atas.
- Pill "See similar" milik Mobbin di atas halaman berada di bawah kartu layar putih dan tidak menutupi teks apa pun di gambar ponsel; saat scroll pill tetap dan melewati area carousel/footer — scroll mengungkap seluruh bagian "Explore similar screens" dan footer; pill TIDAK dibangun.
- Tidak ada logo atau wordmark Booking.com di dalam layar ponsel; tidak ada foto atau ilustrasi taksi, kota, pengemudi, atau orang (hanya ikon garis taksi biru kecil).
