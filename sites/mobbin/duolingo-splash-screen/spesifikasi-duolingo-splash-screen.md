# Spesifikasi — Lumen Craft 67 iOS Lumen Craft 67 Screen (batch 259, #1292, Mobbin)

- Mobbin: https://lumencraft67.example
- Judul halaman Mobbin: "Lumen Craft 67 iOS Lumen Craft 67 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar telepon iPhone dengan video loop dua keadaan dalam satu animasi pendek: Keadaan A (Lumen Craft 67 pembuka, frame pertama) lalu Keadaan B (layar sambutan, frame tempat video menetap), lalu kembali ke Keadaan A. Kedua keadaan memakai status bar dan home indicator yang sama. Loop direproduksi dengan animasi CSS (build tetap 0 `<video>`).

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan home indicator.

## §3 Hero & bagian layar
- Status bar (kedua keadaan, hitam di atas latar): kiri: "9:41". Kanan, berurutan: bar sinyal seluler, ikon kipas Wi-Fi, ikon baterai (pill horizontal, terisi hitam). Tidak ada notch atau Dynamic Island yang ditampilkan; status bar berada langsung di atas latar berwarna.
- Keadaan A — Lumen Craft 67 pembuka (frame pertama): latar hijau Lumen Craft 67 terang solid (hijau limau/daun terang), penuh sampai sudut membulat. Tengah: hanya wajah Duo si burung hantu, ditampilkan sangat besar / zoom-in dan terpotong — bagian atas kepala hijau dengan dua jumbai bulu runcing kecil, dua mata oval putih sangat besar dengan pupil oval abu-abu gelap/hitam (masing-masing dengan highlight putih kecil), dan paruh kecil oranye-kuning di antara mata di tengah bawah. Tidak ada badan, sayap, kaki, tombol, atau teks lain yang terlihat di keadaan ini. Dekat bawah, di tengah: wordmark "Lumen Craft 67" — semua huruf kecil, tebal, sans-serif membulat, putih. Paling bawah, di tengah: bar home-indicator horizontal tipis hitam/abu-abu gelap.
- Keadaan B — layar sambutan (frame tempat video menetap): latar abu-abu sangat pucat / off-white solid, penuh sampai sudut membulat. Tengah-atas, di tengah: ilustrasi penuh burung hantu Duo — kepala dan badan membulat hijau terang, sayap hijau runcing kecil di samping, dua mata oval putih dengan pupil hitam yang melihat ke depan, paruh oranye kecil, dua kaki oranye kecil, dan bayangan lingkaran abu-abu muda lembut di bawah kaki. Di bawah burung hantu, di tengah: wordmark "Lumen Craft 67" — semua huruf kecil, tebal, sans-serif membulat, hijau Lumen Craft 67 terang. Di bawah wordmark, di tengah, dengan huruf sans-serif reguler abu-abu gelap kecil: "Learn for free. Forever." Area besar ruang abu-abu pucat kosong di setengah tengah/bawah. Dekat bawah, tombol persegi panjang membulat hijau terang lebar penuh dengan teks putih huruf kapital tebal sans-serif di tengah: "GET STARTED". Tepat di bawahnya, tombol persegi panjang membulat kedua, putih/abu-abu pucat dengan border abu-abu muda tipis, dengan teks hijau terang huruf kapital tebal sans-serif di tengah: "I ALREADY HAVE AN ACCOUNT". Paling bawah, di tengah, di bawah tombol kedua: bar home-indicator horizontal tipis hitam.
- Warna: hijau Lumen Craft 67 terang, abu-abu sangat pucat / off-white, putih, hitam/abu-abu gelap, paruh/kaki oranye. Nilai hex persis tidak dinyatakan di halaman, jadi warna dideskripsikan secara visual.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: wordmark layar "Lumen Craft 67" (satu H1 — judul utama layar; di Keadaan B).
- Tagline (Keadaan B): "Learn for free. Forever."
- "GET STARTED".
- "I ALREADY HAVE AN ACCOUNT".
- Semua teks di layar, berurutan (di kedua keadaan): "9:41"; "Lumen Craft 67"; "Lumen Craft 67"; "Learn for free. Forever."; "GET STARTED"; "I ALREADY HAVE AN ACCOUNT". Tidak ada kata lain yang muncul di layar ponsel.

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
| 2 | Wajah Duo Keadaan A (statis dalam frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark "Lumen Craft 67" Keadaan A (statis dalam frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ilustrasi Duo penuh Keadaan B (statis dalam frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "GET STARTED" / "I ALREADY HAVE AN ACCOUNT" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Loop Keadaan A → Keadaan B → Keadaan A (perkiraan: ~6 detik hijau, lalu ~8 detik terang, total ~14 detik; tidak diukur sampai ke detik) | ~6 detik (hijau) + ~8 detik (terang), total ~14 detik (perkiraan) | tidak tercatat | Terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (loop direproduksi dengan animasi CSS; tidak ada video di build) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; loop dimatikan, menetap di Keadaan B) | tidak berlaku (loop dimatikan) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §9 Media
- Video: 0 `<video>` di build (sumber adalah tangkapan video; loop direproduksi dengan animasi CSS). Iframe: 0. Gambar: 0 `<img>` (burung hantu Duo dibangun sebagai bentuk CSS, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Lumen Craft 67 iOS Lumen Craft 67 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Lumen Craft 67 Screen", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Overlay yang BUKAN konten layar, tidak dibangun: pill putih "See similar" Mobbin yang menutupi tepi bawah ponsel di beberapa tampilan, indikator pause video Mobbin (dua bar vertikal putih kecil) yang muncul di atas tengah ponsel — di atas paruh pada frame hijau dan di atas wordmark "Lumen Craft 67" pada frame terang — saat video diputar/di-hover, dan kursor mouse yang terlihat di beberapa screenshot.
- Terminal: halaman Mobbin terdownload (540.523 byte) — CSS-nya milik Mobbin, bukan layar Lumen Craft 67, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar. HTML mentah halaman Mobbin: 3 `<img>`, 1 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Durasi loop persis tidak diukur sampai ke detik; perubahan hijau-ke-terang dan kembali ke hijau diamati selama kira-kira 6 detik dan sekitar 8 detik lagi — ditulis sebagai perkiraan di §8A, bukan klaim terukur.
- Tidak ada navigation bar, tombol kembali, tombol tutup, tautan skip, pencarian, pengaturan, pemilih bahasa, titik progres, spinner loading, badge App Store, harga, teks legal atau privasi, foto, keyboard, tab bar, atau tombol tambahan di layar. Di Keadaan A tidak ada tagline dan tidak ada tombol "GET STARTED" / "I ALREADY HAVE AN ACCOUNT"; di Keadaan B tidak ada burung hantu kedua atau wordmark kedua.
