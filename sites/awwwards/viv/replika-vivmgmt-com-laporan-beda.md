# LAPORAN PERBEDAAN — Replika vs Situs Asli: Studio Vesper North (studiovespernorth.example)
# URL: https://studiovespernorth.example
# JENIS SITUS: Company profile / situs agensi (agensi fotografer & produksi foto komersial, New York)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 7 (3 Terverifikasi, 8 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/12-viv/vivmgmt-com/) terhadap dokumen spesifikasi Fase 2
# (replika-vivmgmt-com-spesifikasi.md), yang bersumber hanya pada research file Awwwards batch 3
# bagian Studio Vesper North dan file Fase 0 batch 3 bagian Studio Vesper North. Termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), artists.html (indeks Artists), artist-aurelio-tovar.html (satu halaman artis), about.html (About) — semua self-contained, inline CSS.
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Artist management + production.", "Studio Vesper North is an artist management and production company.",
  keenam item News termasuk "DELIA MORROW & AURELIO TOVAR X KEYLINE" dengan X kapital,
  "All News", keempat baris manifesto, kesembilan nama artis, "+ Artists", "Production +",
  judul halaman "Photographer Agency & Commercial Photo Production — Studio Vesper North",
  "© 2026 Studio Vesper North, All Rights Reserved." (sebagai entitas &copy;), "hello@studiovespernorth.example").
  Ejaan "x" kecil vs "X" kapital pada item News dipertahankan persis seperti observasi.
- Yang paling merusak kemiripan: semua foto asli diganti panel gradien stand-in (foto berhak
  cipta, tidak bisa disalin mentah), dan semua sub-page (Artists/News/About/Production/halaman
  artis) TIDAK dibuka saat observasi — isinya tidak terverifikasi, jadi halaman replika di
  luar homepage hanya berisi apa yang terverifikasi + penanda "[Content not verified]".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Kolase 5 foto asli berwarna penuh: wanita pirang bertop hitam; perenang berbaju renang biru di bawah air; tangan memegang daisy putih di rambut cokelat; gumpalan krim putih di lilac/peach; tanaman hijau di beige | Kelima foto diganti panel gradien CSS (siluet/warna sesuai deskripsi) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Artists (indeks) | Seluruh halaman | Halaman /artists yang sebenarnya (layout dan isi tidak tercatat) | Hanya 9 nama artis dari section Artists homepage + penanda "[Layout not verified …]" | Observasi ulang halaman /artists dan bangun layout + isinya persis; jangan mengarang | High |
