# SPESIFIKASI REPLIKA — GridRunner Digital (gridrunnerdigital.example)
# URL: https://gridrunnerdigital.example
# JENIS SITUS: Company profile / landing page (satu halaman panjang + 2 halaman legal)
# Tanggal observasi: 22 Nov 2026 (live, the gallery batch 3, SOTD 4 Nov 2026)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-3-2026-11-22.md
#   (bagian "## 4. GridRunner Digital — 4 Nov 2026" — satu-satunya sumber fakta Fase 1)
#   + ~/workspace/replika-website/awwwards-fase-0-batch3-2026-11-22.md
#   (bagian "## 4. GridRunner Digital" — jenis situs + peta situs + sifat konten).

---

## 1. IDENTITAS
- Nama situs: GridRunner Digital
- URL: https://gridrunnerdigital.example
- JENIS SITUS: Company profile / landing page — aplikasi pra-peluncuran (iOS self-improvement app): "Real-world quests, every day"; signup waitlist. Satu halaman panjang yang mempresentasikan aplikasi yang belum live. Bukan toko, bukan blog, bukan portofolio, bukan SaaS/dashboard.
- Creator: Studio Haven.
- Penghargaan (the gallery): SOTD 4 Nov 2026, 7.35/10; DEV AWARD 7.57/10.
- SOTD breakdown (Design / Usability / Creativity / Content): 7.40 / 6.98 / 7.65 / 7.71. DEV breakdown: 7.40 / 8.00 / 7.20 / 8.20 / 7.40 / 7.00.
- the gallery description (verbatim): "Branding and a scroll-driven 3D web experience for GridRunner Digital – an iOS self-improvement app that turns real-world quests into RPG stats."
- the gallery categories: Games & Entertainment, Mobile & Apps, Promotional, Scrolling, Single page, Storytelling, 3D, Filters and Effects, Footer Design.
- Technologies & tools (the gallery): WebGL, Matter.js, Blender.
- Highlighted elements (the gallery): Stats section, Guilds, Quest Card Flow, Waitlist+footer, Hero, Totems, Preloader.
- Tanggal observasi: 22 Nov 2026.

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN utama + DUA halaman legal (tautan footer). Tidak ada login, tidak ada paywall (aplikasinya sendiri belum live; waitlist saja).
- Halaman utama (ditiru dulu): Homepage — https://gridrunnerdigital.example — seluruh situs satu halaman panjang dengan chapter. Tanpa menu.
- Halaman 2: Privacy — /privacy — dicapai dari tautan footer "Privacy". Isi halaman Privacy TIDAK terobservasi — lihat section 12.
- Halaman 3: Terms — /terms — dicapai dari tautan footer "Terms". Isi halaman Terms TIDAK terobservasi — lihat section 12.
- Hierarki: homepage halaman primer; Privacy dan Terms halaman legal sekunder.
- Tautan eksternal: email "hello@gridrunnerdigital.example" di footer (href mailto: tidak terverifikasi — lihat section 12). Tidak ada tautan sosial yang tercatat di research file.
- Sifat konten: STATIS (konten marketing statis). Satu-satunya elemen dinamis yang teramati: animasi kartu bergaya 3D yang digerakkan scroll dan navigasi chapter; tanpa data live. Tidak ada video, audio, peta, 3D embed, atau embed lain yang teramati (WebGL/Matter.js/Blender adalah teknologi yang dicantumkan the gallery, bukan embed yang teramati isinya). Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang.
- Catatan konflik sumber (lihat juga section 12): ringkasan Fase 0 menulis urutan chapter sebagai "Hero → "Not another app" → Tiers → Quests → How it works → Waitlist/FAQ" dan menyebut desain "pink/terang". Kedua hal itu TIDAK cocok dengan observasi live di research file (chapter berlabel "About Problem — Chapter 01" dst., latar hitam/gelap). Spesifikasi ini mengikuti research file (observasi live); ringkasan Fase 0 dicatat sebagai konflik, bukan sebagai fakta.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam/gelap — palet the gallery #182124 (very dark slate) cocok dengan latar dominan yang teramati.
- Teks utama: putih dan off-white — palet the gallery #f2f0f0 (off-white) cocok dengan teks dominan yang teramati.
- Pil "Join Waitlist": lilac/pink pucat (perkiraan visual — hex tidak tercatat).
- Kartu quest: putih, kuning, merah, dan lilac.
- Punggung kartu quest bermotif: kuning/hitam kotak-kotak; merah/oranye geometris; lilac bermotif bunga cokelat.
- Warna lain: tidak ada warna aksen lain yang tercatat. Hex di atas (kecuali dua warna palet the gallery) adalah PERKIRAAN VISUAL dari screenshot, bukan nilai dari stylesheet. Warna latar loader, warna teks sekunder, warna garis, dan hex pil "Join Waitlist" TIDAK tercatat — lihat section 12.

