# SPESIFIKASI REPLIKA — Tidewater Goods Studio
# URL: https://tidewatergoodsstudio.example
# JENIS SITUS: Company profile / landing page (perusahaan bangunan/interior di Marche, Italia, multi-page)
# Tanggal observasi: 22 Nov 2026 (Fase 1: research 14:44–15:02 WIB; Fase 0: 19:17–19:30 WIB, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md (bagian 1)
# dan ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md (bagian 01).
# Bahasa situs: Italia saja. Semua teks di spesifikasi ini disalin verbatim dalam
# Bahasa Italia; JANGAN diterjemahkan.

---

## 1. IDENTITAS
- Nama situs: Tidewater Goods Studio
- URL: https://tidewatergoodsstudio.example
- JENIS SITUS: Company profile / landing page — perusahaan bangunan/interior di Marche, Italia, menampilkan perusahaan, departemen (reparti), merek (marchi), proyek/realisasi, layanan, pelatihan, jurnal, dan kontak. Bukan toko online dalam tampilan yang diamati (tidak ada keranjang/checkout yang teramati), bukan blog, bukan portofolio perorangan, bukan SaaS.
- Award: CSSDA Website of the Day 21 Nov 2026; UI 8.37, UX 8.25, Innovation 8.12, judge 8.25; kategori Products; tag Photographic, Responsive, Typographic. Oleh Northline Agency, Italia.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://tidewatergoodsstudio.example
- Nav utama (semua terverifikasi dari tautan halaman):
  - Home — /
  - Azienda — /azienda/
  - Reparti — /reparti/
  - Marchi — /marchi/
  - Realizzazioni — /realizzazioni/
  - Servizi — /servizi/
  - Formazione — /formazione/
  - Journal — /journal/
  - Contatti — /contatti/
- Hierarki:
  - Reparti → Cucine, Living, Camere da letto, Bagni, Outdoor, Ufficio
  - Marchi → Arcwell, Polyframe, Lumo, B&C Casa, Flexline, Rimara, Salvino, Ceo Forma, Floro, Gesso Co (dan lainnya — daftar lengkap tidak terekam)
  - Realizzazioni → Cucine, Living, Camere, Bagni, Esterni, Uffici
- Footer: Privacy, Cookie, Terms, press (URL persis halaman-halaman ini tidak diverifikasi satu per satu).
- Urutan replikasi: Home, lalu Azienda, Reparti, Marchi (prioritas Fase 0). Halaman Realizzazioni, Servizi, Formazione, Journal, Contatti, dan halaman-halaman anak (mis. tiap merek, tiap reparto) belum diobservasi isinya — lihat §12.
- Sifat konten: STATIS (teks dan gambar tetap). Tidak ada harga live, stok, feed, atau data API yang diamati. Tidak ada video, audio, peta, atau 3D yang diamati di homepage (gambar hero + overlay pencarian). Bahasa: Italia saja, tanpa toggle bahasa. Tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih/terang ~#FFFFFF–#F7F5F2 (perkiraan) — situs bertema terang
- Foto hero: foto interior terang, desaturasi (ruang makan, kursi kawat, pintu lengkung) — warna foto: putih, abu terang, kayu hangat, hijau redup (perkiraan dari capture CSSDA)
- Teks display di atas foto: putih ~#FFFFFF
- Logo Tidewater Goods Studio: merah ~#C8102E–#E30613 (perkiraan) — satu-satunya aksen warna kuat yang teramati di header
- Pill nav: putih ~#FFFFFF (pill kecil di tengah, di atas foto hero)
- Teks utama: hitam/abu gelap ~#111111–#1A1A1A (perkiraan)
- Teks sekunder: abu sedang ~#8A8A8A (perkiraan)
- Tidak ada aksen warna lain yang teramati selain merah logo. Palet keseluruhan didominasi fotografi terang + putih + hitam/abu.

