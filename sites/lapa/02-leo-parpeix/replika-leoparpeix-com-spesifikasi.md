# SPESIFIKASI REPLIKA — Julian Weber Craft
# URL: https://julianwebercraft.example (redirect ke https://julianwebercraft.example)
# JENIS SITUS: Portofolio (art director & desainer interaktif)
# Tanggal observasi: 22 Nov 2026 (research Lapa 14:51–15:04 WIB; Fase 0 19:06–19:09 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md (§2 "Julian Weber Craft") dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md (§2 "Leo Julian Weber Craft").
# PENTING: hero WebGL tampil kosong saat capture — scene WebGL tidak bisa
# diverifikasi visual di sesi ini. Semua isi scene hero di bawah ini berasal
# dari rekaman/screenshot Lapa Ninja saja, BUKAN dari pengamatan live.
# Lapa: https://julianwebercraft.example

---

## 1. IDENTITAS
- Nama situs: Julian Weber Craft
- URL: https://julianwebercraft.example (redirect ke https://julianwebercraft.example)
- JENIS SITUS: Portofolio — art director & desainer interaktif. Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Judul halaman: tidak tercatat di berkas observasi — jangan dikarang.
- Tanggal observasi: 22 Nov 2026
- Kategori Lapa: Portfolio, 3D, Creative, Design.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, tapi homepage dibangun sebagai pengalaman satu layar interaktif.
- Halaman utama (ditiru dulu): Homepage — https://julianwebercraft.example — pengalaman WebGL/canvas satu layar ("world building") + daftar "Selected Work" di bawah fold.
- Halaman Work (daftar): dicapai dari kontrol "Work" di homepage. URL tujuannya TIDAK TERLIHAT dari homepage — kontrol Work/About/Playground di DOM homepage berupa tombol tanpa href, jadi URL tujuannya tidak terverifikasi. Replika memakai work.html sebagai halaman daftar Work.
- Halaman About: dicapai dari kontrol "About" di homepage. URL tidak terverifikasi (tombol tanpa href). Replika memakai about.html.
- Halaman Playground: dicapai dari kontrol "Playground" di homepage. URL tidak terverifikasi (tombol tanpa href). Tidak ada halaman Playground di dalam lingkup replika ini (lihat §12).
- Halaman proyek (case study): tiap proyek di daftar "Selected Work" punya halaman case-study terpisah. URL tiap proyek tidak terverifikasi. Replika membangun SATU halaman proyek (project.html) sebagai contoh.
- Footer: tautan Email, Network, Photos, X, CV, dan tautan kontak "Let's talk". Href tiap tautan footer TIDAK terverifikasi.
- Hierarki: Homepage halaman primer; Work, About, Playground, dan halaman-halaman proyek adalah halaman sekunder. Urutan replikasi: homepage, lalu daftar Work, lalu satu halaman proyek, lalu About.
- Tidak ada login, paywall, atau langganan di mana pun.
- Sifat konten: STATIS (konten portfolio). Hero berupa pengalaman WebGL/canvas "world building" — di browser sesi ini area hero tampil kosong/putih dengan hanya daftar proyek yang terlihat, jadi scene WebGL-nya sendiri tidak bisa diverifikasi secara visual. Tanpa video, audio, peta, atau embed sosial di homepage (lihat §12 soal kontrol suara). Bahasa: Inggris saja. Tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Preloader: latar putih ~#FFFFFF, teks hitam kecil ~#111111.
- Hero (ruangan 3D, dari rekaman Lapa): ruangan krem/beige hangat ~#EDE4D3–#F1E9DA (perkiraan), jendela melengkung dengan cahaya biru langit ~#A9C9E8 (perkiraan), patung bunga krem raksasa ~#F6F0E3 (perkiraan), teks 3D gelap ~#2A2620 (perkiraan).
- Area di bawah fold (daftar "Selected Work"): latar dan warna teks tidak tercatat rinci di berkas observasi — kategori warna Lapa: White/Multiple.
- Tidak ada warna aksen yang tercatat namanya di berkas observasi. Jangan karang warna aksen.

