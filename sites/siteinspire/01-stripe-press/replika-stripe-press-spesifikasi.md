# SPESIFIKASI REPLIKA — Bramble & Oak Collective
# URL: https://brambleoakcollective.example
# JENIS SITUS: E-commerce (penerbit buku / toko buku online, multi-page)
# Tanggal observasi: 22 Nov 2026 (observasi live Fase 1, research SiteInspire;
# Fase 0: 22 Nov 2026, 19:31–19:47 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/siteinspire-research-2026-11-22.md Section 1 "Bramble & Oak Collective"
# (observasi live Fase 1, 22 Nov 2026) + replika-website/siteinspire-fase-0-batch1-2026-11-22.md
# Section 01 "Bramble & Oak Collective" (Fase 0).
#
# OVERLAP NOTE: situs ini juga ada sebagai Godly/Recent batch 2, site 21-bramble-oak
# (~/workspace/replika-website/godly/21-bramble-oak/). Prompt SiteInspire ini adalah
# prompt TERPISAH per galeri — tetap dibuat sebagai file sendiri, bukan digabung
# dengan prompt Godly. Detail yang tercatat di sini berbeda dari prompt Godly:
# header tiga zona (wordmark + "Cart (0)" kiri, pemilih negara "United States (ID)"
# tengah, "Library" + theme switcher kanan), theme switcher "Theme: Morning / Noon /
# Night" dengan Morning terpilih, bookshelf 3D 21 buku dengan marquee judul dan strip
# bawah "OPEN BOOK [+] VIEW DETAILS [+]", section "Multimedia" dengan tab "Films" /
# "Digital" / "Podcasts", featured detail "Unspoken", Library overlay fullscreen,
# keyboard shortcut "B" / "M" / "Esc", dan footer "Get Updates" + "Published by
# Bramble & Oak Collective". Konflik dengan catatan Godly dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: Bramble & Oak Collective
- URL: https://brambleoakcollective.example
- JENIS SITUS: E-commerce — penerbit buku / toko buku online. Bukan company profile, bukan blog, bukan portofolio, bukan SaaS.
- SiteInspire: https://brambleoakcollective.example — diterbitkan (SiteInspire) 19 November 2026. Categories: Technology; Books & Literature. Awards/tags: Siteinspire Selected (red dot on the gallery). No credits were listed on the detail page.
- Tanggal observasi: 22 Nov 2026
- Judul halaman: tidak terekam dalam observasi — JANGAN dikarang; lihat section 12.

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE. Tidak ada login/paywall. Checkout via /cart.
- Halaman utama (ditiru dulu): Homepage — https://brambleoakcollective.example — berisi header, bookshelf 3D 21 buku, section Multimedia, featured detail, footer, dan Library overlay (dibuka dari header). Section dalam halaman: Books (#books) dan Multimedia (#multimedia).
- Halaman 2: Book detail — /book/<slug>, mis. /book/the-craft-of-patient-invention. Dicapai dari bookshelf (tombol "+ Book details" / "VIEW DETAILS [+]"). Di replika ini dibangun 3 halaman buku: "The Craft of Patient Invention", "Unspoken", dan "Wanderer Letters" (lihat §7.8 — hanya slug pertama yang terverifikasi dari Fase 0; dua slug lain mengikuti pola /book/<slug>).
- Halaman 3: FAQ — /faq. Dicapai dari tautan (dicatat di Fase 0). Isi FAQ TIDAK TEREKAM dalam observasi — halaman FAQ di replika hanya menyatakan isi tidak terekam; JANGAN dikarang isinya.
- Halaman lain yang ditautkan tapi TIDAK dibangun (hanya tercatat sebagai tautan): microsite /boom (dicapai dari section Multimedia — hierarki: Home → Multimedia → microsite, mis. BOOM) dan /cart (checkout).
- Footer juga menampilkan tautan About / Press / Contact (URL pastinya TIDAK terverifikasi dari tampilan homepage).
- Hierarki: Home → Books → Book detail; Home → Multimedia → microsite (mis. BOOM). Urutan replikasi: homepage, lalu 3 halaman buku, lalu FAQ.
- Sifat konten: sebagian besar STATIS editorial/toko. Harga dan cart adalah satu-satunya elemen dinamis (menurut Fase 0). Harga adalah snapshot 22 Nov 2026 — catat tanggal snapshot di sini; TIDAK ADA harga yang terekam verbatim dalam observasi ini (lihat §12). Tanpa toggle multi-bahasa. Tema terang; ada theme switcher day-part (Morning / Noon / Night) — lihat §8.
- Loader: TIDAK ADA loader yang teramati/dicatat dalam observasi ini. Yang teramati adalah render lambat: bookshelf 3D tidak render di first paint (lihat §7.2).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: warm off-white / pale cream ~#F7F2E9–#FAF6EC (perkiraan)
- Langit di dalam scene 3D: gradien lembut peach-to-pink ~#F6C9A8 → #F2A9B8 (perkiraan)
- Warna spine buku (muted, desaturated, perkiraan): olive green ~#6B6B3A, mustard yellow ~#C9A227, deep blue ~#2E4A6B, burgundy ~#7A2E3A, grey ~#8A8A8A, taupe ~#A89B8C
- Teks: near-black ~#1A1A1A (perkiraan)
- TIDAK ADA hex atau nama font yang dipublikasikan — semua hex di atas adalah perkiraan visual dari deskripsi warna di research file; jangan klaim sebagai nilai stylesheet.