## 4. TIPOGRAFI
- Display: grotesque bersih dan ringan (light-weight), huruf besar, lebar (wide sans-serif) — dipakai untuk nama perusahaan di hero ("Tidewater Goods Studio" atau nama dalam huruf putih besar — bentuk persis teks nama di hero TIDAK terekam verbatim, lihat §12). Berat: LIGHT (teramati — bukan bold/heavy).
- Isi: grotesque bersih, ringan, ukuran kecil–sedang (teramati dari tampilan umum; berat persis tidak terverifikasi).
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque light yang mirip.
- Radius sudut: pill nav membulat penuh (bentuk pill); selain itu tidak ada radius/bayangan yang teramati — penekanan pada fotografi.
- Bayangan: tidak ada bayangan yang teramati selain pill nav di atas foto.

## 5. LAYOUT UMUM
- Full-bleed imagery: foto-foto memenuhi lebar layar, dengan blok teks di tengah.
- Header: pill kecil di tengah (centred white pill nav) berisi hamburger / logo Tidewater Goods Studio merah / search — menurut capture CSSDA. Live DOM: top nav dengan hamburger, Cerca (search), dan logo Tidewater Goods Studio merah.
- Jarak antar-section: section-section besar bergantian foto full-bleed dan blok teks tengah.
- Smooth-scroll behaviour: situs memakai smooth-scroll — dalam sesi observasi ini, native scroll TIDAK menggerakkan halaman (catat di §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, dari DOM live):
1. Header (pill nav: hamburger / logo Tidewater Goods Studio merah / Cerca)
2. Hero — foto interior terang + nama dalam huruf sans-serif putih besar
3. Chi Siamo
4. Progetti
5. Designer
6. Materiali
7. Materiali Library
8. News
9. "Furniture, tailored for you"
10. "Explore the world of design"
11. "Let us show you around" (undangan showroom)
12. Contatti
13. Newsletter — "Let's stay in touch — design inspiration, news and stories"
14. Footer legal — Privacy, Cookie, Credits, Instagram/Facebook/LinkedIn

CATATAN: urutan di atas adalah urutan section sebagaimana tercantum di DOM live dalam catatan observasi. Posisi persis tiap section (mis. apakah "Furniture, tailored for you" berada sebelum atau sesudah Materiali Library) TIDAK sepenuhnya terverifikasi — urutan 9–13 di atas mengikuti urutan penyebutan di catatan research; lihat §12. Isi teks tiap section (judul persis, paragraf, caption) sebagian besar TIDAK terekam verbatim — lihat §7 dan §12.

Halaman Azienda (/azienda/), Reparti (/reparti/), Marchi (/marchi/): isi section per halaman TIDAK terekam dalam observasi ini — hanya judul halaman (nama nav) dan daftar anak (Reparti dan Marchi) yang diketahui. Lihat §12.

## 7. PER SECTION
### 7.1 Header / navigasi
- Bentuk: pill putih kecil di tengah, di atas foto hero (menurut capture CSSDA). Isi pill: hamburger (kiri), logo Tidewater Goods Studio merah (tengah), search (kanan).
- Live DOM: top nav dengan hamburger, "Cerca" (search), dan logo Tidewater Goods Studio merah.
- Menu utama (terverifikasi, urutan persis): Home / Azienda / Reparti / Marchi / Realizzazioni / Servizi / Formazione / Journal / Contatti.
- Sub-menu (hierarki terverifikasi, dari Fase 0):
  - Reparti: Cucine, Living, Camere da letto, Bagni, Outdoor, Ufficio
  - Marchi: Arcwell, Polyframe, Lumo, B&C Casa, Flexline, Rimara, Salvino, Ceo Forma, Floro, Gesso Co (dan lainnya)
  - Realizzazioni: Cucine, Living, Camere, Bagni, Esterni, Uffici
- Elemen lain di header: tidak ada jam live, tidak ada tombol CTA, tidak ada ikon keranjang/akun, tidak ada pengalih bahasa yang teramati.
- Perilaku header saat scroll: TIDAK terverifikasi (lihat §12).
- Overlay pencarian: ada overlay pencarian ("Cerca") di homepage — isi/detail overlay TIDAK terekam verbatim (lihat §12).

