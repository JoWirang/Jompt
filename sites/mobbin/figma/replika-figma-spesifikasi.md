# SPESIFIKASI REPLIKA — Figma (layar sign-up mobile di dalam editor Figma)
# URL layar Mobbin: https://kinetixops14.example
# URL live brand: https://kinetixops14.example
# JENIS SITUS: Layar sign-up aplikasi mobile (account-creation / onboarding flow),
# di-capture sebagai screenshot editor desktop Figma yang berisi desain mobile portrait
# di dalamnya. Target replika adalah LAYAR SIGN-UP MOBILE di dalam frame — BUKAN UI
# editor Figma dan BUKAN homepage kinetixops14.example.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch homepage + halaman Mobbin).
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin 1440×900).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0,
# bukan nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan Figma.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/23-figma/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0).
# KONFLIK SUMBER (lihat section 12): catatan Fase 1 Tole mendeskripsikan HOMEPAGE
# kinetixops14.example (landing page panjang), sedangkan capture Mobbin Fase 0 menampilkan
# screenshot editor Figma berisi layar sign-up mobile. Build mengikuti FASE 0.

---

## 1. IDENTITAS
- Nama situs: Figma
- URL layar Mobbin: https://kinetixops14.example
- URL live brand: https://kinetixops14.example
- JENIS SITUS: Layar sign-up aplikasi mobile (account-creation / onboarding flow) — Mobbin menandai capture ini dengan tag "Adding & Creating". Layar ini terlihat di dalam screenshot editor desktop Figma (frame "iPhone 16"), bukan sebagai halaman web mandiri.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole (text fetch homepage kinetixops14.example, 55 baris, + halaman detail Mobbin) dan Fase 0 (pembukaan layar Mobbin di browser, capture 1440×900).

## 2. PETA SITUS
- Arsitektur: SATU LAYAR (single mobile screen) di dalam satu frame desain. Bukan satu halaman web panjang dan bukan situs banyak halaman — yang ditiru adalah satu layar sign-up mobile portrait di dalam frame iPhone.
- Konteks capture (BUKAN target replika — hanya konteks visual): screenshot editor desktop Figma. UI editor yang terlihat di capture:
  - Top bar: "Figma, Pages, Layers, Assets, Local variables, # Untitled, Drafts, Untitled, Frame 2, Header (iPhone), [0.42x], Invite friends, iPhone 16".
  - Panel Layers kiri: "iPhone 16 - 1, Activities, Dashboard, Chat, Sign In, Checkout, Booking, Ecommerce, Social feed, Page 1, Top Bar, App Bar, App".
  - Canvas kanan kosong putih hanya dengan satu garis horizontal.
  - UI editor ini TIDAK dibangun — hanya layar sign-up mobile di dalam frame yang dibangun.
- Halaman di balik login/paywall: tidak relevan — targetnya adalah satu layar desain di dalam file Figma, bukan halaman web yang bisa dibuka.
- Sifat konten: konten STATIS (satu layar sign-up, teks tetap). Tidak ada video, audio, peta, 3D, atau embed yang teramati di layar ini. Tidak ada live data. Bahasa: Inggris saja seperti yang teramati. Tidak ada mode gelap/terang yang teramati di layar sign-up itu sendiri (frame mobile hitam dengan konten putih — itu warna frame/desain, bukan toggle tema).
- Catatan: catatan Fase 1 Tole mendeskripsikan kinetixops14.example sebagai situs banyak halaman (homepage + pricing + signup + footer) — itu halaman lain, bukan capture ini; lihat section 12.

## 3. PALET WARNA (semua hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet)
- Frame mobile: hitam — perkiraan visual #000000 (frame mobile hitam dengan konten putih).
- Konten layar: latar putih — perkiraan visual #ffffff; teks hitam — perkiraan visual #111111.
- Tombol "Continue": hitam — perkiraan visual #000000, teks putih — perkiraan visual #ffffff.
- Tombol "Continue with Google" / "Continue with Apple": latar putih — perkiraan visual #ffffff, border abu muda — perkiraan visual #e0e0e0, teks hitam — perkiraan visual #111111.
- Teks legal bawah ("You agree to our Terms of Service / Privacy Policy"): abu — perkiraan visual #767676.
- Pembagi "or": garis abu muda — perkiraan visual #e0e0e0, teks abu — perkiraan visual #767676.
- Field email: border abu — perkiraan visual #d0d0d0, latar putih — perkiraan visual #ffffff.
- Konteks capture (bukan target): panel UI Figma abu gelap/hitam — perkiraan visual #2c2c2c, canvas putih — perkiraan visual #ffffff.
- Tidak ada warna aksen lain yang teramati di layar sign-up ini. Warna lima aksen Figma (merah hangat, oranye, ungu, hijau, biru) yang disebut catatan Tole berasal dari homepage kinetixops14.example, BUKAN dari layar sign-up ini — tidak dipakai di build.
- Tidak ada nama font yang dipublikasikan Figma; tidak ada hex yang dipublikasikan Figma.

