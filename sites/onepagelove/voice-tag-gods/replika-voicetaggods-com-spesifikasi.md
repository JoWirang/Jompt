# SPESIFIKASI REPLIKA — Signal Press West
# URL: https://signalpresswest.example
# JENIS SITUS: E-commerce / marketplace untuk producer tag, DJ drop, dan voice-over — MULTI-PAGE
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md
#   section "=== 5. Signal Press West ===" (observasi live Fase 1, 22 Nov 2026) dan
#   ~/workspace/replika-website/onepagelove-fase-0-batch2-2026-11-22.md
#   entri 5 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Signal Press West (Signal Press West)
- URL: https://signalpresswest.example
- JENIS SITUS: E-commerce / marketplace untuk custom producer tag, Signal Press West over, dan DJ drop. Bukan company profile biasa, bukan blog, bukan SaaS.
- Judul halaman: tidak tercatat di research file — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE.
- Halaman utama (ditiru dulu): Homepage — https://signalpresswest.example
- Halaman 2: Vocalists (daftar vokalis) — https://signalpresswest.example — 9 vokalis, bisa difilter All/Male/Female/AI Enabled; masing-masing vokalis punya halaman profil sendiri (layanan dan ulasan — lihat section 12: isi layanan/ulasan TIDAK tercatat di research file).
- Halaman 3: Satu profil vokalis — AVA (dipilih untuk replikasi; lihat §7.11).
- Halaman lain yang dicatat Fase 0 (menu hamburger): Home, Vocalists, Clients, Blog. URL/slug Clients dan Blog TIDAK terverifikasi dari homepage (lihat section 12) — TIDAK dibangun di pass ini.
- Halaman legal di footer: "Privacy Policy", "Terms of Service" (slug tidak terverifikasi dari homepage — lihat section 12) — TIDAK dibangun di pass ini.
- Area gated: Sign-in dan Cart — hanya tampilan luar yang terlihat (Fase 0). Isi di balik sign-in/cart tidak direplikasi.
- Hierarki: homepage halaman primer; Vocalists + satu profil vokalis halaman sekunder. Urutan replikasi: homepage, lalu Vocalists, lalu profil AVA.
- Tautan eksternal (footer): "Instagram", "TikTok", "YouTube", "Twitter" — URL persisnya tidak tercatat di research file (lihat section 12).
- Sifat konten: DINAMIS — pemutar audio/waveform dengan tombol play, rating dan jumlah ulasan, ketersediaan (sebagian vokalis ditandai tidak tersedia — menurut Fase 0; penanda per vokalis TIDAK tercatat di research file, lihat section 12), dan elemen media video/audio ("Unable to play media" tampil — menurut Fase 0). Harga track list adalah snapshot saat observasi (lihat section 12). Bahasa Inggris saja. Tanpa peta/3D. Tanpa toggle gelap/terang yang tercatat.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: pale pink-cream (krem merah muda pucat) ~#FDECE8–#FBE9E4 (perkiraan) — menurut observasi live Fase 1.
- Teks utama: hitam ~#111111–#000000 (perkiraan).
- Kartu: hitam ~#111111 (perkiraan) — "black text and black cards".
- Aksen utama: hot pink (merah muda terang) ~#FF2E88–#FF3D8A (perkiraan) — dipakai pada: pills, tombol "DROP IT", teks harga.
- Aksen kecil di track list: biru, hijau, kuning, merah, dan oranye ~#2E7DFF / #2ECC71 / #FFD400 / #FF3B30 / #FF8A00 (perkiraan) — dipakai sebagai aksen kecil per baris track.
- Foto: foto artis tersebar, berwarna dan hitam-putih.
- CATATAN KONFLIK (Fase 0 vs Fase 1): Fase 0 mencatat "Tema gelap (hitam)". Observasi live Fase 1 mencatat latar "pale pink-cream" dengan teks hitam dan kartu hitam. Spesifikasi ini mengikuti Fase 1 (observasi live detail). Lihat section 12.
- Tidak ada hex yang diberikan di research file — semua hex di atas adalah PERKIRAAN VISUAL.

