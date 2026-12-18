# PROMPT FINAL — REPLIKA 1:1 SignalOps Studio (signalopsstudio.example)
# URL: https://signalopsstudio.example
# JENIS SITUS: Lainnya — platform komunitas musik/audio-artist (artist, rilisan,
# "artifacts") dengan aplikasi di balik login; homepage pengalaman scroll
# eksperimental. Pilihan jenis terdekat: community / SaaS landing page.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch live
# site ditolak 429 rate-limit; audit Tole dari galeri One Page Love + case study
# desainer). Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser live).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini —
# tidak ada hex yang diklaim; nilai #ffffff / #111111 adalah PERKIRAAN VISUAL
# dari screenshot Fase 0, bukan nilai stylesheet.
# Spesifikasi lengkap: replika-hedroom-spesifikasi.md. Laporan perbedaan:
# replika-hedroom-laporan-beda.md. Replika hasil build: SignalOps Studio/index.html
# (homepage) + SignalOps Studio/login.html (/login?mode=login).
# Bila catatan Tole bertentangan dengan Fase 0, FASE 0 YANG MENANG.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SignalOps Studio (https://signalopsstudio.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa
menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Scroll to Explore" tetap begitu. "Is it True?" tetap begitu.
  "Forgot password ?" tetap dengan spasi sebelum tanda tanya — jangan "diperbaiki".
  "Submit →" tetap dengan panah.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat untuk situs ini — bila
  menemukannya di observasi ulang, pertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Label "MOTE002", "MOTE106", "MOTE087", "1", "2"
  tetap begitu — jangan diurutkan ulang atau dilengkapi.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah H1 di homepage —
  situs asli TIDAK punya teks H1 di homepage (hanya "Scroll to Explore"). JANGAN
  tambah footer — situs asli TIDAK punya footer. JANGAN tambah section conveyor,
  Listening Room, atau Artifact Studio — section-section itu TIDAK teramati live di
  homepage, meskipun generation prompt Tole (format lama) memerintahkannya.
  JANGAN tambah audio player — tidak ada pemutar audio yang terlihat di homepage publik.
- JANGAN UBAH MODEL INTERAKSI. Tombol artifact aslinya pintu masuk ke aplikasi/komunitas
  (tujuan tidak tercatat) — jangan dibuat mengarah ke halaman yang dikarang, jangan
  dibuat memutar audio. Tab Login/Join aslinya dua tab — jangan dibuat form yang berbeda
  bila perbedaannya tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman publik + halaman login tetap begitu;
  jangan jadikan satu halaman panjang, jangan tambah halaman publik lain.
- JANGAN PINDAH ELEMEN. Paragraf intro aslinya terungkap saat scroll, setelah tombol
  artifact — tetap di posisi itu, bukan di hero atau di footer.
- JANGAN UBAH BERAT FONT. Berat font TIDAK tercatat — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Scene kanvas aslinya TIDAK TERLIHAT ter-render di
  Fase 0 — jangan karang scene 3D, patung, atau cahaya neon sebagai gambar statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Scene 3D, patung pixelated, objek low-poly,
  dan 3 gambar login berhak cipta / tidak teramati — jangan dibangun dari tebakan;
  pakai penanda dan catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SignalOps Studio — https://signalopsstudio.example — Lainnya: platform komunitas musik/audio-artist
(artist, rilisan, "artifacts") dengan aplikasi di balik login; homepage pengalaman
scroll eksperimental. Pilihan jenis terdekat: community / SaaS landing page.
Maker (dari galeri One Page Love, bukan live site): David McGillivray (Think with
Your Eyes). Entri galeri: Published 15 Oct 2026, Updated 14 Oct 2026; spotlighted
in Love Letter #95.
Observasi: Fase 1 (Tole) 22 Nov 2026 — LIVE NOT VERIFIED (fetch 429) + Fase 0
22 Nov 2026, 21:20–21:27 WIB (browser live).

