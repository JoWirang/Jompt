# SPESIFIKASI REPLIKA — Sightline 19 (sightline19.example)
# URL: https://sightline19.example
# JENIS SITUS: Company profile / landing page — landing page acara/festival (Sightline 19 2027, "The city of nomadic future")
# Tanggal observasi: 22 Nov 2026 (live, desktop; observasi Fase 1 di siteinspire-research-2026-11-22.md §4; Fase 0 di siteinspire-fase-0-batch1-2026-11-22.md bagian 04)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan di situs maupun di halaman SiteInspire.
# Sumber: ~/workspace/design-prompts/siteinspire-research-2026-11-22.md (§4 Sightline 19) dan ~/workspace/replika-website/siteinspire-fase-0-batch1-2026-11-22.md (04 Sightline 19).
# SiteInspire: published 12 November 2026. Categories: Big Type; Culture; Music; Conferences & Festivals. Credits: Sightline 19 Darbish — Design & Art Direction.

---

## 1. IDENTITAS
- Nama situs: Sightline 19 (wordmark "S◇GHTLINE 19")
- URL: https://sightline19.example
- JENIS SITUS: Company profile / landing page — landing page acara/festival (Sightline 19 2027, "The city of nomadic future"). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan di mana pun. Ticketing bersifat eksternal.
- Halaman utama (ditiru dulu): Homepage — https://sightline19.example
- Halaman saudara (dari menu atas): Gallery — https://sightline19.example Tours — https://sightline19.example About — https://sightline19.example Open Call — https://sightline19.example Hierarki: Home → Gallery / Tours / About / Open Call (semua saudara).
- Urutan replikasi: Home, lalu Gallery, lalu Tours (sesuai Fase 0). About dan Open Call TIDAK direplikasi pada pass ini — isinya tidak terobservasi (lihat §12).
- Tautan eksternal (terverifikasi dari Fase 0): "Get City Pass" adalah tautan tiket eksternal → https://sightline19.example
- Sifat konten: sebagian besar konten acara STATIS (teks dan foto tetap). Satu-satunya elemen dinamis yang teramati: foto hero yang bergilir (tampaknya sekuens video/foto — lihat §7.2 dan §12) dan counter loader "08" saat first paint. Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed sosial yang teramati di homepage. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang. Banner cookie ada (lihat §7.8).

## 3. PALET WARNA (perkiraan visual)
- Latar loader / first paint: abu-abu ~#9A9A9A–#B0B0B0 (perkiraan) — layar abu-abu dengan counter "08".
- Fotografi full-bleed mendominasi halaman: canyon reds and browns ~#8A4A2E–#A85A38 (perkiraan), grafiti reds and blues ~#C0392B / ~#2E5AAC (perkiraan), dusk sky ~#3A4666–#7A6A8A (perkiraan).
- Teks utama di atas foto: putih ~#FFFFFF.
- Tombol "GET CITY PASS": latar putih ~#FFFFFF dengan teks dark-blue ~#1B2A6B (perkiraan).
- Banner cookie: latar putih ~#FFFFFF dengan tombol "ACCEPT" dark-blue ~#1B2A6B (perkiraan).
- Tidak ada warna aksen lain yang tercatat dalam observasi. Semua hex di atas adalah PERKIRAAN VISUAL dari deskripsi warna, bukan nilai dari stylesheet — jangan diklaim sebagai nilai asli.

## 4. TIPOGRAFI
- Dua gaya (nama font TIDAK dipublikasikan — jangan karang nama font; pakai sans-serif yang mirip):
  1. Display: sans-serif sangat besar, BOLD, tight (rapat) — dipakai untuk headline hero ("The city of nomadic future") dan heading section.
  2. Label/navigasi: sans-serif kecil, UPPERCASE — dipakai untuk navigasi ("GALLERY / TOURS / ABOUT / OPEN CALL") dan label.
- Berat font: headline dan heading section bold (teramati); navigasi dan label berat regular/medium (teramati sebagai sans kecil uppercase — berat persisnya tidak diisolasi, lihat §12).
- Radius sudut: tidak tercatat dalam observasi — tombol "GET CITY PASS" dan banner cookie tampil sebagai persegi/kotak (tidak ada sudut membulat yang tercatat). Jangan menambahkan radius yang tidak teramati.
- Bayangan: tidak ada yang tercatat dalam observasi.
- Garis pemisah: tidak ada yang tercatat dalam observasi.

