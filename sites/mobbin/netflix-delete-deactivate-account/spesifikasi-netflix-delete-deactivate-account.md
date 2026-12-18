# Spesifikasi — Velora 13 iOS Delete & Velora 13 Account (batch 260, #1297, Mobbin)

- Mobbin: https://velora13.example
- Judul halaman Mobbin: "Velora 13 iOS Delete & Velora 13 Account Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Dara 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot smartphone portrait tinggi: status bar dan header Velora 13 hitam di atas; heading "Delete account"; paragraf pengantar; kotak info abu-abu; kartu "Delete" berborder; baris Help Centre; ruang putih kosong di bawah; sudut bawah ponsel membulat. Tidak ada home indicator.

## §2 Header & footer
- Status bar (latar hitam, teks/ikon putih): "9:41" di kiri atas; di kanan atas, bar sinyal seluler, ikon Wi-Fi, dan ikon baterai (outline, sebagian besar penuh/putih).
- Header aplikasi (latar hitam): panah kembali putih yang menunjuk ke kiri di kiri; "Velora 13" huruf kapital merah, di tengah; di kanan, "×" putih di dalam tombol lingkaran abu-abu gelap.
- Tidak ada footer aplikasi.

## §3 Hero & bagian layar
- Latar badan: putih, teks hitam/abu-abu gelap, rata kiri, ruang putih lega.
- Heading hitam tebal besar, sans-serif: "Delete account" (H1 — judul utama layar).
- Paragraf pengantar, teks abu-abu gelap/hitam berat reguler: "Deleting your account is permanent. You'll no longer be able to use any Velora 13 services and your personalised data will be lost." (Ejaan "personalised" sebagaimana ditampilkan.)
- Kotak info abu-abu (latar abu-abu sangat muda, sudut membulat, di bawah pengantar, dengan ruang di atas dan di bawahnya): kiri, ikon informasi "i" dalam lingkaran (outline tipis gelap, "i" gelap). Teks, dengan baris pertama tebal: "Your membership ends soon" / "You can still watch until 3 March 2026, and you'll no longer be charged." ("3 March 2026" tebal di dalam baris kedua.)
- Kartu "Delete" putih (latar putih, border abu-abu muda tipis, sudut membulat, di bawah kotak abu-abu): baris header kartu: "Delete" teks hitam tebal di kiri; ikon minus horizontal kecil "—" (collapse) di kanan. Dua poin berbullet (bullet bundar hitam kecil), teks berat reguler: "• You will permanently lose access to your account activity and preferences." / "• Your account will be deleted at the end of your final billing period on 4 March 2026." ("4 March 2026" tebal di dalam bullet kedua.) Baris checkbox, dengan ruang di atasnya: checkbox persegi hitam, tercentang, dengan centang putih, di kiri. Label di sampingnya: "Yes, I want to permanently delete my Velora 13 account at the end of my current billing period on 4 March 2026." ("4 March 2026" tebal di dalam label ini.) Tombol, lebar penuh di dalam kartu, di bawah checkbox: tombol persegi panjang putih dengan border abu-abu muda tipis dan sudut membulat, dengan teks merah di tengah: "Permanently delete".
- Di bawah kartu (di luarnya, di atas latar layar putih): teks abu-abu kecil, rata kiri: "If you have any questions, visit our Help Centre." ("Help Centre" adalah hyperlink biru — "Help Centre" berwarna biru, diikuti titik abu-abu.)
- Bawah layar: ruang putih polos di bawah baris Help Centre, lalu sudut bawah ponsel yang membulat. Tidak ada bar home-indicator, tab bar, navigation bar, keyboard, toast, atau tombol lain yang terlihat.
- Warna di layar: latar putih; header/status bar hitam. Teks utama hitam/abu-abu gelap; teks badan/sekunder abu-abu gelap. Wordmark Velora 13 dan label tombol "Permanently delete": merah. Kotak info abu-abu: abu-abu sangat muda; border kartu dan border tombol: abu-abu muda. Checkbox: isi hitam dengan centang putih. Tautan "Help Centre": biru. Panah kembali, ikon status bar, dan "×": putih ("×" berada di atas lingkaran abu-abu gelap).
- Tidak ada ilustrasi, foto, avatar, atau grafik lain di layar selain wordmark Velora 13, ikon info, checkbox, dan ikon kembali/tutup.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Velora 13".
- H1: "Delete account" (satu H1 — judul utama layar).
- "Deleting your account is permanent. You'll no longer be able to use any Velora 13 services and your personalised data will be lost."
- "Your membership ends soon".
- "You can still watch until 3 March 2026, and you'll no longer be charged."
- "Delete".
- "You will permanently lose access to your account activity and preferences."
- "Your account will be deleted at the end of your final billing period on 4 March 2026."
- "Yes, I want to permanently delete my Velora 13 account at the end of my current billing period on 4 March 2026."
- "Permanently delete".
- "If you have any questions, visit our Help Centre."
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Tidak ada formulir (checkbox tercentang adalah keadaan yang sudah dipilih di layar, bukan input yang diisi pengguna).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Velora 13" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Delete account" + paragraf pengantar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kotak info "Your membership ends soon" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu "Delete" + bullet + checkbox (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Permanently delete" + baris Help Centre (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (semua elemen dibangun sebagai bentuk/teks CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 13 iOS Delete & Velora 13 Account Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Delete & Velora 13 Account", "Deleting & Deactivating Account", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (534.044 byte) — CSS-nya milik Mobbin, bukan layar Velora 13, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Dua tanggal di layar berbeda dan dibangun apa adanya, TIDAK diselaraskan: kotak abu-abu mengatakan menonton masih bisa "until 3 March 2026", sementara kartu dan checkbox mengatakan penghapusan terjadi di akhir periode tagihan "on 4 March 2026".
- Tidak ada banner peringatan merah, pesan error, dan tidak ada tombol "Cancel", "Keep account", "Back", "Continue", atau dialog konfirmasi.
- Tidak ada nama akun, alamat email, avatar profil, nama paket, harga, detail pembayaran, atau data pribadi lain.
- Tidak ada ilustrasi, foto, atau gambar dekoratif; tidak ada tab bar, navigasi bawah, kolom pencarian, atau home indicator.
- Tidak ada halaman kedua, modal, atau konten yang di-scroll di dalam layar ponsel — baris Help Centre adalah konten layar terakhir, diikuti hanya ruang putih.
- Ini adalah tangkapan Mobbin statis: perilaku layar, scrolling, dan apa yang ada di balik panah kembali, "×", tautan "Help Centre", dan tombol "Permanently delete" tidak dapat diamati dari gambar statis ini.
