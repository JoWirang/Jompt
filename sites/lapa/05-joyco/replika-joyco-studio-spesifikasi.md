# SPESIFIKASI REPLIKA — Elena Vance North (elenavancenorth.example)
# URL: https://elenavancenorth.example
# JENIS SITUS: Company profile / landing page (studio kreatif, "Design & Development as a Service")
# Tanggal observasi: 22 Nov 2026, 14:51–15:04 WIB (research Fase 1) dan 19:06–19:09 WIB (Fase 0)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2026-11-22.md (§5 Elena Vance North) dan
# ~/workspace/replika-website/lapa-fase-0-batch1-2026-11-22.md (§5 Elena Vance North).
# Lapa: https://elenavancenorth.example
# Peringatan: catatan observasi untuk situs ini SINGKAT — satu bullet research +
# satu bagian Fase 0. Banyak detail (teks manifesto lengkap, tag layanan dan tahun
# tiap baris Featured Work, isi halaman Showcase/Blog/Hub/About) TIDAK terekam
# verbatim; semuanya dicatat di section 12 dan TIDAK dikarang di dokumen ini.

---

## 1. IDENTITAS
- Nama situs: Elena Vance North
- URL: https://elenavancenorth.example
- JENIS SITUS: Company profile / landing page — studio kreatif, "Design & Development as a Service". Bukan toko, bukan SaaS, bukan blog murni (ada blog sebagai bagian), bukan portofolio perorangan.
- Kategori Lapa: Studio, Design, Software, Technology, Portfolio, 3D.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage (/) halaman utama.
- Navigasi header (Fase 0): Showcase → /showcase/, Blog → /blog/, Hub → /hub/, Agents & CEOs (tautan footer, URL tidak terverifikasi dari homepage), About → /about, Contact → /contact.
- Navigasi bar bawah fixed (research Fase 1): Work, About, Services, Open Code, Journal — plus tombol hitam "Reach out now" dan toggle "SOUND: OFF/ON".
- Footer mengulang: Showcase, Blog, Hub, Agents & CEOs, About, Contact, Developers, Privacy.
- Hierarki:
  - Home → Showcase → 11 halaman proyek (5 ditampilkan di homepage: Jot, Stems, Pika, In The Mood For Games, My Mind)
  - Home → Blog → 7 artikel (mis. seri "Agents & CEOs", Nov 2026)
  - Home → Hub
- Halaman mana yang ditiru dulu: homepage + Showcase + satu halaman proyek + About (sesuai Fase 0).
- Tidak ada login, paywall, atau langganan di mana pun.
- Sifat konten: STATIS (konten portfolio/blog). Tidak ada harga live, stok, atau feed API.
- Hero berupa karya WebGL/canvas interaktif — saat observasi masih "Waiting…" / memuat bentuk biru; isi scene WebGL TIDAK terverifikasi.
- Audio: YA — toggle Sound OFF/ON (berubah ke ON selama kunjungan). Letak toggle tidak sepenuhnya pasti: research menempatkannya bersama bar bawah fixed; Fase 0 menyebutnya "di header" — lihat §12.
- Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang (desain abu terang/biru).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: abu terang ~#E5E5E5–#EDEDED (perkiraan) dengan garis diagonal halus
- Aksen biru murni: ~#0000FF (perkiraan) — dipakai pada: bar ticker, kotak nomor baris Featured Work, baris Featured Work saat hover (biru solid, teks putih)
- Teks utama: hitam ~#000000 — logo geometris Elena Vance North dan wordmark "Elena Vance North" hitam tebal
- Teks ticker: putih ~#FFFFFF, tebal, di atas bar biru
- Bar bawah fixed: putih ~#FFFFFF
- Tombol "Reach out now": hitam ~#000000 (teks putih — warna teks tombol tidak terekam eksplisit; lihat §12)
- Sudut: tajam (sharp-cornered) — tabel Featured Work bersudut tajam

## 4. TIPOGRAFI
- Typeface: neutral grotesk sans (tercatat di Lapa).
- Wordmark "Elena Vance North": hitam TEBAL (heavy black) — berat tebal teramati.
- Teks ticker: putih TEBAL (bold).
- Teks lain: berat font tidak terekam per elemen — jangan menebak berat di luar yang tercatat di atas; pakai neutral grotesk sans regular/bold sesuai konteks teramati (ticker bold, wordmark heavy).
- Radius sudut: ~0 — sudut tajam (tabel Featured Work bersudut tajam).