## 5. LAYOUT UMUM
- Full-bleed: fotografi memenuhi lebar layar (hero full-bleed; foto-foto section memenuhi lebar).
- Header: satu baris — navigasi kiri, wordmark di tengah, tombol "GET CITY PASS" kanan. Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK teramati — lihat §12.
- Lebar maksimum / padding sisi / jarak antar-section: tidak tercatat dalam observasi — lihat §12. Jangan mengarang angka layout; pakai jarak yang wajar mengikuti karakter full-bleed fotografi.
- Urutan section homepage mengikuti §6 di bawah, tanpa diubah.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Loader / first paint (layar abu-abu + counter "08", lalu foto hero termuat)
2. Header (fixed? — belum terverifikasi; lihat §12)
3. Hero — foto full-bleed + headline "The city of nomadic future" + standfirst + tombol "GET CITY PASS" kedua
4. Intro — "For a few days every summer, a new city emerges on the southern shore of Lake Varenkol, Northmere" + dua foto
5. City Pass benefits — "One ticket opens the whole city for all three days" + grid ikon delapan kartu
6. Line-up — "Line up Sightline 19 2026" + daftar bernomor 18 artis yang bisa diklik
7. Partners — "The people who build the city together with us" + grid logo 12 partner
8. FAQ — "Your questions answered before you arrive in the city" + accordion ("TICKETS" dan "VENUE AND TRANSFERS")
9. Closing / footer — "See you in the city by the lake from 16 to 18 July" + CONTACTS + OFFICE + baris copyright + FOLLOW
10. Banner cookie — ACCEPT / DECLINE (posisi dan perilaku tampilnya lihat §7.8)
Halaman Gallery (/gallery): isi TIDAK terobservasi — hanya header + footer yang bisa direplikasi dari homepage; lihat §12.
Halaman Tours (/tours): isi TIDAK terobservasi — hanya header + footer yang bisa direplikasi dari homepage; lihat §12.

## 7. PER SECTION
### 7.1 Loader / first paint
- Layar abu-abu dengan counter "08" saat first paint; lalu foto hero termuat. Render live lambat: foto hero muncul setelah layar abu-abu.
- Warna latar abu-abu ~#9A9A9A–#B0B0B0 (perkiraan). Posisi counter "08" di layar, ukuran, dan apakah counter menghitung naik atau statis — TIDAK tercatat dalam observasi; lihat §12.
- TIDAK ADA elemen loader lain yang tercatat (tidak ada progress bar, spinner, logo, atau teks lain yang tercatat).

### 7.2 Header (satu baris, semua halaman)
- Kiri: menu, berurutan: "GALLERY" / "TOURS" / "ABOUT" / "OPEN CALL".
- Tengah: wordmark "S◇GHTLINE 19" (huruf K, simbol ◇, LFEST).
- Kanan: tombol "GET CITY PASS" (putih, teks dark-blue) — tautan eksternal ke https://sightline19.example
- Tidak ada: ikon pencarian, pengalih bahasa, hamburger, keranjang, jam live, atau elemen header lain yang tercatat.
- Perilaku saat scroll (fixed/menyusut/hilang) TIDAK teramati — lihat §12.

