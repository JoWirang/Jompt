# SPESIFIKASI REPLIKA — Hearth & Mill East (hearthmilleast.example)
# URL: https://hearthmilleast.example
# JENIS SITUS: E-commerce (permainan kartu pesta) dengan lapisan editorial/stunt yang kuat
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser)
# Catatan: TIDAK ADA nilai hex yang dipublikasikan di live site — warna dideskripsikan
# ("pure black and pure white" + aksen merah banner), bukan nilai dari stylesheet.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL dan ditandai di tiap tempat muncul.
# Nama font "Helvetica Neue" berasal dari metadata filter galeri Godly (THIRD-PARTY
# REPORTED), BUKAN dari kode live site — ditandai di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/29-cards-against-humanity/prompt.md
# (catatan Fase 1 Tole) dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md
# section 8 (Fase 0).
# PENTING: situs ini berisi bahasa kasar/profanity dalam copy aslinya — semua teks
# disalin VERBATIM apa adanya sesuai aturan Moy (jangan sensor, jangan haluskan),
# karena itu bagian dari konten asli yang direplikasi.
# KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0
# (observasi browser live langsung, paling baru) — konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Hearth & Mill East
- URL: https://hearthmilleast.example
- JENIS SITUS: E-commerce (permainan kartu pesta) dengan lapisan editorial/stunt yang kuat. Commerce (webstore) hidup terpisah dari homepage manifesto; homepage sendiri tidak menampilkan harga dan tidak punya tombol beli.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan live site di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://hearthmilleast.example
- Header (terverifikasi di Fase 0, browser): Shop (dropdown), About, Cart (0).
  - Dropdown SHOP: teks "A party game for horrible people." + "Buy Stuff", ubin All Products, Expansions, Twists. URL tiap ubin TIDAK tercatat — lihat section 12.
  - Catatan: catatan Fase 1 Tole menyatakan "No conventional nav bar was visible in the text fetch" — KONFLIK dengan Fase 0. Build mengikuti Fase 0 (header Shop / About / Cart (0) diamati langsung di browser).
- Footer (label terlihat di Fase 0): kolom "Shop" (All Products, Main Games, Expansions, Family, Packs, Other Stuff), kolom "Info" (About, Support, Contact, Retailers, Steal, Careers), kolom "Find Us" (Facebook, Instagram, TikTok, Bluesky, Amazon, Target), kolom "Email List" ("Sign up and we'll let you know first when we do anything:"); tautan legal Terms of Use, Privacy Policy, Submission Terms, Cookie Preferences; "©2026 Hearth & Mill East LLC"; pemilih region "Indonesia". URL tiap tautan footer TIDAK tercatat — lihat section 12.
- Halaman anak yang direplikasi pada pass ini (per Fase 0): homepage (/), Shop/All Products, About (/about).
- Halaman login/akun: TIDAK ADA halaman login/akun yang terlihat (terkonfirmasi Fase 0). Cart (0) ada di header; alur keranjang/checkout TIDAK teramati — lihat section 9 dan 12.
- Sifat konten: sebagian besar editorial STATIS + commerce live (produk, harga/stok di webstore — harga TIDAK terverifikasi dari situs brand sendiri, lihat section 12). Tidak ada video, audio, peta, atau 3D yang terlihat di homepage. Bahasa: Inggris saja (versi lokal ada untuk Kanada, Australia, UK menurut FAQ — lihat section 7.10). Tema: homepage HITAM (gelap by design, tanpa toggle) — lihat konflik di section 12.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar homepage: HITAM by design (per Fase 0, browser live) — perkiraan visual #000000 (Tole mendeskripsikan "pure black and pure white", tanpa hex yang dipublikasikan).
- Teks utama: putih di atas hitam — perkiraan visual #FFFFFF.
- Kartu: hitam dan putih, seperti kartu permainan itu sendiri (kartu putih + kartu hitam).
- Aksen: SATU warna merah, HANYA di banner pengumuman musiman Sant-O-Naise ("Our jolly red egg-noggy spread") — perkiraan visual #E30613 (perkiraan visual, bukan nilai terukur).
- Tidak ada warna dekoratif lain di mana pun — pengekangan warna adalah brand-nya.
- Tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Keluarga font: Helvetica Neue — THIRD-PARTY REPORTED (metadata filter galeri Godly untuk situs ini; TIDAK diverifikasi ulang dari kode live site). Jangan klaim sebagai font dari stylesheet.
- Karakter: headline raksasa tebal (bold) hitam/putih, body copy kecil deadpan. Type melakukan hampir semua pekerjaan visual: pernyataan raksasa ("Buy the game." / "Steal the game.") diset seperti poster.
- Berat font: headline bold (teramati); body regular (teramati). Jangan dibuat extra-bold/heavy.
- Ukuran relatif: satu skala headline (enormous), satu skala body (kecil). Nilai px persis TIDAK tercatat — lihat section 12.
- Radius sudut: kartu permainan bersudut membulat kecil (karakter kartu); tidak ada radius besar yang tercatat. Bayangan: tidak tercatat. Garis pemisah: horizontal rules di antara item FAQ (per catatan Tole).

