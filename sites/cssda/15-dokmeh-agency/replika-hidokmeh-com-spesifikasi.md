# SPESIFIKASI REPLIKA — Camber Design Systems
# URL: https://camberdesignsystems.example
# JENIS SITUS: Company profile / landing page + portfolio (agensi web design pemenang penghargaan, Kestovia)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: cssda-research-2-2026-11-22.md bagian "5. Camber Design Systems" (observasi live Fase 1, 22 Nov 2026)
#         + cssda-fase-0-batch2-2026-11-22.md bagian 15 (Fase 0)

---

## 1. IDENTITAS
- Nama situs: Camber Design Systems (camberdesignsystems.example)
- URL: https://camberdesignsystems.example
- JENIS SITUS: Company profile / landing page + portfolio — agensi web design pemenang penghargaan (Kestovia), mempresentasikan agensi + galeri karya (portfolio). Bukan toko, bukan blog murni, bukan SaaS. Multi-page.
- Design Gallery detail page: https://camberdesignsystems.example
- Award: Website of the Day 7 Nov 2026; final judge score 8.10; public UI 8.27, UX 7.78, INN 8.25 (14 votes). Judges incl. Juror B 8.33, Juror C 8.33, Juror D 8.17, Juror E 8, Juror F 8, Juror G 7.77. Designer: Camber Design Systems, Eastmere. Category: Agency. Tags: Animated, Liquid, WebGL.
- Design Gallery "About": "Camber Design Systems is an award-winning web design agency in Kestovia, creating strategic digital experiences for ambitious brands worldwide."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://camberdesignsystems.example
- Halaman 2: Works — https://camberdesignsystems.example — daftar karya; dicapai dari nav header "Works" dan dari tautan "View All Cases" di homepage. Works punya halaman detail proyek, mis. /projects/northline-works/ dan /projects/brightpath/.
- Halaman 3: Studio — https://camberdesignsystems.example — dicapai dari nav header "Studio". Isi halaman TIDAK terverifikasi (lihat section 12).
- Halaman 4: Blog — https://camberdesignsystems.example — dicapai dari nav header "Blog". Isi halaman TIDAK terverifikasi (lihat section 12).
- Halaman 5: Contact us — https://camberdesignsystems.example — dicapai dari nav header "Contact us". Isi halaman TIDAK terverifikasi (lihat section 12).
- Halaman detail proyek (contoh terverifikasi URL-nya saja): /projects/northline-works/ dan /projects/brightpath/ — dicapai dari halaman Works. Isi studi kasus individual TIDAK terverifikasi (lihat section 12).
- Hierarki: homepage halaman primer; Works halaman sekunder; Studio / Blog / Contact halaman tersier; halaman detail proyek anak dari Works. Urutan replikasi: homepage, lalu Works (/projects/), lalu satu halaman detail proyek.
- Nav header (teks + URL terverifikasi): Home /, Works /projects/, Studio /studio/, Blog /blog/, Contact us /contact/.
- Footer mengulang halaman yang sama (Home, Works, Studio, Blog, Contact us) plus daftar Services (Web Design, Web Development, Brand Identity, Motion Design, E-Commerce, SEO, AI Solutions) dan tautan sosial (Photogram, X, ProLink, Portfolio Hub, ShotBoard, Web Awards Gallery).
- Sifat konten: sebagian besar portfolio STATIS; homepage mencakup media bergaya video di area hero/proyek. Tanpa harga, feed, peta, atau audio — NAMUN situs ini MEMAKAI 3D (scene 3D pinned di homepage, logo chevron emas sebagai objek 3D; terverifikasi 23 Nov 2026, batch 24). Bahasa: Inggris saja; ada versi Persian yang disebut di menu (lihat §7.6) — URL dan isinya tidak terverifikasi. Tema terang (cream/kuning), tanpa toggle gelap/terang. Tanpa login/paywall.

## 3. PALET WARNA (perkiraan visual)
- Latar loading screen: kuning/emas terang solid ~#FFD400–#FFC700 (perkiraan)
- Latar halaman: sebagian besar putih ~#FFFFFF
- Teks utama: hitam ~#111111–#000000 (perkiraan)
- Aksen kuning/emas (header pill): kuning terang ~#FFD400 (perkiraan) — dipakai pada: loading screen, pill header
- Tombol "Menu": hitam/gelap ~#111111 (perkiraan)
- Tab vertikal "W. Honors": hitam ~#111111 (perkiraan)
- Foto yang tampil: gandum/rumput emas ~#D9A441–#C98F2E (perkiraan) dengan langit biru-abu pucat ~#A8B8C8 (perkiraan)
- Design Gallery capture (dilabeli sebagai itu) menunjukkan hero yang dimaksud: gandum emas di bawah langit biru dengan tipe putih, dan capture kedua laut malam dengan aurora hijau dan laptop.

