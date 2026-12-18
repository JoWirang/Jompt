# PROMPT FINAL — REPLIKA 1:1 Hearth & Mill East (hearthmilleast.example)
# URL: https://hearthmilleast.example
# JENIS SITUS: E-commerce (permainan kartu pesta) dengan lapisan editorial/stunt yang kuat
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan live site).
# Nama font "Helvetica Neue" adalah THIRD-PARTY REPORTED (metadata filter galeri Godly),
# BUKAN dari kode live site.
# Spesifikasi lengkap: replika-cards-against-humanity-spesifikasi.md. Laporan perbedaan:
# replika-cards-against-humanity-laporan-beda.md. Replika hasil build:
# cards-against-humanity/index.html (homepage), shop.html (All Products), about.html (About).
# Situs ini berisi bahasa kasar/profanity dalam copy aslinya — salin VERBATIM apa adanya
# (jangan sensor, jangan haluskan), karena itu bagian dari konten asli yang direplikasi.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Hearth & Mill East (https://hearthmilleast.example) agar SAMA PERSIS 1:1
dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan
perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Hearth & Mill East is a fill-in-the-blank party game that
  turns your awkward personality and lackluster social skills into hours of fun! Wow."
  tetap begitu. "Holy fuck we had some deals." tetap begitu — jangan sensor profanity.
  "The latest edition is 2.3" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat untuk diperbaiki — jangan
  mengarang "perbaikan" apa pun.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "30 cards submerged in every jar" jangan jadi angka
  lain. "sell a car for $97" jangan jadi harga lain. "the latest edition is 2.3" jangan
  jadi 2.4. Harga retailer (Main Game $29.00 dsb.) BUKAN harga situs brand — jangan
  ditampilkan sebagai harga brand.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol beli
  "Buy the game — $29.00" di homepage — situs asli TIDAK punya tombol beli di homepage
  (hanya heading "Buy the game." + carousel; pembelian lewat webstore), meskipun audit
  format lama merekomendasikannya. Jangan tambah interaksi karangan format lama
  (fade-in on scroll, hover invert pada heading Buy/Steal, FAQ expand/collapse +/-, badge
  rotation wobble) — tidak terobservasi.
- JANGAN UBAH MODEL INTERAKSI. FAQ aslinya SEMUA jawaban tampil sekaligus, dipisahkan
  horizontal rules — jangan dibuat accordion. Carousel "Buy the game." aslinya carousel
  (kontrol tidak tercatat) — jangan dibuat grid statis permanen atau infinite scroll
  karangan; tampilkan sebagai baris yang bisa di-scroll.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Shop/All Products
  + About tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman
  kategori (Expansions, Twists, Main Games, Family, Packs, Other Stuff) yang isinya
  tidak tercatat.
- JANGAN PINDAH ELEMEN. Teks newsletter "To find out first when we chop up a Picasso…"
  tetap di section newsletter homepage, bukan di footer. Baris "©2026 Cards Hearth & Mill East LLC" tetap di footer.
- JANGAN UBAH BERAT FONT. Headline aslinya bold — jangan dibuat extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang terverifikasi — jangan
  membangun animasi apa pun.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Logo, logo pers, foto produk, foto stunt, dan foto
  kolase berhak cipta — pakai wordmark teks, nama outlet teks, dan ubin stand-in berlabel;
  catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  Anti-design hitam-putih yang kasar itu ADALAH desainnya.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Hearth & Mill East — https://hearthmilleast.example — E-commerce (permainan
kartu pesta) dengan lapisan editorial/stunt yang kuat. Commerce (webstore) hidup terpisah
dari homepage manifesto; homepage tidak menampilkan harga dan tidak punya tombol beli.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:31 WIB
(browser). KONFLIK SUMBER: build mengikuti FASE 0 (observasi browser live) — lihat §12.

