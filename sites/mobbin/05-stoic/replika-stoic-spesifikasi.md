# SPESIFIKASI REPLIKA — ArcadeNine Press (iOS, paywall)
# URL ScreenShelf: https://arcadeninepress.example
# JENIS: SATU SCREEN aplikasi iOS — penawaran langganan ArcadeNine Press / paywall, overlay layar penuh (BUKAN website)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:17 WIB; Fase 0 19:31–19:41 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/mobbin-research-2026-11-22.md (§5)
#         ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md (§05)
# Catatan: situs live ArcadeNine Press TIDAK BISA diverifikasi — arcadeninepress-app.example tidak resolve
# (DNS error) dan arcadeninepress.example adalah halaman domain-for-sale a domain registrar, bukan aplikasi.
# Semua fakta di bawah ini berasal dari capture ScreenShelf + deskripsi ScreenShelf saja.

---

## 1. IDENTITAS
- Nama aplikasi: ArcadeNine Press (ditulis "ArcadeNine Press" dengan huruf kecil + titik, sesuai nama di ScreenShelf dan di teks screen)
- URL ScreenShelf: https://arcadeninepress.example
- URL live aplikasi/situs: TIDAK TERVERIFIKASI — arcadeninepress-app.example tidak resolve (DNS error); arcadeninepress.example adalah halaman domain-for-sale a domain registrar, bukan aplikasi; ScreenShelf tidak menampilkan tautan ke situs brand.
- JENIS: SATU SCREEN aplikasi iOS — penawaran langganan ArcadeNine Press / paywall (subscription paywall / pricing), overlay layar penuh yang tampil selama onboarding. BUKAN website, BUKAN situs multi-halaman.
- Produk/alur: aplikasi journaling/self-reflection; paywall ArcadeNine Press layar penuh. Deskripsi ScreenShelf: "ArcadeNine Press subscription ArcadeNine Press with a free trial and feature highlights."
- Tag ScreenShelf: Subscription & Paywall, Segmented Control, Full-Screen Overlay, Onboarding, Scheduling, Subscribing & Upgrading.
- Tanggal observasi: 22 Nov 2026
- Harga di screen ini adalah SNAPSHOT 22 Nov 2026 (harga langganan dapat berubah; bukan harga live).

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Bukan situs satu halaman, bukan situs banyak halaman — ini satu screen aplikasi yang ditangkap di ScreenShelf. Tidak ada halaman lain yang ditiru dalam tugas ini.
- Tidak ada navigasi antar-halaman, tidak ada menu, tidak ada footer, tidak ada sitemap.
- Screen ini adalah overlay layar penuh (Full-Screen Overlay) — tampil di atas alur onboarding aplikasi.
- Yang bisa dicapai dari screen ini (menurut yang teramati): tombol tutup X (menutup overlay); kontrol tersegmentasi "ArcadeNine Press | ArcadeNine Press + AI" (memilih paket); tombol CTA di bawah area yang terlihat (labelnya TIDAK teramati — lihat §12).
- Halaman di balik login/paywall: screen ini SENDIRI adalah paywall — isi ArcadeNine Press di baliknya tidak teramati dan tidak ditiru.
- Sifat konten: STATIS (teks, harga, dan daftar fitur tetap pada saat observasi). Satu-satunya yang berpotensi dinamis: harga langganan (snapshot 22 Nov 2026) dan status pilihan pada kontrol tersegmentasi. Tidak ada video, audio, peta, 3D, atau embed. Tidak ada bahasa lain / multi-bahasa yang teramati. Tidak ada mode gelap/terang yang teramati. Tidak ada status bar iPhone yang tercatat dalam observasi (tidak ada di catatan research maupun Fase 0) — jangan ditambahkan.