## 4. TIPOGRAFI
- Nama font (dari Lapa): grotesk display sans, geometric sans, Sans-Serif.
- Berat font: TIDAK tercatat di berkas observasi — jangan ditebak; pakai berat regular/medium yang tampak netral.
- Ukuran relatif, jarak baris, alignment: TIDAK tercatat rinci di berkas observasi, kecuali: teks preloader "kecil" (small black sans-serif text); teks 3D "©2026 Julian Weber Craft" tampil besar/gelap di scene hero.
- Radius sudut, bayangan, garis pemisah: tidak tercatat di berkas observasi.

## 5. LAYOUT UMUM
- Homepage: pengalaman satu layar interaktif (hero WebGL memenuhi viewport) + daftar "Selected Work" di bawah fold.
- Preloader: satu layar penuh, latar putih, teks hitam kecil.
- Header/nav atas (dari rekaman Lapa): satu baris — "Julian Weber Craft" kiri, "Art director" tengah, "Work / About / Playground" kanan.
- Jarak antar-section, lebar maksimum, padding sisi: tidak tercatat di berkas observasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Preloader (setiap kali halaman dimuat; "World building" tidak selesai di sesi ini)
2. Header/nav atas (Julian Weber Craft / Art director / Work / About / Playground)
3. Hero — ruangan 3D krem/beige ("world building"): jendela melengkung, cahaya biru langit, patung bunga krem raksasa, teks 3D "©2026 Julian Weber Craft", baris "Driven by detail. Obsessed with seamless motion." + prompt "Scroll down"
4. Selected Work — daftar proyek (Rebel Tape, Kryo, Hatbox, Sora Choc, Gallery 20, dst.)
5. Footer — Email, Network, Photos, X, CV, "Let's talk"
Halaman Work: nav + daftar Work (isi di luar daftar yang teramati tidak tercatat).
Halaman proyek (satu contoh): nav + halaman case-study (isi tidak tercatat).
Halaman About: nav + isi About (tidak tercatat).

## 7. PER SECTION
### 7.1 Preloader
- Latar: putih ~#FFFFFF, satu layar penuh.
- Teks, verbatim, dan posisinya (teramati live di sesi ini):
  - Tengah: "CLICK TO ENABLE SOUND" (teks hitam kecil, sans-serif)
  - Kiri bawah: "Julian Weber Craft — Art director & interactive designer"
  - Kanan bawah: "Work / About / Playground"
  - Bar loading berlabel "World building" — bar TIDAK SELESAI me-render scene 3D di sesi ini (tidak selesai/tidak tuntas selama pengamatan).
- TIDAK ADA di preloader (yang tercatat): tidak ada angka persen yang teramati, tidak ada logo/gambar, tidak ada tombol lain yang tercatat.
- Posisi dan ukuran persis bar "World building" tidak tercatat di berkas observasi — jangan dikarang.
- Perilaku setelah bar selesai: TIDAK teramati (bar tidak pernah selesai di sesi ini).

### 7.2 Header / navigasi atas (dari rekaman Lapa — tampilan setelah loading)
- Kiri: "Julian Weber Craft"
- Tengah: "Art director"
- Kanan: "Work" / "About" / "Playground" — di DOM homepage berupa TOMBOL TANPA HREF (bukan tautan <a>), jadi URL tujuannya tidak terlihat dari homepage. Mengklik "Work" di sesi live TIDAK melakukan apa-apa.
- Tidak ada elemen lain di nav yang tercatat: tidak ada tombol CTA, kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live.
- Apakah "Julian Weber Craft" (kiri) dan "Art director" (tengah) berupa tautan atau teks biasa: TIDAK terverifikasi.

### 7.3 Hero — ruangan 3D ("world building")
- CATATAN SUMBER: seluruh isi section ini berasal dari rekaman/screenshot Lapa Ninja, BUKAN dari pengamatan live — di sesi live area hero tampil kosong/putih dan scene WebGL tidak bisa diverifikasi visual.
- Isi scene (dari rekaman Lapa): ruangan 3D krem/beige hangat, jendela melengkung, cahaya biru langit, patung bunga krem raksasa, teks 3D gelap "©2026 Julian Weber Craft".
- Teks di hero, verbatim (dari rekaman Lapa):
  - "©2026 Julian Weber Craft" (teks 3D gelap)
  - "Driven by detail. Obsessed with seamless motion."
  - "Scroll down" (prompt scroll)
