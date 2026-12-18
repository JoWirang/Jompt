# SPESIFIKASI REPLIKA — Velora 718 (screen ScreenShelf 03)
# URL screen (ScreenShelf): https://velora718.example
# URL situs live: https://velora718.example
# JENIS SITUS: SATU SCREEN WEB — Velora 718 marketplace NFT/token (bukan situs multi-halaman)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:17 WIB; Fase 0 19:31–19:41 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/mobbin-research-2026-11-22.md (§8 Velora 718 + IMPORTANT LIMITS)
#         dan ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md (§03 Velora 718)
# PENTING: yang ditiru adalah SATU SCREEN yang ditangkap ScreenShelf (catatan Fase 0).
# Catatan situs live di research file (§8) adalah snapshot lain dari Velora 718 yang sama
# dan BERBEDA di beberapa titik (hero, chip kategori, area trending) — perbedaan itu
# dicatat sebagai konflik di section 12 dan TIDAK digabung ke dalam build screen ini.

---

## 1. IDENTITAS
- Nama situs: Velora 718
- URL screen (ScreenShelf): https://velora718.example
- URL situs live: https://velora718.example
- JENIS SITUS: SATU SCREEN WEB — Velora 718 marketplace NFT dan token (NFT/token marketplace home). Bukan toko online biasa, bukan blog, bukan dashboard SaaS. Jenis menurut checklist Moy v2 paling dekat: Marketplace / direktori (daftar listing, filter, detail listing) — dalam bentuk SATU screen Velora 718 yang menampilkan featured collections, trending collections, dan navigation elements.
- Deskripsi ScreenShelf (verbatim): "Velora 718 displaying featured collections, trending collections, and navigation elements."
- Tag ScreenShelf (verbatim): Home, Browse & Discover, Top Navigation Bar, Banner, Side Navigation, Carousel, Connecting & Linking, Filtering & Sorting, Searching & Finding, Switching Account, Switching to Dark Mode, Switching View, Turning On/Off.
- Tanggal observasi: 22 Nov 2026
- Snapshot: semua angka/harga di screen ini adalah SNAPSHOT 22 Nov 2026 (harga floor dan persentase berubah live di situs asli).

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Yang ditiru adalah satu screen web yang ditangkap di ScreenShelf — Velora 718 dalam satu tampilan desktop landscape. BUKAN situs multi-halaman: tidak ada peta situs multi-halaman yang dibangun; tidak ada halaman kedua.
- Screen ini menampilkan, dalam satu tampilan: bar pencarian atas, navigasi samping kiri berupa ikon, baris chip kategori, carousel hero, daftar trending di kanan, dan section Featured Collections di bawah.
- Halaman yang jadi sasaran tiruan: screen ini saja (ScreenShelf screen 318d21dd-1b7c-412f-a736-0be8608eb63f).
- Halaman di balik login / paywall: TIDAK DAPAT DIVERIFIKASI dari catatan ini. Yang teramati: screen yang ditangkap menampilkan nama pengguna "deaf7a" dan saldo "$0.00" di bar atas (lihat §7.1) — keadaan akun/wallet di balik tampilan itu tidak tercatat; jangan dikarang.
- Tautan ke situs brand: di halaman ScreenShelf, logo aplikasi menaut di dalam ScreenShelf dan TIDAK ADA tautan ke situs brand (velora718.example) yang ditampilkan di halaman screen itu.
- Sifat konten: DINAMIS — harga floor dan persentase perubahan adalah data live/market (snapshot 22 Nov 2026 di screen ini). Tidak ada video, audio, peta, atau konten 3D di screen ini (hanya gambar/foto statis). Bahasa: Inggris saja di screen yang ditangkap; tidak ada pengalih bahasa yang teramati. Mode: UI GELAP (dark) di screen yang ditangkap; tag ScreenShelf menyebut "Switching to Dark Mode" — toggle tema tidak teramati tampilannya di screen ini (lihat §12).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: near-black, gelap pekat ~#0E0E0E–#121212 (perkiraan)
- Kartu/panel: abu sangat gelap ~#1C1C1E–#202020 (perkiraan)
- Teks utama: putih ~#FFFFFF
- Teks sekunder: abu sedang ~#8A8A8E (perkiraan)
- Garis/divider: abu gelap ~#2A2A2E (perkiraan)
- Aksen biru (logo layar Velora 718): biru ~#2081E2 (perkiraan) — dipakai pada logo sail di bar atas (dan, di situs live, pada tanda centang terverifikasi).
- Hijau (pergerakan harga naik): hijau ~#00C853 (perkiraan) — hanya untuk persentase positif.
- Merah (pergerakan harga turun): merah ~#EB5757 (perkiraan) — hanya untuk persentase negatif.
- Chip kategori: outline abu gelap dengan latar transparan/gelap; chip terpilih ("All") tampil terisi/lebih terang dari chip lain (keadaan persis fill-nya tidak tercatat rinci — lihat §12).
- Kartu hero: latar gradien/gambar gelap (foto/gambar koleksi "Lil Puffins" — gambar aslinya berhak cipta, diganti stand-in; lihat §7.3 dan §12).

