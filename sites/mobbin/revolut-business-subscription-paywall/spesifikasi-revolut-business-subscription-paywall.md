# Spesifikasi — Harbor Craft 64 Business iOS Subscription & Paywall (batch 276, #1377, Mobbin)

- Mobbin: https://harborcraft64.example
- Judul halaman Mobbin: "Harbor Craft 64 Business iOS Subscription & Paywall Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar layar ponsel gelap — hampir hitam/charcoal, dengan tint teal gelap yang sedikit lebih muda di paling atas. Konten ditumpuk vertikal dalam satu kolom: tombol tutup, heading, kartu Enterprise, dua baris accordion, grup fitur yang diperluas, lalu dua tombol selebar penuh di bawah. Kartu/baris abu-abu gelap di atas latar yang lebih gelap, dengan heading putih dan teks body abu-abu muda.

## §2 Header & footer
- Status bar (tepi atas, latar teal/hitam sangat gelap): kiri "9:41" putih (dengan titik dua, bukan titik); kanan bar sinyal seluler, ikon Wi-Fi, dan ikon baterai horizontal. Semua teks/ikon status bar putih. Tidak ada notch dan tidak ada pill Dynamic Island yang terlihat di area status bar — tengah atas adalah latar gelap polos.
- Tidak ada tab bar, navigation bawah, home indicator, kolom pencarian, panah kembali (selain tombol tutup "×"), profil/avatar, ringkasan saldo atau akun, tidak ada kartu plan lain (tidak ada nama atau harga plan lain yang ditampilkan selain Enterprise), tidak ada toggle, checkbox, teks trial/plan gratis, tautan syarat/privasi, teks "Restore purchase", dan tidak ada tanggal.
- Home indicator: TIDAK ADA. Tidak ada bar home-indicator putih atau muda yang terlihat di bawah layar ponsel.

## §3 Bagian layar
- Tombol tutup melingkar gelap dengan "×" putih di kiri atas, di bawah status bar.
- Heading, teks putih tebal besar: "Choose a plan".
- Kartu Enterprise (persegi panjang membulat abu-abu gelap, dengan ilustrasi 3D di kanan — kubus/blok abu-abu gelap/biru dengan tepi oranye dan dua bola/sphere perak reflektif):
  - "Enterprise" (teks putih tebal besar).
  - "From S$416.66/month" (teks biru yang lebih kecil di bawahnya).
- Baris accordion 1 (baris membulat abu-abu gelap, ikon sparkle/bintang dalam lingkaran putih di kiri, chevron/panah menunjuk ke bawah di kanan): "Features for you" — tertutup; tidak ada teks body yang ditampilkan.
- Grup accordion 2 (kontainer membulat abu-abu gelap, ikon globe dalam lingkaran putih di kiri, chevron/panah menunjuk ke atas di kanan di atas): "Business without borders" — diperluas, berisi dua item fitur:
  - Ikon bank/kolom dalam lingkaran gelap, lalu "Multi-currency accounts" (putih tebal) dan, di bawahnya, "Set up as many accounts as you need to hold all your currencies" (teks abu-abu muda yang lebih kecil, dua baris).
  - Ikon panah melingkar/pertukaran dalam lingkaran gelap, lalu "Exchange S$250k at the interbank rate" (putih tebal, membungkus dalam dua baris: "Exchange S$250k at the interbank" / "rate") dan, di bawahnya, "A monthly allowance for exchange at wholesale prices. 0.6% fee for exchange over this monthly allowance. 1% fee for" (teks abu-abu muda yang lebih kecil, tiga baris — kalimat terpotong di "1% fee for").
- Tombol utama (pill putih selebar penuh, teks hitam): "Get Enterprise from S$416.66".
- Tombol sekunder (pill abu-abu gelap selebar penuh, teks putih/abu-abu muda): "Discuss a custom plan" — sebagian tumpang tindih di tengah bawahnya oleh pill Mobbin "See similar ↓" (overlay halaman Mobbin, bukan bagian layar).
- Di bawah tombol sekunder ada strip pendek latar gelap polos sampai sudut bawah membulat ponsel; tidak ada teks, ikon, atau tombol lebih lanjut yang terlihat di sana.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "×" (tombol tutup).
- H1: "Choose a plan".
- "Enterprise", "From S$416.66/month".
- "Features for you" (tertutup).
- "Business without borders".
- "Multi-currency accounts", "Set up as many accounts as you need to hold all your currencies".
- "Exchange S$250k at the interbank rate", "A monthly allowance for exchange at wholesale prices. 0.6% fee for exchange over this monthly allowance. 1% fee for" (terpotong di "1% fee for").
- "Get Enterprise from S$416.66".
- "Discuss a custom plan".

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- "From S$416.66/month", "Get Enterprise from S$416.66", "Exchange S$250k at the interbank rate", "0.6%", "1%" — semuanya teks statistik/harga, bukan durasi.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Tombol tutup "×" + H1 "Choose a plan" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu Enterprise "From S$416.66/month" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Accordion "Features for you" (tertutup, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Grup "Business without borders" + dua item fitur (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Get Enterprise from S$416.66" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Discuss a custom plan" + strip bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi 3D kartu Enterprise dibangun sebagai panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- "From S$416.66/month", "Get Enterprise from S$416.66", "S$250k", "0.6%", "1%" — teks statistik/harga, bukan durasi.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 64 Business iOS Subscription & Paywall Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Subscription & Paywall", "Select", "Accordion", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (510.531 byte) — CSS-nya milik Mobbin, bukan layar Harbor Craft 64 Business, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Deskripsi fitur Exchange terpotong di gambar sumber — deskripsi berakhir di tengah kalimat di "…1% fee for" dan lanjutannya tersembunyi di belakang/tumpang tindih oleh tombol "Get Enterprise from S$416.66"; fragmen redup dari baris lebih lanjut hanya terlihat di tepi atas tombol tetapi tidak terbaca, jadi tidak dibangun. Accordion "Features for you" tertutup, jadi isinya tidak ada di gambar sama sekali dan tidak dibangun.
- Bagian bawah gambar ponsel tampak pucat/memudar di screenshot yang di-scroll (ketika ponsel lewat di bawah header sticky) — penyebab tidak sepenuhnya dijelaskan; teks tetap terbaca; build memakai warna gelap penuh seperti tampilan kontras penuh di atas halaman.
