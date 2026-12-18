# Laporan Beda — Cinder Press Works (gabungan No. 907)

Perbandingan antara situs asli (laporan inspeksi batch 142) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Nama + ilustrasi | "Cinder Press Works" tebal di kiri atas; ilustrasi isometrik besar: sofa dan kursi modular, pohon palem dan tanaman kecil di atas tanah abu-abu pucat; bubble putih "Drag me!" | Dibangun apa adanya (ilustrasi sebagai potongan sofa/kursi + palem yang bisa di-drag) | Tidak |
| 2 | Homepage | Perkenalan | "Hi, I'm a design engineer bringing digital products to life at wild. … master's degree in architecture from Princeton University." (lengkap) | Dibangun verbatim | Tidak |
| 3 | Homepage | "Selected Projects" | "MoMA R&D — 2025 — Role: Designer & Developer" + deskripsi MoMA / "Modelgram — 2024 — Role: Design & Development" + "The easiest way to share your 3D models online." / "Halfday Iced Tea — 2024 — Role: Design & Development" + deskripsi / "Office Party — 2021 — Role: Designer & Developer" / "Housemate — 2023 — Role: Designer & Developer" | Dibangun verbatim | Tidak |
| 4 | Homepage | Video kartu MoMA | Menampilkan "Unable to play media"; tidak ada pemutaran yang teramati | Dibangun sebagai area video statis dengan teks "Unable to play media" | Tidak — §8A r5 BELUM |
| 5 | Homepage | Preview mengambang | Jendela preview mengambang mengikuti kursor dan mengganti konten per proyek — MoMA, lalu Modelgram; latar kartu berubah biru-abu pucat | JS ASLI: preview mengikuti posisi kursor apa adanya (tanpa lerp), konten per proyek dari judul + deskripsi teramati | Tidak — §8A r2 Terverifikasi, durasi "tidak tercatat" |
| 6 | Homepage | Drag sofa | Potongan sofa di-drag, susunan berubah, bubble jadi "Click to rotate me!", pill "Reset"/"Save" muncul di kanan bawah ilustrasi | JS ASLI: drag via pointer, tap = rotate, bubble berubah, pill "Reset"/"Save" muncul; "Reset" mengembalikan susunan awal | Tidak — §8A r3 Terverifikasi, durasi "tidak tercatat" |
| 7 | Homepage | Susunan setelah reload | Susunan kembali ke awal setelah reload; "Drag me!" kembali, "Reset"/"Save" hilang | Build memakai state awal + §11 (tidak ada persistensi) | Tidak — §11 |
| 8 | Homepage | Hover "wild" | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 9 | Homepage | Footer | "Get in touch" / "Say hello — hello@cinderpressworks.example" + pill "Copy", "Linkedin", "Instagram", "Cinder Press Works © 2026" | Dibangun apa adanya | Tidak |
| 10 | Halaman kedua (eksternal) | MoMA R&D | "MoMA R&D", "Salon 94: The Future Is Not What It Used to Be", "Salon 56: A Radical Act of Optimism", "Salon 57: In Practice" + panel cookie kanan bawah | TIDAK dibangun — hanya didokumentasikan (§9); teks panel cookie hanya dicatat di §12 | Tidak — halaman eksternal |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua eksternal MoMA — hanya didokumentasikan (§9), TIDAK dibangun.
- Panel cookie di halaman MoMA ("We use cookies" / "Accept all" / "Reject all" / "Manage preferences") — teks hanya dicatat di §12, tidak dibangun sebagai banner, tidak ada yang diklik.
- Video MoMA — tag `autoPlay`/`muted`/`loop` ada di kode tapi teramati "Unable to play media" — dibangun sebagai area statis + §11.
- Konten preview proyek selain MoMA dan Modelgram tidak tertangkap di screenshot — build menampilkan judul + deskripsi proyek yang teramati verbatim untuk tiap kartu, tidak mengarang isi preview lain.
- Susunan sofa setelah reload kembali ke awal — build memakai state awal, tanpa persistensi (§11).
- Efek tombol "Save" — tidak teramati; tombol tampil apa adanya.
- Preview mengambang tampil/hilang memakai spring default react-spring tanpa nilai ms di kode — build memakai tampil/hilang langsung; durasi "tidak tercatat".
