# SPESIFIKASI REPLIKA — Arjun Mehta East
# URL: https://arjunmehtaeast.example
# JENIS SITUS: Portfolio (art director & designer)
# Tanggal observasi: 22 Nov 2026 (research 14:35–14:46 WIB; Fase 0 19:31–19:48 WIB, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-2026-11-22.md (§1)
#         dan ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md (§01)
# OVERLAP: situs yang sama dengan CSSDA batch 1 nomor 08 (Arjun Mehta East) —
# listing award berbeda, detail observasi berbeda (menu, tema, daftar Selected Work,
# headline glitch, lokasi, sosial, baris hover terbalik, label jam). Prompt ini
# dibuat TERPISAH per galeri dari research file Awwwards ini; JANGAN menyalin
# dari folder CSSDA. Konflik lintas galeri dicatat di §12.

---

## 1. IDENTITAS
- Nama situs: Arjun Mehta East
- URL: https://arjunmehtaeast.example
- Halaman detail Awwwards: https://arjunmehtaeast.example
- JENIS SITUS: Portfolio — art director & designer. Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Award: Awwwards Site of the Day, 22 Nov 2026 — 7.27/10; Developer Award 7.31/10. By Arjun Mehta East. Tech: GSAP, Webflow, JavaScript.
- Tags (Awwwards): Portfolio, Experimental, Photography, Animation, Microinteractions, Transition, Menu & Navigation, WebGL, Colors.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), hierarki datar. Tidak ada login/paywall.
- KONFLIK PETA SITUS (lihat §12) — dua versi menu tercatat di dua sumber:
  - Versi research Fase 1 (kartu nav homepage): WORK, ALTER-EGO, JOURNAL, INFORMATION, ARCHIVE, CONTACT. URL mengikuti pola /work, /alter-ego, /journal, /information, /archive, /contact — TIDAK diverifikasi satu per satu di sumber Awwwards.
  - Versi Fase 0 (menu atas): Home — https://arjunmehtaeast.example Work — https://arjunmehtaeast.example Services — https://arjunmehtaeast.example Pricing — https://arjunmehtaeast.example Q&A — https://arjunmehtaeast.example Contact — https://arjunmehtaeast.example
- Halaman utama (ditiru dulu, menurut Fase 0): Homepage — https://arjunmehtaeast.example
- Halaman 2: Work — https://arjunmehtaeast.example (terverifikasi, Fase 0)
- Halaman 3: Contact — https://arjunmehtaeast.example (terverifikasi, Fase 0)
- Halaman lain menurut Fase 0: Services — /services; Pricing — /pricing; Q&A — /faq (URL terverifikasi; isi TIDAK terekam).
- Hierarki: homepage halaman primer; Work dan Contact halaman sekunder; halaman nav lain setara. Urutan replikasi: Home, lalu Work, lalu Contact.
- Sifat konten: STATIS (gambar, teks, kartu proyek) dengan UI dinamis: jam live, hover yang mengganti latar fullscreen, klik-dan-tahan mengganti mode tampilan, efek ESC. Tanpa video, audio, peta, atau 3D yang teramati di homepage (Fase 0). Inggris saja.
- Tema: KONFLIK — Fase 0 mencatat tema terang (latar putih); research Fase 1 mencatat latar foto/video gelap/moody (near-black/teal-grey) dengan kartu nav putih. Replika mengikuti research Fase 1; lihat §12.

