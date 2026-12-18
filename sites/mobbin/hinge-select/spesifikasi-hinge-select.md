# Spesifikasi — Kestrel Works 25 iOS Select (batch 282, #1410, Mobbin)

- Mobbin: https://kestrelworks25.example
- Judul halaman Mobbin: "Kestrel Works 25 iOS Select Screen". Breadcrumb: "Explore › Mobile › Screens". Judul tab browser generik: "Kestrel Works 25 iOS Screen | Mobbin" (tanpa nama layar di judul tab).
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar di dalam ponsel sage pucat/hijau-abu-abu. Status bar di atas; garis progres tipis di bawah status bar; judul serif 2 baris di tengah; subteks; tiga kartu pilihan (Man/Woman/Nonbinary) dengan radio di kanan; baris "Learn more..."; baris "Visible on profile" + tombol lingkaran hitam. TIDAK ADA home indicator.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan). Kanan: sinyal seluler, Wi-Fi, baterai. Tidak ada notch dan tidak ada Dynamic Island yang terlihat; bagian atas datar dengan sudut membulat.
- Home indicator: TIDAK ADA yang terlihat — bagian bawah, dicek pada 2×, adalah latar pucat polos sampai sudut membulat.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Garis progres horizontal tipis tepat di bawah status bar, gelap di bagian kiri, terang di kanan (proporsi isi persis TIDAK diukur — dibangun sebagai isi sebagian).
- Judul (H1, serif, tengah, 2 baris): "Which gender best describes you?".
- Subteks: "You’ll be matched with daters interested in men." — apostrof keriting (’), persis sebagaimana di laporan.
- Kartu pilihan (kartu putih membulat, radio lingkaran di kanan): "Man" (DIPILIH — sedikit lebih gelap/abu-abu, radio terisi hitam di kanan) dengan kotak inset berborder putus-putus "+ Want to share more?"; "Woman" (kartu putih, radio lingkaran kosong di kanan); "Nonbinary" (kartu putih, radio lingkaran kosong di kanan).
- Baris: "Learn more about how we use your gender to recommend people on Kestrel Works 25" ("Learn more" digarisbawahi).
- Kiri bawah: kotak centang terisi hitam dengan centang putih di samping "Visible on profile".
- Kanan bawah: tombol lingkaran hitam dengan chevron ">" putih.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Which gender best describes you?".
- "You’ll be matched with daters interested in men.".
- "Man" / "+ Want to share more?" / "Woman" / "Nonbinary".
- "Learn more about how we use your gender to recommend people on Kestrel Works 25".
- "Visible on profile".

## §5 Formulir
- Pilihan tunggal (tiga kartu, radio); "Man" dipilih, dengan kotak inset "+ Want to share more?" di dalam kartu "Man".
- Toggle visibilitas: kotak centang "Visible on profile" (dicentang).
- Tidak ada label teks "Continue" (hanya tombol panah ">"); tidak ada keyboard, foto profil, atau heading lain.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Which gender best describes you?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Garis progres atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Subteks "You’ll be matched with daters interested in men." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu Man / Woman / Nonbinary (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | "Learn more about how we use your gender..." + "Visible on profile" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol lingkaran hitam ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 25 iOS Select Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: Select, Account Setup, Tile, Radio Button, Starting & Completing.
- Terminal: halaman Mobbin terdownload (481.360 byte) — CSS-nya milik Mobbin, bukan layar Kestrel Works 25, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Warna hex persis latar ponsel (sage pucat/hijau-abu-abu) dan proporsi isi persis garis progres atas tidak diukur — latar dibangun sebagai #dfe7dc dan isi garis sebagai 28% sebagai pendekatan, dicatat di sini.
- Judul tab browser halaman Mobbin generik "Kestrel Works 25 iOS Screen | Mobbin" (tanpa nama layar) — berbeda dari #1406–#1409 yang judul tab-nya menyebut nama layar.
- Kartu carousel 8 (Sesame) tidak punya judul/alt yang bisa diakses di tautannya — judulnya tidak bisa diverifikasi dari halaman, hanya nama brand "Sesame" dan tag-nya (Tile, Account Setup, Select, Starting & Completing).
- Pill "See similar" milik Mobbin pada load pertama hanya menutupi latar kosong pucat di bawah "Visible on profile" / di samping tombol panah hitam — tidak ada teks ponsel yang tertutup; pill TIDAK dibangun.
- Tidak ada teks yang terpotong di dalam gambar sumber itu sendiri; bawah gambar ponsel pada load pertama berada di bawah lipatan (diungkap oleh scroll).
- URL gambar layar adalah token terenkode panjang (kestrelworks25.example, parameter enc=...) — dicatat di sini, TIDAK dibangun sebagai URL di build (tidak ada `<img>`).