### 7.2 Hero
- Foto: foto interior terang, desaturasi — ruang makan, kursi kawat, pintu lengkung (menurut capture CSSDA).
- Teks: nama perusahaan dalam huruf sans-serif putih besar dan ringan di atas foto; teks hero dalam Bahasa Italia tentang 40 tahun membangun/melengkapi ruang hidup ("40 years building/furnishing living spaces" — ini PARAFRASE dari catatan observasi, BUKAN teks verbatim; teks Italia persisnya TIDAK terekam — lihat §12).
- Tombol di hero: TIDAK ada tombol yang teramati/dicatat.
- CATATAN PENTING (kejujuran observasi): di sesi live, hero tampil sebagai frame hitam full-screen (video/gambar tidak ter-paint) walau DOM termuat penuh. Visual hero di atas berasal dari capture CSSDA, BUKAN dari render live. Lihat §12.

### 7.3 Chi Siamo
- Judul section (terverifikasi dari DOM): "Chi Siamo".
- Isi teks (paragraf, angka, foto): TIDAK terekam verbatim dalam observasi ini. Jangan dikarang — lihat §12.

### 7.4 Progetti
- Judul section (terverifikasi dari DOM): "Progetti".
- Isi (daftar proyek, gambar, caption): TIDAK terekam verbatim dalam observasi ini. Jangan dikarang — lihat §12.

### 7.5 Designer
- Judul section (terverifikasi dari DOM): "Designer".
- Nama desainer yang tercantum (terverifikasi dari DOM): Wren Plattner, Tobio Scarlo, Marco Bellano, Gian Sarvo.
- Isi lain (teks pengantar, foto, daftar lengkap desainer): TIDAK terekam verbatim — lihat §12. Daftar di atas adalah contoh ("e.g.") dari catatan observasi, bukan daftar lengkap yang terverifikasi.

### 7.6 Materiali
- Judul section (terverifikasi dari DOM): "Materiali".
- Kategori material (terverifikasi dari DOM): Marble, Wood, Metals, Glass, Leather, Fabric.
- Isi lain (teks pengantar, gambar tiap material): TIDAK terekam verbatim — lihat §12.

### 7.7 Materiali Library
- Judul section (terverifikasi dari DOM): "Materiali Library".
- Isi (cara kerja library, item, filter): TIDAK terekam verbatim — lihat §12.

### 7.8 News
- Judul section (terverifikasi dari DOM): "News".
- Isi (daftar artikel, judul, tanggal): TIDAK terekam verbatim — lihat §12.

### 7.9 "Furniture, tailored for you"
- Judul/teks section (terverifikasi dari DOM): "Furniture, tailored for you" (teks Inggris — ditulis persis seperti di situs).
- Isi lain: TIDAK terekam verbatim — lihat §12.

### 7.10 "Explore the world of design"
- Judul/teks section (terverifikasi dari DOM): "Explore the world of design" (teks Inggris — ditulis persis seperti di situs).
- Isi lain: TIDAK terekam verbatim — lihat §12.

### 7.11 "Let us show you around" (undangan showroom)
- Judul/teks section (terverifikasi dari DOM): "Let us show you around" (teks Inggris — ditulis persis seperti di situs).
- Isi lain (teks undangan, alamat showroom, tombol): TIDAK terekam verbatim — lihat §12.

### 7.12 Contatti
- Judul section (terverifikasi dari DOM): "Contatti".
- Isi (alamat, telepon, email, form): TIDAK terekam verbatim — lihat §12. (Lokasi perusahaan di Marche, Italia, menurut observasi live 23 Nov 2026; alamat persis TIDAK terekam — jangan dikarang.)

### 7.13 Newsletter
- Teks newsletter (terverifikasi dari DOM): "Let's stay in touch — design inspiration, news and stories" (teks Inggris — ditulis persis seperti di situs, termasuk tanda hubung em dash).
- Isi lain (field email, tombol kirim, placeholder): TIDAK terekam verbatim — lihat §12. (Ada/tidaknya form newsletter di section ini TIDAK terverifikasi — jangan tambah form karangan.)