## 5. LAYOUT UMUM
- Latar abu terang dengan garis diagonal halus di seluruh halaman.
- Hero: logo geometris Elena Vance North hitam raksasa + wordmark "Elena Vance North" hitam tebal; label "Waiting..." di tengah hero (WebGL hero sedang loading).
- Bar ticker biru murni membentang penuh (marquee).
- Bar bawah PUTIH FIXED berisi nav (Work, About, Services, Open Code, Journal) + tombol hitam "Reach out now", plus toggle "SOUND: OFF/ON".
- Di bawah hero: section "Featured Work" sebagai tabel bersudut tajam.
- Lebar maksimum, padding sisi, dan jarak antar-section TIDAK terekam — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai yang teramati):
1. Hero — logo geometris Elena Vance North raksasa + wordmark "Elena Vance North" + label "Waiting..." (WebGL loading)
2. Bar ticker biru — "A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —"
3. "Featured Work" — tabel 16 baris (01–16)
4. Manifesto — teks dengan underline-tooltips ("rebels", "no PMs or HR", "human")
5. CTA — "Hire the squad" / "Talk to a human"
6. Footer — Showcase, Blog, Hub, Agents & CEOs, About, Contact, Developers, Privacy
7. Bar bawah putih FIXED — nav (Work, About, Services, Open Code, Journal) + "Reach out now" + toggle "SOUND: OFF/ON" (tetap terlihat selama kunjungan)
- CATATAN: urutan pasti manifesto dan CTA terhadap Featured Work dan footer TIDAK terekam eksplisit — urutan di atas mengikuti urutan penyebutan di catatan research; lihat §12.
- Halaman Showcase: daftar 11 halaman proyek — isi detailnya TIDAK terekam; lihat §12.
- Halaman proyek (satu halaman): TIDAK terekam; lihat §12.
- Halaman About: TIDAK terekam; lihat §12.
- Halaman Blog (7 artikel, mis. seri "Agents & CEOs", Nov 2026), Hub, Contact: TIDAK terekam; lihat §12.

## 7. PER SECTION
### 7.1 Hero
- Latar: abu terang dengan garis diagonal halus.
- Logo geometris Elena Vance North hitam RAKSASA + wordmark "Elena Vance North" hitam tebal.
- Label di TENGAH hero: "Waiting..." — hero WebGL sedang loading saat capture.
- Hero WebGL/canvas interaktif: isinya TIDAK terverifikasi — saat observasi hanya terlihat label "Waiting…" dan bentuk biru yang sedang memuat. JANGAN dikarang.
- Tombol di hero: TIDAK terekam — jangan tambah tombol di hero.

### 7.2 Bar ticker (marquee biru)
- Bar biru murni ~#0000FF, teks putih TEBAL, marquee berjalan.
- Teks verbatim: "A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —"
- Tanda baca persis seperti di atas: em dash "—" setelah "REBELS" dan di akhir, bullet "•" di antara "3D", "MOTION", "DEVELOPMENT", "DESIGN".

### 7.3 Bar bawah fixed (putih)
- Bar putih FIXED di bawah layar, tetap terlihat selama kunjungan.
- Nav, berurutan: "Work" / "About" / "Services" / "Open Code" / "Journal".
- Tombol hitam: "Reach out now".
- Toggle: "SOUND: OFF/ON" — saat kunjungan berubah dari OFF ke ON (teramati berubah ke ON selama kunjungan).
- Href tiap item nav bar bawah TIDAK terekam — lihat §12.

### 7.4 Featured Work
- Judul section: "Featured Work".
- Bentuk: tabel bersudut tajam (sharp-cornered table).
- Pola baris: nomor di dalam KOTAK BIRU + judul proyek + tag layanan + tahun.
- Baris (nomor + judul, verbatim):
  - 01 Anomark
  - 02 Nexum
  - 03 Lumen Labs
  - 04 Finch Sweep
  - 05 Grovewell
  - 06 Yours
  - 07 Tonal
  - 08 Clymb
  - 09 Pika
  - 10 Noa
  - 11 X
  - 12 Tonic
  - 13 Noosaa
  - 14 Flossum
  - 15 Replix
  - 16 Bridgely
- Tag layanan dan tahun tiap baris: TIDAK terekam di catatan (hanya disebutkan "dengan judul, tag layanan, dan tahun") — JANGAN dikarang; di replika kolom tag/tahun ditandai tidak terverifikasi (lihat laporan beda).
- Hover: baris yang di-hover berubah BIRU SOLID dengan teks PUTIH. Baris Anomark terekam dalam keadaan itu (hovered, biru solid, teks putih).
- Gambar/thumbnail tiap baris: TIDAK terekam — jangan tambah gambar yang tidak teramati.