## 3. PALET WARNA (perkiraan visual)
- Latar screen: abu sangat terang / off-white ~#F5F5F4–#F7F7F5 (perkiraan)
- Bentuk abstrak besar di belakang headline: abu samar ~#E8E8E6–#EDEDEB (perkiraan), sangat redup, nyaris menyatu dengan latar
- Teks utama/headline: hitam ~#111111–#1A1A1A (perkiraan)
- Teks sekunder/subtext: abu sedang ~#8A8A8A–#9A9A98 (perkiraan)
- Kartu fitur: putih ~#FFFFFF, dengan divider tipis abu ~#E5E5E3 (perkiraan)
- Aksen ungu (gradien): ungu ~#7C5CFF–#9B7BFF (perkiraan) — dipakai pada: pill terpilih kontrol tersegmentasi, frasa "36% off" di subtext, badge "AI", tombol CTA (gradien ungu)
- Teks di atas aksen ungu: putih ~#FFFFFF
- Tombol sparkle kecil: putih ~#FFFFFF (lingkaran putih di atas tepi atas tombol CTA)
- Ikon fitur: abu gelap/hitam ~#333333–#555555 (perkiraan) — tidak ada warna ikon yang tercatat pasti

## 4. TIPOGRAFI
- Satu keluarga font: sans-serif geometris/bulat modern, huruf kecil-kecil (sentence case) untuk headline dan teks isi — BUKAN huruf kapital semua.
- Headline: sans bold (berat bold, teramati), besar, rata kiri, dua baris: "Be more productive with ArcadeNine Press"
- Subtext: sans regular, ukuran kecil, abu, rata kiri: "with 36% off on ArcadeNine Press's ArcadeNine Press features." — frasa "36% off" berwarna ungu (aksen), sisanya abu.
- Judul fitur: sans medium/semibold (teramati), hitam, ukuran sedang.
- Deskripsi fitur: sans regular, ukuran kecil, abu.
- Badge "AI": sans kecil, putih di atas pill ungu.
- Harga: "Yearly + AI" (sans medium/semibold, hitam); "$99.99 annually ($8.33/month)" (sans regular/semibold, hitam/abu — bobot persisnya tidak tercatat); "Cancel anytime" (sans regular kecil, abu).
- Kontrol tersegmentasi: sans medium, opsi terpilih putih di atas pill gradien ungu, opsi tidak terpilih abu/hitam di atas latar terang.
- Tidak ada nama font yang dipublikasikan di ScreenShelf — jangan karang nama font; pakai sans-serif sistem yang mirip (mis. -apple-system / system sans / system sans).
- Radius sudut: besar/membulat — kontrol tersegmentasi berbentuk pill, kartu fitur membulat, tombol CTA membulat (radius persis tidak tercatat; perkiraan: pill ~999 px, kartu ~16–20 px, CTA ~16 px).
- Bayangan: kartu fitur tampak datar dengan divider tipis; bayangan lembut mungkin ada tapi tidak tercatat pasti — jangan dilebih-lebihkan.
- Divider: garis hairline tipis antar baris fitur di dalam kartu putih.

## 5. LAYOUT UMUM
- Format: SATU SCREEN portrait (format layar ponsel), TANPA frame ponsel. Build adalah satu file HTML portrait — bukan halaman web desktop.
- Latar: abu sangat terang/off-white, full-bleed.
- Bentuk abstrak abu besar yang samar di belakang headline (dekorasi latar, bukan foto).
- Urutan vertikal (atas ke bawah): kontrol tersegmentasi + tombol tutup X → headline → subtext → daftar fitur (kartu putih) → blok harga → tombol CTA (gradien ungu) dengan tombol sparkle putih kecil yang tumpang tindih di tepi atasnya.
- Padding sisi: sedang (perkiraan ~20–24 px); konten tidak menempel ke tepi layar.
- Jarak antar-blok: sedang; daftar fitur adalah satu kartu putih berisi tiga baris dengan divider tipis.

## 6. URUTAN SECTION PER HALAMAN
Satu screen, atas ke bawah (tidak ada section halaman web — ini urutan blok dalam screen):
1. Bar atas: kontrol tersegmentasi "ArcadeNine Press | ArcadeNine Press + AI" + tombol tutup X
2. Headline + subtext
3. Daftar fitur (kartu putih, 3 baris)
4. Blok harga ("Yearly + AI" / "$99.99 annually ($8.33/month)" / "Cancel anytime")
5. Tombol CTA (gradien ungu, dengan tombol sparkle putih kecil di tepi atasnya) — label CTA TIDAK teramati (terpotong di bawah area yang terlihat)