## 4. TIPOGRAFI
- Tiga gaya yang teramati:
  1. Display: serif kontras tinggi raksasa, untuk "RECLAIM YOUR LIFE". Berat tidak dinyatakan dalam satuan — dicatat sebagai "serif kontras tinggi raksasa" seperti teramati; jangan ditebak beratnya.
  2. Judul kartu quest: sans-serif tebal (bold), untuk judul kartu quest.
  3. Isi/label: sans-serif kecil bersih, untuk body dan label.
- Tidak ada nama font yang dipublikasikan atau dinyatakan — jangan karang nama font; pakai serif kontras tinggi + sans-serif tebal/kecil yang mirip.
- Huruf besar/kecil: judul-judul chapter besar ditulis huruf kapital semua di halaman (mis. "EVERYONE'S OUT LIVING. YOU'RE WATCHING THEM DO IT ON A SCREEN."); teks isi memakai huruf campur normal; label chapter memakai bentuk "About Problem — Chapter 01" (huruf campur). Salin persis seperti di section 7.
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat di research file — lihat section 12. Jangan diasumsikan.

## 5. LAYOUT UMUM
- Satu halaman panjang, section demi section dari atas ke bawah (urutan di section 6).
- Header: satu baris — logo "GridRunner Digital" kiri, strapline tengah, pil "Join Waitlist" kanan. Apakah header fixed, menyusut, atau hilang saat scroll TIDAK tercatat — lihat section 12.
- Hero: judul "RECLAIM YOUR LIFE" di atas ladang kartu quest mengambang.
- Chapter: tiap chapter diberi label bentuk "About … — Chapter 0N" (kecuali section quest-clock, yang tidak berlabel chapter — lihat section 7.3).
- Lebar maksimum, padding sisi, jarak antar-section: TIDAK tercatat di research file — lihat section 12. Jangan diasumsikan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai research file):
1. Loader (persentase loading terlihat saat load — lihat section 7.1)
2. Header (fixed atau tidak — belum pasti) + Hero — "RECLAIM YOUR LIFE" + ladang kartu quest mengambang
3. "About Problem — Chapter 01"
4. Section quest-clock (TANPA nomor chapter di tampilan teks, antara Ch.01 dan Ch.03 — nomor chapter-nya TIDAK dinyatakan, jangan ditebak; JANGAN disebut "Chapter 02")
5. "About Journey — Chapter 03"
6. "About Voice Feedback — Chapter 04"
7. "About Totems — Chapter 05"
8. "About Stats — Chapter 06"
9. "About Guilds — Chapter 07"
10. "Get in early — Chapter 08"
11. Footer
Halaman Privacy (/privacy): isi tidak terobservasi.
Halaman Terms (/terms): isi tidak terobservasi.