## 4. TIPOGRAFI
- Display: sangat besar, berat (heavy), condensed, all-caps — dipakai untuk "Signal Press West" dan headline section ("Drop your Signal Press West tag.", "THE BEST WAY TO GET YOUR BEAT HEARD."). One Page Love lists Typeface: Obviously.
- Label: huruf kecil uppercase; body copy sans-serif polos.
- Anotasi: ada gaya tulisan tangan (handwritten-style script) untuk beberapa anotasi — teks anotasi persisnya TIDAK tercatat di research file (lihat section 12).
- Berat font: display digambarkan "enormous, heavy, condensed" — di replika dipakai condensed heavy untuk display; jangan ubah menjadi medium.
- Radius sudut: pills (tombol/pil membulat) — radius besar pada pills dan tombol "DROP IT"; detail radius lain tidak tercatat.
- Bayangan: tidak tercatat.

## 5. LAYOUT UMUM
- Layout editorial yang ekspresif: tipografi raksasa, foto artis tersebar (scattered), aksen warna vivid, elemen audio animasi.
- Header: satu baris — wordmark kiri, navigasi tengah, tombol pink pill kanan.
- Hero: headline raksasa + foto tersebar + pills pink.
- Track list: daftar baris (satu track per baris) dengan tombol play, nama, harga, dan tag genre.
- Stats: angka besar (count-up — lihat section 8).
- Vocalists: grid 9 vokalis (foto + tag).
- Bento grid: 4 langkah bernomor.
- Editorial sections: section teks yang unfold saat scroll.
- Lebar maksimum / padding sisi: tidak tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (wordmark + nav + pink pill "DROP IT — (START) $35+")
2. Hero — "We are Signal Press West. (PRODUCER TAGS & DJ DROPS — EST. 2017 —)" + giant "Signal Press West" + foto tersebar + pink pills + tombol "DROP IT — (START)"
3. Intro — "What if your beat had a Signal Press West as distinctive as your sound?" + paragraf
4. Track list — 32 track (dengan tombol play, harga, tag genre)
5. Stats — "95% …", "2/3 …", "Since 2017", "4.8/5 — Verified reviews"
6. Vocalists — grid 9 vokalis
7. "Hear it. Believe it." + paragraf
8. Bento grid 4 langkah — "STEP 1 — Pick your Signal Press West" s.d. "STEP 4 — Tag your beats"
9. "Drop your Signal Press West tag." + "You know what a tag is. Now get one that sounds like you."
10. Editorial sections — "THE BEST WAY TO GET YOUR BEAT HEARD." / "Earworm, by design." / "Beyond the beat."
11. FAQ — 6 pertanyaan (jawaban TIDAK tercatat)
12. Final CTA — "DROP YOUR Signal Press West TAG." / "Your beat deserves a Signal Press West." + "DROP IT — (START) $35+" + "START NOW"
13. Footer

