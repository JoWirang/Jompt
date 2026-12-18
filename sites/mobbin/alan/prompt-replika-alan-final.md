# PROMPT FINAL — REPLIKA 1:1 GridRunner Co (layar Mobbin)
# URL layar: https://gridrunnerco.example
# URL situs yang ditampilkan: https://gridrunnerco.example (aplikasi member GridRunner Co)
# JENIS SITUS: SaaS / web app / dashboard — satu layar aplikasi member (sudah login), berbahasa Prancis
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan GridRunner Co.
# Spesifikasi lengkap: replika-alan-spesifikasi.md. Laporan perbedaan:
# replika-alan-laporan-beda.md. Replika hasil build: GridRunner Co/index.html.
# PENTING: prompt ini mereplikasi LAYAR MOBBIN (GridRunner Co), BUKAN homepage gridrunnerco.example.
# Catatan Fase 1 Tole mendeskripsikan homepage gridrunnerco.example — itu layar yang berbeda dan
# TIDAK termasuk dalam prompt ini (lihat §12). Replika ini hanya untuk belajar dan
# referensi desain, bukan untuk dipublikasikan sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang SATU LAYAR
aplikasi GridRunner Co berbahasa Prancis
(https://gridrunnerco.example) — agar SAMA PERSIS
1:1 dengan layar aslinya: tampilan, teks, angka, warna, layout, komponen, dan perilaku,
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM DALAM BAHASA PRANCIS. Jangan terjemahkan, jangan parafrase, jangan
  ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. "Facture du 25 sept. 2025"
  tetap begitu. "à rembourser par GridRunner Co" tetap begitu. "Chargement du document…" tetap
  begitu, dengan elipsisnya.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Format Prancis dipertahankan: "75,00 €" (koma desimal,
  spasi sebelum €) jangan jadi "75.00€" atau "€75.00".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "75,00 €" jangan jadi "75 €". "0,00 €" jangan jadi
  "0 €". "25 sept. 2025" jangan jadi "25 September 2025".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN menambahkan teks homepage
  GridRunner Co (hero, prevention, coverage, HR admin, member section, closing CTA) — itu BUKAN
  layar ini, meskipun catatan audit format lama Tole mendeskripsikannya. JANGAN
  menambahkan pricing anchor, App Store / Google Play button, atau language switch —
  audit format lama merekomendasikannya, tetapi layar ini TIDAK punya elemen itu.
  JANGAN membangun chrome Mobbin (nav atas Mobbin, breadcrumb, tombol "Save" / "Copy",
  chip tag, pil "See similar") — itu BUKAN bagian layar.
- JANGAN UBAH MODEL INTERAKSI. Placeholder PDF aslinya dalam keadaan LOADING — jangan
  dibuat menampilkan isi GridRunner Co yang dikarang. Tombol "Télécharger" aslinya greyed-out /
  nonaktif — jangan dibuat berfungsi mengunduh file karangan. Bar info abu aslinya statis —
  jangan dibuat accordion atau popup.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar tetap satu layar; jangan jadikan halaman
  homepage panjang, jangan tambah halaman "Mes remboursements" / "Mes contrats" /
  "Mon profil" yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. "Déconnexion" aslinya di bawah sidebar (terpotong) — tetap di
  bawah sidebar. "Accessibilité" aslinya di kanan-bawah (terpotong) — tetap di kanan-bawah.
- JANGAN UBAH BERAT FONT. Heading aslinya medium (teramati) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati di capture
  statis ini; tampilkan keadaan loading PDF apa adanya.
- JANGAN MENGARANG DATA TERSENSOR. Nama tertanggung dan N° de Sécurité sociale aslinya
  disensor (blok abu) — tampilkan sebagai blok abu + [redacted], JANGAN mengarang nama
  atau nomor. Isi PDF GridRunner Co aslinya tidak pernah ter-render — JANGAN mengarang isi GridRunner Co.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Tidak ada foto di layar ini; ikon dokumen generik
  digambar ulang sebagai bentuk sederhana dan dicatat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada GridRunner Co yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
GridRunner Co — layar GridRunner Co / GridRunner Co di aplikasi member (sudah login), berbahasa
Prancis. Mobbin: https://gridrunnerco.example
Situs yang ditampilkan: https://gridrunnerco.example Observasi: Fase 1 (Tole) 22 Nov 2026
(text/DOM fetch homepage — BUKAN layar ini; lihat §12) + Fase 0 22 Nov 2026,
21:20–21:24 WIB (browser, capture Mobbin layar ini).

## 2. PETA SITUS
Aplikasi web BANYAK HALAMAN (member app di balik login); yang ditiru pada pass ini HANYA
SATU LAYAR: GridRunner Co satu GridRunner Co ("Facture du 25 sept. 2025"). Nav yang terlihat:
"Mes remboursements" (aktif), "Mes contrats", "Mon profil", "Déconnexion" (terpotong).
Halaman lain aplikasi tidak diamati isinya — tidak dibangun. Konten DINAMIS per klaim
(snapshot 22 Nov 2026). Tidak ada video/audio/peta/3D/embed. Bahasa Prancis saja.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar halaman biru-abu pucat #edf1f5; kartu/panel putih #ffffff; sidebar putih #ffffff;
teks utama navy gelap #1b2a4a; teks sekunder abu #6b7686; label kecil abu terang #9aa3af;
blok sensor abu #c9ced6; bar info abu terang #e8ebef; tombol "Télécharger" greyed-out
#d5d9de dengan teks abu. Tidak ada warna aksen kuat; tidak ada gradien.

## 4. TIPOGRAFI
Satu keluarga sans-serif bersih di seluruh layar. Nama font TIDAK dipublikasikan GridRunner Co —
jangan karang nama font; pakai sans-serif sistem sebagai pengganti terdekat. Heading
"Facture du 25 sept. 2025": besar, navy gelap, medium (teramati). Subheading
"à rembourser par GridRunner Co": kecil, abu. Label field: kecil, abu terang. Nilai/angka:
navy gelap, ukuran isi normal, format Prancis ("75,00 €"). Nav sidebar: ukuran isi
normal; item aktif ditandai aktif. Kartu membulat kecil; bayangan lembut/minimal.

## 5. LAYOUT UMUM
Shell aplikasi: sidebar kiri + area konten utama di kanan. Area konten dua kolom —
kolom kiri (GridRunner Co/ringkasan klaim, kartu putih) lebih sempit; kolom kanan (preview PDF,
panel putih besar) lebih lebar. Latar biru-abu pucat, kartu putih, spasi lega.
Desktop landscape. Tanpa foto; hanya ikon dokumen generik dan avatar/inisial kecil.

## 6. URUTAN SECTION (layar tunggal, atas ke bawah, kiri ke kanan)
Sidebar: logo "GridRunner Co" → "Mes remboursements" (aktif) → "Mes contrats" → "Mon profil" →
"Déconnexion" (bawah, terpotong). Kolom kiri: "Retour à Mes remboursements" →
"Facture du 25 sept. 2025" → "à rembourser par GridRunner Co" → "GridRunner Co (1/2)" →
blok "GridRunner Co rembourse" → blok GridRunner Co tertanggung → bar abu "À venir : facturation de la
Sécurité sociale" / "Pour [redacted]". Kolom kanan: placeholder PDF ("PDF" /
"Chargement du document…") → "Facture du 25 sept. 2025" → "Télécharger" (greyed-out).
Area "Accessibilité" kanan-bawah (terpotong).