## 7. PER SECTION
### 7.1 Loader
- Ada preloader (dicantumkan the gallery sebagai highlighted element "Preloader").
- Satu-satunya fakta loader yang teramati: persentase loading terlihat saat load — "87%" terlihat saat load — sebelum hero muncul; setelah itu hero tampil.
- TIDAK tercatat: latar loader, bentuk/animasi loader, teks loader, posisi persen, angka awal hitungan, apakah persen menghitung naik dari 0, dan apa yang TIDAK ada di layar loader. Semua itu TIDAK BOLEH dikarang — lihat section 12. Di replika, loader dibangun hanya sebagai layar persen sederhana yang menghitung ke 100% lalu menampilkan hero, dan keterbatasan ini dicatat di laporan verifikasi.

### 7.2 Header (satu baris)
- Kiri: logo "GridRunner Digital".
- Tengah: strapline "One real-world quest a day. Four stats that go up when you do things out in the world."
- Kanan: pil "Join Waitlist" (lilac/pink pucat).
- TIDAK ADA: menu navigasi. Tidak ada tautan menu, dropdown, jam live, kolom pencarian, ikon keranjang/akun, atau pengalih bahasa yang tercatat.
- Perilaku header saat scroll TIDAK tercatat — lihat section 12.

### 7.3 Hero
- Judul: "RECLAIM YOUR LIFE" (serif kontras tinggi raksasa).
- Di bawah judul: ladang kartu quest mengambang (scroll-driven 3D field).
- Kartu quest yang terlihat (teks verbatim):
  - "The Wind Shifters — Sit in silence for 10 minutes. No podcast, no music, no phone. Just wherever you are."
  - "The Temperers of Steel — Leave your phone in another room for the next 2 hours. Out of reach, out of mind. Two hours to find out what your hands do without it."
  - "The Brotherhood of Tale — Do something with your hands today that isn't typing. Cook, fix, draw, build. Make one thing the screen had nothing to do with."
- Tiap kartu menunjukkan voice note "0:18" dan "+12".
- Kartu quest berwarna putih, kuning, merah, dan lilac, dengan punggung bermotif (kuning/hitam kotak-kotak, merah/oranye geometris, lilac bermotif bunga cokelat).
- Tombol di hero selain pil "Join Waitlist" di header: TIDAK tercatat. Jangan tambah tombol CTA di hero.

### 7.4 "About Problem — Chapter 01"
- Label chapter: "About Problem — Chapter 01".
- Judul (verbatim, huruf kapital semua): "EVERYONE'S OUT LIVING. YOU'RE WATCHING THEM DO IT ON A SCREEN."
- Body (verbatim): "Same week, over and over, until you can't tell them apart. You keep meaning to do the thing, go to the place, become the person, and somehow it's always next week. The loop is comfortable, which is the problem, because comfortable is how a whole year slips by with nothing in it worth remembering."

### 7.5 Section quest-clock (TANPA nomor chapter)
- Section ini TIDAK berlabel chapter di tampilan teks halaman; posisinya antara Ch.01 dan Ch.03. Nomor chapter-nya TIDAK dinyatakan — JANGAN ditebak, JANGAN disebut "Chapter 02".
- Teks (verbatim, dalam urutan seperti tercatat):
  - "Quest accepted. Clock's running."
  - "QUEST ACCEPTED. CLOCK'S RUNNING."
  - "Now there's a clock on it. Forty-eight hours to go do the thing, because 'later' is how every one of these dies."
  - "Not 24, since a day is too easy to lose to work or weather or a bad mood. Two days gives you room to fit it into a real life, and keeps it tight enough that you can't quietly let it slide. The clock is there to turn someday into this week."
- Angka yang dipakai: "Forty-eight hours", "Not 24", "Two days". Jangan diubah menjadi angka lain.
- Bentuk tampilan jam/clock itu sendiri (apakah ada hitung mundur visual, angka jam, atau hanya teks) TIDAK tercatat — lihat section 12.

