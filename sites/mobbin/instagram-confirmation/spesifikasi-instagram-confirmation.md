# Spesifikasi — Beacon Labs 54 iOS Beacon Labs 54 (batch 265, #1322, Mobbin)

- Mobbin: https://beaconlabs54.example
- Judul halaman Mobbin: "Beacon Labs 54 iOS Beacon Labs 54 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: status bar hitam di atas, lalu bottom-sheet/modal putih di atas putih dengan sudut atas membulat. Strip melengkung abu-abu muda tipis baru terlihat di tepi atas sheet, menunjukkan layar di belakang sheet, tetapi tidak ada konten di belakangnya yang terlihat. Chevron kembali di kiri atas sheet, heading besar dua baris, kartu profil, subheading, kartu info empat baris, tombol "Continue" biru dan tombol "Cancel" putih, lalu area besar ruang putih kosong sampai sudut bawah screenshot yang membulat.

## §2 Header & footer
- Status bar (paling atas, putih di atas hitam solid): waktu "9:41" di kiri; di kanan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (tampak hampir penuh). Tidak ada potongan Dynamic Island atau notch yang bisa dibedakan — area atas seragam hitam. Tidak ada nama operator, tanggal, atau teks status lain.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada tab bar, tidak ada home indicator.

## §3 Hero & bagian layar
- Kartu profil (persegi panjang membulat dengan border abu-abu sangat muda): foto profil lingkaran di kiri — orang berambut terang/pirang, tersenyum (dibangun sebagai panel warna CSS); lencana logo Beacon Labs 54 gradien kecil tumpang tindih di kanan bawah avatar. Di kanannya, teks hitam tebal "samleefin18", lalu teks abu-abu "Beacon Labs 54" di baris berikutnya, lalu teks abu-abu "Created: December 18, 2025".
- Kartu info kedua (persegi panjang membulat dengan border abu-abu sangat muda, dibagi menjadi empat baris oleh pemisah horizontal samar): baris 1 ikon dua siluet orang di kiri, hitam tebal "4 followers", abu-abu di bawahnya "Last added: December 31, 2025"; baris 2 ikon lingkaran putus-putus / story-ring, hitam tebal "1 story", abu-abu di bawahnya "Last added: December 22, 2025"; baris 3 ikon reels/clapperboard, hitam tebal "4 reels", abu-abu di bawahnya "Last added: December 26, 2025"; baris 4 ikon bookmark-outline, hitam tebal "8 saved items", abu-abu di bawahnya membungkus dua baris "Posts, collections, draft videos, music, locations, and reports you've saved".
- Tombol bawah (lebar penuh, bentuk pill, ditumpuk): "Continue" biru terang solid dengan teks putih di tengah; tepat di bawahnya "Cancel" putih dengan border abu-abu muda dan teks hitam di tengah. "Continue" dominan secara visual karena isian birunya.
- Warna: status bar hitam dengan teks/ikon putih; sheet putih; teks badan hitam atau abu-abu di atas putih; tombol "Continue" biru terang; tombol "Cancel" putih dengan border abu-abu muda.
- Tidak ada paragraf penjelasan tentang konsekuensi penghapusan, tidak ada tanggal/batas waktu penghapusan, tidak ada checkbox atau toggle konfirmasi.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Your Beacon Labs 54 account info will be deleted" (satu H1 — heading besar dua baris).
- Kartu profil: "samleefin18", "Beacon Labs 54", "Created: December 18, 2025".
- Subheading: "Your profile information will be deleted".
- Kartu info: "4 followers", "Last added: December 31, 2025", "1 story", "Last added: December 22, 2025", "4 reels", "Last added: December 26, 2025", "8 saved items", "Posts, collections, draft videos, music, locations, and reports you've saved".
- Tombol: "Continue", "Cancel".

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis, latar hitam) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Your Beacon Labs 54 account info will be deleted" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu profil "samleefin18" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Subheading "Your profile information will be deleted" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu 4 baris info (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" / "Cancel" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto profil dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 54 iOS Beacon Labs 54 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Beacon Labs 54", "Delete & Deactivate Account", "Deleting & Deactivating Account", "Giving Feedback", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (541.523 byte) — CSS-nya milik Mobbin, bukan layar Beacon Labs 54, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Layar di belakang bottom sheet putih tidak bisa diamati — sheet menutupinya di tangkapan sumber itu sendiri; hanya tepi atas abu-abu tipisnya yang dibangun.
- Foto profil kecil dan beresolusi rendah di sumber; fitur orangnya tidak dideskripsikan lebih detail.
- Dynamic Island/notch tidak bisa dibedakan dengan status bar hitam solid.
- Tidak ada yang terpotong atau tidak terbaca di gambar sumber itu sendiri. Satu-satunya hal yang pernah menutupi sebagian gambar ponsel adalah UI Mobbin sendiri: pill mengambang "See similar" di area bawah pada viewport awal.