## 4. TIPOGRAFI
- Satu keluarga sans-serif geometris/bold (nama font TIDAK dipublikasikan di ScreenShelf maupun di situs live — jangan karang nama font; pakai sans bold yang mirip).
- Heading: bold white sans (teks putih tebal) — untuk nama koleksi hero ("Lil Puffins"), nama koleksi trending, dan judul section ("Featured Collections").
- Label: small-caps grey labels (label huruf kecil kapital, abu) — untuk label statistik hero ("FLOOR PRICE", "ITEMS", "TOTAL VOLUME", "LISTED").
- Angka: tabular numbers (angka tabular, lebar tetap) — untuk harga floor dan persentase.
- Berat font: heading BOLD (teramati); label/statistik regular–medium (teramati). Jangan menebak berat di luar yang teramati.
- Radius sudut: besar/membulat — kartu hero rounded besar, chip kategori rounded pill, kartu trending rounded (perkiraan dari tampilan; nilai px persis tidak tercatat).
- Bayangan: tidak ada bayangan keras yang tercatat; kartu tampil datar di atas latar gelap dengan batas garis tipis.
- Garis pemisah: garis tipis antar baris daftar trending.

## 5. LAYOUT UMUM
- Layout desktop landscape, satu screen: kolom kiri sempit = navigasi samping berupa ikon; area utama di kanan berisi bar atas, baris chip kategori, hero + daftar trending berdampingan, lalu Featured Collections di bawah.
- Bar atas: satu baris (logo + bar pencarian + saldo + bel + pengguna).
- Hero dan daftar trending: berdampingan dalam satu baris — hero (kiri, lebar) + daftar trending (kanan, lebih sempit).
- Featured Collections: section di bawah hero/trending, tiga kartu berjejer (jumlah kartu yang tercatat: 3).
- Padding sisi dan jarak antar-section: tidak tercatat nilainya dalam piksel — bangun dengan jarak yang paling dekat dengan tampilan screen (lihat §12).
- Tidak ada container sempit yang tercatat; layout memenuhi lebar viewport desktop.

## 6. URUTAN SECTION PER SCREEN (atas ke bawah)
1. Bar atas (top bar): logo Velora 718, bar "Search Velora 718", "$0.00", bel, pengguna "deaf7a"
2. Navigasi samping kiri (icon rail) — vertikal, sepanjang tinggi screen
3. Baris chip kategori: All, Gaming, Art, PFPs, Memberships, Music, Photography — plus kontrol Top/Trending dan "1d"
4. Hero carousel: "Lil Puffins" (oleh TheBurrowCompany) + strip statistik
5. Daftar trending (kanan hero): Plump Puffins, PixelRogues, Lil Puffins, Sleepy Lemur Sailing Club, Kazeki
6. Featured Collections — "This week's curated collections" (tiga kartu)

## 7. PER SECTION
### 7.1 Bar atas (top bar)
- Kiri: logo Velora 718 (layar/sail biru — di situs live tercatat "blue Velora 718 sail logo").
- Bar pencarian: teks "Search Velora 718" (verbatim, dari catatan Fase 0).
- Saldo: "$0.00" (verbatim, dari catatan Fase 0).
- Ikon bel (notifikasi) — bentuk lonceng; jumlah/isi notifikasi tidak tercatat.
- Pengguna: "deaf7a" (verbatim, dari catatan Fase 0).
- TIDAK ADA di bar atas screen yang ditangkap (menurut catatan Fase 0): tidak ada menu teks "Home / Explore / Feed / Activity / More" — menu itu tercatat HANYA di snapshot situs live (lihat §7.8 dan §12), bukan di screen yang ditangkap. Jangan tambahkan ke build screen ini.
- Keadaan tombol/ikon (aktif/nonaktif) di bar atas screen yang ditangkap: tidak tercatat — lihat §12.