### 7.14 Footer
- Tautan legal (terverifikasi dari DOM): Privacy, Cookie, Credits.
- Sosial media (terverifikasi dari DOM): Instagram, Facebook, LinkedIn.
- Footer juga (dari Fase 0): Privacy, Cookie, Terms, press.
- Isi lain (copyright, alamat, kredit "CRAFTED BY …", teks baris bawah): TIDAK terekam verbatim — lihat §12. (Tidak ada nama kredit agency yang terekam di footer; "Northline Agency" adalah pembuat situs menurut CSSDA, BUKAN teks footer yang teramati — jangan tulis di footer replika.)

## 8. KOMPONEN & INTERAKSI
- Navigasi: menu utama 9 item + sub-menu (dropdown/mega-menu) untuk Reparti, Marchi, Realizzazioni. Bentuk persis sub-menu (dropdown saat hover/klik, atau halaman indeks) TIDAK terverifikasi — lihat §12.
- Pencarian: ada elemen "Cerca" (search) di header + overlay pencarian di homepage. Cara kerja pencarian (apakah memfilter, membuka halaman hasil, atau hanya overlay) TIDAK terverifikasi — lihat §12.
- Smooth-scroll: situs memakai smooth-scroll behaviour; dalam sesi observasi ini native scroll TIDAK menggerakkan halaman. Apakah ini karena smooth-scroll yang menahan scroll, atau karena halaman belum selesai memuat, TIDAK terverifikasi — lihat §12.
- Animasi: lihat §8A di bawah — 4 gerakan terverifikasi live 23 Nov 2026 (ekspansi hero, kursor disc "EXPLORE", carousel Reparti, marquee brand); animasi lain yang belum teramati jangan ditambahkan.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 4 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ekspansi gambar hero | Load | Layar hitam → foto dapur/marmer vertikal sempit muncul di tengah → melebar horizontal jadi foto hero full-bleed, dengan heading raksasa "Tidewater Goods Studio" di atasnya | ~6 detik (selesai dalam ~6 detik setelah load; durasi persis tidak terukur) | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026) |
| 2 | Ganti slide hero (Prev/Next, "/01 Pavimenti e Rivestimenti") | Klik Prev/Next | Judul slide, gambar, dan counter "/01" seharusnya berubah; Prev/Next ada di page tapi tidak terlihat/bisa diklik di browser ini; hero tetap di /01 selama ~2 menit observasi; tidak ada auto-advance | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: Prev/Next harus bisa diklik; catat transisi slide dan apakah ada auto-advance |
| 3 | Reveal kata heading intro | Scroll ke view | Heading "Da 40 anni costruiamo e arrediamo gli spazi della tua vita" terpecah jadi word spans di page; sudah utuh di tempat saat di-scroll ke sana — naik/fade per kata tidak tertangkap frame-by-frame | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tangkap frame-by-frame naik/fade per kata saat scroll (baru markup word-span yang teramati) |
| 4 | Custom cursor → disc "EXPLORE" | Gerak mouse; hover kartu Reparti | Titik abu-abu gelap kecil mengikuti mouse di mana-mana; di atas kartu Reparti mengembang jadi disc merah solid bertuliskan "EXPLORE" (terlihat di atas "Arredo Bagno") dan label kartu berubah merah; berbalik saat kursor pergi | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026) |
| 5 | Carousel horizontal Reparti | Otomatis dan/atau scroll (pemicu tidak terisolasi) | Strip 9 kartu (Finiture Pavimenti e Rivestimenti, Materiali Edili, Outdoor, Piscine e Wellness, Porte e Infissi, Arredamento, Arredo Bagno, Complementi d'Arredo, Divisione Legno), digandakan 3× di page, dengan progress bar dan counter; kartu bergeser ke kiri antar view; counter "03-09" → "06-09" selama ~1 menit | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026); pemicu (timer vs scroll) belum terisolasi |
| 6 | Marquee nama brand | Kontinu | Nama "/Brand" raksasa merah ("/Acro /Agava /Alvero … /Disena /Effa /Esincal /Fiandro /Knolle /Moltara …"), daftar diulang berkali-kali, bergerak ke kiri selebar penuh | ~1 nama per 4 detik (tepi kiri berubah "/Disena /Effa" → "/Effa /Esincal" dalam 4 detik) | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026) |
| 7 | Carousel proyek Realizzazioni | Scroll/klik (klik tidak dites) | Foto proyek full-bleed dengan judul ("Villa privata sulle colline marchigiane"), counter "03-08", gambar proyek digandakan di page; statis di view yang diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll/klik carousel dan catat gerakannya |
| 8 | Scroll reveal section | Scroll | Heading dan paragraf section (Reparti, Brand, Realizzazioni, Servizi, Formazione, Journal) muncul di tempat saat masuk viewport; tidak ada frame reveal perantara yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tangkap frame reveal perantara saat section masuk viewport (baru kemunculan di tempat yang teramati) |
| 9 | Smooth-scroll halaman (klaim lama) | scroll | Klaim lama: halaman memakai smooth-scroll behaviour; dalam sesi observasi 22 Nov native scroll TIDAK menggerakkan halaman; penyebabnya (smooth-scroll vs halaman belum selesai memuat) tidak terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi (observasi live Fase 2 batch 11, 23 Nov 2026 tidak mengonfirmasi perilaku ini) |
| 10 | Overlay pencarian "Cerca" (klaim lama) | klik | Klaim lama: overlay pencarian muncul di homepage; cara kerjanya (apakah memfilter, membuka halaman hasil, atau hanya overlay) tidak terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi (observasi live Fase 2 batch 11, 23 Nov 2026 tidak menguji "Cerca") |
| 11 | Sub-menu Reparti/Marchi/Realizzazioni (klaim lama) | hover | Klaim lama: bentuk sub-menu (dropdown saat hover/klik, atau halaman indeks) tidak terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi (observasi live Fase 2 batch 11, 23 Nov 2026 tidak menguji sub-menu) |

