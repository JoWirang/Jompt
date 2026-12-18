# PROMPT FINAL — REPLIKA 1:1 Figma (layar sign-up mobile)
# URL layar Mobbin: https://kinetixops14.example
# URL live brand: https://kinetixops14.example
# JENIS SITUS: Layar sign-up aplikasi mobile (account-creation / onboarding flow),
# di-capture sebagai screenshot editor desktop Figma berisi desain mobile portrait.
# Target replika: LAYAR SIGN-UP MOBILE di dalam frame — BUKAN UI editor Figma,
# BUKAN homepage kinetixops14.example.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch homepage + halaman Mobbin) |
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet.
# Spesifikasi lengkap: replika-figma-spesifikasi.md. Laporan perbedaan:
# replika-figma-laporan-beda.md. Replika hasil build: figma/index.html.
# KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE kinetixops14.example, sedangkan
# capture Mobbin Fase 0 menampilkan screenshot editor Figma berisi layar sign-up
# mobile. Replika ini mengikuti FASE 0. Isi homepage Tole TIDAK dibangun di sini.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang layar
sign-up mobile Figma (capture Mobbin https://kinetixops14.example)
agar SAMA PERSIS 1:1 dengan yang terlihat di capture — tampilan, teks, warna, layout,
dan komponen — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Continue with Google" tetap begitu. "You agree to our Terms
  of Service / Privacy Policy" tetap begitu. "an account" dan "ail to sign up for this
  app" tetap terpotong seperti tercatat — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang terverifikasi di layar ini; jangan
  mengarang "perbaikan" apa pun.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Tidak ada angka/harga/tanggal yang terverifikasi di
  layar ini.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah UI editor Figma
  (top bar, panel Layers, canvas) dan JANGAN tambah konten homepage kinetixops14.example (hero,
  stat "95% of the Fortune 500", resources carousel) — keduanya BUKAN target replika,
  meskipun catatan/generation prompt lama Tole menyebutnya. Jangan "memperbaiki" apa pun
  dari rekomendasi audit format lama Tole.
- JANGAN MENGARANG BAGIAN YANG TERTUTUP. Sekitar 40% kiri frame mobile tertutup panel
  Layers di capture: nama aplikasi, kata pertama headline, awal sub-copy, dan awal
  field email TIDAK TERBACA. Render semuanya sebagai penanda "[hidden]" / "[App name —
  hidden behind Layers panel]", BUKAN teks karangan. Jangan melengkapi "an account"
  menjadi "Create an account" dan jangan melengkapi "…ail" menjadi "email" tanpa
  verifikasi.
- JANGAN UBAH MODEL INTERAKSI. Layar ini adalah desain statis di dalam file Figma —
  tombol-tombolnya statis, tidak mengirim form dan tidak membuka halaman. Jangan dibuat
  form yang berfungsi atau alur multi-langkah.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar mobile portrait di dalam frame iPhone tetap
  satu layar; jangan dijadikan halaman web panjang atau situs banyak halaman.
- JANGAN PINDAH ELEMEN. Teks legal tetap di bawah layar; pembagi "or" tetap di antara
  tombol "Continue" dan tombol Google/Apple.
- JANGAN UBAH BERAT FONT. Headline tebal (bold, teramati); tombol dan body medium/regular
  (teramati) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi yang teramati di layar ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Tidak ada foto di layar ini. Marka "G" Google dan
  siluet Apple di tombol adalah stand-in sederhana (tidak tercatat di Fase 0) — catat
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan capture,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Figma — layar sign-up aplikasi mobile di dalam frame iPhone (frame "iPhone 16" menurut
panel Layers). Mobbin tag: "Adding & Creating" (account-creation / onboarding flow).
Observasi: Fase 1 (Tole) 22 Nov 2026 + Fase 0 22 Nov 2026, 21:20–21:22 WIB (browser).

## 2. PETA SITUS
SATU LAYAR (single mobile screen) di dalam satu frame desain. Konteks capture (BUKAN
target): screenshot editor desktop Figma — top bar "Figma, Pages, Layers, Assets, Local
variables, # Untitled, Drafts, Untitled, Frame 2, Header (iPhone), [0.42x], Invite
friends, iPhone 16"; panel Layers kiri "iPhone 16 - 1, Activities, Dashboard, Chat,
Sign In, Checkout, Booking, Ecommerce, Social feed, Page 1, Top Bar, App Bar, App";
canvas kanan kosong putih dengan satu garis horizontal. UI editor TIDAK dibangun.
Konten STATIS. Bahasa Inggris saja. Tidak ada video/audio/peta/3D/embed di layar ini.

