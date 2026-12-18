# SPESIFIKASI REPLIKA — Threadline Studio (Designer editor, capture ScreenShelf)
# URL live: https://threadlinestudio.example
# ScreenShelf: https://threadlinestudio.example
# JENIS SITUS: SaaS / web app — editor visual website builder (Threadline Studio Designer),
# SATU LAYAR capture desktop dari dalam editor, menampilkan situs portfolio yang
# sedang dibangun (bukan homepage marketing threadlinestudio.example — lihat section 12, konflik sumber)
# Tanggal observasi: Fase 1 (Scout): 22 Nov 2026 (text/DOM fetch live homepage).
# Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture ScreenShelf).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0,
# bukan nilai dari stylesheet Threadline Studio. Tidak ada hex atau nama font yang dipublikasikan
# Threadline Studio sendiri — catatan Scout menegaskan hal itu ("no hex codes or font names are
# published by Threadline Studio itself on its site"). Tidak ada nilai third-party reported yang
# dipakai di sini.
# Sumber: ~/workspace/handoff-scout-98-sites/screenshelf/03-threadline-studio/prompt.md (catatan Fase 1 Scout)
# dan ~/workspace/replika-website-scout/screenshelf-fase-0-batch1-2026-11-22.md (Fase 0, section 3).
# PENTING: build mengikuti FASE 0 (capture visual editor Designer). Isi catatan Scout
# tentang homepage marketing threadlinestudio.example ("Build for what's next", dst.) TIDAK
# dibangun pada pass ini — itu layar yang berbeda; konfliknya dicatat di section 12.
# Chrome ScreenShelf (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian dari
# layar yang di-capture dan TIDAK dibangun.

---

## 1. IDENTITAS
- Nama situs: Threadline Studio — editor Designer (layar yang di-capture: editor Designer dengan daftar video-tutorial, menampilkan situs portfolio yang sedang dibangun).
- URL live: https://threadlinestudio.example
- ScreenShelf: https://threadlinestudio.example
- JENIS SITUS: SaaS / web app — editor visual website builder (Threadline Studio Designer). Bukan landing page marketing: yang direplikasi adalah SATU LAYAR di dalam aplikasi editor, bukan homepage publik threadlinestudio.example.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Scout): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: catatan Fase 1 Scout ditulis dari text/DOM fetch live homepage threadlinestudio.example (bukan screenshot visual, bukan editor Designer); Fase 0 dari pembukaan halaman ScreenShelf di browser dan pembacaan capture layar editor Designer.

