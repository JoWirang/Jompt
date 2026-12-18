# SPESIFIKASI REPLIKA — Axis Collective East

- URL: https://axiscollectiveeast.example
- Jenis situs: agensi Axis Collective East (Westbridge)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Axis Collective East (Axis Collective East)
- URL: https://axiscollectiveeast.example
- Jenis situs: agensi Axis Collective East, Westbridge
- Tanggal observasi: 26 Nov 2026 19:54–19:58 +03 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Axis Collective East | Axis Collective East"

## §2. PETA SITUS

Situs SATU VIEWPORT (satu viewport video layar penuh; scrolling berulang tidak menampilkan section lanjutan). /pricing, /about, /blog, /careers 404; /contact redirect ke homepage.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu viewport video layar penuh) |
| Pricing | /pricing | 404 ("Page not found - Axis Collective East", halaman merah, "BACK TO HOME") |
| About | /about | 404 yang sama |
| Blog | /blog | 404 yang sama |
| Contact | /contact → / | Redirect ke homepage (tidak ada halaman kontak terpisah) |
| Careers | /careers | 404 yang sama |

Catatan peta situs:

- Tidak ada bar header atau footer konvensional yang terlihat.
- Kode halaman hanya berisi hero, kontrol pemutar video, dan menu tersembunyi yang tautannya digandakan empat kali: "Selected Work", "Watch film", "What We Do", "Our Studio".
- Status adalah seperti yang ditampilkan browser (halaman 404 / redirect), bukan dari log jaringan.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Merah terang | #E30613 | Latar menu/404 |
| Putih | #FFFFFF | Teks/logo |
| Hitam | #000000 | Bar cookie dan bar pemutar film |
| Oranye/kuning/pink | #F28C28 / #F2C230 / #E86A92 | Tone hangat video |
| Tone kulit | #E8B98A | Tone video |

## §4. TIPOGRAFI

- Headline "Axis Collective East" putih di atas video.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu viewport video layar penuh dengan teks overlay minimal; tidak ada grid, kartu, logo klien, atau galeri gambar yang terlihat.
- Logo cherub putih dan headline "Axis Collective East" di kiri, tombol "WATCH FILM >" di tengah-kanan.
- Bar cookie hitam di bawah.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport, dari atas ke bawah):

1. Video autoplay layar penuh (shot makro berulang)
2. Logo cherub putih dan headline "Axis Collective East" (kiri)
3. Tombol "WATCH FILM >" (tengah-kanan)
4. Bar cookie hitam di bawah: "We use cookies to understand how you use our site." — "ACCEPT" / "CUSTOMISE"
5. Tidak ada section lanjutan, gambar, blok teks, atau footer — scrolling berulang tidak menampilkan apa pun lagi

Pemutar film (terbuka lewat "WATCH FILM"):

1. Pemutar hitam layar penuh: "PAUSE", "SOUND OFF", "FULLSCREEN", "CLOSE", progress bar
2. Frame: close-up bibir berciuman dengan lipstik merah dan tangan dalam hujan dengan caption "RAW" dan "HONEST"

Halaman 404 (sama untuk /pricing, /about, /blog, /careers):

1. Judul "Page not found - Axis Collective East"
2. Halaman merah bertuliskan "Page not found"
3. "BACK TO HOME"

## §7. PER SECTION

- Homepage: tidak ada bar header atau footer konvensional yang terlihat. Seluruh viewport adalah satu video autoplay layar penuh, hanya dengan logo cherub putih dan headline "Axis Collective East" di kiri, dan tombol "WATCH FILM >" di tengah-kanan. "GET IN TOUCH" ada dalam kode halaman tetapi tidak terlihat di screenshot mana pun — tidak ditampilkan sebagai elemen terlihat di replika. Scrolling ke bawah berulang kali tidak menampilkan section, gambar, blok teks, atau footer lanjutan; kode halaman hanya berisi hero, kontrol pemutar video, dan menu tersembunyi yang tautannya digandakan empat kali: "Selected Work", "Watch film", "What We Do", "Our Studio". Tampilan merah layar penuh yang menunjukkan keempat item itu, dengan "Watch film" disorot putih, muncul sesaat setelah scrolling pada kunjungan pertama, tetapi tidak bisa direproduksi pada scroll berikutnya.
- Bar cookie hitam di bawah: "We use cookies to understand how you use our site." — "ACCEPT" / "CUSTOMISE" (tidak diklik).
- Mengklik "WATCH FILM" membuka pemutar hitam layar penuh dengan "PAUSE", "SOUND OFF", "FULLSCREEN" dan "CLOSE", plus progress bar; frame-nya termasuk close-up bibir berciuman dengan lipstik merah dan tangan dalam hujan dengan caption "RAW" dan "HONEST". Pemutar ditutup lagi dan hero kembali.
- Halaman 404: halaman merah bertuliskan "Page not found" dengan "BACK TO HOME".
- Harga/uang: TIDAK ada. Tidak ada jumlah, harga, atau angka mata uang yang terlihat di homepage, di kelima URL yang diuji, atau di halaman 404. Secara eksplisit: tidak ada harga yang ditemukan.
- Footer, alamat, lokasi Westbridge, atau klaim Sitehonors tidak terlihat di halaman yang dicek — tidak ditambahkan.