## 2. PETA SITUS
Multi-page. Homepage https://hearthmilleast.example Header: Shop (dropdown),
About, Cart (0). Dropdown SHOP: "A party game for horrible people." + "Buy Stuff",
ubin All Products, Expansions, Twists. Footer: kolom Shop (All Products, Main Games,
Expansions, Family, Packs, Other Stuff), Info (About, Support, Contact, Retailers,
Steal, Careers), Find Us (Facebook, Instagram, TikTok, Bluesky, Amazon, Target),
Email List ("Sign up and we'll let you know first when we do anything:"); legal Terms
of Use, Privacy Policy, Submission Terms, Cookie Preferences; "©2026 Cards Hearth & Mill East LLC"; region "Indonesia". TIDAK ADA halaman login/akun. Konten STATIS +
commerce live (harga/stok webstore — harga TIDAK terverifikasi dari situs brand).
Tidak ada video/audio/peta/3D di homepage. Bahasa Inggris saja. Homepage HITAM
(gelap by design, tanpa toggle).

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar hitam #000000 (perkiraan visual; Tole mendeskripsikan "pure black and pure white",
tanpa hex publik); teks putih #FFFFFF (perkiraan visual); kartu hitam dan putih seperti
kartu permainan; SATU aksen merah #E30613 (perkiraan visual) HANYA di banner Sant-O-Naise.
Tidak ada warna dekoratif lain, tidak ada gradien.

## 4. TIPOGRAFI
Helvetica Neue — THIRD-PARTY REPORTED (metadata filter galeri Godly; TIDAK diverifikasi
dari kode live site). Headline raksasa bold, body kecil deadpan. Satu skala headline,
satu skala body. Nilai px persis tidak tercatat.

## 5. LAYOUT UMUM
Homepage HITAM, satu kolom vertikal, teks raksasa sebagai struktur utama. Anti-design
yang disengaja: giant type, press-quote satu baris, kartu putih/hitam yang bisa diklik
tersebar di halaman.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Announcement banner (merah) → Header/nav → Hero (H1 + press quotes) → Pitch →
How it works (paragraf, tanpa heading) → "Buy the game." (carousel) → "Steal the game."
→ "Stuff we've done." (3 kartu stunt) → Newsletter → FAQ "Your dumb questions." →
Footer.
Shop/All Products: header → "All Products" → ubin kategori → grid produk → footer.
About (/about): header → H1 → P1–P3 → quote → kolase → footer.

## 7. PER SECTION (teks verbatim)
### Announcement banner (merah)
"Sant-O-Naise® is here! Our jolly red egg-noggy spread with 30 cards submerged in every jar!"

### Header
Shop (dropdown), About, Cart (0). Dropdown SHOP: "A party game for horrible people." +
"Buy Stuff", ubin All Products, Expansions, Twists.

### Hero
H1: "Hearth & Mill East". Press quotes: "Bad." — NPR; "Stupid." — Bloomberg;
"Hysterical." — TIME. TIDAK ADA tombol di hero.

### Pitch
"Hearth & Mill East is a fill-in-the-blank party game that turns your awkward personality and lackluster social skills into hours of fun! Wow."

### How it works (paragraf; heading TIDAK tercatat — jangan karang heading)
"The game is simple. Each round, one player asks a question from a black card, and everyone else answers with their funniest white card."

### "Buy the game."
Carousel: Family Edition — "Play CAH with your kids."; Ass Pack (deskripsi tidak tercatat);
Weed Pack (deskripsi tidak tercatat). Harga TIDAK tampil di homepage brand.

### "Steal the game."
"Since day one, Hearth & Mill East has been available as a free download on our website. You can download the PDFs and printing instructions right here — all you need is a printer, scissors, and a prehensile appendage."
"Please note: there's no legal way to use these PDFs to make money, so don't ask."
Badge: "Free! Download now!" Tautan: "Download Files".

### "Stuff we've done."
"Black Friday 2018" — "Holy fuck we had some deals."
"Science Scholarship" — "A full-tuition scholarship for women."
"Holiday Hole" — "You paid us to dig a big hole in the ground."

### Newsletter (homepage)
"To find out first when we chop up a Picasso, give us your email: ... We'll only email you like twice a year and we won't share your info with anybody else."
("..." = posisi kolom input email. Label tombol submit TIDAK tercatat — penanda.)

