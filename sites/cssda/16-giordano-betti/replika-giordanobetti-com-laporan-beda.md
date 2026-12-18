# LAPORAN PERBEDAAN — Replika vs Situs Asli: Henrik Solberg Prime
# URL: https://henriksolbergprime.example
# JENIS SITUS: Portfolio (sinematografer independen)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 29 (10 Terverifikasi, 4 BELUM TERAMATI, 1 TIDAK terverifikasi — klaim loader tanpa teks/persen dibantah; preloader, scroll-snapped, hero hitam, hover, dan modal Contact kini terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/16-henrik-solberg/henrik-solberg/) terhadap
# dokumen spesifikasi Fase 2 (replika-henrik-solberg-spesifikasi.md) dan berkas
# observasi (cssda-research-2-2026-11-22.md §6 dan cssda-fase-0-batch2-2026-11-22.md §16),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage/daftar Works, 9,4 KB), about.html (penanda, 3,1 KB), works/jupiter.html (satu halaman proyek, 4,1 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Henrik Solberg Prime", "Independent Cinematographer", "JUPITER",
  "PARLAMI D'AMORE MARIU", "VAVAKO X STRIDEWEAR SS25", "60 YEARS OF VALDORRA", "NOOB",
  "An independent cinematographer and director of photography based in the Valmora hills but available worldwide",
  "Music video / Ensemble Aurelia", "03' 47'' 2026",
  "Cinematographer / 1AC / Colorist", "Music video / Lucio Ferraz",
  "1AC / Drone pilot", "Documentary / Valdorra", "Music video / Nira",
  "Livestream director", "Works", "About", "Contact").