- Tombol: TIDAK ADA tombol yang tercatat di hero.
- Bentuk/framing/posisi persis tiap elemen scene (di mana jendela, di mana bunga, ukuran teks 3D): tidak tercatat rinci — hanya deskripsi di atas yang tersedia.

### 7.4 Selected Work (di bawah fold)
- Judul: "Selected Work"
- Daftar proyek — "tak berujung" (endless list) menurut Fase 0; nama yang tercatat, berurutan: "Rebel Tape", "Kryo", "Hatbox", "Sora Choc", "Gallery 20", dst. (proyek-proyek setelah "Gallery 20" TIDAK dienumerasi di berkas observasi — jangan dikarang).
- Tiap proyek punya halaman case-study terpisah.
- Layout daftar (grid vs list vertikal, ada/tidak thumbnail, ada/tidak tahun/kategori per proyek): TIDAK tercatat di berkas observasi.
- Teks lain di section ini: tidak tercatat.

### 7.5 Footer
- Tautan, verbatim, berurutan seperti tercatat: "Email", "Network", "Photos", "X", "CV", dan tautan kontak "Let's talk".
- Href tiap tautan: TIDAK terverifikasi.
- Baris copyright, alamat, tanggal, kredit: TIDAK tercatat di berkas observasi — jangan ditambahkan.
- Urutan tampil tautan di footer (kiri ke kanan / atas ke bawah): tidak tercatat rinci.

### 7.6 Halaman Work (daftar)
- Dicapai dari kontrol "Work". Isi halaman: daftar proyek yang sama dengan "Selected Work" di homepage (nama-nama di §7.4). Judul halaman, layout, dan teks lain di halaman ini TIDAK tercatat di berkas observasi.

### 7.7 Halaman proyek (case study, satu contoh)
- Isi halaman proyek TIDAK tercatat di berkas observasi (tidak ada deskripsi, gambar, peran, tahun, atau hasil yang terekam untuk satu proyek pun). Replika membangun struktur halaman saja (nav + nama proyek + footer) dengan penanda bahwa isinya tidak terobservasi.

### 7.8 Halaman About
- Isi halaman About TIDAK tercatat di berkas observasi. Replika membangun struktur halaman saja (nav + judul "About" + footer) dengan penanda bahwa isinya tidak terobservasi.