## 2. PETA SITUS
SATU HALAMAN PUBLIK + HALAMAN LOGIN. Homepage https://signalopsstudio.example Header hanya:
"SignalOps Studio", "Login", "Join". Login: /login?mode=login. Tombol artifact (14 label)
tampaknya pintu masuk ke aplikasi/komunitas — BUKAN halaman publik terpisah, tidak
ada URL tujuan yang tercatat. Tanpa footer, tanpa sitemap, tanpa halaman publik lain.
Konten terasa dinamis/eksperimental (kanvas digerakkan scroll). Audio adalah subjek
situs tapi TIDAK ADA audio player terlihat di homepage publik. Tidak ada video, peta,
atau 3D yang terkonfirmasi ter-render di browser Fase 0. Bahasa Inggris saja. Tema
terang, tanpa toggle.

## 3. PALET WARNA
TIDAK ADA hex yang dipublikasikan (dinyatakan eksplisit di catatan Tole). Latar putih
— teramati di Fase 0 (area kanvas sebagian besar putih kosong). Perkiraan visual:
#ffffff. Teks gelap di atas putih — perkiraan visual: near-black #111111. Warna lain
TIDAK TERAMATI ter-render. Galeri mendeskripsikan "soft neon-coloured light forms"
(cahaya neon lembut sebagai cahaya, bukan flat fill) — deskripsi galeri saja, BUKAN
hasil observasi live, TIDAK ter-render di browser Fase 0. Tidak ada hex untuk itu.

## 4. TIPOGRAFI
TIDAK ADA nama font yang dipublikasikan — jangan karang nama font. Presentasi minimal
dan sparse; wordmark "SignalOps Studio"; teks kecil "Scroll to Explore" dengan panah; label
tombol artifact pendek; paragraf intro teks isi biasa. Berat font TIDAK tercatat.
Ukuran piksel persis TIDAK tercatat.

## 5. LAYOUT UMUM
Full-bleed, satu halaman penuh; area kanvas menempati sebagian besar viewport awal
(teramati sebagai area putih kosong yang besar). Header satu baris: "SignalOps Studio" kiri,
"Login" dan "Join" kanan. Urutan vertikal teramati: header → area kanvas dengan
prompt "Scroll to Explore" → (setelah scroll) tombol artifact → paragraf intro.
Tanpa footer, tanpa kolom. Lebar maksimum, padding sisi, jarak antar-section TIDAK
tercatat.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header ("SignalOps Studio", "Login", "Join") → Area kanvas / hero ("Scroll to Explore" dengan
panah; scene 3D/visual TIDAK TERLIHAT ter-render) → Tombol artifact (14 label) →
Paragraf intro → TIDAK ADA footer, TIDAK ADA section lain.
Halaman login: Header → Heading "Welcome to SignalOps Studio" → Tab Login/Join → Field Email,
field Password → "Forgot password ?", "Send Magic Link", "Submit →" → (3 gambar gagal
dimuat di Fase 0 — posisi dan isi tidak tercatat).

## 7. PER SECTION (teks verbatim)
### Header (homepage dan login — sama)
Kiri: "SignalOps Studio" (dengan ™). Kanan: "Login" lalu "Join". Tidak ada menu nav lain,
dropdown, pencarian, keranjang/akun, pengalih bahasa, atau toggle gelap/terang.
"Login" → /login?mode=login. Tujuan "Join" tidak tercatat langsung — diperlakukan
sebagai halaman login dengan tab Join aktif (mode=join); inferensi, lihat §12.

### Area kanvas / hero (homepage)
TIDAK ADA teks H1 — jangan karang H1. Satu-satunya teks hero: "Scroll to Explore"
dengan panah. Scene visual TIDAK TERLIHAT ter-render di browser Fase 0 (area sebagian
besar putih kosong). TIDAK ADA tombol CTA di hero selain prompt scroll itu sendiri.
TIDAK ADA subhead, statistik, atau teks lain di hero. Loader TIDAK tercatat.