## 2. PETA SITUS
- Arsitektur: SATU LAYAR (single screen capture) dari aplikasi Threadline Studio Designer. Bukan satu halaman marketing dan bukan multi-page yang dinavigasi pada pass ini: yang dibangun adalah tampilan editor pada satu momen — top bar editor, panel kiri Video Tutorials, kanvas tengah berisi situs portfolio yang sedang dibangun, panel kanan Style, dan pop-up video tutorial yang terbuka di atas kanvas.
- Halaman yang dibangun: hanya layar ini. Situs portfolio di dalam kanvas ("VERSUS") adalah konten yang sedang diedit di dalam editor, bukan halaman terpisah yang dibangun sendiri — ia tampil sebagai kanvas di dalam editor.
- Halaman di balik login/paywall: Threadline Studio Designer sendiri adalah aplikasi yang memerlukan akun/login — isi di balik login tidak dimasuki; yang direplikasi hanya tampilan layar yang tertangkap di ScreenShelf. Situs portfolio "VERSUS" di kanvas adalah situs contoh di dalam editor, bukan situs live yang diverifikasi terpisah.
- Sifat konten: konten editor STATIS pada momen capture (daftar tutorial, panel, kanvas portfolio) dengan satu elemen video (pop-up video tutorial yang sedang terbuka — judulnya terpotong, lihat section 7). Tidak ada harga live, stok, atau feed dinamis yang teramati di layar ini. Tidak ada video yang diputar sebagai media halaman (pop-up video adalah UI pemutar tutorial di dalam editor). Bahasa: Inggris saja seperti yang teramati ("English" di top bar). Tema: editor gelap (charcoal/hitam gelap) — tidak ditemukan toggle terang/gelap di layar ini.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet)
- Editor chrome: charcoal / hitam gelap — perkiraan visual #1e1e1e–#2b2b2b untuk panel dan top bar; latar panel kiri/kanan sedikit lebih gelap dari kanvas editor.
- Teks UI editor: putih/abu terang di atas charcoal — perkiraan visual #e8e8e8 (teks utama), #9a9a9a (teks sekunder/label).
- Aksen: teal/hijau — perkiraan visual #2bb673–#3ecf8e, dipakai hemat sebagai aksen editor (Fase 0: "aksen teal/hijau"). Pemakaian persis aksen di tiap elemen TIDAK tercatat rinci — lihat section 12.
- Kanvas portfolio (situs yang sedang dibangun): foto interior gelap dengan huruf "A" besar; area kanvas gelap dengan teks putih.
- Thumbnail portfolio di bawah kanvas: berwarna (ilustrasi, foto makanan, ilustrasi gurita/robot teal) — warna persis tiap thumbnail TIDAK tercatat; replika memakai stand-in (lihat section 7 dan laporan verifikasi).
- Pop-up video: latar gelap dengan teks putih; judul video terpotong ("Threadline Stu…").
- Tidak ada warna lain yang tercatat. Tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh UI editor dan di situs portfolio di kanvas. Nama font TIDAK dipublikasikan Threadline Studio dan TIDAK tercatat di kedua sumber — jangan karang nama font; replika memakai sans-serif sistem sebagai pengganti terdekat.
- Berat font: teks UI editor regular; judul tutorial/section di panel kiri regular dengan hierarki ukuran; headline kanvas "We build beautiful web and mobile apps." besar, berat medium-tebal seperti teramati (berat persis TIDAK tercatat — jangan dibuat extra-bold; lihat section 12).
- Huruf besar/kecil: nav kanvas "VERSUS", "PORTFOLIO", "ABOUT", "CONTACT" huruf kapital semua; tombol kanvas "GET A QUOTE" huruf kapital semua; label panel kanan "None Selected", "Style", "Settings", "Interactions" seperti tercatat.
- Ukuran relatif: headline kanvas paling besar di layar; teks daftar tutorial kecil; label panel kanan kecil.
- Radius sudut: panel editor bersudut tajam/kecil; tombol "GET A QUOTE" outline dengan sudut membulat kecil (radius persis tidak tercatat). Bayangan: pop-up video memiliki bayangan/overlay di atas kanvas (detail tidak tercatat). Divider: garis pemisah tipis antar item daftar tutorial dan antar panel.

## 5. LAYOUT UMUM
- Layout editor tiga kolom di dalam satu viewport desktop landscape (1440×900 pada pass ini):
  - Top bar editor penuh lebar di atas.
  - Panel kiri (daftar Video Tutorials) — kolom sempit, latar charcoal gelap.
  - Kanvas tengah — area terbesar, menampilkan situs portfolio yang sedang dibangun (foto interior gelap dengan huruf "A" besar, nav portfolio, headline, tombol, section "Work" dengan thumbnail).
  - Panel kanan (Style/Settings/Interactions) — kolom sempit, latar charcoal gelap.
  - Pop-up video tutorial melayang di atas kanvas tengah (menutupi sebagian thumbnail "Work" di bawah).
- Full-bleed editor: tidak ada container bermargin — panel-panel menempel ke tepi viewport.
- Jarak antar-section: daftar tutorial memakai baris rapat dengan pemisah grup (Intro, Web Structure, Element Basics, Advanced Elements, Styling Basics, Layout, Responsive Design).
- Tidak ada footer di layar ini. Tidak ada sidebar lain.