| 3 | Artist individual | Seluruh halaman | Halaman /artist/aurelio-tovar yang sebenarnya (isi tidak tercatat) | Hanya nama "Aurelio Tovar" + panel stand-in + penanda "[Content not verified …]" | Observasi ulang halaman artis dan isi dengan bio/portofolio verbatim; jangan mengarang | High |
| 4 | About | Seluruh halaman | Halaman /about yang sebenarnya (isi tidak tercatat) | Hanya kalimat "Studio Vesper North is an artist management and production company." + penanda "[Content not verified …]" | Observasi ulang halaman /about dan isi dengan teks verbatim; jangan mengarang | High |
| 5 | Semua halaman | Navigasi | Href "All" (top bar + footer) dan fungsi "+" pada "+ Artists" / "Production +" (filter/sidebar?) | "All" diarahkan ke artists.html; "Production +" memakai href "#" (tautan mati); "+ Artists" memakai href artists.html | Verifikasi href "All" dan perilaku "+" di situs asli, lalu samakan; hapus asumsi tautan | Medium |
| 6 | Semua halaman | Footer — Linkline / Photogram / Legal | Tautan Linkline, Photogram, dan Legal ada di footer (URL tidak tercatat) | Ketiganya memakai href "#" (tautan mati); email Contact memakai mailto:hello@studiovespernorth.example (terverifikasi dari Fase 0) | Verifikasi URL Linkline, Photogram, dan Legal di situs asli, lalu isi href-nya | Medium |
| 7 | Homepage | Hero — swipe | Awwwards menyebut elemen "Home photo swipe"; dalam sesi live hero tampil sebagai kolase statis, tidak ada swipe yang diuji | Kolase statis, tanpa interaksi swipe | Verifikasi live apakah hero bisa di-swipe dan bagaimana animasinya; bila ya, bangun swipe-nya; bila tidak, kolase statis sudah benar | Medium |
| 8 | Homepage | Hero — 3 gambar pending | Tiga gambar hero masih "pending" (loading belum selesai) saat sampling | Kelima panel stand-in tampil sekaligus, tanpa state loading | Tidak ada perbaikan dari data yang ada — isi ketiga gambar yang pending tidak terverifikasi; observasi ulang sampai semua gambar termuat | Medium |
| 9 | Homepage | News | Daftar 6 berita + "All News"; tanggal, gambar, ringkasan, dan tujuan tiap tautan berita tidak tercatat | Item berita memakai href "#" (tautan mati); "All News" memakai href "#" | Observasi ulang halaman /news dan tiap post berita; isi href dan detail tiap item | Medium |
| 10 | Semua halaman | Tipografi | Wordmark "Studio Vesper North" sans-serif raksasa (i bertitik bulat, V bersudut tajam); sans-serif kecil polos untuk nav/label/body; tidak ada nama font yang dipublikasikan | Font sistem (neo-grotesque sans/sans-serif) sebagai pendekatan; wordmark font-weight 700 | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna & layout | Latar putih, teks hitam; palet Awwwards #000000 / #ffffff; padding, jarak antar-section, radius, dan bayangan tidak tercatat | Replika memakai #FFFFFF/#000000, padding 24px, section 72px — angka-angka ini PENDEKATAN, bukan hasil observasi | Amati nilai layout persis (padding, jarak, radius) di situs asli dan samakan; jangan klaim angka pendekatan sebagai nilai asli | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak terverifikasi (ukuran viewport observasi tidak tercatat) | Replika punya fallback responsif dasar (media query 700px: hero menumpuk, kolase 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |
| 13 | Semua halaman | Interaksi | "Filter", "Sidebar", "Artist Nav" hanya tersirat dari daftar elemen Awwwards; tidak ada interaksi filter/sidebar yang terverifikasi live | Replika tidak membangun filter/sidebar (sesuai aturan: jangan mengarang perilaku) | Verifikasi live apakah filter/sidebar/artist-nav ada dan cara kerjanya; bangun hanya bila terverifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: "+ Artists" kiri, "News / About / All" tengah-kanan, "Production +" kanan, satu baris.
- Hero: wordmark raksasa "Studio Vesper North" tengah, baris "Artist management + production." di kanannya, tanpa tombol CTA.
- Intro line: "Studio Vesper North is an artist management and production company." verbatim.
- News: heading "News", keenam item verbatim dalam urutan yang sama (termasuk "x" kecil vs "X" kapital pada item kelima), link "All News".
- Manifesto: keempat baris verbatim dalam urutan yang sama.
- Artists: heading "Artists", kesembilan nama verbatim dalam urutan yang sama; nama hero (Jonah Merrow, Bea Stillwell, Cora Haskell, Delia Morrow, Edwin Tam) tampil di area hero.
- Footer: tautan "Explore / Production / News / About / All / Connect / Contact / Linkline / Photogram", email hello@studiovespernorth.example, dan "© 2026 Studio Vesper North, All Rights Reserved."
- Judul halaman: "Photographer Agency & Commercial Photo Production — Studio Vesper North".
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, alamat, form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, atau halaman Contact mandiri. Tidak ada loader yang dikarang (tidak ada catatan loader dalam observasi).

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 12, 13 (isi sub-page, href "All" dan perilaku "+", URL sosial/Legal, perilaku swipe hero, detail berita, layout tablet/mobile, filter/sidebar).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live (harga/stok/feed) di situs ini; konten diperbarui hanya saat ada artis/berita baru.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Sub-page yang tidak dibuka saat observasi dibangun hanya dari apa yang terverifikasi, dengan penanda "[Content not verified]" / "[Layout not verified]" di halaman itu — bukan karangan.