### Tombol artifact (homepage, terungkap setelah scroll)
14 label persis, dalam urutan tercantum Fase 0: MOTE002, MOTE106, MOTE087, "1",
"Padded", "Apollo", "Snap", "Attraction", "2", "WOOD", "Futura", "Only You",
"September", "Is it True?". Pintu masuk ke aplikasi/komunitas, bukan halaman publik
terpisah; TIDAK ADA URL tujuan yang tercatat — dibangun sebagai tombol/label tanpa
halaman tujuan yang dikarang. Posisi persis tiap tombol TIDAK tercatat. TIDAK ADA
audio player di sekitar tombol ini — jangan dibangun sebagai pemutar audio.

### Paragraf intro (homepage, terungkap saat scroll)
Verbatim, lengkap:
"Welcome to the home of artists who think in sounds, textures, and systems. In the SignalOps Studio, each artist grows one living world, collecting pieces that talk to each other. The rooms change as the music changes, the works, artifacts, people, and sounds are connected in a living ecosystem. SignalOps Studio is an artist-first space that turns albums into worlds, not files. There are two ways in: as an artist, to build your world; and as a listener, to wander it. Every artifact inside SignalOps Studio points back to its source and its community. Every sound, image, and voice belongs to a room that continues to grow. What you'll find inside is never finished, and never closed."
Tidak ada judul/heading di atas paragraf ini yang tercatat.

### Halaman login (/login?mode=login)
Heading: "Welcome to SignalOps Studio". Tab: "Login" dan "Join". Field: "Email" dan
"Password" (dalam urutan itu). Elemen lain: "Forgot password ?", "Send Magic Link",
"Submit →". Placeholder, label wajib/opsional, pesan error TIDAK tercatat. TIDAK
dimasuki saat observasi — form statis saja, tanpa logika login. 3 gambar di halaman
login gagal dimuat di browser Fase 0 — posisi dan isi TIDAK tercatat; ditandai
dengan penanda. TIDAK ADA footer yang tercatat di halaman login.

### Konsep produk dari case study desainer (BUKAN section live — JANGAN dibangun sebagai section)
Kutipan verbatim dari case study (dmcg.co/work/SignalOps Studio) — copy desainer yang
dipublikasikan, BUKAN copy live site:
- "The homepage features a continuous conveyor of curated artifacts, serving as an entry point for discovering music across the platform."
- "Each artifact is a self-contained, interactive object that responds to the music it contains."
- "Every user gets a Listening Room, essentially a blank canvas that can be arranged however they like."
- "The Artifact Studio is where each piece is created and customized."
- "SignalOps Studio is a space for people making music to share what they're working on, without having to package everything as a finished release. Fragments, loops, experiments and finished tracks all have a place."
- "Inspired by the freedom and individual expression of the early web, SignalOps Studio lets users create customizable, audio-reactive artifacts and arrange them freely in their own Listening Room."
- Produk "conceived, designed and built in-house under Think with Your Eyes, the Design Office's incubator for independent projects."
Tidak satu pun terverifikasi tampil di live homepage 22 Nov 2026 — karena Fase 0
(live) tidak menemukan section-section itu, kutipan ini TIDAK dibangun sebagai section.

## 8. KOMPONEN & INTERAKSI
- Header: tiga elemen teks; "Login" → /login?mode=login.
- Prompt scroll: "Scroll to Explore" dengan panah — teks statis yang teramati;
  perilaku animasi panah TIDAK tercatat.
- Kanvas scroll: mengisyaratkan pengalaman digerakkan scroll, tapi scene-nya TIDAK
  TERLIHAT ter-render di Fase 0 — pilot 22 Nov 2026 mengamati artifact ter-render
  (drift pelan + morph pola pixel) namun scroll/PageDown/drag TIDAK menghasilkan
  perubahan; model interaksi kanvas TIDAK terverifikasi; replika TIDAK membangun
  animasi kanvas/3D apa pun.
- Tombol artifact (14): 14 artifact adalah elemen <button>; pilot 22 Nov 2026:
  artifact muncul ~6 detik setelah load dan klik MOTE002 membuka stream playback
  (latar hitam, disc membesar, bar playback) — lihat §8A baris 3, 6–7; di replika
  tombol tidak mengarah ke mana pun.
