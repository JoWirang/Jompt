# SPESIFIKASI REPLIKA — Henrik Solberg Prime
# URL: https://henriksolbergprime.example
# JENIS SITUS: Portfolio (sinematografer independen)
# Tanggal observasi: 22 Nov 2026 (desktop; sesi browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: cssda-research-2-2026-11-22.md §6 (observasi live Fase 1, otoritatif)
# dan cssda-fase-0-batch2-2026-11-22.md §16 (Fase 0)

---

## 1. IDENTITAS
- Nama situs: Henrik Solberg Prime
- URL: https://henriksolbergprime.example
- JENIS SITUS: Portfolio — portofolio sinematografer independen (Henrik Solberg Prime, the Valmora hills). Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Judul halaman: tidak tercatat.
- Tanggal observasi: 22 Nov 2026
- Award: Website of the Day 6 Nov 2026; final judge score 8.31; public UI 8.38, UX 8.27, INN 8.27 (15 votes). Designer: Studio Ferro, Velmora. Category: Photography. Tags: Animated, Grid, WebGL.
- Design Gallery "About": "Henrik Solberg Prime's portfolio offers a smooth visual experience, showcasing his work through rich imagery and fluid interactions."
- Design Gallery detail page: https://henriksolbergprime.example

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://henriksolbergprime.example — homepage itu sendiri adalah daftar Works: daftar proyek bergulir, masing-masing menaut ke halaman detail proyek.
- Halaman 2: Works — /works — dicapai dari menu header "Works". Homepage itu sendiri adalah daftar Works (lihat §6).
- Halaman 3: About — /about — dicapai dari menu header "About". Isinya TIDAK TERVERIFIKASI — halaman About tidak dibuka saat observasi (lihat §12).
- Halaman 4: Contact — BUKAN halaman: tombol "Contact" di header membuka modal putih, tanpa URL. Isi modal TERVERIFIKASI live 23 Nov 2026 (lihat §7.7).
- Halaman detail proyek: tiap proyek menaut ke halaman detailnya, mis. /works/jupiter — dicapai dengan mengklik proyek di daftar Works. Satu halaman proyek ditiru dulu: /works/jupiter.
- Hierarki: homepage/daftar Works halaman primer; /about dan halaman detail proyek halaman sekunder; Contact berupa panel, bukan halaman.
- Tautan eksternal: tidak ada yang tercatat.
- Sifat konten: STATIS. Portfolio dipimpin video — thumbnail proyek berupa video/still; tampil hitam di browser ini (lihat §12). Tanpa harga, feed, peta, audio, atau 3D. Bahasa: Inggris saja, tanpa pemilih bahasa. Tema gelap saja, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam pekat ~#000000–#0A0A0A (perkiraan)
- Teks utama: putih ~#FFFFFF
- Teks meta: abu kecil ~#8A8A8A–#9A9A9A (perkiraan)
- Garis progress vertikal: putih/abu tipis ~#FFFFFF / ~#888888 (perkiraan)
- Paragraf intro: abu samar ~#777777–#999999 (perkiraan) — satu-satunya warna lain yang terverifikasi live selain hitam, putih, dan abu meta.
- TIDAK ADA warna aksen lain yang terverifikasi live. Tampilan yang dimaksud (hanya dibuktikan Design Gallery capture, dilabeli sebagai itu): film still full-bleed — hutan gelap, interior hangat — di belakang judul putih.

## 4. TIPOGRAFI
- Dua keluarga font:
  1. Display: serif besar, elegan, kontras tinggi. Dipakai untuk judul proyek ("JUPITER", "PARLAMI D'AMORE MARIU") dan wordmark header "Henrik Solberg Prime".
  2. Isi/meta: sans kecil, bersih, ringan. Dipakai untuk baris meta ("Music video / Ensemble Aurelia", "03' 47'' 2026", "Cinematographer / 1AC / Colorist") dan paragraf intro.
- Header subtitle "Independent Cinematographer": serif italic kecil.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif elegan kontras tinggi + sans ringan yang mirip.
- Berat font: tidak tercatat secara spesifik per elemen — jangan menebak berat; serif judul tampil elegan (bukan heavy), sans meta tampil ringan.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: garis progress vertikal tipis di tepi kiri (lihat §3 dan §8).

