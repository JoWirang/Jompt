# SPESIFIKASI REPLIKA — Tomasz Novak Press
# URL: https://tomasznovakpress.example
# JENIS SITUS: Portofolio (studio desain independen, Neuchâtel, Swiss) — SATU URL, dua tampilan (WORK / INFO)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md (section "=== 2. Tomasz Novak Press ===",
# observasi live Fase 1) + ~/workspace/replika-website/onepagelove-fase-0-batch2-2026-11-22.md
# (Fase 0: jenis situs + peta situs). Halaman galeri One Page Love: https://tomasznovakpress.example

---

## 1. IDENTITAS
- Nama situs: Tomasz Novak Press — Studio Tomasz Novak Press Do (portofolio Tomasz Novak Press Do, art director dan graphic designer, Neuchâtel, Swiss)
- URL: https://tomasznovakpress.example (tautan galeri memakai https://tomasznovakpress.example)
- JENIS SITUS: Portofolio — galeri karya studio desain independen dengan filter kategori dan panel info studio. Bukan toko, bukan blog, bukan SaaS, bukan company profile panjang.
- Judul halaman saat loading (satu-satunya judul yang terekam): "Loading — Studio Tomasz Novak Press Do". Judul halaman setelah load selesai TIDAK terekam — lihat section 12.
- Tanggal observasi: 22 Nov 2026
- Halaman galeri One Page Love (https://tomasznovakpress.example) mendeskripsikan situs ini sebagai berikut (kutipan galeri, bukan teks situs live): "Tomasz Novak Press is the portfolio of Tomasz Novak Press Do, an art director and graphic designer based in Neuchâtel, Switzerland. Its playful interface works like a factory conveyor belt, where raw interface controls — switches, toggles and buttons — send project images tumbling down. Horizontal thumbnail rails, typography-heavy slides and a dense project index keep the focus on the work. Everything is monochrome apart from the colourful project imagery, which makes it feel both experimental and considered." Tech (menurut galeri): HTML, js. Typeface (menurut galeri): Styrene. Category (galeri): Experimental, Portfolio. Style (galeri): Horizontal Layout, Minimal, Typographic. Color (galeri): Black, White. Diterbitkan di galeri 6 Nov 2026; Love Letter #97.

## 2. PETA SITUS
- Arsitektur: SATU URL, DUA TAMPILAN dalam halaman yang diganti tombol WORK / INFO — URL tetap https://tomasznovakpress.example saat tampilan berganti. Bukan satu halaman panjang, bukan banyak halaman.
  - Tampilan WORK: 31 entri proyek ("Fig 01"–"Fig 31") dengan filter kategori.
  - Tampilan INFO: panel info studio dengan section 01 Studio, 02 Process, 03 Team, 04 Clients, 05 Contact.
- Tidak ada halaman terpisah yang terverifikasi dari homepage. URL detail tiap proyek (Fig) TIDAK terverifikasi dari homepage — tidak ada proyek individual (Fig) yang dibuka saat observasi.
- Tidak ada login, paywall, atau langganan.
- Tautan eksternal (teramati di panel INFO): "WhatsApp", "Telegram", "Instagram", "LinkedIn" (href tidak terverifikasi); email "hello@tomasznovakpress.example"; telepon "Studio: +41 78 725 44 05" (href tel: tidak terverifikasi).
- Sifat konten: sebagian besar STATIS (teks dan daftar proyek tetap) dengan animasi; elemen dinamis: jam live di top bar dan status OPEN/CLOSED live ("10:30 — CLOSED" saat observasi — snapshot, lihat section 12), toggle SOUND ON. Tanpa peta/3D. Teks Inggris (nama proyek/klien berbahasa Prancis); toggle NIGHT = dark mode (menurut Fase 0).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: off-white / pale-grey ~#F2F2F0 (perkiraan)
- Teks utama: hitam ~#000000
- Tombol: hitam (latar hitam, teks putih untuk tombol grup "FILTER PROJECTS") ~#000000
- Placeholder thumbnail yang belum termuat: abu-abu ~#C8C8C8 (perkiraan)
- Warna proyek: HANYA dari citra proyek (bukan palet situs) — poster hitam-putih, blok pink, ungu, teal/hijau, foto botol pink. Tidak ada warna aksen lain di antarmuka; antarmuka monokrom (hitam-putih) di luar citra proyek.
- Tidak ada hex yang diberikan research file — semua hex di atas adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Satu keluarga font: sans-serif yang bersih, polos, BERAT MEDIUM (teramati) di seluruh situs. Tidak ada serif, tidak ada display berat.
- Label dan tombol kecil huruf kapital semua: "MORE +", "WORK", "INFO", "FILTER PROJECTS".
- Judul proyek dalam sentence case (mis. "Vibration, 2026").
- Typeface menurut galeri One Page Love: Styrene (nama ini dari galeri, bukan terverifikasi dari stylesheet live).
- Radius sudut: tidak terekam secara eksplisit; tombol/filter tampil sebagai pil/kotak kecil — jangan mengarang nilai radius.
- Bayangan: tidak teramati.
- Garis pemisah: tidak dideskripsikan secara eksplisit dalam observasi — jangan ditambah di luar yang terlihat di build.

## 5. LAYOUT UMUM
- Layout: top bar tetap di atas, lalu baris filter, lalu area utama berupa rail horizontal (conveyor) yang bisa di-scroll secara horizontal. Bukan satu halaman panjang yang di-scroll vertikal.
- Top bar: satu baris, tiga zona — kiri "More +", tengah "WORK" (pressed/active) dan "INFO", kanan "—:— —", "CALL", "MAIL", "SOUND ON", "NIGHT".
- Di bawah top bar: tombol grup hitam "FILTER PROJECTS" dan satu baris kontrol filter (lihat §7.2).
- Area utama tampilan WORK: rail horizontal berisi slot-slot proyek bernomor "Fig 01" sampai "Fig 31".
- Tampilan INFO: panel penuh (overlay) di atas tampilan kerja, dibuka dengan mengklik INFO; saat panel terbuka, top bar menampilkan kontrol "CLOSE".
- Jarak antar-section dan padding sisi: tidak diukur dalam observasi — pakai jarak yang wajar dan konsisten dengan tampilan (jangan klaim sebagai ukuran terukur).

## 6. URUTAN SECTION PER HALAMAN
Tampilan WORK (atas ke bawah):
1. Top bar ("More +" / "WORK" / "INFO" / "—:— —" / "CALL" / "MAIL" / "SOUND ON" / "NIGHT")
2. Baris filter ("FILTER PROJECTS" + deretan filter)
3. Conveyor rail horizontal — slot Fig 01 sampai Fig 31

Tampilan INFO (panel overlay, dibuka dari top bar; urutan konten di dalam panel, atas ke bawah):
1. Judul panel: "I help bold brands stay bold."
2. Deskripsi studio (huruf kapital semua)
3. Paragraf "We cut the noise and keep the Tomasz Novak Press alive. …"
4. Deskripsi studio ("Founded by Tomasz Novak Press Do, …")
5. 01 Studio — (lihat §7.4; penomoran section menurut Fase 0)
6. 02 Process — empat langkah (Meet, Listen, Cut the noise, Make)
7. 03 Team — empat anggota
8. 04 Clients — indeks A–Z
9. 05 Contact — kontak + status "10:30 — CLOSED"

## 7. PER SECTION
### 7.1 Top bar
- Kiri: "More +" (tombol; huruf kapital M, "More" lalu spasi lalu "+").
- Tengah: "WORK" (pressed/active — tampil sebagai tombol yang ditekan/aktif) dan "INFO".
- Kanan, berurutan: "—:— —" (jam live — tampil sebagai strip dash saat observasi; ini SNAPSHOT, bukan jam yang dikarang), "CALL", "MAIL", "SOUND ON", "NIGHT".
- Saat panel INFO terbuka, top bar menampilkan kontrol "CLOSE" (menggantikan/menambah kontrol — posisi persis kontrol CLOSE tidak terekam; yang teramati: top bar berubah menampilkan "CLOSE").
- "CALL", "MAIL", "SOUND ON", "NIGHT" TIDAK diuji kliknya — perilakunya belum terverifikasi (lihat section 12).

### 7.2 Baris filter
- Tombol grup hitam: "FILTER PROJECTS".
- Deretan kontrol filter, berurutan persis: "ALL (31)", "SELECTED", "BRAND IDENTITY", "EDITORIAL", "WEB", "TYPE", "POSTER", "TYPEFACE", "PRINT", "MOTION", "IDENTITY", "LOGO", "MORE +", "INFO".
- Perilaku filter TIDAK diuji — tombol filter tidak diklik saat observasi, dan pemetaan tiap Fig ke kategori TIDAK terekam. Jangan mengarang pemetaan kategori (lihat section 12).

### 7.3 Conveyor rail — slot proyek Fig 01 sampai Fig 31
- Rail horizontal yang bisa di-scroll; tiap slot bernomor "Fig NN" + judul proyek + tahun, dalam format "Fig NN" lalu judul lalu tahun.
- Daftar lengkap, VERBATIM dari observasi (ejaan dan aksen disalin persis; "Velo Neuchatel" tanpa aksen di observasi, "Neuchâtel" dengan aksen):
  - Fig 01 "Vibration, 2026"
  - Fig 02 "Toujours, 2026"
  - Fig 03 "Chanel, 2026"
  - Fig 04 "Jury d'école, 2025"
  - Fig 05 "Velo Neuchatel, 2025"
  - Fig 06 "Les Mots du Corps, 2025"
  - Fig 07 "Paysage, 2024"
  - Fig 08 "Kinder Kindi, 2024"
  - Fig 09 "Bonsai, 2024"
  - Fig 10 "Wink, 2024"
  - Fig 11 "Neuchâtel, 2024"
  - Fig 12 "Le Colibri, 2024"
  - Fig 13 "Goutte d'Or, 2024"
  - Fig 14 "Jardin, 2023"
  - Fig 15 "Les Amis, 2023"
  - Fig 16 "Le Jardin, 2023"
  - Fig 17 "La Maison, 2023"
  - Fig 18 "Le Café, 2023"
  - Fig 19 "La Plage, 2023"
  - Fig 20 "Le Voyage, 2023"
  - Fig 21 "La Forêt, 2023"
  - Fig 22 "Le Lac, 2023"
  - Fig 23 "La Montagne, 2023"
  - Fig 24 "Le Désert, 2023"
  - Fig 25 "La Ville, 2023"
  - Fig 26 "Le Village, 2023"
  - Fig 27 "La Campagne, 2023"
  - Fig 28 "Le Château, 2023"
  - Fig 29 "La Tour, 2023"
  - Fig 30 "Le Pont, 2023"
  - Fig 31 "Le Parc, 2023"
- Jumlah total: 31 proyek — konsisten dengan "ALL (31)".
- Thumbnail: sebagian besar slot tampil sebagai persegi abu-abu kosong (placeholder) karena gambar belum termuat; hanya beberapa gambar yang sempat tampil: poster hitam-putih, blok pink, ungu dan teal, sebuah poster Chanel, dan sebuah foto botol pink. Pemetaan gambar ke nomor Fig TIDAK terekam (kecuali poster Chanel yang terasosiasi dengan Fig 03 "Chanel, 2026" berdasarkan judulnya — asosiasi ini masuk akal tapi tidak terverifikasi secara visual; lihat section 12).
- Gerakan "tumbling" conveyor yang dideskripsikan galeri One Page Love TIDAK teramati jelas sebagai gerakan berkelanjutan saat kunjungan — jangan membangun animasi gerak kontinu yang tidak teramati.
- TIDAK ADA: wordmark raksasa "Tomasz Novak Press" — wordmark besar "Tomasz Novak Press" yang terlihat di screenshot galeri One Page Love TIDAK terlihat di tampilan live selama kunjungan. Jangan tambahkan wordmark "Tomasz Novak Press" ke replika.

### 7.4 Panel INFO (overlay, dibuka dengan klik INFO)
- Panel penuh menutupi tampilan kerja; dibuka dengan mengklik "INFO"; ditutup dengan kontrol "CLOSE" di top bar.
- Judul panel: "I help bold brands stay bold."
- Deskripsi studio (huruf kapital semua, verbatim): "STUDIO Tomasz Novak Press DO IS AN INDEPENDENT BRANDING AND GRAPHIC DESIGN STUDIO IN NEUCHÂTEL, SWITZERLAND, FOCUSED ON BRANDING, WEB, AND PRINT."
- Paragraf (verbatim): "We cut the noise and keep the Tomasz Novak Press alive. We help brands express their essential nature — creating bold, clear, and effective design systems that are easy to use and hard to forget."
- Deskripsi studio (verbatim): "Founded by Tomasz Novak Press Do, Tomasz Novak Press is a small studio built around one belief: creativity grows best in the wild. From the Swiss Jura to global brands, we grow designs like gardens — shaped by curiosity, instinct, and precision."
- 01 Studio: isi section ini adalah deskripsi studio di atas (penomoran 01–05 menurut Fase 0; pemetaan judul section ke teks mengikuti Fase 0).
- 02 Process — empat langkah, verbatim:
  - "Meet — We start by listening, really listening, to understand your story, goals, and audience."
  - "Listen — From listening comes vision: we explore, question, and define a clear direction."
  - "Cut the noise — We simplify. Strip the unnecessary. Keep only what carries meaning."
  - "Make — Then we design, build, and deliver. Boldly, precisely, and with care."
- Kapabilitas beserta jumlah (verbatim; letak persisnya di dalam panel — apakah di bawah Process atau section sendiri — tidak terekam; dicantumkan di sini apa adanya):
  - "Branding (12)", "Editorial (9)", "Web (7)", "Motion (5)", "Type (4)", "Print (3)", "Strategy (2)", "Art direction (1)".
- 03 Team — empat anggota, verbatim:
  - "Tomasz Novak Press D — Founder & Art Director"
  - "Clara I — Designer"
  - "Pierre N — Developer"
  - "Bastien B — Motion Designer"
- 04 Clients — indeks A–Z, verbatim (satu nama per huruf):
  - "Adrien P", "Blabla B", "Chanel C", "Dior D", "Evelyne E", "Fleur F", "Galerie G", "Hôtel H", "Isabelle I", "Julien J", "Kiosque K", "Lac L", "Maison M", "Neuchâtel N", "Olive O", "Paris P", "Quartier Q", "Rouge R", "Suisse S", "Tissot T", "Ulysse U", "Ville V", "Wink W", "Xavier X", "Tomasz Novak Press Y", "Zürich Z".
- 05 Contact — verbatim:
  - "New business: hello@tomasznovakpress.example"
  - "Studio: +41 78 725 44 05"
  - "Falaises 14, 2000 Neuchâtel"
  - "WhatsApp", "Telegram", "Instagram", "LinkedIn"
  - Baris status: "10:30 — CLOSED" (SNAPSHOT saat observasi — jam dan status ini adalah nilai yang teramati, bukan nilai live yang dikarang; lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Toggle WORK / INFO: mengganti tampilan dalam halaman yang sama (URL tetap). WORK = tampilan default (tombol WORK pressed/active). INFO = panel overlay penuh; saat terbuka, top bar menampilkan kontrol "CLOSE". Klik "CLOSE" (atau "WORK") mengembalikan tampilan WORK.
- Filter row: deretan tombol filter (lihat §7.2). Perilaku klik TIDAK terverifikasi — jangan mengarang pemetaan kategori per Fig.
- Conveyor rail: horizontal scroll (rail bisa di-scroll ke samping). Gerakan "tumbling" berkelanjutan TIDAK teramati — jangan dibangun sebagai animasi gerak kontinu.
- Loading: halaman termuat lambat (judul "Loading — Studio Tomasz Novak Press Do"); rail conveyor muncul setelah ~10 detik. Tidak ada deskripsi visual loader (warna/bentuk/teks loader) yang terekam — jangan mengarang tampilan loader.
- Kontrol top bar kanan: "CALL", "MAIL", "SOUND ON", "NIGHT" — TIDAK diuji; "NIGHT" menurut Fase 0 adalah toggle dark mode (tidak terverifikasi lewat klik). "More +" — TIDAK diuji.
- State komponen: loading state teramati (judul loading + rail muncul setelah ~10 detik; banyak thumbnail tetap placeholder abu-abu). Empty/no-data, error, disabled state: tidak ada/tidak teramati di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state: teramati pada "WORK" (pressed/active) saat tampilan WORK aktif.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Toggle WORK/INFO | klik | Klik INFO membuka panel overlay penuh dan top bar menampilkan kontrol "CLOSE"; klik CLOSE/WORK kembali ke WORK — terverifikasi dari riset Fase 1, tetapi tidak diuji ulang di observasi batch 6 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik INFO di observasi live, catat apakah panel overlay terbuka dan top bar menampilkan CLOSE |
| 2 | Drag-pan canvas "Tomasz Novak Press" (rail horizontal) | drag | Canvas horizontal lebar berisi gambar proyek besar mengikuti pointer 1:1 selama drag dan tetap di tempat dilepas; drag ke kiri mengungkap Fig. 06 — Smiling Bee (balon lebah kuning) dan Fig. 27 — Old Lady (potret saat senja) di samping Fig. 23; track dotted scrollbar ada di bawah strip thumbnail dan di bawah canvas besar, thumb di ujung kiri; tidak ada inertia setelah dilepas | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Loading screen | load | Layar putih: "Tomasz Novak Press Do" dan "Tomasz Novak Press" dengan loading bar bertitik; huruf S, T, U, D dari "STUDIO" tertangkap tersebar dalam busur diagonal di atas "Tomasz Novak Press Do", jatuh/tumbling ke tempatnya; teks status "Loading — Studio Tomasz Novak Press Do"; loading screen berganti ke situs penuh dalam window pengukuran 7,8 detik (setelah waktu load yang sudah berjalan dan tidak diketahui) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Gerakan "tumbling" conveyor | auto | Tidak ada gerakan tumbling kontinu di rail — canvas hanya bergerak lewat drag-pan (baris 2); "tumbling" yang teramati adalah huruf STUDIO yang jatuh di loading screen (baris 3) | tidak tercatat | TIDAK terverifikasi di observasi |
| 5 | Filter proyek | klik | Klik pill "POSTER 06": pill langsung berubah hitam dengan outline pink (state pressed/active); strip thumbnail menciut dari 31 thumbnail jadi ~6 thumbnail yang berjarak lebar (6 figur poster); canvas besar menampilkan figur poster (Fig. 27, Fig. 06). Transisi antara dua state tidak tertangkap frame-by-frame; before/after terkonfirmasi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Toggle NIGHT (dark mode) | klik | Menurut Fase 0 adalah dark mode; tidak dites di batch 6 — klik ditolak ("covered") karena kontrol di luar layar/tertutup setelah scroll Home, dan sisi kanan header tidak terlihat di beberapa capture | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik NIGHT, catat perubahan tema |
| 7 | Toggle SOUND ON | klik | Sengaja tidak diklik di batch 6 (audio) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik SOUND ON, catat apakah ada suara |
| 8 | Jam live top bar | waktu | Sisi kanan header (jam, CLOSED, CALL, MAIL, SOUND ON, NIGHT) tidak terlihat di beberapa capture batch 6; jam tidak terbaca | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati jam top bar sampai terbaca, catat apakah berdetak live |
| 9 | Status OPEN/CLOSED live | waktu | Status tidak terbaca di capture batch 6 (sisi kanan header tidak terlihat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati status di jam buka berbeda, catat apakah berubah live |
| 10 | Tombol CALL/MAIL/More + | klik | Tidak diuji di batch 6 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap kontrol, catat aksinya |
| 11 | Load completion (seluruh viewport berubah sekaligus) | load selesai | Filter pill (WORK pink, INFO, ALL 31, ART DIRECTION 03 … MOTION 02), strip horizontal 31 thumbnail proyek dengan dotted scrollbar, dan gambar proyek besar (Fig. 23 — Légende du temps, tiga poster merah di dinding) muncul sekaligus; perubahan pixel terukur 50,94% dari pixel yang di-sample selama 7,8 detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Thumbnail hover / klik | hover, klik | Hover lalu klik "Fig. 06 — Smiling Bee" TIDAK menukar gambar besar — gambar besar tetap di Fig. 23 di capture langsung; figur-figur hidup di canvas yang bisa di-pan, bukan menukar gambar hero; figur yang diklik ada di luar layar kiri dan hanya terungkap oleh drag berikutnya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Kontrol kanan header hilang dari tampilan | scroll/pan | Kontrol kanan atas header kadang hilang dari tampilan; penyebab persis (horizontal overflow canvas lebar) tidak ditentukan | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: klik "INFO" → panel info terbuka; klik "CLOSE" → kembali ke tampilan WORK. Scroll horizontal pada rail proyek.
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK terekam dalam research file — desktop/tablet/mobile BELUM TERVERIFIKASI secara eksplisit. Jangan asumsikan layout mobile dari layout desktop. Replika memakai layout yang sama dengan fallback responsif dasar (rail tetap bisa di-scroll horizontal di layar sempit); fallback ini adalah ASUMSI, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada wordmark raksasa "Tomasz Novak Press" di tampilan live (hanya ada di screenshot galeri) — jangan ditambahkan.
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di tampilan WORK selain kontrol yang tercatat (More +, filter, CALL/MAIL/SOUND ON/NIGHT).
- Tidak ada popup, modal (selain panel INFO itu sendiri), atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada sort/search; tidak ada video player, audio (selain toggle SOUND ON yang perilakunya tidak terverifikasi), peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada halaman proyek individual yang terverifikasi dari homepage (tidak ada proyek Fig yang dibuka).

## 12. YANG BELUM PASTI
- Judul halaman setelah load selesai — hanya judul saat loading ("Loading — Studio Tomasz Novak Press Do") yang terekam. Replika memakai judul itu apa adanya; judul final yang sebenarnya belum terverifikasi.
- Jam live top bar — saat observasi tampil "—:— —". Di replika dicatat sebagai SNAPSHOT persis itu; jangan diganti dengan jam hasil karangan. Apakah jam itu seharusnya berdetak live (Fase 0 menyebut "jam live") belum terverifikasi lewat tampilan yang terbaca.
- Status "10:30 — CLOSED" — snapshot saat observasi. Nilai live (OPEN/CLOSED) berubah mengikuti jam buka studio; replika menampilkan nilai snapshot, bukan status live.
- Perilaku klik filter (ALL (31), SELECTED, BRAND IDENTITY, dst.) — tidak diuji; pemetaan tiap Fig ke kategori tidak terekam. Replika menampilkan tombol filter apa adanya tanpa pemetaan kategori yang dikarang.
- Perilaku klik "CALL", "MAIL", "SOUND ON", "NIGHT", "More +" — tidak diuji. "NIGHT" menurut Fase 0 adalah dark mode; belum terverifikasi lewat klik. Href tel:/mailto: untuk CALL/MAIL tidak terverifikasi.
- Posisi persis kontrol "CLOSE" di top bar saat panel INFO terbuka — hanya teramati bahwa top bar berubah menampilkan "CLOSE".
- Pemetaan gambar ke nomor Fig — sebagian besar thumbnail berupa placeholder abu-abu; hanya beberapa gambar yang tampil (poster hitam-putih, blok pink/ungu/teal, poster Chanel, foto botol pink) tanpa pemetaan nomor yang terekam. Poster Chanel diasosiasikan dengan Fig 03 berdasarkan judul — asosiasi ini belum terverifikasi secara visual.
- Gerakan "tumbling" conveyor — dideskripsikan galeri, tidak teramati jelas sebagai gerakan berkelanjutan saat kunjungan.
- KONFLIK CATATAN: Fase 0 menyebut contoh entri proyek "Du Rhône, Chanel, Platéosaure" — "Du Rhône" dan "Platéosaure" TIDAK muncul dalam daftar verbatim Fig 01–31 di research file Fase 1. Spesifikasi ini mengikuti daftar verbatim Fase 1; contoh Fase 0 dicatat di sini sebagai konflik yang perlu dicek ulang di situs asli.
- Letak persis daftar kapabilitas beserta jumlah di dalam panel INFO (di bawah Process atau section sendiri) — tidak terekam.
- Urutan tampil section 01–05 di dalam panel INFO mengikuti Fase 0; susunan visual persisnya (satu kolom vs multi-kolom) tidak terekam.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto/gambar berhak cipta: semua citra proyek tidak bisa disalin mentah — replika memakai pengganti paling mirip (blok warna/persegi abu-abu sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- REVISI 23 Nov 2026 (observasi live batch 6, cloud browser — hanya §8A yang diperbarui; §1–§7 dan §11 TIDAK diubah):
  - Gerakan "tumbling" conveyor (deskripsi galeri One Page Love) TIDAK terverifikasi di observasi: tidak ada gerakan kontinu di rail; canvas hanya bergerak lewat drag-pan 1:1 tanpa inertia. "Tumbling" yang teramati adalah huruf S/T/U/D dari "STUDIO" yang jatuh ke tempatnya di loading screen.
  - Durasi loading "~10 detik sampai rail muncul" (riset Fase 1) tidak terkonfirmasi: loading screen berganti ke situs penuh dalam window pengukuran 7,8 detik setelah waktu load yang sudah berjalan dan tidak diketahui; durasi persis tidak tercatat.
  - Filter: klaim lama "perilaku klik tidak terverifikasi" sudah tidak berlaku — klik "POSTER 06" terverifikasi live (pill hitam outline pink, strip 31 → ~6 thumbnail, canvas menampilkan figur poster). Label pill live memakai hitungan ("POSTER 06", "ART DIRECTION 03", "MOTION 02", "ALL 31"), berbeda dengan daftar filter §7.2 yang tanpa hitungan kecuali ALL (31) — perlu cek ulang daftar filter live.
  - Klik thumbnail TIDAK menukar gambar besar (teramati live): gambar besar tetap di Fig. 23 setelah klik Fig. 06; figur hidup di canvas yang bisa di-pan. Model "klik thumbnail → ganti gambar" tidak berlaku.
  - Toggle WORK/INFO, NIGHT, SOUND ON, jam live, status OPEN/CLOSED, CALL/MAIL/More + tidak diuji atau tidak terbaca di batch 6 — statusnya BELUM TERAMATI (bukan dibantah; WORK/INFO sebelumnya terverifikasi dari riset Fase 1).
  - KONFLIK JUDUL FIG: batch 6 mencatat Fig. 23 "Légende du temps", Fig. 06 "Smiling Bee", Fig. 27 "Old Lady" — ketiganya tidak cocok dengan daftar verbatim Fase 1 di §7.3 ("La Montagne, 2023" / "Les Mots du Corps, 2025" / "La Campagne, 2023"). Daftar §7.3 TIDAK diubah di revisi ini (aturan verbatim Moy; revisi ini hanya §8A) — perlu observasi ulang khusus untuk memverifikasi daftar judul Fig live sebelum mengubah §7.3 atau build.
  - Kontrol kanan header (jam, CLOSED, CALL, MAIL, SOUND ON, NIGHT) kadang hilang dari tampilan; penyebab tidak ditentukan.
  - Gambar proyek bukan elemen <img> biasa (0 gambar HTML ter-decode selama inspeksi); mekanisme render tidak teridentifikasi; tidak ada nama library, video, atau elemen canvas di halaman.
