# SPESIFIKASI REPLIKA — Alder Systems Group
# URL: https://aldersystemsgroup.example
# JENIS SITUS: Company profile / brand landing page (brand makanan pedas, oleh Honest Pantry Foods)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:02 WIB; Fase 0 19:17–19:30 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md (bagian 9) dan
# ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md (bagian 09).
# Award: CSSDA Website of the Day 13 Nov 2026; UI 8.68, UX 8.38, Innovation 8.51,
# judge 8.52; category Products; tags Animated, Parallax, Scroll. Oleh Inkwell Digital, USA.

---

## 1. IDENTITAS
- Nama situs: Alder Systems Group
- URL: https://aldersystemsgroup.example
- JENIS SITUS: Company profile / brand landing page — brand makanan pedas (kacang pedas) oleh Honest Pantry Foods. BUKAN situs e-commerce dalam tampilan ini: tidak ada keranjang/checkout yang terlihat.
- Tanggal observasi: 22 Nov 2026
- Award: Website of the Day 13 Nov 2026 (CSSDA); UI 8.68, UX 8.38, Innovation 8.51, judge 8.52; category Products; tags Animated, Parallax, Scroll. Oleh Inkwell Digital, USA.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Home — https://aldersystemsgroup.example (/)
- Halaman 2: Scandal Pages — https://aldersystemsgroup.example (TERVERIFIKASI — dibuka).
- Halaman 3: Our Story — URL mengikuti pola /our-story (TIDAK diverifikasi satu per satu; ada di nav atas).
- Halaman 4: Press — URL mengikuti pola /press (TIDAK diverifikasi satu per satu; ada di nav atas).
- Halaman 5: Contact Us — URL mengikuti pola /contact-us (TIDAK diverifikasi satu per satu; ada di nav atas).
- "Our Products" BUKAN halaman terpisah: nav memakai href "#" ke section dalam halaman home.
- Hierarki: Home halaman primer; Scandal Pages, Our Story, Press, Contact Us halaman sekunder. Urutan replikasi: Home, lalu Scandal Pages, lalu Our Story.
- Sifat konten: STATIS (teks dan angka tetap). Tidak ada harga live, stok, feed, atau data API yang teramati. Tidak ada video, audio, peta, 3D, atau embed yang diamati. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang/pink, tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar hero: pink salmon ~#F5866F–#F78D7A (perkiraan) — dipakai pada latar hero dan tombol search.
- Kuning cerah: ~#FFD400–#FFDD00 (perkiraan) — dipakai pada section di bawah hero.
- Cream: ~#FFF6E8–#FFF3E0 (perkiraan) — dipakai pada frame preloader.
- Hitam: ~#111111–#000000 (perkiraan) — dipakai pada tombol "OUR PRODUCTS", teks, dan elemen gelap.
- Oranye: ~#FF7A1A (perkiraan) — dipakai pada kacamata karakter kacang.
- Putih: ~#FFFFFF — dipakai pada nav bar, teks display hero, dan display type section kuning.
- Teks utama: putih di atas pink/kuning; hitam di atas putih/cream.

## 4. TIPOGRAFI
- Display: grotesque condensed, huruf kapital semua, BERAT EXTRA-BOLD (teramati — ultra-bold condensed). Dipakai untuk "SCANDALOUSLY SPICY SNACKS", display type raksasa section kuning, "SCANDALOUSLY SPICY" dan "TASTE THE SCANDAL" di footer.
- Isi/nav: sans kecil, berat regular (teramati). Dipakai untuk menu nav, teks isi, klaim produk, testimoni, dan artikel.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed extra-bold + sans kecil yang mirip.
- Radius sudut: frame preloader MEMBUNDAR (rounded frame); elemen lain tidak terverifikasi radiusnya secara detail.
- Bayangan: tidak terverifikasi secara detail.
- Divider: strip marquee tipis di bawah hero.

## 5. LAYOUT UMUM
- Satu halaman panjang per halaman, blok warna datar full-bleed (pink salmon → kuning cerah → cream/putih).
- Header: nav bar PUTIH, satu baris, di atas hero. Logo di TENGAH nav. Menu di nav; tombol hitam "OUR PRODUCTS" dan tombol search pink di nav.
- Jarak antar-section: blok warna penuh, satu section per blok warna.
- Marquee: strip tipis di bawah hero (atau di tepi hero) dengan teks klaim berjalan.
- Imagery produk melayang/parallax: kacang-kacang melayang di sekitar karakter hero, bergerak mengikuti scroll (parallax).