### 7.6 "About Journey — Chapter 03"
- Label chapter: "About Journey — Chapter 03".
- Judul (verbatim): "IT STARTS AS ONE QUEST. IT RARELY STAYS THAT WAY."
- Sub-teks (verbatim): "No promises. Just what tends to happen when you show up."
- Lima numbered chances (verbatim, lengkap):
  - 01 "A chance To end up at someone's table. You went out to do one small thing. Six hours later you're somewhere you didn't plan, with people you didn't know this morning."
  - 02 "A chance To be the only one out there. No one watching, no one to tell. Just you, somewhere you'd normally never be at this hour."
  - 03 "A chance To find the place you'd have walked past. A street you never turn down. A door you never tried. It was there the whole time."
  - 04 "A chance To find the scary thing was nothing. The thing you'd been putting off for weeks took four minutes. Then it was just done."
  - 05 "A chance To come home with something to tell. Not a screenshot. An actual thing that happened, that you were in the middle of."
- Perhatikan ejaan persis: tiap item memakai pola "A chance To …" (kata "To" huruf kapital T setelah "chance").

### 7.7 "About Voice Feedback — Chapter 04"
- Label chapter: "About Voice Feedback — Chapter 04".
- Judul (verbatim): "TELL FUTURE SELF AND SEEKERS AFTER WHAT WAS THAT LIKE?"
- Sub-teks (verbatim): "Leave a voice for yourself and for others"
- Pil kesulitan (verbatim, tiga pil): "Easy / Medium / Hard"
- Body 1 (verbatim): "The quest fades by tomorrow. What you felt right after doing it doesn't. Say it out loud while it's fresh, thirty seconds or three minutes, and you've got it forever. It's how a thing you did becomes a thing you remember."
- Body 2 (verbatim): "Before you start, hear what other people said about this one. After you're done, leave yours for whoever gets it next. Same quest, a hundred different nights. Yours will be the best one."
- Baris (verbatim): "You can make it longer, right?"
- Konteks/posisi persis baris "You can make it longer, right?" (apakah itu label kontrol, kutipan, atau pertanyaan UI) TIDAK tercatat — lihat section 12. Jangan ubah maknanya dengan menambahkan konteks.
- Apakah ada pemutar voice note / tombol rekam yang teramati di section ini TIDAK tercatat — lihat section 12.

### 7.8 "About Totems — Chapter 05"
- Label chapter: "About Totems — Chapter 05".
- Teks (verbatim):
  - "DUCK / THE KNIGHT — Took an oath nobody asked for. Honor in full armor, waddling in anyway."
  - "(1) SIX TOTEMS. ONE'S YOURS."
  - "You pick one when you start. It levels up as you do, and it's the face you wear the whole way. Pick the one you're trying to become."
- Totem (enam nama, verbatim): Duck, Cat, Bear, Rat, Frog, Penguin.
- Hanya totem Duck ("DUCK / THE KNIGHT") yang teksnya terverifikasi; gambar totem selain Duck/The Knight TIDAK diverifikasi satu per satu di screenshot. Judul/gelar untuk Cat, Bear, Rat, Frog, dan Penguin (bila ada) TIDAK tercatat — jangan dikarang.
- Arti "(1)" di "(1) SIX TOTEMS. ONE'S YOURS." TIDAK tercatat (apakah itu penomoran, jumlah, atau elemen lain) — salin apa adanya, jangan ditafsirkan.
- Bentuk totem selector (apakah klik memilih totem, apakah ada gambar tiap totem) TIDAK tercatat secara rinci — lihat section 12.