## 6. URUTAN SECTION PER HALAMAN
Layar editor, atas ke bawah / kiri ke kanan:
1. Top bar editor ("English", "Home", "1064 PX", "Designing", "Share", "Publish")
2. Panel kiri — "Video Tutorials" (grup Intro → Web Structure → Element Basics → Advanced Elements → Styling Basics → Layout → Responsive Design; daftar berlanjut di bawah viewport)
3. Kanvas tengah — situs portfolio "VERSUS":
   a. Nav portfolio: "VERSUS", "PORTFOLIO", "ABOUT", "CONTACT"
   b. Hero: foto interior gelap dengan huruf "A" besar + headline "We build beautiful web and mobile apps." + tombol outline "GET A QUOTE"
   c. Section "Work" dengan thumbnail portfolio (sebagian tertutup pop-up video, terpotong di bawah)
4. Pop-up video tutorial (melayang di atas kanvas, di atas area "Work")
5. Panel kanan — "None Selected" + tab "Style" / "Settings" / "Interactions" + "Style selector" + "None" + pesan "Make a selection / Select an element on the canvas to activate this panel"

## 7. PER SECTION
### 7.1 Top bar editor
- Teks (verbatim, urutan seperti tercatat di Fase 0): "English", "Home", "1064 PX", "Designing", "Share", "Publish".
- "1064 PX" adalah lebar kanvas yang ditampilkan di top bar editor (snapshot saat observasi, 22 Nov 2026).
- Posisi persis tiap label di dalam top bar (kiri/tengah/kanan) TIDAK tercatat rinci — lihat section 12. Di replika, "English" dan "Home" di kiri, "1064 PX" dan "Designing" di tengah, "Share" dan "Publish" di kanan, mengikuti konvensi top bar editor seperti teramati.
- Tidak ada: logo Threadline Studio yang teksnya tercatat, kolom pencarian, ikon keranjang/akun di top bar ini (tidak tercatat — jangan ditambah).

### 7.2 Panel kiri — Video Tutorials
- Heading panel (verbatim): "Video Tutorials".
- Daftar lengkap seperti tercatat di Fase 0, grup demi grup, urutan TIDAK diubah:
  - Grup "Intro": "Intro to HTML & CSS (3:38)", "Intro to Designer (2:55)".
  - Item sebelum grup pertama (verbatim): "Intro" — posisinya tercatat di atas "Intro to HTML & CSS (3:38)"; apakah "Intro" adalah grup atau item TIDAK tercatat — lihat section 12. Di replika ditampilkan sebagai baris seperti tercatat.
  - Grup "Web Structure": "The Box Model (1:55)", "Elements Hierarchy (3:58)", "Navigator (2:46)".
  - Grup "Element Basics": "Element Panel (1:50)", "Section (4:15)", "Container (2:45)", "Columns (2:22)", "Div Block (3:38)".
  - Grup "Advanced Elements": "Forms Fundamentals (12:16)", "Navbar (9:38)", "Slider (6:48)", "Components (6:09)".
  - Grup "Styling Basics": "Intro to Style Panel (2:49)", "HTML Tags (8:42)", "Classes (14:56)", "States (2:48)".
  - Grup "Layout": "Spacing (6:28)", "Display Settings (9:50)", "Intro to Flexbox (9:00)", "Grid (21:17)", "Position (16:51)".
  - Grup "Responsive Design" — item di bawah grup ini berada di luar tampilan (lihat 7.2, catatan bawah).
- Semua durasi disalin verbatim termasuk format "(3:38)", "(12:16)", "(21:17)" — jangan diubah, jangan dilengkapi, jangan dibulatkan.
- Daftar berlanjut di bawah "Responsive Design" di luar tampilan (Fase 0, poin (d)) — item-item itu TIDAK tercatat dan TIDAK dibangun; panel kiri di replika berakhir di "Responsive Design" seperti di capture.
- Perilaku daftar (klik memutar video? accordion? scroll?) TIDAK tercatat rinci — di replika daftar ditampilkan statis; satu-satunya interaksi yang dibangun adalah pop-up video yang sudah terbuka (lihat 7.4), bukan pemutar yang berfungsi.