## 3. PALET WARNA (perkiraan visual)
- Palet Awwwards (dipublikasikan Awwwards, BUKAN perkiraan): #F1F1F1 (off-white).
- Latar foto/video homepage: gelap/moody, near-black/teal-grey ~#0F2024–#16292E (perkiraan) — foto full-bleed (potret pria ber-beanie di samping lampu).
- Latar saat efek ESC bersiklus (pendekatan, lihat §12): abu-abu ~#808080 (perkiraan) dan hitam ~#000000–#111111 (perkiraan).
- Panel kartu nav: putih ~#FFFFFF (perkiraan).
- Teks di atas kartu putih: hitam ~#111111 (perkiraan).
- Teks di atas foto: putih ~#FFFFFF (perkiraan).
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI
- Satu gaya tipografi yang teramati: monospace/typewriter-style uppercase kecil di seluruh situs, berat regular (teramati) — dipakai untuk identitas, nav, statement, index Selected Work, jam, dan bottom bar.
- Tidak ada large display headline — hierarki datar/minimal: statement kecil tengah-atas, kartu nav kompak, index work di tengah.
- Tidak ada nama font yang dipublikasikan — Awwwards "Font & Color" hanya mempublikasikan hex warna, bukan nama font — jangan karang nama font; pakai monospace/typewriter kecil yang mirip.
- Radius sudut: 0 — kartu nav bersudut persegi, tanpa sudut membulat.
- Bayangan: tidak ada bayangan yang tercatat — flat, sharp, editorial.
- Perhatian casing: research file mengutip statement sebagai "clarity beats volume. MAKE MEANING, NOT NOISE." (bagian pertama huruf kecil) dan lokasi sebagai "Northmere, Valmarin & Port Ellery" (title case) serta sosial sebagai "Instagram, Behance, X, LinkedIn" (title case). Salin apa adanya seperti dikutip; lihat §12 soal kepastian casing di situs live.

## 5. LAYOUT UMUM
- Full-bleed, SATU VIEWPORT TETAP: homepage mengisi satu viewport; TIDAK ADA SCROLL, TIDAK ADA FOOTER.
- Latar: foto/video full-bleed memenuhi viewport sebagai latar.
- Panel kartu putih di kiri-atas berisi identitas dan nav — satu-satunya komponen geometris kuat di halaman.
- Statement kecil di tengah-atas.
- Lokasi dan jam live di kanan-atas.
- Index SELECTED WORK di tengah halaman.
- Bottom bar di bawah: kiri "PRESS ESC FOR EFFECTS" + sosial, kanan-bawah "CLICK AND HOLD".
- Tidak ada header bar terpisah, tidak ada footer terpisah — nav dan bottom bar menyatu dalam kartu kiri-atas dan bar bawah.

## 6. URUTAN SECTION PER HALAMAN
Homepage (satu viewport, atas ke bawah):
1. Latar foto/video full-bleed (potret pria ber-beanie di samping lampu)
2. Panel kartu putih kiri-atas (identitas + nav + "EXPAND" + "7 ONGOING PROJECTS" + "COMMISSIONS" + "hello@arjunmehtaeast.example")
3. Statement tengah-atas ("clarity beats volume. MAKE MEANING, NOT NOISE.")
4. Lokasi + jam live kanan-atas ("Northmere, Valmarin & Port Ellery" + jam live)
5. Index SELECTED WORK tengah (8 baris)
6. Bottom bar: "PRESS ESC FOR EFFECTS" + sosial (kiri), "CLICK AND HOLD" (kanan-bawah)
Halaman Work (/work): isi TIDAK terekam — lihat §12.
Halaman Contact (/contact): isi TIDAK terekam — lihat §12.
Halaman Services (/services), Pricing (/pricing), Q&A (/faq) menurut Fase 0: isi TIDAK terekam — lihat §12.
Halaman Alter-Ego, Journal, Information, Archive menurut kartu nav research: isi TIDAK terekam, URL TIDAK diverifikasi satu per satu — lihat §12.

## 7. PER SECTION
### 7.1 Latar foto/video (homepage, full-bleed)
- Latar fullscreen video/foto: pertama menampilkan potret moody desainer berjaket denim dan beanie di bawah lampu.
- Foto berhak cipta — tidak bisa disalin mentah; replika memakai pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Hover pada item work mengganti latar fullscreen (mis. adegan film-set: siluet kru dan camera dolly).
- Tidak ada kartu, tidak ada bayangan, tidak ada sudut membulat pada latar — flat, sharp, editorial.