## 7. PER SECTION
### 7.1 Bar atas — kontrol tersegmentasi + tombol tutup
- Kontrol tersegmentasi berbentuk pill, dua opsi, teks persis: "ArcadeNine Press" | "ArcadeNine Press + AI".
- Opsi terpilih: "ArcadeNine Press + AI" — tampil sebagai pill gradien ungu dengan teks putih.
- Opsi tidak terpilih: "ArcadeNine Press" — tampil sebagai teks abu/hitam di atas latar terang (bentuk pill latar tidak tercatat pasti).
- Tombol tutup: "X" (ikon silang) — posisinya di bar atas (di samping kontrol tersegmentasi, sesuai catatan Fase 0: "kontrol tersegmentasi … dan tombol tutup X").
- TIDAK ADA teks, logo, atau elemen lain yang tercatat di bar atas ini.

### 7.2 Headline + subtext
- Headline (sans bold, besar, rata kiri, hitam), verbatim, dua baris seperti terfoto:
  - "Be more productive with ArcadeNine Press"
- Subtext (sans regular kecil, abu, rata kiri), verbatim:
  - "with 36% off on ArcadeNine Press's ArcadeNine Press features."
  - Frasa "36% off" berwarna ungu (aksen); sisanya abu.
- Di belakang headline: bentuk abstrak besar abu samar (dekorasi latar).
- TIDAK ADA teks lain di blok ini.

### 7.3 Daftar fitur (kartu putih, 3 baris, divider tipis)
- Satu kartu putih berisi tiga baris fitur, masing-masing dengan ikon di kiri, judul + deskripsi, dan badge pill ungu kecil "AI" di kanan judul.
- Baris 1 — ikon pena:
  - Judul (verbatim): "Personalized Reflections"
  - Deskripsi (verbatim): "Get custom prompts based on your focuses by Seneca, Marcus Aurelius, and more"
  - Badge: "AI"
- Baris 2 — ikon bohlam (lightbulb):
  - Judul (verbatim): "Reflective Analysis"
  - Deskripsi (verbatim, dari Fase 0): "Use AI to analyze your entries, uncover patterns and get follow-up prompts"
  - Badge: "AI"
- Baris 3 — ikon bel/awan (bell/cloud):
  - Judul (verbatim): "Smart Notifications"
  - Deskripsi (verbatim, TERPOTONG di capture — teks setelahnya tidak terbaca): "Get personalized notifications based on your…"
  - Badge: "AI"
- Baris ketiga TERPOTONG di capture — ujung deskripsinya tidak terbaca; JANGAN dikarang kelanjutannya.
- TIDAK ADA baris fitur keempat yang teramati; jangan ditambahkan.

### 7.4 Blok harga
- Teks persis, berurutan (di atas tombol CTA):
  - "Yearly + AI"
  - "$99.99 annually ($8.33/month)"
  - "Cancel anytime"
- Harga adalah SNAPSHOT 22 Nov 2026.
- TIDAK ADA harga lain yang teramati (mis. harga bulanan atau harga paket "ArcadeNine Press" tanpa AI tidak tercatat) — jangan ditambahkan.
- TIDAK ADA teks "free trial" yang teramati di screen ini — frasa "free trial" hanya ada di DESKRIPSI ScreenShelf ("ArcadeNine Press subscription ArcadeNine Press with a free trial and feature highlights."), bukan teks yang terlihat di screen; jangan ditulis sebagai teks screen.

### 7.5 Tombol CTA
- Tombol gradien ungu, lebar penuh (atau hampir penuh), membulat, di bawah blok harga.
- Label tombol: TIDAK TERAMATI — tombol berada di bawah area yang terlihat di capture ScreenShelf (terpotong). JANGAN dikarang labelnya.
- Di tepi atas tombol: satu tombol kecil berbentuk lingkaran putih dengan ikon sparkle (berkilau) — tumpang tindih di atas tepi atas tombol CTA.
- TIDAK ADA teks lain yang tercatat di blok ini.