## 4. TIPOGRAFI
- Display: grotesque sans sangat besar, berat, hitam — dipakai untuk heading "More Than +350 Projects in 15 years".
- Label: sans mono-style kecil, spasi (letterspaced), uppercase — dipakai untuk label "SELECTED WORKS".
- Logo: wordmark hitam bold ("Camber Design Systems").
- Body copy di DOM: sans regular.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque sans berat + mono-style sans kecil yang mirip.
- Radius sudut: pill (header berbentuk pill; tombol "Menu" membulat mengikuti pill). Tidak ada sudut tajam yang teramati secara terpisah.
- Bayangan: tidak ada yang terverifikasi.
- Garis pemisah: tidak ada yang terverifikasi secara terpisah.

## 5. LAYOUT UMUM
- Halaman yang tampil sebagian besar putih; hero area kosong/putih di sesi observasi karena scene WebGL tidak tampil (lihat §7.3 dan §12).
- Header: pill kuning berisi logo Camber Design Systems dan tombol "Menu" gelap; badge Web Awards Gallery "Honorable Mention" di area header.
- Tab vertikal hitam "W. Honors" di tepi kanan halaman.
- Jarak antar-section, lebar maksimum container, dan padding sisi: TIDAK terverifikasi (halaman di bawah hero tampil sebagian besar sebagai ruang putih kosong dan reveal yang dipicu scroll tampak macet — lihat §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai teks halaman):
1. Loading screen (setiap kali halaman dimuat)
2. Header — pill kuning (logo Camber Design Systems + tombol "Menu" gelap); badge Web Awards Gallery "Honorable Mention"
3. Hero — teks "We design change-making website experiences that finally match the business behind them." + tautan "Scroll to explore"
4. Section "Why Camber Design Systems?" — kutipan CEO + blok "45+"
5. Section "SELECTED WORKS" — "More Than +350 Projects in 15 years" + tautan "View All Cases"
6. Section "Services" — "What we do?" / "Websites"
7. Footer — halaman yang sama + daftar Services + tautan sosial
Menu (overlay/panel, dalam teks halaman): Home, Works, Studio, Contact us, Blog, "Ask AI About Us", telepon, email, versi Persian, Photogram, ProLink.
Halaman Works (/projects/): daftar karya + halaman detail proyek (mis. /projects/northline-works/, /projects/brightpath/) — isi daftar karya TIDAK terverifikasi (lihat §12).
Halaman Studio / Blog / Contact us: urutan section TIDAK terverifikasi (lihat §12).

## 7. PER SECTION
### 7.1 Loading screen
- Latar: kuning/emas terang solid, satu layar penuh.
- Logo "Camber Design Systems" hitam di tengah.
- Garis progress tipis di bawah (bawah layar).
- TIDAK ADA: teks persen, teks lain, spinner, atau gambar yang terverifikasi.
- Loading screen bertahan lebih dari 10 detik di sesi observasi; area hero tetap di loading screen kuning selama itu.

### 7.2 Header (pill kuning)
- Bentuk: pill kuning berisi logo Camber Design Systems dan tombol "Menu" gelap.
- Logo: wordmark "Camber Design Systems" hitam bold.
- Tombol: "Menu" — gelap/hitam.
- Badge Web Awards Gallery "Honorable Mention" di area header.
- TIDAK ADA yang terverifikasi: menu yang terbuka penuh di header (navigasi utama ada di dalam Menu — lihat §7.6), jam live, kolom pencarian, ikon keranjang/akun, pengalih bahasa di header.