### 7.2 Panel kartu putih kiri-atas (identitas + nav)
- Panel kartu putih, sudut persegi, tipografi kecil gelap.
- Isi, verbatim, berurutan:
  - "Arjun Mehta East"
  - "ART DIRECTOR & DESIGNER"
  - Nav, berurutan: "WORK" / "ALTER-EGO" / "JOURNAL" / "INFORMATION" / "ARCHIVE" / "CONTACT"
  - "EXPAND"
  - "7 ONGOING PROJECTS"
  - "COMMISSIONS"
  - "hello@arjunmehtaeast.example"
- Tidak ada logo gambar yang tercatat — identitas berupa teks "Arjun Mehta East".
- Tidak ada elemen lain di kartu yang tercatat.

### 7.3 Statement tengah-atas
- Teks persis, sebagaimana dikutip di research file:
  - "clarity beats volume. MAKE MEANING, NOT NOISE."
- Bagian pertama huruf kecil ("clarity beats volume."), bagian kedua huruf kapital semua ("MAKE MEANING, NOT NOISE.") — salin persis seperti dikutip; jangan menyeragamkan casing.
- Tidak ada tombol atau teks lain di area statement yang tercatat.

### 7.4 Lokasi + jam live kanan-atas
- Teks, verbatim:
  - "Northmere, Valmarin & Port Ellery"
  - Jam live (berdetak tiap detik; format persis dan label zona TIDAK terekam di research Awwwards — lihat §12).
- Jam adalah dinamis (live) — di replika dibangun sebagai jam live zona Etc/GMT-1 (mengikuti lokasi "Northmere, Valmarin"), bukan snapshot statis.

### 7.5 Index SELECTED WORK (tengah)
- Label: "SELECTED WORK" (judul index).
- Pola baris (berulang, 8 baris): nama proyek, kategori, tahun.
- Isi baris, verbatim, sebagaimana tercatat di research file §1 (ditulis di sana sebagai "NAMA (KATEGORI, TAHUN)"):
  1. "MULLION AI" — "SOFTWARE" — "2026"
  2. "TALLYARD" — "BUSINESS" — "2026"
  3. "A BRIGHTER JUNO" — "HEALTHCARE" — "2026"
  4. "CADENCE BREATHWORK" — "WELLNESS" — "2026"
  5. "PLOOM PUTTY" — "MUSIC" — "2025"
  6. "BASALT STUDIO" — "TATTOO" — "2024"
  7. "HUNGRY LYNX" — "FOOD & DRINK" — "2025"
  8. "ORO INSTRUMENTS" — "MUSIC INSTRUMENTS" — "2025"
- Format tampilan persis kategori/tahun di situs live (apakah dalam kurung, dipisah koma, atau kolom terpisah) TIDAK terekam — research menuliskannya sebagai "MULLION AI (SOFTWARE, 2026)".
- KONFLIK: observasi CSSDA mencatat daftar Selected Work yang berbeda (lihat §12). Daftar di atas (Awwwards) yang dipakai replika; JANGAN digabung dengan daftar CSSDA.

### 7.6 Bottom bar
- Kiri: "PRESS ESC FOR EFFECTS"
- Sosial (kiri, setelah "PRESS ESC FOR EFFECTS"), berurutan, dieja persis seperti di research file:
  - "Instagram" / "Behance" / "X" / "LinkedIn"
  - Href/tautan tiap sosial TIDAK terekam — lihat §12.
- Kanan-bawah: "CLICK AND HOLD"
- Tidak ada teks copyright, alamat, atau kredit lain di bottom bar yang tercatat.

### 7.7 Halaman Work (/work)
- URL terverifikasi (Fase 0): /work.
- Isi halaman TIDAK terekam dalam research file maupun file Fase 0. Di replika, halaman ini hanya berisi marker (bukan teks karangan) — lihat §12.

