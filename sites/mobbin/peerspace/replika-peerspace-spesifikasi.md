# SPESIFIKASI REPLIKA — Aperture Journal One (aperturejournalone.example)
# URL live: https://aperturejournalone.example
# Screenfolio: https://aperturejournalone.example
# JENIS SITUS: Marketplace / direktori — marketplace sewa venue/ruang (events, meetings, photo & film shoots)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, Screenfolio capture)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture, bukan dari
# stylesheet Aperture Journal One. Tidak ada hex atau nama font yang dipublikasikan Aperture Journal One di situsnya.
# PENTING: replika ini mengikuti CAPTURE SCREENFOLIO (Fase 0) — SATU layar hero/pencarian —
# BUKAN homepage live seperti yang di-fetch Tole. Keduanya BERBEDA SUBSTANSIAL (lihat
# section 12). Build mengikuti Fase 0; isi homepage live versi Tole TIDAK dibangun.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/01-peerspace/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0, section 1).
# Chrome Screenfolio (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian dari
# layar yang di-capture dan TIDAK dibangun.

---

## 1. IDENTITAS
- Nama situs: Aperture Journal One
- URL live: https://aperturejournalone.example
- Screenfolio: https://aperturejournalone.example
- JENIS SITUS: Marketplace / direktori — marketplace sewa venue/ruang untuk event, meeting, dan photo & film shoot. Dua sisi: tamu menyewa ruang per jam, host mendaftarkan ruangnya.
- Layar yang direplikasi: SATU layar — homepage/pencarian (hero dengan kartu pencarian dan dropdown lokasi terbuka), desktop landscape, dari capture Screenfolio. BUKAN seluruh homepage live.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site); Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture Screenfolio).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage (bukan screenshot visual) ditambah listing halaman pencarian venue; Fase 0 dari pembukaan capture Screenfolio di browser.

## 2. PETA SITUS
- Arsitektur live site: BANYAK HALAMAN (multi-page) — homepage, halaman pencarian/listing venue, halaman detail listing, profil host — menurut catatan Tole. Namun pada pass ini yang direplikasi HANYA SATU LAYAR dari capture Screenfolio (hero/pencarian). Halaman lain TIDAK dibangun pada pass ini (isinya tidak tercakup dalam capture; isi homepage live versi Tole dicatat di section 12 sebagai konflik, bukan sebagai bahan build).
- Halaman utama untuk ditiru pada pass ini: layar hero/pencarian seperti di capture — https://aperturejournalone.example (tampilan hero).
- Halaman di balik login: "Inbox", "Bookings", "Boards" di header mengarah ke area akun yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Sifat konten: konten hero STATIS (teks, foto), dengan komponen interaktif (kartu pencarian + dropdown lokasi) yang tampil dalam keadaan terisi/terbuka di capture. Dropdown lokasi menampilkan hasil yang "powered by Mapline" (atribusi Mapline). Tidak ada video, audio, peta, atau embed 3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (foto terang + kartu putih); tidak ditemukan toggle gelap/terang.
- Konten dinamis: daftar saran lokasi di dropdown adalah hasil pencarian "dallas" (snapshot saat observasi, 22 Nov 2026) — bukan nilai live.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture, bukan nilai stylesheet)
- Foto hero: interior loft terang dan hangat — cahaya jendela besar, tanaman hijau, orang di meja; tepi foto gelap (bayangan interior). Perkiraan: area gelap foto #1a1a1a–#2a2a2a, area terang hangat #e8e0d4–#f2ede6, hijau tanaman #4a6b4a (perkiraan visual).
- Kartu pencarian: putih — perkiraan #ffffff.
- Tombol "Search": hitam — perkiraan #000000–#111111, teks putih.
- Teks header/nav: putih di atas foto — perkiraan #ffffff.
- Teks label field pencarian: abu sedang — perkiraan #6b7280.
- Teks nilai field pencarian: near-black — perkiraan #111111.
- Headline besar: putih/abu — perkiraan #ffffff untuk baris pertama, abu terang #d9d9d9 untuk baris kedua (perkiraan visual).
- Caption kanan-bawah: putih + abu terang — perkiraan #ffffff / #c9c9c9.
- Pita hitam di bawah hero: hitam — perkiraan #000000.
- Dropdown lokasi: putih dengan teks near-black — perkiraan #ffffff / #111111; footer atribusi abu — perkiraan #6b7280.
- Tidak ada warna aksen datar lain yang teramati di layar ini; warna berasal hampir seluruhnya dari foto.