### 7.2 Navigasi samping kiri (icon rail)
- Berupa ikon saja (tanpa label teks yang tercatat) — "navigasi samping kiri berupa ikon" (verbatim dari catatan Fase 0).
- Identitas tiap ikon (apa saja ikonnya, urutannya, mana yang aktif): TIDAK TERCATAT dalam catatan Fase 0 maupun research file — lihat §12. Jangan dikarang: di replika, pakai rail ikon generik netral sebagai stand-in dan catat sebagai perbedaan.
- Tag ScreenShelf yang relevan: Side Navigation, Switching Account, Switching View.

### 7.3 Hero carousel — "Lil Puffins"
- Bentuk: kartu banner besar rounded (carousel — tag ScreenShelf: Carousel; hanya SATU slide yang tercatat, yaitu slide ini).
- Gambar: gambar/foto koleksi "Lil Puffins" (gambar asli berhak cipta — di replika diganti stand-in gradien/siluet paling mirip; lihat §12).
- Judul (verbatim): "Lil Puffins"
- Pembuat (verbatim dari catatan Fase 0): oleh TheBurrowCompany — tampil sebagai "By TheBurrowCompany" (kata "By" adalah terjemahan dari "oleh" di catatan).
- Strip statistik (verbatim, urutan seperti tercatat): "FLOOR PRICE $4,678.02, ITEMS 21,911, TOTAL VOLUME $362.8M, LISTED 2.8%"
  - FLOOR PRICE $4,678.02
  - ITEMS 21,911
  - TOTAL VOLUME $362.8M
  - LISTED 2.8%
- Slide carousel lain (sebelum/sesudah slide ini), kontrol prev/next, dan dot indikator: TIDAK TERCATAT — hanya slide "Lil Puffins" yang tercatat. Jangan dikarang; lihat §12.
- Tombol di hero (mis. tombol beli/lihat koleksi): TIDAK TERCATAT — jangan ditambahkan.

### 7.4 Baris chip kategori + kontrol
- Chip kategori, berurutan (verbatim dari catatan Fase 0): All, Gaming, Art, PFPs, Memberships, Music, Photography.
- Chip terpilih: "All" (selected).
- Kontrol di ujung baris (verbatim dari catatan Fase 0): Top/Trending dan "1d".
- Model interaksi: chip adalah filter (tag ScreenShelf: Filtering & Sorting). Perilaku klik tiap chip dan isi hasil filter: TIDAK TERCATAT rinci — lihat §12.
- PERHATIAN KONFLIK: snapshot situs live (research §8) mencatat chip yang BERBEDA: "All selected, Memes, Trading Cards, Art, PFPs, Photography, Gaming". Spesifikasi dan build screen ini mengikuti catatan Fase 0 (screen yang ditangkap), BUKAN snapshot live — lihat §12.

### 7.5 Daftar trending (kanan hero)
- Bentuk: daftar vertikal baris koleksi, masing-masing dengan avatar/gambar koleksi, nama, harga floor, dan persentase perubahan (hijau = naik, merah = turun).
- Isi, berurutan (verbatim dari catatan Fase 0; angka adalah snapshot 22 Nov 2026):
  1. Plump Puffins — $41.5K (−1.4%)
  2. PixelRogues — $125.4K (+0.6%)
  3. Lil Puffins — $4,678.02 (−5%)
  4. Sleepy Lemur Sailing Club — $34.1K (+0.1%)
  5. Kazeki — $6,033.39 (+5.9%)
- Urutan baris: sesuai daftar di atas (urutan seperti tercatat di Fase 0). Judul/heading di atas daftar ini (mis. "Trending"): TIDAK TERCATAT namanya di catatan Fase 0 — jangan dikarang; kontrol Top/Trending dan "1d" (§7.4) adalah kontrol yang tercatat untuk area ini. Lihat §12.
- Jumlah baris yang tercatat: 5. Baris ke-6 dan seterusnya (jika ada di screen asli): TIDAK TERCATAT — jangan ditambahkan.
- Avatar/gambar tiap koleksi: gambar asli berhak cipta — di replika diganti stand-in (lingkaran gradien/siluet); lihat §12.