- Tab Login/Join: dua tab; apakah field berubah saat tab Join TIDAK terverifikasi —
  di replika tab hanya mengganti status aktif, field tetap Email + Password.
- Form login: statis; TIDAK ADA logika login, TIDAK ADA pengiriman form.
- TIDAK ADA: audio player, carousel, accordion, filter/sort/pencarian, pagination,
  "load more", infinite scroll, slider, counter, modal, popup, banner cookie,
  newsletter — di homepage publik.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Artifact melayang / drift pelan | auto (saat load) | Tiga artifact yang terlihat (orb hijau-kuning, trapezoid biru, disc pixel abu-abu) bergeser pelan beberapa px antar stills | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 2 | Pola pixel disc berubah / flicker | auto (terus-menerus) | Pola pixel internal disc abu-abu berubah — kotak abu-abu tersusun ulang, pola silang terbentuk kemudian | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 3 | Artifact muncul setelah load | auto (saat load) | Saat load ruangan putih kosong (header + dua dot kecil di tengah); setelah ~6 detik tiga artifact melayang muncul | ~6 detik hingga muncul (dari stills); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 4 | Indikator scroll — dot bergerak | auto (terus-menerus) | Kanan bawah: garis vertikal bertitik di atas outline pill dengan dua dot; posisi dot berubah antar stills (dot bergerak/memudar sepanjang garis) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 5 | Hover artifact: kursor bundar putih + label | hover | Kursor bundar putih ~100 px muncul di pointer dan label muncul kiri bawah ("mike MOTE002", menggantikan "Scroll to Explore") | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 6 | Klik artifact → stream playback | klik | Klik MOTE002: latar putih→hitam; disc pixel membesar ke ~580 px di tengah; orb hijau pindah ke pojok kiri atas dan membesar; artifact lain keluar dari frame; bar playback muncul di tengah bawah ("■ ❚❚ MOTE002 00:00", Stop, Pause, Close X kanan atas) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 7 | Stream playback berjalan | auto (setelah klik) | Timer maju (00:00 → 00:08 selama ~4–8 detik tunggu); pola pixel/noise disc terus berubah; kotak putih kecil melayang di sekitar disc | 00:00 → 00:08 selama ~4–8 detik (dari stills); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 8 | Tutup stream → ruangan kembali | klik (Close X) | Ruangan kembali putih; paragraf intro ("SignalOps Studio is a home for your music…") dan header fade-in dari hampir putih/opacity rendah (pucat di still tepat setelah tutup, hitam penuh setelah ~4 detik); artifact kembali lebih besar (disc ~440 px vs ~380 px saat load pertama) | ~2–4 detik (dari stills 4 detik); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 9 | Tombol artifact terungkap setelah scroll | scroll | 14 tombol/label artifact terlihat setelah pengunjung menggulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: Fase 0; dibantah pilot 22 Nov 2026 — scroll/PageDown/drag tidak menghasilkan perubahan, artifact muncul ~6 detik setelah load; lihat §12) |
