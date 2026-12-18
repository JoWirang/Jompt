# Spesifikasi — Kestrel Works 71 iOS Dark Mode (batch 267, #1334, galeri)

- galeri: https://kestrelworks71.example
- Judul halaman galeri: "Kestrel Works 71 iOS Dark Mode Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut membulat: tampilan home / sidebar Kestrel Works 71 dalam dark mode; pita header ungu gelap di atas; badan hampir hitam di bawah; tab bar pill gelap di paling bawah.

## §2 Header & footer
- Status bar (atas, di atas header ungu gelap): waktu "9.41" (TITIK PENUH, bukan titik dua) di kiri atas putih; di kanan atas, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (outline putih, hampir penuh). Tidak ada notch dan tidak ada potongan Dynamic Island — waktu dan ikon berada langsung di atas latar ungu.
- Baris header (di bawah status bar, di atas pita ungu): di kiri, avatar workspace lingkaran — roundel dengan merah di atas, putih dan biru di bawah (warna gaya Kestrel Works 71) dalam cincin ungu tipis — diikuti nama workspace tebal putih "KWStudio" dengan huruf besar. Di kanan, satu pill ungu gelap berisi ikon filter/daftar (tiga garis horizontal, yang atas paling panjang) di kirinya dan, di kanannya, avatar foto lingkaran kecil seorang pria tersenyum, dengan titik online hijau kecil di tepi kanan bawah avatar.
- Tab bar bawah (bar berbentuk pill gelap di paling bawah layar, kiri ke kanan): "Home" — ikon rumah, pink/lilac pucat, di dalam pill terpilih yang lebih terang, dengan label "Home" di bawahnya; "DMs" — ikon dua gelembung percakapan / DM yang tumpang tindih, label "DMs"; "Activity" — ikon lonceng, label "Activity"; "More" — tiga titik horizontal "…", label "More". Terpisah, di kanan pill itu, tombol lingkaran gelap dengan ikon kaca pembesar (pencarian) putih.
- Tidak ada home indicator.

## §3 Hero & bagian layar
- Warna: pita header ungu gelap / aubergine pekat; badan di bawah hampir hitam / areng sangat gelap; tiga kartu shortcut dan tab bar bawah berwarna abu-abu gelap yang sedikit lebih terang dengan outline gelap tipis; teks putih atau abu-abu muda; tombol compose dan pill workspace ungu yang diredamkan; ikon tab "Home" yang terpilih berwarna pink/lilac pucat.
- Baris shortcut (tiga kartu persegi panjang membulat yang sama, kiri ke kanan, di atas badan gelap, masing-masing dengan ikon di atas dua baris teks): 1. Ikon headphone — "Huddles" — "0 live"; 2. Ikon bookmark — "Later" — "3 items"; 3. Ikon pesawat kertas / kirim — "Drafts & Sent" — "2 items". Ikon roda gigi/pengaturan lingkaran berada di kanan baris ini, di tepi kanan layar — TERPOTONG SETENGAH di tepi kanan gambar sumber (hanya bagian kirinya yang terlihat).
- Bagian berikutnya (di bawah pembagi tipis): baris dengan ikon lencana "VIP" kecil di kiri dan teks "VIP unreads >" (putih tebal, dengan chevron yang mengarah ke kanan). Di bawahnya, baris dengan avatar foto persegi kecil (seseorang, gambar gelap) dengan lingkaran hollow kecil di kanan bawahnya, dan teks putih tebal "Alex Smith".
- Bagian "Channels" (di bawah pembagi tipis): baris dengan ikon hash "#" di kiri, teks tebal "Channels >" (dengan chevron yang mengarah ke kanan setelah "Channels"), dan chevron atas kecil "^" di ujung kanan. Di bawahnya, daftar channel, masing-masing baris dengan ikon "#" di kiri dan teks abu-abu: "general", "product-updates", "ux-workshop". Lalu baris dengan ikon "+" dan teks "Add channel".
- Bagian "Direct Messages" (di bawah pembagi tipis): baris dengan ikon dua orang / DM di kiri, teks tebal "Direct Messages >" (dengan chevron yang mengarah ke kanan), dan chevron atas kecil "^" di ujung kanan. Di bawahnya: baris dengan avatar foto persegi kecil dan teks "Sam Lee (you)"; baris dengan avatar foto persegi kecil (hijau/putih) dan teks "Jane Doe"; baris dengan ikon "+" dan teks "Start a new message". Tombol compose "+" mengambang bulat berwarna ungu yang diredamkan berada di kanan bawah daftar, di atas tab bar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9.41".
- Nama workspace: "KWStudio" (bukan heading — H1 = 0).
- "Huddles" / "0 live" / "Later" / "3 items" / "Drafts & Sent" / "2 items".
- "VIP unreads >" / "Alex Smith".
- "Channels >" / "general" / "product-updates" / "ux-workshop" / "Add channel".
- "Direct Messages >" / "Sam Lee (you)" / "Jane Doe" / "Start a new message".
- "Home" / "DMs" / "Activity" / "More".
- Tidak ada badan pesan, konten channel, kolom pencarian, atau teks lain di layar.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9.41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header workspace "KWStudio" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu shortcut Huddles/Later/Drafts (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar Channels (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Daftar Direct Messages (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tab bar bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (semua avatar dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 71 iOS Dark Mode Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dark Mode", "Switching to Dark Mode", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (495.682 byte) — CSS-nya milik galeri, bukan layar Kestrel Works 71, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Terpotong di file sumber galeri itu sendiri (dikondirmasi dengan membuka .webp sumber langsung): ikon roda gigi/pengaturan di kanan baris shortcut terpotong setengah di tepi kanan gambar (hanya bagian kirinya yang terlihat); tab bar bawah juga terpotong di kedua tepi horizontal — serpihan elemen tambahan terlihat di ujung kiri terjauhnya, dan tombol pencarian lingkaran di ujung kanan terjauhnya terpotong di tepi kanan gambar. Keduanya dibangun sebagaimana ditampilkan (terpotong).
- Strip footer abu-abu gelap di file sumber (720×1681) di bawah layar ponsel, bertuliskan "Kestrel Works 71" (dengan logo Kestrel Works 71) di kiri dan "curated by [logo galeri] galeri" di kanan, TIDAK terlihat di halaman galeri — halaman menutupi/memotret bawah file sumber — dan BUKAN konten layar, jadi tidak dibangun.
- H1 = 0: "KWStudio" adalah nama workspace, "Channels" dan "Direct Messages" adalah label bagian — tidak ada heading halaman.
- Foto avatar kecil (Alex Smith, Sam Lee, Jane Doe, avatar header) terlalu kecil untuk diidentifikasi satu per satu; dibangun sebagai panel warna CSS.
- Status bar "9.41" memakai TITIK PENUH (berbeda dengan "9:41" bertitik dua di layar #1331 dan #1335).
- Tidak ada daftar pesan, percakapan, kolom compose, keyboard, kolom pencarian, lencana/count notifikasi, atau count titik belum dibaca (selain label baris "VIP unreads >" itu sendiri).