## 4. TIPOGRAFI
- Dua keluarga font (nama font TIDAK dipublikasikan — jangan karang nama font):
  1. Serif elegan besar untuk judul buku dan heading; italic serif di marquee. Berat tidak terverifikasi secara spesifik — tulis "serif elegan (berat teramati: reguler–medium, tidak diverifikasi sebagai bold)".
  2. Monospace kecil untuk label bracketed, seperti "[ NEW & FEATURED ]" dan "[ ALL BOOKS ]".
- Tidak ada nama font yang dipublikasikan — pakai serif elegan + monospace yang mirip.
- Radius sudut: tombol "+ Book details" dan "+ Open book" berbentuk pill (membulat). Radius sudut elemen lain tidak terekam — lihat §12.
- Bayangan: tidak terekam dalam observasi — lihat §12.
- Garis pemisah: tidak terekam dalam observasi — lihat §12.

## 5. LAYOUT UMUM
- Homepage full-width: hero bookshelf 3D full-width; section Multimedia dan featured detail di bawahnya; footer di bawah.
- Header: satu baris, tiga zona (kiri / tengah / kanan) — lihat §7.1. Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK terekam — lihat §12.
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK terekam dalam observasi — lihat §12.
- Halaman buku dan FAQ memakai header dan footer yang sama dengan homepage (asumsi mengikuti pola situs multi-page; struktur isi halaman buku/FAQ tidak terekam — lihat §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (tiga zona)
2. Hero — interactive 3D bookshelf (21 buku) + marquee judul di atas scene + strip bawah "OPEN BOOK [+] VIEW DETAILS [+]"
3. Book detail overlay (muncul saat sebuah buku dipilih — overlay di atas hero, bukan section terpisah di alur halaman)
4. Section "Multimedia" (tab "Films" / "Digital" / "Podcasts", grid kartu)
5. Featured detail — buku yang di-highlight (teramati live: "Unspoken") dengan deskripsinya
6. Footer ("Get Updates", tautan "Library", "Published by Bramble & Oak Collective")
7. Library overlay (fullscreen, dibuka dari header "Library" — overlay, bukan section di alur halaman)
Halaman buku (/book/<slug>): header + isi halaman buku + footer. Isi halaman buku TIDAK TEREKAM — lihat §7.8 dan §12.
Halaman FAQ (/faq): header + isi FAQ + footer. Isi FAQ TIDAK TEREKAM — lihat §7.9 dan §12.

## 7. PER SECTION
### 7.1 Header (satu baris, tiga zona)
- Kiri: wordmark "Bramble & Oak Collective" dan tautan "Cart (0)".
- Tengah: pemilih negara "United States (ID)".
- Kanan: tautan "Library" dan theme switcher "Theme: Morning / Noon / Night" (Morning terpilih).
- Teks persis: "Bramble & Oak Collective", "Cart (0)", "United States (ID)", "Library", "Theme: Morning / Noon / Night".
- Tidak ada: menu navigasi lain, kolom pencarian, ikon akun — tidak ada yang terekam selain elemen di atas.
- Href "Cart (0)" → /cart (Fase 0). Href "Library" → membuka Library overlay (bukan halaman). Opsi lain pemilih negara TIDAK terekam. Perilaku header saat scroll TIDAK terekam.

### 7.2 Hero — interactive 3D bookshelf
- Full-width, slow-panning 3D shelf of 21 books (a listbox of 21 items).
- Titles visible (verbatim): "The Craft of Patient Invention", "The Roots of Good Work", "Upkeep of All Things", "The Quiet Ledger Almanac", "The Making of Lantern Run, 1985–1993". Hanya 5 judul ini yang terekam verbatim; 16 judul lain dari 21 buku TIDAK terekam — JANGAN dikarang.
- Marquee of book titles runs across the top of the scene (marquee judul buku berjalan di atas scene; teks marquee persisnya TIDAK terekam selain judul-judul di atas — marquee di replika memakai judul yang terekam).
- Render live lambat: bookshelf 3D tidak render di first paint — pale, empty gradient dengan hanya title marquee yang terlihat; muncul setelah scroll. SiteInspire capture mengonfirmasi tampilan yang dimaksud: a shelf of standing books, the front book being "The Craft of Patient Invention", dengan tombol pill "+ Book details" dan "+ Open book" dan strip bawah "OPEN BOOK [+] VIEW DETAILS [+]".
- Strip bawah (verbatim): "OPEN BOOK [+] VIEW DETAILS [+]".
- Label bracketed (verbatim): "[ ALL BOOKS ]" — label monospace kecil; penempatan persisnya tidak terekam (di replika diletakkan di atas area bookshelf; lihat §12).
- TIDAK ADA: headline hero berupa kalimat, sub-teks, tombol CTA lain, atau statistik di hero — tidak ada yang terekam.

### 7.3 Book detail overlay (saat sebuah buku dipilih)
- Selecting a book shows its cover large and diagonal (teramati live untuk "Wanderer Letters").
- Kontrol (verbatim): tombol pill "+ Book details" dan "+ Open book".
- Cover buku "Wanderer Letters": tampil besar dan diagonal; isi/desain cover TIDAK terekam — di replika memakai pengganti gradien/siluet sesuai warna spine (lihat §12 dan laporan verifikasi).
- "+ Book details" → halaman buku /book/<slug>. Perilaku "+ Open book" (membuka reader di halaman yang sama atau halaman buku) TIDAK terekam — di replika mengarah ke halaman buku yang sama; lihat §12.
- Hovering a book reveals its detail/open controls (kontrol detail/open muncul saat hover).

### 7.4 Section "Multimedia"
- Judul section (verbatim): "Multimedia".
- Grid of film, digital and podcast items.
- Tab (verbatim, berurutan): "Films", "Digital", "Podcasts".
- Kartu: cards for the Bramble & Oak Collective documentary films. Judul film, jumlah kartu, dan isi kartu TIDAK terekam — JANGAN dikarang (di replika kartu memakai penanda "[title not captured verbatim]"; lihat §12).
- Tab mana yang aktif secara default TIDAK terekam — di replika "Films" tampil pertama (tab pertama dalam urutan); lihat §12.

### 7.5 Featured detail
- Buku yang di-highlight (teramati live: "Unspoken") dengan deskripsinya.
- Teks judul (verbatim): "Unspoken".
- Isi deskripsi "Unspoken" TIDAK terekam verbatim — JANGAN dikarang (di replika deskripsi ditandai "[description not captured verbatim]"; lihat §12).
- Label bracketed (verbatim): "[ NEW & FEATURED ]" — label monospace kecil; penempatan persisnya tidak terekam (di replika diletakkan di atas blok featured; lihat §12).

### 7.6 Library overlay (dibuka dari header "Library")
- Full-screen catalogue listing books, films and podcasts, masing-masing dengan kontrol play; audiobook entries carry "Play" buttons.
- Teks tombol (verbatim): "Play".
- Daftar isi katalog (judul buku/film/podcast di dalamnya) TIDAK terekam selain judul-judul buku di §7.2 — di replika katalog memakai judul buku yang terekam; entri film/podcast ditandai "[title not captured verbatim]".
- Cara menutup overlay TIDAK terekam — di replika tombol tutup memakai teks "Close" (lihat §12: teks tombol tutup adalah tambahan replika, bukan teks teramati; dicatat sebagai perbedaan di laporan verifikasi).

### 7.7 Footer
- Field email "Get Updates" (label/field email; teks tombol submit — kalau ada — TIDAK terekam; di replika hanya field email, tanpa tombol; lihat §12).
- Tautan "Library" (verbatim).
- Catatan (verbatim): "Published by Bramble & Oak Collective".
- Tautan About / Press / Contact juga ditampilkan di footer (Fase 0) — URL pastinya TIDAK terverifikasi dari tampilan homepage.
- Keyboard shortcuts (verbatim): "B" untuk bookshelf, "M" untuk multimedia, "Esc" untuk home.
- TIDAK ADA: alamat, nomor telepon, tautan sosial media, baris copyright dengan tahun — tidak ada yang terekam di footer.

### 7.8 Halaman buku (/book/<slug>)
- Contoh URL terverifikasi (Fase 0): /book/the-craft-of-patient-invention.
- Halaman buku yang dibangun di replika: "The Craft of Patient Invention", "Unspoken", "Wanderer Letters".
- Isi halaman buku (deskripsi, harga, detail lain) TIDAK TEREKAM dalam observasi — JANGAN dikarang. Di replika tiap halaman buku menampilkan judul (verbatim), cover pengganti (gradien/siluet), dan penanda "[description and price not captured verbatim]".
- Slug "/book/unspoken" dan "/book/wanderer-letters" mengikuti pola /book/<slug> dari Fase 0; hanya slug "the-craft-of-patient-invention" yang terverifikasi sebagai contoh.

### 7.9 Halaman FAQ (/faq)
- URL: /faq (Fase 0).
- Isi FAQ TIDAK TEREKAM — JANGAN dikarang. Di replika halaman hanya menampilkan judul "FAQ" dan penanda isi tidak terekam.

## 8. KOMPONEN & INTERAKSI
- Theme switcher "Theme: Morning / Noon / Night" (Morning terpilih): day-part theme switcher yang mengubah lighting/sky scene. Tampilan persis tema Noon dan Night TIDAK terekam — di replika Noon/Night adalah perkiraan (langit lebih terang / lebih gelap); lihat §12.
- Cart link "Cart (0)": tautan ke /cart; angka (0) adalah isi keranjang saat observasi (snapshot 22 Nov 2026).
- Country selector "United States (ID)": pemilih negara; opsi lain TIDAK terekam.
- 3D bookshelf listbox (21 buku): navigable 3D scene — books tilt and come forward on selection, the camera pans across the shelf (slow-panning), title marquee drifts. Di replika, bookshelf 3D diganti representasi statis/interaktif sederhana (tata letak rak + marquee judul + seleksi buku yang menampilkan cover besar diagonal) — dicatat sebagai perbedaan di laporan verifikasi.
- Title marquee: marquee judul buku berjalan di atas scene; bersifat animasi berjalan (drifts), BUKAN teks statis — jangan dibekukan.
- Book-detail dan open-book pill buttons: "+ Book details", "+ Open book" (lihat §7.3).
- Multimedia tab filter: tab "Films" / "Digital" / "Podcasts" mengubah isi grid.
- Audiobook play buttons: tombol "Play" pada entri audiobook di Library overlay.
- Email signup: field "Get Updates" di footer; TIDAK ADA pengiriman form saat observasi.
- Keyboard shortcuts: "B" untuk bookshelf, "M" untuk multimedia, "Esc" untuk home.
- State komponen: loading state — bookshelf tidak render di first paint (gradien kosong pucat, hanya marquee terlihat), muncul setelah scroll. Empty/no-data state, error state, hover state sistematis, disabled state: TIDAK terekam. Active/selected state: buku terpilih tampil cover besar diagonal; tema Morning terpilih di switcher.
- Filter/sort/search: tidak ada yang terekam selain tab filter Multimedia. Pagination/load more/infinite scroll: tidak ada yang terekam.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 11 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Bookshelf 3D slow-panning | auto | Kamera bergerak pelan menyusuri rak 21 buku | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Buku miring dan maju saat dipilih | klik | Buku yang dipilih miring dan maju ke depan; cover tampil besar dan diagonal (teramati untuk "Wanderer Letters") | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Marquee judul buku berjalan | auto | Marquee judul berjalan (drifts) di atas scene bookshelf | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Kontrol detail/open muncul saat hover buku | hover | Tombol pill "+ Book details" dan "+ Open book" muncul saat buku di-hover | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Theme switcher Morning / Noon / Night | klik | Lighting/sky scene berubah sesuai day-part yang dipilih (Morning terpilih saat observasi) | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Bookshelf muncul setelah scroll | scroll | Di first paint hanya gradien kosong pucat + marquee yang terlihat; bookshelf 3D muncul setelah scroll | tidak tercatat | Terverifikasi (sumber: riset) |
| 7 | Tab Multimedia mengubah isi grid | klik | Grid berubah mengikuti tab "Films" / "Digital" / "Podcasts" yang dipilih | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Library overlay dibuka dari header | klik | Overlay fullscreen berisi katalog buku, film, dan podcast muncul saat "Library" diklik | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Klik spine buku menggeser rak dan mengganti latar | klik | Klik punggung "The Quiet Ledger Almanac" menggeser seluruh rak ke kiri, opsi terpilih menjadi 13 dari 21, label bawah menjadi "THE QUIET LEDGER ALMANAC", latar halaman berubah dari hijau zaitun gelap menjadi navy/emas gelap; strip judul bergerak bersama rak | tidak tercatat | Terverifikasi (observasi live batch 12, 23 Nov 2026) |
| 10 | Tidak ada preloader | load | Hero langsung tampil; tidak ada teks preloader atau spinner yang teramati | tidak tercatat | Terverifikasi (observasi live batch 12, 23 Nov 2026) |
| 11 | Bookshelf bergeser pergi saat scroll (tidak pinned) | scroll | Rak buku bergeser pergi secara normal saat scroll; section "Multimedia" muncul di bawahnya | tidak tercatat | Terverifikasi (observasi live batch 12, 23 Nov 2026) |
| 12 | Durasi dan easing slow-panning bookshelf | auto | Kecepatan sapuan kamera tidak diukur; hanya "slow-panning" yang tercatat; observasi batch 12 gagal memperoleh data gerakan kontinu (pengukuran piksel gagal 2×) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi satu sapuan kamera dan easing-nya |
| 13 | Durasi dan easing marquee judul | auto | Kecepatan marquee tidak diukur; hanya "drifts" yang tercatat; observasi batch 12 menemukan strip judul di posisi identik selisih menit, pengukuran piksel gagal 2× | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: rekam strip judul beberapa detik / ukur perubahan piksel kontinu untuk memastikan ada atau tidaknya marquee (lihat konflik §12) |
| 14 | Perilaku header saat scroll | scroll | Apakah header fixed, menyusut, atau hilang saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan catat perilaku header |
| 15 | Tampilan dan transisi tema Noon dan Night | klik | Tampilan persis tema Noon dan Night tidak terekam; hanya Morning yang teramati; observasi batch 12: tombol "Morning" ada di data halaman tapi tidak terlihat di screenshot, klik mengembalikan "not_visible", tidak ada perubahan tema yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tampilkan kontrol tema, klik Morning / Noon / Night, catat langit/lighting dan transisinya |
| 16 | Animasi buka/tutup Library overlay | klik | Transisi masuk/keluar overlay dan teks tombol tutup tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dan tutup overlay, catat transisi dan kontrol tutupnya |
| 17 | Hover state sistematis (tombol pill, tab, tautan) | hover | Hover state elemen selain buku tidak diverifikasi sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tombol/tab/tautan dan catat perubahannya |
| 18 | Video "Unspoken" di section Multimedia | klik | Elemen video "Unspoken" terdaftar sebagai disabled di data halaman; tidak diputar/diklik di sesi batch 12; tidak ada teks "Unable to play media." yang terlihat di layar | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik/putar video "Unspoken", catat apakah memutar, kontrolnya, dan teks error bila ada |
| 19 | Counter/angka berdetak | auto | Tidak ada counter atau angka berdetak yang teramati di sesi batch 12 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati halaman beberapa detik dan catat bila ada angka yang berubah |
## 9. ALUR (jika ada)
- Navigasi: klik "Library" (header) → Library overlay fullscreen; klik buku di bookshelf → cover besar diagonal + tombol "+ Book details" / "+ Open book"; klik "+ Book details" atau "VIEW DETAILS [+]" → halaman buku /book/<slug>; klik "Cart (0)" → /cart (checkout, tidak diamati isinya); klik tab Multimedia → grid berubah (Films/Digital/Podcasts).
- Keyboard: "B" → bookshelf; "M" → multimedia; "Esc" → home.
- TIDAK ADA alur form/keranjang/checkout yang teramati langkah demi langkah; TIDAK ADA transaksi yang diselesaikan; TIDAK ADA form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (observasi live 22 Nov 2026; ukuran viewport tidak terekam). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (SiteInspire capture yang dirujuk di research adalah tampilan desktop; tidak ada capture mobile yang dicatat untuk situs ini.)
- Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati (yang ada hanya render lambat bookshelf — lihat §7.2).
- Tidak ada headline hero berupa kalimat, sub-teks, atau tombol CTA di hero selain kontrol buku ("+ Book details", "+ Open book", strip "OPEN BOOK [+] VIEW DETAILS [+]").
- Tidak ada form selain field email "Get Updates" di footer (tidak ada form kontak, kotak pencarian, form login).
- Tidak ada popup, modal (selain Library overlay dan book detail overlay yang memang bagian situs), atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter selain field "Get Updates"; tidak ada akun/login; tidak ada harga yang terekam; tidak ada pagination, "load more", atau infinite scroll yang terekam.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (yang ada adalah theme switcher day-part Morning/Noon/Night — lihat §8).
- Tidak ada peta, embed sosial, atau video yang jelas teramati di homepage menurut Fase 0 (lihat konflik di §12 — research Fase 1 mencatat film dokumenter dan podcast di section Multimedia dan Library overlay).
- Tidak ada alamat, nomor telepon, atau tautan sosial media yang terekam di footer.

## 12. YANG BELUM PASTI
- Judul halaman (title tag) — tidak terekam; JANGAN dikarang.
- 16 dari 21 judul buku di bookshelf — tidak terekam; JANGAN dikarang.
- Teks marquee persis (selain judul-judul di §7.2) — tidak terekam.
- Harga buku — TIDAK ADA harga yang terekam verbatim dalam observasi ini. Fase 0 menyebut harga sebagai elemen dinamis, tapi tidak ada satu pun harga yang tercatat. Semua harga di replika ditandai tidak terekam; JANGAN dikarang.
- Deskripsi "Unspoken" (featured detail) — tidak terekam verbatim.
- Judul film dokumenter, jumlah kartu Multimedia, dan isi kartu Digital/Podcasts — tidak terekam.
- Isi halaman buku (deskripsi, harga, detail) dan isi FAQ — tidak terekam.
- Isi katalog Library overlay (judul film/podcast, entri audiobook mana saja) — tidak terekam selain judul buku §7.2.
- Penempatan persis label "[ NEW & FEATURED ]" dan "[ ALL BOOKS ]" — tidak terekam; penempatan di replika mengikuti arti labelnya.
- Tab Multimedia mana yang aktif secara default — tidak terekam.
- Tampilan persis tema Noon dan Night — tidak terekam; replika memakai perkiraan.
- Perilaku "+ Open book" (reader di halaman yang sama vs halaman buku) — tidak terekam.
- Teks tombol tutup Library overlay — tidak terekam; replika memakai "Close" (tambahan replika, dicatat sebagai perbedaan).
- Teks tombol submit field "Get Updates" (kalau ada) — tidak terekam; replika tidak memakai tombol.
- URL About / Press / Contact di footer — tidak terverifikasi dari tampilan homepage.
- Slug /book/unspoken dan /book/wanderer-letters — mengikuti pola /book/<slug>; hanya /book/the-craft-of-patient-invention yang terverifikasi sebagai contoh.
- Perilaku header saat scroll; lebar maksimum container; padding sisi; jarak antar-section; radius sudut dan bayangan elemen selain tombol pill; berat font serif persis — tidak terekam.
- Layout tablet/mobile — belum terverifikasi.
- KONFLIK ANTAR SUMBER (perlu dicek ulang di situs asli): (1) Fase 0 menulis "Tanpa video, audio, peta, 3D atau embed sosial yang jelas teramati di homepage" dan "tanpa toggle multi-bahasa atau gelap/terang" — sementara research Fase 1 mencatat bookshelf 3D interaktif, section Multimedia (film, digital, podcast), Library overlay dengan kontrol play, dan theme switcher "Theme: Morning / Noon / Night". Spesifikasi ini mengikuti research Fase 1 yang detail; baris Fase 0 itu dicatat sebagai ringkasan pass cepat yang tidak lengkap. (2) Fase 0 menulis theme switcher sebagai bukan toggle gelap/terang — benar secara harfiah (ini switcher day-part Morning/Noon/Night, bukan toggle gelap/terang); bukan konflik, hanya klarifikasi.
- KONFLIK DENGAN CATATAN GODLY 21 (~/workspace/replika-website/godly/21-bramble-oak/): (1) Catatan Godly merekam theme switcher dengan "Noon (aktif)" — research SiteInspire merekam "Morning selected". Spesifikasi ini mengikuti SiteInspire (Morning terpilih). (2) Catatan Godly merekam label keranjang "[ CART 0 ]" — research SiteInspire merekam "Cart (0)". Spesifikasi ini mengikuti SiteInspire. (3) Catatan Godly menyatakan path halaman buku "TIDAK TAMPIL" di homepage — Fase 0 SiteInspire merekam pola /book/<slug> dengan contoh /book/the-craft-of-patient-invention. Spesifikasi ini mengikuti Fase 0 SiteInspire. (4) Catatan Godly membangun halaman buku untuk "The Craft of Patient Invention" sebagai buku terpilih saat observasi — research SiteInspire mencatat buku depan di capture adalah judul itu, tetapi seleksi live yang teramati adalah "Wanderer Letters". Spesifikasi ini mengikuti SiteInspire (keduanya dibangun sebagai halaman buku). (5) Catatan Godly merekam footer "Terms | FAQ | Cookies" — research SiteInspire merekam footer "Get Updates", tautan "Library", dan "Published by Bramble & Oak Collective"; /faq dicatat Fase 0 sebagai halaman, bukan sebagai teks footer di research. Spesifikasi ini mengikuti sumber SiteInspire. (6) Catatan Godly menyebut endpoint /llms.txt, /catalog.json, /.well-known/ucp — TIDAK ADA di sumber SiteInspire; tidak dicatat di spesifikasi ini.
- KONFLIK — MARQUEE DAN GERAKAN KONTINU (revisi 23 Nov 2026, observasi live batch 12): research Fase 1 mencatat marquee judul berjalan (drifts) dan kamera slow-panning; observasi batch 12 menemukan strip judul di posisi identik selisih menit dan pengukuran piksel gagal 2× (image_validation, lalu timeout), jadi tidak ada gerakan kontinu yang teramati di sesi itu — ini BUKAN bukti ketiadaan; perlu observasi ulang dengan pengukuran piksel yang berhasil sebelum mengubah klaim marquee/slow-panning.
- TEMA (revisi 23 Nov 2026, batch 12): tombol "Morning" ada di data halaman tapi tidak terlihat di screenshot; percobaan klik mengembalikan "not_visible" dan tidak ada perubahan tema yang teramati di sesi itu — kontrol tema dan transisi Noon/Night tetap belum teramati.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: harga dan cart adalah satu-satunya elemen dinamis menurut Fase 0 — di replika, bangun dengan data yang teramati saat observasi ("Cart (0)", tanpa harga terekam) dan catat di laporan verifikasi bahwa nilainya adalah snapshot 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: cover buku dan gambar film tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (gradien/siluet sesuai deskripsi warna) dan mencatatnya sebagai perbedaan di laporan verifikasi.