### 7.8 Halaman Contact (/contact)
- URL terverifikasi (Fase 0): /contact.
- Isi halaman TIDAK terekam dalam research file maupun file Fase 0. (Email "hello@arjunmehtaeast.example" tercatat di kartu nav homepage, BUKAN di halaman Contact — jangan dipindah.) Di replika, halaman ini hanya berisi marker (bukan teks karangan) — lihat §12.

### 7.9 Halaman lain
- Services (/services), Pricing (/pricing), Q&A (/faq) — URL terverifikasi (Fase 0); isi TIDAK terekam. Harga di halaman Pricing — bila direplikasi — adalah snapshot 22 Nov 2026; TIDAK ADA harga yang terekam di sumber Awwwards, jadi tidak ada harga di replika.
- Alter-Ego, Journal, Information, Archive — hanya nama item nav dari kartu research; URL mengikuti pola /alter-ego, /information, /archive, /contact dan /journal — TIDAK diverifikasi satu per satu; isi TIDAK terekam.

## 8. KOMPONEN & INTERAKSI
- Index Selected Work: SEMUA 8 baris tampil sekaligus (bukan accordion, bukan carousel). Hover pada baris mengganti latar fullscreen ("Channel Surfing" / "WebGL Fullscreen to Carousel") — mis. adegan film-set dengan siluet kru dan camera dolly.
- Klik-dan-tahan ("CLICK AND HOLD", kanan-bawah): mengganti mode tampilan (view mode). Tampilan mode alternatif persisnya TIDAK terekam — replika memakai pendekatan paling dekat (baris index menjadi grid saat ditahan) dan mencatatnya sebagai pendekatan, lihat §12.
- ESC ("PRESS ESC FOR EFFECTS"): menekan ESC mengganti/menampilkan efek. Detail visual tiap efek TIDAK terekam — replika memakai pendekatan paling dekat (latar bersiklus foto → abu-abu → hitam) dan mencatatnya sebagai pendekatan, lihat §12.
- Kartu nav expandable: kontrol "EXPAND" di kartu. Fungsi persis dan tampilan expanded TIDAK terekam — replika memakai pendekatan (EXPAND melipat/membuka daftar menu) dan mencatatnya sebagai pendekatan, lihat §12.
- Jam live: berdetak tiap detik (zona Etc/GMT-1, mengikuti lokasi "Northmere, Valmarin & Port Ellery").
- Tidak ada toggle gelap/terang.
- State komponen: loading state TIDAK tercatat (tidak ada loader yang teramati); empty/no-data state TIDAK ADA di situs ini; error state TIDAK ADA di situs ini; filter/sort/search TIDAK ADA di situs ini; pagination/load more/infinite scroll TIDAK ADA di situs ini.
- Tidak ada form, keranjang, atau checkout di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 10 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hover baris work: inversi bar + ganti latar hero | hover | Baris yang di-hover membalik menjadi bar putih dan latar hero berganti ke preview proyek itu (UI MULLION AI saat hover "MULLION AI"; render laptop untuk "TALLYARD") | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 2 | Click-and-hold ganti mode tampilan | klik-dan-tahan | Menahan tombol tiga titik kanan bawah "CLICK AND HOLD TO SWITCH VIEW MODE" mengganti daftar work dengan strip horizontal gambar proyek (laptop, molekul oranye, "CALM STARTS WITH ONE BREATH"); setelah dilepas strip masih tampil di tampilan tersebut | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 3 | ESC aktifkan mode efek | keyboard (Escape) | Escape pertama: static/grain TV animasi menutupi seluruh halaman, video hero diganti render laptop 3D (layar biru MULLION AI) dan daftar kembali ke tengah; Escape kedua menghapus static | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 4 | EXPAND / MINIMIZE alih tampilan grid 3 kolom | klik | "EXPAND" mengaktifkan tampilan grid 3 kolom (WORK / LATEST ARTICLES / LATEST ON BEHANCE); "MINIMIZE" kembali ke daftar hero | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 5 | Jam live | waktu | Jam berdetak tiap detik; teramati 01:21:55 → 01:22:44 CEST (zona Etc/GMT-1) | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 6 | Video latar fullscreen bermain | auto | Video fullscreen orang di studio bermain terus; frame selisih ~3,2 detik menunjukkan adegan yang jelas berbeda | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 7 | Tanpa loader/preloader | load | Tidak ada preloader atau blank state; tampilan pertama sudah menunjukkan hero | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 8 | Headline scramble saat load | load | Headline tertangkap di tengah scramble ("MMDLWJSRXING, NOT NOISE") lalu selesai menjadi "FEELING OVER NOISE." | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 9 | Hero pinned saat scroll | scroll | Di mode hero, scroll satu halaman tidak menghasilkan gerakan terlihat (hero tampak pinned) | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 10 | Scroll grid 3 kolom | scroll | Di tampilan grid, scroll menggerakkan kolom kiri dan kanan sementara kolom tengah kurang-lebih diam | tidak tercatat | Terverifikasi (sumber: observasi live batch 14, 23 Nov 2026) |
| 11 | Panel navigasi putih terbuka | belum terisolasi | Panel putih (WORK, ABOUT, ARTICLES, CONTACT, "7 ONGOING PROJECTS", "hello@arjunmehtaeast.example") terbuka setelah rangkaian hover; pemicu persisnya tidak terisolasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isolasi pemicu pembuka panel navigasi putih (klik/hover elemen apa) |
| 12 | Fade-in saat scroll | scroll | Tidak ada fade-in yang teramati jelas di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah ada fade-in/reveal saat scroll |
| 13 | Marquee / counter | auto | Tidak ada marquee atau counter yang teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah ada marquee atau counter di halaman |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi: klik item nav kartu putih → halaman terkait (WORK → /work, CONTACT → /contact, dst.); klik baris Selected Work → diduga halaman detail proyek (tidak terverifikasi — lihat §12).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran persis viewport tidak tercatat di research file maupun file Fase 0).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Awwwards menyorot "Mobile Scroll Experience" pada situs ini, tetapi layout mobile-nya TIDAK terekam di research file. Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada scroll (satu viewport tetap), tidak ada footer.
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di homepage selain kontrol "CLICK AND HOLD" dan efek ESC yang tercatat.
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga di homepage.
- Tidak ada large display headline (hierarki datar/minimal).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang teramati di homepage (Fase 0); tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada loader/preloader yang tercatat.
- Tidak ada teks copyright/footer tambahan yang tercatat di luar bottom bar §7.6.