Halaman Vocalists (https://signalpresswest.example):
1. Header (sama dengan homepage)
2. Daftar 9 vokalis dengan filter All / Male / Female / AI Enabled
3. Footer (sama dengan homepage)

Halaman profil AVA:
1. Header (sama dengan homepage)
2. Profil AVA — nama, usia 25, Signal Press West OVER ARTIST, (TRAP)
3. Penanda jujur: layanan dan ulasan TIDAK tercatat di research file (lihat §7.11 dan section 12)
4. Footer (sama dengan homepage)

## 7. PER SECTION
### 7.1 Header (semua halaman)
- Kiri: wordmark "Signal Press West".
- Navigasi, berurutan, teks persis: "Signal Press West", "THE DROP", "HEAR IT", "FAQ", "START".
- Kanan: pink pill "DROP IT — (START) $35+".
- Href tiap item nav: tidak tercatat di research file (lihat section 12) — di replika dibuat anchor ke section homepage yang bersesuaian ("Signal Press West" → hero, "THE DROP" → track list, "HEAR IT" → section Hear it, "FAQ" → FAQ, "START" → final CTA), dan dicatat di laporan beda.
- Kontrol lain (Fase 0 saja): header punya kontrol "Sign in" dan dialog Cart — hanya tampilan luar. Di replika ditampilkan sebagai teks "Sign in" dan "Cart" di header tanpa isi/fungsi (gated), dan dicatat di section 12.
- Menu hamburger (Fase 0: Home, Vocalists, Clients, Blog): tidak tercatat di observasi live Fase 1; di replika navigasi Vocalists dicapai lewat tautan di section Vocalists homepage dan footer — lihat section 12.

### 7.2 Hero
- Teks, verbatim: "We are Signal Press West. (PRODUCER TAGS & DJ DROPS — EST. 2017 —)"
- Judul raksasa: "Signal Press West"
- Foto: foto artis tersebar (scattered artist photographs) di sekitar judul — isi/detail tiap foto TIDAK tercatat; satu foto vokalis (LUNA) tidak ter-render di screenshot observasi. Di replika dipakai pengganti (blok warna/siluet) dan dicatat sebagai perbedaan.
- Pink pills, verbatim, berurutan seperti tercatat: "BE HEARD", "TAGS", "DROPS", "Signal Press West OVERS", "GET HEARD", "CUSTOM", "ON BRAND", "START NOW"
- Tombol pink, verbatim: "DROP IT — (START)"
- TIDAK ADA tombol lain di hero yang tercatat.

### 7.3 Intro
- Headline, verbatim: "What if your beat had a Signal Press West as distinctive as your sound?"
- Paragraf, verbatim: "We make custom producer tags, DJ drops, and Signal Press West overs that turn a beat into a brand. Pick a Signal Press West. Drop your lines. Get a studio-quality tag back fast. No subscriptions. No guesswork. Just your sound, tagged."

### 7.4 Track list — 32 track
- Pola tiap baris: tombol play + nama track + harga "+ " + tag genre dalam kurung. Harga disalin persis (mis. "Nasty — $35+ — (TRAP)").
- Daftar lengkap, verbatim, berurutan:
  1. "Nasty — $35+ — (TRAP)"
  2. "Young Dolphin — $45+ — (BOOM BAP)"
  3. "Loud — $35+ — (R&B)"
  4. "Ghostly — $65+ — (DRUM & BASS)"
  5. "Big Boss — $45+ — (TRAP)"
  6. "Baby Steps — $55+ — (HYPERPOP)"
  7. "Dark — $65+ — (PHONK)"
  8. "Sunset Drive — $55+ — (SYNTHWAVE)"
  9. "Lil Bebe — $35+ — (TRAP)"
  10. "Papi — $45+ — (REGGAETON)"
  11. "Cherry Bomb — $65+ — (ELECTRO)"
  12. "Fuego — $55+ — (LATIN TRAP)"
  13. "Ice Queen — $35+ — (POP)"
  14. "Gold Rush — $45+ — (TRAP)"
  15. "Midnight — $65+ — (DARK TRAP)"
  16. "Neon Lights — $55+ — (ELECTRO)"
  17. "Velvet — $35+ — (R&B)"
  18. "Thunder — $45+ — (TRAP)"
  19. "Candy — $65+ — (BUBBLEGUM POP)"
  20. "Savage — $55+ — (DRILL)"
  21. "Royal — $35+ — (GRIME)"
  22. "Diamond — $45+ — (TRAP)"
  23. "Storm — $65+ — (PHONK)"
  24. "Eclipse — $55+ — (DARK R&B)"
  25. "Blaze — $35+ — (DANCEHALL)"
  26. "Nova — $45+ — (FUTURE BASS)"
  27. "Shadow — $65+ — (WITCH HOUSE)"
  28. "Ember — $55+ — (LO-FI)"
  29. "Vortex — $35+ — (DUBSTEP)"
  30. "Aurora — $45+ — (AMBIENT)"
  31. "Pulse — $65+ — (TECHNO)"
  32. "Haze — $55+ — (CLOUD RAP)"
- Audio TIDAK BISA diputar di replika — tombol play tampil sebagai elemen visual saja. Lihat section 8 dan 12.
- Judul section untuk track list TIDAK tercatat terpisah di research file (daftar muncul setelah intro) — lihat section 12.

### 7.5 Stats
- Empat statistik, verbatim:
  - "95% of mainstream trap producers use a Signal Press West tag"
  - "2/3 of hip-hop listeners remember the tag before the beat."
  - "Since 2017"
  - "4.8/5 — Verified reviews"
- Urutan visual keempat statistik tidak tercatat secara pasti — di replika dipakai urutan seperti di atas (urutan pencatatan research file), dan dicatat di laporan beda.
- Angka tampil sebagai count-up (lihat section 8): nilai akhir yang terkonfirmasi dari screenshot yang sudah settle adalah 95%, 2/3, 4.8/5.

### 7.6 Vocalists — grid 9 vokalis (homepage + halaman Vocalists)
- Pola tiap kartu: foto + nama + usia + "Signal Press West OVER ARTIST" + tag genre dalam kurung.
- Daftar lengkap, verbatim, berurutan:
  1. "AVA — 25 — Signal Press West OVER ARTIST — (TRAP)"
  2. "KAI — 30 — Signal Press West OVER ARTIST — (BOOM BAP)"
  3. "JAY — 28 — Signal Press West OVER ARTIST — (R&B)"
  4. "LUNA — 24 — Signal Press West OVER ARTIST — (DRUM & BASS)"
  5. "NOVA — 32 — Signal Press West OVER ARTIST — (HYPERPOP)"
  6. "ONYX — 29 — Signal Press West OVER ARTIST — (PHONK)"
  7. "ZARA — 27 — Signal Press West OVER ARTIST — (SYNTHWAVE)"
  8. "RIO — 31 — Signal Press West OVER ARTIST — (REGGAETON)"
  9. "MILO — 26 — Signal Press West OVER ARTIST — (ELECTRO)"
- Gender tiap vokalis TIDAK tercatat di research file. Status AI Enabled tiap vokalis TIDAK tercatat. Ketersediaan (available/unavailable) per vokalis TIDAK tercatat per nama. JANGAN dikarang — lihat §7.10 dan section 12.
- Foto LUNA tidak ter-render di screenshot observasi. Di replika semua foto vokalis dipakai pengganti (blok warna/siluet) dan dicatat sebagai perbedaan.

### 7.7 "Hear it. Believe it."
- Judul, verbatim: "Hear it. Believe it."
- Paragraf, verbatim: "Every tag is recorded by a real Signal Press West actor and mixed by a real engineer. No AI voices. No stock sounds. Just your words, delivered with attitude."

### 7.8 Bento grid — 4 langkah
- Pola: kartu bernomor "STEP N — judul".
- "STEP 1 — Pick your Signal Press West"
- "STEP 2 — Drop your lines"
- "STEP 3 — Get your tag"
- "STEP 4 — Tag your beats"
- Deskripsi tambahan per langkah: TIDAK tercatat di research file — hanya judul langkah itu. Jangan karang deskripsi.

### 7.9 "Drop your Signal Press West tag."
- Judul, verbatim: "Drop your Signal Press West tag."
- Paragraf, verbatim: "You know what a tag is. Now get one that sounds like you."

### 7.10 Editorial sections
- Section 1 — judul, verbatim: "THE BEST WAY TO GET YOUR BEAT HEARD." — paragraf, verbatim: "Most producers spend years building a sound. Then they let a random tag ruin it. A custom tag is the difference between a beat that gets skipped and a beat that gets remembered."
- Section 2 — judul, verbatim: "Earworm, by design." — paragraf, verbatim: "A great tag is a hook. It sticks in your head and stays there. That's why the best producers in the game all have one."
- Section 3 — judul, verbatim: "Beyond the beat." — paragraf, verbatim: "Your tag is your brand. It tells listeners who you are before the first note drops. It's the first thing they hear and the last thing they remember."
- Model interaksi: editorial sections UNFOLD saat scroll (lihat section 8) — jangan ubah jadi tampil statis tanpa catatan.

### 7.11 FAQ
- Model: accordion — 6 pertanyaan. JAWABAN TIDAK TERCATAT di research file ("FAQ answers were not opened").
- Pertanyaan, verbatim, berurutan:
  1. "How does it work?"
  2. "What do I get?"
  3. "How long does it take?"
  4. "Can I use my tag anywhere?"
  5. "What if I don't like it?"
  6. "Do you offer refunds?"
- Di replika FAQ dibangun sebagai accordion dengan pertanyaan saja + penanda jujur "[Answer not recorded in observation — jawaban tidak terekam]" di tiap item yang dibuka. JANGAN karang jawaban.

### 7.12 Final CTA
- Judul, verbatim: "DROP YOUR Signal Press West TAG."
- Sub-teks, verbatim: "Your beat deserves a Signal Press West."
- Tombol, verbatim: "DROP IT — (START) $35+" dan "START NOW".
- Alur order ("DROP IT") TIDAK dimulai saat observasi (tidak ada pembelian) — perilaku setelah klik tidak terverifikasi.

### 7.13 Footer
- Wordmark: "Signal Press West"
- Teks, verbatim: "© 2026 Signal Press West. All rights reserved."
- Tautan (teks saja, URL tidak tercatat): "Privacy Policy" / "Terms of Service" / "Contact" / "Instagram" / "TikTok" / "YouTube" / "Twitter"
- Urutan visual tautan footer tidak tercatat secara pasti — lihat section 12.

### 7.14 Halaman Vocalists (https://signalpresswest.example)
- Daftar 9 vokalis — sama seperti §7.6 (nama, usia, Signal Press West OVER ARTIST, tag genre).
- Filter, verbatim: "All", "Male", "Female", "AI Enabled".
- PENTING: gender dan status AI Enabled tiap vokalis TIDAK tercatat di research file. Karena itu filter Male/Female/AI Enabled TIDAK DAPAT diterapkan berdasarkan data yang tercatat. Di replika: tombol filter ditampilkan apa adanya; "All" menampilkan ke-9 vokalis; memilih "Male", "Female", atau "AI Enabled" menampilkan penanda jujur "[Filter tidak dapat diterapkan — gender/status AI tiap vokalis tidak tercatat di observasi.]" dan grid tetap menampilkan semua vokalis (tidak ada vokalis yang disembunyikan berdasarkan data karangan). Jangan karang gender/AI status.
- Masing-masing vokalis punya halaman profil sendiri (menurut Fase 0) — hanya profil AVA yang dibangun di pass ini; profil 8 vokalis lain TIDAK dibangun (lihat section 12).

### 7.15 Halaman profil AVA
- Data yang TERCATAT untuk AVA, verbatim:
  - Nama: "AVA"
  - Usia: "25"
  - Peran: "Signal Press West OVER ARTIST"
  - Tag: "(TRAP)"
- Layanan AVA: TIDAK tercatat di research file.
- Ulasan AVA: TIDAK tercatat di research file (rating/jumlah ulasan per vokalis tidak tercatat per nama).
- Harga/tarif AVA: TIDAK tercatat.
- Foto AVA: tidak tercatat detailnya; di replika dipakai pengganti (blok warna/siluet).
- Di replika halaman profil AVA berisi data tercatat di atas + penanda jujur "[Services not recorded in observation — layanan tidak terekam]" dan "[Reviews not recorded in observation — ulasan tidak terekam]". JANGAN karang layanan/ulasan/harga.
- URL profil AVA: slug persisnya tidak terverifikasi dari homepage (Fase 0 hanya mencatat tiap vokalis punya halaman profil) — di replika dipakai `ava.html` di folder yang sama, dan dicatat di laporan beda.

## 8. KOMPONEN & INTERAKSI
- Stats count-up: angka stats tampil sebagai count-up saat masuk viewport — teks ekstraksi sempat menangkap angka tengah hitungan ("12", "345"); nilai akhir yang terkonfirmasi dari screenshot yang sudah settle: 95%, 2/3, 4.8/5. Di replika stats dibangun dengan animasi count-up menuju nilai akhir yang tercatat — jangan ubah jadi statis tanpa catatan.
- Editorial sections unfold saat scroll: section editorial terbuka/terungkap mengikuti scroll. Di replika dibangun sebagai reveal-on-scroll (unfold) — jangan ubah jadi tampil semua sekaligus tanpa catatan.
- FAQ accordion: klik pertanyaan untuk membuka (model accordion). Karena jawaban tidak tercatat, item yang dibuka menampilkan penanda jawaban tidak terekam (lihat §7.11). JANGAN ubah FAQ menjadi semua jawaban tampil sekaligus.
- Track list: tombol play tampil di tiap baris; playback audio TIDAK diverifikasi (tidak ada tombol play yang ditekan) dan TIDAK BISA diputar di replika — tombol play hanya elemen visual. Jangan membangun pemutar audio palsu yang mengklaim memutar audio asli.
- Filter Vocalists: All/Male/Female/AI Enabled — lihat §7.14. Filter hanya berfungsi untuk "All" berdasarkan data tercatat; filter lain menampilkan penanda jujur.
- Tombol "DROP IT — (START) $35+" / "START NOW": alur order tidak dimulai saat observasi; di replika tombol tampil sebagai elemen visual (tautan ke # — tidak ada checkout yang dibangun).
- Sign-in / Cart: area gated — hanya tampilan luar ("Sign in", "Cart" di header); tidak ada fungsi login/keranjang yang dibangun.
- Hover state: tidak diverifikasi sistematis. Empty/no-data, error, disabled state: tidak ada/tidak terverifikasi.
- Animasi lain: "animated audio elements" (menurut One Page Love) — detailnya tidak tercatat di research file; jangan karang.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 12 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Stats count-up | scroll | Angka stats menghitung naik saat masuk viewport; ekstraksi sempat menangkap angka tengah hitungan ("12", "345"); nilai akhir 95%, 2/3, 4.8/5 | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Editorial sections unfold | scroll | Section editorial terbuka/terungkap mengikuti scroll | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | FAQ accordion | klik | Klik pertanyaan untuk membuka | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Hero marquee strip | auto (kontinu) | Strip marquee hero bergerak ke kiri; teks "EXPLORE A DIVERSE CATALOG OF VOCALISTS READY TO BRING YOUR NEXT TAG TO LIFE." bergeser ke kiri antar screenshot berjarak 5 detik | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 5 | Indikator dot panel header | auto | Indikator dot panel header berubah state antar screenshot (panel header berotasi otomatis) | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 6 | Dark pill nav pinned/floating | scroll | Pill nav gelap ("Signal Press West", ikon cart dan sign-in) menjadi pinned/floating di atas setelah scroll | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 7 | Scroll reveal "Tag ain't just a drop" | scroll | Section "Tag ain't just a drop" ("THE EARWORM EFFECT", statistik "95%") terungkap saat scroll dengan foto tersebar berukuran/rotasi berbeda | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 8 | Carousel vokalis "Next/Previous vocalists" | klik | "Next vocalists" menggeser carousel ke kiri satu kartu (V1T0 keluar ke kiri, "Chelsea Davis" terlihat penuh di kanan); "Previous vocalists" menjadi enabled dan "Next vocalists" menjadi [disabled] di akhir | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 9 | Tab panel header "AI producer tags" | klik | Klik "AI producer tags" mengganti panel header kanan menjadi "AI Tags" ("NOW AVAILABLE", "Delivered within minutes.", chips "Sara", "Jaye", "King Lo") dan memindahkan indikator dot ke dot kedua | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 10 | Menu overlay full-screen | klik | "Open menu" membuka overlay menu full-screen (backdrop blur, "EXPLORE Home Vocalists Clients Blog", ikon sosial, kartu blog "How a Tag Becomes a Legacy" / "JAYE NEUTRON INTERVIEW", "Read"); "Close menu" menutupnya | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 11 | Load tanpa preloader | load | Tidak ada preloader text/logo/counter yang terlihat; tab langsung terbuka ke halaman yang bisa dipakai ("Signal Press West", "Cart, 0 items", "Sign in", hero, "Chely", "AI Tags", "Vocalists", "Featured Clients"); durasi load tidak tercatat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 12 | Hover kartu vokalis "V1T0" | hover | Tidak ada perubahan ukuran, warna, atau posisi kartu yang terlihat saat hover | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 13 | Kontrol "Audio Demo" V1T0 — state pause setelah hover | hover (?) | Setelah hover kartu V1T0, kontrol "Audio Demo" berubah dari ikon play (segitiga) menjadi ikon pause (II) dan dilabeli "Pause V1T0's reel", sementara vokalis lain tetap play; setelah carousel digerakkan, kontrol kembali dilabeli "Play V1T0's reel". Tidak ada tombol play yang diklik dan tidak ada audio yang dimulai | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: penyebab state pause tidak diketahui — jangan klaim hover memulai pemutaran audio; amati apakah ini hover preview, reel auto-play, atau pemicu lain |
| 14 | Tombol play track list | klik | Tombol play tampil di tiap baris; playback audio tidak diverifikasi (tidak ada tombol play yang ditekan) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan tombol play, catat apakah audio/waveform berputar |
| 15 | Filter Vocalists (Male/Female/AI Enabled) | klik | Hanya "All" berfungsi dari data tercatat; filter lain tidak dapat diterapkan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap filter, catat hasilnya |
| 16 | "Animated audio elements" (menurut One Page Love) | auto | Detailnya tidak tercatat di research file | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati elemen audio animasi, catat bentuk dan pemicunya |
| 17 | Alur order "DROP IT" | klik | Alur order tidak dimulai saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "DROP IT", catat alur order/checkout |
| 18 | Tab FAQ ("General" / "Orders") dan jawaban accordion | klik | Tab FAQ dan jawaban accordion tidak dibuka saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap tab FAQ dan tiap pertanyaan, catat jawabannya |
| 19 | "Create Yours" | klik | Tidak diamati saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Create Yours", catat tujuannya |
| 20 | Cart dan sign-in | klik | Tidak diamati saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik cart dan sign-in, catat tampilannya |
## 9. ALUR (jika ada)
- Alur order: "DROP IT" → (alur tidak dimulai saat observasi; tidak ada pembelian). Langkah-langkah checkout TIDAK tercatat — jangan karang.
- Alur filter vokalis: pilih filter → daftar berubah (hanya "All" yang terverifikasi berfungsi dari data tercatat; lihat §7.14).
- Alur FAQ: klik pertanyaan → jawaban terbuka (jawaban tidak tercatat).
- Tidak ada form yang tercatat di homepage (tidak ada form kontak/newsletter yang tercatat di research file).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat di research file). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tidak ada menu hamburger yang teramati di ukuran desktop dalam observasi live Fase 1 (Fase 0 mencatat menu hamburger — lihat section 12); apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada jawaban FAQ yang tercatat (bukan berarti situs asli tidak punya jawaban — jawabannya hanya tidak dibuka saat observasi).
- Tidak ada form kontak/newsletter yang tercatat di homepage.
- Tidak ada popup, modal (selain dialog Cart yang dicatat Fase 0 — isinya tidak terverifikasi), atau banner cookie yang teramati.
- Tidak ada harga/tarif per vokalis yang tercatat.
- Tidak ada layanan/ulasan per vokalis yang tercatat di research file.
- Tidak ada peta, penampil 3D, atau toggle gelap/terang yang tercatat.
- Tidak ada pagination/load more/infinite scroll yang tercatat.

## 12. YANG BELUM PASTI
- Judul halaman (title tag): tidak tercatat.
- Href persis tiap item nav header ("Signal Press West", "THE DROP", "HEAR IT", "FAQ", "START") dan tautan footer/sosial: tidak tercatat.
- Judul section track list yang terpisah: tidak tercatat.
- Urutan visual keempat statistik dan urutan visual tautan footer: tidak tercatat secara pasti.
- Teks anotasi handwritten-style: ada gayanya, teks persisnya tidak tercatat.
- Gender, status AI Enabled, dan ketersediaan per vokalis: TIDAK tercatat — jangan karang. Filter Male/Female/AI Enabled tidak dapat diterapkan dari data tercatat.
- Layanan, ulasan, dan harga per vokalis (termasuk AVA): TIDAK tercatat.
- Jawaban FAQ (6 pertanyaan): TIDAK tercatat — jangan karang jawaban.
- Profil 8 vokalis selain AVA: tidak dibangun di pass ini (hanya AVA, sesuai penugasan).
- Halaman Clients dan Blog (menu hamburger menurut Fase 0): URL/slug tidak terverifikasi dari homepage; tidak dibangun di pass ini.
- Halaman legal footer (Privacy Policy, Terms of Service): slug tidak terverifikasi; tidak dibangun di pass ini.
- Section "AI Producer Tags" dan "Help Center" (disebut Fase 0 di homepage): isi/detailnya tidak tercatat di observasi live Fase 1; tidak dibangun sebagai section terpisah.
- Alur order/checkout setelah klik "DROP IT": tidak terverifikasi (tidak ada pembelian saat observasi).
- Anomali 23 Nov: kontrol "Audio Demo" V1T0 menunjukkan state pause setelah hover tanpa klik play — penyebabnya BELUM TERAMATI (lihat §8A baris 13); jangan klaim hover memulai pemutaran audio.
- Playback audio: tidak diverifikasi; audio tidak bisa diputar di replika.
- KONFLIK FASE 0 vs FASE 1 (perlu dicek ulang di situs asli): (1) Fase 0 mencatat "Tema gelap (hitam)" — Fase 1 mencatat latar "pale pink-cream" dengan teks hitam dan kartu hitam; spesifikasi mengikuti Fase 1. (2) Fase 0 mencatat menu hamburger (Home, Vocalists, Clients, Blog) dan kontrol Sign in + dialog Cart — observasi live Fase 1 mencatat nav header "Signal Press West / THE DROP / HEAR IT / FAQ / START" dan pink pill "DROP IT"; Sign in/Cart hanya dicatat Fase 0. Spesifikasi memakai nav Fase 1 dan menampilkan Sign in/Cart hanya sebagai tampilan luar (gated). (3) Fase 0 mencatat "sebagian vokalis ditandai tidak tersedia" dan elemen "Unable to play media" — penanda per vokalis tidak tercatat di Fase 1.
- Foto berhak cipta: foto artis dan foto vokalis tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien/warna blok) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Harga track list adalah snapshot saat observasi (22 Nov 2026), bukan live.
- Layout tablet/mobile: belum terverifikasi.
- Lebar maksimum, padding sisi, radius sudut detail, bayangan, dan berat font isi: tidak tercatat — jangan dikarang.
- Hex: semua hex di section 3 adalah perkiraan visual dari deskripsi warna, bukan nilai dari stylesheet.