### 7.3 Kanvas tengah — situs portfolio "VERSUS"
- Nav portfolio di dalam kanvas (verbatim): "VERSUS", "PORTFOLIO", "ABOUT", "CONTACT".
- Hero kanvas: foto interior gelap dengan huruf "A" besar sebagai visual utama. Foto berhak cipta — replika memakai pengganti (gradien gelap + huruf "A" besar) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Headline hero (verbatim, besar): "We build beautiful web and mobile apps."
- Tombol di hero (verbatim): "GET A QUOTE" — tombol outline (garis tepi, latar transparan/gelap). Tidak ada tombol lain yang tercatat di hero.
- Section "Work" (verbatim): heading "Work" di bawah hero, dengan thumbnail portfolio di bawahnya. Thumbnail yang tercatat (deskripsi Fase 0): termasuk ilustrasi, foto makanan, dan ilustrasi gurita/robot teal. Judul/caption tiap thumbnail TIDAK tercatat — jangan dikarang; thumbnail di replika adalah stand-in tanpa teks tambahan.
- Thumbnail "Work" bawah sebagian tertutup pop-up video dan terpotong di bawah viewport (Fase 0, poin (d)) — replika meniru keadaan itu: thumbnail bawah terpotong di tepi bawah kanvas, dan pop-up video menutupi sebagian area "Work".

### 7.4 Pop-up video tutorial
- Pop-up video melayang di atas kanvas tengah, di atas area "Work".
- Teks di pop-up (verbatim seperti tercatat, termasuk pemotongan): "HTML and CSS for beginners - Threadline Stu…", "INTRO TO / HTML & CSS", "INTRO".
- Truncation "Threadline Stu…" dipertahankan apa adanya — jangan dilengkapi menjadi "Threadline Studio".
- "INTRO TO / HTML & CSS" tampil sebagai dua baris ("INTRO TO" / "HTML & CSS") seperti tercatat; "INTRO" sebagai label terpisah.
- Isi video, durasi video, kontrol pemutar (play/pause/progress), dan tombol tutup pop-up TIDAK tercatat — jangan ditambah; pop-up di replika adalah panel statis dengan teks tercatat.
- Video mana yang sedang diputar (apakah "Intro to HTML & CSS (3:38)") TIDAK tercatat eksplisit — jangan diasumsikan di luar teks pop-up itu sendiri.

### 7.5 Panel kanan — Style
- Status (verbatim): "None Selected".
- Tab (verbatim): "Style", "Settings", "Interactions".
- "Style selector" (verbatim) dengan nilai (verbatim): "None".
- Pesan panel (verbatim, dua baris): "Make a selection" / "Select an element on the canvas to activate this panel".
- Panel ini dalam keadaan kosong/nonaktif (tidak ada elemen yang dipilih di kanvas) — itulah keadaan yang direplikasi; jangan membangun isi panel Style yang terisi.
- Kontrol lain di panel kanan TIDAK tercatat — jangan ditambah.