### 7.5 Manifesto (teks dengan underline-tooltips)
- Teks manifesto memakai underline-tooltips: kata-kata yang digarisbawahi, saat di-hover menampilkan pop-up definisi.
- Kata yang teramati memiliki tooltip: "rebels", "no PMs or HR", "human".
- Isi pop-up definisi yang terekam (satu-satunya kutipan manifesto yang terverifikasi, verbatim, dengan awal terpotong seperti tercatat): "…No account managers. No endless meetings. You talk straight to the people building your product."
- Kata mana dari ketiga kata di atas yang memunculkan kutipan itu TIDAK terekam eksplisit — kutipan ini tentang tidak adanya account manager / pertemuan tanpa akhir, sesuai dengan kata "no PMs or HR"; lihat §12.
- Teks manifesto LENGKAP tidak terekam — JANGAN dikarang. Di replika, hanya kata-kata tooltip yang teramati ("rebels", "no PMs or HR", "human") dan kutipan definisi di atas yang dipakai; sisa kalimat manifesto ditandai tidak terverifikasi.

### 7.6 CTA
- CTA studio (tanpa pricing — studio, bukan produk): "Hire the squad" dan "Talk to a human".
- Posisi dan bentuk persis CTA ini (tombol? tautan teks? di section mana?) TIDAK terekam — lihat §12. Jangan tambah bentuk CTA lain.

### 7.7 Footer
- Tautan footer, berurutan seperti tercatat: Showcase, Blog, Hub, Agents & CEOs, About, Contact, Developers, Privacy.
- URL "Agents & CEOs" TIDAK terverifikasi dari homepage.
- Baris copyright, alamat, email, telepon, dan tautan sosial media TIDAK terekam — jangan ditambah; lihat §12.

### 7.8 Halaman Showcase (/showcase/)
- Daftar 11 halaman proyek. Judul 5 proyek yang ditampilkan di homepage: Jot, Stems, Pika, In The Mood For Games, My Mind.
- 6 judul proyek Showcase lainnya TIDAK terekam — lihat §12.
- Layout dan teks halaman Showcase TIDAK terekam.

### 7.9 Halaman proyek (satu halaman)
- TIDAK terekam — judul, isi, gambar, dan strukturnya tidak ada di catatan; lihat §12.

### 7.10 Halaman About (/about)
- TIDAK terekam — isi dan strukturnya tidak ada di catatan; lihat §12.

### 7.11 Halaman Blog (/blog/), Hub (/hub/), Contact (/contact)
- Blog: 7 artikel, termasuk seri "Agents & CEOs", Nov 2026. Judul artikel, tanggal, dan isi TIDAK terekam.
- Hub: TIDAK terekam.
- Contact: TIDAK terekam.

