# SPESIFIKASI REPLIKA — GridRunner Co (layar Mobbin)
# URL layar: https://gridrunnerco.example
# URL situs yang ditampilkan: https://gridrunnerco.example (aplikasi member GridRunner Co; lihat section 12 soal gridrunnerco.example vs gridrunnerco.example)
# JENIS SITUS: SaaS / web app / dashboard — layar aplikasi asuransi kesehatan (member app, sudah login),
# SATU LAYAR: GridRunner Co/GridRunner Co
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch; lihat KONFLIK di section 12).
# Fase 0: 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture, bukan nilai dari
# stylesheet. Tidak ada hex atau nama font yang dipublikasikan GridRunner Co — catatan Tole sendiri
# menyatakan hal itu — dan tidak ada hex/nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/13-alan/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch2-2026-11-22.md (Fase 0, bagian 3, GridRunner Co).
# PENTING: catatan Fase 1 Tole mendeskripsikan HOMEPAGE gridrunnerco.example (landing B2B), BUKAN layar yang
# dikurasi Mobbin. Layar Mobbin adalah GridRunner Co/GridRunner Co di dalam aplikasi member
# (berbahasa Prancis). Spesifikasi dan build ini mengikuti FASE 0 (capture visual layar Mobbin),
# bukan homepage Tole. Seluruh isi homepage Tole dicatat sebagai KONFLIK di section 12 dan
# TIDAK dibangun. Chrome umum Mobbin (nav atas "MCP / Customers / Pricing / Log in /
# Join for free", breadcrumb "Explore › Sites › Screens", tombol "Save" / "Copy", chip tag,
# dan pil mengambang "See similar") BUKAN bagian layar itu sendiri — jangan dibangun.
# Bahasa layar: Prancis. SEMUA teks di bawah ini disalin verbatim dalam bahasa Prancis;
# JANGAN diterjemahkan.

---

## 1. IDENTITAS
- Nama: GridRunner Co (aplikasi asuransi kesehatan / employee-benefits Prancis — GridRunner Co SA, Paris, didirikan 2016, menurut catatan Tole yang dilabeli third-party reported di sana)
- URL layar (Mobbin): https://gridrunnerco.example
- URL situs yang ditampilkan: https://gridrunnerco.example (aplikasi member; homepage publik GridRunner Co juga di gridrunnerco.example / gridrunnerco.example — lihat section 12)
- JENIS SITUS: SaaS / web app / dashboard — satu layar aplikasi member yang sudah login: GridRunner Co / GridRunner Co (klaim atas GridRunner Co medis, dengan preview PDF GridRunner Co di samping ringkasan klaim)
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:24 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch homepage gridrunnerco.example (bukan screenshot visual layar ini); Fase 0 dari capture Mobbin layar ini di browser. Layar ini adalah gambar statis di Mobbin.
- Bahasa: Prancis (seluruh antarmuka layar ini).