## §8. KOMPONEN & INTERAKSI

- Video hero autoplay dan berulang terus-menerus melalui shot makro (mata/iris, kulit dan rambut, garis pink-oranye, dua wajah yang akan berciuman), dan pemutar film memutar footage bergerak. Di replika keduanya diganti panel berlabel + animasi CSS sederhana, BUKAN tag video.
- Tidak ada carousel, loader, atau efek hover yang terverifikasi.
- Durasi tidak ditiming ("tidak tercatat").
- Video itu sendiri adalah fallback-nya: pada beberapa pemuatan frame pertama kosong putih dan elemen video melaporkan "Unable to play media.", setelah itu frame muncul; ketika "WATCH FILM" dibuka, pemutar pertama menampilkan frame hitam sebelum footage muncul.
- Suara tidak terdengar; pemutar menampilkan "SOUND OFF" — tidak ada audio di replika.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Video hero autoplay dan berulang (shot makro) | Page load | Video hero autoplay dan berulang terus-menerus melalui shot makro (mata/iris, kulit dan rambut, garis pink-oranye, dua wajah yang akan berciuman) — di replika diganti panel berlabel + animasi CSS sederhana, BUKAN tag video | tidak tercatat | V |
| 2 | Pemutar film memutar footage bergerak ("WATCH FILM") | Klik | Pemutar film memutar footage bergerak — di replika diganti panel film berlabel, bukan pemutar video | tidak tercatat | V |
| 3 | Frame pertama kosong putih + "Unable to play media." (fallback yang teramati) | Page load | Pada beberapa pemuatan frame pertama kosong putih dan elemen video melaporkan "Unable to play media.", setelah itu frame muncul; saat "WATCH FILM" dibuka, pemutar pertama menampilkan frame hitam sebelum footage muncul | tidak tercatat | V |
| 4 | Tampilan menu merah layar penuh sesaat setelah scroll | Scroll | Tampilan menu merah layar penuh ("Selected Work", "Watch film", "What We Do", "Our Studio", "Watch film" disorot putih) muncul sesaat setelah scrolling pada kunjungan pertama, tetapi tidak bisa direproduksi pada scroll berikutnya — tidak dijadikan perilaku pasti | tidak tercatat | B |
| 5 | Klik tautan menu "Selected Work" / "What We Do" / "Our Studio" / "GET IN TOUCH" | Klik | Tautan menu tidak diklik/diuji; tujuannya tidak diketahui | tidak tercatat | B |
| 6 | Cookie bar ("ACCEPT" / "CUSTOMISE") | Klik | Bar cookie tidak diklik/diuji | 500ms cubic-bezier(.23,1,.32,1) (opacity tombol cookie-consent) | B |
| 7 | "SOUND OFF" / "FULLSCREEN" | Klik | "SOUND OFF" dan "FULLSCREEN" tidak diklik/diuji; suara tidak terdengar, pemutar menampilkan "SOUND OFF" | tidak tercatat | B |
| 8 | Durasi penuh video hero dan film | Page load | Panjang/durasi penuh video hero dan film tidak terverifikasi | tidak tercatat | B |
| 9 | Efek hover | Hover | Efek hover tidak terverifikasi | tidak tercatat | B |
| 10 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 11 | Loader | Page load | TIDAK ADA loader yang terverifikasi | tidak tercatat | X |
| 12 | Carousel | Page load | TIDAK ADA carousel yang terverifikasi | tidak tercatat | X |
| 13 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 14 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 15 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 16 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 6 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Alur tersirat: homepage → "WATCH FILM" → pemutar film → "CLOSE" → kembali ke hero.
- Alur tersirat lain: menu tersembunyi → "Selected Work" / "What We Do" / "Our Studio" — tujuan tidak diketahui, tidak diklik/diuji.
- Tidak ada form atau transaksi yang diselesaikan saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada bar header, footer, grid, kartu, logo klien, atau galeri gambar.
- TIDAK ada harga, jumlah, atau angka mata uang.
- TIDAK ada halaman kontak terpisah (/contact redirect ke homepage).
- TIDAK ada carousel, loader, pop-up, marquee, counter animasi, atau efek typing yang terverifikasi.
- TIDAK ada footer, alamat, lokasi Westbridge, atau klaim Sitehonors yang terlihat.

## §12. YANG BELUM PASTI

- Tampilan menu merah layar penuh muncul sesaat setelah scrolling pada kunjungan pertama tetapi tidak bisa direproduksi atau dibaca lebih lanjut — dicatat sebagai tidak terverifikasi, bukan perilaku pasti.
- Tautan menu "Selected Work", "What We Do", "Our Studio", dan "GET IN TOUCH" tujuannya tidak diketahui.
- "ACCEPT"/"CUSTOMISE" pada bar cookie, "SOUND OFF"/"FULLSCREEN" tidak diklik/diuji.
- Panjang/durasi penuh video hero dan film tidak terverifikasi.
- Homepage hampir tidak berisi teks yang terbaca selain headline, tombol, dan pemberitahuan cookie.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