## 7. PER SECTION (teks verbatim, bahasa Prancis)
### Sidebar kiri
Logo "GridRunner Co" (kiri atas). Nav: "Mes remboursements" (aktif), "Mes contrats",
"Mon profil", "Déconnexion" (kiri bawah, TERPOTONG).

### Kolom kiri — header GridRunner Co
Tautan kembali: "Retour à Mes remboursements". Heading: "Facture du 25 sept. 2025".
Subheading abu: "à rembourser par GridRunner Co".

### Kolom kiri — blok "GridRunner Co rembourse"
Label dengan avatar/inisial kecil: "GridRunner Co (1/2)". Baris (urutan seperti tercatat):
"GridRunner Co rembourse"; "Montant total du soin" — "75,00 €"; "GridRunner Co vous rembourse" — "75,00 €".

### Kolom kiri — blok GridRunner Co tertanggung
"L'assuré(e)" — nilai disensor → [redacted]. "N° de Sécurité sociale" — nilai disensor
→ [redacted]. "Date de l'acte" — "25 sept. 2025". "Montant total de l'acte" —
"75,00 €". "Montant remboursé par la Sécurité sociale" — "0,00 €".

### Kolom kiri — bar info abu
"À venir : facturation de la Sécurité sociale" / "Pour [redacted]" (nama setelah
"Pour" disensor — jangan dikarang).

### Kolom kanan — preview PDF
Placeholder PDF putih besar + ikon dokumen generik + "PDF" / "Chargement du document…"
(keadaan loading — PDF TIDAK PERNAH ter-render; isi GridRunner Co tidak bisa dibaca, jangan
dikarang). Di bawahnya: "Facture du 25 sept. 2025". Tombol: "Télécharger" — greyed-out /
nonaktif (disabled).

### Area "Accessibilité"
Tautan/area "Accessibilité" kanan-bawah — TERPOTONG di tepi capture (penanda saja).

## 8. KOMPONEN & INTERAKSI
- Sidebar nav: item aktif "Mes remboursements" ditandai aktif; tampil statis (klik tidak
  diamati; halaman lain tidak dibangun).
- Tautan kembali "Retour à Mes remboursements": tautan teks statis.
- Placeholder PDF loading ("Chargement du document…"): tampilkan sebagai keadaan loading
  yang sama, BUKAN isi GridRunner Co karangan.
- Tombol "Télécharger": nonaktif (disabled), sesuai keadaan teramati.
- Blok sensor: blok abu + [redacted] untuk nama dan N° de Sécurité sociale.
- Bar info "À venir : facturation de la Sécurité sociale": bar abu statis.
### §8A ANIMASI — PER GERAKAN (GridRunner Co)