## 3. PALET WARNA (semua hex PERKIRAAN VISUAL dari capture Fase 0)
Frame mobile hitam #000000; layar latar putih #ffffff; teks hitam #111111; tombol
"Continue" hitam #000000 dengan teks putih #ffffff; tombol Google/Apple latar putih
#ffffff, border abu muda #e0e0e0, teks hitam #111111; teks legal abu #767676; pembagi
"or" garis #e0e0e0 dan teks #767676; field email border #d0d0d0, latar #ffffff.
Tidak ada warna aksen lain di layar ini. Lima warna aksen Figma dari catatan Tole
berasal dari homepage, BUKAN layar ini — tidak dipakai.

## 4. TIPOGRAFI
Satu keluarga sans-serif modern yang bersih (nama font tidak tercatat — jangan dikarang;
pakai system sans). Headline besar, tebal (bold, teramati). Sub-copy body regular.
Tombol medium/regular. Teks legal kecil, regular, abu. Alignment tidak tercatat
(di replika: headline/sub-copy/field/tombol rata kiri, "or" dan teks legal rata tengah
— pendekatan, bukan observasi). Radius sudut membulat sedang (perkiraan visual).

## 5. LAYOUT UMUM
Satu layar mobile portrait di dalam frame iPhone hitam, konten putih. Satu kolom
vertikal: nama aplikasi → headline → sub-copy → field email → "Continue" → "or" →
"Continue with Google" → "Continue with Apple" → teks legal di bawah. Sekitar 40%
kiri frame tertutup panel Layers di capture — bagian itu dirender sebagai penanda.

## 6. URUTAN SECTION (satu layar, atas ke bawah)
1. Nama aplikasi ("[App] name" — sebagian tertutup)
2. Headline ("[Create?] an account" — awal tertutup)
3. Sub-copy ("[…]ail to sign up for this app" — awal tertutup)
4. Field email (berakhir "…m" — awal tertutup)
5. Tombol "Continue" (hitam)
6. Pembagi "or"
7. Tombol "Continue with Google"
8. Tombol "Continue with Apple"
9. Teks legal "You agree to our Terms of Service / Privacy Policy"

## 7. PER SECTION (teks verbatim)
### Nama aplikasi
Teks terlihat: "[App] name" — nama sebenarnya TIDAK TERBACA. Replika: penanda
"[App name — hidden behind Layers panel]", bukan teks karangan. Posisi paling atas layar.

### Headline
Teks terlihat: "[Create?] an account" — kata pertama tidak terverifikasi ("Create?"
adalah tebakan Fase 0); yang pasti "an account". Replika: penanda "[hidden]" +
"an account". Gaya besar, tebal.

### Sub-copy
Teks terlihat: "[...]ail to sign up for this app" — awal tertutup; yang pasti
"ail to sign up for this app". Replika: penanda "[hidden]" + "…ail to sign up for
this app". Jangan dilengkapi jadi "email".

### Field email
Satu field input. Isi/placeholder hanya akhiran "…m" yang terbaca. Replika: field
dengan penanda "[hidden]" + "…m". Label, pesan error, validasi: TIDAK tercatat.

### Tombol "Continue"
Teks: "Continue". Tombol hitam penuh lebar, teks putih. Perilaku klik tidak teramati
(desain statis) — tombol di replika tidak mengirim apa pun.

### Pembagi "or"
Teks: "or". Teks kecil abu di tengah dengan garis kiri-kanan (perkiraan visual).

### Tombol "Continue with Google"
Teks: "Continue with Google". Tombol putih ber-border abu muda, teks hitam. Marka "G"
tidak tercatat di Fase 0 — huruf "G" sederhana di replika adalah stand-in.

### Tombol "Continue with Apple"
Teks: "Continue with Apple". Tombol putih ber-border abu muda, teks hitam. Marka Apple
tidak tercatat di Fase 0 — siluet apel SVG sederhana di replika adalah stand-in.

### Teks legal
Teks: "You agree to our Terms of Service / Privacy Policy". Teks kecil abu di bawah
layar. Apakah kedua frasa itu tautan: TIDAK tercatat — tampilkan sebagai teks biasa.

