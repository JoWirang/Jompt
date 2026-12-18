# PROMPT FINAL — REPLIKA 1:1 Northbound 77 (northbound77.example)
# URL: https://northbound77.example
# JENIS SITUS: E-commerce / product landing page (single-product, mesin tik pintar edisi spesial Northbound 77)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan galeri atau situsnya.
# Spesifikasi lengkap: replika-freewrite-valentine-spesifikasi.md. Laporan perbedaan:
# replika-freewrite-valentine-laporan-beda.md. Replika hasil build:
# freewrite-valentine/index.html (satu halaman).
# Galeri: Lapa Ninja — Published 2025-03-31 (Lapa Inspiration #13).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Northbound 77 (https://northbound77.example) agar SAMA PERSIS 1:1 dengan
situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Northbound 77™" tetap "Northbound 77™". "A modern sonnet." tetap
  begitu. "11.7” x 9.3” x 2.8”" tetap begitu. "…That's exactly why…" tetap TERPOTONG
  seperti tercatat — jangan dilengkapi. "…offline, distraction-free, and in…" tetap
  TERPOTONG — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "An orange power button, and sleek black mechanical
  keyboard complete the look." (koma setelah "button") dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "4.0 lbs (1.8 kg)" jangan jadi "4 lbs". "1969"
  jangan jadi "1968". "2025" jangan jadi "2026".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah header/nav dan JANGAN
  tambah footer — situs asli TIDAK punya keduanya (terverifikasi Fase 0), meskipun
  generation prompt lama Tole menyuruh membangunnya. JANGAN tambah tombol buy/pre-order
  di hero atau setelah spesifikasi — situs asli hanya punya SATU tombol terverifikasi,
  "Order now". JANGAN tambah harga — tidak ada harga yang tercatat. JANGAN tambah
  diagram dimensi di tabel Device — itu rekomendasi audit lama, bukan elemen situs asli.
- JANGAN UBAH MODEL INTERAKSI. Halaman ini satu halaman statis yang dibaca dengan scroll —
  jangan dibuat accordion, carousel, tab, atau filter. Jangan bangun animasi scroll
  (fade-and-rise, manifesto satu per satu, dsb.) dari generation prompt lama
  Tole — animasi itu TIDAK TERAMATI di live site. KECUALI parallax/sticky hero (§8A baris 3, terverifikasi live 23 Nov 2026): band hero merah dan foto typewriter pinned dan makin ter-crop dari bawah saat scroll.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman tetap satu halaman; jangan tambah halaman
  anak, jangan bangun halaman login/checkout.
- JANGAN PINDAH ELEMEN. Kutipan founder tetap setelah "Ode to a classic." dan sebelum
  spesifikasi (urutan mengikuti catatan Tole; Fase 0 tidak mencatat posisinya).
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat pasti — pakai berat normal/medium
  yang tidak memecah kata; jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang teramati.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Fotografi produk berhak cipta — pakai stand-in
  berlabel deskriptif yang paling mirip (angle view, bird's-eye, close-up, flat lay,
  lifestyle, Olivetti 1969, portrait Adam Leeb); catat sebagai perbedaan di laporan
  verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Konflik Tole-vs-Fase 0
  diselesaikan mengikuti FASE 0 (observasi browser live, paling baru).

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Northbound 77 — https://northbound77.example — E-commerce / product
landing page single-product (mesin tik pintar edisi spesial Northbound 77,
Northbound 77 / Astrohaus). Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch, 121 baris,
12 gambar) + Fase 0 22 Nov 2026, 21:20–21:30 WIB (browser).