## 8. KOMPONEN & INTERAKSI
- Preloader: bar loading "World building" — tidak selesai di sesi ini; perilaku selesainya tidak teramati.
- Sound: kontrol suara — teks preloader "CLICK TO ENABLE SOUND" (tengah) dan interaksi "sound toggle" (tercatat di research sebagai interaksi). Tidak ada audio yang terdengar/dimainkan selama sesi; perilaku setelah suara diaktifkan TIDAK teramati.
- Hero WebGL: pengalaman 3D imersif, scroll prompt ("Scroll down") — model interaksi persis scene 3D (apakah kamera bergerak mengikuti mouse/scroll) TIDAK tercatat rinci.
- Kontrol Work / About / Playground: tombol tanpa href di DOM; mengklik "Work" di sesi live tidak melakukan apa-apa. Di replika, tombol-tombol ini dibangun sebagai tombol yang menavigasi ke halaman yang sesuai (Work → work.html, About → about.html) — ini PENYIMPANGAN yang dicatat (lihat laporan beda); Playground tidak punya halaman yang sesuai di lingkup replika ini sehingga tetap berupa tombol tanpa navigasi.
- Selected Work: tiap proyek menaut ke halaman case-study terpisah (menurut Fase 0). Model interaksi baris daftar (hover, klik) TIDAK tercatat rinci.
- State komponen: loading state teramati (preloader). Empty/no-data, error, disabled, filter/sort/search, pagination: tidak ada yang tercatat di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 13 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load — tampilan pertama | load | Tampilan pertama putih kosong tanpa teks preloader yang terlihat; scene ruangan 3D ter-render penuh dalam rest 5 detik setelah load; load-to-usable kurang dari ~5 detik | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 2 | Tombol "CLICK TO ENABLE SOUND" | klik | Tombol "CLICK TO ENABLE SOUND" tampil kanan atas di scene hero; sengaja TIDAK diklik (tidak ada audio yang diizinkan), jadi tidak ada audio yang terdengar | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 3 | Hero WebGL — scene 3D live | load | Scene WebGL live: daisy putih raksasa di ruangan bermandikan matahari, nav "Work / About / Contact"; scene TER-RENDER live di sesi ini (berbeda dari sesi 22 Nov yang tampil kosong/putih) | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 4 | Lebah terbang mengelilingi scene | kontinu (autoplay) | Lebah kuning/hitam terbang terus mengelilingi scene; posisinya berubah jelas antar screenshot berjarak beberapa detik (tepi kanan, lalu tengah atas, lalu kiri teks "DESIGNER") | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 5 | Bintik debu/cahaya di ruangan | kontinu | Bintik debu/cahaya terlihat di ruangan | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 6 | Bunga dan awan | kontinu | Bunga dan awan tidak menunjukkan perubahan jelas selama 5 detik pengamatan | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026 — tidak ada perubahan jelas selama 5 detik) |
| 7 | Kamera 3D zoom ke daisy saat scroll | scroll | Ruangan 3D pinned dan digerakkan scroll — scroll memperbesar (zoom) kamera ke arah daisy | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 8 | Teks raksasa "FRENCH / INTERACTIVE / DESIGNER" | scroll | Setelah zoom ke daisy, scene berganti ke teks raksasa "FRENCH / INTERACTIVE / DESIGNER" dengan "(Click to feed the bee)" dan intro "Bonjour" | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 9 | Strip horizontal "Selected projects" | scroll | Strip horizontal "Selected projects" (Fernvale, Veilworks, Tidestone…) bergeser menyamping saat scroll ke bawah; halaman panjang (29 proyek di DOM) | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 10 | Hover nav "Work" — underline | hover | Nav "Work" mendapat underline saat di-hover | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 11 | Hover gambar proyek — pill "DRAG" | hover | Hover gambar proyek Fernvale menampilkan label pill kuning "DRAG" yang mengikuti kursor di atas gambar | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 12 | Klik nav "Work" — scroll ke bawah | klik | "Work" tidak bernavigasi — ia meng-scroll halaman ke bawah sedikit ke arah section work | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 13 | Klik link Fernvale "Project ↗" | klik | Membuka tab baru ke https://julianwebercraft.example seketika; tidak ada transisi yang terlihat di tab Leo | tidak tercatat | Terverifikasi (sumber: observasi live Chrome 23 Nov 2026) |
| 14 | Bar preloader "World building" | load | Bar "World building" dari riset tidak terlihat di observasi Chrome 23 Nov (tampilan pertama putih kosong); apakah bar muncul sesaat saat load tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: rekam frame-by-frame saat load, catat apakah bar "World building" muncul dan bagaimana transisi ke scene 3D |
| 15 | Klik lebah ("Click to feed the bee") | klik | Efek klik lebah tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik lebah/teks "(Click to feed the bee)", catat apa yang terjadi |
| 16 | Perilaku setelah suara diaktifkan | klik | Tombol "CLICK TO ENABLE SOUND" sengaja tidak diklik; tidak ada audio yang dimainkan selama sesi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "CLICK TO ENABLE SOUND", catat audio dan perubahan UI yang terjadi |
| 17 | Drag proyek | drag | Drag pada gambar/strip proyek tidak dicoba | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag gambar proyek, catat efeknya |
| 18 | Footer paling bawah + kecepatan gerak | scroll / kontinu | Footer paling bawah tidak tercapai (hanya mencapai area daftar "Archives (29)"); kecepatan/jalur terbang lebah, kecepatan parallax, dan durasi/easing semua gerakan tidak tercatat — DevTools tidak terbuka bahkan di the second browser, jadi tidak ada keyframes/durasi/easing yang bisa dibaca | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll sampai footer paling bawah; ukur kecepatan lebah/parallax; buka DevTools (F12) untuk membaca durasi/easing |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: kontrol Work/About/Playground → halaman masing-masing; proyek di "Selected Work" → halaman case-study; footer → tautan sosial/kontak.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat di berkas observasi (research maupun Fase 0). Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI — jangan ditebak dari deskripsi. Tidak ada menu hamburger yang tercatat di berkas observasi.