## 6. URUTAN SECTION PER HALAMAN
Home (atas ke bawah):
1. Loader (setiap kali halaman dimuat)
2. Header — nav bar putih (logo tengah, menu, tombol "OUR PRODUCTS", tombol search)
3. Hero — latar pink salmon, "SCANDALOUSLY SPICY SNACKS", karakter kacang raksasa berkacamata oranye, kacang melayang (parallax), strip marquee
4. Section kuning cerah — display type putih raksasa + pack produk
5. Intro "Taste the scandal" + flavours grid (4 produk) + klaim
6. Section "Our Products" — 8 produk (lihat §7.6; hubungan section ini dengan flavours grid §7.5 BELUM PASTI — lihat §12)
7. Testimoni (4 testimoni)
8. Section artikel "Scandal Pages" (4 artikel)
9. Blok interaktif "image too spicy! CENSORED"
10. CTA "OUR PRODUCTS"
11. Footer — signup newsletter + "our spicy selves are on the shelves" + "SCANDALOUSLY SPICY" raksasa + "TASTE THE SCANDAL"
Scandal Pages (/scandal-pages): halaman terpisah — ISINYA TIDAK TEREKAM (hanya URL-nya yang terverifikasi). Lihat §12.
Our Story (/our-story): halaman terpisah — ISINYA TIDAK TEREKAM (URL mengikuti pola, tidak diverifikasi satu per satu). Lihat §12.
Press (/press) dan Contact Us (/contact-us): halaman terpisah — ISINYA TIDAK TEREKAM. Tidak dibangun pada pass ini. Lihat §12.

## 7. PER SECTION
### 7.1 Loader
- Latar: frame cream MEMBUNDAR dengan border pink-salmon.
- Logo "Alder Systems Group" di TENGAH frame.
- Kiri-bawah frame: persen "100%" (teramati di sesi ini; loader MACET di 100% di sesi ini — gambar hero besar gagal dimuat di sini — tapi DOM termuat penuh).
- TIDAK ADA: progress bar, spinner, teks lain yang teramati.
- Perhatian: loader macet di 100% adalah kegagalan muat di sesi observasi ini, BUKAN perilaku yang dimaksud. Perilaku yang dimaksud (loader hilang setelah 100%) tidak teramati sampai selesai di sesi ini — catat di §12.

### 7.2 Header / navigasi (nav bar putih, satu baris)
- Logo: "Alder Systems Group" — di TENGAH nav bar.
- Menu, berurutan: "HOME" / "SCANDAL PAGES" / "OUR STORY" / "PRESS" / "CONTACT US".
- Tombol hitam: "OUR PRODUCTS" (href "#" — ke section dalam halaman, bukan halaman terpisah).
- Tombol search pink (tombol pencarian; perilaku kliknya tidak teramati).
- Tidak ada: keranjang, akun, pengalih bahasa, hamburger (di desktop yang diamati).

### 7.3 Hero
- Latar: pink salmon.
- Gambar: karakter kacang RAKSASA memakai kacamata oranye, di tengah hero; kacang-kacang melayang di sekitarnya (parallax — bergerak mengikuti scroll).
- Teks, verbatim: "SCANDALOUSLY SPICY SNACKS" — putih, ultra-bold condensed, raksasa.
- Strip marquee tipis, teks verbatim (urutan seperti tercatat): "GLUTEN FREE • VEGAN INGREDIENTS • ZERO… • PLANT-BASED PROTEIN • NO ARTIFICIAL FLAVORS" — catatan: butir "ZERO…" TERCATAT TERPOTONG dengan elipsis di sumber observasi; teks lengkap butir itu TIDAK terekam — jangan dikarang (lihat §12).
- Hero yang dimaksud di atas terlihat di CSSDA capture; di sesi live, gambar hero besar gagal dimuat sehingga hero tidak ter-render penuh — lihat §12.
- Tombol: TIDAK ADA tombol CTA di dalam hero yang teramati (tombol "OUR PRODUCTS" ada di nav, bukan di hero).

### 7.4 Section kuning cerah (di bawah hero)
- Latar: kuning cerah.
- Display type putih RAKSASA (teks persisnya TIDAK terekam — jangan dikarang; lihat §12).
- Pack produk (gambar pack; rasa/varian pada pack TIDAK terekam).

