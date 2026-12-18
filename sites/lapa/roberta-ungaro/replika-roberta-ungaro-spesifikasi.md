# SPESIFIKASI REPLIKA — Kopi Senja 35 (kopisenja35.example)
# URL: https://kopisenja35.example
# JENIS SITUS: Portfolio (fotografer fashion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch gagal, HTTP 429 rate-limit).
#   Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan situs atau terverifikasi dari
# stylesheet. "Hijau terang (gaya #00FF00)" di bawah ini adalah PERKIRAAN VISUAL dari Fase 0,
# bukan nilai stylesheet. Nama font "Helvetica" yang disebut satu deskripsi pihak ketiga
# (Palate) adalah THIRD-PARTY REPORTED, bukan nilai terverifikasi.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/30-roberta-ungaro/prompt.md (catatan
# Fase 1 Tole, LIVE NOT VERIFIED) dan ~/workspace/replika-website-tole/lapa-fase-0-batch3-
# 2026-11-22.md bagian 10 (Fase 0, observasi browser live).
# PENTING: bila catatan Tole dan Fase 0 berkonflik, build mengikuti FASE 0 (observasi live
# langsung, paling baru). Konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Kopi Senja 35
- URL: https://kopisenja35.example
- JENIS SITUS: Portfolio — fotografer fashion (Milan). Galeri karya foto fashion/editorial, dipimpin gambar, statis.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (live NOT VERIFIED — semua fetch mengembalikan HTTP 429); Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser live).
- Sumber observasi: catatan Fase 1 Tole ditulis dari roundup Lapa Inspiration #11, satu halaman proyek live yang terindeks search ("Dermolab - Glass Skin Campaign", crawled 21 Nov 2026), dan deskripsi galeri pihak ketiga (Palate) — TANPA live DOM, live homepage copy, atau live screenshot yang terverifikasi. Fase 0 dari pembukaan homepage, /beauty, dan /about/ di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Menu bernomor sisi kiri (teks + urutan persis seperti teramati di Fase 0):
  - 0 Portfolio (/)
  - 1 Beauty (/beauty)
  - 2 Stills&Accessories (URL tidak tercatat — lihat section 12)
  - 3 Kids (URL tidak tercatat — lihat section 12)
  - 4 Commercial (URL tidak tercatat — lihat section 12)
  - 5 About (/about/)