## 4. TIPOGRAFI
- Satu keluarga sans-serif modern yang bersih di seluruh layar sign-up (perkiraan visual — nama font tidak tercatat di kedua sumber, jangan dikarang).
- Headline "[…] an account": besar, tebal (bold, teramati) — ukuran relatif besar dibanding body.
- Sub-copy "[…]ail to sign up for this app": body regular, ukuran lebih kecil dari headline.
- Label/tombol: "Continue" (teks putih di tombol hitam), "Continue with Google", "Continue with Apple" — berat medium/regular (teramati), bukan extra-bold.
- Teks legal bawah: kecil, regular, abu.
- Alignment: tidak tercatat di kedua sumber — lihat section 12. (Di replika: headline/sub-copy/field/tombol rata kiri, pembagi "or" dan teks legal rata tengah — pendekatan, bukan hasil observasi.)
- Radius sudut: tombol dan field membulat sedang (perkiraan visual — nilai tidak tercatat).
- Bayangan: tidak teramati di layar sign-up ini.

## 5. LAYOUT UMUM
- Satu layar mobile portrait di dalam frame iPhone (frame bernama "iPhone 16" di panel Layers; frame hitam, konten putih).
- Layout vertikal satu kolom, dari atas ke bawah: nama aplikasi → headline → sub-copy → field email → tombol "Continue" → pembagi "or" → tombol "Continue with Google" → tombol "Continue with Apple" → teks legal di bawah.
- Tidak ada header/nav web, tidak ada footer web, tidak ada sidebar di layar sign-up itu sendiri.
- Sekitar 40% kiri frame mobile tersembunyi di balik panel Layers editor Figma pada capture — bagian itu TIDAK TERBACA dan dirender sebagai penanda di replika (lihat section 7 dan 12).

## 6. URUTAN SECTION PER HALAMAN
Layar sign-up mobile (satu layar, atas ke bawah):
1. Nama aplikasi ("[App] name" — sebagian tertutup panel Layers)
2. Headline ("[Create?] an account" — awal tertutup panel Layers)
3. Sub-copy ("[…]ail to sign up for this app" — awal tertutup panel Layers)
4. Field email (isi/placeholder berakhir "…m" — awal tertutup panel Layers)
5. Tombol "Continue" (hitam)
6. Pembagi "or"
7. Tombol "Continue with Google"
8. Tombol "Continue with Apple"
9. Teks legal "You agree to our Terms of Service / Privacy Policy"
- Tidak ada section lain di layar ini. Tidak ada header, hero, fitur, pricing, atau footer.

## 7. PER SECTION
### 7.1 Nama aplikasi
- Teks yang terlihat di capture: "[App] name" — sebagian tertutup panel Layers; nama aplikasi yang sebenarnya TIDAK TERBACA.
- Di replika dirender sebagai penanda "[App name — hidden behind Layers panel]", bukan teks karangan.
- Posisi: paling atas layar sign-up, di dalam frame mobile.

### 7.2 Headline
- Teks yang terlihat di capture: "[Create?] an account" — kata pertama tidak terbaca dengan pasti ("Create?" adalah tebakan dari catatan Fase 0, bukan teks terverifikasi); yang terbaca pasti adalah "an account".
- Di replika: penanda untuk kata pertama yang tersembunyi, diikuti teks verbatim "an account".
- Gaya: besar, tebal (bold, teramati).

### 7.3 Sub-copy
- Teks yang terlihat di capture: "[...]ail to sign up for this app" — awal kalimat tertutup panel Layers; yang terbaca pasti adalah "ail to sign up for this app" (kata yang berakhir "ail" kemungkinan "email", tapi itu TIDAK terverifikasi — jangan dilengkapi).
- Di replika: penanda untuk awal yang tersembunyi, diikuti teks verbatim "ail to sign up for this app" (ditampilkan dengan awalan "…" untuk menandai potongan).
- Gaya: body regular.