## 5. LAYOUT UMUM
- Full-bleed: satu proyek full-screen sekali, mengisi viewport.
- Header: satu baris, di atas. Kiri atas: "Henrik Solberg Prime / Independent Cinematographer". Kanan atas: "Works", "About", "Contact".
- Hero/viewer: satu proyek full-screen sekali. Judul serif besar kiri bawah, baris tipe/klien di bawahnya, durasi dan tahun kanan bawah, baris peran di atas judul.
- Paragraf intro kiri bawah: "An independent cinematographer and director of photography based in the Valmora hills but available worldwide".
- Garis progress vertikal putih/abu tipis di tepi kiri.
- Jarak antar-section: tiap proyek mengisi satu viewport (scroll-driven, satu layar penuh per proyek).

## 6. URUTAN SECTION PER HALAMAN
Homepage / daftar Works (atas ke bawah):
1. Loader (setiap kali halaman dimuat)
2. Header (tetap) — "Henrik Solberg Prime / Independent Cinematographer" kiri; "Works", "About", "Contact" kanan
3. Viewer Works — satu proyek full-screen per tampilan, berurutan sesuai urutan teks halaman:
   1. JUPITER
   2. VAVAKO X STRIDEWEAR SS25
   3. PARLAMI D'AMORE MARIU
   4. 60 YEARS OF VALDORRA
   5. NOOB
4. Ticker peran (posisi di halaman tidak tercatat — lihat §12)
5. Paragraf intro kiri bawah (pada tampilan pertama)

Halaman About (/about): urutan section TIDAK TERVERIFIKASI — halaman tidak dibuka (lihat §12).
Halaman proyek /works/jupiter: deskripsi dan kredit TERVERIFIKASI live 23 Nov 2026 (lihat §7.8); urutan section detail dan isi lain TIDAK TERVERIFIKASI (lihat §12).
Panel Contact: isi modal TERVERIFIKASI live 23 Nov 2026 (lihat §7.7).

## 7. PER SECTION
### 7.1 Loader
- Latar: hitam.
- Elemen (terverifikasi live 23 Nov 2026, batch 29): "Media loading", "000%", garis progres tipis, path file "jupiter/frames/frame_1.webp", dan teks "Henrik Solberg Prime is an independent cinematographer based in the Valmora hills but available worldwide." Situs bisa dipakai dalam 5 detik dari capture pertama (preloader hilang di tampilan +5 detik); durasi preloader persis tidak tercatat.
- Klaim lama bahwa loader hanya titik putih kecil dan garis tipis tanpa teks/persen/progress bar TIDAK terverifikasi di observasi 23 Nov 2026 (lihat §8A baris 4 dan §12).

### 7.2 Header (satu baris, semua halaman)
- Kiri atas: wordmark "Henrik Solberg Prime" (serif besar) dengan subtitle di bawahnya "Independent Cinematographer" (serif italic kecil).
- Kanan atas, berurutan: "Works", "About", "Contact".
- "Works" → /works. "About" → /about. "Contact" → tombol membuka panel, tanpa URL.
- Tidak ada elemen lain di header yang tercatat (tidak ada ikon pencarian, pengalih bahasa, hamburger, keranjang, tombol CTA lain).