### 7.5 Intro "Taste the scandal" + flavours grid
- Intro, verbatim: "Taste the scandal"
- Flavours grid — 4 produk, nama verbatim:
  1. "Ancho Kimchi"
  2. "Nashville Hot Chicken"
  3. "Buffalo"
  4. "Lemon Pepper"
- Deskripsi grid, verbatim: "Jumbo roasted peanuts"
- Klaim, verbatim: "7g protein, 2g fiber, 2g carbs", "Wing flavoured", "Vegan", "Keto", "XL Virginia peanuts"
- Pemetaan klaim ke masing-masing produk TIDAK terekam (klaim tercatat sebagai daftar, bukan per produk) — jangan dikarang.

### 7.6 Section "Our Products" (section dalam halaman, href "#")
- Produk yang ditampilkan, nama verbatim (8 produk):
  1. "Original"
  2. "Mango Habanero"
  3. "Strawberry Reaper"
  4. "Pineapple Jalapeno"
  5. "Raspberry Chipotle"
  6. "Blueberry Ghost"
  7. "Blackberry Serrano"
  8. "Cranberry Cayenne"
- Harga, deskripsi, dan gambar tiap produk TIDAK terekam — jangan dikarang (lihat §12).
- Catatan: kedelapan nama ini TIDAK ada yang sama dengan keempat nama di flavours grid §7.5. Apakah ini section yang sama dengan grid §7.5 atau section berbeda BELUM PASTI — lihat §12.

### 7.7 Testimoni (4 testimoni)
- Jumlah: 4 testimoni.
- Teks yang terekam verbatim (2 dari 4):
  1. "It was a religious experience"
  2. "So good, I felt guilty"
- Teks testimoni ke-3 dan ke-4 TIDAK terekam (sumber hanya menulis "dst.") — jangan dikarang.
- Nama/attribution pemberi testimoni TIDAK terekam — jangan dikarang.

### 7.8 Section artikel "Scandal Pages" (di homepage)
- Jumlah: 4 artikel.
- Judul yang terekam verbatim (2 dari 4):
  1. "Your new favorite way to procrastinate"
  2. "The science of spice"
- Judul artikel ke-3 dan ke-4 TIDAK terekam — jangan dikarang.
- Tanggal, author, ringkasan, dan gambar artikel TIDAK terekam — jangan dikarang.

### 7.9 Blok interaktif "image too spicy! CENSORED"
- Teks, verbatim: "image too spicy! CENSORED"
- Model interaksi persisnya (apa yang terjadi saat diklik/di-hover) TIDAK terekam — hanya tercatat sebagai "blok interaktif". Jangan dikarang (lihat §12).

### 7.10 CTA "OUR PRODUCTS"
- Teks, verbatim: "OUR PRODUCTS"
- CTA ini tercatat sebagai section/CTA tersendiri di akhir halaman (sebelum footer). Tujuan tautannya TIDAK terekam — jangan dikarang.