### 7.4 Field email
- Satu field input email. Isi/placeholder yang terlihat berakhir "…m" — awalnya tertutup panel Layers, tidak terbaca.
- Di replika: field dengan placeholder "…m" dan penanda bahwa awalnya tersembunyi.
- Gaya: field ber-border abu, latar putih, sudut membulat sedang (perkiraan visual).
- Label field, pesan error, dan perilaku validasi: TIDAK tercatat — lihat section 12.

### 7.5 Tombol "Continue"
- Teks (verbatim): "Continue".
- Gaya: tombol hitam penuh lebar, teks putih, sudut membulat sedang (perkiraan visual).
- Perilaku klik: tidak teramati (layar ini adalah desain statis di dalam file Figma, bukan halaman web yang berfungsi) — tombol di replika tidak mengirim apa pun.

### 7.6 Pembagi "or"
- Teks (verbatim): "or".
- Gaya: teks kecil abu di tengah, dengan garis di kiri-kanan (perkiraan visual).

### 7.7 Tombol "Continue with Google"
- Teks (verbatim): "Continue with Google".
- Gaya: tombol putih ber-border abu muda, teks hitam (perkiraan visual). Marka "G" Google di tombol TIDAK tercatat di Fase 0 — di replika dipakai huruf "G" sederhana sebagai stand-in dan dicatat sebagai perbedaan di laporan verifikasi.

### 7.8 Tombol "Continue with Apple"
- Teks (verbatim): "Continue with Apple".
- Gaya: tombol putih ber-border abu muda, teks hitam (perkiraan visual). Marka Apple di tombol TIDAK tercatat di Fase 0 — di replika dipakai siluet apel sederhana sebagai stand-in dan dicatat sebagai perbedaan di laporan verifikasi.

### 7.9 Teks legal
- Teks (verbatim): "You agree to our Terms of Service / Privacy Policy".
- Gaya: teks kecil abu, di bagian bawah layar.
- Apakah "Terms of Service" dan "Privacy Policy" adalah tautan: TIDAK tercatat — di replika ditampilkan sebagai teks biasa tanpa tautan (jangan mengarang navigasi).

## 8. KOMPONEN & INTERAKSI
- Field email: satu input teks (email). Placeholder/label, state fokus, state error: TIDAK tercatat.
- Tombol "Continue": tombol aksi utama (hitam). Perilaku setelah klik TIDAK teramati — layar ini desain statis; tidak ada alur yang bisa diverifikasi.
- Tombol "Continue with Google" / "Continue with Apple": tombol aksi sekunder (putih ber-border). Perilaku setelah klik TIDAK teramati.
- Pembagi "or": elemen statis.
- Teks legal: statis.
- Animasi: TIDAK ada animasi yang teramati di layar ini (capture statis).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 5 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Hero canvas floating cursors + shape motion | auto | Kursor melayang dan bentuk bergerak di kanvas hero, menyiratkan kolaborasi live | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Sections fade-in saat scroll | scroll | Section muncul dengan fade saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Resources carousel + "Slide 1 of 10" | klik | Carousel resources maju dengan kontrol panah dan indikator posisi | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Testimonial dan stat animate-in | scroll | Testimoni dan stat beranimasi masuk saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 7 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 8 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
- Tidak ada carousel, accordion, tab, filter, sort, pagination, atau "load more" di layar ini.
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat di kedua sumber.
- Semua tombol di replika adalah tombol statis (tidak mengirim form, tidak membuka halaman) — sesuai sifat layar sebagai desain statis di dalam file Figma.
## 9. ALUR (jika ada)
- Alur yang tersirat dari layar (bukan alur yang teramati berfungsi): isi email → "Continue" → (lanjut ke langkah sign-up berikutnya, tidak terlihat) — ATAU masuk via Google / Apple.
- Langkah setelah "Continue" TIDAK terlihat di capture (hanya satu layar yang di-capture) — jangan dibangun.
- Tidak ada form lain, keranjang, checkout, atau pencarian di layar ini.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Target replika adalah SATU layar mobile portrait di dalam frame iPhone (frame "iPhone 16" menurut panel Layers). Itu satu-satunya ukuran yang teramati.
- Tampilan desktop/tablet dari layar sign-up ini TIDAK teramati — layar ini adalah desain mobile, bukan halaman web responsif.
- Konteks capture desktop (editor Figma 1440×900) TIDAK dibangun — hanya layar mobile di dalam frame yang dibangun.
- Perilaku di viewport lain: BELUM TERVERIFIKASI — jangan ditebak.

