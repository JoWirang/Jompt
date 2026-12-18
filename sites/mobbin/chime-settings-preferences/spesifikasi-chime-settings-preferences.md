# Spesifikasi — Bramble Labs 666 iOS Settings & Bramble Labs 666 (batch 281, #1402, Mobbin)

- Mobbin: https://bramblelabs666.example
- Judul halaman Mobbin: "Bramble Labs 666 iOS Settings & Bramble Labs 666 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar putih seluruhnya. Status bar di atas; baris lonceng/QR; blok profil (nama/saldo ter-blur di kiri, avatar di kanan); pill "Get Bramble Labs 666+"; dua kartu Help/Security berdampingan; seksi "Refer a friend"; seksi "Account"; baris terakhir di atas tab bar; tab bar di sepanjang tepi bawah. TIDAK ADA judul layar (H1 = 0). TIDAK ADA home indicator.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan), dengan panah lokasi kecil tepat di kanannya. Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai. Tidak ada notch dan tidak ada Dynamic Island: tengah status bar adalah ruang putih kosong.
- Baris di bawah status bar: ikon lonceng kiri atas, ikon QR/grid kanan atas — tanpa teks.
- Tab bar di paling bawah: "Home", "Mov…" (tertutup pill Mobbin), "…eals" (tertutup pill Mobbin), "Profile" (aktif).
- Home indicator: TIDAK ADA — tab bar adalah elemen terakhir dan gambar berakhir di sudut bawah membulatnya, tanpa bar home-indicator hitam.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Blok profil: nama = bar blur abu-abu (tidak terbaca — dibangun sebagai bar blur, nama TIDAK PERNAH ditebak); baris saldo "$" + bar blur abu-abu pendek (jumlah tidak terbaca — dibangun "$" + bar blur); foto avatar melingkar di kanan blok profil — dibangun sebagai panel (tanpa detail pengenal).
- "Member since 2026" di bawah saldo.
- Pill "Get Bramble Labs 666+" (hijau-abu pucat, ikon "+" hijau).
- Dua kartu putih berdampingan dengan bayangan muda: "Help Center" / "FAQs or chat with us" (ilustrasi orang memakai headset, latar hijau — panel); "Security Center" / "Protect your account" (perisai hijau dengan tanda centang — CSS).
- Seksi "Refer a friend": "Invite friends" / "Get $150 when they join" (ikon heart-outline di kiri, chevron ">" di kanan).
- Seksi "Account": "Personal info" / "Update details, $ChimeSign & photo" (ikon orang kiri, chevron ">" kanan).
- Baris terakhir "Direct deposit setup" — TERPOTONG di baseline-nya oleh tab bar aplikasi sendiri yang tumpang tindih (dibangun terpotong); fragmen kecil baris/ikon berikutnya (tanda horizontal pendek di kiri) terlihat di bawahnya — dibangun sebagai fragmen tanpa teks.
- Tab bar sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- (Nama — bar blur, tidak terbaca; saldo "$" + bar blur, tidak terbaca.)
- "Member since 2026".
- "Get Bramble Labs 666+".
- "Help Center" / "FAQs or chat with us".
- "Security Center" / "Protect your account".
- "Refer a friend".
- "Invite friends" / "Get $150 when they join".
- "Account".
- "Personal info" / "Update details, $ChimeSign & photo".
- "Direct deposit setup" (terpotong).
- Tab bar: "Home" / "Mov…" / "…eals" / "Profile".

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- Jumlah uang adalah teks statistik ("Get $150", "$ChimeSign"), bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Blok profil (nama/saldo ter-blur, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill "Get Bramble Labs 666+" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu "Help Center" / "Security Center" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Invite friends" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Personal info" + "Direct deposit setup" terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto avatar, ilustrasi headset, dan perisai dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga; jumlah uang adalah teks statistik.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 666 iOS Settings & Bramble Labs 666 Screen" (teks heading DOM dirangkai "ChimeiOSSettings & Bramble Labs 666 Screen"), breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Settings & Bramble Labs 666", "Avatar".
- Terminal: halaman Mobbin terdownload (521.480 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 666, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- H1 = 0: TIDAK ADA judul layar di layar ponsel — tidak ada heading judul (bukan "Profile"/"Settings"); tidak ada `<h1>` yang dibangun.
- Nama pengguna dan jumlah saldo ter-blur di gambar sumber — tidak terbaca pada zoom 2×/2,5×, tidak ditebak; dibangun sebagai bar blur abu-abu.
- Label tab bar kedua dan ketiga hanya sebagian terbaca ("Mov…" / "…eals") karena pill "See similar" Mobbin menutupinya; pill FIXED dan scroll TIDAK mengungkap labelnya — kata penuhnya TIDAK ditegaskan (yang kedua tidak dikonfirmasi sebagai "Move"); dibangun sebagai fragmen persis sebagaimana terlihat.
- Baris "Direct deposit setup" terpotong di baseline oleh tab bar; fragmen baris berikutnya hanya tanda horizontal pendek — dibangun sebagai fragmen tanpa teks.
- Logo Bramble Labs 666 di area H1 Mobbin tidak bisa dikenali di screenshot (hanya kotak membulat abu-abu pucat) — tidak dibangun sebagai konten layar.
- Tidak ada kolom pencarian, toggle/switch pengaturan, baris "Log out", nomor versi, atau tombol kembali di layar.