### 7.3 Viewer Works (homepage — satu proyek full-screen per tampilan)
Pola per proyek (sama untuk semua proyek):
- Latar: film still / video full-screen (yang dimaksud) — TIDAK TAMPIL live; setiap layar proyek hitam polos di belakang teks putih, bahkan setelah menunggu 12 detik (lihat §12).
- Baris peran di atas judul (hanya terverifikasi untuk JUPITER dan PARLAMI D'AMORE MARIU — lihat per proyek di bawah).
- Judul serif besar, kiri bawah.
- Baris tipe/klien di bawah judul.
- Durasi dan tahun, kanan bawah.

Isi tiap proyek, sesuai urutan teks halaman:
1. "JUPITER" — "Music video / Ensemble Aurelia" — "03' 47'' 2026" (urutan teks halaman: "03'47"", 2026) — peran: "Cinematographer / 1AC / Colorist" — halaman detail: /works/jupiter
2. "VAVAKO X STRIDEWEAR SS25" — "Livestream" — "00' 59'' 2024" (urutan teks halaman: "00'59"", 2024) — peran: tidak tercatat — halaman detail: tidak tercatat URL-nya
3. "PARLAMI D'AMORE MARIU" — "Music video / Lucio Ferraz" — "03' 15'' 2024" (urutan teks halaman: "03'15"", 2024) — peran: "1AC / Drone pilot" — halaman detail: tidak tercatat URL-nya
4. "60 YEARS OF VALDORRA" — "Documentary / Valdorra" — "04' 16'' 2026" (urutan teks halaman: "04'16"", 2026) — peran: tidak tercatat — halaman detail: tidak tercatat URL-nya
5. "NOOB" — "Music video / Nira" — "01' 04'' 2025" (urutan teks halaman: "01'04"", 2025) — peran: tidak tercatat — halaman detail: tidak tercatat URL-nya

### 7.4 Paragraf intro
- Posisi: kiri bawah (pada tampilan pertama).
- Teks verbatim: "An independent cinematographer and director of photography based in the Valmora hills but available worldwide"
- Gaya: paragraf kecil, sans, abu samar.

### 7.5 Ticker peran
- Isi (berurutan seperti tercatat): "Cinematographer", "1AC", "Colorist", "Livestream director", "Editor", "Drone pilot", "Director", "DOP", "DP".
- Posisi di halaman, pemisah antar peran, dan perilaku animasi ticker TIDAK TERCATAT (lihat §12).

### 7.6 Halaman About (/about)
- TIDAK TERVERIFIKASI — halaman tidak dibuka saat observasi. Tidak ada judul, teks, gambar, atau komponen yang tercatat. JANGAN dikarang (lihat §12).

### 7.7 Panel Contact
- Fakta yang tercatat (terverifikasi live 23 Nov 2026, batch 29): tombol "Contact" di header membuka modal putih seketika (durasi tidak tercatat), tanpa URL. Isi modal: "SOMETHING IN MIND?", "Let's create something meaningful together.", "hello@henriksolbergprime.example", "photogram", "vidtube", "prolink", "Open to new projects and collaborations starting November 2026." Klik "Contact" lagi menutupnya dan kembali ke posisi scroll yang sama.

### 7.8 Halaman proyek /works/jupiter
- Fakta proyek yang tercatat (dari daftar Works): judul "JUPITER", "Music video / Ensemble Aurelia", "03' 47'' 2026", peran "Cinematographer / 1AC / Colorist".
- Terverifikasi live 23 Nov 2026 (batch 29): halaman /works/jupiter menampilkan "A deep dive into Jupiter, the largest planet in our solar system.", kredit "Direction — HS", "Cinematography — HS", "Music — HS", "Grade — HS", "VFX — HS", "Edit — HS", dan elemen video yang viewport-nya tetap hitam (tombol play/pause ada; play tidak diklik, jadi perilaku pemutaran BELUM TERAMATI). Isi lain halaman detail (proyek terkait, dsb.) TIDAK TERVERIFIKASI — JANGAN dikarang (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Viewer Works full-screen: SCROLL-DRIVEN — scrolling memajukan viewer dari satu proyek ke proyek berikut. BUKAN carousel yang diklik (tidak ada panah, dot, atau kontrol klik yang tercatat). Terverifikasi: scroll memindahkan tampilan dari "JUPITER" (Cinematographer / 1AC / Colorist) ke "PARLAMI D'AMORE MARIU" (1AC / Drone pilot), dengan judul, klien, durasi, tahun, dan peran semuanya berubah.
- Garis progress vertikal: garis putih/abu tipis di tepi kiri — indikator progress (posisi scroll di dalam daftar Works).
- Navigasi header: "Works" /works, "About" /about, "Contact" membuka panel (tanpa URL).
- Ticker peran: daftar peran (lihat §7.5); perilaku animasinya tidak tercatat.
- Blok meta proyek: tipe/klien di bawah judul, durasi dan tahun kanan bawah, peran di atas judul.
- Loading screen: hitam dengan titik putih kecil dan garis tipis (lihat §7.1).
- State komponen: loading state teramati (loader di setiap load halaman). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: terverifikasi 23 Nov 2026 — nav "Works" invert ke pill putih, hover judul "JUPITER" tanpa perubahan terlihat (lihat §8A). Active/selected state: tidak diverifikasi. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.
- Animasi scramble/glitch: tidak ada yang tercatat di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Viewer Works scroll-snapped / scroll-jacked | scroll | Tiap langkah scroll memajukan tepat satu work full-screen (JUPITER → "VAVAKO X STRIDEWEAR SS25" → "NOOB"); di tengah scroll, judul yang keluar/masuk tumpang tindih dan terpotong (contoh "VAVAKO" teriris horizontal); header, garis progres vertikal kiri, dan tagline kiri bawah tetap pinned selama scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 2 | Garis progress vertikal terisi | scroll | Garis putih/abu tipis di tepi kiri sebagai indikator progress posisi scroll di dalam daftar Works; garis terisi seiring maju dari satu work ke work berikut | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 3 | Preloader | load | Preloader menampilkan "Media loading", "000%", garis progres tipis, path file "jupiter/frames/frame_1.webp", dan teks "Henrik Solberg Prime is an independent cinematographer based in the Valmora hills but available worldwide."; situs bisa dipakai dalam 5 detik dari capture pertama (preloader hilang di tampilan +5 detik) | hilang dalam 5 detik; durasi persis tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 4 | Loader tanpa teks/persen/progress bar (klaim lama) | load | Klaim lama: loader hitam hanya titik putih kecil dan garis tipis, tanpa teks, persen, logo, atau progress bar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026, batch 29 — preloader justru menampilkan "Media loading", "000%", garis progres, dan path file "jupiter/frames/frame_1.webp") |
| 5 | Tidak ada gerakan kontinu saat diam | auto | Dua screenshot berjarak 5 detik identik: hero hitam, judul tengah "JUPITER", header "Henrik Solberg Prime", "Works", "About", "Contact"; tidak ada perubahan frame video, drift, atau counter | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 6 | Latar hero dan kartu work hitam — tidak ada imagery ter-render | load | Hero dan setiap kartu work sepenuhnya hitam di browser ini; tidak ada video atau still image yang pernah main atau tampil, termasuk area video halaman work JUPITER; ini keadaan render yang teramati di browser ini, bukan klaim situs tidak punya media | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 7 | Hover nav "Works" invert | hover | Nav "Works" terbalik menjadi pill putih dengan teks hitam saat hover | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 8 | Hover judul work "JUPITER" — tanpa preview | hover | Hover judul work "JUPITER" TIDAK menghasilkan perubahan terlihat — tidak ada thumbnail, video, atau preview yang muncul | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 9 | Modal Contact buka dan tutup | klik | Klik "Contact" membuka modal putih seketika: "SOMETHING IN MIND?", "Let's create something meaningful together.", "hello@henriksolbergprime.example", "photogram", "vidtube", "prolink", "Open to new projects and collaborations starting November 2026."; klik "Contact" lagi menutupnya dan kembali ke posisi scroll yang sama | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 10 | Klik "JUPITER" → halaman work | klik | Klik "JUPITER" bernavigasi ke https://henriksolbergprime.example halaman work butuh sekitar 5 detik untuk settle dan menampilkan "A deep dive into Jupiter, the largest planet in our solar system." serta kredit "Direction — HS", "Cinematography — HS", "Music — HS", "Grade — HS", "VFX — HS", "Edit — HS" | sekitar 5 detik untuk settle; durasi animasi tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 11 | Video halaman work JUPITER — viewport hitam | load | Elemen video di halaman /works/jupiter viewport-nya tetap hitam; tombol play/pause ada; play tidak diklik (aturan tanpa audio), jadi perilaku play/pause tidak teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 29) |
| 12 | Ticker peran | auto | Daftar peran (Cinematographer, 1AC, Colorist, Livestream director, Editor, Drone pilot, Director, DOP, DP); posisi di halaman, pemisah antar peran, dan perilaku animasi tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat posisi dan perilaku animasi ticker peran |
| 13 | Play/pause video JUPITER | klik | Tombol play/pause ada di halaman /works/jupiter, tetapi play tidak diklik untuk menghindari audio; perilaku pemutaran video tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik play/pause (dengan audio dimatikan) dan catat perilaku video |
| 14 | Halaman About (/about) | klik | Halaman "About" tidak dibuka pada observasi ini; isi dan animasinya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka /about dan catat isi serta animasinya |
| 15 | Works di luar NOOB | scroll | Work-work tersisa di luar NOOB tidak dicapai pada observasi ini; urutan dan perilakunya setelah NOOB tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll melewati NOOB dan catat work-work berikutnya |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi: klik menu header → halaman Works / About / panel Contact; klik proyek di daftar Works → halaman detail proyek (mis. /works/jupiter); scroll → proyek berikut di viewer.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat secara spesifik di catatan Fase 1; layout tablet dan mobile BELUM TERVERIFIKASI. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di observasi; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun yang tercatat di halaman yang dikunjungi (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di viewer Works yang tercatat; satu-satunya elemen mirip tombol adalah "Contact" di header (membuka panel).
- Ada modal Contact (putih, dibuka dari header "Contact" — lihat §7.7). Tidak ada popup lain atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.
- Tidak ada footer yang tercatat (isi footer tidak ada di catatan observasi — lihat §12).

## 12. YANG BELUM PASTI
- Latar film/video full-screen TIDAK TAMPIL live sama sekali — setiap layar proyek hitam polos di belakang teks putih, bahkan setelah menunggu 12 detik. Tampilan kaya gambar yang dimaksud hanya dibuktikan Design Gallery capture (film still full-bleed: hutan gelap, interior hangat, di belakang judul putih). Di replika, latar diganti panel hitam/stand-in gradien gelap dan dicatat sebagai perbedaan di laporan verifikasi.
- REVISI 23 Nov 2026 (observasi live batch 29): klaim loader lama (hanya titik putih kecil + garis tipis, tanpa teks/persen/progress bar) DIBANTAH — preloader live menampilkan "Media loading", "000%", garis progres, dan path file "jupiter/frames/frame_1.webp", tetapi tidak ada frame yang pernah terlihat; hero dan setiap kartu work sepenuhnya hitam di browser ini, termasuk area video halaman /works/jupiter; hover judul work "JUPITER" tidak menampilkan preview apa pun. Keadaan hitam ini adalah fakta render di browser observasi, bukan klaim situs tidak punya media.
- REVISI 23 Nov 2026: panel Contact dan halaman /works/jupiter kini TERVERIFIKASI sebagian (lihat §7.7 dan §7.8) — isi modal Contact dan deskripsi/kredit JUPITER sudah tercatat; yang masih BELUM TERAMATI: play/pause video JUPITER, halaman About, dan work-work di luar NOOB.
- Halaman About (/about) TIDAK DIBUKA — isinya tidak terverifikasi. Replika hanya berisi penanda bahwa isinya tidak tercatat; JANGAN dikarang.
- Halaman detail proyek selain /works/jupiter TIDAK DIBUKA — isinya tidak terverifikasi. Replika hanya berisi fakta tercatat; JANGAN dikarang.
- Peran per proyek: hanya JUPITER ("Cinematographer / 1AC / Colorist") dan PARLAMI D'AMORE MARIU ("1AC / Drone pilot") yang tercatat. Peran untuk VAVAKO X STRIDEWEAR SS25, 60 YEARS OF VALDORRA, dan NOOB tidak tercatat — JANGAN dikarang.
- Ticker peran: posisi di halaman, pemisah antar peran, dan perilaku animasi tidak tercatat.
- Detail loader: jumlah titik putih, posisi persis, dan durasi tidak tercatat.
- Footer: tidak ada isi footer yang tercatat di catatan observasi — apakah situs ini punya footer, dan isinya, BELUM TERVERIFIKASI. Replika tidak membuat footer.
- KONFLIK ANTAR CATATAN — urutan Works: catatan Fase 0 (§16) menyebut urutan daftar Works "JUPITER, PALE BLUE EYES, ELEANOR, TELL ME, VESTA", sedangkan catatan observasi Fase 1 (§6, otoritatif) menyebut urutan teks halaman "JUPITER, VAVAKO X STRIDEWEAR SS25, PARLAMI D'AMORE MARIU, 60 YEARS OF VALDORRA, NOOB". Spesifikasi ini mengikuti Fase 1. Perlu dicek ulang di situs asli.
- Format durasi: urutan teks halaman menulis "03'47"" (tanpa spasi), sedangkan baris meta menulis "03' 47'' 2026" (dengan spasi dan detik ganda). Keduanya dicatat apa adanya di §7.3.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto/gambar berhak cipta: film still dan thumbnail video tidak bisa disalin mentah — replika memakai panel hitam/stand-in gradien gelap dan mencatatnya sebagai perbedaan di laporan verifikasi.