## 4. TIPOGRAFI
- Headline besar: sans-serif CONDENSED tebal (bold), putih/abu, dua baris, rata kiri — teramati di capture ("headline putih/abu tebal condensed"). Nama font TIDAK dipublikasikan — jangan karang nama font; di replika dipakai stack condensed sistem sebagai pengganti terdekat.
- Teks UI (header, kartu pencarian, dropdown, caption): sans-serif kecil yang bersih, regular, tanpa dekorasi. Nama font tidak dipublikasikan.
- Berat font: headline tebal (bold, teramati); teks UI regular; nilai field pencarian regular–medium (teramati, bukan extra-bold).
- Ukuran relatif: headline jauh lebih besar dari semua teks lain (dominan di kiri-bawah); label field kecil di atas nilai field; teks nav header kecil.
- Alignment: headline rata kiri; caption kanan-bawah rata kiri (di kolom kanan); teks kartu pencarian rata kiri per field.
- Radius sudut: kartu pencarian membulat (rounded, perkiraan radius sedang); tombol "Search" membulat (pill/rounded); dropdown membulat; avatar lingkaran penuh.
- Bayangan: kartu pencarian dan dropdown memiliki bayangan lembut di atas foto (teramati sebagai kartu yang "mengambang").

## 5. LAYOUT UMUM
- Full-bleed: foto hero memenuhi seluruh viewport desktop landscape (1440×900 pada pass ini), tanpa container samping.
- Header overlay di atas foto, satu baris: logo kiri, nav kanan.
- Kartu pencarian putih berada di tengah hero (tengah secara horizontal, area tengah-atas secara vertikal), melayang di atas foto.
- Dropdown lokasi terbuka di bawah field "Where?" di dalam/di bawah kartu pencarian, menempel pada field tersebut.
- Headline besar di kiri-bawah hero, di atas foto.
- Caption listing ("Meeting — Industrial Loft / MINNEAPOLIS MN, US") di kanan-bawah hero.
- Pita hitam di bawah hero (tepi paling bawah viewport).
- Tidak ada container berlebar maksimum yang teramati; padding sisi header dan headline mengikuti tepi viewport.

## 6. URUTAN SECTION PER HALAMAN
Layar ini (atas ke bawah) — SATU layar, bukan halaman panjang:
1. Header / nav (logo "Aperture Journal One", "Earn $50", "Inbox", "Bookings", "Boards", avatar)
2. Kartu pencarian putih (tiga field + tombol "Search →") dengan dropdown lokasi terbuka
3. Headline besar kiri-bawah ("Find a space. / Fulfill your vision.")
4. Caption listing kanan-bawah ("Meeting — Industrial Loft / MINNEAPOLIS MN, US")
5. Pita hitam di bawah (tepi bawah viewport)
- Tidak ada section lain yang terlihat di capture; tidak ada yang terlihat di bawah headline (tepi bawah capture sedikit terpotong di viewport).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo teks "Aperture Journal One" (huruf kapital semua, putih, tebal).
- Kanan (urutan seperti tercatat di Fase 0): "Earn $50", "Inbox", "Bookings", "Boards", lalu avatar (lingkaran).
- Detail avatar (foto/inisial/warna) TIDAK tercatat di Fase 0 — lihat section 12.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — layar ini satu viewport tanpa scroll yang teramati; lihat section 12.
- Tidak ada: kolom pencarian terpisah di header, ikon keranjang, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Kartu pencarian (putih, di tengah hero)
- Kartu berisi tiga field berjajar + tombol, dalam satu baris:
  - Field 1 — label: "What are you planning?" — nilai: "Workshop"
  - Field 2 — label: "Where?" — nilai: "dallas" (huruf kecil semua, seperti tercatat)
  - Field 3 — label: "When?" — nilai: "Anytime"
  - Tombol hitam: "Search →" (teks + panah kanan)
