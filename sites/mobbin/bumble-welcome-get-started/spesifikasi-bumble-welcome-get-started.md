# Spesifikasi — Northbound 41 iOS Northbound 41 & Get Started (batch 281, #1403, Mobbin)

- Mobbin: https://northbound41.example
- Judul halaman Mobbin: "Northbound 41 iOS Northbound 41 & Get Started Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar: biru navy gelap di atas, memudar menjadi foto full-bleed di bawah (langit biru dan beberapa lengan/tangan terangkat di tengah, menggelap ke arah bawah — dibangun sebagai panel CSS, bukan foto). Blok headline di tengah di separuh atas; bagian tengah fotografis kosong yang besar memisahkannya dari tombol; tiga tombol pill di dekat bawah; teks legal kecil di tengah di bawah tombol; home indicator putih di paling bawah.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" PUTIH (tanpa nol di depan). Kanan atas, berurutan: bar sinyal seluler, Wi-Fi, baterai (outline putih, hampir penuh). Tidak ada notch dan tidak ada Dynamic Island: tepi atas adalah biru gelap yang berkesinambungan tanpa cutout hitam.
- Home indicator: ADA — bar horizontal putih tipis di tengah di paling bawah gambar layar, di atas sudut bawah membulat.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- "Northbound 41" (kuning, sentence case, tengah).
- Heading (H1): "MAKE THE" / "FIRST MOVE" (kuning, kapital tebal, dua baris, tengah).
- Tombol (pill membulat selebar penuh, ditumpuk di dekat bawah): "Continue with Apple" (putih, logo Apple hitam di kiri); "Continue with Facebook" (biru terang, teks putih, "f" Facebook dalam lingkaran di kiri); "Use mobile number" (putih, tanpa ikon).
- Teks legal kecil di tengah di bawah tombol: "By signing up, you agree to our Terms. See how we use your data in our Privacy Policy. We never post to Facebook." — "Terms" dan "Privacy Policy" digarisbawahi (tautan).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Northbound 41".
- H1: "MAKE THE" / "FIRST MOVE".
- "Continue with Apple".
- "Continue with Facebook".
- "Use mobile number".
- "By signing up, you agree to our Terms. See how we use your data in our Privacy Policy. We never post to Facebook."

## §5 Formulir
- Tidak ada form isian di layar ini.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "Northbound 41" + heading "MAKE THE FIRST MOVE" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Foto latar (panel, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Continue with Apple" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Continue with Facebook" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Use mobile number" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Teks legal + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto latar dibangun sebagai panel CSS, bukan foto).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 41 iOS Northbound 41 & Get Started Screen" (didahului kotak kecil membulat abu-abu muda berisi logo Northbound 41, alt "Northbound 41 logo"), breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Northbound 41 & Get Started", "Button", "Creating Account", "Deleting & Deactivating Account", "Logging Out", "Onboarding".
- Terminal: halaman Mobbin terdownload (545.740 byte) — CSS-nya milik Mobbin, bukan layar Northbound 41, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Foto latar dibangun sebagai panel CSS (bukan foto); lengan foto ter-crop oleh tepi gambar, tetapi itu bagian dari foto, bukan teks terpotong.
- Pill "See similar" milik Mobbin hanya menutupi strip foto latar, tanpa teks — tidak dibangun.
- Tidak ada teks yang terpotong di file sumber; semua baris teks lengkap dan terbaca.
- Tidak ada tombol kembali, tombol tutup, kolom pencarian, input teks, keyboard, tab bar, navigation bar, foto profil, kartu match, atau tombol "Create account"/"I already have an account" di layar.