### FAQ — "Your dumb questions." (~20 Q&A; 12 jawaban terekam, pertanyaan TIDAK tercatat)
Tampilkan SEMUA jawaban sekaligus, dipisah horizontal rules (BUKAN accordion).
Pertanyaan memakai penanda "[Question not recorded]" — jangan karang pertanyaan.
1. "We make localized versions of Hearth & Mill East for Canada, Australia, and the UK, plus a whole special 'International Edition' devoid of any exciting country-specific jokes. You can get all of that stuff on our webstore."
2. "The game is simple. Each round, one player asks a question with a black card, and everyone else answers with their funniest white card. You can read the official rules here."
3. "Take a deep breath. Contemplate the transience of all things. In your mind's eye, envision the faces of everyone you love and everything you hold dear, and let them go. Then go to our webstore FAQ, and if that doesn't help, send us an email at hello@hearthmilleast.example."
4. "Yes, and it's mostly fart jokes. You can check out Hearth & Mill East: Family Edition here."
5. "Absolutely. We rewrite huge swaths of the game every year, swapping in spicy hot jokes to replace lame dated references. For example, we recently replaced 'Hillary Clinton's emails' with 'A time-traveling Chinese general from the Shang Dynasty.' The latest edition is 2.3, and it's almost completely different from the original version of the game."
6. "You can help us test out new cards at the official Hearth & Mill East Lab. You can also play online at Pretend You're Xyzzy (though we can't promise they'll always have the latest cards and we can't vouch for their user-generated content)."
7. "Finally, we highly recommend not playing online and instead playing in the real world so you can look your dad in the eye while saying 'pixelated bukkake.'"
8. "No! We legally own the name 'Hearth & Mill East' as well as the design of our game, the slogan, our logos, and all of our writing."
9. "No you don't. But you can submit your ideas anonymously here if you want to. We promise never to look at them."
10. "We're way too busy for bullshit like that. Check out Your Dumb Jokes. It contains 50 blank cards that you can fill with your stupid card ideas. Note: this policy does not apply to Hugh Jackman."
11. "We did. It's in Maine, and you can learn more here."
12. "We briefly stopped producing our game to fulfill our lifelong dream of launching Original Prongles. But that was a financial catastrophe, so now we're back to making comedy card games."

### Footer
Kolom "Shop": All Products, Main Games, Expansions, Family, Packs, Other Stuff.
Kolom "Info": About, Support, Contact, Retailers, Steal, Careers.
Kolom "Find Us": Facebook, Instagram, TikTok, Bluesky, Amazon, Target.
Kolom "Email List": "Sign up and we'll let you know first when we do anything:" + input email.
Legal: Terms of Use, Privacy Policy, Submission Terms, Cookie Preferences.
"©2026 Hearth & Mill East LLC". Region: "Indonesia".

### Shop / All Products
Judul "All Products" (label ubin; H1 verbatim TIDAK tercatat). Ubin kategori: All Products,
Expansions, Twists. Produk: Main Game, Family Edition ("Play CAH with your kids."),
Ass Pack, Weed Pack — TANPA harga (penanda "[Price not recorded from the brand site]").

### About (/about)
H1: "Hearth & Mill East"
P1: "Hearth & Mill East is a game made of cards. You put the cards together to make jokes. It's pretty stupid!"
P2: "We made the first version to play at a New Year's Eve party. People seemed to like it, so we put it up on Kickstarter in 2010. It made a lot of money. We couldn't believe it."
P3: "Since then, we've done a lot of stupid things with the money, like mail people poop, sell a car for $97, sue Elon Musk, and dig a hole for no reason. We also donated a bunch of money to charity because we felt bad."
Quote: "Excrement." — BoardGameGeek user
Kolase yang bisa diklik: 90s Nostalgia Pack, Science Ambassador Scholarship, ClickHole,
2018 Halloween Candy, Potato, Prongles, Dan Ackroyd's Conehead (+ item lain tidak tercatat).

## 8. KOMPONEN & INTERAKSI
- Banner: teks statis (merah). Dropdown Shop: terbuka saat hover (perilaku persis tidak tercatat).
- Press-quote row: statis. Kartu putih/hitam yang bisa diklik tersebar di homepage
  (detail kartu TIDAK tercatat rinci — motif dipakai pada kartu produk/stunt/quote).