### 7.6 Featured Collections
- Judul section (verbatim dari catatan Fase 0): "Featured Collections"
- Sub-judul (verbatim dari catatan Fase 0): "This week's curated collections"
- Tiga kartu, berurutan (verbatim dari catatan Fase 0):
  1. "Ferraro & Wildfield Realm…" — judul terpotong dengan "…" persis seperti tercatat di catatan Fase 0 (kepanjangan judul tidak tercatat — lihat §12).
  2. "Wabi-Sabi Syntax by Ilan Doret"
  3. "Feed by DeltaGravy"
- Gambar tiap kartu: gambar asli berhak cipta — di replika diganti stand-in gradien/siluet; lihat §12.
- Harga/statistik di kartu Featured Collections: TIDAK TERCATAT — jangan ditambahkan.
- Bagian di bawah Featured Collections (jika ada): TIDAK TERCATAT — bagian paling bawah capture bisa terpotong (lihat §12); jangan ditambahkan.

### 7.7 Footer
- Footer TIDAK TERCATAT untuk screen yang ditangkap — jangan dibuat. (Snapshot situs live mencatat footer menawarkan Collector/Pro mode, Crypto/USD currency, sound volume, dan Light/Dark/System theme radios — itu dari snapshot live, BUKAN dari screen yang ditangkap; lihat §12.)

### 7.8 Snapshot situs live (research §8) — DICATAT DI SINI SAJA, BUKAN BAGIAN BUILD
Bagian ini mencatat apa yang terlihat di velora718.example pada observasi research (22 Nov 2026, 14:44–15:17 WIB), supaya konflik dengan screen yang ditangkap terdokumentasi. JANGAN membangun dari bagian ini.
- Tema gelap (near-black background, white text) — situs live saat itu merender gelap (footer menawarkan Light/Dark/System, dengan System selected).
- Top banner: "Velora 718 Mobile is live: Trade everything, together." dengan pill "Get the app" dan close X.
- Top nav: blue Velora 718 sail logo, "Home" sebagai selected pill, Explore ▾, Feed, Activity, More ▾, Search button dan profile icon (disabled until wallet is connected).
- Category chip row: All selected, Memes, Trading Cards, Art, PFPs, Photography, Gaming.
- Hero banner card: "Sections by Gray Lune" (verified blue check), "By Fellowship-L", stats strip (FLOOR PRICE $199.77, ITEMS 1,300, TOTAL VOLUME $249.9K, LISTED 202 (15.5%)) dan tiga small square thumbnails bottom-right (carousel).
- "Trending Tokens" sebagai grid dark rounded cards dengan white circular avatars, bold token names dengan verified checks, grey market caps dan green/red percentage changes (+15.9%, +2,171%, +30.4%, −22.8%…).
- Kolom kanan "Discover" dengan segmented switches NFTs (selected) / Tokens / Perps, "1d" dropdown, Table/Compact Table view toggle dan "Collapse Stats", dan tabel COLLECTION / FLOOR (Axie $0.39, BIT Chimps RH $77.08 +23.1%, Mudwater $0.33, Pokémon $7.39, Argonauts $515.88, Plump Puffins $3,745.64 +2.4%…).
- Footer menawarkan Collector/Pro mode, Crypto/USD currency, sound volume dan Light/Dark/System theme radios.
- Tipografi (dari snapshot live): bold white sans headings, small-caps grey labels dan tabular numbers; green/red hanya untuk price movement.