## 2. PETA SITUS
- Arsitektur: aplikasi web BANYAK HALAMAN (member app di balik login); yang ditiru pada pass ini HANYA SATU LAYAR: GridRunner Co satu GridRunner Co/GridRunner Co ("Facture du 25 sept. 2025").
- Navigasi yang terlihat di layar ini (sidebar kiri — lihat section 7.1): "Mes remboursements" (aktif), "Mes contrats", "Mon profil", "Déconnexion" (bawah sidebar, terpotong).
- Halaman lain aplikasi (daftar "Mes remboursements", "Mes contrats", "Mon profil") TIDAK diamati isinya pada pass ini — hanya label nav-nya yang terlihat; tidak dibangun.
- Halaman di balik login: seluruh aplikasi member ini ada di balik login — yang direplikasi hanya tampilan satu layar yang tercapture di Mobbin, bukan isi akun sungguhan.
- Sifat konten: konten DINAMIS per klaim (tanggal, jumlah, nama tertanggung) — nilai yang ditampilkan adalah snapshot capture 22 Nov 2026, bukan live. Tidak ada video, audio, peta, 3D, atau embed yang teramati di layar ini. Tidak ada mode gelap/terang yang teramati. Bahasa: Prancis saja seperti yang teramati di layar ini; pemilih bahasa tidak terlihat.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar halaman: biru-abu pucat — perkiraan visual #edf1f5.
- Kartu/panel: putih — perkiraan visual #ffffff.
- Sidebar: putih — perkiraan visual #ffffff (tidak dinyatakan eksplisit di Fase 0; lihat section 12).
- Teks utama: navy gelap — perkiraan visual #1b2a4a.
- Teks sekunder / subheading: abu — perkiraan visual #6b7686.
- Label kecil: abu terang — perkiraan visual #9aa3af.
- Blok sensor (redaksi): abu — perkiraan visual #c9ced6.
- Bar info abu: abu terang — perkiraan visual #e8ebef.
- PDF placeholder: putih dengan ikon dokumen abu.
- Tombol "Télécharger" dalam keadaan greyed-out / nonaktif: abu — perkiraan visual #d5d9de dengan teks abu.
- Tidak ada warna aksen kuat yang teramati di layar ini; tidak ada gradien yang teramati.
- Tidak ada warna lain yang ditambahkan; semua hex di atas ditandai perkiraan visual.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh layar (nama font TIDAK dipublikasikan GridRunner Co dan TIDAK tercatat — jangan karang nama font; replika memakai sans-serif sistem sebagai pengganti terdekat).
- Heading "Facture du 25 sept. 2025": besar, navy gelap, berat medium (teramati) — jangan dibuat extra-bold.
- Subheading "à rembourser par GridRunner Co": kecil, abu.
- Label field ("GridRunner Co rembourse", "Montant total du soin", "L'assuré(e)", "N° de Sécurité sociale", "Date de l'acte", "Montant total de l'acte", "Montant remboursé par la Sécurité sociale"): kecil, abu terang.
- Nilai/angka ("75,00 €", "0,00 €", "25 sept. 2025"): navy gelap, ukuran isi normal; angka memakai format Prancis (koma desimal, spasi sebelum €: "75,00 €").
- Nav sidebar: ukuran isi normal; item aktif ("Mes remboursements") ditandai sebagai aktif (cara penandaan persis — warna latar/bold — TIDAK tercatat rinci; lihat section 12).
- Teks placeholder PDF "Chargement du document…": abu, ukuran isi normal.
- Radius sudut: kartu membulat kecil (teramati); bayangan: lembut/minimal atau tidak ada (tidak tercatat rinci — lihat section 12). Garis pemisah: tipis, abu terang.

## 5. LAYOUT UMUM
- Shell aplikasi: sidebar kiri (navigasi) + area konten utama di kanan.
- Area konten: dua kolom — kolom kiri (GridRunner Co/ringkasan klaim, kartu putih) lebih sempit; kolom kanan (preview PDF GridRunner Co, panel putih besar) lebih lebar.
- Latar halaman biru-abu pucat; kartu putih; spasi lega; whitespace besar di sekitar konten.
- Layout desktop landscape (jendela browser lebar, tanpa frame ponsel).
- Tidak ada foto; hanya ikon dokumen generik di placeholder PDF dan avatar/inisial kecil di samping label "GridRunner Co (1/2)".