## 8. KOMPONEN & INTERAKSI
- Ticker biru: MARQUEE — teks berjalan ("A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —").
- Baris Featured Work: HOVER-TO-BLUE — baris yang di-hover berubah biru solid dengan teks putih. Bukan accordion, bukan carousel; semua 16 baris tampil sekaligus sebagai tabel.
- Tooltip definisi manifesto: HOVER pada kata yang digarisbawahi ("rebels", "no PMs or HR", "human") menampilkan pop-up definisi. Isi pop-up yang terverifikasi: "…No account managers. No endless meetings. You talk straight to the people building your product."
- Toggle SOUND: "SOUND: OFF/ON" — dapat diubah; teramati berubah ke ON selama kunjungan. Perilaku audio sebenarnya (apakah ada suara yang diputar) TIDAK terverifikasi.
- Hero WebGL: interaktif, tapi saat capture masih "Waiting…" — isi scene dan interaksi di dalam scene TIDAK terverifikasi.
- Bar bawah: FIXED — tetap terlihat selama kunjungan.
- State komponen: loading state teramati (hero "Waiting..."). Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK ada yang teramati — jangan ditambah.
- Hover pada tautan nav/footer: tidak diverifikasi sistematis.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ticker biru (marquee) | auto | Riset lama mencatat teks "A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —" berjalan di bar biru; observasi live batch 13: strip ticker ada di posisi identik di capture selisih ~15 detik — tidak ada gerakan marquee yang terdeteksi (lihat juga konflik isi ticker di §12) | tidak tercatat | TIDAK terverifikasi di observasi |
| 2 | Hover-to-blue kartu proyek Featured Work | hover | Hover kartu "Inkwell" mengubah header dan bar caption-nya jadi biru solid dengan teks putih dan memperbesar gambar kartu; live Featured Work berupa 5 kartu (Inkwell, Elena Vance North Jam, Saber, Anomark, Project W), "See All 11" — bukan tabel 16 baris seperti di spesifikasi lama (lihat §12) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 3 | Tooltip definisi manifesto | hover | Pop-up definisi muncul saat hover kata yang digarisbawahi ("rebels", "no PMs or HR", "human") | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Toggle SOUND OFF/ON | klik | Label terbaca "SOUND: OFF" di capture pertama dan "SOUND: ON" (pressed) setelah loading, padahal TIDAK diklik; apakah ada audio yang benar-benar main tidak bisa diverifikasi dan tidak diklaim | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 5 | Bar bawah fixed | scroll | Bar bawah tetap terlihat selama kunjungan saat halaman di-scroll | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Hero WebGL — load dan render scene 3D | load | Hero hanya menampilkan "Waiting..." di tengah dan butuh ~15 detik untuk me-render scene 3D (menara robot biru, skateboard, boombox, tiang telegraf, puing di atas hijau pucat) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 7 | Hero — gerakan kontinu | auto | Sampling perubahan piksel ~8,8 detik mencatat 0,00% piksel berubah — tidak ada gerakan kontinu yang terdeteksi di hero | tidak tercatat | TIDAK terverifikasi di observasi |
| 8 | Hero — parallax pointer | pointer | Menggerakkan pointer di hero tidak menghasilkan pergeseran parallax yang terlihat | tidak tercatat | TIDAK terverifikasi di observasi |
| 9 | Scroll homepage normal, tanpa pinning | scroll | Scroll halaman normal ke "Featured Work" — tidak ada pinning yang teramati di homepage | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 10 | Loader halaman proyek "Raking the Leaves…" | klik | Klik "Inkwell" navigasi ke /showcase/lettra; loader "Raking the Leaves…" (logo bunga) tampil saat media termuat, lalu tabel meta (Client: Inkwell; Discipline: Branding, 3D, Design engineering, Development, UI; Link: https://elenavancenorth.example Year: 2026) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 11 | Video hero Inkwell | auto | Video hero main: pohon merah di bukit di bawah daun yang jatuh, "Typography, unbound." | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 12 | Compare slider "TEXTURED / VIEWPORT" | drag | Slider compare ada di halaman Inkwell pada posisi 50; interaksi drag belum diuji di sesi ini | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 13 | Video "HOVER TO PLAY" (halaman Inkwell) | hover | Video berlabel "HOVER TO PLAY" ada di halaman Inkwell; apakah video mulai main saat di-hover belum diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover video, catat apakah video mulai main dan berhenti saat pointer pergi |
| 14 | 3D interaktif "Animations" — orbit model (halaman Inkwell) | drag | Section "Drag to orbit…" masih "[LOADING 3D MODEL…]" dengan tombol Zoom in / Zoom out / Reset view yang disabled setelah 12 detik — model tidak selesai load di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tunggu model 3D selesai load, uji drag orbit serta tombol Zoom in / Zoom out / Reset view |
| 15 | Hover pada tautan nav/footer | hover | Hover pada tautan nav/footer tidak diverifikasi sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tautan nav dan footer, catat efeknya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur yang teramati: navigasi — klik nav header/bar bawah/footer → halaman Showcase/Blog/Hub/About/Contact; klik baris Featured Work → halaman proyek (tujuan klik baris TIDAK terverifikasi satu per satu — lihat §12); klik "Reach out now" → TIDAK terekam tujuannya.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK terekam (research tidak mencatat resolusi layar). Layout desktop/tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari catatan yang ada. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan beda.

## 11. YANG TIDAK ADA
- Tidak ada pricing — studio; tidak ada halaman harga, tidak ada harga produk/layanan.
- Tidak ada form yang teramati (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout.
- Tidak ada pagination, "load more", atau infinite scroll yang teramati; tidak ada filter/sort/search yang teramati.
- Tidak ada video player, peta, atau embed sosial yang teramati; tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tombol "back to top" yang teramati.

## 12. YANG BELUM PASTI
- ISI HERO WEBGL: saat capture masih "Waiting…" — isi scene WebGL (bentuk biru yang sedang memuat) TIDAK terverifikasi. Jangan karang isi scene. Di replika diganti panel pengganti (label "Waiting..." + bentuk biru abstrak) dan dicatat sebagai perbedaan.
- TEKS MANIFESTO LENGKAP: hanya tiga kata tooltip ("rebels", "no PMs or HR", "human") dan satu kutipan definisi ("…No account managers. No endless meetings. You talk straight to the people building your product.") yang terekam. Kalimat manifesto lengkap, urutan kata, dan pemetaan kutipan ke kata tooltip yang mana (kemungkinan "no PMs or HR", tapi tidak terkonfirmasi) TIDAK terverifikasi.
- TAG LAYANAN DAN TAHUN tiap baris Featured Work (01–16): hanya judul dan nomor yang terekam; tag dan tahun TIDAK terekam — jangan dikarang.
- KONFLIK / KETIDAKCOCOKAN YANG PERLU DICEK ULANG: (1) Featured Work menampilkan 16 proyek, tetapi Showcase hanya punya 11 halaman proyek — 5 judul (Jot, Stems, In The Mood For Games, My Mind, dan satu lagi dari 11) tidak ada di daftar 16 baris Featured Work, sementara "Pika" ada di keduanya. Apakah daftar 16 baris itu seluruhnya menaut ke halaman proyek, atau sebagian hanya entri tabel, TIDAK terverifikasi. (2) Ada DUA set nav: header (Showcase, Blog, Hub, Agents & CEOs, About, Contact) dan bar bawah fixed (Work, About, Services, Open Code, Journal) — hubungan keduanya (apakah "Work" = Showcase, dsb.) TIDAK terverifikasi. (3) Letak toggle SOUND: research menempatkannya bersama bar bawah; Fase 0 menyebutnya "di header".
- KONFLIK OBSERVASI LIVE 23 NOV 2026 (batch 13) vs RISET LAMA: (a) Ticker biru: riset mencatat marquee berjalan dengan teks "A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —"; live 23 Nov strip ticker berisi item berbeda ("0800-333-NORTH", "[The new generation of rebels]", "[34°36′14″S 58°22′53″W]", "2026©") dan berada di posisi identik ~15 detik berselang — tidak ada gerakan marquee yang terdeteksi. (b) Featured Work: spesifikasi lama mencatat tabel 16 baris; live 23 Nov menampilkan 5 kartu proyek (Inkwell, Elena Vance North Jam, Saber, Anomark, Project W) dengan "See All 11". (c) Toggle SOUND berubah OFF → ON tanpa diklik selama loading; audio tetap tidak terverifikasi. Situs mungkin sudah di-redesign sejak observasi 22 Nov — perlu observasi ulang menyeluruh sebelum build diperbaiki.
- POSISI DAN BENTUK CTA "Hire the squad" / "Talk to a human": TIDAK terekam (tombol? tautan? section mana?).
- ISI HALAMAN SHOWCASE (11 judul proyek lengkap, layout), HALAMAN PROYEK (judul/isi/gambar), ABOUT, BLOG (7 judul artikel + tanggal + isi), HUB, CONTACT: TIDAK terekam sama sekali di catatan yang tersedia. Halaman-halaman ini di replika dibangun sebagai kerangka minimal dari peta situs Fase 0 (judul + tautan navigasi yang terverifikasi) dan ditandai sebagai tidak terverifikasi di laporan beda.
- HREF tiap item nav bar bawah (Work, About, Services, Open Code, Journal), tujuan klik "Reach out now", dan tujuan klik tiap baris Featured Work: TIDAK terverifikasi satu per satu.
- URL "Agents & CEOs": TIDAK terverifikasi dari homepage.
- FOOTER: baris copyright, alamat, email, telepon, sosial media TIDAK terekam.
- WARNA TEKS tombol "Reach out now" (putih di atas hitam diasumsikan, tidak terekam eksplisit), lebar maksimum, padding sisi, jarak antar-section, dan ukuran viewport observasi: TIDAK terekam.
- PERILAKU AUDIO toggle SOUND: apakah ada suara yang benar-benar diputar saat ON — TIDAK terverifikasi.
- PERILAKU TABLET/MOBILE: belum terverifikasi.
- GAMBAR/THUMBNAIL proyek: tidak ada yang terekam — replika memakai pengganti abstrak (bentuk biru) dan mencatatnya sebagai perbedaan.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto/gambar berhak cipta: logo geometris Elena Vance North dan gambar proyek tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (bentuk geometris abstrak) dan mencatatnya sebagai perbedaan di laporan verifikasi.