## 11. YANG TIDAK ADA
- TIDAK ADA UI editor Figma di replika (top bar "Figma, Pages, Layers…", panel Layers, canvas) — itu konteks capture, bukan target replika.
- TIDAK ADA homepage kinetixops14.example di replika (hero "Move fast in the right direction on an AI-native canvas.", AI collaborator, workspace, precision, consistency, proof "95% of the Fortune 500", resources carousel) — itu halaman lain dari catatan Tole, bukan capture ini (lihat section 12).
- TIDAK ADA tombol CTA lain, form lain, popup, modal, banner cookie, newsletter, kolom pencarian, keranjang, atau checkout di layar sign-up ini.
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di layar ini.
- TIDAK ADA pengalih bahasa atau toggle gelap/terang di layar ini.
- TIDAK ADA nama aplikasi, awal headline, awal sub-copy, atau awal placeholder email yang lengkap — bagian itu tertutup panel Layers dan TIDAK dikarang; dirender sebagai penanda.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENGULANG stat "95% of the Fortune 500" di bawah hero dan "memperbaiki" carousel — itu instruksi format audit lama untuk homepage, BUKAN layar ini. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan apa pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole mendeskripsikan HOMEPAGE kinetixops14.example — hero "The full-stack creative canvas" / "Move fast in the right direction on an AI-native canvas.", "Your built-in creative collaborator", "One workspace for your entire product development process.", "Powerfully expressive. Incredibly precise.", "Start with design context. Build with consistency.", "The products you love are designed in Figma", testimonial Francisco Seiz (Senior Design Director, Code and Theory), stat "95% of the Fortune 500 uses Figma" ("Based on data from March 2025"), dan resources carousel "Explore what you can do in Figma." (10 slide, kartu pertama "UI kits", caption "Components for chips, cards, tiles, and checkboxes"). Capture Mobbin Fase 0 menampilkan hal yang BERBEDA: screenshot editor Figma berisi layar sign-up mobile. Build mengikuti FASE 0 (observasi visual langsung atas capture Mobbin). Isi homepage Tole TIDAK dibangun pada pass ini; kalau homepage kinetixops14.example mau direplika, itu pekerjaan terpisah dengan observasi sendiri.
- Nama aplikasi: TIDAK TERBACA (~40% kiri frame tertutup panel Layers). Di replika hanya penanda.
- Kata pertama headline: "[Create?]" — tidak terverifikasi; yang pasti hanya "an account". Di replika hanya penanda + "an account".
- Awal sub-copy: tidak terbaca; yang pasti hanya "ail to sign up for this app". Kata yang berakhir "ail" kemungkinan "email" tapi TIDAK terverifikasi — jangan dilengkapi.
- Placeholder/isi field email: hanya akhiran "…m" yang terlihat; awalnya tidak terbaca.
- Label field email, pesan error, dan perilaku validasi: tidak tercatat.
- Apakah "Terms of Service" / "Privacy Policy" adalah tautan dan ke mana: tidak tercatat.
- Marka "G" Google dan marka Apple pada tombol: tidak tercatat di Fase 0 — stand-in di replika (lihat laporan verifikasi).
- Alignment teks (rata kiri/kanan/tengah) di layar sign-up: tidak tercatat di kedua sumber; penataan di replika adalah pendekatan.
- Ukuran font persis, jarak baris, padding layar, radius sudut persis: tidak tercatat; nilai di replika adalah perkiraan visual.
- Status bar iOS (jam, sinyal, baterai) di dalam frame: tidak tercatat di Fase 0 — replika memakai Dynamic Island generik iPhone 16 tanpa jam/baterai (jangan mengarang angka jam/baterai).
- Layer "Top Bar" dan "App Bar" (dari panel Layers) — isi dan posisinya di dalam frame tidak teramati rinci; tidak dibangun sebagai elemen terpisah.
- Canvas kanan editor (kosong putih, satu garis horizontal) — konteks capture, tidak dibangun.
- Judul halaman (title tag): tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Semua nilai hex: perkiraan visual dari capture Fase 0, bukan nilai stylesheet. Tidak ada hex atau nama font yang dipublikasikan Figma.
- Perilaku tablet/desktop layar sign-up ini: belum terverifikasi.
- Perbandingan berdampingan LIVE (replika vs capture Mobbin dibuka bersamaan) TIDAK dilakukan pada pass ini — lihat laporan verifikasi.
- Foto/gambar berhak cipta: tidak ada foto di layar sign-up ini; tidak ada gambar yang disalin.