- Yang paling merusak kemiripan: latar film/video full-screen tidak tampil live di
  situs asli dan diganti panel hitam/stand-in gradien gelap; halaman About dan panel
  Contact tidak terverifikasi isinya sehingga hanya berupa penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Viewer Works — latar tiap proyek | Film still / video full-bleed di belakang judul putih (tampilan yang dimaksud; hanya dibuktikan Design Gallery capture: hutan gelap, interior hangat) | Panel hitam / stand-in gradien gelap (#050505 → #000 → #0a0a0a); tanpa gambar atau video apa pun | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — film still berhak cipta tidak bisa disalin mentah, dan latarnya bahkan tidak tampil live untuk diamati. Perbaikan terbaik: ganti stand-in dengan film still pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | About (/about) | Seluruh halaman | Isi tidak diketahui (halaman tidak dibuka saat observasi) | Hanya penanda "[About page content not verified …]" — tanpa judul, teks, atau gambar | Observasi ulang halaman /about dan bangun isinya verbatim dari catatan itu | High |
| 3 | Semua halaman | Header — panel Contact | Tombol "Contact" membuka panel (isi panel tidak diketahui; tidak dibuka saat observasi) | Tombol membuka panel berisi penanda "[Contact panel content not verified …]" + tombol "Close" (tombol "Close" adalah tambahan replika — teks penutup panel tidak tercatat) | Observasi ulang panel Contact: catat isi, posisi, dan cara menutupnya; ganti penanda dengan isi asli dan hapus tombol "Close" bila aslinya tidak ada | High |
| 4 | Homepage | Viewer Works — peran per proyek | Peran tercatat hanya untuk JUPITER ("Cinematographer / 1AC / Colorist") dan PARLAMI D'AMORE MARIU ("1AC / Drone pilot") | Baris peran hanya tampil di layar JUPITER dan PARLAMI D'AMORE MARIU; layar VAVAKO X STRIDEWEAR SS25, 60 YEARS OF VALDORRA, dan NOOB tanpa baris peran | Observasi ulang ketiga proyek itu dan catat baris perannya; tambahkan bila ada. Jangan mengarang peran | Medium |
| 5 | Homepage | Ticker peran | Ticker berisi 9 peran; posisi di halaman, pemisah antar peran, dan perilaku animasi tidak tercatat | Ticker ditempatkan sebagai strip di bawah layar proyek terakhir, pemisah " " antar peran, animasi marquee 30 detik linear | Observasi ulang posisi dan perilaku ticker yang sebenarnya; samakan penempatan dan animasinya; hapus asumsi ini | Medium |
| 6 | Homepage | Loader | Hitam dengan titik putih kecil dan garis tipis; jumlah titik, posisi persis, dan durasi tidak tercatat | Loader hitam dengan 3 titik putih berdenyut + garis tipis 120 px, hilang 600 ms setelah load | Observasi ulang loader (reload 2x, amati frame pertama): catat jumlah/posisi titik dan durasi; samakan | Medium |
| 7 | Homepage | Halaman detail proyek (selain JUPITER) | Tiap proyek menaut ke halaman detailnya (mis. /works/jupiter) | Hanya works/jupiter.html yang dibangun; tautan VAVAKO X STRIDEWEAR SS25, PARLAMI D'AMORE MARIU, 60 YEARS OF VALDORRA, dan NOOB mengarah ke file works/*.html yang belum ada | Bangun keempat halaman detail proyek dari observasi live tiap halaman; jangan mengarang isinya | Medium |
| 8 | Homepage | Viewer Works — urutan proyek | Urutan teks halaman (Fase 1, otoritatif): JUPITER, VAVAKO X STRIDEWEAR SS25, PARLAMI D'AMORE MARIU, 60 YEARS OF VALDORRA, NOOB | Urutan yang sama dengan Fase 1 | KONFLIK CATATAN: Fase 0 menyebut urutan "JUPITER, PALE BLUE EYES, ELEANOR, TELL ME, VESTA". Perlu dicek ulang di situs asli mana urutan yang benar saat ini; bila Fase 0 yang benar, urutan replika harus diubah | Medium |
| 9 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤640 px: padding dan ukuran judul mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Semua halaman | Tipografi | Serif besar elegan kontras tinggi + sans kecil ringan; tidak ada nama font yang dipublikasikan | Font sistem (serif/"serif" untuk serif; neo-grotesque sans/sans-serif untuk sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna | Hex adalah perkiraan visual dari pengamatan | Replika memakai hex perkiraan yang sama dari spesifikasi (#000, #fff, #8a8a8a) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: latar hitam, titik putih kecil, garis tipis; tanpa teks, persen, atau progress bar yang tercatat.
- Header: wordmark "Henrik Solberg Prime" serif + subtitle "Independent Cinematographer" serif italic kecil kiri atas; "Works", "About", "Contact" kanan atas; "Contact" berupa tombol yang membuka panel (tanpa URL).
- Viewer Works: satu proyek full-screen per tampilan; judul serif besar kiri bawah; baris tipe/klien di bawah judul; durasi dan tahun kanan bawah; baris peran di atas judul (untuk dua proyek yang perannya tercatat).
- Model interaksi: SCROLL-DRIVEN — proyek berganti saat scroll (scroll-snap, satu layar per proyek), BUKAN carousel yang diklik; tidak ada panah, dot, atau kontrol klik.
- Garis progress vertikal: garis tipis di tepi kiri yang terisi mengikuti progress scroll.
- Paragraf intro verbatim di kiri bawah tampilan pertama: "An independent cinematographer and director of photography based in the Valmora hills but available worldwide".
- Kelima proyek dengan teks verbatim lengkap: judul, tipe/klien, durasi, dan tahun ("JUPITER — Music video / Ensemble Aurelia — 03' 47'' 2026", "VAVAKO X STRIDEWEAR SS25 — Livestream — 00' 59'' 2024", "PARLAMI D'AMORE MARIU — Music video / Lucio Ferraz — 03' 15'' 2024", "60 YEARS OF VALDORRA — Documentary / Valdorra — 04' 16'' 2026", "NOOB — Music video / Nira — 01' 04'' 2025").
- Ticker peran berisi kesembilan peran verbatim: Cinematographer, 1AC, Colorist, Livestream director, Editor, Drone pilot, Director, DOP, DP.
- Halaman proyek /works/jupiter: judul, tipe/klien, durasi/tahun, dan peran verbatim dari fakta tercatat; tanpa isi karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau footer karangan (footer tidak tercatat di observasi, jadi tidak dibuat).

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8 (isi About, isi panel Contact, peran tiga proyek, posisi/perilaku ticker, detail loader, empat halaman detail proyek, konflik urutan Works Fase 0 vs Fase 1).

## Batasan yang jujur
- Latar film/video tidak tampil live di situs asli selama observasi (hitam polos di belakang teks putih, bahkan setelah menunggu 12 detik) — replika memakai panel hitam/stand-in gradien gelap dan mencatatnya sebagai perbedaan (item 1). Tampilan kaya gambar yang dimaksud hanya dibuktikan Design Gallery capture.
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live (harga, stok, feed) di situs ini — konten statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Halaman About, panel Contact, dan halaman detail proyek (selain fakta JUPITER yang tercatat) tidak dibuka saat observasi — replika hanya berisi penanda, bukan karangan (item 2, 3, 7).