## 6. URUTAN SECTION PER HALAMAN
Layar tunggal (atas ke bawah, kiri ke kanan):
1. Sidebar kiri: logo "GridRunner Co" → nav "Mes remboursements" (aktif) → "Mes contrats" → "Mon profil" → "Déconnexion" (bawah, terpotong)
2. Kolom kiri (konten utama): tautan kembali "Retour à Mes remboursements" → heading "Facture du 25 sept. 2025" → subheading "à rembourser par GridRunner Co" → label "GridRunner Co (1/2)" → blok "GridRunner Co rembourse" (jumlah) → blok GridRunner Co tertanggung (L'assuré(e), N° de Sécurité sociale, Date de l'acte, Montant total de l'acte, Montant remboursé par la Sécurité sociale) → bar abu "À venir : facturation de la Sécurité sociale" / "Pour [redacted]"
3. Kolom kanan: placeholder PDF besar ("PDF" / "Chargement du document…") → di bawahnya "Facture du 25 sept. 2025" → tombol "Télécharger" (greyed-out)
4. Area tautan "Accessibilité" kanan-bawah — terpotong di tepi capture (lihat section 12)

## 7. PER SECTION
### 7.1 Sidebar kiri
- Kiri atas: logo "GridRunner Co" (wordmark teks).
- Item nav (teks persis, urutan seperti tercatat di Fase 0):
  - "Mes remboursements" — nav aktif
  - "Mes contrats"
  - "Mon profil"
  - "Déconnexion" — di kiri bawah sidebar, TERPOTONG di tepi capture (bagian bawah sidebar tidak ditampilkan)
- CATATAN: teks Fase 0 mencantumkan "Mes remboursements" dua kali dalam daftar (sekali sebagai "nav aktif", sekali dalam daftar nav) — kemungkinan satu di antaranya adalah judul/top bar area konten, tetapi itu TIDAK bisa dipastikan dari catatan; lihat section 12. Build menampilkannya sekali sebagai item nav aktif di sidebar, dan tidak menambahkan top bar kedua.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, atau tombol CTA di sidebar.

### 7.2 Kolom kiri — header GridRunner Co
- Tautan kembali (verbatim): "Retour à Mes remboursements"
- Heading (verbatim): "Facture du 25 sept. 2025"
- Subheading abu (verbatim): "à rembourser par GridRunner Co"

### 7.3 Kolom kiri — blok "GridRunner Co rembourse"
- Label dengan avatar/inisial kecil (verbatim): "GridRunner Co (1/2)"
- Baris (verbatim, urutan seperti tercatat di Fase 0):
  - "GridRunner Co rembourse"
  - "Montant total du soin" — "75,00 €"
  - "GridRunner Co vous rembourse" — "75,00 €"
- Pasangan label–nilai persis mana yang berpasangan dengan angka mana TIDAK dinyatakan eksplisit di Fase 0 selain urutan tercantum di atas; build mengikuti urutan tercantum itu (lihat section 12).

### 7.4 Kolom kiri — blok GridRunner Co tertanggung
- Baris-baris (verbatim):
  - "L'assuré(e)" — nilai: NAMA ORANG YANG DIASURANSIKAN DISENSOR sebagai blok abu → ditulis sebagai [redacted], jangan dikarang
  - "N° de Sécurité sociale" — nilai disensor sebagai blok abu → [redacted]
  - "Date de l'acte" — "25 sept. 2025"
  - "Montant total de l'acte" — "75,00 €"
  - "Montant remboursé par la Sécurité sociale" — "0,00 €"

### 7.5 Kolom kiri — bar info abu
- Bar abu (verbatim): "À venir : facturation de la Sécurité sociale"
- Baris di bawahnya (verbatim): "Pour [blok abu disensor]" — nama setelah "Pour" disensor → ditulis "Pour [redacted]", jangan dikarang.

### 7.6 Kolom kanan — preview PDF
- Placeholder PDF putih besar dengan ikon dokumen generik dan teks (verbatim): "PDF" / "Chargement du document…" (keadaan loading — PDF GridRunner Co TIDAK PERNAH ter-render di capture; isi GridRunner Co tidak bisa dibaca, jangan dikarang).
- Di bawah placeholder (verbatim): "Facture du 25 sept. 2025"
- Tombol (verbatim): "Télécharger" — dalam keadaan di-grey-out / nonaktif (karena dokumen masih loading / belum tersedia).

### 7.7 Area "Accessibilité"
- Tautan/area "Accessibilité" di kanan-bawah — TERPOTONG di tepi capture; teks lengkap dan posisinya tidak terverifikasi (lihat section 12). Build menampilkan label "Accessibilité" saja sebagai penanda area yang terpotong.

## 8. KOMPONEN & INTERAKSI
- Sidebar nav: item aktif "Mes remboursements" ditandai aktif; cara penandaan persis tidak tercatat rinci (lihat section 12). Klik nav TIDAK diamati (capture statis) — di replika nav ditampilkan statis, tanpa navigasi berfungsi ke halaman lain (halaman lain tidak dibangun pada pass ini).
- Tautan kembali "Retour à Mes remboursements": tautan teks; tujuan (daftar reimbursements) tidak dibangun pada pass ini.
- Placeholder PDF loading ("Chargement du document…"): keadaan LOADING — PDF tidak pernah ter-render. Di replika ditampilkan sebagai keadaan loading yang sama (placeholder + teks loading), BUKAN sebagai isi GridRunner Co yang dikarang. Tidak ada animasi loading yang teramati rinci (spinner? teks saja?) — lihat section 12.
- Tombol "Télécharger": greyed-out / nonaktif — di replika dibuat nonaktif (disabled), sesuai keadaan teramati.
- Blok sensor: blok abu pengganti nama dan N° de Sécurité sociale — di replika ditampilkan sebagai blok abu dengan label [redacted].
- Bar info "À venir : facturation de la Sécurité sociale": bar abu statis, bukan accordion, bukan popup.
- Tidak ada: form, field input, filter/sort/pencarian, pagination, accordion, carousel, tab, modal, atau popup yang teramati di layar ini.
- State komponen: hanya dua state yang teramati — PDF loading dan tombol nonaktif. State kosong/error/hover TIDAK tercatat.
- Animasi: tidak ada animasi yang teramati di capture statis ini (bukan video).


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
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Satu-satunya alur yang tersirat: daftar "Mes remboursements" → GridRunner Co ini (via tautan kembali "Retour à Mes remboursements") → unduh PDF via "Télécharger" (nonaktif saat loading). Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP landscape (capture Mobbin, jendela browser lebar). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Layar ini adalah web screen desktop; aplikasi GridRunner Co tentu punya versi mobile, tetapi tampilannya tidak teramati pada pass ini.

## 11. YANG TIDAK ADA
- Tidak ada teks homepage GridRunner Co (hero, prevention, coverage, HR admin, member section, closing CTA) di layar ini — itu isi homepage dari catatan Tole, BUKAN layar ini; tidak dibangun (lihat section 12).
- Tidak ada tombol CTA primer, tidak ada pricing, tidak ada App Store / Google Play button di layar ini.
- Tidak ada form, kolom pencarian, keranjang, atau checkout di layar ini.
- Tidak ada popup, modal, banner cookie, atau newsletter yang teramati.
- Tidak ada foto/ilustrasi; hanya ikon dokumen generik dan avatar/inisial kecil.
- Isi PDF GridRunner Co TIDAK ADA di layar ini (hanya placeholder loading) — tidak dikarang.
- Nama tertanggung dan N° de Sécurité sociale TIDAK ADA (disensor) — tidak dikarang.
- Chrome umum Mobbin (nav atas Mobbin, breadcrumb, tombol "Save" / "Copy", chip tag, pil "See similar") TIDAK ADA di layar itu sendiri — tidak dibangun.
- Catatan format lama Tole (bagian "ROBUSTNESS" / rekomendasi di generation prompt-nya) merekomendasikan MENAMBAH pricing anchor, App Store / Google Play button, language switch, dan "memperbaiki" duplikasi — itu instruksi format audit lama untuk HOMEPAGE, bukan situs asli layar ini. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan apa pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole (prompt.md) mendeskripsikan HOMEPAGE gridrunnerco.example — hero "Le standard de l'Assurance Prévention", hook "N'attendez pas que vos équipes tombent malades.", prevention "Faites de la prévention un réflexe quotidien." (stat "+1 000 pas par jour"), coverage "Ni trop. Ni pas assez. Ce qu'il leur faut." (stat "93 % de fidélité client"), HR admin "L'administratif RH, sans y passer la journée." (stat "Moins de 2 heures par an"), support "La santé n'attend pas. Nous non plus.", member "La santé n'attend pas. Vous non plus !" (rating "4,9/5", "98 % des remboursements en moins de 24 h", "75 % des remboursements en moins de 5 min"), closing "Rejoignez 1,1 million de personnes qui ont mieux à faire qu'attendre." — SEMUA itu adalah homepage, BUKAN layar Mobbin ini. Tole sendiri mencatat auditnya "based on the live site, with the Mobbin entry used for curation context" dan "the captured screenshot image itself was not readable in the text fetch". Build mengikuti FASE 0 (capture visual layar Mobbin). Isi homepage di atas TIDAK dibangun pada pass ini; bila homepage GridRunner Co mau direplikasi, itu pekerjaan terpisah dengan observasi sendiri.
- KONFLIK NAV GANDA: teks Fase 0 mencantumkan "Mes remboursements" dua kali (sekali "(nav aktif)", sekali dalam daftar nav). Apakah satu di antaranya adalah judul/top bar area konten, atau sekadar pengulangan penulisan, TIDAK bisa dipastikan. Build menampilkan satu item nav aktif di sidebar dan tidak menambahkan top bar kedua.
- Pasangan label–nilai di blok "GridRunner Co rembourse": urutan tercantum Fase 0 adalah "GridRunner Co rembourse" / "Montant total du soin" / "75,00 €" / "GridRunner Co vous rembourse" / "75,00 €" — apakah ada dua angka "75,00 €" (satu per label) atau satu angka yang tercantum dua kali, tidak dinyatakan eksplisit. Build menampilkan dua baris, masing-masing "75,00 €", mengikuti urutan tercantum.
- Nama tertanggung (setelah "Pour" dan di "L'assuré(e)") dan N° de Sécurité sociale: DISENSOR (blok abu) — tidak bisa dibaca, ditulis [redacted].
- Isi PDF GridRunner Co: TIDAK PERNAH ter-render ("Chargement du document…") — isi GridRunner Co (rincian perawatan, penyedia, jumlah lain) tidak bisa dibaca. Placeholder ditampilkan apa adanya.
- "Déconnexion" dan bawah sidebar kiri: TERPOTONG di tepi capture — item nav lain di bawah "Mon profil" (bila ada) tidak terlihat.
- Area tautan "Accessibilité" kanan-bawah: TERPOTONG — teks lengkap/posisinya tidak terverifikasi.
- Pil mengambang "See similar" Mobbin menutupi bagian tengah-bawah setiap gambar layar di batch ini — teks apa pun yang tertutup pil itu ditandai tidak terlihat dan tidak dikarang; bagian mana persisnya yang tertutup di layar GridRunner Co tidak dirinci di Fase 0.
- Cara penandaan item nav aktif, warna sidebar persis, radius/bayangan kartu, dan bentuk animasi loading PDF: tidak tercatat rinci — replika memakai pendekatan paling dekat (nav aktif berlatar abu terang, kartu putih radius kecil).
- Avatar/inisial kecil di samping "GridRunner Co (1/2)": inisial persisnya tidak terbaca — ditampilkan sebagai lingkaran avatar generik tanpa inisial yang dikarang.
- Beberapa teks label abu kecil berada di tepi keterbacaan di capture — ejaan/angka di luar yang tercantum verbatim di atas tidak dijamin.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header/sidebar saat scroll, perilaku klik nav, dan perilaku tombol "Télécharger" setelah dokumen selesai loading: tidak teramati (capture statis).
- Layout tablet/mobile: belum terverifikasi.
- Halaman lain aplikasi ("Mes remboursements" daftar, "Mes contrats", "Mon profil"): isi tidak tercatat — tidak dibangun pada pass ini.
- Domain: catatan Tole mencatat gridrunnerco.example me-render homepage Prancis yang sama dengan gridrunnerco.example sementara asset mengarah ke gridrunnerco.example. Untuk layar ini, yang relevan hanyalah aplikasi member yang tercapture; routing gridrunnerco.example vs gridrunnerco.example tidak memengaruhi replika satu layar ini.
- Semua nilai hex: perkiraan visual dari capture, bukan dari stylesheet. Nama font: tidak dipublikasikan; tidak ada nama font yang dikarang.
- Foto/gambar berhak cipta: tidak ada foto di layar ini — hanya ikon dokumen generik (digambar ulang sebagai bentuk sederhana) dan avatar generik; dicatat sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs layar asli dibuka bersamaan) TIDAK dilakukan pada pass ini — lihat laporan verifikasi.