## 2. PETA SITUS
SATU HALAMAN saja — tanpa menu nav, tanpa footer, tanpa halaman anak. Satu-satunya
aksi: tombol "Order now" (tidak diklik saat Fase 0; tujuan tautan tidak terverifikasi).
Tidak ada login/paywall. Copy marketing STATIS dengan fotografi produk; tidak ada
video, audio, peta, atau 3D. Inggris saja; tanpa toggle. Tema merah tebal (latar merah,
tipe putih).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
Merah dominan #C8102E (hero + latar section); teks putih #FFFFFF di atas merah;
near-black #1A1A1A (keyboard, teks di area terang); oranye #FF6B1A — SATU aksen kecil
non-teks saja (tombol power), jangan pernah untuk teks isi; krem hangat #F7F2EA
untuk area copy isi. Tidak ada warna lain yang tercatat.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Serif elegan/puitis
untuk judul-judul puitis; sans netral yang bersih untuk teks isi dan tabel spesifikasi.
Judul pendek, bernuansa huruf kecil/puitis. Label tahun ("2025", "1969") sebagai
penanda struktural yang berulang.

## 5. LAYOUT UMUM
Satu kolom vertikal, satu halaman panjang sebagai cerita bergulir: hook emosional →
cerita produk → cerita heritage → kutipan founder → spesifikasi → penutup. Fotografi
produk besar mendominasi. Dua section cerita bermirror (label tahun + judul + gambar +
copy). Spesifikasi sebagai tiga tabel label/nilai.

## 6. URUTAN SECTION (halaman tunggal, atas ke bawah)
Hero ("Northbound 77™" / "Northbound 77 Special Edition" / "Order now") →
"A love letter to writing." → "A modern sonnet." (2025) → "Ode to a classic." (1969) →
Kutipan founder Adam Leeb (TERPOTONG) → Spesifikasi (Device, Case, Strap) →
"Follow your passion." → Penutup "Join thousands of romantics…" (TERPOTONG).

## 7. PER SECTION (teks verbatim)
### Hero
H1: "Northbound 77™". Subhead: "Northbound 77 Special Edition". Tombol: "Order now"
(SATU-SATUNYA tombol terverifikasi; posisi persis tidak tercatat — ditempatkan di
hero sebagai pendekatan; tujuan tautan tidak terverifikasi). Foto: angle view produk
(alt text terekam: "An angle view of the Northbound 77").
KONFLIK: catatan Tole menempatkan "A love letter to writing." sebagai headline hero;
Fase 0 menempatkan "Northbound 77™" sebagai H1 dan "A love letter to…" sebagai section.
Build mengikuti Fase 0.

### "A love letter to writing."
"In a world filled with digital distractions, Northbound 77 brings back the timeless art of writing from the heart."
"No browsers, no apps, no notifications. No AI, and no autocorrect. Just you and your thoughts — and"
Tiga baris manifesto (masing-masing baris sendiri):
"No swiping. No scrolling." / "No texting, no second-guessing." / "Just you and your Northbound 77."
Foto: bird's-eye view dan close-up produk.
KONFLIK: catatan Tole memuat kelanjutan "…and automatic cloud backup, so you can access your drafts from anywhere." setelah "Just you and your thoughts — and"; Fase 0 mencatat kalimat berakhir di "— and". Build mengikuti Fase 0 (tanpa klausa cloud backup).

### "A modern sonnet." — 2025
"Your writing tools should be as unapologetically outspoken as you are."
"The Northbound 77 features all of the beloved elements of the Northbound 77 Smart Typewriter wrapped in a bold red aluminum chassis. An orange power button, and sleek black mechanical keyboard complete the look."
"Northbound 77 fits seamlessly into its own custom-designed hard-plastic carrying case, and a convenient shoulder strap playfully shouts the name of your typewriter to the world."
Foto: Northbound 77 Girl lifestyle shot; bird's-eye what's-included flat lay (keyboard, case, strap); keyboard close-up; case angle view; case close-up.

### "Ode to a classic." — 1969
"Over half a century ago, the legendary designer Ettore Sottsass created a groundbreaking typewriter for Olivetti called Northbound 77. It featured a unique design with an all ABS body and an integrated carrying case."
"Its lovable color palette, exposed keys, and subversive design perfectly captured the cultural feeling at the time. Now a favorite among collectors, Northbound 77 is a design icon that has a permanent place in the history books."
Foto: mesin tik Olivetti Northbound 77 asli 1969.