## 8. KOMPONEN & INTERAKSI
- Field email: satu input; state fokus/error tidak tercatat.
- Tombol "Continue" / "Continue with Google" / "Continue with Apple": statis; perilaku
  setelah klik TIDAK teramati.
- Pembagi "or" dan teks legal: statis.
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
- State kosong/loading/error/hover/aktif: TIDAK tercatat.

## 9. ALUR
Alur tersirat (bukan teramati berfungsi): isi email → "Continue" → (langkah berikut
tidak terlihat) — ATAU masuk via Google / Apple. Langkah setelah "Continue" TIDAK
terlihat di capture — jangan dibangun. Tidak ada form lain, keranjang, checkout,
atau pencarian.

## 10. RESPONSIF
Target adalah SATU layar mobile portrait di dalam frame iPhone — satu-satunya ukuran
yang teramati. Tampilan desktop/tablet layar ini TIDAK teramati. Konteks capture
desktop (editor Figma 1440×900) TIDAK dibangun.

## 11. YANG TIDAK ADA
Tidak ada UI editor Figma di replika; tidak ada homepage kinetixops14.example di replika; tidak
ada tombol CTA lain, form lain, popup, modal, banner cookie, newsletter, kolom
pencarian, keranjang, checkout, video, audio, peta, 3D, embed, pengalih bahasa, atau
toggle gelap/terang di layar ini. Tidak ada nama aplikasi / awal headline / awal
sub-copy / awal placeholder email yang lengkap — semuanya penanda, bukan karangan.
Rekomendasi format lama Tole (ulang stat "95% of the Fortune 500", "perbaiki" carousel)
SENGAJA tidak diterapkan — aturan Moy melarang menambah/mengubah.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE kinetixops14.example (hero "The
  full-stack creative canvas" / "Move fast in the right direction on an AI-native
  canvas.", "Your built-in creative collaborator", "One workspace for your entire
  product development process.", "Powerfully expressive. Incredibly precise.", "Start
  with design context. Build with consistency.", "The products you love are designed
  in Figma", testimonial Francisco Seiz, Senior Design Director, Code and Theory,
  stat "95% of the Fortune 500 uses Figma" — "Based on data from March 2025", resources
  carousel "Explore what you can do in Figma." — 10 slide, kartu pertama "UI kits",
  caption "Components for chips, cards, tiles, and checkboxes"). Capture Mobbin Fase 0
  menampilkan hal BERBEDA: screenshot editor Figma berisi layar sign-up mobile. Build
  mengikuti FASE 0. Isi homepage Tole TIDAK dibangun pada pass ini.
- Nama aplikasi, kata pertama headline ("[Create?]"), awal sub-copy, awal field email:
  tidak terbaca (tertutup panel Layers) — penanda saja.
- Label field email, pesan error, validasi, tautan legal: tidak tercatat.
- Marka "G" Google / marka Apple di tombol: tidak tercatat — stand-in di replika.
- Alignment, ukuran font persis, padding, radius sudut persis: tidak tercatat; nilai di
  replika adalah perkiraan visual.
- Status bar iOS (jam, sinyal, baterai): tidak tercatat — replika memakai Dynamic Island
  generik tanpa jam/baterai.
- Layer "Top Bar" / "App Bar": isi/posisi tidak teramati rinci; tidak dibangun terpisah.
- Judul halaman (title tag), loader/preloader: tidak tercatat.
- Semua hex: perkiraan visual dari capture Fase 0. Tidak ada hex/nama font yang
  dipublikasikan Figma.
- Perilaku tablet/desktop: belum terverifikasi. Perbandingan berdampingan LIVE belum
  dilakukan pada pass ini.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Satu layar sign-up mobile portrait di dalam frame iPhone: figma/index.html,
  self-contained (inline CSS+JS).
- Bagian yang tertutup panel Layers dirender sebagai penanda (bukan teks karangan).
- Marka brand di tombol memakai stand-in paling mirip; catat sebagai perbedaan.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.

# VERIFIKASI (setelah build)
Buka replika dan capture Mobbin berdampingan, periksa baris demi baris. Buat laporan
perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di
replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low).
Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi &
pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail
kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-figma-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-figma-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-figma-final.md` — file ini.
4. Replika hasil build: `figma/index.html`.