## 8. KOMPONEN & INTERAKSI
- Top bar editor: label statis seperti tercatat; tombol "Share" dan "Publish" tampil sebagai teks/tombol di top bar — perilaku kliknya (membuka dialog/menu?) TIDAK tercatat; di replika keduanya non-fungsional (tidak membuka apa pun).
- Daftar Video Tutorials: daftar statis dengan grup + durasi; perilaku klik TIDAK terverifikasi — jangan dibuat accordion, jangan dibuat memutar video.
- Pop-up video: sudah dalam keadaan terbuka di atas kanvas; bukan interaksi yang dipicu di replika — tampil sebagai panel melayang statis. Jangan menambahkan kontrol pemutar yang berfungsi.
- Panel kanan: keadaan "None Selected" — panel nonaktif dengan pesan instruksi; tidak ada interaksi yang berfungsi.
- Kanvas portfolio: situs di dalam kanvas ditampilkan statis; nav "PORTFOLIO / ABOUT / CONTACT" dan tombol "GET A QUOTE" TIDAK tercatat perilakunya di dalam editor (klik elemen di kanvas akan memilihnya di editor — perilaku itu tidak diamati dan tidak direplikasi).
- Lebar kanvas "1064 PX": nilai tampilan di top bar; bukan kontrol yang berfungsi di replika.
- Animasi: tidak ada animasi transien yang tercatat di layar ini; tidak ada teks scramble/glitch; tidak ada angka yang menghitung naik.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 11 gerakan/elemen.
Klaim Scout yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis ScreenShelf (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Audience tabs crossfade | klik | Tab audiens mengganti konten showcase dengan crossfade halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 2 | Stat numbers count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 3 | Customer story carousel auto-advance | auto | Carousel cerita pelanggan maju otomatis dengan panah dan dots | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 4 | Capability blocks reveal naik | scroll | Blok kapabilitas muncul dengan gerakan naik halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 5 | Logo wall drift pelan | auto | Deretan logo bergerak pelan (drift) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 6 | MotionKit micro-interactions pada screenshot produk | scroll | Screenshot produk merespons scroll dengan micro-interaction | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 7 | Sticky navigation | scroll | Navigasi menempel saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Scout / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 10 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
| 11 | Video pop-up "HTML and CSS for beginners" terputar | auto | Pop-up video tampil statis di atas kanvas; video tidak teramati terputar di capture | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video pop-up dan amati playback-nya |
- State komponen: satu-satunya state yang teramati adalah panel kanan kosong ("None Selected") dan pop-up video terbuka. State hover/aktif/loading/error sistematis TIDAK tercatat.
- Filter/sort/search, pagination, "load more", infinite scroll: tidak ada yang tercatat di layar ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini.
- Satu-satunya alur yang tersirat: pengguna membuka daftar Video Tutorials → sebuah video tutorial terbuka sebagai pop-up di atas kanvas. Langkah pemicu (item mana yang diklik untuk membuka pop-up ini) TIDAK tercatat — jangan diasumsikan.
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture ScreenShelf, viewport replika 1440×900 pada pass ini).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Editor Threadline Studio Designer adalah aplikasi desktop; tampilan di layar kecil tidak diamati.
- Lebar kanvas yang tampil di capture adalah "1064 PX" (snapshot 22 Nov 2026), bukan lebar viewport penuh.