| 10 | Paragraf intro terungkap saat scroll | scroll | Paragraf intro "Welcome to the home of artists…" terlihat setelah scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: Fase 0; dibantah pilot 22 Nov 2026 — scroll tidak menghasilkan perubahan, paragraf baru terlihat setelah tutup stream dengan fade-in ~2–4 detik; lihat §12) |
| 11 | Kamera 3D bergerak pelan mengikuti scroll | scroll | Lingkungan 3D putih (patung pixelated, objek low-poly, cahaya neon lembut) bergerak pelan saat pengunjung menggulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi, Fase 0: scene tidak ter-render; pilot 22 Nov 2026: scroll tidak menghasilkan perubahan) |
| 12 | Conveyor artifact bergerak terus + berhenti saat hover | auto | Conveyor artifact bergerak terus-menerus dan berhenti saat kursor di atasnya | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi) |
| 13 | Artifact berdenyut + bereaksi terhadap musik | auto | Tiap artifact berdenyut dan bereaksi visual terhadap musiknya saat diputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi; pilot 22 Nov 2026 mengamati drift + morph pola, bukan denyut/reaksi musik, dan tidak ada audio yang teramati) |
| 14 | Patung pixelated berputar sangat pelan | auto | Patung pixelated di lingkungan 3D berputar sangat pelan terus-menerus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi; pilot 22 Nov 2026 mengamati drift + morph pola, bukan rotasi) |
| 15 | Section fade-in saat scroll | scroll | Section muncul dengan fade-in saat digulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; pilot 22 Nov 2026: scroll tidak menghasilkan perubahan, fade-in hanya teramati setelah tutup stream) |
| 16 | Scene kanvas ter-render + bergerak saat scroll | scroll | Scene kanvas/3D homepage ter-render dan bergerak mengikuti scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pilot 22 Nov 2026 mengamati artifact ter-render (drift + morph) tapi scroll/PageDown/drag tidak menghasilkan perubahan dan tidak ada <canvas> di tampilan DOM; catat bagaimana "Scroll to Explore" seharusnya menggerakkan kamera dan apakah scene memakai <canvas>/WebGL |
| 17 | Animasi panah "Scroll to Explore" | auto | Panah di samping teks "Scroll to Explore" bergerak/berdenyut | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati panah di hero, catat apakah panah bergerak |
| 18 | Tab Login/Join berganti tampilan | klik | Klik tab Join mengubah tampilan form login | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab Join di halaman login, catat apakah field berubah |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian di homepage publik. Satu-satunya
alur teramati: navigasi header — klik "Login" → halaman login; klik tombol artifact →
(tujuan tidak tercatat; kemungkinan aplikasi yang di-gate, tidak dimasuki). Alur login
TIDAK dimasuki; langkah setelah "Submit →" TIDAK tercatat. Tidak ada form yang
dikirim saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Generation prompt Tole meminta conveyor menumpuk vertikal di 390 px —
itu rekomendasi audit, BUKAN observasi; replika TIDAK membangun layout mobile khusus
dari rekomendasi itu; fallback responsif dasar di replika adalah asumsi, bukan hasil
observasi.

## 11. YANG TIDAK ADA
TIDAK ADA teks H1 di homepage; TIDAK ADA footer (homepage maupun login, seperti
tercatat); TIDAK ADA tautan sitemap, TIDAK ADA halaman publik lain; TIDAK ADA tombol
CTA di hero selain prompt scroll; TIDAK ADA audio player di homepage publik; TIDAK
ADA testimonial/quote; TIDAK ADA pengalih bahasa; TIDAK ADA toggle gelap/terang;
TIDAK ADA form, pencarian, keranjang, checkout, popup, modal, banner cookie, atau
newsletter di homepage publik; TIDAK ADA video, peta, atau 3D yang terkonfirmasi
ter-render; TIDAK ADA section "conveyor", "Listening Room", atau "Artifact Studio"
yang teramati live — dan TIDAK ADA footer dengan credit line — meskipun generation
prompt Tole (format lama) memerintahkannya. Aplikasi/komunitas di balik login tidak
dibangun.

## 12. YANG BELUM PASTI
- CRITICAL — Scene kanvas TIDAK TERLIHAT ter-render di browser Fase 0 (area sebagian
  besar putih kosong; hanya header, prompt scroll, dan setelah scroll tombol artifact
  + teks intro yang terlihat). Deskripsi galeri (lingkungan 3D putih, pixelated
  sculptures, low-poly objects, soft neon light forms) TIDAK terkonfirmasi ter-render.
  Replika TIDAK mengarang scene itu; area kanvas dibangun sebagai area putih dengan
  prompt "Scroll to Explore" + penanda. Perlu observasi ulang live (browser dengan
  WebGL).