### 7.9 "About Stats — Chapter 06"
- Label chapter: "About Stats — Chapter 06".
- Judul (verbatim): "EVERY QUEST LANDS SOMEWHERE."
- Body (verbatim): "Point at the part of yourself you want to build, and the quests you take pile up there. Strength, intellect, charisma, wisdom. Some land exactly where you aimed. Some surprise you. Either way, it adds up into someone you weren't last month."
- Atribusi guild (verbatim): "Charisma, from The Wind Shifters. Strength, from The Temperers of Steel. Wisdom, from The Keepers of Time. Intellect, from The Brotherhood of Tale."
- Stat yang ditampilkan (verbatim, nilai 0): Charisma 0, Strength 0, Wisdom 0, Intellect 0.
- Perhatikan: urutan stat di body ("Strength, intellect, charisma, wisdom") BERBEDA dengan urutan stat yang ditampilkan ("Charisma 0, Strength 0, Wisdom 0, Intellect 0") — keduanya disalin apa adanya, jangan diseragamkan.
- Apakah stat berupa counter yang menghitung naik saat scroll atau statis TIDAK tercatat — lihat section 12. "The Keepers of Time" hanya muncul di atribusi ini; teks quest-nya TIDAK tercatat.

### 7.10 "About Guilds — Chapter 07"
- Label chapter: "About Guilds — Chapter 07".
- Judul kecil (verbatim): "Join a guild. Or start one."
- Judul besar (verbatim): "PICK YOUR GUILDS. THEY DEFINE YOUR QUESTS"
- Body (verbatim): "A GUILD IS A CORNER OF GridRunner Digital BUILT AROUND ONE THING. Getting strong. Getting out more. Slowing down. Making stuff. Join the ones that fit the life you want, and that's where your daily quests start coming from. Or make your own, for your city, your crew, whatever you're into, and pull others in. Nobody's ranked. You just get to see you're not the only one out here."
- Daftar guild bernama satu per satu (selain yang disebut di kartu quest / atribusi stat) TIDAK tercatat — jangan dikarang. Frasa "Getting strong. Getting out more. Slowing down. Making stuff." adalah isi body di atas, bukan daftar nama guild.
- Bentuk daftar guild (apakah kartu yang bisa diklik, apakah ada tombol join) TIDAK tercatat — lihat section 12.

### 7.11 "Get in early — Chapter 08"
- Label chapter: "Get in early — Chapter 08".
- Judul (verbatim): "Stop meaning to. Start doing."
- Body (verbatim): "We're still building GridRunner Digital, and we're letting the first group in when it's ready. Leave your email and you'll be near the front of the line."
- Label field (verbatim): "YOUR EMAIL" — dalam tampilan teks research file, lettering ini vertikal.
- Baris (verbatim): "Early access · No card, no spam"
- Ada email waitlist field (satu field email). Placeholder field, teks tombol submit, dan pesan setelah submit TIDAK tercatat — lihat section 12. Alur waitlist TIDAK diuji (tidak ada email yang dimasukkan saat observasi), jadi JANGAN membangun alur sukses/error karangan.

### 7.12 Footer
- Teks/tautan footer (verbatim, dalam urutan seperti tercatat di research file): "Made by Studio Haven", Privacy, "Real Life Happens Offline", "hello@gridrunnerdigital.example", Terms, "Join Waitlist".
- "Privacy" menaut ke /privacy; "Terms" menaut ke /terms (Fase 0). "Join Waitlist" di footer — targetnya TIDAK tercatat (apakah anchor ke section waitlist Chapter 08 atau tautan lain) — lihat section 12.
- Posisi persis tiap item footer (kiri/kanan/tengah, baris mana), baris copyright, dan tanggal TIDAK tercatat — lihat section 12. Tidak ada tanggal copyright yang tercatat di research file; jangan tambah "© 2026" atau sejenisnya.
- Href mailto: untuk "hello@gridrunnerdigital.example" TIDAK terverifikasi — di replika tampil sebagai teks/tautan email generik dan dicatat di laporan verifikasi.