### 7.3 Hero (dalam teks halaman)
- Teks hero, verbatim: "We design change-making website experiences that finally match the business behind them."
- Tautan: "Scroll to explore" — anchor ke "#section-ceo" (terverifikasi: mengkliknya melompat ke anchor "#section-ceo").
- Visual hero yang DIMAKSUD (per Design Gallery capture, dilabeli sebagai itu): gandum emas di bawah langit biru dengan tipe putih; capture kedua: laut malam dengan aurora hijau dan laptop.
- Visual hero yang TERAMATI LIVE: scene hero WebGL (laut malam/aurora dengan laptop yang ditampilkan Design Gallery capture) TIDAK PERNAH TAMPIL — area hero tetap di loading screen kuning lebih dari 10 detik dan halaman di bawah tampil sebagian besar sebagai ruang putih kosong.
- Satu foto yang tampil live: gandum/rumput emas dengan langit biru-abu pucat (satu-satunya foto yang ter-render di sesi ini).
- Tombol: TIDAK ADA tombol CTA lain yang terverifikasi di hero.

### 7.4 Section "Why Camber Design Systems?" (dalam teks halaman)
- Judul section: "Why Camber Design Systems?"
- Kutipan dari Darian Vale, Founder, CEO — verbatim (tanda kurung siku "[Camber Design Systems]" adalah sebagaimana tercatat di berkas observasi):
  "Every project at [Camber Design Systems] should move something forward: strengthen the brand, accelerate the business, create new opportunities for growth, and even set a standard others respond to. We work with founders and brands who aren't simply looking for a better presence."
- Atribusi: Darian Vale, Founder, CEO.
- Blok "45+": angka "45+" dengan teks "Globally recognized awards (Web Awards Gallery, Design Gallery, Web Showcase)".
- CATATAN: kutipan CEO, blok "Why Camber Design Systems? / 45+" ada dalam teks halaman tapi TIDAK MUNCUL VISUAL di sesi observasi, dan reveal yang dipicu scroll tampak macet (lihat §12).

### 7.5 Section "SELECTED WORKS" (dalam teks halaman)
- Label: "SELECTED WORKS" (kecil, spasi, uppercase, mono-style).
- Heading, verbatim: "More Than +350 Projects in 15 years"
- Tautan: "View All Cases" (mengarah ke halaman Works /projects/).
- CATATAN: semua gambar works ada dalam teks halaman tapi TIDAK MUNCUL VISUAL di sesi observasi (lihat §12). Judul/nama proyek individual TIDAK terverifikasi — yang terverifikasi hanya URL halaman detail /projects/northline-works/ dan /projects/brightpath/.

### 7.6 Menu (dalam teks halaman)
- Isi menu, verbatim, berurutan sebagaimana tercatat: Home, Works, Studio, Contact us, Blog, "Ask AI About Us" (Ask Assistant A, Ask Assistant B, Ask Assistant C, Ask Assistant D, Ask Assistant E about Camber Design Systems), telepon "+00 21 0000 0000", "hello@camberdesignsystems.example", versi Persian, Photogram, ProLink.
- "Ask AI About Us" berisi lima tautan: "Ask Assistant A", "Ask Assistant B", "Ask Assistant C", "Ask Assistant D", "Ask Assistant E about Camber Design Systems".
- Telepon: "+00 21 0000 0000" (href tel: tidak terverifikasi).
- Email: "hello@camberdesignsystems.example".
- Versi Persian: disebutkan di menu; URL dan isi TIDAK terverifikasi.
- Sosial di menu: Photogram, ProLink (URL tidak terverifikasi satu per satu).
- CATATAN: apakah menu ini overlay/panel/slide-in dan bagaimana cara membukanya di luar tombol "Menu" TIDAK terverifikasi secara visual (lihat §12).

### 7.7 Section "Services" (dalam teks halaman)
- Judul: "What we do?"
- Isi yang terverifikasi: "Websites".
- Daftar Services (dari footer, lihat §7.8): Web Design, Web Development, Brand Identity, Motion Design, E-Commerce, SEO, AI Solutions.
- CATATAN: apakah "Websites" adalah satu-satunya item Services yang tampil di section ini, atau ada item lain, TIDAK terverifikasi (lihat §12).

