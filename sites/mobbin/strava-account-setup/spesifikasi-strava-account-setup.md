# Spesifikasi — Velora 77 iOS Account Velora 77 (batch 262, #1309, galeri)

- galeri: https://velora77.example
- Judul halaman galeri: "Velora 77 iOS Account Velora 77 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel tinggi dan tegak dengan sudut membulat dan border abu-abu muda tipis, di atas latar halaman putih polos. Latar layar putih di seluruh layar. Status bar di paling atas di atas putih, tanpa notch dan tanpa Dynamic Island — tepi atas lurus dan tidak terputus. Heading besar rata kiri di dekat atas di bawah status bar; baris dua kolom nama; kolom Birthdate lebar penuh; label "Gender"; grid 2×2 pill radio gender; catatan privasi kecil dua baris; tombol "Continue" oranye di bawah layar; home indicator abu-abu gelap tipis di tepi paling bawah.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" hitam tebal di kiri; di kanan, kiri ke kanan: bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (hampir penuh). Semua ikon status bar berwarna hitam.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada navigation bar atas. Home indicator iOS — bar horizontal abu-abu gelap pendek dan tipis di tengah di tepi paling bawah, di bawah tombol "Continue".

## §3 Hero & bagian layar
- Tidak ada hero, foto, ilustrasi, avatar, atau logo di dalam layar.
- Baris pertama kolom — dua kolom teks berdampingan dengan outline persegi panjang membulat abu-abu muda, label teks abu-abu kecil di atas nilai, nilai berwarna hitam: kolom kiri label "First name", nilai "Alex"; kolom kanan label "Last name", nilai "Smith".
- Kolom kedua — satu kolom teks lebar penuh, outline membulat abu-abu muda yang sama, label "Birthdate" abu-abu kecil di atas, nilai "02/18/1998" hitam, dengan ikon kalender abu-abu kecil di ujung kanan di dalam kolom (dibangun sebagai bentuk CSS).
- Pemilih gender — empat opsi radio berbentuk pill dalam grid 2 × 2, setiap pill dengan lingkaran radio di ujung kanannya. Opsi yang terpilih punya outline oranye, isi oranye muda/peach, lingkaran radio oranye terisi dengan titik putih di tengah, dan teks oranye; pill yang tidak terpilih punya outline abu-abu muda, isi putih, lingkaran radio abu-abu kosong, dan teks hitam: kiri atas (terpilih) "Man"; kanan atas "Woman"; kiri bawah "Non-binary"; kanan bawah "Prefer not to say".
- Catatan abu-abu kecil dalam dua baris, rata kiri, di bawah pill gender: "Your profile is public by default. Change your visibility any time in Privacy Controls."
- Tombol call-to-action lebar penuh di bawah layar, oranye terang Velora 77 dengan sudut membulat dan teks putih tebal di tengah: "Continue".
- Warna: latar putih; heading/nilai hitam; label kolom kecil abu-abu dan teks catatan; border kolom/pill abu-abu muda; oranye terang (oranye Velora 77) hanya dipakai untuk pill "Man" yang terpilih dan tombol "Continue".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Tell us who you are" (satu H1 — besar, hitam tebal, satu baris, rata kiri).
- Kolom nama: label "First name", nilai "Alex"; label "Last name", nilai "Smith".
- Kolom tanggal lahir: label "Birthdate", nilai "02/18/1998".
- Label bagian: "Gender".
- Opsi gender: "Man" (terpilih), "Woman", "Non-binary", "Prefer not to say".
- Catatan: "Your profile is public by default. Change your visibility any time in Privacy Controls."
- Tombol: "Continue".
- Tidak ada teks lain yang muncul di layar.

## §5 Formulir
- Kolom "First name" = "Alex", "Last name" = "Smith", "Birthdate" = "02/18/1998" — nilai demo yang tampil di layar, dibangun apa adanya. Pemilih gender empat pill radio (lihat §3).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Tell us who you are" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom nama + Birthdate (statis; nilai terisi) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label "Gender" + 4 pill radio (statis; "Man" terpilih) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Catatan privasi dua baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon kalender dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 77 iOS Account Velora 77 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Account Velora 77", "Radio Button", "Creating Account", "Onboarding", "Selecting & Choosing", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (535.857 byte) — CSS-nya milik galeri, bukan layar Velora 77, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Pill mengambang "See similar" galeri menutupi bagian bawah tombol "Continue" di viewport awal, dan halaman meredupkan layar saat scroll, membuat tombol oranye tampak lebih pucat; scroll kembali ke atas menghilangkan kedua efek itu — layar dibangun dengan tombol oranye penuh sebagaimana di file sumber.
- Tidak ada panah/chevron kembali, tautan "Skip", progress bar atau indikator langkah, logo Velora 77, dan navigation bar atas apa pun di dalam layar. Tidak ada tab bar / navigasi bawah, keyboard (kolom sudah terisi dan tidak ada keyboard yang ditampilkan), pesan error, teks bantuan di bawah kolom nama/tanggal lahir, dan tombol lain selain empat pill gender dan "Continue".