## 8. KOMPONEN & INTERAKSI
- Preloader: persentase loading terlihat saat load (87% terlihat); hero muncul setelahnya. Detail lain tidak tercatat (lihat §7.1).
- Hero — ladang kartu quest 3D yang digerakkan scroll: kartu mengambang/miring dalam kedalaman; posisi/sudut kartu BERBEDA di screenshot berurutan — artinya posisi kartu berubah mengikuti scroll, bukan statis. Ini model interaksi scroll-driven, BUKAN carousel yang diklik. Tidak ada panah/dot/kontrol kartu yang tercatat.
- Chapter navigation: dicantumkan sebagai komponen di research file, tapi bentuk, posisi, dan perilakunya TIDAK tercatat secara rinci — lihat section 12. Jangan tambah nav chapter karangan (mis. dot-nav atau menu samping) di luar yang teramati; di replika, navigasi chapter hanya berupa urutan section + anchor dari header/footer yang terverifikasi.
- Difficulty pills (Ch.04): "Easy / Medium / Hard" — apakah pil bisa diklik/dipilih dan apa yang terjadi saat dipilih TIDAK tercatat.
- Totem selector (Ch.05): totem bisa dipilih ("You pick one when you start") — perilaku klik dan state terpilih TIDAK tercatat secara rinci.
- Stat counters (Ch.06): stat ditampilkan dengan nilai 0 — apakah menghitung naik TIDAK tercatat.
- Guild list (Ch.07): bentuk dan perilaku TIDAK tercatat.
- Email waitlist field (Ch.08): ada satu field email — alur submit TIDAK diuji, pesan sukses/error TIDAK tercatat.
- Animasi: kartu hero mengambang/miring mengikuti scroll (posisi/sudut berbeda antar screenshot). Animasi lain (fade-in, parallax, hover) TIDAK tercatat secara rinci.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader lavender ("LOADING 100%") | load | Preloader lavender dengan visual kartu dan teks "LOADING 100%"; screenshot pertama sudah menunjukkan 100% dan hero ("RECLAIM YOUR LIFE") bisa dipakai dalam tunggu 5 detik pertama; durasi total preloader tidak tercatat. (Riset Fase 1 pernah melihat "87%" saat load.) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 + riset) |
| 2 | Kartu quest hero — carousel 3D berputar mengikuti scroll | scroll | Ladang kartu quest 3D yang digerakkan scroll: kartu mengambang/miring dalam kedalaman dan berputar saat scroll; BUKAN carousel yang diklik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 + riset) |
| 3 | Kartu quest hero auto-rotate saat diam | kontinu (tanpa input) | Kartu tampak seperti carousel auto-rotate, tetapi klaster kartu berada di posisi identik di screenshot berjarak 5 detik — tidak auto-rotate saat diam; hanya bergerak dengan scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026) |
| 4 | Sekuens chapter scroll-scrubbed/pinned | scroll | Scroll memajukan sekuens chapter raksasa: "CHAPTER 01" dengan carousel kartu 3D yang berputar saat scroll; section timer latar besar "47:59:22"; lalu section voice, totem, dan guild; timing/easing scrub tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 5 | Baris list quest harian fade/slide-in + gambar membesar | scroll (masuk viewport) | Baris list ("A NEW QUEST EVERY MORNING", "BATTLE BOTS IN DUELS", "RACE FRIENDS IN REAL TIME", "PLAY THE MAP") fade/slide-in dengan gambarnya membesar saat masuk | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 6 | Timer latar "47:59:22" berdetak (countdown) | kontinu | Timer besar tampak seperti countdown, tetapi tidak terlihat berdetak dalam detik-detik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati timer selama ≥10 detik dan catat apakah angkanya berdetak |
| 7 | Hover pil "Join Waitlist" | hover | Hover pil tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 8 | Totem tab "Cat" — ganti panel | klik | Klik tab "Cat" mengganti panel seketika ke prajurit kucing perunggu, "CAT / THE WITCHER"; pill tab berubah lavender; durasi tidak tercatat (di bawah ~1 detik) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 9 | Totem lain (Duck/Bear/Rat/Frog/Penguin) saat dipilih | klik | Hanya tab "Cat" yang diuji; judul/gelar dan panel totem lain saat dipilih tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap tab totem dan catat judul/gelar + panelnya |
| 10 | Difficulty pills "Easy / Medium / Hard" | klik | Pil tampil; apakah pil bisa diklik/dipilih dan apa yang terjadi saat dipilih tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap pil dan amati apa yang berubah |
| 11 | Quest-card hover tilt | hover | Tilt hover kartu quest tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap kartu quest dan amati tilt/efeknya |
| 12 | Stat counters (Charisma/Strength/Wisdom/Intellect) | scroll | Stat ditampilkan dengan nilai 0; apakah angka menghitung naik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke section stats dan amati apakah angka menghitung naik |
| 13 | Guild list | klik | Bentuk dan perilaku daftar guild tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati daftar guild dan interaksinya |
| 14 | Chapter navigation (komponen) | scroll/klik | Sekuens chapter teramati maju mengikuti scroll (baris 4), tetapi komponen navigasi chapter (bentuk, posisi, perilaku saat diklik) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati navigasi chapter (bentuk, posisi, perilaku saat scroll/klik) |
| 15 | Klik "Join Waitlist" + submit form email | klik | Klik pil dan submit form tidak diuji (akan memulai sign-up) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji klik "Join Waitlist" dan alur submit email (tanpa menyelesaikan sign-up) |
| 16 | Tombol "GridRunner Digital" back-to-top (footer) | klik | Klik tombol tidak menghasilkan kembali ke atas di screenshot seketika maupun setelah tunggu 3 detik lagi — hasil tidak terkonfirmasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan amati apakah halaman kembali ke atas (dengan tunggu lebih lama) |
- State komponen: loading state teramati (persen 87% saat load). Empty/no-data state, error state, hover state, active/selected state, disabled state: TIDAK tercatat — jangan dikarang.
- Filter/sort/search, pagination, "load more", infinite scroll: TIDAK tercatat sebagai komponen situs ini — jangan ditambahkan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur yang teramati: (1) halaman load → persen loading → hero muncul; (2) scroll ke bawah → kartu hero bergerak/miring dalam kedalaman, chapter berganti dari atas ke bawah; (3) waitlist: field email di Chapter 08 — alur submit TIDAK diuji (tidak ada email yang dimasukkan), jadi langkah setelah submit TIDAK tercatat dan TIDAK BOLEH dikarang.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat di research file (tidak ada catatan desktop/tablet/mobile). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kartu menumpuk di layar sempit) dan ini dicatat sebagai asumsi di laporan verifikasi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi (header hanya logo + strapline + pil "Join Waitlist").
- Tidak ada harga (aplikasi waitlist; "No card, no spam" — bukan harga beli).
- Tidak ada login, akun, keranjang, checkout, atau paywall (aplikasinya belum live).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada newsletter terpisah selain field waitlist di Chapter 08 (dan itu pun alurnya tidak diuji).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada filter/sort/search yang tercatat.
- Tidak ada video player, audio player, peta, atau embed sosial yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tombol CTA di hero selain pil "Join Waitlist" di header (dan "Join Waitlist" di footer).
- Tidak ada tautan sosial yang tercatat di research file.