## 12. YANG BELUM PASTI
- KONFLIK MENU / PETA SITUS (paling penting — perlu observasi ulang): research Fase 1 mencatat kartu nav berisi WORK / ALTER-EGO / JOURNAL / INFORMATION / ARCHIVE / CONTACT, sedangkan Fase 0 mencatat menu atas berisi Home / Work / Services / Pricing / Q&A / Contact (URL /work, /services, /pricing, /faq, /contact terverifikasi). Tidak diketahui dari catatan ini apakah keduanya adalah dua menu berbeda di situs yang sama (mis. kartu expandable vs menu atas), atau salah satu pengamatan salah tempat. Replika mengikuti research Fase 1 sebagai sumber utama teks; versi Fase 0 dicatat di §2/§7.9 dan halaman Services/Pricing/Q&A tidak dibangun pada pass ini.
- KONFLIK TEMA: Fase 0 mencatat "tema terang (latar putih)"; research Fase 1 mencatat latar foto/video gelap/moody (near-black/teal-grey) dengan kartu nav putih. Replika mengikuti research Fase 1 (latar gelap).
- KONFLIK DAFTAR SELECTED WORK (lintas galeri — CSSDA 08): research Awwwards mencatat MULLION AI (SOFTWARE, 2026), TALLYARD (BUSINESS, 2026), A BRIGHTER JUNO (HEALTHCARE, 2026), CADENCE BREATHWORK (WELLNESS, 2026), PLOOM PUTTY (MUSIC, 2025), BASALT STUDIO (TATTOO, 2024), HUNGRY LYNX (FOOD & DRINK, 2025), ORO INSTRUMENTS (MUSIC INSTRUMENTS, 2025). Observasi CSSDA mencatat daftar berbeda: MULLION AI — "Product, Interface" — "(2025)", MESSENGER, ORBIA, ON, NOVA FUTURE CROWD, X5, VELD (+ 1 baris terakhir tanpa nama). MULLION AI muncul di kedua daftar dengan kategori DAN tahun berbeda. Tidak diketahui apakah kedua daftar itu dua tampilan berbeda dari situs yang sama (mis. homepage vs halaman Work) atau salah satu salah tempat. JANGAN digabung, JANGAN dipilih salah satu tanpa verifikasi live. Replika memakai daftar Awwwards.
- KONFLIK HEADLINE — DIPERBARUI OBSERVASI BATCH 14 (23 Nov 2026): headline live teramati scramble dan berakhir pada "FEELING OVER NOISE." — BUKAN "MAKE MEANING, NOT NOISE." (research Awwwards) dan tanpa awalan "clarity beats volume." yang tercatat di research. Replika masih memakai statement Awwwards; perlu perbaikan build (headline scramble yang berakhir "FEELING OVER NOISE.").
- SCROLL — DIPERBARUI OBSERVASI BATCH 14 (23 Nov 2026): hero mode pinned (scroll satu halaman tanpa gerakan terlihat), tetapi mode grid 3 kolom BISA di-scroll (kolom kiri/kanan bergerak, tengah diam). Klaim §11 "tidak ada scroll (satu viewport tetap)" tidak lagi berlaku penuh; perlu perbaikan build.
- PANEL NAV PUTIH (batch 14): panel putih (WORK, ABOUT, ARTICLES, CONTACT, "7 ONGOING PROJECTS", "hello@arjunmehtaeast.example") teramati terbuka setelah rangkaian hover, tetapi pemicu persisnya TIDAK terisolasi — perlu observasi ulang.
- KONFLIK STATEMENT / HEADLINE (lintas galeri — CSSDA 08): research Awwwards mencatat statement tengah-atas "clarity beats volume. MAKE MEANING, NOT NOISE." dan TIDAK mencatat animasi glitch/scramble apa pun. Observasi CSSDA mencatat headline scramble/glitch yang berakhir pada "MAKE MEANING, NOT NOISE." — dengan pembacaan alternatif "feeling over noise" dan tangkapan tengah animasi "BIUDPVTKUKF9, NOT NOISE." — serta TIDAK mencatat awalan "clarity beats volume.". Tidak diketahui apakah statement itu statis atau scramble, dan apakah "clarity beats volume." adalah bagian dari headline yang sama. Replika mengikuti research Awwwards (statement statis persis seperti dikutip). Teks acak "BIUDPVTKUKF9, NOT NOISE." TIDAK PERNAH dipakai sebagai teks final.
- KONFLIK LOKASI (lintas galeri — CSSDA 08): Awwwards mencatat "Northmere, Valmarin & Port Ellery"; CSSDA mencatat "NORTHMERE, VALMARIN". Keduanya dicatat apa adanya; replika memakai versi Awwwards.
- KONFLIK SOSIAL (lintas galeri — CSSDA 08): Awwwards mencatat 4 sosial (Instagram, Behance, X, LinkedIn); CSSDA mencatat 6 (DRIBBBLE, BEHANCE, INSTAGRAM, X, LINKEDIN, TELEGRAM). Replika memakai versi Awwwards. Casing sosial di replika mengikuti ejaan research file (title case); apakah di situs live tampil all-caps (sesuai tipografi uppercase situs) TIDAK sepenuhnya pasti. Href/tautan sosial TIDAK terekam di sumber mana pun untuk prompt ini.
- KONFLIK HOVER BARIS (lintas galeri — CSSDA 08): CSSDA mencatat baris index yang di-hover tampil terbalik (latar putih, teks hitam); research Awwwards TIDAK mencatat inversi — hanya mencatat hover mengganti latar fullscreen. Replika mengikuti research Awwwards (hover mengganti latar saja); inversi baris dicatat di sini sebagai detail lintas galeri yang belum terverifikasi untuk prompt ini.
- FORMAT JAM LIVE: research Awwwards hanya mencatat "live clock" tanpa format dan label zona. Observasi CSSDA mencatat "CEST 08:59:46". Replika menampilkan jam live zona Etc/GMT-1 TANPA label zona (pendekatan paling dekat dengan sumber Awwwards); label "CEST" dari CSSDA dicatat di sini sebagai detail lintas galeri yang belum terverifikasi untuk prompt ini.
- KONTROL "CLICK AND HOLD": research Awwwards hanya mencatat teks "CLICK AND HOLD" di kanan-bawah dan "click-and-hold switches view mode". Bentuk kontrol persisnya TIDAK terekam (CSSDA mencatat tombol tiga titik — detail lintas galeri, belum terverifikasi untuk prompt ini). Replika memakai teks "CLICK AND HOLD" itu sendiri sebagai area tahan; mode tampilan alternatifnya (grid) adalah pendekatan, bukan hasil observasi.
- DETAIL EFEK ESC: hanya tercatat "ESC toggles effects"; efek persis tiap penekanan TIDAK terekam. Replika memakai pendekatan (latar bersiklus foto → abu-abu → hitam).
- Fungsi persis "EXPAND" di kartu nav: TIDAK terekam. Replika memakai pendekatan (EXPAND melipat/membuka daftar menu).
- Apakah "7 ONGOING PROJECTS" adalah tautan atau teks statis: TIDAK terekam.
- Apakah email "hello@arjunmehtaeast.example" adalah tautan mailto: TIDAK terekam (href tidak diverifikasi).
- Halaman detail proyek Selected Work: diduga ada (klik baris diduga menuju detail); URL dan isinya TIDAK terekam.
- Isi halaman Work (/work) dan Contact (/contact): TIDAK terekam — hanya URL-nya yang terverifikasi (Fase 0). Replika memakai marker, bukan isi karangan.
- Isi halaman Services, Pricing, Q&A: TIDAK terekam. Harga di halaman Pricing adalah snapshot 22 Nov 2026 bila direplikasi — TIDAK ADA harga yang terekam di sumber Awwwards.
- Isi halaman Alter-Ego, Journal, Information, Archive: TIDAK terekam; URL-nya pun TIDAK diverifikasi satu per satu (hanya pola).
- Layout tablet/mobile — belum terverifikasi (Awwwards menyorot "Mobile Scroll Experience" tetapi layoutnya tidak terekam).
- Ukuran viewport desktop observasi — tidak tercatat.
- Foto berhak cipta: foto latar (potret pria ber-beanie di samping lampu) dan latar hover (adegan film-set) tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: jam live (Valmarin) adalah live di situs asli; di replika dibangun sebagai jam live juga (zona Etc/GMT-1).
- OVERLAP: situs yang sama dengan CSSDA batch 1 nomor 08 (08-artemii-lebedev) — prompt terpisah per galeri, sesuai aturan; detail observasi di kedua galeri berbeda (menu, tema, daftar Selected Work, headline glitch, lokasi, sosial, hover terbalik, label jam).