## 8. KOMPONEN & INTERAKSI
- Kontrol tersegmentasi "ArcadeNine Press | ArcadeNine Press + AI": model interaksi yang teramati adalah PILIHAN TERPILIH ("ArcadeNine Press + AI" dipilih, tampil sebagai pill gradien ungu putih). Perilaku saat opsi lain diklik (apakah harga berubah, apakah ada animasi) TIDAK teramati — jangan ditebak; di replika, klik boleh mengganti pilihan visual saja (tanpa mengubah harga, karena harga paket "ArcadeNine Press" tanpa AI tidak tercatat).
- Tombol tutup X: menutup overlay (perilaku standar paywall; tujuan/isi setelah ditutup TIDAK teramati).
- Tombol CTA: label dan perilaku setelah diklik TIDAK teramati (terpotong). Di replika, tombol dirender sebagai bentuknya saja (gradien ungu + tombol sparkle) TANPA label yang dikarang; klik tidak mengarah ke mana pun.
- Tombol sparkle putih kecil: bentuk dan posisinya teramati (lingkaran putih di tepi atas CTA); fungsinya TIDAK tercatat — jangan ditebak.
- Daftar fitur: tampil semua sekaligus (bukan accordion, bukan carousel) — tiga baris dalam satu kartu putih dengan divider.
- Animasi: TIDAK ADA animasi yang teramati dari capture statis ScreenShelf — jangan ditambahkan animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang paywall dan amati teks saat load |
| 2 | Count-up harga ("$99.99 annually ($8.33/month)") | load | Harga tampil sebagai teks statis; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka paywall dan amati apakah harga berhitung naik |
| 3 | Transisi segmented control ("ArcadeNine Press" / "ArcadeNine Press + AI") | klik | "ArcadeNine Press + AI" terpilih sebagai pill gradien ungu; apakah harga berubah dan ada animasi saat opsi lain diklik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk "ArcadeNine Press" dan amati perubahan harga + transisinya |
| 4 | Animasi masuk overlay paywall (slide/fade) | load | Overlay tampil penuh di capture; gerak masuknya saat paywall muncul tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: picu paywall dari onboarding dan amati gerak masuknya |
| 5 | Animasi tombol sparkle / CTA | load | Tombol sparkle putih kecil dan CTA gradien ungu tampil statis; fungsi dan geraknya tidak tercatat; label CTA tidak teramati (terpotong) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati CTA lengkap dan apakah ada animasi pada tombolnya |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi iOS, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di iOS; amati respons ketuk pada kontrol tersegmentasi |

