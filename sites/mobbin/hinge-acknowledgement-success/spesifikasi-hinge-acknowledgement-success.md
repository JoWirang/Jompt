# Spesifikasi — Beacon Labs 60 iOS Beacon Labs 60 & Success (batch 283, #1411, Mobbin)

- Mobbin: https://beaconlabs60.example
- Judul halaman Mobbin: "Beacon Labs 60 iOS Beacon Labs 60 & Success Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar putih di seluruh layar ponsel. Status bar di atas; header "Your Signals"; kartu tengah gradien lavender sangat pucat; dua kartu aktivitas bawah berdampingan yang TERPOTONG di bawah (file sumber). Tidak ada home indicator, tidak ada tab bar.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan, hitam). Kanan: bar sinyal seluler, Wi-Fi, baterai (hampir penuh, garis hitam). Tidak ada notch dan tidak ada Dynamic Island: status bar adalah strip putih bersih tanpa cutout.
- Home indicator: TIDAK ADA.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Header: chevron kembali "‹" di kiri atas; "Your Signals" di tengah.
- Kartu tengah (gradien lavender sangat pucat/putih, border tipis terang, sudut membulat): hati ungu gelap/plum di dalam garis lingkaran tipis, di atas heading; H1 "Your badge is active" (serif besar); "You’ve engaged with thoughtfulness and followed things through on Beacon Labs 60. It’s now on your profile."; "Your recent activity"; "Your badge reflects your activity over the past 30 days. When 4 of these are met, it becomes active. Most are met by doing them regularly, not just once." ("4 of these" tebal).
- Dua kartu aktivitas bawah berdampingan: kiri dengan header mauve "You’re verified" (teks putih, ikon lencana/roda kecil putih di kiri), "Selfie Verification", "Get verified to help show that you look like your photos"; kanan putih polos dengan ikon dua orang abu-abu kecil di atasnya, "Move forward", "A match confirmed as ‘We Met’, or the chat moved off Beacon Labs 60".
- Bagian bawah kedua kartu bawah TERPOTONG di file sumber itu sendiri oleh strip arang gelap "Beacon Labs 60" (kiri) + "curated by Mobbin" (kanan) — strip atribusi Mobbin TIDAK dibangun; kartu dibangun terpotong di titik yang sama, tanpa sudut bawah membulat.
- Tidak ada tombol atau call-to-action di layar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Your Signals".
- H1: "Your badge is active".
- "You’ve engaged with thoughtfulness and followed things through on Beacon Labs 60. It’s now on your profile."
- "Your recent activity".
- "Your badge reflects your activity over the past 30 days. When 4 of these are met, it becomes active. Most are met by doing them regularly, not just once."
- "You’re verified" / "Selfie Verification" / "Get verified to help show that you look like your photos".
- "Move forward" / "A match confirmed as ‘We Met’, or the chat moved off Beacon Labs 60".

## §5 Formulir
- Tidak ada formulir, kolom input, atau keyboard.
- Tidak ada tombol teks "Continue"/"Done" — tidak ada call-to-action di layar.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Your Signals" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Your badge is active" + hati plum (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Teks badge "You’ve engaged..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Your recent activity" + penjelasan badge (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Dua kartu aktivitas bawah terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada home indicator / tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan hati dibangun sebagai karakter/bentuk CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 60 iOS Beacon Labs 60 & Success Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Beacon Labs 60 & Success".
- Terminal: halaman Mobbin terdownload (481.652 byte) — CSS-nya milik Mobbin, bukan layar Beacon Labs 60, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Bagian bawah dua kartu aktivitas terpotong di file sumber itu sendiri (strip arang gelap "Beacon Labs 60" kiri + "curated by Mobbin" kanan di bawah file.webp, 720×1681 px); strip atribusi itu TIDAK dibangun. Di halaman Mobbin sendiri, setelah scroll ke bawah gambar utama, strip gelap itu TIDAK terlihat — tidak terkonfirmasi apakah Mobbin memotongnya atau strip itu berada di bawah area yang ditampilkan.
- Logo Beacon Labs 60 di samping H1 Mobbin terender sebagai kotak abu-abu pucat kosong; logo itu sendiri tidak bisa diverifikasi secara visual — tidak dibangun sebagai logo.
- Nilai hex warna persis tidak diverifikasi (hanya dideskripsikan putih, lavender sangat pucat, mauve/ungu, plum gelap); mauve header dibangun sebagai #8a6d8e dan hati plum sebagai #5b2d5e sebagai pendekatan.
- Pill "See similar" milik Mobbin pada awalnya menutupi tengah dua kartu aktivitas bawah — scroll mengungkapnya; pill TIDAK dibangun.
- Tidak ada potongan teks lain di file sumber; semua teks layar lengkap dan terbaca.