## 12. YANG BELUM PASTI
- Nomor chapter section quest-clock: TIDAK dinyatakan di tampilan teks (berada di antara Ch.01 dan Ch.03). Jangan sebut "Chapter 02" — nomor itu tidak terverifikasi. Perlu dicek ulang di situs asli.
- Detail loader: latar, bentuk/animasi, teks, posisi persen, angka awal, dan durasi — hanya "87%" yang teramati. Perlu observasi ulang dengan reload (amati frame pertama).
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak tercatat.
- Bentuk tampilan jam/clock di section quest-clock (hitung mundur visual atau hanya teks) — tidak tercatat.
- Konteks/posisi persis baris "You can make it longer, right?" (Ch.04) — tidak tercatat.
- Apakah ada pemutar voice note / tombol rekam di Ch.04 — tidak tercatat.
- Judul/gelar totem untuk Cat, Bear, Rat, Frog, Penguin — tidak tercatat; gambar totem selain Duck/The Knight tidak diverifikasi satu per satu di screenshot.
- Arti "(1)" di "(1) SIX TOTEMS. ONE'S YOURS." — tidak tercatat.
- Bentuk dan perilaku totem selector, difficulty pills, stat counters, guild list, dan chapter navigation — tidak tercatat secara rinci.
- Placeholder field email, teks tombol submit waitlist, dan pesan setelah submit — tidak tercatat; alur waitlist tidak diuji.
- Target tautan "Join Waitlist" di footer — tidak tercatat.
- Href mailto: untuk "hello@gridrunnerdigital.example" — tidak terverifikasi.
- Posisi persis tiap item footer, baris copyright, dan tanggal — tidak tercatat; tidak ada tanggal copyright yang tercatat.
- Lebar maksimum, padding sisi, jarak antar-section, radius sudut, bayangan, garis pemisah — tidak tercatat.
- Warna: hex pil "Join Waitlist", latar loader, teks sekunder, dan garis — tidak tercatat; hex yang dipakai adalah perkiraan visual.
- Berat font display serif dan sans-serif — hanya dideskripsikan ("serif kontras tinggi raksasa", "sans-serif tebal", "sans-serif kecil bersih"); tidak ada nama font yang dipublikasikan.
- Isi halaman Privacy (/privacy) dan Terms (/terms) — TIDAK terobservasi sama sekali. Halaman legal di replika hanya berisi penanda belum terverifikasi; JANGAN dikarang isinya.
- Layout tablet/mobile — belum terverifikasi.
- KONFLIK OBSERVASI 23 Nov 2026 (inspeksi animasi batch 23, live): label chapter yang teramati live berbeda dari label Fase 1 — live terlihat "CHAPTER 01 / YOUR LIFE IS THE GAME" (Fase 1: "About Problem — Chapter 01", judul "EVERYONE'S OUT LIVING..."), section timer diberi nomor "CHAPTER 02" (Fase 1: section quest-clock TANPA nomor chapter — jangan disebut "Chapter 02"), dan baris list "A NEW QUEST EVERY MORNING" / "BATTLE BOTS IN DUELS" / "RACE FRIENDS IN REAL TIME" / "PLAY THE MAP" tidak tercatat di Fase 1. Penomoran dan label chapter live vs Fase 1 belum direkonsiliasi — perlu observasi ulang sebelum mengubah label chapter di spesifikasi. Juga: kartu hero tampak auto-rotate tetapi hanya bergerak dengan scroll (klaim auto-rotate TIDAK terverifikasi di observasi 23 Nov); timer "47:59:22" tampak seperti countdown tetapi detaknya BELUM TERAMATI.
- KONFLIK SUMBER (perlu dicek ulang di situs asli): (1) Ringkasan Fase 0 menulis urutan chapter "Hero → "Not another app" → Tiers → Quests → How it works → Waitlist/FAQ" — tidak cocok dengan label chapter di research file ("About Problem — Chapter 01" dst.). Spesifikasi ini mengikuti research file. (2) Ringkasan Fase 0 menyebut desain "pink/terang" — tidak cocok dengan latar hitam/gelap yang teramati di research file. Spesifikasi ini mengikuti research file. (3) Fase 0 menyebut "navigasi chapter" sebagai animasi, tetapi research file hanya mencantumkan "chapter navigation" sebagai komponen tanpa rincian bentuk/posisinya.
- Foto/ilustrasi berhak cipta: gambar totem dan foto/ilustrasi lain tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada data live di situs ini — tidak berlaku.
- Halaman di balik login/paywall: tidak ada — tidak berlaku.