## 5. LAYOUT UMUM
- Homepage HITAM, satu kolom vertikal, teks raksasa sebagai struktur utama. Anti-design yang disengaja: giant type, press-quote satu baris, kartu putih/hitam yang bisa diklik tersebar di halaman (detail kartu tersebar TIDAK tercatat rinci — lihat section 12).
- Tidak ada container sempit yang tercatat; layout mengikuti lebar penuh dengan teks besar rata kiri (alignment persis per section TIDAK tercatat rinci — lihat section 12).
- Konsistensi total: satu skala tipe, dua warna, satu register lelucon dari atas sampai bawah.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber:
1. Announcement banner (merah) — Sant-O-Naise®
2. Header / nav (Shop dropdown, About, Cart (0))
3. Hero — H1 "Hearth & Mill East" + press quotes (NPR, Bloomberg, TIME)
4. Pitch — "Hearth & Mill East is a fill-in-the-blank party game…"
5. How it works — paragraf "The game is simple.…" (heading section TIDAK tercatat — lihat section 12)
6. "Buy the game." — carousel produk (Family Edition, Ass Pack, Weed Pack)
7. "Steal the game." — download gratis + badge "Free! Download now!"
8. "Stuff we've done." — 3 kartu stunt
9. Newsletter — "To find out first when we chop up a Picasso…"
10. FAQ — "Your dumb questions." (~20 Q&A; 12 jawaban terekam — lihat section 12)
11. Footer — kolom Shop / Info / Find Us / Email List + legal + ©2026 + region "Indonesia"
Halaman Shop/All Products: header → judul halaman "All Products" (label ubin; H1 verbatim TIDAK tercatat) → ubin kategori (All Products, Expansions, Twists) → grid produk → footer.
Halaman About (/about): header → H1 "Hearth & Mill East" → P1–P3 → quote "Excrement." — BoardGameGeek user → kolase yang bisa diklik → footer.

## 7. PER SECTION
### 7.1 Announcement banner (merah, di paling atas)
- Teks (verbatim): "Sant-O-Naise® is here! Our jolly red egg-noggy spread with 30 cards submerged in every jar!"
- Target tautan banner TIDAK tercatat — lihat section 12.

### 7.2 Header / nav
- Kiri/tengah: tautan "Shop" (dropdown), "About". Kanan: "Cart (0)".
- Dropdown SHOP: teks "A party game for horrible people." + "Buy Stuff", ubin All Products, Expansions, Twists.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: logo terpisah yang tercatat (H1 hero adalah wordmark), kolom pencarian, ikon akun, pengalih bahasa di header, toggle gelap/terang.

### 7.3 Hero
- H1 (verbatim): "Hearth & Mill East"
- Logo: wordmark SVG (per catatan Tole) — logo berhak cipta, direplikasi sebagai teks wordmark; catat sebagai perbedaan di laporan verifikasi.
- Press quotes (verbatim, tiga — mengikuti Fase 0):
  - "Bad." — NPR
  - "Stupid." — Bloomberg
  - "Hysterical." — TIME
  - Logo pers tiap outlet (per catatan Tole) — logo berhak cipta, direplikasi sebagai nama outlet teks; catat sebagai perbedaan.
- TIDAK ADA tombol di hero — tidak ada tombol CTA di bawah intro. (Catatan format lama Tole merekomendasikan MENAMBAH tombol "Buy the game — $29.00" — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah: replika TIDAK menambahkan tombol beli. Lihat section 11 dan 12.)

### 7.4 Pitch
- Paragraf (verbatim): "Hearth & Mill East is a fill-in-the-blank party game that turns your awkward personality and lackluster social skills into hours of fun! Wow."