Catatan: dari 7 yang belum teramati — 4 BELUM TERAMATI (baris 2, 3, 7, 8) dan 3 klaim lama TIDAK terverifikasi di observasi (baris 9–11). Baris 4–7 generik dari pass 22 Nov ("tidak ada scroll-reveal / animasi hover / carousel / counter yang terekam") digantikan rincian spesifik baris 1–8 dari observasi live; baris-baris itu tidak dihapus dari audit, melainkan diganti rincian live di atas.
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK terverifikasi.
- Filter/sort/pagination/load more/infinite scroll: TIDAK ada yang terekam — jangan ditambahkan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang terekam di situs ini. Satu-satunya alur yang diketahui: navigasi antar-halaman lewat menu utama (Home → Azienda → Reparti → Marchi → Realizzazioni → Servizi → Formazione → Journal → Contatti) dan lewat footer (Privacy, Cookie, Terms, press).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Observasi dilakukan di DESKTOP (sesi browser, ukuran viewport tidak dicatat persis). Layout tablet dan mobile BELUM TERVERIFIKASI — tag CSSDA "Responsive" menunjukkan situsnya responsif, tapi perilaku per ukuran layar TIDAK diamati. Jangan asumsikan layout mobile dari layout desktop. Apakah hamburger muncul di mobile BELUM TERVERIFIKASI (hamburger sudah ada di header desktop menurut DOM live).

## 11. YANG TIDAK ADA
- Tidak ada toggle bahasa (Italia saja) dan tidak ada toggle gelap/terang.
- Tidak ada video, audio, peta, atau 3D yang diamati di homepage.
- Tidak ada keranjang, checkout, atau harga jual yang teramati.
- Tidak ada jam live, tidak ada tombol CTA di header yang teramati.
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan.
- Tidak ada akun/login yang teramati.
- (Catatan: daftar ini hanya mencakup yang teramati tidak ada di homepage/DOM yang dibuka. Form newsletter, form kontak, dan elemen lain di section bawah TIDAK terverifikasi ada/tidaknya — lihat §12 — jadi jangan klaim pasti tidak ada.)

