# Spesifikasi — Civic Academy Digital iOS Schedule (batch 272, #1359, Mobbin)

- Mobbin: https://civicacademydigital.example
- Judul halaman Mobbin: "Civic Academy Digital iOS Schedule Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone tegak dan tinggi dengan sudut atas sangat membulat, di tengah di atas kartu Mobbin putih. Konten layar adalah bottom-sheet / modal putih di atas halaman di bawah yang sebagian besar tersembunyi.

## §2 Header & footer
- Status bar (atas, di atas pita hitam solid): teks putih rata kiri "9:41"; ikon putih rata kanan — bar sinyal seluler, kipas Wi-Fi, dan outline baterai horizontal (tampak hampir penuh). Tidak ada Dynamic Island dan tidak ada cut-out notch yang terlihat di dalam pita hitam ini; pita adalah strip hitam polos di seluruh lebar ponsel, dengan waktu dan ikon putih di atasnya.
- Tepat di bawah pita hitam: strip horizontal abu-abu muda sangat tipis terlihat di seluruh lebar — tepi atas layar di bawah yang mengintip dari belakang sheet putih. Tidak ada bagian lain dari layar di bawah yang terlihat.
- Home indicator, di paling bawah tengah ponsel: bar horizontal hitam pendek dan tebal.

## §3 Hero & bagian layar
- Sheet utama (latar putih, sudut atas membulat, menempati hampir seluruh ponsel di bawah status bar):
  - Baris header, dekat atas sheet: panah hitam menunjuk ke kiri "←" (chevron kembali) di ujung kiri, dan teks heading hitam tebal di tengah "Choose a date". Heading adalah teks terbesar dan paling tebal di layar.
  - Baris navigasi bulan, di bawah heading dengan ruang putih yang lapang: chevron kiri abu-abu muda pucat "<" di ujung kiri (tampak redup/seperti disabled secara visual), teks hitam berat sedang di tengah "August 2026", dan chevron kanan hitam solid ">" di ujung kanan.
  - Baris header hari dalam seminggu, di bawah bulan: tujuh huruf tunggal dalam huruf abu-abu gelap/hitam kecil, berjarak merata dalam tujuh kolom: "S M T W T F S" (Minggu sampai Sabtu).
  - Grid kalender, tujuh kolom, enam baris, angka kecil, kiri-ke-kanan, atas-ke-bawah. Tanggal 1–26 dalam abu-abu muda pucat; 27 dalam abu-abu di dalam outline lingkaran abu-abu muda tipis; 28, 30, dan 31 dalam hitam tebal; 29 adalah teks putih di atas lingkaran terisi hitam solid (tanggal terpilih). Tata letak persis:
    - Baris 1: (enam sel kosong) "1" (di bawah S, Sabtu)
    - Baris 2: "2 3 4 5 6 7 8"
    - Baris 3: "9 10 11 12 13 14 15"
    - Baris 4: "16 17 18 19 20 21 22"
    - Baris 5: "23 24 25 26 27 28 29" — 27 dilingkari outline, 29 dalam lingkaran hitam solid
    - Baris 6: "30 31" (hanya dua sel, di kiri)
  - Kotak info, di bawah kalender: kotak persegi panjang membulat abu-abu muda yang membentang hampir seluruh lebar sheet, dengan ikon jam hitam kecil (lingkaran dengan jarum jam) di kirinya. Teksnya, dalam huruf hitam kecil di dua baris, berbunyi persis: "Scheduled gift cards will be sent out in the morning at 9:00 AM GMT-7" — dengan "9:00 AM GMT-7" tebal.
  - Garis pembagi horizontal abu-abu muda tipis di seluruh lebar sheet, di bawah kotak info, memisahkan area kalender dari area aksi.
  - Tombol utama, di bawah pembagi, membentang hampir seluruh lebar sheet: tombol merah terang / merah-oranye, sepenuhnya membulat (berbentuk pill) dengan teks putih tebal di tengah "Update".
  - Aksi teks sekunder, di bawah "Update", di tengah: teks hitam "Cancel" dalam berat biasa yang lebih kecil.
- Warna: status bar hitam; latar sheet dan kalender putih; tanggal kalender abu-abu pucat (1–26) dan hitam (28, 30, 31); tanggal terpilih 29 putih-di-atas-hitam; kotak info abu-abu muda pucat dengan teks/ikon hitam; tombol "Update" merah terang dengan teks putih; "Cancel" teks hitam di atas putih.
- Tidak ada ilustrasi, foto, gambar produk, logo Civic Academy Digital, kolom pencarian, atau grafik lain yang terlihat di dalam layar ponsel — layar adalah sheet kalender putih polos.
- Catatan: panah mouse-pointer hitam kecil yang terlihat di atas kolom "W" di screenshot halaman adalah kursor browser, bukan bagian layar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Choose a date" (satu H1 — heading terbesar dan paling tebal di layar).
- "August 2026".
- "S" "M" "T" "W" "T" "F" "S".
- "1" "2" "3" "4" "5" "6" "7" "8" "9" "10" "11" "12" "13" "14" "15" "16" "17" "18" "19" "20" "21" "22" "23" "24" "25" "26" "27" "28" "29" "30" "31".
- "Scheduled gift cards will be sent out in the morning at 9:00 AM GMT-7".
- "Update", "Cancel".

## §5 Formulir
- Tidak ada kolom input. Kalender tanggal + tombol "Update" / "Cancel" adalah aksi layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" di pita hitam (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header sheet "Choose a date" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Navigasi bulan "August 2026" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Header hari + grid kalender (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kotak info "Scheduled gift cards…" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Update" + "Cancel" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan tombol dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Civic Academy Digital iOS Schedule Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Schedule", "Scheduling", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (501.792 byte) — CSS-nya milik Mobbin, bukan layar Civic Academy Digital, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- "9:00 AM GMT-7" di kotak info adalah teks info, BUKAN durasi terukur — tidak dihitung sebagai durasi terisi.
- Tidak ada tab/navigation bar bawah, logo atau wordmark Civic Academy Digital, search bar, keranjang, harga, alamat, konten restoran/makanan, ikon profil/pengaturan, toggle, checkbox, kolom input, atau keyboard, dan tidak ada tombol lain selain panah kembali, chevron bulan, "Update", dan "Cancel".
- Home indicator ada di gambar sumber, tetapi berada di bawah lipatan di viewport halaman awal — itu cut-off viewport halaman, bukan crop di file sumber. "Cancel" pada posisi scroll awal sebagian ditutupi pill mengambang Mobbin "See similar" — efek overlay halaman, bukan crop di file sumber.
- Layar Civic Academy Digital di bawah di belakang sheet putih hampir seluruhnya tersembunyi — hanya strip abu-abu muda tipis di atas yang terlihat — jadi tidak ada yang bisa dikatakan tentang apa yang ada di balik sheet.