### 7.5 How it works
- Paragraf (verbatim): "The game is simple. Each round, one player asks a question from a black card, and everyone else answers with their funniest white card."
- Heading section ini TIDAK tercatat (label "How it works" adalah label catatan Tole, bukan heading verbatim) — paragraf ditampilkan tanpa heading karangan. Lihat section 12.

### 7.6 "Buy the game."
- Heading (verbatim): "Buy the game."
- Carousel produk (per Fase 0): kartu-kartu berikut, dalam urutan tercantum:
  - Family Edition — "Play CAH with your kids."
  - Ass Pack — deskripsi TIDAK tercatat.
  - Weed Pack — deskripsi TIDAK tercatat.
- Kontrol carousel (panah/dot/hitungan) TIDAK tercatat — lihat section 12.
- Harga produk TIDAK tampil di homepage brand (terkonfirmasi catatan Tole: "The brand site itself shows no price on the homepage"). Harga retailer (Target/Amazon, Nov 2026) BUKAN harga situs brand — lihat section 12; jangan ditampilkan sebagai harga brand.

### 7.7 "Steal the game."
- Heading (verbatim): "Steal the game."
- Paragraf (verbatim): "Since day one, Hearth & Mill East has been available as a free download on our website. You can download the PDFs and printing instructions right here — all you need is a printer, scissors, and a prehensile appendage."
- Paragraf (verbatim): "Please note: there's no legal way to use these PDFs to make money, so don't ask."
- Badge (verbatim): "Free! Download now!"
- Tautan "Download Files" (per Fase 0) — teks tautan unduhan di section ini.
- Target tautan unduhan (file PDF) TIDAK tercatat — tautan memakai href "#" dengan penanda. Lihat section 12.

### 7.8 "Stuff we've done."
- Heading (verbatim): "Stuff we've done."
- Tiga kartu stunt, masing-masing gambar + judul + satu baris deskripsi (verbatim):
  - "Black Friday 2018" — "Holy fuck we had some deals."
  - "Science Scholarship" — "A full-tuition scholarship for women."
  - "Holiday Hole" — "You paid us to dig a big hole in the ground."
- Foto/gambar kartu berhak cipta — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.

### 7.9 Newsletter (homepage)
- Teks (verbatim, per Fase 0): "To find out first when we chop up a Picasso, give us your email: ... We'll only email you like twice a year and we won't share your info with anybody else."
- Tanda "..." menandai posisi kolom input email di tengah kalimat (seperti tercantum di Fase 0).
- Label tombol submit TIDAK tercatat — lihat section 12.

