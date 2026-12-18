# Spesifikasi — Meridian Studio 390 iOS Notifications (batch 268, #1340, Mobbin)

- Mobbin: https://meridianstudio390.example
- Judul halaman Mobbin: "Meridian Studio 390 iOS Notifications Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih polos. Status bar di paling atas; heading "Inbox" dengan ikon pensil/compose di kanan; label bagian "Messages"; baris "Invite your friends"; label bagian "Updates"; satu baris notifikasi; hamparan besar ruang putih kosong (~dua pertiga bawah layar); tab bar bawah dengan lima ikon tanpa label teks.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" di ujung kiri; di ujung kanan, tiga ikon hitam berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai hitam penuh. Tidak ada notch atau potongan Dynamic Island yang terlihat — strip atas putih polos di antara waktu dan ikon.
- Tab bar bawah: satu baris lima ikon hitam berjarak merata TANPA label teks di bawahnya (kiri ke kanan: outline rumah/home, outline kaca pembesar/pencarian, outline "+", gelembung percakapan hitam terisi berisi tiga titik putih kecil = tab aktif/terpilih, outline orang/profil).
- Tidak ada header aplikasi lain, tidak ada footer aplikasi lain, tidak ada home indicator.

## §3 Hero & bagian layar
- Heading "Inbox" (besar, tebal, hitam, rata kiri) dengan ikon pensil/compose kecil di ujung kanan pada baris yang sama.
- Label bagian yang lebih kecil dan tebal: "Messages".
- Baris "Invite your friends": di kiri, ikon persegi membulat hijau sage pucat berisi outline orang dan tanda "+" (ikon lebih gelap, di dalam kotak membulat); di kanannya, teks reguler-weight hitam: "Invite your friends".
- Label bagian yang lebih kecil dan tebal: "Updates".
- Satu baris notifikasi: di kiri, foto thumbnail persegi kecil dengan sudut membulat — seseorang berbaju biru dan celana krem/tan; wajah tidak bisa dideskripsikan selain itu (tidak ada fitur lain yang terlihat). Di tepi kiri thumbnail, titik merah kecil (Status Dot). Di kanan thumbnail, teks hitam yang membungkus dua baris: "Boards let you curate your recent" / "saves". Di kanan atas baris, teks abu-abu kecil "3d", dan tepat di bawahnya, elipsis horizontal abu-abu "…".
- Di bawah baris notifikasi: hamparan besar ruang putih kosong (kira-kira dua pertiga bawah layar — tidak ada teks, ikon, atau gambar).
- Warna: latar putih polos; teks hitam/abu-abu; ikon hijau sage pucat (invite) dan ikon hitam (tab bar, pensil); titik merah Status Dot; thumbnail biru/krem.
- Tidak ada teks, ikon, foto, atau ilustrasi lain yang muncul di layar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Inbox" (satu H1).
- Label bagian: "Messages".
- Baris invite: "Invite your friends".
- Label bagian: "Updates".
- Baris notifikasi: "Boards let you curate your recent" / "saves".
- Meta baris notifikasi: "3d", "…".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Inbox" + ikon compose (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris "Invite your friends" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris notifikasi "Boards let you curate your recent saves" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ruang putih kosong besar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tab bar bawah lima ikon (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (thumbnail dan ikon dibangun sebagai bentuk/panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 390 iOS Notifications Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Notifications", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (514.458 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 390, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- TIDAK ADA bar home indicator, TIDAK ADA label teks di bawah ikon tab bar, TIDAK ADA logo/branding Meridian Studio 390 di layar, TIDAK ADA thread pesan di bawah "Messages" selain baris "Invite your friends", TIDAK ADA tombol kembali, TIDAK ADA kolom pencarian, TIDAK ADA ikon lonceng.
- Tidak ada yang terpotong di file sumber itu sendiri: saat di-scroll, seluruh ponsel terlihat termasuk sudut bawah membulatnya dan bar tab bar bawah penuh.
- Layar yang disajikan Mobbin adalah tangkapan statis — tidak ada pesan masuk langsung yang teramati; teks "Boards let you curate your recent saves" adalah baris notifikasi "Updates" yang statis.
