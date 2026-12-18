# Spesifikasi — Meridian Studio 27 iOS Date & Time (batch 265, #1323, Mobbin)

- Mobbin: https://meridianstudio27.example
- Judul halaman Mobbin: "Meridian Studio 27 iOS Date & Time Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar layar putih di seluruhnya. Status bar di atas, baris header dengan chevron kembali dan heading "Subscription details" di tengah, baris profil, blok detail lima pasang label/nilai, paragraf otorisasi Meta, tombol biru "Cancel subscription", tautan biru "Visit help center", lalu hamparan besar ruang putih kosong sampai tepi bawah gambar ponsel yang membulat (kira-kira sepertiga bawah sampai setengah layar kosong). Pembagi horizontal abu-abu sangat muda yang tipis memisahkan header, baris profil, blok detail, dan blok paragraf.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): "9:41" hitam tebal di kiri atas; di kanan atas, ikon sinyal seluler (empat bar naik), ikon kipas Wi-Fi, dan ikon baterai berbentuk pill horizontal, terisi hitam (tampak penuh/hampir penuh). Tidak ada notch atau potongan Dynamic Island yang terlihat — tepi atas adalah sudut membulat yang bersih dan baris status bar berada di bawahnya, tanpa putus.
- Tidak ada header aplikasi lain, tidak ada footer aplikasi, tidak ada tab bar, tidak ada home indicator.

## §3 Hero & bagian layar
- Baris profil (di bawah pembagi): foto profil lingkaran di kiri — orang berambut gelap yang ditarik ke belakang, memakai atasan hitam, tangan kanan bersandar di pipi/dagu, dengan latar abu-abu muda di dalam lingkaran (dibangun sebagai panel warna CSS). Di kanannya, dua baris teks: "agnezmo\s subscription" — tanda di antara "agnezmo" dan "s" secara visual terbaca sebagai goresan tipis seperti backslash, bukan apostrof yang ditampilkan dengan jelas; kemungkinan besar itu adalah possessive "agnezmo's", tetapi glyph sebagaimana ditampilkan tampak seperti "\" (dibangun dengan entitas HTML `&#92;`, bukan backslash literal); dan "Recurring monthly payment" dengan teks abu-abu lebih kecil.
- Blok detail (label dengan teks abu-abu kecil, nilai dengan teks hitam tepat di bawahnya, rata kiri, satu pasang per baris, berurutan): "Status" / "Free trial"; "Date subscribed" / "December 22, 2025"; "Renewal price" / "$9.99/month"; "Next payment due" / "January 5, 2026"; "Payment method" / "In-app purchase".
- Paragraf (teks abu-abu kecil, rata kiri, membungkus sekitar lima baris): "You have authorized Meta to charge you on a recurring basis, and the terms of each payment are governed by our Payments Terms. You can cancel and modify your subscription up to 24 hours before the next payment date." — "Payments Terms" di dalam paragraf itu adalah tautan inline biru; sisa paragraf abu-abu.
- Tombol: tombol persegi panjang membulat biru terang solid lebar penuh dengan teks putih di tengah: "Cancel subscription". Di bawah tombol: tautan teks biru di tengah: "Visit help center".
- Warna: latar putih; teks hitam atau abu-abu; tautan biru; satu tombol biru solid.
- Tidak ada tombol kedua, toggle, checkbox, kolom input, atau pemilih tanggal/waktu — meskipun label Mobbin "Date & Time", layar itu sendiri tidak berisi kalender, jam, atau kontrol date-picker, hanya tanggal yang ditulis sebagai teks.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Subscription details" (satu H1 — heading di tengah baris header).
- Baris profil: "agnezmo\s subscription", "Recurring monthly payment".
- Blok detail: "Status", "Free trial", "Date subscribed", "December 22, 2025", "Renewal price", "$9.99/month", "Next payment due", "January 5, 2026", "Payment method", "In-app purchase".
- Paragraf: "You have authorized Meta to charge you on a recurring basis, and the terms of each payment are governed by our Payments Terms. You can cancel and modify your subscription up to 24 hours before the next payment date."
- Tombol dan tautan: "Cancel subscription", "Visit help center".

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Renewal price: "$9.99/month".
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Subscription details" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris profil "agnezmo\s subscription" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Blok detail 5 pasang label/nilai (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Paragraf otorisasi Meta (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Cancel subscription" / tautan "Visit help center" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Renewal price "$9.99/month" (nilai yang ditampilkan di layar).
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 27 iOS Date & Time Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Date & Time", "Canceling Subscription", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (546.059 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 27, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Pemisah "agnezmo\s": glyph di gambar sumber ambigu — tampak seperti backslash, kemungkinan besar possessive "agnezmo's". Dibangun dengan entitas HTML `&#92;` (bukan backslash literal, mengikuti preseden b234). Bentuk pastinya menunggu Moy.
- Tidak ada date-picker, kalender, atau jam di layar meskipun tag Mobbin "Date & Time" — hanya tanggal sebagai teks.
- Tidak ada Dynamic Island, notch, atau potongan kamera; tidak ada nama operator, tidak ada ikon lokasi/VPN/Bluetooth, tidak ada lencana notifikasi.
- Tidak ada yang terpotong atau tidak terbaca di gambar sumber itu sendiri. Satu-satunya penutup berasal dari halaman Mobbin, bukan file sumber: pill mengambang "See similar" menumpangi area putih bawah, dan overlay peredupan scroll Mobbin mengabu-abukan gambar saat scroll.