- "Contact" kanan-atas (mailto:info(at)kopisenja35.example — ditulis "info(at)kopisenja35.example" di situs, bukan "hello@kopisenja35.example").
- Tautan "Privacy Policy" (di menu/footer — URL tidak tercatat; halaman Privacy Policy tidak dibuka saat Fase 0).
- Halaman anak terkonfirmasi: Home/Portfolio (/), Beauty (/beauty — Fase 0 menulis "/beauty" dan "/beauty/"), About (/about/).
- Urutan replikasi (per Fase 0): Home (Portfolio), Beauty, About dulu. Stills&Accessories, Kids, Commercial, dan Privacy Policy tidak dibangun pada pass ini (isi/URL tidak tercatat — lihat section 12).
- Halaman login/paywall: tidak ada.
- Sifat konten: STATIS, dipimpin gambar. Homepage adalah daftar bernomor panjang (60 item) foto fashion dengan caption. Gambar dimuat lazy — halaman awalnya ter-render sebagian besar putih kosong dengan hanya angka terlihat. Tidak ada video, audio, peta, atau 3D yang teramati. Tidak ada embed (YouTube/Instagram/Google Maps) yang teramati.
- Bahasa: Italia + Inggris (halaman About bilingual — teks Italia dan Inggris berdampingan). Tidak ditemukan pemilih bahasa.
- Tema: TERANG — latar putih, tipe/tautan hijau terang (gaya #00FF00, perkiraan visual). Tidak ditemukan toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar: putih (perkiraan visual dari Fase 0).
- Tipe/tautan: hijau terang, gaya #00FF00 (perkiraan visual dari Fase 0 — "gaya #00FF00" adalah cara Fase 0 menggambarkannya, bukan hex terukur).
- Foto: warna foto fashion/editorial itu sendiri yang memasok warna lain.
- Tidak ada warna lain yang tercatat. Tidak ada gradien, aksen, atau warna sekunder yang teramati.
- KONFLIK SUMBER (lihat section 12): catatan Tole melaporkan DUA deskripsi pihak ketiga yang saling bertentangan — Lapa (Jan 2025): latar GELAP yang menekankan visual; Palate (2026): halaman putih dengan tipe merah kecil tebal. Keduanya TIDAK terverifikasi live. Build mengikuti FASE 0 (latar putih, tipe hijau terang) — observasi browser live langsung, paling baru.

## 4. TIPOGRAFI
- Tipe kecil, fungsional, sekunder terhadap fotografi — label dan caption, bukan display headline. Tidak ada headline besar di homepage.
- Tidak ada nama font yang dipublikasikan situs. Satu deskripsi pihak ketiga (Palate, third-party reported) menyebut "tiny bold red Helvetica" untuk setiap label — klaim pihak ketiga, BUKAN nilai terverifikasi, dan bertentangan dengan warna yang teramati di Fase 0 (hijau terang). Jangan klaim nama font apa pun sebagai nilai situs.
- Berat font: tidak terukur; tipe tampak kecil dan fungsional. Jangan menebak berat (light/regular/bold) — catat sebagai "kecil, fungsional (teramati)".
- Radius sudut: tidak tercatat (tidak ada komponen ber-radius yang teramati). Bayangan: tidak ada yang teramati. Garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Menu bernomor di sisi kiri, daftar foto bernomor panjang di area utama, "Contact" di kanan-atas.
- Homepage dipimpin menu + wordmark "Kopi Senja 35" — tanpa headline/subhead, tanpa hero image terpisah; daftar foto ITU halamannya.
- Full-bleed / lebar penuh untuk foto (per deskripsi pihak ketiga; lebar maksimum dan padding sisi TIDAK tercatat — lihat section 12).
- Jarak antar-section: tidak tercatat rinci; daftar foto adalah urutan vertikal satu kolom (satu foto per item bernomor).
- Footer tanpa heading kolom — satu blok: email, Privacy Policy, field Newsletter, Instagram, baris hak cipta.

## 6. URUTAN SECTION PER HALAMAN
### Homepage / Portfolio (/) — atas ke bawah:
1. Menu sisi kiri bernomor (0–5) + "Contact" kanan-atas + wordmark "Kopi Senja 35"
2. Daftar foto bernomor 1–60 dengan caption (caption 1–30 tercatat verbatim; 31–60 tidak tercatat judulnya — lihat section 7.2 dan 12)
3. Footer (email, Privacy Policy, Newsletter, Instagram, "All right are reserved (c) 2024")
4. Banner cookie (DENY / ACCEPT) — posisi persis tidak tercatat; tampil sebagai banner (lihat section 7.3)

### Beauty (/beauty) — atas ke bawah:
1. Menu sisi kiri bernomor yang sama + "Contact" kanan-atas + wordmark
2. Heading "Beauty"
3. Daftar gambar bernomor 1–51, tanpa caption
4. Footer yang sama (diasumsikan sama dengan homepage — TIDAK terverifikasi terpisah; lihat section 12)

### About (/about/) — atas ke bawah:
1. Menu sisi kiri bernomor yang sama + "Contact" kanan-atas + wordmark
2. Heading "Kopi Senja 35"
3. Paragraf bio (Italia, lalu Inggris)
4. Paragraf majalah/referensi (Italia — "Nel corso degli anni…")
5. Footer yang sama (diasumsikan sama dengan homepage — TIDAK terverifikasi terpisah; lihat section 12)

## 7. PER SECTION
### 7.1 Menu / navigasi (semua halaman)
- Menu bernomor sisi kiri, urutan persis:
  - "0 Portfolio" → /
  - "1 Beauty" → /beauty
  - "2 Stills&Accessories" → URL tidak tercatat
  - "3 Kids" → URL tidak tercatat
  - "4 Commercial" → URL tidak tercatat
  - "5 About" → /about/
- Kanan-atas: "Contact" (mailto:info(at)kopisenja35.example).
- Tautan "Privacy Policy" (URL tidak tercatat).
- Wordmark: "Kopi Senja 35".
- Perilaku menu saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: dropdown/mega-menu, kolom pencarian, ikon keranjang/akun, tombol CTA, pengalih bahasa, toggle gelap/terang.

### 7.2 Homepage — daftar foto bernomor 1–60
- Pola berulang: tiap item = nomor + foto fashion + caption (caption = nama klien/majalah, verbatim).
- Caption 1–30, verbatim (dari Fase 0):
  - 1. Reign SS22
  - 2. Max Mara
  - 3. L'Oreal
  - 4. Pinko
  - 5. Loro Piana
  - 6. Dolce&Gabbana
  - 7. Ferragamo
  - 8. Pinko Kids
  - 9. Vogue
  - 10. Bvlgari
  - 11. Pomellato
  - 12. Elle
  - 13. Max Mara
  - 14. Emporio Armani
  - 15. Versace
  - 16. Zara
  - 17. Roberto Cavalli
  - 18. Vogue
  - 19. Elle
  - 20. Max Mara
  - 21. Loro Piana
  - 22. Elisabetta Franchi
  - 23. Vogue
  - 24. Versace
  - 25. Elle
  - 26. Vogue
  - 27. Vogue
  - 28. Vogue
  - 29. Vogue
  - 30. Vogue
- Item 31–60: ADA (total 60 item teramati di Fase 0), tetapi judul/caption-nya TIDAK TERCATAT di Fase 0. JANGAN dikarang — di replika item 31–60 ditampilkan dengan nomornya saja + penanda "[caption not recorded]".
- Foto tiap item: foto fashion/editorial (isi tiap foto TIDAK tercatat rinci — lihat section 12). Foto berhak cipta — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Hero: TIDAK ADA headline/subhead — homepage adalah daftar foto itu sendiri, hanya dipimpin menu dan wordmark "Kopi Senja 35". Tidak ada tombol di hero.
- Gambar dimuat lazy: halaman awalnya ter-render sebagian besar putih kosong dengan hanya angka terlihat.

### 7.3 Banner cookie (semua halaman — teramati di homepage)
- Teks (verbatim): "We use cookies to provide you with a better navigation experience. Learn more"
- Tombol: "DENY" dan "ACCEPT".
- Posisi persis banner di halaman TIDAK tercatat — lihat section 12. ("Learn more" adalah teks tautan seperti tercatat; URL tujuannya tidak tercatat.)

### 7.4 Footer (semua halaman — teramati di homepage)
- Tanpa heading kolom. Isi (verbatim, urutan seperti tercantum di Fase 0):
  - "info(at)kopisenja35.example"
  - "Privacy Policy"
  - Field email Newsletter dengan placeholder "yourname@kopisenja35", tombol "Subscribe", dan tautan/teks "(I accept the terms)"
  - "Instagram"
  - "All right are reserved (c) 2024" — sic, pertahankan typo "All right" (bukan "All rights").
- Tidak ada: alamat, nomor telepon, heading kolom footer, baris kredit lain.

### 7.5 Beauty (/beauty)
- Heading (verbatim): "Beauty"
- Daftar gambar bernomor 51 item: "1."–"51.", TANPA caption.
- Semua alt-text gambar (verbatim): "Milan fashion and beauty photography by Kopi Senja 35".
- Isi tiap foto TIDAK tercatat rinci — lihat section 12. Foto berhak cipta — replika memakai stand-in.

### 7.6 About (/about/)
- Heading (verbatim): "Kopi Senja 35"
- Paragraf pertama, Italia (verbatim): "Sono nata a Palermo nel 1987, fotografo da quando avevo 16 anni. Sono arrivata a Milano nel 2006 con un viaggio di sola andata e con la speranza di riuscire a realizzare ciò che avevo sempre sognato, vivere della mia passione."
- Versi Inggris (verbatim): "I was born in Palermo in 1987, I have been taking pictures since I was 16. I moved to Milan in 2006, one way, hoping to realise my long-standing dream, to live off my passion."
- Paragraf majalah (Italia, verbatim): "Nel corso degli anni ho lavorato per importanti riviste come Vogue, Elle, Glamour, Marie Claire, Vanity Fair, Harper's Bazaar, Grazia, D - Repubblica, Amica, Io Donna, L'Officiel, Dazed e tanti altri."
- JANGAN terjemahkan teks Italia — verbatim seperti di atas.
- Paragraf/section About lain (mis. versi Inggris dari paragraf majalah, foto potret, kontak) TIDAK tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Daftar bernomor: SEMUA ITEM TAMPIL SEKALIGUS dalam satu daftar vertikal panjang (bukan accordion, bukan carousel, bukan pagination yang teramati). Tidak ada "load more" yang tercatat; lazy loading gambar saja.
- Lazy loading gambar: halaman awalnya ter-render sebagian besar putih kosong dengan hanya angka terlihat; gambar muncul saat di-scroll (perilaku persis pemicu load TIDAK tercatat rinci).
- Menu bernomor: tautan navigasi antar-halaman (0–5). State aktif/terpilih halaman saat ini TIDAK tercatat — lihat section 12.
- Banner cookie: tombol DENY / ACCEPT (perilaku setelah klik — mis. banner hilang — TIDAK tercatat; di replika tombol menutup banner, perilaku standar banner cookie, dan dicatat di laporan verifikasi).
- Newsletter: field email (placeholder "yourname@kopisenja35") + tombol "Subscribe" + "(I accept the terms)". Perilaku submit / pesan sukses / error TIDAK tercatat — di replika form tidak mengirim ke mana pun (tidak ada pesan sukses karangan).
- "Contact": mailto:info(at)kopisenja35.example.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Intro splash full-screen saat load | load | Splash full-screen: "Kopi Senja 35" gothic merah raksasa di atas putih, nav merah bernomor + banner cookie; splash hilang sendiri setelah ~5 detik dan grid portfolio muncul; tanpa preloader text/counter | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 2 | Intro splash replay di setiap navigasi kategori, aksen per halaman | klik (navigasi kategori) | Klik "Beauty" memutar ulang intro splash — kali ini script hijau "Kopi Senja 35" dengan nav hijau — dan grid Beauty baru muncul setelah tunggu ~5 detik (0 gambar ter-decode saat capture); aksen merah di Portfolio, hijau di Beauty | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 3 | Lazy loading gambar saat scroll | scroll | Halaman awalnya sebagian besar putih kosong dengan hanya angka terlihat; gambar termuat saat masuk tampilan | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 4 | Nav kiri, wordmark tengah, dan "Contact" pinned saat scroll | scroll | Nav kiri, "Kopi Senja 35" di tengah, dan "Contact" tetap pinned sementara grid portfolio dua kolom scroll di bawahnya; tanpa parallax atau scroll-jacking | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 5 | Grid portfolio statis saat rest | rest | Tidak ada gerakan kontinu di grid portfolio antar rest 5 detik — foto-foto statis; satu-satunya perubahan saat rest adalah splash intro menghilang dan grid muncul | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 6 | Hover "Beauty" di nav — tanpa perubahan terlihat | hover | Hover "Beauty" di nav tidak menghasilkan perubahan terlihat di screenshot (teks merah tidak berubah) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 7 | Fade-in tiap gambar full-bleed saat masuk viewport | scroll | Gambar memudar masuk perlahan saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; inspeksi 23 Nov melihat gambar termuat saat masuk tampilan tanpa fade yang teramati) |
| 8 | Smooth scrolling | klik | Gulir halus antar-section | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; inspeksi 23 Nov: scroll normal, tanpa scroll-jacking) |
| 9 | Scale/opacity halus gambar saat hover | hover | Gambar membesar sangat sedikit atau berubah opasitas saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku hover/klik gambar di dalam grid tidak dites di inspeksi 23 Nov |
| 10 | Scramble/glitch | load | Teks teracak/ber-glitch lalu tersusun | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada animasi fade/scramble/glitch yang teramati di screen ini |
| 11 | Video / counter / carousel / accordion / modal | — | Tidak ada video, counter, carousel, accordion, atau modal yang dites — keberadaan/perilakunya tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada video, counter, carousel, accordion, atau modal yang dites di inspeksi 23 Nov |
| 12 | Submit Newsletter / klik DENY-ACCEPT cookie | klik | Form Newsletter ("yourname@kopisenja35", "Subscribe") dan tombol cookie DENY/ACCEPT — perilaku setelah klik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: form Newsletter dan DENY/ACCEPT cookie tidak diklik di inspeksi 23 Nov |
- Efek hover: tidak tercatat.
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search — tidak ada yang tercatat. Pagination/infinite scroll — tidak tercatat (daftar 60 item tampil sekaligus; lazy load hanya untuk gambar).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik item menu bernomor → halaman terkait; klik "Contact" → mailto; klik DENY/ACCEPT → banner cookie ditutup (perilaku standar, tidak terverifikasi rinci); isi field Newsletter → klik "Subscribe" (hasil submit tidak tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Risiko responsif yang dicatat Tole (tidak terverifikasi live): tipe kecil di atas foto bisa menjadi tidak terbaca di ponsel.

## 11. YANG TIDAK ADA
- Tidak ada headline/subhead/hero di homepage — daftar foto adalah halamannya.
- Tidak ada tombol CTA di mana pun (tidak ada "Start a project", "Book", dsb.).
- Tidak ada video, audio, peta, penampil 3D, atau embed di halaman yang diamati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada form selain field Newsletter; tidak ada kolom pencarian, keranjang, checkout.
- Tidak ada popup/modal selain banner cookie.
- Tidak ada testimonial/quote yang teramati.
- Tidak ada harga, statistik, atau angka selain penomoran daftar (1–60, 1–51) dan tahun di bio/footer.
- Halaman Stills&Accessories, Kids, Commercial, Privacy Policy: ada di menu, tetapi isi/URL tidak tercatat — tidak dibangun pada pass ini.
- Catatan format lama Tole (bagian "GENERATION PROMPT" dan "ROBUSTNESS" di prompt.md-nya) merekomendasikan: skema GELAP sebagai tampilan utama, menambah contact block, menambah scrim/chip gelap di belakang label demi kontras, dan membangun situs SATU HALAMAN — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika mengikuti FASE 0 (tema terang hijau, multi-page, tanpa contact block tambahan, tanpa scrim/chip). Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK WARNA (Critical): Tole melaporkan dua deskripsi pihak ketiga yang saling bertentangan — Lapa (Jan 2025): "dark background emphasizes the visuals, creating a sleek and modern aesthetic"; Palate (2026): "the entire interface is small red type scattered across a white page, every label, category and caption set in tiny bold red Helvetica, floating over and between full-bleed images". Keduanya TIDAK terverifikasi live (fetch 429). Fase 0 (browser live, 22 Nov 21:20–21:34 WIB) mengamati tema TERANG — latar putih, tipe/tautan hijau terang (gaya #00FF00). Build mengikuti Fase 0. Kemungkinan situs di-redesign antara Jan 2025 dan 2026, atau deskripsi pihak ketiga salah; perlu cek ulang live.
- KONFLIK WARNA/AKSEN + SPLASH (inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live): aksen MERAH di Portfolio dan HIJAU di Beauty, dengan intro splash full-screen bergaya gothic/script raksasa ("Kopi Senja 35") yang hilang sendiri setelah ~5 detik dan replay di setiap navigasi kategori — bertentangan dengan Fase 0 (tipe hijau terang di semua halaman, tipe kecil fungsional tanpa headline besar). Perlu cek ulang live; build belum diubah.
- KONFLIK LAYOUT GRID (inspeksi 23 Nov 2026): grid portfolio DUA KOLOM teramati live, sementara §5/§7.2 mencatat daftar SATU KOLOM (satu foto per item). Perlu cek ulang live.
- Penomoran Beauty melompati nomor 20, 24, 25, 38, 39, 42 (inspeksi 23 Nov 2026: item bernomor "1."–"51.", 42 gambar di DOM) — bertentangan dengan §7.5 yang mencatat 51 item bernomor berurutan. Perlu cek ulang live.
- KONFLIK STRUKTUR: generation prompt Tole membangun situs SATU HALAMAN dengan skema gelap + bio + contact block. Fase 0 mengamati situs MULTI-PAGE dengan menu bernomor 0–5 dan tema terang. Build mengikuti Fase 0 (multi-page, terang).
- Caption item homepage 31–60: ADA 60 item, tetapi judul 31–60 TIDAK TERCATAT di Fase 0. Jangan dikarang; di replika hanya nomor + penanda.
- Isi tiap foto (homepage 1–60, Beauty 1–51): TIDAK tercatat rinci di kedua sumber — replika memakai stand-in dan mencatatnya sebagai perbedaan.
- URL halaman 2 Stills&Accessories, 3 Kids, 4 Commercial: TIDAK tercatat. Isi ketiga halaman itu juga tidak tercatat. Tidak dibangun pada pass ini.
- Halaman Privacy Policy: tautan ada, URL dan isi TIDAK tercatat; tidak dibangun pada pass ini.
- Bio Lapa (dari roundup, dikutip Tole): "Kopi Senja 35 has always developed a strong and ambitious connection with Milan, where she studied fashion design and started her career as a photographer. After completing her studies, she moved to Iceland to gather inspiration and learn about new realities." — TIDAK terverifikasi di live site (Fase 0 tidak menemukan paragraf ini di About; About live berisi paragraf Italia/Inggris di section 7.6). Paragraf ini TIDAK dibangun; dicatat di sini saja.
- Proyek "Dermolab - Glass Skin Campaign" (halaman live terindeks search, crawled 21 Nov 2026; judul halaman "Dermolab Beauty Campaign Photography | Kopi Senja 35"): TIDAK terverifikasi live dan TIDAK muncul di daftar homepage Fase 0 (caption 1–30). Kemungkinan halaman proyek individual di /projects/dermolab/ yang tidak tercakup daftar homepage. Tidak dibangun pada pass ini.
- Halaman galeri Lapa https://kopisenja35.example mengembalikan "not found" saat dibuka Tole 22 Nov 2026 (slug tidak terkonfirmasi).
- Posisi persis banner cookie, posisi persis wordmark "Kopi Senja 35", perilaku menu saat scroll, state aktif menu halaman saat ini, dan penanda halaman aktif — TIDAK tercatat.
- Footer di halaman Beauty dan About: diasumsikan sama dengan homepage — TIDAK terverifikasi terpisah.
- Perilaku klik DENY/ACCEPT banner cookie, perilaku submit Newsletter, dan URL tujuan "Learn more" — TIDAK tercatat.
- Judul halaman (title tag) tiap halaman — tidak tercatat.
- Lebar maksimum, padding sisi, jarak antar-foto, ukuran font persis — TIDAK tercatat.
- Paragraf About lain di luar tiga paragraf di section 7.6 (mis. versi Inggris paragraf majalah, foto potret, daftar klien lengkap) — TIDAK tercatat; jangan dikarang.
- Layout tablet/mobile — belum terverifikasi.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Semua nilai hex dan nama font: tidak ada yang terverifikasi dari situs/stylesheet. "Hijau terang (gaya #00FF00)" adalah perkiraan visual Fase 0; "Helvetica" adalah third-party reported (Palate).
- Foto/gambar berhak cipta: tidak bisa disalin mentah — replika memakai stand-in gradien netral dan mencatatnya sebagai perbedaan di laporan verifikasi.