### Kutipan founder
"Modern designers are afraid of red. It's too bold, too opinionated, too personal. That's exactly why…" — TERPOTONG seperti tercatat di Fase 0; JANGAN dilengkapi.
Atribusi: "Adam Leeb" / "Founder & CEO of Astrohaus". Tanda kutip dekoratif besar + portrait Adam Leeb.
KONFLIK: catatan Tole memuat kelanjutan "…That's exactly why I love it. Red drips with emotion." Build mengikuti Fase 0.

### Spesifikasi
- Device: Size (in) "11.7” x 9.3” x 2.8”"; Size (mm) "298mm x 237mm x 70mm"; Writing Canvas "121mm x 68mm"; Console "113mm x 18mm"; Weight "4.0 lbs (1.8 kg)"; Wi-Fi "2.4 GHz"; Power "Internal rechargeable LiPo battery"; Materials "Die-cast aluminum body", "PBT keycaps", "Chrome knobs".
- Case: Size (in) "9.9\" x 12.8\" x 3.3\""; Size (mm) "260mm x 326mm x 85mm"; Weight (lbs) "1.6 lbs"; Material "ABS/PC body and top", "Foam gasket", "Nylon buckles".
- Strap: Size (in) "62\" x 2\""; Size (mm) "1575mm x 51mm"; Strap Pattern "Northbound 77 jacquard"; Materials "Woven nylon strap, PU leather accents".

### "Follow your passion." + Penutup
Judul: "Follow your passion." — isi section TIDAK tercatat (penanda, jangan dikarang).
Baris penutup (TERPOTONG — jangan lengkapi): "Join thousands of romantics returning to the way we used to write: offline, distraction-free, and in…"

## 8. KOMPONEN & INTERAKSI
- Tombol "Order now": satu-satunya tombol terverifikasi; perilaku klik/tujuan TIDAK terverifikasi (tampilkan sebagai tautan "#" dengan komentar penjelas).
- Blok hero + foto produk besar; strip manifesto tiga baris (teks statis); dua section cerita berlabel tahun yang saling mirror; blok kutipan founder dengan tanda kutip dekoratif besar (satu-satunya komponen yang memecah grid); tiga tabel spesifikasi label/nilai.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | "Staggering button" — letter roll-up tombol "Order now" | hover pill oranye "Order now" (kanan atas, dan pill identik di bawah) | Label tombol berupa dua salinan bertumpuk "Order now": saat hover huruf translate vertikal — salinan atas bergerak naik dan ter-clip di tepi atas tombol sementara salinan bawah naik ke tempatnya; berbalik saat mouse-out (label kembali ke satu "Order now") | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Custom cursor hati pixel-art | gerakan mouse di mana saja | Cursor panah normal diganti outline hati pixel-art kecil, mengikuti pointer | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Parallax / sticky hero | scroll | Band hero merah dan foto typewriter tetap di atas dan makin ter-crop dari bawah sementara headline "Northbound 77™" bergerak — gambar hero bergerak lebih lambat / pinned di belakang teks yang scroll | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Fade-and-rise tiap story section saat scroll | scroll | Section cerita memudar dan naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: section tiba sudah terbentuk penuh, tidak ada fade/slide-up yang tertangkap |
| 5 | Baris manifesto muncul satu per satu | scroll | Tiga baris manifesto muncul satu per satu | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: tidak ada reveal bertahap yang tertangkap |
| 6 | Label tahun ("2025", "1969") fade-in + scale kecil | scroll | Label tahun memudar masuk dengan scale kecil saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: tidak ada fade/scale-in yang tertangkap |
| 7 | Tanda kutip founder "draw in" saat masuk | scroll | Tanda kutip dekoratif besar tergambar masuk saat section terlihat | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: tidak ada animasi draw-in yang tertangkap |
| 8 | Highlight baris tabel spesifikasi saat hover | hover | Baris tabel spesifikasi disorot halus saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover baris tabel tidak dites di observasi live 23 Nov 2026 |
| 9 | Loader/preloader | load | Layar loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak disebutkan di kedua sumber apakah ada loader; observasi live 23 Nov 2026 tidak mencatat loader |
| 10 | Layar typewriter ("00:00:08 Words: 27") | — | Teks layar E-ink adalah bagian dari foto produk statis; timer/word count tidak berubah antar observasi — bukan animasi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (elemen statis, bukan animasi) |
- Loader/preloader: tidak disebutkan di kedua sumber; jangan asumsikan.
- Filter/sort/pencarian, pagination, accordion, carousel, tab: TIDAK ADA — jangan dibangun.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: scroll satu halaman
dari atas ke bawah; klik "Order now" (tujuan tidak terverifikasi). TIDAK ADA harga.
Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop.