## 8. KOMPONEN & INTERAKSI
- Hero carousel: CAROUSEL (tag ScreenShelf: Carousel) — hanya satu slide yang tercatat ("Lil Puffins"); slide lain, kontrol prev/next, dan dot tidak tercatat. Di replika, hero dibangun sebagai kartu statis satu slide (slide yang tercatat); jangan mengarang slide lain.
- Chip kategori: FILTER (tag ScreenShelf: Filtering & Sorting) — "All" terpilih. Klik chip mengganti filter (model umum filter chip); hasil filter per chip tidak tercatat — di replika, klik chip hanya memindahkan keadaan terpilih (selected state) tanpa mengubah isi daftar, dan itu dicatat sebagai keterbatasan di laporan verifikasi.
- Kontrol Top/Trending dan "1d": kontrol pengurutan/periode (tag ScreenShelf: Filtering & Sorting; "1d" juga tercatat di snapshot live sebagai dropdown). Perilaku klik dan opsi-opsi di dalamnya TIDAK TERCATAT — di replika tampil sebagai teks/kontrol statis; jangan mengarang isi dropdown.
- Bar pencarian "Search Velora 718": kolom pencarian (tag ScreenShelf: Searching & Finding). Perilaku pencarian (hasil, suggestion): TIDAK TERCATAT — di replika tampil sebagai field statis; jangan mengarang hasil pencarian.
- Bel dan pengguna "deaf7a": ikon/menu akun (tag ScreenShelf: Switching Account, Connecting & Linking). Isi menu/dropdown: TIDAK TERCATAT.
- Angka harga/persentase: STATIS di snapshot ini (nilai 22 Nov 2026) — di situs live nilainya berubah; di replika bangun sebagai teks statis snapshot dan catat tanggalnya.
- Warna hijau/merah: hanya untuk persentase perubahan harga (naik = hijau, turun = merah).
- Animasi: TIDAK ADA animasi yang tercatat/teramati di screen ini (tidak ada scramble/glitch, tidak ada count-up, tidak ada video). Jangan tambahkan animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang Velora 718 dan amati teks saat load |
| 2 | Count-up harga floor / volume ("$4,678.02", "$362.8M") | load | Harga dan volume tampil sebagai teks statis snapshot 22 Nov 2026; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka Velora 718 dan amati apakah angka harga berhitung naik |
| 3 | Pergantian slide carousel hero ("Lil Puffins") | auto | Hanya satu slide yang tercatat; slide lain, kontrol prev/next, dan dot tidak tercatat; gerak pergantian slide tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati hero apakah slide berpindah otomatis dan seperti apa transisinya |
| 4 | Loader situs | load | Tidak ada loader situs yang teramati; yang teramati hanya spinner placeholder halaman ScreenShelf saat gambar detail gagal muat — itu loader halaman ScreenShelf, bukan animasi situs Velora 718 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat Velora 718 dan amati apakah ada loader |
| 5 | Video | load | Tidak ada video yang terputar di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah ada video yang autoplay di Velora 718 |
| 6 | Transisi filter chip kategori ("All" terpilih) | klik | Klik chip memindahkan selected state (menurut spec); hasil filter per chip dan transisi perubahannya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap chip dan amati perubahan daftar + transisinya |
| 7 | Animasi hover | hover | Hover state tidak diverifikasi sistematis di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu/chip dan amati perubahan hover |