### 7.11 Footer
- Signup newsletter: ADA di footer (tidak disubmit saat observasi). Field, label, dan teks tombol TIDAK terekam — jangan dikarang.
- Teks, verbatim: "our spicy selves are on the shelves"
- Display raksasa, verbatim: "SCANDALOUSLY SPICY"
- Teks, verbatim: "TASTE THE SCANDAL"
- Tautan sosial, email, telepon, alamat, baris copyright, dan tautan legal TIDAK terekam — jangan dikarang (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Loader: frame cream membulat + border pink-salmon + logo tengah + persen kiri-bawah; macet di 100% di sesi ini karena gambar hero gagal dimuat (lihat §7.1).
- Marquee: strip tipis dengan teks klaim yang berjalan (animasi marquee; kecepatan dan arah tidak terekam detail).
- Parallax: kacang-kacang melayang di sekitar karakter hero bergerak mengikuti scroll (parallax). Besaran gerak tidak terekam.
- Flavours grid: grid 4 produk (bukan carousel — tidak ada panah/dot yang teramati).
- Blok "image too spicy! CENSORED": interaktif — model persisnya tidak terekam.
- Tombol search pink: ada di nav; perilaku kliknya tidak teramati.
- Tombol "OUR PRODUCTS" (nav): href "#" — ke section dalam halaman.
- State komponen: loading state teramati (loader; macet di 100%). Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA yang teramati di situs ini. Hover state tidak diverifikasi sistematis.
- Animasi: marquee + parallax kacang melayang. Tidak ada teks scramble/glitch yang teramati.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader (frame cream) | load | Klaim lama: frame cream membulat + border pink-salmon + logo tengah + persen kiri-bawah, macet di 100%. Observasi live 23 Nov: load seketika, tidak ada preloader yang teramati, hero ter-render penuh | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov, batch 24) |
| 2 | Hero statis saat diam (tanpa autoplay) | — | Hero statis selama tunggu 5 detik — tidak ada gerakan di atas halaman; gerak hero bersifat scroll-driven, bukan autoplay | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 3 | Marquee strip klaim | auto | Teks klaim berjalan ("no artificial flavors • gluten free • ZERO GRAMS SUGAR PER SERVING • Vegan ingredients • 2 grams of fiber • 7 grams plant-based protein"); posisi teks berbeda antar screenshot berjarak menit, jadi bergerak; kecepatan tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 4 | Parallax kacang melayang | scroll | Kacang-kacang melayang di sekitar karakter hero bergerak mengikuti scroll (parallax); besaran gerak tidak terekam; tidak teramati ulang di observasi 23 Nov | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Showcase produk pinned ganti rasa per scroll | scroll | Showcase pinned berganti rasa per langkah scroll — Kimchi (merah terang, kata raksasa "KIMCHI") → Nashville Hot Chicken (merah bata, "CHICKEN") → Original Buffalo (oranye gosong, "BUFFALO"); panel berikutnya meluncur masuk dari kanan bawah dan pack miring di tengah scroll; panel terus settle setelah scroll berhenti (scroll-jacked / inertial); warna latar, kata raksasa, pack dan deskripsi semuanya berubah per rasa | settle ~3 detik setelah scroll berhenti; easing tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 6 | Mega-menu "OUR PRODUCTS" | hover | Hover "OUR PRODUCTS" di nav membuka mega-menu empat rasa (Ancho Kimchi, Nashville Hot Chicken, Original Buffalo, Lemon Pepper, masing-masing dengan karakter kacang) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 7 | Starburst kuning "BUY NOW" berputar | hover | Hover starburst kuning "BUY NOW" di halaman produk memutarnya (teksnya terbalik/diagonal setelah hover) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 8 | Hover pack produk | hover | Hover pack tidak menunjukkan perubahan yang jelas | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 9 | Navigasi ke halaman produk + muat gambar pack | klik | Klik "original buffalo" bernavigasi seketika ke /original-buffalo; halaman pertama ter-render oranye solid dan gambar pack butuh waktu untuk muncul (dua gambar sempat dilaporkan gagal load, lalu termuat); halaman produk menampilkan "B" raksasa, "ORIGINAL BUFFALO", karakter kacang, Nutrition Facts ("170" kalori) | gambar pack muncul ~5–10 detik setelah navigasi; easing tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 10 | Switch ukuran pack "5oz / 1oz" | klik | Klik switch melingkar "5oz / 1oz" seketika mengganti pack ke versi 1 oz ("NET WT 1 OZ (28G)") di frame yang tertangkap | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov, batch 24) |
| 11 | Blok "image too spicy! CENSORED" | klik | Blok interaktif; model persisnya tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik blok dan catat apa yang terjadi |
| 12 | Tombol search pink | klik | Tombol search ada di nav; perilaku kliknya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol search dan catat perilakunya |
| 13 | Animasi scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah ada teks scramble/glitch |
| 14 | Tujuan "BUY NOW" | klik | Tidak diklik — langkah pembelian; tujuan dan perilakunya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat tujuan tautan "BUY NOW" tanpa menyelesaikan pembelian |
| 15 | Animasi halaman Scandal Pages / Our Story / Press / Contact | — | Isi dan animasi halaman-halaman tersebut tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka keempat halaman dan catat animasinya |
| 16 | Halaman rasa lain (selain Original Buffalo) | klik | Halaman rasa lain (Kimchi, Nashville Hot Chicken, Lemon Pepper) tidak dibuka; animasi/transisinya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman rasa lain dan catat animasinya |
| 17 | Kecepatan marquee klaim | auto | Marquee terverifikasi bergerak (baris 3), tetapi kecepatannya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur kecepatan marquee (mis. px/detik atau waktu satu putaran) |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi (menu → halaman; "OUR PRODUCTS" → section dalam halaman; footer newsletter — tidak disubmit saat observasi, jadi alur submitnya tidak teramati).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat secara eksplisit di sumber (research dan Fase 0 tidak menyebut ukuran layar). Layout desktop/tablet/mobile BELUM TERVERIFIKASI secara terpisah — jangan ditebak dari satu ukuran layar. (Tidak ada menu hamburger yang teramati di ukuran yang diamati; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada keranjang, checkout, atau harga jual yang terlihat (bukan e-commerce dalam tampilan ini).
- Tidak ada form kontak yang teramati (hanya signup newsletter di footer, yang field-nya tidak terekam).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada akun/login, langganan berbayar, atau paywall.
- Tidak ada pagination, "load more", atau infinite scroll yang teramati; tidak ada filter/sort; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang teramati; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar atau widget chat yang teramati.
- Tidak ada tombol CTA di dalam hero yang teramati.

## 12. YANG BELUM PASTI
- Revisi 23 Nov (observasi live, batch 24): klaim loader lama (frame cream membulat, macet di 100%) TIDAK terverifikasi — load seketika tanpa preloader yang teramati dan hero ter-render penuh. Hero tidak punya gerakan autoplay — geraknya scroll-driven; implikasi gerak kontinu di hero pada dokumen lama tidak berlaku. Teks marquee lengkap kini terverifikasi ("no artificial flavors • gluten free • ZERO GRAMS SUGAR PER SERVING • Vegan ingredients • 2 grams of fiber • 7 grams plant-based protein") — butir "ZERO…" lama terpecahkan; kecepatan marquee belum terukur. "OUR PRODUCTS" di nav membuka mega-menu empat rasa saat hover — klaim lama href "#" ke section dalam halaman tidak berlaku. Gambar pack halaman produk tidak ter-render pada first paint (muncul ~5–10 detik setelah navigasi).
- Loader: macet di 100% di sesi ini (gambar hero besar gagal dimuat); perilaku loader yang dimaksud setelah 100% (hilang/masuk hero) tidak teramati sampai selesai. Hero live tidak ter-render penuh di sesi ini — tampilan hero yang dimaksud diambil dari CSSDA capture, bukan dari render live.
- Butir marquee "ZERO…" tercatat terpotong dengan elipsis; teks lengkapnya tidak terekam.
- Teks display putih raksasa di section kuning (§7.4) tidak terekam.
- Hubungan antara flavours grid 4 produk (§7.5: Ancho Kimchi, Nashville Hot Chicken, Buffalo, Lemon Pepper) dan daftar 8 produk (§7.6: Original, Mango Habanero, Strawberry Reaper, Pineapple Jalapeno, Raspberry Chipotle, Blueberry Ghost, Blackberry Serrano, Cranberry Cayenne) belum pasti — apakah satu section yang sama atau dua section berbeda; kedelapan nama tidak ada yang sama dengan keempat nama grid.
- Pemetaan klaim ("7g protein, 2g fiber, 2g carbs", "Wing flavoured", "Vegan", "Keto", "XL Virginia peanuts") ke masing-masing produk tidak terekam.
- Harga dan deskripsi tiap produk (baik grid 4 maupun daftar 8) tidak terekam.
- Teks testimoni ke-3 dan ke-4 tidak terekam; attribution testimoni tidak terekam.
- Judul artikel ke-3 dan ke-4 di section "Scandal Pages" tidak terekam; tanggal/author/ringkasan artikel tidak terekam.
- Model interaksi blok "image too spicy! CENSORED" tidak terekam.
- Field, label, dan teks tombol signup newsletter footer tidak terekam.
- Isi halaman Scandal Pages (/scandal-pages) tidak terekam — hanya URL-nya yang terverifikasi. Isi halaman Our Story, Press, dan Contact Us tidak terekam; URL Our Story/Press/Contact Us mengikuti pola (/our-story, /press, /contact-us) dan tidak diverifikasi satu per satu.
- Tautan sosial, email, telepon, alamat, baris copyright, dan tautan legal di footer tidak terekam.
- Perilaku klik tombol search pink tidak teramati.
- Layout tablet/mobile belum terverifikasi; ukuran viewport observasi tidak tercatat.
- Foto/gambar berhak cipta (karakter kacang, pack produk, foto artikel) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (bentuk/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada yang teramati — konten tercatat statis.