### 7.3 Hero
- Foto full-bleed yang BERGILIR di antara foto-foto: pertama dinding mural grafiti, lalu lanskap ngarai. SiteInspire capture menunjukkan versi mural.
- Foto bergilir: model pergantian (crossfade vs potong langsung) dan intervalnya TIDAK tercatat — lihat §12. Fase 0 mencatat hero fullscreen memakai imagery bergerak (tampaknya sekuens video/foto); sifat pastinya (video vs slideshow foto) TIDAK terverifikasi — lihat §12.
- Teks, verbatim, berurutan:
  - Headline putih raksasa: "The city of nomadic future"
  - Di kanan bawah, standfirst: "A place where music, contemporary art, nomadic culture and breathtaking nature come together to imagine new ways of living, creating and connecting."
  - Tombol kedua: "GET CITY PASS" (tautan eksternal yang sama, https://sightline19.example).
- Tombol lain: TIDAK ADA di hero. Tidak ada label kecil, angka/statistik, atau timer yang tercatat di hero.

### 7.4 Intro
- Teks, verbatim: "For a few days every summer, a new city emerges on the southern shore of Lake Varenkol, Northmere"
- Dua foto: (1) performer dengan headdress matahari saat senja; (2) fashion show dengan setelan perak di dekat geodesic dome saat matahari terbenam.
- Tidak ada judul section, tombol, atau teks lain yang tercatat di section ini.

### 7.5 City Pass benefits
- Judul, verbatim: "One ticket opens the whole city for all three days"
- Grid ikon delapan kartu, berurutan:
  1. "Three days" — "entry for the full run"
  2. "Music stages"
  3. "Workshops" — "workshops and masterclasses"
  4. "Practices" — "meditation, yoga and more"
  5. "Gallery"
  6. "Cinema" — "films by young directors"
  7. "Installations" — "light and art installations"
  8. "Forum" — "talks by international speakers and partner giveaways"
- Deskripsi kartu 2 ("Music stages") dan kartu 5 ("Gallery") TIDAK tercatat dalam observasi — jangan dikarang; lihat §12. Bentuk ikon tiap kartu TIDAK tercatat — lihat §12.

### 7.6 Line-up
- Judul, verbatim: "Line up Sightline 19 2026"
- Daftar bernomor yang bisa diklik, 18 artis, berurutan (nomor + nama + peran, verbatim):
  01 "Solvane" (Artist) / 02 "Kharu" (DJ) / 03 "Kivane" (DJ) / 04 "Maro Blue" (DJ) / 05 "Padrin" (DJ) / 06 "Aimò" (DJ) / 07 "Aleksei Morrow" (DJ) / 08 "Kelato" (DJ) / 09 "Mira Brennet" (DJ) / 10 "Iniiiron" (DJ) / 11 "Edrigo" (DJ) / 12 "Qarasand" (Artist) / 13 "Slav Sunmoor" (DJ) / 14 "Aisaru" (Artist) / 15 "Fuyan" (DJ) / 16 "Henrik Thorne" (DJ) / 17 "Ön" (ӨН) (Artist) / 18 "Vardo" (Artist)
- Teks mencatat full Sightline 19 2027 line-up akan diungkap nanti — kalimat persis catatan itu TIDAK terekam verbatim dalam observasi (hanya ringkasannya); lihat §12.
- Perilaku klik tiap baris (membuka detail artis? memutar audio? navigasi?) TIDAK tercatat — lihat §12. Daftar ini dicatat sebagai "bisa diklik" saja.
- Perhatikan ejaan: "Aimò" (o dengan aksen grave), "Ön" (ӨН) — "ӨН" dalam huruf Kiril di dalam tanda kurung — dan "Iniiiron" (tiga huruf i). Jangan "memperbaiki" ejaan ini.

### 7.7 Partners
- Judul, verbatim: "The people who build the city together with us"
- Grid logo, 12 partner, berurutan (nama persis seperti tercatat): "MapGrid", "Bazaar Plaza", "Flashline", "Cultural Office of Westmark", "Liberta", "Lindenhaus Institute", "Steppe Sport", "Steppe Camp", "Creative Hubs", "Alpine Cultural Fund", "Ironline Gym", "Full Charge".
- Tampilan logo (gambar logo asli vs teks) TIDAK tercatat — lihat §12. Tidak ada tautan yang tercatat untuk tiap logo.

### 7.8 FAQ
- Judul, verbatim: "Your questions answered before you arrive in the city"
- Model interaksi: ACCORDION — klik untuk membuka, sisanya tersembunyi; accordion mengembang dan mengempis. BUKAN semua jawaban tampil sekaligus.
- Grup "TICKETS":
  - Pertanyaan (verbatim): "Where can I buy tickets offline?" — Jawaban (fakta yang tercatat, bukan kalimat verbatim penuh): Altaven office, Lakeside Row 12, 10:00–18:00 Mon–Fri; phone/WhatsApp +00 555 010 470; hello@sightline19.example. Kalimat jawaban persisnya TIDAK terekam verbatim — lihat §12.
  - Pertanyaan (verbatim): "What is included in the ticket price?" — Jawaban TIDAK tercatat — lihat §12. Jangan dikarang.
- Grup "VENUE AND TRANSFERS":
  - Pertanyaan (verbatim): "When and where does Sightline 19 take place?" — Jawaban (fakta yang tercatat): 16, 17 and 18 July 2027, southern shore of Lake Varenkol, Northmere; 301 km, about 3–4 hours by car from Altaven. Kalimat jawaban persisnya TIDAK terekam verbatim — lihat §12.
  - Pertanyaan (verbatim): "How do I get to the festival from Altaven, Kessara or Doruna?" — Jawaban (fakta yang tercatat): transfers by bus and minibus. Kalimat jawaban persisnya TIDAK terekam verbatim — lihat §12.
  - Baris (verbatim): "NO ANSWER? TEXT US ON TELEGRAM" — tautan Telegram atau teks biasa TIDAK tercatat — lihat §12.
- Apakah ada pertanyaan FAQ lain di luar empat di atas TIDAK tercatat — lihat §12. Apakah accordion membuka satu panel saja atau bisa beberapa sekaligus TIDAK tercatat — lihat §12.

### 7.9 Closing / footer
- Baris penutup, verbatim: "See you in the city by the lake from 16 to 18 July"
- "CONTACTS" — "+00 555 010 470" dan "hello@sightline19.example" (href tel:/mailto: tidak terverifikasi — lihat §12).
- "OFFICE" — "Altaven, Lakeside Row 12, Mon–Fri 10:00–18:00"
- Baris bawah: "© 2026, All rights reserved", "Privacy", "By sightline19.example"
- "FOLLOW" — "Instagram", "Facebook", "YouTube" (URL tiap akun sosial TIDAK tercatat — lihat §12).
- Banner cookie: menawarkan "ACCEPT" / "DECLINE" — latar putih, tombol "ACCEPT" dark-blue. Teks banner cookie (kalimat persisnya) TIDAK tercatat; posisi banner dan apakah muncul di semua halaman TIDAK tercatat — lihat §12.
- Perhatian tanggal: tahun festival adalah 2027 ("Sightline 19 2027", "16, 17 and 18 July 2027") sementara copyright footer "© 2026" — keduanya verbatim dari observasi; jangan disamakan.

## 8. KOMPONEN & INTERAKSI
- Hero: foto BERGILIR (crossfade/cycling) — model pergantian dan interval tidak tercatat (§12); jangan bekukan pada satu foto saja.
- Line-up: daftar bernomor yang BISA DIKLIK — perilaku klik tidak tercatat (§12); jangan mengarang tujuan klik (detail artis, audio, dsb.).
- FAQ: ACCORDION — klik membuka/menutup jawaban; jawaban tersembunyi sampai dibuka. Jangan dibuat semua jawaban tampil sekaligus.
- Tombol "GET CITY PASS": muncul dua kali (header + hero kanan bawah) — keduanya tautan eksternal ke https://sightline19.example
- Banner cookie: ACCEPT / DECLINE — perilaku klik (menghilangkan banner) tidak tercatat secara eksplisit; bangun sebagai banner yang bisa ditutup dengan salah satu tombol dan catat sebagai asumsi di laporan verifikasi.
- Loader/first paint: layar abu-abu + counter "08", lalu foto hero termuat (render lambat).
- State komponen: loading state teramati (first paint abu-abu + "08"). Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA yang tercatat di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state menu: tidak tercatat.
- Animasi lain: tidak ada animasi yang tercatat selain hero yang bergilir dan accordion FAQ.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 16 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Foto hero bergilir (slideshow foto) | auto | Foto full-bleed berganti di antara foto-foto (pertama mural grafiti, lalu lanskap ngarai) | tidak tercatat | TIDAK terverifikasi di observasi |
| 2 | FAQ accordion mengembang/mengempis | klik | Jawaban tersembunyi sampai dibuka; accordion mengembang dan mengempis saat diklik — gerakan expand/collapse tidak dites di observasi live; hanya state yang teramati: pertanyaan pertama expanded secara default, yang lain collapsed | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik item FAQ lain, amati gerakan mengembang/mengempis dan durasinya |
| 3 | Loader first paint "08" | load | Layar abu-abu dengan counter "08" saat first paint, lalu foto hero termuat — nilai "08" tidak teramati live; yang teramati sekali adalah angka biru kecil "13" | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Baris line-up bisa diklik | klik | Daftar bernomor 18 artis bisa diklik; perilaku setelah klik tidak tercatat — hover teramati memunculkan preview (lihat baris 16); klik sendiri belum dites | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Model pergantian foto hero | auto | Bukan crossfade maupun slideshow foto: hero adalah video dengan scene cut (potong langsung antar scene), bukan satu shot lambat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Interval pergantian foto hero | auto | Tidak ada interval slideshow: hero adalah video kontinu dengan scene cut, jadi jeda antar foto tidak berlaku | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Sifat media hero (video vs slideshow foto) | auto | Hero adalah video fullscreen autoplay (full-bleed di belakang headline fixed "The city of nomadic future"), bukan slideshow foto | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Perilaku klik baris line-up | klik | Tujuan/isi yang dibuka saat baris artis diklik tidak tercatat; hanya hover yang dites di observasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik baris line-up, catat apa yang terjadi |
| 9 | Accordion satu panel vs beberapa panel | klik | Apakah accordion hanya membuka satu panel atau bisa beberapa sekaligus tidak tercatat; membuka item lain tidak dites di observasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dua pertanyaan FAQ berurutan, catat apakah panel pertama menutup |
| 10 | Perilaku header saat scroll | scroll | Apakah header fixed, menyusut, atau hilang saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan catat perilaku header |
| 11 | Counter loader "08" | load | Posisi, ukuran, dan apakah counter menghitung naik atau statis tidak tercatat; yang teramati hanya nilai "13" sekali (lihat baris 13) — nilai awal, nilai akhir (diduga 100), dan rate tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman, amati counter dari first paint |
| 12 | Respons banner cookie saat ACCEPT/DECLINE | klik | Perilaku setelah ACCEPT/DECLINE diklik (banner hilang atau tidak) tidak tercatat secara eksplisit; banner dibiarkan tidak disentuh di observasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik ACCEPT dan DECLINE, catat respons banner |
| 13 | Preloader numerik "13" | load | Capture pertama: halaman abu terang kosong dengan hanya angka biru kecil "13" di tengah dekat bawah; dalam wait 6 detik loader hilang dan hero penuh ter-render | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Video hero fullscreen autoplay | load | Video full-bleed di belakang headline fixed "The city of nomadic future": cut antar scene — orang di dekat van, wanita merah/hitam berjalan di luar ruangan, close-up kaki di balance board/pipa; 87,69% pixel yang di-sample berubah dalam 2,50 detik; tanpa kontrol yang ditampilkan | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Kolase scroll-driven di bawah hero | scroll | Konten tersusun sebagai kolase: blok teks dan gambar pada offset bertangga (intro, tile benefit tiket — Three days, Music stages, Workshops, Practices, Gallery, Cinema, Installations, Forum); satu gambar kecil tertangkap semi-transparan/fading in di atas tampilan yang di-scroll; posisi bergeser dengan scroll; timing scroll per elemen tidak diukur | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Preview hover line-up | hover | Hover pada nama artis/DJ (dites: "01 Solvane"): nama yang di-hover mendapat highlight background biru solid; preview besar di tengah muncul — foto portrait Solvane yang diperbesar dengan nama dalam type besar ber-highlight biru dan paragraf bio dalam baris ber-highlight pill biru; muncul dalam satu action round-trip (<~1 detik) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi menu (Gallery / Tours / About / Open Call → halaman saudara); tombol "GET CITY PASS" → tautan tiket eksternal https://sightline19.example (halaman eksternal, bukan bagian dari replika ini).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak dicatat dalam observasi). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada harga tiket yang tercatat di homepage (tidak ada daftar harga City Pass).
- Tidak ada popup atau modal yang tercatat (selain banner cookie).
- Tidak ada newsletter, langganan, akun/login, keranjang, atau checkout di domain ini (ticketing eksternal).
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.
- Tidak ada tombol CTA selain dua tombol "GET CITY PASS" (header + hero) yang tercatat.

## 12. YANG BELUM PASTI
- Isi halaman Gallery (/gallery), Tours (/tours), About (/about), dan Open Call (/open-call) — TIDAK terobservasi sama sekali (observasi Fase 1 hanya membaca homepage; Fase 0 hanya mencatat URL dan hierarkinya). Gallery dan Tours direplikasi sebagai halaman dengan header/footer yang sama dan penanda "[Content not captured verbatim…]" — jangan dikarang. About dan Open Call tidak direplikasi pada pass ini.
- Kalimat jawaban FAQ persisnya — hanya fakta-fakta jawaban yang tercatat (kantor Altaven, nomor telepon, email, tanggal 16, 17 and 18 July 2027, jarak 301 km, about 3–4 hours, transfers by bus and minibus). Kalimat lengkap jawaban TIDAK terekam verbatim; jawaban "What is included in the ticket price?" tidak tercatat sama sekali.
- Kalimat persis catatan "full Sightline 19 2027 line-up will be revealed later" — hanya ringkasannya yang tercatat.
- Perilaku klik baris line-up (tujuan/isi yang dibuka) — tidak tercatat.
- Deskripsi kartu benefit "Music stages" dan "Gallery" — tidak tercatat.
- Bentuk ikon delapan kartu benefit — tidak tercatat.
- Tampilan logo partner (gambar logo vs teks) dan tautan tiap logo — tidak tercatat.
- Sifat hero bergerak: video vs slideshow foto, model pergantian (crossfade/potong), interval pergantian, jumlah total foto — tidak tercatat. Hanya dua foto yang teridentifikasi (mural grafiti, lalu lanskap ngarai).
- Loader: posisi dan ukuran counter "08", apakah menghitung naik atau statis, durasi — tidak tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak tercatat.
- Teks banner cookie persisnya, posisi banner, apakah muncul di semua halaman, perilaku klik ACCEPT/DECLINE — tidak tercatat.
- "NO ANSWER? TEXT US ON TELEGRAM" — tautan atau teks biasa — tidak tercatat.
- URL akun sosial (Instagram, Facebook, YouTube) dan href telepon/email footer — tidak tercatat.
- Apakah ada pertanyaan FAQ lain di luar empat yang tercatat — tidak tercatat.
- Apakah accordion FAQ membuka satu panel saja atau bisa beberapa sekaligus — tidak tercatat.
- Berat font persis navigasi/label, lebar maksimum, padding sisi, jarak antar-section, radius sudut — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Foto berhak cipta: semua foto (hero, intro, dan foto-foto lain) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (gradien/siluet sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada data live yang perlu di-snapshot (hero bergilir dibangun sebagai slideshow; tanggal festival 16, 17 and 18 July 2027 adalah tanggal acara, bukan tanggal observasi).
- KONFLIK observasi live 23 Nov 2026 (batch 4) vs klaim lama:
  - Hero BUKAN slideshow foto bergilir: live teramati video fullscreen autoplay dengan scene cut (potong langsung antar scene, 87,69% pixel berubah dalam 2,50 detik), bukan foto mural grafiti lalu lanskap ngarai yang berganti. Klaim lama "foto hero bergilir" (§8A baris 1) TIDAK terverifikasi; replika yang membangun hero sebagai slideshow foto adalah salah model medianya dan perlu dibangun ulang sebagai video.
  - Counter loader BUKAN "08": live teramati sekali angka biru kecil "13" di tengah dekat bawah halaman abu terang, hilang dalam wait 6 detik. Nilai "08" tidak teramati; nilai awal, nilai akhir (diduga 100), dan rate counter tetap tidak teramati.
  - Gerakan expand/collapse accordion FAQ tidak teramati live (membuka item lain tidak dites); hanya state yang terkonfirmasi: pertanyaan pertama expanded secara default, yang lain collapsed.
  - Klik baris line-up tidak dites live; yang teramati adalah hover preview (highlight biru + preview besar foto portrait + bio), bukan perilaku klik.