- Label field tampil kecil di atas nilai field (pola label-di-atas-nilai, teramati).
- Field 2 ("Where?") dalam keadaan aktif dengan dropdown terbuka (lihat 7.3).
- Tidak ada field tamu/jumlah orang, tidak ada field harga, tidak ada tombol filter di kartu ini.

### 7.3 Dropdown lokasi (terbuka, di bawah field "Where?")
- Daftar saran lokasi (verbatim, urutan seperti tercatat):
  - "Dallas, TX, USA"
  - "Dallas, GA, USA"
  - "Dallas, OR, USA"
  - "Dallas, NC, USA"
  - "Dallas, PA, USA"
- Footer dropdown (verbatim): "Results powered by Mapline"
- Dropdown adalah hasil pencarian "dallas" — snapshot saat observasi (22 Nov 2026), bukan nilai live.
- Item mana yang terpilih/highlight (jika ada) TIDAK tercatat di Fase 0 — lihat section 12.
- Tidak ada tombol tutup/ikon "×" yang tercatat di dropdown.

### 7.4 Headline besar (kiri-bawah hero)
- Dua baris (verbatim):
  - "Find a space."
  - "Fulfill your vision."
- Huruf besar di awal tiap kalimat, titik di akhir tiap baris, seperti tercatat.
- Headline tampil di atas foto hero, rata kiri, di kiri-bawah layar.
- Tidak ada sub-teks, tombol, atau statistik di bawah/di samping headline di layar ini.

### 7.5 Caption listing (kanan-bawah hero)
- Dua baris (verbatim):
  - "Meeting — Industrial Loft"
  - "MINNEAPOLIS MN, US"
- Baris pertama: jenis aktivitas + nama ruang, dipisah " — " (em dash dengan spasi).
- Baris kedua: kota + negara bagian + negara, huruf kapital semua.
- Caption ini mengidentifikasi foto hero (ruang yang ditampilkan adalah "Industrial Loft" di Minneapolis untuk "Meeting").
- Tidak ada harga, rating, atau kapasitas di caption ini.

### 7.6 Foto hero
- Isi (seperti tercatat di Fase 0): interior loft terang — jendela besar, tanaman, orang di meja; foto gelap di tepinya (interior gelap dengan area terang).
- Foto adalah latar seluruh layar; kartu pencarian, headline, dan caption berada di atasnya.
- Foto berhak cipta — tidak bisa disalin mentah; replika memakai pengganti SVG/gradien yang paling mirip dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Alt text / kredit fotografer: tidak tercatat — lihat section 12.

