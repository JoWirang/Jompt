# Spesifikasi — Linden Kitchen Nine iOS Linden Kitchen Nine (batch 282, #1409, Mobbin)

- Mobbin: https://lindenkitchennine.example
- Judul halaman Mobbin: "Linden Kitchen Nine iOS Linden Kitchen Nine". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar putih di seluruh layar ponsel. Status bar di atas; indikator progres di tengah; judul tebal besar; empat baris jawaban dengan radio di kanan; ruang kosong putih yang besar; baris "Visible on profile" + tombol lingkaran ungu; home indicator hitam di paling bawah.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan, hitam di atas putih). Kanan: bar sinyal seluler, simbol Wi-Fi, ikon baterai (horizontal, terisi hitam). Tidak ada notch dan tidak ada Dynamic Island.
- Home indicator: ADA — bar horizontal hitam pendek, di tengah di tepi paling bawah gambar ponsel.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Indikator progres di tengah di bawah status bar: titik hitam kecil, ikon gelas anggur dalam lingkaran (langkah saat ini), lalu tiga titik kecil abu-abu pucat.
- Judul (H1): "Do you drink?" — tebal besar, rata kiri.
- Empat baris jawaban (selebar penuh, teks rata kiri dengan lingkaran radio kosong di ujung kanan setiap baris dan garis pemisah horizontal tipis di bawah setiap baris): "Yes" (kosong), "Sometimes" (DIPILIH — radio terisi ungu gelap dengan titik tengah putih), "No" (kosong), "Prefer not to say" (kosong).
- Ruang kosong putih yang besar mengikuti opsi.
- Kiri bawah: kotak centang persegi ungu dengan centang putih, di samping "Visible on profile".
- Kanan bawah: tombol lingkaran ungu solid dengan chevron ">" putih.
- Home indicator sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Do you drink?".
- "Yes" / "Sometimes" / "No" / "Prefer not to say".
- "Visible on profile".

## §5 Formulir
- Daftar pilihan jawaban (empat baris, radio); "Sometimes" dipilih.
- Toggle visibilitas: kotak centang "Visible on profile" (dicentang).
- Tidak ada teks "Save", "Copy", "Next", atau "Continue" di ponsel — satu-satunya kontrol maju adalah tombol lingkaran ungu ">" tanpa label.
- Tidak ada nomor langkah (seperti "Step 2 of 5"), persentase progres, pesan error, atau caption penjelasan.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Do you drink?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Indikator progres (titik + gelas anggur + 3 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris jawaban Yes / Sometimes / No / Prefer not to say (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Visible on profile" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Linden Kitchen Nine iOS Linden Kitchen Nine", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin terdownload (517.353 byte) — CSS-nya milik Mobbin, bukan layar Linden Kitchen Nine, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- URL gambar layar adalah token terenkode panjang (lindenkitchennine.example, parameter enc=...) — dicatat di sini, TIDAK dibangun sebagai URL di build (tidak ada `<img>`).
- Pill "See similar" hitam sticky milik Mobbin: di atas halaman berada di bawah gambar ponsel, di atas latar halaman putih, dan TIDAK menutupi teks ponsel apa pun; saat scroll tetap fixed dan melewati konten halaman — pill TIDAK dibangun.
- Tidak ada teks yang terpotong di dalam gambar ponsel itu sendiri — setiap opsi dan label "Visible on profile" sepenuhnya terbaca.
- Di carousel, beberapa pill tag terpotong oleh lebar kartu dan menampilkan panah scroll "→" (misalnya "Selecting & Choosin…"); wording tag lengkap berasal dari teks tautan halaman, bukan dari pill terpotong yang terlihat.