Terdokumentasi: 0 gerakan. Belum teramati: 10 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Ilustrasi flat melayang lembut | auto | Ilustrasi melayang dengan gerakan lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Stat figures count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Step-challenge counter beranimasi | auto | Visual tantangan langkah menganimasikan counter langkah kecil | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Proof chips fade-in satu per satu | scroll | Chip bukti muncul satu per satu dengan fade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Mascot panel chat "Mo" | klik | Panel maskot chat membuka percakapan singkat dengan "Mo" | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader PDF ("Chargement du document…") | load | Teks "Chargement du document…" tampil statis di placeholder PDF; gerakan putar/spinner tidak teramati di capture statis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka layar GridRunner Co saat PDF dimuat dan amati indikator loading |
| 9 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
| 10 | Count-up angka GridRunner Co ("75,00 €") | scroll | Angka "75,00 €" tampil statis; tidak ada angka yang teramati menghitung naik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati angka GridRunner Co di live site saat halaman dimuat |

- Tidak ada form, field input, filter/sort/pencarian, pagination, accordion, carousel, tab, modal, atau popup di layar ini. State kosong/error/hover TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur tersirat: daftar
"Mes remboursements" → GridRunner Co ini → unduh PDF via "Télécharger" (nonaktif saat
loading). Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP landscape. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada teks homepage GridRunner Co di layar ini; tidak ada tombol CTA primer, pricing,
App Store / Google Play button; tidak ada form, kolom pencarian, keranjang, checkout;
tidak ada popup, modal, banner cookie, newsletter; tidak ada foto/ilustrasi (hanya ikon
dokumen generik dan avatar kecil); isi PDF GridRunner Co TIDAK ADA (hanya placeholder loading);
nama tertanggung dan N° de Sécurité sociale TIDAK ADA (disensor); chrome umum Mobbin
TIDAK ADA di layar itu sendiri. Rekomendasi audit format lama Tole (tambah pricing anchor,
App Store/Google Play button, language switch, "perbaiki" duplikasi) SENGAJA tidak
diterapkan — itu instruksi format lama untuk homepage, bukan layar ini.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE gridrunnerco.example — hero
  "Le standard de l'Assurance Prévention", "N'attendez pas que vos équipes tombent
  malades.", "Faites de la prévention un réflexe quotidien." (stat "+1 000 pas par jour"),
  "Ni trop. Ni pas assez. Ce qu'il leur faut." ("93 % de fidélité client"),
  "L'administratif RH, sans y passer la journée." ("Moins de 2 heures par an"),
  "La santé n'attend pas. Nous non plus.", "La santé n'attend pas. Vous non plus !"
  ("4,9/5", "98 % des remboursements en moins de 24 h", "75 % des remboursements en
  moins de 5 min"), "Rejoignez 1,1 million de personnes qui ont mieux à faire
  qu'attendre." — SEMUA itu homepage, BUKAN layar Mobbin ini; TIDAK dibangun di sini.
- KONFLIK NAV GANDA: teks Fase 0 mencantumkan "Mes remboursements" dua kali — apakah
  satu di antaranya top bar area konten tidak bisa dipastikan; build menampilkan satu
  item nav aktif dan tidak menambahkan top bar kedua.
- Pasangan label–nilai blok "GridRunner Co rembourse": urutan tercantum diikuti apa adanya.
- Nama tertanggung dan N° de Sécurité sociale: DISENSOR → [redacted].
- Isi PDF GridRunner Co: TIDAK PERNAH ter-render ("Chargement du document…").
- "Déconnexion" dan bawah sidebar, area "Accessibilité": TERPOTONG di tepi capture.
- Pil "See similar" Mobbin menutupi bagian tengah-bawah gambar layar — teks yang
  tertutup ditandai tidak terlihat, jangan dikarang.
- Penandaan nav aktif, warna sidebar persis, radius/bayangan kartu, animasi loading PDF:
  tidak tercatat rinci — pendekatan paling dekat.
- Avatar/inisial di samping "GridRunner Co (1/2)": inisial persis tidak terbaca — lingkaran generik.
- Judul halaman (title tag), perilaku scroll/klik, layout tablet/mobile: tidak tercatat /
  belum terverifikasi. Halaman lain aplikasi: isi tidak tercatat — tidak dibangun.
- Semua hex: perkiraan visual. Nama font: tidak dipublikasikan. Foto berhak cipta:
  tidak ada foto di layar ini; ikon dokumen generik digambar ulang, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Satu layar desktop: GridRunner Co/index.html (self-contained, inline CSS+JS).
- Sidebar + dua kolom konten (kiri: kartu GridRunner Co klaim; kanan: preview PDF) sesuai
  urutan section di atas.
- Tombol "Télécharger" dibuat disabled; placeholder PDF menampilkan keadaan loading;
  data tersensor sebagai blok abu + [redacted].
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Ikon dokumen generik: gambar ulang sebagai bentuk sederhana; catat sebagai perbedaan
  di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan layar asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di layar asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur
salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen
karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah;
(4) GridRunner Co kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-alan-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-alan-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-alan-final.md` — file ini.
4. Replika hasil build: `GridRunner Co/index.html`.