### 7.7 Pita hitam (bawah)
- Pita hitam di bawah hero, di tepi paling bawah viewport.
- Isi/teks di dalam pita (jika ada) TIDAK tercatat — tepi bawah capture sedikit terpotong di viewport; lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Kartu pencarian: tiga field (aktivitas / lokasi / waktu) + tombol "Search →". Model interaksi: field "Where?" membuka dropdown saran lokasi saat diketik/diklik (dropdown TERBUKA di capture — keadaan yang direplikasi adalah keadaan terbuka). Perilaku submit tombol "Search →" (halaman hasil yang dituju) TIDAK teramati di capture — tombol dibangun sebagai tombol tanpa navigasi yang dikarang; lihat section 12.
- Dropdown lokasi: daftar saran (5 kota "Dallas…") + footer atribusi "Results powered by Mapline". Tidak ada pagination, tidak ada "load more". State aktif/terpilih tiap item tidak tercatat.
- Header nav: tautan teks ("Earn $50", "Inbox", "Bookings", "Boards") + avatar. Perilaku klik/dropdown masing-masing TIDAK teramati di capture — dibangun sebagai tautan tanpa navigasi yang dikarang (href "#").
- Avatar: lingkaran (detail isi tidak tercatat).
- Animasi: tidak ada animasi yang teramati/dicatat di capture ini (tidak ada Ken Burns, scramble, atau carousel yang terlihat). Jangan tambahkan animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Screenfolio (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Ken Burns drift pada foto hero | auto | Foto hero bergerak pelan (drift/zoom halus) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Carousel trio "Why Aperture Journal One" ("01 / 03") | auto | Tiga alasan berganti otomatis dengan counter "01 / 03" dan dots | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Fade-in gambar lokasi saat scroll | scroll | Gambar lokasi muncul dengan fade saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Listing card lift + bayangan lembut | hover | Kartu listing terangkat sedikit dengan bayangan lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Search memfilter kartu listing secara live | klik | Search bar (aktivitas, lokasi, tanggal, tamu) memfilter kartu listing | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Parallax banner host saat scroll | scroll | Banner host bergeser parallax saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 9 | Dropdown lokasi membuka/menutup | klik | Dropdown tampil TERBUKA di capture; gerakan buka/tutup tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik field "Where?" di live site dan amati gerakan dropdown |
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat. Satu-satunya state yang teramati: dropdown lokasi TERBUKA dengan field "Where?" terisi "dallas".
- Filter/sort/pagination: tidak ada yang teramati di layar ini.
## 9. ALUR (jika ada)
- Alur pencarian yang tersirat dari keadaan capture: (1) isi aktivitas ("Workshop"), (2) isi lokasi ("dallas") → dropdown saran muncul, (3) isi waktu ("Anytime"), (4) klik "Search →". Langkah setelah klik TIDAK teramati di capture (halaman hasil tidak termasuk dalam layar ini) — tidak dibangun.
- Tidak ada alur form/keranjang/checkout/pembayaran di layar ini. Tidak ada transaksi yang diselesaikan saat observasi.
- Alur login/daftar, inbox, bookings, boards: di balik header — tidak dimasuki saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture Screenfolio, 1440×900 pada pass ini).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar (kartu menumpuk di layar sempit) yang ditandai sebagai asumsi, bukan hasil observasi.
- Catatan Tole (text fetch) menyebut gambar disajikan dengan parameter responsif (`f_auto,q_auto,dpr_auto,w_auto`, `w_3840`) — itu tentang delivery gambar live site, bukan hasil observasi layout; tidak dipakai sebagai dasar layout.

## 11. YANG TIDAK ADA
- Di layar capture ini TIDAK ADA (dan karenanya TIDAK dibangun):
  - Tidak ada section di bawah hero (tidak ada "Why Aperture Journal One", tidak ada strip lokasi "Made in", tidak ada blog "If walls could talk", tidak ada "New places, new possibilities in the US", tidak ada banner host "Earn income as a Aperture Journal One host" / tombol "List your space") — semua itu ada di catatan Fase 1 Tole tentang homepage live, BUKAN di capture Screenfolio; lihat konflik di section 12.
  - Tidak ada kartu listing venue dengan harga ("From $X /hr") di layar ini.
  - Tidak ada footer (teks, tautan, copyright) yang terlihat di capture.
  - Tidak ada tombol CTA lain selain "Search →" di kartu pencarian.
  - Tidak ada form selain kartu pencarian; tidak ada keranjang/checkout.
  - Tidak ada popup, modal, atau banner cookie yang teramati.
  - Tidak ada newsletter signup yang teramati.
  - Tidak ada video, audio, peta, atau penampil 3D di layar ini.
  - Tidak ada pengalih bahasa atau toggle gelap/terang.
  - Tidak ada tombol Save/Copy Screenfolio, "See similar", atau rail layar serupa — itu Chrome Screenfolio, bukan bagian layar.