## 11. YANG TIDAK ADA
- Tidak ada pricing / halaman harga (portofolio; CTA kontak tersirat lewat About/Playground).
- Tidak ada form apa pun yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA yang tercatat di hero maupun di preloader selain "CLICK TO ENABLE SOUND".
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat (daftar "Selected Work" disebut "tak berujung" tapi mekanisme pemuatannya tidak tercatat — jangan diasumsikan infinite scroll).
- Tidak ada video player, peta, atau embed sosial di homepage yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada angka persen pada preloader yang teramati.

## 12. YANG BELUM PASTI
- ISI SCENE WEBGL HERO — tidak bisa diverifikasi visual di sesi ini (area hero tampil kosong/putih; bar "World building" tidak selesai). Semua deskripsi scene (ruangan krem/beige, jendela melengkung, cahaya biru langit, patung bunga krem raksasa, teks 3D "©2026 Julian Weber Craft") berasal dari rekaman/screenshot Lapa Ninja saja. Replika memakai pengganti stilasi (panel krem, jendela melengkung, bentuk bunga abstrak) dan MENCATATNYA sebagai pengganti, bukan scene asli.
- Perilaku preloader setelah bar "World building" selesai — tidak teramati (bar tidak pernah selesai di sesi ini). Posisi/ukuran persis bar juga tidak tercatat.
- Perilaku suara setelah "CLICK TO ENABLE SOUND" diklik — tidak teramati (tidak ada audio yang dimainkan selama sesi).
- URL tujuan Work / About / Playground — tidak terlihat dari homepage (tombol tanpa href). URL halaman proyek individual — tidak terverifikasi.
- Href tautan footer (Email, Network, Photos, X, CV, "Let's talk") — tidak terverifikasi.
- Nama-nama proyek "Selected Work" setelah "Gallery 20" — tidak dienumerasi ("dst.") — jangan dikarang.
- Isi halaman proyek (case study) dan isi halaman About — tidak tercatat sama sekali.
- Layout daftar "Selected Work" (grid/list, thumbnail, tahun, kategori) — tidak tercatat.
- Baris copyright / alamat / kredit footer — tidak tercatat.
- Apakah "Julian Weber Craft" (kiri nav) dan "Art director" (tengah nav) berupa tautan atau teks biasa — tidak terverifikasi.
- Layout tablet/mobile — belum terverifikasi. Ukuran viewport observasi tidak tercatat.
- KONFLIK CATATAN: berkas Fase 0 menulis "(desain biru gelap/hitam)" pada baris "Tanpa toggle gelap/terang" — ini bertentangan dengan preloader putih yang teramati live dan ruangan krem/beige hangat dari rekaman Lapa. Spesifikasi ini mengikuti preloader live + rekaman Lapa; frasa "biru gelap/hitam" dicatat sebagai tidak terverifikasi/konflik dan TIDAK dipakai sebagai dasar warna.
- KONFLIK CATATAN (audio): berkas Fase 0 menulis "Tanpa video, audio, peta, atau embed sosial di homepage", sementara research mencatat kontrol suara ("CLICK TO ENABLE SOUND", "sound toggle"). Spesifikasi ini mencatat keduanya apa adanya: tidak ada file audio/player yang teramati, tapi kontrol suara ADA. Perilaku audionya tidak terverifikasi.
- Foto/gambar berhak cipta: scene WebGL dan gambar proyek tidak bisa disalin mentah — replika memakai pengganti stilasi dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- REVISI 23 NOV 2026 (observasi live the second browser): klik nav "Work" — sesi 22 Nov tidak melakukan apa-apa, observasi 23 Nov meng-scroll halaman ke bawah sedikit ke arah section work (tidak bernavigasi). Perbedaan antar sesi ini dicatat; penyebabnya tidak terverifikasi.
- REVISI 23 NOV 2026: bar preloader "World building" dari riset tidak terlihat di observasi Chrome 23 Nov (tampilan pertama putih kosong); scene 3D ter-render penuh dalam rest 5 detik. Apakah bar muncul sesaat saat load tidak tercatat.