- Carousel "Buy the game.": baris kartu yang bisa di-scroll horizontal (kontrol tidak tercatat).
- Badge "Free! Download now!": statis. FAQ: semua jawaban tampil sekaligus, dipisah
  horizontal rules — BUKAN accordion. Form newsletter (homepage + footer): input email;
  perilaku submit TIDAK tercatat — jangan kirim apa pun. Cart (0): indikator di header;
  alur keranjang/checkout TIDAK teramati. Tidak ada animasi yang terverifikasi — jangan
  bangun animasi.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in halus tiap section saat scroll | scroll | Tiap section memudar masuk dengan halus saat scroll; tidak ada fade/slide-in yang tertangkap di observasi live 23 Nov 2026 | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Heading "Buy the game." / "Steal the game." hover invert | hover | Heading raksasa membalik (latar hitam, teks putih) saat hover; tidak dites di observasi live 23 Nov 2026 | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | FAQ expand/collapse dengan marker +/- | klik | Klik "Where can I buy Hearth & Mill East?" meng-expand jawabannya ("Our products are available all over the place…") dan "+" di ujung kanan baris rotate/berubah jadi "×"; baris lain tetap "+" / collapsed | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Badge "Free! Download now!" rotasi wobble lembut | auto | Badge berotasi goyang lembut; tidak dites di observasi live 23 Nov 2026 | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Header dropdown Shop buka | hover | Dropdown terbuka saat hover/klik (perilaku persis tidak tercatat — replika memakai hover); tidak dites ulang di observasi live 23 Nov 2026 | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 6 | Kartu putih/hitam hero scatter / re-deal saat klik | load, klik kartu | Hero hitam dipenuhi kartu putih dan hitam dengan rotasi dan posisi bervariasi; setelah klik kartu putih ("Some god damn peace and quiet.") dan scroll ke atas, set kartu berbeda ditampilkan di posisi/rotasi berbeda (kartu hitam "Coming to Broadway" muncul, "My gay best friend" pindah) — deck re-deal/shuffle saat interaksi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Carousel "Buy the game." geser kartu | klik Previous / Next | Klik "Next" menggeser baris produk horizontal ke kiri: kotak game utama keluar ke kiri dan "Culture Wars Pack" pindah ke tengah dengan "Hot Box" dan "Ass Pack" mengikuti | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Elemen video/audio/peta/3D | auto | Tidak ada video/audio/peta/3D di homepage; tidak ada elemen video atau canvas yang muncul di inspeksi halaman live 23 Nov 2026 | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; homepage hitam (gelap by design) | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat; dialog cookie menutupi hero saat load, bukan loader | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll; perilaku buka/tutup dropdown Shop juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Rotasi kartu stunt musiman | auto | Rekomendasi audit: rotasi kartu stunt; apakah kartu berotasi tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati kartu stunt, catat apakah berotasi |
| 13 | Dialog cookie-consent | load, klik Reject All | Dialog ("Our site uses cookies…", tombol Accept All / Reject All / Customize) menutupi hero saat load, menyembunyikan kartu di belakangnya; klik "Reject All" menutupnya dan mengungkap kartu; tidak ada slide/fade dialog yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (dismissal only; animasi buka/tutup tidak tertangkap) |
| 14 | Floating icons di section pitch | scroll / load | Ikon hitam kecil (sperm, hand, bird, flame, person, mushroom, ghost, egg, dll.) tersebar di sekitar paragraf dengan rotasi bervariasi; posisi berbeda antar state scroll, konsisten dengan layout scroll/parallax — TAPI tidak ada floating/drifting kontinu yang teramati di antara dua still screenshot selisih detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (static scatter; gerakan drift kontinu TIDAK terkonfirmasi) |
| 15 | Menu Shop / About, email signup | klik | Tidak dites — menu header dibiarkan collapsed dan tidak ada form email yang disubmit di observasi live 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Shop" / "About" dan uji menu + form email signup |