### 7.8 Footer
- Mengulang halaman yang sama: Home, Works, Studio, Blog, Contact us (URL sama seperti nav header — lihat §2).
- Daftar Services: Web Design, Web Development, Brand Identity, Motion Design, E-Commerce, SEO, AI Solutions.
- Tautan sosial: Photogram, X, ProLink, Portfolio Hub, ShotBoard, Web Awards Gallery (URL tidak terverifikasi satu per satu).
- Baris copyright, alamat, atau kredit lain: TIDAK terverifikasi (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Loading screen kuning dengan garis progress tipis — tampil di setiap load; bertahan lebih dari 10 detik di sesi observasi.
- Pill header kuning dengan tombol "Menu" gelap.
- Tautan "Scroll to explore" — ANCHOR ke "#section-ceo" (terverifikasi: klik melompat ke anchor tersebut, bukan scroll biasa).
- Badge Web Awards Gallery "Honorable Mention" dan badge Design Gallery Awards (tercatat sebagai komponen; tampilan badge Design Gallery tidak dideskripsikan terpisah di observasi).
- Tautan "Ask AI About Us" — lima tautan AI (lihat §7.6).
- Tab vertikal "W. Honors" — hitam, di tepi kanan halaman. (Isi/fungsi saat diklik TIDAK terverifikasi — lihat §12.)
- Tautan "View All Cases" — mengarah ke halaman Works /projects/.
- Scrolling menampilkan heading "More Than +350 Projects in 15 years" (terverifikasi).
- Reveal scroll TIDAK macet (klaim lama 22 Nov dibantah observasi 23 Nov 2026, batch 24): stats fade-in ("45+", "350+"), manifesto dan potret founder scroll normal, kartu works (mockup laptop 3D) naik ke tampilan — lihat §8A #5, #7, #8, #16.
- Hover kartu work Stoneharbor dan tombol "Menu": tidak ada perubahan terlihat (terverifikasi 23 Nov 2026, batch 24) — lihat §8A #13.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 13 gerakan. Belum teramati: 12 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader kuning + garis progress | load | Layar kuning solid, logo "Camber Design Systems / CREATIVE WEB DESIGN AGENCY" di tengah, garis progress ~sepertiga terisi saat pertama terlihat; selesai dalam total ~5–8 detik | ~5–8 detik (total); easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 2 | Video hero rumput pampas emas | kontinu (otomatis) | Video full-screen rumput pampas emas dengan latar langit biru main terus — posisi rumput jelas berubah antar screenshot berjarak 5 detik; ini elemen video sungguhan, bukan stand-in | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 3 | Header pill kuning fixed; logo chevron + headline statis | at rest | Header pill kuning fixed ("Camber Design Systems" + tombol hitam "Menu"); kiri bawah laurel Design Gallery Awards / awwwards, kanan bawah "Scroll to explore ↓"; logo chevron emas dan headline "We design change-making website experiences that finally match the business behind them." statis | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 4 | Scene 3D pinned — logo pecah, kamera terbang di atas pantai berkabut | scroll | Scene 3D pinned yang panjang (sebagian besar jarak scroll homepage): logo chevron emas pecah menjadi dua bar emas yang berputar dan melayang saat kamera terbang di atas pantai berkabut; di scene 3D yang lebih akhir, air dan awan bergerak halus selama rest 5 detik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 5 | Stats fade-in di scene 3D | scroll | Statistik fade-in: "45+ Globally recognized awards", "350+ Projects delivered" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 6 | Huruf heading "SELECTED WORKS" naik/berputar ke tempatnya | scroll | Huruf-huruf heading naik/berputar ke tempatnya di tengah scroll; dalam satu frame huruf-huruf "years" berada di ketinggian/rotasi berbeda | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 7 | Kartu work mockup laptop 3D miring naik ke tampilan | scroll | Kartu work berupa mockup laptop 3D miring (mis. "Quarry One / Stoneharbor", "Citywave Mobility") naik ke tampilan saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 8 | Konten normal scroll (manifesto, potret founder) | scroll | Konten normal — manifesto, potret founder "Darian Vale, Founder, CEO" — scroll dengan cara biasa sebelum section 3D | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 9 | Panel menu drop-down kuning | klik "Menu" | "Menu" membuka panel drop-down kuning (terbentuk penuh di frame yang tertangkap) berisi "Home Works Studio Contact us Blog", "Ask AI About Us" (Assistant A / Assistant B / Assistant C / Assistant D / Assistant E), telepon "+00 21 0000 0000", "hello@camberdesignsystems.example", "فارسی", Photogram/ProLink; tombol menjadi "Close ✕"; panel stabil selama 3 detik tanpa entrance bertahap yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 10 | Transisi halaman kuning "Loading..." ke /projects/ | klik "Works" | Klik "Works" memicu transisi halaman kuning penuh "Loading..." dan bernavigasi ke /projects/ dalam 5 detik, mendarat di scene pantai malam dengan aurora, laptop 3D di pantai, "Our Works", "Scroll to explore projects ↓" | navigasi dalam 5 detik; durasi transisi tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 11 | "Scroll to explore" melompat ke anchor | klik | Mengklik "Scroll to explore" melompat ke anchor "#section-ceo", bukan scroll biasa | tidak tercatat | Terverifikasi (sumber: riset) |
| 12 | Reveal heading "More Than +350 Projects in 15 years" | scroll | Scrolling menampilkan heading "More Than +350 Projects in 15 years" | tidak tercatat | Terverifikasi (sumber: riset) |
| 13 | Hover kartu work Stoneharbor dan tombol "Menu" — tanpa perubahan terlihat | hover | Hover kartu work Stoneharbor dan tombol "Menu" tidak menunjukkan perubahan terlihat (Menu butuh klik) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 24) |
| 14 | Loading screen bertahan lebih dari 10 detik | load | Klaim lama: loading screen bertahan lebih dari 10 detik karena scene WebGL tidak tampil — dibantah: preloader selesai dalam total ~5–8 detik (lihat #1) | tidak tercatat | TIDAK terverifikasi di observasi (23 Nov 2026, batch 24) |
| 15 | Scene hero WebGL (laut malam/aurora dengan laptop) yang tidak pernah tampil | load | Klaim lama: scene hero WebGL tidak pernah tampil live, hero area tetap di loading screen kuning / ruang putih kosong — dibantah: hero adalah video full-screen rumput pampas emas yang main terus (lihat #2); scene pantai malam + aurora + laptop 3D justru muncul di halaman /projects/, bukan homepage | tidak tercatat | TIDAK terverifikasi di observasi (23 Nov 2026, batch 24) |
| 16 | Reveal scroll "macet" (kutipan CEO, blok "45+", gambar works tidak muncul) | scroll | Klaim lama: reveal yang dipicu scroll tampak macet, kutipan CEO / blok "45+" / gambar works tidak muncul visual — dibantah: stats fade-in (#5), manifesto dan potret founder scroll normal (#8), kartu works naik ke tampilan (#7) | tidak tercatat | TIDAK terverifikasi di observasi (23 Nov 2026, batch 24) |
| 17 | Logo emas gambar datar; homepage konten scroll normal; situs tanpa penampil 3D | scroll | Klaim lama: logo emas gambar datar, homepage sebagian besar konten scroll normal, "tanpa 3D" — dibantah: logo chevron emas adalah objek 3D yang membongkar dan merakit kembali dirinya, dan sebagian besar jarak scroll homepage adalah satu scene 3D pinned (lihat #4) | tidak tercatat | TIDAK terverifikasi di observasi (23 Nov 2026, batch 24) |
| 18 | Tab vertikal "W. Honors" | klik | Tab hitam di tepi kanan halaman; isi/fungsi saat diklik tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab dan catat apa yang terbuka |
| 19 | Halaman Studio / Contact / Blog | klik | Isi dan animasi halaman /studio/, /contact/, /blog/ tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka ketiga halaman dan catat load, scroll, dan animasinya |
| 20 | Tautan "Ask AI About Us" | klik | Tujuan dan perilaku lima tautan AI (Assistant A / Assistant B / Assistant C / Assistant D / Assistant E) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap tautan dan catat tujuannya |
| 21 | Footer | scroll | Tampilan dan animasi footer tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke bawah homepage dan catat footer |
| 22 | Daftar /projects/ lengkap di bawah fold | scroll | Daftar karya lengkap di /projects/ di bawah fold tidak teramati (hanya hero scene pantai malam + "Our Works" yang terlihat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman /projects/ dan catat daftar karya |
| 23 | Versi Persian | klik | Versi Persian (فارسی) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "فارسی" dan catat halaman versi Persian |
| 24 | Audio video hero | kontinu | Audio video hero tidak teramati (observasi tanpa audio) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video hero dengan audio dan catat ada/tidaknya suara |
| 25 | Durasi/easing/keyframes persis semua gerakan | — | Durasi, easing, dan keyframes persis tidak terukur dari screenshot (tanpa developer tools) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: inspeksi developer tools (keyframes, durasi, easing) di browser normal |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): hanya loading state yang teramati (loading screen kuning). State lain TIDAK terverifikasi.
- Filter/sort/search, pagination, "load more", infinite scroll, form, keranjang/checkout: TIDAK ADA yang terverifikasi di situs ini — jangan dibuat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur yang terverifikasi adalah navigasi: klik "Scroll to explore" → lompat ke anchor "#section-ceo"; klik "View All Cases" → halaman Works /projects/; klik item nav/menu → halaman terkait (Home /, Works /projects/, Studio /studio/, Blog /blog/, Contact us /contact/).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak dicatat di berkas observasi). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.

## 11. YANG TIDAK ADA
- Tidak ada form yang terverifikasi di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA lain yang terverifikasi di hero selain tautan "Scroll to explore".
- Tidak ada popup, modal, atau banner persetujuan cookie yang terverifikasi selama kunjungan.
- Tidak ada harga, keranjang, checkout, akun/login, atau langganan.
- Tidak ada pagination, "load more", atau infinite scroll yang terverifikasi; tidak ada filter/sort/search; tidak ada peta atau embed sosial yang terverifikasi; tidak ada toggle gelap/terang. Penampil 3D ADA (scene 3D pinned + logo chevron 3D, terverifikasi 23 Nov 2026, batch 24) — klaim lama "tanpa penampil 3D" dibantah.
- Checklist Fase 0 yang tidak ada/tidak terverifikasi: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak ada atau tidak terverifikasi di situs ini.

## 12. YANG BELUM PASTI
- KONFLIK (observasi live 23 Nov 2026, batch 24, membantah klaim 22 Nov): (a) loading screen TIDAK bertahan >10 detik — selesai ~5–8 detik; (b) hero homepage BUKAN scene WebGL laut malam/aurora yang tidak tampil — hero adalah video full-screen rumput pampas emas yang main terus; scene pantai malam + aurora + laptop 3D justru ada di halaman /projects/; (c) reveal scroll TIDAK macet — stats fade-in, manifesto/founder scroll normal, kartu works naik; (d) logo emas BUKAN gambar datar dan situs BUKAN tanpa 3D — logo chevron adalah objek 3D yang membongkar/merakit kembali, dan sebagian besar jarak scroll homepage adalah satu scene 3D pinned. Lihat §8A #14–#17.
- Scene hero WebGL (laut malam/aurora dengan laptop dari Design Gallery capture) TIDAK PERNAH tampil live — hero area tetap di loading screen kuning lebih dari 10 detik. Apakah scene itu video, WebGL, atau gambar TIDAK terverifikasi. Replika memakai stand-in (foto gandum emas) dan mencatatnya sebagai perbedaan.
- Kutipan CEO, blok "Why Camber Design Systems? / 45+" dan semua gambar works ada dalam teks halaman tapi TIDAK MUNCUL VISUAL di sesi ini; reveal yang dipicu scroll tampak macet. Posisi, ukuran, dan styling visual section-section ini TIDAK terverifikasi — replika menempatkannya mengikuti urutan teks halaman.
- Isi halaman Studio (/studio/), Blog (/blog/), dan Contact us (/contact/): TIDAK terverifikasi — halaman-halaman itu tidak dibuka isinya dalam observasi ini. Jangan dikarang; halaman tersebut tidak dibangun di pass ini (hanya ditautkan).
- Konten studi kasus individual (mis. /projects/northline-works/, /projects/brightpath/): TIDAK terverifikasi — tidak ada konten studi kasus individual yang terverifikasi. Halaman detail proyek di replika hanya berisi penanda, bukan isi karangan.
- Judul/nama proyek individual di halaman Works: TIDAK terverifikasi — yang terverifikasi hanya dua URL detail proyek (/projects/northline-works/ dan /projects/brightpath/).
- Apakah "Websites" satu-satunya item di section Services, atau ada item lain: TIDAK terverifikasi.
- Isi/fungsi tab vertikal "W. Honors" saat diklik: TIDAK terverifikasi.
- Tampilan dan cara kerja menu (overlay/panel/slide-in): TIDAK terverifikasi secara visual; isinya tercatat dari teks halaman (§7.6).
- URL versi Persian, href tel: untuk "+00 21 0000 0000", dan href tiap tautan sosial (Photogram, X, ProLink, Portfolio Hub, ShotBoard, Web Awards Gallery) dan tiap tautan "Ask AI About Us": TIDAK terverifikasi satu per satu.
- Baris copyright, alamat, atau kredit lain di footer: TIDAK terverifikasi.
- Jarak antar-section, lebar maksimum container, padding sisi, dan layout tablet/mobile: BELUM TERVERIFIKASI.
- Tampilan badge Design Gallery Awards: tidak dideskripsikan terpisah di observasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada data live yang terverifikasi (tanpa harga live/stok/feed).
- Foto berhak cipta: foto gandum dan gambar works tidak bisa disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.