### 7.10 FAQ — "Your dumb questions."
- Heading (verbatim): "Your dumb questions."
- Jumlah: ~20 Q&A (per Fase 0). Yang terekam di catatan Tole: 12 fragmen JAWABAN (verbatim di bawah). PERTANYAAN-nya TIDAK tercatat verbatim di kedua sumber — di replika tiap jawaban ditampilkan dengan penanda "[Question not recorded]" (bukan pertanyaan karangan). ~8 Q&A lainnya TIDAK terekam sama sekali — lihat section 12.
- Jawaban-jawaban verbatim (urutan seperti tercantum di catatan Tole):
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
- Tautan yang disebut di dalam jawaban (webstore, official rules, webstore FAQ, Hearth & Mill East Lab, Pretend You're Xyzzy, Your Dumb Jokes, hello@hearthmilleast.example) — target URL TIDAK tercatat; di replika memakai href "#" dengan penanda. Lihat section 12.
- Model interaksi: per catatan Tole §4, item FAQ "dipisahkan oleh horizontal rules; jawaban dalam plain text" — SEMUA jawaban tampil sekaligus, BUKAN accordion. Generation prompt format lama Tole menginstruksikan FAQ "expand/collapse on click dengan marker +/-" — itu KARANGAN format lama, bukan observasi; aturan Moy: replika menampilkan semua jawaban sekaligus, tanpa interaksi expand/collapse. Lihat section 8 dan 12.

### 7.11 Footer
- Kolom "Shop": All Products, Main Games, Expansions, Family, Packs, Other Stuff.
- Kolom "Info": About, Support, Contact, Retailers, Steal, Careers.
- Kolom "Find Us": Facebook, Instagram, TikTok, Bluesky, Amazon, Target.
- Kolom "Email List": "Sign up and we'll let you know first when we do anything:" + kolom input email. Label tombol submit TIDAK tercatat — lihat section 12.
- Tautan legal: Terms of Use, Privacy Policy, Submission Terms, Cookie Preferences.
- Baris copyright (verbatim): "©2026 Hearth & Mill East LLC"
- Pemilih region: "Indonesia".
- Heading kolom ("Shop" / "Info" / "Find Us" / "Email List") TERCATAT di Fase 0 — dipakai apa adanya.

### 7.12 Halaman Shop / All Products
- Judul halaman: "All Products" (label ubin dropdown; H1 verbatim TIDAK tercatat — lihat section 12).
- Ubin kategori (dari dropdown Shop): All Products, Expansions, Twists.
- Kategori tambahan (dari kolom footer Shop): Main Games, Family, Packs, Other Stuff.
- Kartu produk yang terekam namanya:
  - Main Game (nama dari kategori footer "Main Games" + listing retailer; deskripsi/harga TIDAK tercatat dari situs brand)
  - Family Edition — "Play CAH with your kids."
  - Ass Pack — deskripsi TIDAK tercatat.
  - Weed Pack — deskripsi TIDAK tercatat.
- Harga: TIDAK tercatat dari situs brand — di replika tiap kartu memakai penanda "[Price not recorded from the brand site]". Harga retailer (lihat section 12) TIDAK ditampilkan sebagai harga brand.
- Filter/sort/pagination halaman Shop TIDAK tercatat — lihat section 12.

### 7.13 Halaman About (/about)
- H1 (verbatim): "Hearth & Mill East"
- P1 (verbatim): "Hearth & Mill East is a game made of cards. You put the cards together to make jokes. It's pretty stupid!"
- P2 (verbatim): "We made the first version to play at a New Year's Eve party. People seemed to like it, so we put it up on Kickstarter in 2010. It made a lot of money. We couldn't believe it."
- P3 (verbatim): "Since then, we've done a lot of stupid things with the money, like mail people poop, sell a car for $97, sue Elon Musk, and dig a hole for no reason. We also donated a bunch of money to charity because we felt bad."
- Quote (verbatim): "Excrement." — BoardGameGeek user
- Kolase yang bisa diklik (item bernama, per Fase 0): 90s Nostalgia Pack, Science Ambassador Scholarship, ClickHole, 2018 Halloween Candy, Potato, Prongles, Dan Ackroyd's Conehead, "dsb." (item lain TIDAK tercatat — lihat section 12).
- Gambar kolase berhak cipta — replika memakai ubin stand-in berlabel nama item dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Header/footer halaman About sama dengan homepage (chrome situs).

## 8. KOMPONEN & INTERAKSI
- Announcement banner: teks statis (merah).
- Header dropdown Shop: dropdown yang terbuka saat hover/klik (perilaku buka/tutup persis TIDAK tercatat — replika memakai hover, seperti konvensi umum; lihat section 12).
- Press-quote row: satu baris kutipan + nama outlet (statis).
- Kartu putih/hitam yang bisa diklik tersebar di homepage (per Fase 0) — kartu mana dan tautan ke mana TIDAK tercatat rinci; di replika motif kartu dipakai pada kartu produk dan kartu stunt yang memang tercatat. Lihat section 12.
- Carousel "Buy the game.": carousel (per Fase 0) — kontrolnya TIDAK tercatat; di replika kartu ditampilkan sebagai baris yang bisa di-scroll horizontal, tanpa panah/dot karangan. Lihat section 12.
- Badge "Free! Download now!": badge statis. Generation prompt format lama Tole menginstruksikan badge "slow gentle rotation wobble" dan heading Buy/Steal "hover invert (black background, white text)" serta "subtle fade-in on scroll" — itu KARANGAN format lama, BUKAN observasi; aturan Moy: TIDAK dibangun.
- FAQ: SEMUA jawaban tampil sekaligus, dipisahkan horizontal rules — BUKAN accordion (lihat 7.10).
- Form newsletter (homepage + footer): kolom input email. Perilaku submit/pesan sukses/error TIDAK tercatat — replika tidak mengirim apa pun (form memakai penanda; submit dicegah).
- Cart (0): indikator keranjang di header; alur keranjang/checkout TIDAK teramati (lihat section 9).
- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber.
- Animasi: TIDAK ADA animasi yang terverifikasi dari observasi (situs ini "almost none — that is the point" menurut catatan Tole, tapi itu penilaian audit, bukan observasi interaksi). Tidak ada animasi yang dibangun.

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

## 9. ALUR (jika ada)
- Alur utama: banner → hero → pitch → Buy/Steal → stunt → newsletter → FAQ → footer. Tidak ada alur form/keranjang/checkout yang teramati di homepage.
- Commerce: homepage TIDAK menjual langsung — pembelian lewat webstore terpisah (tautan "Buy Stuff" / webstore). Alur webstore/keranjang/checkout TIDAK teramati dan TIDAK dibangun pada pass ini.
- Download gratis: "Steal the game." → "Download Files" → file PDF + printing instructions (file tidak disertakan; tautan memakai penanda).
- Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom ditumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi; catat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA harga di homepage brand (terkonfirmasi catatan Tole).
- TIDAK ADA tombol beli di homepage (hanya "Buy the game." sebagai heading + carousel produk; pembelian lewat webstore).
- TIDAK ADA halaman login/akun (terkonfirmasi Fase 0).
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- TIDAK ADA pengalih bahasa di header/footer (hanya pemilih region "Indonesia" di footer); TIDAK ADA toggle gelap/terang (homepage hitam by design).
- TIDAK ADA popup, modal, atau banner cookie yang teramati selama kunjungan.
- TIDAK ADA kolom pencarian di header.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH tombol "Buy the game — $29.00" dan "minimal footer nav" — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan tombol beli (harga $29.00 adalah harga retailer, bukan harga situs brand) dan TIDAK menambahkan nav baru (footer nav kolom Shop/Info/Find Us/Email List sudah ada di situs asli per Fase 0). Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Generation prompt format lama Tole juga menginstruksikan interaksi karangan (fade-in on scroll, hover invert pada heading Buy/Steal, FAQ expand/collapse +/-, badge rotation wobble) — TIDAK dibangun, karena tidak terobservasi.

## 12. YANG BELUM PASTI
- KONFLIK WARNA LATAR HOMEPAGE: catatan Tole §1/§3 menyatakan "White page, black text" (dari text fetch), sedangkan Fase 0 (browser live, 22 Nov 21:20–21:31 WIB) mengamati homepage HITAM (gelap by design). Build mengikuti Fase 0 (observasi visual langsung). Kemungkinan text fetch Tole tidak menangkap latar; perlu cek ulang live bila ragu.
- KONFLIK NAVIGASI: catatan Tole menyatakan tidak ada nav bar konvensional (text fetch tidak mengembalikan label nav); Fase 0 mengamati header Shop / About / Cart (0) + dropdown Shop. Build mengikuti Fase 0.
- KONFLIK PRESS QUOTES: catatan Tole §3 menyebut "Bad." — NPR dan "Stupid." — Bloomberg saja; Fase 0 menambahkan "Hysterical." — TIME. Build mengikuti Fase 0 (ketiga kutipan).
- Font "Helvetica Neue": THIRD-PARTY REPORTED (metadata filter galeri Godly), TIDAK diverifikasi dari kode live site — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi. Semua hex: perkiraan visual, bukan nilai stylesheet.
- Harga retailer (Target/Amazon, Nov 2026, per catatan Tole §3 — BUKAN harga situs brand): Main Game $29.00; Sant-O-Naise $12.99; Nasty Bundle $20.00; Super Box expansion $19.99; Family Edition $29.00; Ultimate Expansion $129.00. Harga webstore brand sendiri TIDAK terverifikasi. Fase 0 menyebut "produk $5 packs dsb." tanpa rincian produk/harga. Semua harga/stok adalah SNAPSHOT 22 Nov 2026, bukan nilai live.
- FAQ: pertanyaan TIDAK tercatat verbatim (hanya 12 fragmen jawaban); ~8 dari ~20 Q&A TIDAK terekam sama sekali; model interaksi accordion TIDAK terverifikasi (fetch menunjukkan jawaban plain text dipisah horizontal rules) — replika menampilkan semua jawaban sekaligus.
- KONFLIK FAQ ACCORDION (baru, observasi live 23 Nov 2026 batch 8): live browser menunjukkan FAQ ADALAH accordion — klik pertanyaan meng-expand jawabannya dan "+" di ujung kanan baris rotate/berubah jadi "×", baris lain tetap "+" / collapsed. Ini MEMBANTAH catatan Fase 1 (text/DOM fetch: semua jawaban tampil sekaligus dipisah horizontal rules) yang dipakai build replika (§7.10, §8, §11). Replika saat ini menampilkan semua jawaban sekaligus — PERLU PERBAIKAN BUILD: ubah FAQ menjadi accordion sesuai live. Aturan Moy "jangan ubah model interaksi" berlaku untuk model yang terverifikasi; model live kini terverifikasi sebagai accordion.
- KONFLIK BANNER COOKIE (baru, observasi live 23 Nov 2026 batch 8): live menampilkan dialog cookie-consent ("Our site uses cookies…", tombol Accept All / Reject All / Customize) yang menutupi hero saat load; klik "Reject All" menutupnya dan mengungkap kartu. Ini MEMBANTAH §11 ("TIDAK ADA popup, modal, atau banner cookie yang teramati"). Replika tidak punya dialog cookie (0 kemunculan "cookie" di index.html) — PERLU PERBAIKAN BUILD: tambah dialog cookie + perilaku dismiss.
- KOREKSI KARTU HERO RE-DEAL (baru, observasi live 23 Nov 2026 batch 8): klik kartu hero me-re-deal deck (set kartu, posisi, dan rotasi berubah — mis. kartu hitam "Coming to Broadway" muncul, "My gay best friend" pindah); lihat §8A baris 6. Replika belum membangun re-deal ini — PERLU PERBAIKAN BUILD.
- KOREKSI CAROUSEL (baru, observasi live 23 Nov 2026 batch 8): klik "Next" menggeser baris produk ke kiri; produk "Culture Wars Pack" dan "Hot Box" muncul di carousel live — kedua nama ini TIDAK ada di daftar §7.6 (Family Edition, Ass Pack, Weed Pack). Perlu observasi ulang daftar produk carousel lengkap sebelum perbaikan build.
- IKON FLOATING PITCH (baru, observasi live 23 Nov 2026 batch 8): ikon tersebar statis terverifikasi; drift/floating kontinu TIDAK terkonfirmasi antar still screenshot — jangan bangun animasi drift.
- Fade-in section saat scroll, hover invert heading Buy/Steal, dan badge wobble tetap TIDAK terverifikasi di observasi live 23 Nov 2026 (tidak tertangkap / tidak dites) — tetap klaim format lama, bukan fakta.
- "Buy the game.": deskripsi Ass Pack dan Weed Pack TIDAK tercatat; kontrol carousel TIDAK tercatat; copy lain di section ini (selain heading + kartu) TIDAK tercatat.
- Kartu putih/hitam yang bisa diklik tersebar di homepage (Fase 0): kartu mana, isi teksnya, dan tautan ke mana TIDAK tercatat rinci.
- Newsletter homepage: label tombol submit TIDAK tercatat; perilaku submit/pesan sukses TIDAK tercatat. Footer Email List: label tombol submit TIDAK tercatat.
- Dropdown Shop: URL tiap ubin (All Products, Expansions, Twists) dan target tautan "Buy Stuff" TIDAK tercatat. Target tautan banner Sant-O-Naise® TIDAK tercatat. Target tautan "Download Files" / file PDF TIDAK tercatat. Target URL tautan di dalam jawaban FAQ (webstore, official rules, webstore FAQ, Hearth & Mill East Lab, Pretend You're Xyzzy, Your Dumb Jokes) TIDAK tercatat.
- Halaman Shop/All Products: H1 verbatim TIDAK tercatat (judul memakai label ubin "All Products"); deskripsi/harga produk TIDAK tercatat dari situs brand; filter/sort/pagination TIDAK tercatat; isi halaman kategori lain (Expansions, Twists, Main Games, Family, Packs, Other Stuff) TIDAK tercatat.
- Halaman About: item kolase selain 7 nama tercatat ("dsb.") TIDAK tercatat; target tiap ubin kolase TIDAK tercatat; teks lain di halaman About (selain P1–P3 + quote) TIDAK tercatat.
- Heading section "How it works": label catatan, bukan heading verbatim — paragraf ditampilkan tanpa heading.
- Nilai px ukuran font, lebar maksimum, padding sisi, jarak antar-section: TIDAK tercatat di kedua sumber; replika memakai nilai yang wajar untuk tampilan (headline raksasa, body kecil) — ini pendekatan, bukan observasi.
- Alignment teks per section, perilaku header saat scroll, perilaku buka/tutup dropdown Shop: TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: tidak ada (tidak ada login); webstore/keranjang/checkout: isi tidak teramati, tidak dibangun.
- Foto/gambar berhak cipta (logo, logo pers, foto produk, foto stunt, kolase About): tidak bisa disalin mentah — replika memakai teks wordmark, nama outlet teks, dan ubin stand-in berlabel, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: harga/stok webstore adalah snapshot observasi 22 Nov 2026; banner Sant-O-Naise® adalah banner musiman (dapat berubah).