## 11. YANG TIDAK ADA
- Tidak ada homepage marketing threadlinestudio.example di layar ini (tidak ada hero "Build for what's next", tidak ada logo wall, tidak ada customer proof, tidak ada pricing) — semua itu ada di catatan Scout tentang live homepage, BUKAN di capture Fase 0; sengaja tidak dibangun (lihat section 12).
- Tidak ada tombol CTA biru, tidak ada form, tidak ada kolom pencarian, tidak ada keranjang/checkout di layar ini.
- Tidak ada popup lain selain pop-up video tutorial; tidak ada banner cookie, newsletter, atau modal lain yang teramati.
- Tidak ada footer di layar ini.
- Tidak ada pemutar video yang berfungsi (pop-up hanya menampilkan teks judul), tidak ada audio, peta, atau 3D.
- Tidak ada toggle terang/gelap, tidak ada pengalih bahasa selain label "English" di top bar.
- Chrome ScreenShelf (tombol Save/Copy, "See similar", rail layar serupa) TIDAK dibangun — bukan bagian dari layar yang di-capture.
- Catatan format lama Scout (bagian "IMPROVEMENT RECOMMENDATIONS" dan "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH pricing strip, menduplikasi/mengubah konten, dan "memperbaiki" masalah audit homepage — itu instruksi format audit lama untuk homepage, BUKAN situs yang di-capture. Aturan Lead melarang menambah/mengubah: replika TIDAK menambahkan apa pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Scout ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Scout mendeskripsikan LIVE HOMEPAGE threadlinestudio.example — hero "Build for what's next", audience showcase, customer proof (Draftly "$4M+", Brightfield "$200M", Pocketsize "2x", Nordline "#1", Keystone Labs "3.5 weeks", Commonhouse "40%", Marketplace Brand Innovation Lab "49.5%"), logo wall (PayPoint Co, Brightfield, workboard.example, Soundwell, TalkHall, Boxwell, Hireroom, Passline, Ember Fitness, Marketplace Co, Threadboard, Chatterhall, paydesk.example, Ideaworks, The Metro Ledger, SignWell Co), "Introducing Source, by Threadline Studio", "300,000+ brands move the needle with Threadline Studio" — SEMENTARA Fase 0 (browser, capture ScreenShelf) menunjukkan EDITOR DESIGNER dengan daftar Video Tutorials dan situs portfolio "VERSUS" di kanvas. Kedua sumber mendeskripsikan LAYAR YANG BERBEDA dari produk yang sama. Build pada pass ini mengikuti FASE 0 (capture visual), sesuai instruksi tugas. Isi homepage Scout TIDAK dibangun di sini; bila homepage juga harus direplikasi, itu pekerjaan terpisah dengan observasi sendiri.
- Posisi persis tiap label top bar ("English", "Home", "1064 PX", "Designing", "Share", "Publish") di dalam top bar — Fase 0 mencatat teks dan urutannya, bukan posisi kiri/tengah/kanan tiap label. Penempatan di replika (kiri/tengah/kanan) adalah pendekatan mengikuti konvensi top bar editor.
- Apakah "Intro" adalah nama grup atau item pertama di panel kiri — tidak tercatat eksplisit; ditampilkan sebagai baris seperti tercatat.
- Item daftar Video Tutorials di bawah "Responsive Design" — berada di luar tampilan; isi dan jumlahnya TIDAK tercatat.
- Pemakaian persis aksen teal/hijau di tiap elemen editor — Fase 0 hanya mencatat "aksen teal/hijau" secara umum; elemen mana yang beraksen TIDAK tercatat rinci.
- Berat font persis headline kanvas dan teks UI editor — tidak tercatat; jangan dibuat extra-bold.
- Foto interior gelap dengan huruf "A" besar: foto berhak cipta, tidak bisa disalin mentah — replika memakai pengganti gradien + huruf "A"; detail foto asli (ruangan apa, sudut, pencahayaan) TIDAK tercatat lebih rinci dari deskripsi Fase 0.
- Judul/caption tiap thumbnail "Work" dan jumlah persis thumbnail — tidak tercatat; hanya jenisnya (ilustrasi, foto makanan, ilustrasi gurita/robot teal) yang tercatat. Thumbnail bawah terpotong di bawah viewport, jadi jumlah totalnya tidak bisa dihitung dari capture.
- Isi video di pop-up, durasi, kontrol pemutar, tombol tutup, dan item tutorial mana yang memicunya — TIDAK tercatat.
- Perilaku klik "Share" / "Publish", perilaku klik item tutorial, dan perilaku klik elemen kanvas di dalam editor — TIDAK tercatat.
- Semua nilai hex: PERKIRAAN VISUAL dari capture Fase 0, bukan dari stylesheet Threadline Studio; nama font tidak dipublikasikan Threadline Studio dan tidak tercatat.
- Judul halaman (title tag) layar editor — tidak tercatat di kedua sumber.
- Perilaku header saat scroll, loader/preloader editor — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi.
- Konten di balik login (akun Threadline Studio Designer) — tidak dimasuki, tidak dibangun; hanya tampilan layar capture yang direplikasi.
- Nilai yang tampil di capture ("1064 PX", semua durasi tutorial) adalah SNAPSHOT saat observasi 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta: foto hero kanvas dan thumbnail portfolio tidak bisa disalin mentah — replika memakai stand-in, dicatat sebagai perbedaan di laporan verifikasi.