- Catatan format lama Tole (bagian "ROBUSTNESS" / rekomendasi di generation prompt-nya) merekomendasikan MENAMBAH search bar di bawah hero headline, menampilkan ketiga alasan "Why Aperture Journal One" sekaligus, dan menambah strip listing ber-harga — itu instruksi format audit lama, BUKAN situs yang di-capture. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan apa pun di luar capture. (Search bar sudah ADA di capture sebagai kartu pencarian di tengah hero — itu yang dibangun, bukan tambahan.)

## 12. YANG BELUM PASTI
- KONFLIK BESAR — CAPTURE vs LIVE SITE: catatan Fase 1 Tole (text fetch homepage live, 22 Nov 2026) menggambarkan homepage yang SAMA SEKALI BERBEDA: hero "A space for every moment" / "Book a unique space for your activity" dengan foto "Colorful photo shoot with seamless backdrop paper" (caption "Photo shoot Los Angeles, US"); strip "Made in" ("Bright open plan kitchen in London, United Kingdom" / "Light and airy house London, UK"); "Why Aperture Journal One" 01/02/03 ("New and never-ending possibilities", "Knowledgeable hosts", "Easy budgeting" + counter "01 / 03"); "Where extraordinary begins"; blog "Aperture Journal One BLOG" / "If walls could talk"; "New places, new possibilities in the US" (foto "Bright pink maximalist space with woman posing"); host CTA "Earn income as a Aperture Journal One host" / "Put your space to work. Earn extra income by opening your doors to personal and professional gatherings in your area." / "List your space"; serta pola kartu listing ("Resort-like Desert Compound covered in Stone", "Alpine, CA", "5.0 (11)", "50 guests", "From $750 /hr, 8 hr min", dst.). TIDAK SATU PUN dari elemen itu yang terlihat di capture Screenfolio Fase 0. Build mengikuti FASE 0 (capture visual) sesuai instruksi tugas. Kemungkinan penyebab: capture Screenfolio adalah varian hero/search yang berbeda, atau live site berubah antara waktu capture Screenfolio dan fetch Tole. Perlu cek ulang live site untuk memastikan mana yang tampil saat ini — isi homepage live versi Tole TIDAK dibangun pada pass ini.
- Tepi paling bawah capture sedikit terpotong di viewport; tidak ada yang terlihat di bawah headline — isi/teks di dalam pita hitam (jika ada) tidak terverifikasi; tidak dibangun.
- Detail avatar header (foto/inisial/warna): tidak tercatat — replika memakai lingkaran netral sebagai stand-in.
- Item dropdown yang terpilih/highlight (jika ada): tidak tercatat.
- Perilaku tombol "Search →" setelah diklik dan halaman hasil: tidak teramati — tidak dibangun.
- Perilaku klik "Earn $50" / "Inbox" / "Bookings" / "Boards": tidak teramati — tautan dibangun tanpa navigasi yang dikarang.
- Perilaku header saat scroll: tidak tercatat (satu viewport, tanpa scroll teramati).
- Semua nilai hex: perkiraan visual dari capture, bukan dari stylesheet.
- Nama font: tidak dipublikasikan Aperture Journal One — headline digambarkan "condensed tebal", UI "sans-serif kecil yang bersih"; stack font di replika adalah pengganti terdekat, bukan nama font asli.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Alt text / kredit foto hero: tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login (Inbox, Bookings, Boards) dan halaman listing/detail venue: isi tidak teramati, tidak dibangun.
- Konten dinamis: saran lokasi dropdown adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: foto hero loft tidak bisa disalin mentah — replika memakai pengganti SVG/gradien dan mencatatnya sebagai perbedaan di laporan verifikasi.
- "Results powered by Mapline": atribusi Mapline di dropdown — disalin verbatim apa adanya.