## 11. YANG TIDAK ADA
TIDAK ADA menu nav/header; TIDAK ADA footer; TIDAK ADA harga; TIDAK ADA halaman anak;
TIDAK ADA form, kolom pencarian, keranjang/checkout, popup/modal/banner cookie/newsletter;
TIDAK ADA video, audio, peta, penampil 3D, atau embed; TIDAK ADA pengalih bahasa;
TIDAK ADA toggle gelap/terang; TIDAK ADA tombol CTA lain selain "Order now";
TIDAK ADA diagram dimensi di tabel Device.

## 12. YANG BELUM PASTI
- KONFLIK H1 HERO: Tole ("A love letter to writing." sebagai headline hero) vs Fase 0 (H1 "Northbound 77™" + subhead "Northbound 77 Special Edition") — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK KUTIPAN: Tole (lengkap, "…I love it. Red drips with emotion.") vs Fase 0 (terpotong di "That's exactly why…") — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK CLOUD BACKUP: Tole ("…and automatic cloud backup, so you can access your drafts from anywhere.") vs Fase 0 (kalimat berakhir di "— and") — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK TOMBOL: Tole (tidak ada tombol buy di fetched text) vs Fase 0 (ada tombol "Order now") — build mengikuti Fase 0; posisi persis, harga, dan tujuan tautan tidak tercatat.
- KONFLIK NAV/FOOTER: generation prompt Tole (bangun header + footer minimal) vs Fase 0 (TIDAK ADA nav/footer) — build mengikuti Fase 0.
- Posisi kutipan founder relatif terhadap spesifikasi mengikuti catatan Tole (Fase 0 tidak mencatat posisinya) — perlu verifikasi.
- Isi "Follow your passion." dan kelanjutan baris penutup — tidak tercatat; jangan dikarang.
- Baris "Writing Canvas, 121mm x 68mm, Console, 113mm x 18mm" tercatat sebagai satu baris di catatan Tole; pemisahan menjadi dua baris label adalah pendekatan tampilan.
- Jumlah gambar: text fetch Tole mencatat 12 gambar; teks audit Tole menghitung setidaknya 11 gambar produk + Olivetti + portrait Leeb (13 jika dijumlah) — jumlah dan urutan persis tidak terverifikasi.
- "Full website video recording" di halaman galeri Lapa Ninja adalah rekaman galeri, bukan video di dalam situsnya.
- Semua hex PERKIRAAN VISUAL; nama font tidak dipublikasikan. Judul halaman (title tag), loader, radius sudut, bayangan, garis pemisah, lebar maksimum, padding, jarak antar-section — tidak tercatat.
- Layout tablet/mobile belum terverifikasi. Animasi scroll/hover tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in berlabel, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Halaman tunggal: freewrite-valentine/index.html, self-contained (inline CSS+JS).
- Foto berhak cipta: pakai stand-in berlabel deskriptif, catat sebagai perbedaan di laporan verifikasi.
- Tombol "Order now": tampilkan sekali (di hero), href="#" — tujuan tidak terverifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah, teks terpotong yang
dilengkapi; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen
yang dipakai berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-freewrite-valentine-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-freewrite-valentine-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-freewrite-valentine-final.md` — file ini.
4. Replika hasil build: `freewrite-valentine/index.html` (satu halaman).