## 9. ALUR
Banner → hero → pitch → Buy/Steal → stunt → newsletter → FAQ → footer. Homepage TIDAK
menjual langsung — pembelian lewat webstore terpisah. Download gratis: "Steal the game."
→ "Download Files" → PDF + printing instructions. Tidak ada transaksi yang diselesaikan
dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Fallback responsif dasar (kolom ditumpuk) adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada harga di homepage brand; tidak ada tombol beli di homepage; tidak ada halaman
login/akun; tidak ada video, audio, peta, penampil 3D, atau embed di homepage; tidak ada
pengalih bahasa di header (hanya region "Indonesia" di footer); tidak ada toggle
gelap/terang; tidak ada popup, modal, atau banner cookie; tidak ada kolom pencarian.
Perbaikan audit format lama Tole (tambah tombol beli $29, tambah footer nav, FAQ
accordion, hover invert, fade-in, badge wobble) SENGAJA tidak diterapkan — aturan Moy.

## 12. YANG BELUM PASTI
- KONFLIK LATAR HOMEPAGE: Tole (text fetch) menyatakan "White page, black text"; Fase 0
  (browser live) mengamati homepage HITAM. Build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK NAVIGASI: Tole menyatakan tidak ada nav bar konvensional; Fase 0 mengamati
  Shop / About / Cart (0) + dropdown. Build mengikuti Fase 0.
- KONFLIK PRESS QUOTES: Tole hanya NPR + Bloomberg; Fase 0 menambahkan TIME
  "Hysterical." — build mengikuti Fase 0 (ketiga kutipan).
- Font "Helvetica Neue": THIRD-PARTY REPORTED (metadata filter galeri Godly), bukan dari
  kode live site. Semua hex: perkiraan visual, bukan nilai stylesheet.
- Harga retailer (Target/Amazon, Nov 2026 — BUKAN harga situs brand): Main Game $29.00;
  Sant-O-Naise $12.99; Nasty Bundle $20.00; Super Box expansion $19.99; Family Edition
  $29.00; Ultimate Expansion $129.00. Harga webstore brand TIDAK terverifikasi. Fase 0
  menyebut "produk $5 packs dsb." tanpa rincian. Semua harga/stok SNAPSHOT 22 Nov 2026.
- FAQ: pertanyaan TIDAK tercatat verbatim; ~8 dari ~20 Q&A jawabannya pun tidak terekam.
- "Buy the game.": deskripsi Ass/Weed Pack, kontrol carousel, copy lain — TIDAK tercatat.
- Kartu putih/hitam tersebar di homepage: kartu mana, isi, tautan — TIDAK tercatat rinci.
- Label tombol submit newsletter (homepage + footer) dan perilaku submit — TIDAK tercatat.
- URL target tautan (ubin Shop, "Buy Stuff", banner, "Download Files", tautan di jawaban
  FAQ, tautan footer) — TIDAK tercatat.
- Shop: H1 verbatim, deskripsi/harga produk dari situs brand, filter/sort/pagination,
  isi halaman kategori lain — TIDAK tercatat.
- About: item kolase selain 7 nama tercatat, target tiap ubin, teks lain — TIDAK tercatat.
- Heading section "How it works": label catatan, bukan heading verbatim.
- Nilai px ukuran font, lebar maksimum, padding, jarak antar-section, alignment per section,
  perilaku header saat scroll, perilaku dropdown — TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber. Judul halaman (title tag): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi. Webstore/keranjang/checkout: tidak teramati.
- Foto/gambar/logo berhak cipta: tidak bisa disalin mentah — pakai wordmark teks, nama outlet
  teks, dan ubin stand-in berlabel, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (cards-against-humanity/index.html).
- Shop/All Products: cards-against-humanity/shop.html — judul "All Products", ubin kategori,
  grid 4 produk tanpa harga (penanda).
- About: cards-against-humanity/about.html — H1 + P1–P3 + quote + kolase 7 item.
- Halaman kategori lain (Expansions, Twists, Main Games, Family, Packs, Other Stuff):
  TIDAK dibangun pada pass ini (isi tidak tercatat); tautan memakai href "#" dengan
  komentar penjelas.
- Halaman login/signup: TIDAK ADA (tidak ada login di situs asli).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai wordmark teks, nama outlet teks, dan ubin stand-in berlabel,
  catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-cards-against-humanity-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-cards-against-humanity-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-cards-against-humanity-final.md` — file ini.
4. Replika hasil build: `cards-against-humanity/index.html`,
   `cards-against-humanity/shop.html`, `cards-against-humanity/about.html`.