Batas observasi: sumbernya satu capture statis ScreenShelf (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: state terpilih teramati pada kontrol tersegmentasi ("ArcadeNine Press + AI"). State kosong/loading/error/hover/nonaktif TIDAK teramati di screen ini. Tidak ada filter/sort/search, pagination, atau "load more" di screen ini.
- Ikon: pena (Personalized Reflections), bohlam (Reflective Analysis), bel/awan (Smart Notifications) — bentuk ikon dicatat dari deskripsi, bukan dari gambar ikon yang bisa disalin; di replika pakai ikon garis sederhana yang paling mirip.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini. Satu-satunya alur yang tersirat: pengguna melihat paywall selama onboarding → memilih paket di kontrol tersegmentasi → (CTA, tidak teramati) → atau menutup dengan X.
- Tidak ada transaksi yang bisa diselesaikan dari observasi ini; tidak ada form yang dikirim saat observasi.
- Catatan: deskripsi ScreenShelf menyebut "free trial", tapi tidak ada teks atau langkah free trial yang teramati di screen — alur trial TIDAK bisa ditulis dari observasi ini.

## 10. RESPONSIF
- Screen ini HANYA diamati sebagai SATU CAPTURE portrait aplikasi iOS di ScreenShelf (ukuran layar ponsel). Tidak ada tampilan desktop/tablet — screen ini memang bukan website, jadi tidak ada layout desktop/tablet yang perlu ditiru.
- Perilaku di ukuran layar ponsel lain (mis. iPhone SE vs Pro Max) TIDAK terverifikasi — jangan ditebak; replika memakai lebar portrait tetap (~390 px, lebar iPhone standar) dengan tinggi yang menampung seluruh konten yang teramati.
- Bagian bawah screen (CTA dan sekitarnya) TERPOTONG di capture — lihat §12.

## 11. YANG TIDAK ADA
- Tidak ada status bar iPhone yang tercatat dalam observasi (tidak ada jam "9:41", sinyal, atau baterai di catatan) — jangan ditambahkan.
- Tidak ada logo/wordmark ArcadeNine Press yang tercatat di screen ini — jangan ditambahkan.
- Tidak ada tab bar, tidak ada header aplikasi, tidak ada menu navigasi.
- Tidak ada form, kolom pencarian, newsletter, keranjang, atau checkout di screen ini.
- Tidak ada harga paket "ArcadeNine Press" (tanpa AI) yang tercatat — jangan ditambahkan.
- Tidak ada teks "free trial" di screen (hanya di deskripsi ScreenShelf) — jangan ditulis sebagai teks screen.
- Tidak ada popup, modal tambahan, atau banner cookie di screen ini.
- Tidak ada video, audio, peta, 3D, atau embed.
- Tidak ada footer, tautan legal, atau kontak di screen ini.
- Tidak ada pagination, "load more", infinite scroll, filter/sort/search di screen ini.

## 12. YANG BELUM PASTI
- Label tombol CTA — TIDAK TERAMATI (tombol berada di bawah area yang terlihat di capture ScreenShelf). JANGAN dikarang. Di replika, tombol dirender tanpa label.
- Isi di bawah CTA (jika ada teks kecil, tautan legal, atau tombol lain di bawah CTA) — TIDAK TERAMATI, terpotong.
- Deskripsi lengkap baris "Smart Notifications" — terpotong di "Get personalized notifications based on your…" (tanda "…" adalah penanda terpotong, bukan bagian teks asli). Kelanjutannya TIDAK diketahui.
- Apakah ada baris fitur keempat di bawah "Smart Notifications" — TIDAK TERAMATI (area di bawahnya terpotong).
- KONFLIK CATATAN tentang subtext: file research menulis subtext lengkap "with 36% off on ArcadeNine Press's ArcadeNine Press features." (dengan kata "with" di depan), sedangkan catatan Fase 0 menulisnya sebagai "36% off on ArcadeNine Press's ArcadeNine Press features." (tanpa "with"). Spesifikasi ini mengikuti file research (yang lebih rinci dan menulis frasa "36% off" berwarna ungu) — konflik dicatat di sini untuk verifikasi ulang di capture ScreenShelf.
- Warna dan bentuk persis ikon fitur (pena, bohlam, bel/awan) — hanya jenis ikonnya yang tercatat; detail bentuknya tidak terverifikasi.
- Fungsi tombol sparkle putih kecil di atas CTA — tidak tercatat.
- Perilaku klik pada kontrol tersegmentasi (apakah harga berubah saat memilih "ArcadeNine Press") — tidak teramati; harga paket "ArcadeNine Press" tanpa AI tidak tercatat.
- Hex semua warna adalah PERKIRAAN VISUAL dari capture ScreenShelf — ScreenShelf tidak mempublikasikan hex atau nama font; jangan klaim sebagai nilai stylesheet.
- Situs/aplikasi live ArcadeNine Press TIDAK BISA diverifikasi (arcadeninepress-app.example DNS error; arcadeninepress.example halaman domain-for-sale a domain registrar) — tidak ada observasi live, tidak ada animasi/interaksi live yang teramati, dan tidak ada perbandingan live yang bisa dilakukan. Semua fakta bersumber dari capture + deskripsi ScreenShelf.
- Harga "$99.99 annually ($8.33/month)" adalah SNAPSHOT 22 Nov 2026 — harga dapat berubah; bukan harga live.
- Tidak ada foto berhak cipta di screen ini yang perlu diganti — latar hanya bentuk abstrak abu samar; di replika bentuk itu dibuat sebagai gradien/bentuk CSS (pengganti dekoratif) dan dicatat sebagai pendekatan di laporan verifikasi.
- Halaman di balik paywall (isi ArcadeNine Press aplikasi): tidak teramati, tidak ditiru.