- KONFLIK TOLE-vs-FASE 0 (build mengikuti Fase 0): Tole menyatakan live TIDAK
  terverifikasi (429) dan merekomendasikan membangun dari konsep (conveyor +
  Listening Room + Artifact Studio + footer credit + animasi + mute control +
  reduced-motion + stacking 390 px). Fase 0 (browser live) menemukan homepage yang
  jauh lebih sederhana — header 3 elemen, "Scroll to Explore", 14 tombol artifact,
  satu paragraf intro, TANPA footer, TANPA H1, kanvas tidak ter-render. Build
  mengikuti Fase 0.
- KONFLIK PILOT 22 Nov 2026 vs FASE 0 (pemicu scroll): Fase 0 mencatat tombol artifact dan paragraf intro terungkap setelah scroll; pilot inspeksi animasi 22 Nov 2026 menemukan scroll/PageDown/drag TIDAK menghasilkan perubahan apa pun — artifact muncul ~6 detik setelah load, dan paragraf intro baru terlihat (fade-in ~2–4 detik) setelah menutup stream MOTE002. Pemicu scroll untuk kedua elemen itu TIDAK terverifikasi di observasi pilot (lihat §8A baris 9–10); perlu observasi ulang untuk memastikan apakah scroll memang tidak menggerakkan kamera/ruangan atau hanya tidak berfungsi di browser pilot. DevTools tidak bisa dibuka di browser pilot, jadi semua keyframes/durasi/easing tetap tidak tercatat kecuali yang ditiming dari stills (§8A baris 3, 7, 8).
- KONFLIK KUTIPAN CASE STUDY vs LIVE: kutipan case study (§7) adalah copy desainer
  yang dipublikasikan, BUKAN copy live site.
- Posisi, ukuran, dan gaya visual persis tiap tombol artifact TIDAK tercatat — hanya
  label + urutannya. Penempatan di replika (deretan chip di bawah kanvas) adalah
  pendekatan.
- Alignment, ukuran, dan posisi persis paragraf intro TIDAK tercatat.
- Perilaku header saat scroll TIDAK tercatat.
- Tujuan "Join" TIDAK tercatat langsung — diperlakukan sebagai halaman login dengan
  tab Join (mode=join); inferensi.
- Field tab Join (apakah berbeda dari tab Login) TIDAK tercatat.
- Placeholder field, label wajib/opsional, pesan error form login TIDAK tercatat.
- 3 gambar login gagal dimuat di Fase 0 — posisi dan isi TIDAK tercatat.
- Judul halaman (title tag) TIDAK tercatat. Loader/preloader TIDAK tercatat.
- Semua hex: TIDAK ADA yang dipublikasikan — #ffffff / #111111 adalah PERKIRAAN
  VISUAL dari screenshot Fase 0. Tidak ada nama font yang dipublikasikan.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak
  antar-section TIDAK tercatat.
- Layout tablet/mobile belum terverifikasi. Halaman di balik login (aplikasi/
  komunitas, Listening Room, Artifact Studio): isi tidak teramati, tidak dibangun.
- Daftar artifact adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: scene 3D, patung pixelated, objek low-poly TIDAK bisa
  disalin — replika tidak membangun scene itu sama sekali.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman sesuai urutan section di atas (SignalOps Studio/index.html) — header,
  area kanvas putih dengan "Scroll to Explore" + penanda, 14 tombol artifact, paragraf
  intro verbatim, TANPA footer, TANPA H1.
- Halaman login: SignalOps Studio/login.html — header yang sama, heading "Welcome to SignalOps Studio",
  tab Login/Join, field Email + Password, "Forgot password ?", "Send Magic Link",
  "Submit →", penanda 3 gambar gagal dimuat; form statis, tanpa logika login.
- Halaman lain: TIDAK dibangun (tidak ada halaman publik lain yang ditemukan).
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained, inline CSS+JS.
- Foto berhak cipta: scene 3D TIDAK dibangun; 3 gambar login hanya ditandai dengan
  penanda; catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-hedroom-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-hedroom-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-hedroom-final.md` — file ini.
4. Replika hasil build: `SignalOps Studio/index.html`, `SignalOps Studio/login.html`.