## 12. YANG BELUM PASTI
- KOREKSI IDENTITAS 23 Nov 2026 (observasi live Fase 2 batch 11): situs ini perusahaan bangunan/interior di Marche, Italia ("oltre 17.000 mq showroom, magazzini, outlet"), BUKAN restoran London — deskripsi singkat di brief lama yang menyebut restoran London salah. Catatan Fase 1/0 yang menyebut "furnitur/interior (Verona)" dikoreksi jadi "bangunan/interior (Marche)" di header dan §1; alamat persis tetap TIDAK terekam.
- Konflik section homepage: observasi live 23 Nov 2026 menyebut section Reparti, Brand, Realizzazioni, Servizi, Formazione, Journal, sedangkan §6/§7 (dari DOM Fase 0) memakai Chi Siamo, Progetti, Designer, Materiali, Materiali Library, News — belum dipastikan apakah keduanya ada di halaman yang sama atau salah satu sudah berubah; perlu observasi ulang berurutan.
- Teks hero persis dalam Bahasa Italia (tentang 40 tahun) — TIDAK terekam verbatim; yang ada hanya parafrase "40 years building/furnishing living spaces" dari catatan observasi. JANGAN jadikan parafrase itu teks replika.
- Nama perusahaan di hero: bentuk persisnya (apakah "Tidewater Goods Studio" lengkap atau hanya "Tidewater Goods Studio") TIDAK terekam verbatim.
- Isi teks (paragraf, caption, angka, tanggal) untuk SEMUA section homepage (§7.3–§7.14): judul section dan beberapa string saja yang terekam; paragraf isi TIDAK terekam. Di replika, section-section ini HANYA berisi judul + penanda "[contenuto non registrato]" — bukan teks karangan.
- Urutan persis section 9–13 di homepage (§6) mengikuti urutan penyebutan di catatan research, belum terverifikasi lewat scroll berurutan.
- Visual hero live: di sesi live hero tampil sebagai frame hitam (video/gambar tidak ter-paint) walau DOM termuat penuh. Visual "foto interior terang" berasal dari capture CSSDA. Replika memakai pengganti gradien/siluet interior sesuai deskripsi capture — ini perbedaan yang dicatat di laporan verifikasi.
- Perilaku smooth-scroll: native scroll tidak menggerakkan halaman di sesi ini. Penyebabnya tidak terverifikasi (smooth-scroll vs halaman belum termuat penuh).
- Perilaku header saat scroll (fixed? menyusut? hilang?): TIDAK terverifikasi.
- Bentuk sub-menu Reparti/Marchi/Realizzazioni (dropdown hover/klik vs halaman indeks): TIDAK terverifikasi.
- Isi dan cara kerja overlay pencarian ("Cerca"): TIDAK terverifikasi.
- Isi halaman Azienda, Reparti, Marchi (dan Realizzazioni, Servizi, Formazione, Journal, Contatti): TIDAK terekam. Replika halaman-halaman ini hanya berisi judul + daftar anak yang terverifikasi (Reparti: 6 departemen; Marchi: 10 merek + "dan lainnya") + penanda — bukan teks karangan.
- Daftar lengkap merek di bawah Marchi ("dan lainnya" — jumlah dan nama merek tambahan TIDAK terekam).
- URL persis halaman footer (Privacy, Cookie, Terms, press): TIDAK diverifikasi satu per satu.
- Isi footer: baris copyright, alamat, nomor telepon, email, dan kredit TIDAK terekam verbatim.
- Field/tombol newsletter (apakah ada form, placeholder, teks tombol): TIDAK terverifikasi.
- Field/tombol form kontak di section Contatti (apakah ada form): TIDAK terverifikasi.
- Layout tablet/mobile: BELUM TERVERIFIKASI.
- Foto berhak cipta: semua foto interior/produk tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (gradien/siluet sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada yang teramati — tidak ada halaman seperti itu yang diketahui di situs ini.
- Konten dinamis: tidak ada yang teramati; konten bersifat statis.
