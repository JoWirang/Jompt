# LAPORAN PERBEDAAN — Replika vs Situs Asli: Aurelia Lab One
# URL: https://aurelialabone.example
# JENIS SITUS: Portfolio (desainer interaktif / front-end developer)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 13 (7 gerakan terverifikasi, 5 belum teramati; klaim galeri WebGL hover/drag TIDAK terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/07--/aurelialabone-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-aurelialabone-com-spesifikasi.md) dan berkas observasi
# (godly-research-2026-11-22.md bagian 7 + godly-fase-0-batch1-2026-11-22.md bagian 07),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# CATATAN KHUSUS SITUS INI: dalam sesi observasi, gambar/list proyek TIDAK PERNAH
# menjadi terlihat secara visual — layer canvas menutupi konten — sehingga replika
# ini meniru dari struktur code yang tercatat, bukan dari tampilan visual yang teramati.

## Ringkasan
- File replika: index.html (homepage, 9.052 byte), about.html, shop.html, playground.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Aurelia Lab One", "ABOUT", "SHOP", "PLAYGROUND", "CONTACT", "OPEN PROJECT",
  "ORD", "PIERRE MAREL", "LUCKY LEAVES", "REVONNE", "NICOLAS BRUN", "KVSR",
  "JEAN SOMCHAI", "JESS HARLOW", "SERVICES CONTENU", "MARTIN LORIN", ".GRAIN",
  "RUE SAINT AMEL", "Retour à l'accueil", "hello@aurelialabone.example", "LIST", "SLIDER").
- Yang paling merusak kemiripan: TIDAK SATU PUN gambar proyek yang pernah terlihat
  dalam sesi observasi, sehingga seluruh isi visual galeri (gambar 12 proyek) tidak
  diketahui — replika memakai placeholder gradien; dan isi halaman About, Shop,
  Playground sama sekali tidak tercatat, sehingga ketiga halaman itu hanya berisi
  chrome navigasi + penanda "not recorded".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | LIST SLIDER — gambar proyek | Galeri berbasis WebGL/canvas yang menampilkan imagery saat hover/drag; gambar tiap proyek ada di halaman | 12 placeholder gradien abu-abu (muted) dengan nama proyek di atasnya — gambar asli TIDAK PERNAH terlihat dalam sesi observasi, jadi isinya tidak diketahui | Observasi ulang dengan browser yang bisa menembus layer canvas (atau tunggu hover/drag berhasil menampilkan gambar), catat isi tiap gambar, lalu ganti placeholder dengan deskripsi/pengganti yang sesuai. Jangan mengarang gambar | Critical |
| 2 | About / Shop / Playground | Seluruh isi halaman | Halaman About, Shop, Playground ada (di navigasi) dengan isi masing-masing | Hanya chrome navigasi yang sama + penanda "[About/Shop/Playground page content was not recorded in observation — not invented.]" — isi halaman kosong | Observasi ulang ketiga halaman, catat teks dan komponen verbatim, lalu isi halaman | Critical |
| 3 | Homepage | LIST SLIDER — tampilan LIST vs SLIDER | Daftar 12 proyek dengan toggle LIST/SLIDER; perbedaan visual keduanya tidak terverifikasi (daftar tidak pernah terlihat) | Tampilan LIST: daftar vertikal bernomor; tampilan SLIDER: satu proyek per tampilan dengan placeholder gradien. Perbedaan ini adalah PENDEKATAN, bukan hasil observasi | Observasi ulang sampai daftar terlihat di kedua mode, lalu samakan layout persisnya | High |
| 4 | Homepage | Item proyek + OPEN PROJECT | Item list masing-masing bisa diklik; kontrol "OPEN PROJECT" ada; tujuan klik TIDAK TERVERIFIKASI (klik ditolak layer canvas) | Klik item list atau OPEN PROJECT hanya menampilkan proyek terpilih di tampilan SLIDER — tidak menavigasi ke mana pun (URL proyek tidak tercatat) | Verifikasi tujuan klik (URL halaman proyek) di situs asli, lalu samakan navigasinya | High |
| 5 | Semua halaman | Picturegram / Streamly | Tautan eksternal Picturegram dan Streamly ada di situs | Ditampilkan kiri-bawah sebagai tautan href="#" (non-navigasi) — URL dan posisi TIDAK TERCATAT | Verifikasi URL dan posisi persis kedua tautan, lalu perbaiki href dan posisinya | High |
| 6 | Semua halaman | CONTACT | "CONTACT" di kanan-bawah; email hello@aurelialabone.example tercatat | CONTACT dibuat tautan mailto:hello@aurelialabone.example — apakah aslinya mailto atau tautan ke halaman kontak TIDAK TERCATAT | Verifikasi perilaku klik CONTACT di situs asli; bila bukan mailto, samakan | Medium |
| 7 | Homepage | Kotak tengah | Kotak outline hitam kecil di tengah (custom cursor / loading marker) — sifat persisnya tidak terverifikasi | Kotak outline hitam kecil tetap di tengah + kotak outline kecil yang mengikuti kursor mouse (custom cursor) | Verifikasi apakah kotak itu kursor yang mengikuti mouse, penanda loading, atau keduanya; samakan perilakunya | Medium |
| 8 | Semua halaman | Tipografi | Serif/small-caps kecil untuk "Aurelia Lab One" dan navigasi; nama dan berat font tidak dipublikasikan | Serif sistem (Georgia/Times) dengan font-variant:small-caps sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Semua halaman | Warna | Halaman putih stark, teks hitam; hex adalah perkiraan visual | Replika memakai #FFFFFF / #000000 sesuai spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 10 | Homepage | Casing nama proyek | Research menulis huruf kapital semua; Fase 0 menulis Title Case — casing tampilan live BELUM TERVERIFIKASI | Replika memakai huruf kapital semua mengikuti catatan research ("PIERRE MAREL", dst.) | Verifikasi casing persis di situs live; bila Title Case, ubah semua nama proyek | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya layout fluid dasar (lebar slider max 86vw) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: "Aurelia Lab One" kecil serif/small-caps kiri-atas (logo home, label "Retour à l'accueil"), tautan "ABOUT" / "SHOP" / "PLAYGROUND" small-caps serif kanan-atas, label Prancis "Accéder à Shop/playground" pada SHOP/PLAYGROUND.
- "CONTACT" kanan-bawah; email "hello@aurelialabone.example" tercatat.
- Halaman putih stark, hampir tidak ada yang terlihat — sesuai tampilan live dan preview Godly.
- LIST SLIDER: 12 proyek bernomor 01–12 dengan nama verbatim lengkap, toggle LIST/SLIDER, kontrol "OPEN PROJECT".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga, video player, audio, peta, embed, pemilih bahasa, toggle gelap/terang, footer, atau tombol "back to top".

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 10 (gambar proyek, isi About/Shop/Playground, perbedaan LIST vs SLIDER, tujuan klik item dan OPEN PROJECT, URL/posisi Picturegram dan Streamly, perilaku CONTACT, sifat kotak tengah, casing nama proyek).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live yang tercatat di situs ini.
- Gambar proyek berhak cipta tidak disalin mentah — dan dalam hal ini gambar bahkan tidak pernah terlihat dalam sesi observasi — replika memakai placeholder gradien dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Perbandingan berdampingan live TIDAK dilakukan di pass ini (item 12).