Batas observasi: sumbernya satu capture statis ScreenShelf (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: loading state — gambar detail ScreenShelf untuk Velora 718 TIDAK termuat (grey placeholder dengan loading spinner, masih blank setelah 6–8 detik; lihat research IMPORTANT LIMITS). Empty/no-data state, error state, disabled state: TIDAK TERCATAT untuk screen ini — kecuali di snapshot live: profile icon disabled until wallet is connected (lihat §7.8). Hover state: tidak diverifikasi sistematis.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pembelian di screen ini.
- Satu-satunya "alur" yang tercatat: navigasi/filter di dalam Velora 718 (chip kategori, kontrol Top/Trending, "1d", pencarian) — langkah-langkah rinci tiap alur TIDAK TERCATAT.
- Tidak ada transaksi yang bisa diselesaikan dari screen ini; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati HANYA sebagai SATU SCREEN WEB desktop landscape (tangkapan ScreenShelf, format web). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari screen desktop.
- Screen yang ditangkap adalah screen Web (bukan mobile) — jangan membangun versi aplikasi iOS/Android.
- Replika dibangun satu file HTML layout desktop landscape sesuai tugas.

## 11. YANG TIDAK ADA
- Tidak ada top banner "Velora 718 Mobile is live: Trade everything, together." di screen yang ditangkap (banner itu hanya ada di snapshot situs live — lihat §7.8/§12). Jangan tambahkan ke build.
- Tidak ada menu teks "Home / Explore / Feed / Activity / More" di screen yang ditangkap (hanya di snapshot live). Jangan tambahkan.
- Tidak ada section "Trending Tokens" di screen yang ditangkap (hanya di snapshot live). Jangan tambahkan.
- Tidak ada kolom "Discover" dengan switch NFTs / Tokens / Perps, Table/Compact Table toggle, atau "Collapse Stats" di screen yang ditangkap (hanya di snapshot live). Jangan tambahkan.
- Tidak ada footer di screen yang ditangkap (tidak tercatat). Jangan dibuat.
- Tidak ada form, popup, modal, banner cookie, newsletter, keranjang, atau checkout di screen ini.
- Tidak ada video player, audio, peta, penampil 3D, atau embed di screen ini.
- Tidak ada tombol CTA di hero yang tercatat. Jangan tambahkan tombol beli/lihat koleksi.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat di screen ini.

## 12. YANG BELUM PASTI
- KONFLIK UTAMA — screen yang ditangkap (Fase 0) vs snapshot situs live (research §8): keduanya Velora 718 22 Nov 2026 tapi BERBEDA. Screen yang ditangkap: hero "Lil Puffins" (FLOOR PRICE $4,678.02, ITEMS 21,911, TOTAL VOLUME $362.8M, LISTED 2.8%), chip All/Gaming/Art/PFPs/Memberships/Music/Photography, bar atas "Search Velora 718" + "$0.00" + "deaf7a", daftar trending 5 koleksi (Plump Puffins, PixelRogues, Lil Puffins, Sleepy Lemur Sailing Club, Kazeki), Featured Collections (Ferraro & Wildfield Realm…, Wabi-Sabi Syntax by Ilan Doret, Feed by DeltaGravy). Snapshot live: hero "Sections by Gray Lune" (FLOOR PRICE $199.77, ITEMS 1,300, TOTAL VOLUME $249.9K, LISTED 202 (15.5%)), chip All/Memes/Trading Cards/Art/PFPs/Photography/Gaming, top nav Home/Explore/Feed/Activity/More, "Trending Tokens" + kolom "Discover". Penyebab perbedaan TIDAK TERCATAT (kemungkinan: screen yang ditangkap adalah keadaan login/wallet terhubung dengan "$0.00" dan pengguna "deaf7a", atau snapshot waktu berbeda, atau varian Velora 718). Spesifikasi dan build ini mengikuti SCREEN YANG DITANGKAP (Fase 0); snapshot live hanya didokumentasikan di §7.8. Perlu cek ulang di situs asli untuk memastikan varian mana yang tampil dalam keadaan apa.
- Gambar detail ScreenShelf untuk Velora 718 TIDAK TERMUAT (grey placeholder dengan loading spinner, masih blank setelah 6–8 detik — research IMPORTANT LIMITS). Karena itu catatan desain screen ini bersandar pada deskripsi/tag ScreenShelf + catatan Fase 0 + situs live; detail visual halus (padding, ukuran font persis, bentuk ikon) tidak terverifikasi piksel-per-piksel.
- Identitas dan urutan ikon di navigasi samping kiri: tidak tercatat. Rail ikon di replika adalah stand-in generik.
- Slide carousel hero selain "Lil Puffins", kontrol prev/next, dan dot indikator: tidak tercatat.
- Judul/heading di atas daftar trending: tidak tercatat namanya di Fase 0.
- Baris trending ke-6 dan seterusnya (jika ada): tidak tercatat.
- Judul lengkap kartu pertama Featured Collections: tercatat terpotong sebagai "Ferraro & Wildfield Realm…" — kepanjangannya tidak tercatat.
- Keadaan fill persis chip "All" yang terpilih, keadaan aktif ikon sidebar, dan styling hover tiap elemen: tidak tercatat rinci.
- Perilaku klik chip kategori (hasil filter), isi dropdown "1d", perilaku pencarian "Search Velora 718", isi menu bel/akun "deaf7a": tidak tercatat.
- Bagian paling bawah screen: catatan Fase 0 menyatakan di beberapa halaman ScreenShelf gambar screen yang ditangkap memanjang ke bawah viewport browser sehingga bagian paling bawah capture terpotong — untuk Velora 718, apakah ada konten di bawah Featured Collections TIDAK DAPAT DIPASTIKAN dari catatan ini.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: tidak dapat diverifikasi dari catatan ini (pengguna "deaf7a" dan "$0.00" menunjukkan keadaan akun, tapi isinya tidak tercatat).
- Konten dinamis: semua harga floor dan persentase adalah snapshot 22 Nov 2026 — di situs live nilainya berubah; replika memakai nilai snapshot dan mencatat tanggalnya.
- Foto/gambar berhak cipta: semua gambar koleksi (hero "Lil Puffins", avatar trending, gambar kartu Featured Collections) tidak bisa disalin mentah — replika memakai pengganti paling mirip (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Hex dan nama font: tidak ada hex code atau nama font yang dipublikasikan di halaman screen ScreenShelf maupun situs live — semua hex di section 3 adalah PERKIRAAN VISUAL dan nama font tidak dikarang.
