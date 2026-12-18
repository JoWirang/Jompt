# SPESIFIKASI REPLIKA — Clover Mill Prime
# URL: https://clovermillprime.example
# JENIS SITUS: Company profile / landing page — restoran (taco dining room, Ciudad Arcilla, Kolombia)
# Tanggal observasi: 22 Nov 2026 (observasi live, SiteInspire batch 1)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/siteinspire-research-2026-11-22.md (§7 Clover Mill Prime) dan
# replika-website/siteinspire-fase-0-batch1-2026-11-22.md (§07 Clover Mill Prime).
# Situs ini BERBAHASA SPANYOL seluruhnya — semua teks di bawah ini disalin verbatim
# dalam bahasa Spanyol; JANGAN diterjemahkan ke Inggris atau Indonesia.

---

## 1. IDENTITAS
- Nama situs: Clover Mill Prime
- URL: https://clovermillprime.example
- JENIS SITUS: Company profile / landing page — restoran (taco dining room, Ciudad Arcilla, Kolombia). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- SiteInspire: https://clovermillprime.example — published 10 November 2026. Categories: Big Type; Colourful; Food & Drink; Cafés, Bars & Restaurants. Credits: Trazo Studio — Design & Art Direction, Development, Project Management. No award shown.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan di mana pun. Reservasi tampaknya langkah eksternal/booking.
- Halaman utama (ditiru dulu): Homepage — https://clovermillprime.example
- Halaman 2: Nosotros — https://clovermillprime.example — dicapai dari menu atas.
- Halaman 3: Barra de Tacos (Taqueria) — https://clovermillprime.example — dicapai dari menu atas.
- Halaman 4: Comedor — https://clovermillprime.example — dicapai dari menu atas.
- Halaman 5: Social — https://clovermillprime.example — dicapai dari menu atas.
- "Menús" adalah tombol menu (dropdown, tanpa href langsung yang teramati) — bukan halaman tersendiri yang teramati.
- Tombol bundar "Reserva restaurante" juga ada (target tautannya tidak teramati).
- Hierarki: Home → Nosotros / Barra de Tacos / Comedor / Social (saudara), dengan Menús sebagai dropdown.
- Urutan replikasi: Home + Comedor + Nosotros.
- Sifat konten: STATIS (teks dan foto restoran tetap). Tidak ada harga live, stok, feed, atau data API yang teramati. Tidak ada video, audio, peta, 3D, atau embed yang teramati di homepage. Bahasa: Spanyol saja, tanpa toggle Inggris. Tidak ada toggle gelap/terang. Tema gradien warna-warni.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: gradien vertikal setinggi penuh — dark teal di atas, melalui green dan bright yellow, ke cream/white di bawah. Perkiraan hex (PERKIRAAN VISUAL, bukan nilai dari stylesheet):
  - Dark teal (atas): ~#0E4F4A (perkiraan)
  - Green (tengah atas): ~#2E7D32 (perkiraan)
  - Bright yellow (tengah bawah): ~#FFD400 (perkiraan)
  - Cream/white (bawah): ~#FFF8E7 (perkiraan)
- Aksen pink: ~#FF5C8A (perkiraan) — dipakai pada: outline foto pill hero dan badge bundar "Reserva restaurante".
- Teks utama: putih di atas gradien gelap (atas) — warna teks di atas bagian gradien terang (kuning/cream) tidak teramati secara terpisah; lihat section 12.
- Tidak ada hex atau nama warna yang dipublikasikan — jangan karang nilai lain.

## 4. TIPOGRAFI
- Dua pemakaian:
  1. Display: sans uppercase SANGAT BESAR, bold, condensed — untuk headline hero dan manifesto (satu kata per baris).
  2. Isi/label: sans uppercase kecil — untuk navigasi, alamat, dan label.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans condensed bold yang mirip untuk display dan sans kecil untuk label.
- Berat font: bold (headline/manifesto, teramati); berat font label/navigasi tidak teramati secara terpisah — jangan ditebak lebih spesifik dari "kecil, uppercase".
- Radius sudut: foto hero berbentuk pill/lengkung (arched/pill frame) — sudut sangat membulat di atas (lengkung penuh), bukan kotak tajam.
- Bayangan: tidak teramati — jangan ditambahkan.
- Garis pemisah: tidak teramati — jangan ditambahkan.

## 5. LAYOUT UMUM
- Satu halaman panjang dengan latar gradien vertikal setinggi penuh (gradien membentang dari atas sampai bawah halaman).
- Header: navigasi desktop/mobile DUPLIKAT (dua versi navigasi yang sama — desktop dan mobile — tercatat di struktur halaman). Perilaku header saat scroll (fixed? menyusut? hilang?) tidak teramati — lihat section 12.
- Hero: headline besar di satu sisi, foto pill/lengkung di sisi lain (foto orang di bawah pergola kayu), badge bundar pink di kanan bawah hero.
- Section dua kartu besar berdampingan (dua lantai), lalu manifesto satu kata per baris, lalu band marquee scrolling, lalu dua kartu lagi, lalu social, lalu footer.
- Lebar maksimum container, padding sisi, dan jarak antar-section tidak teramati dari catatan — jangan dikarang; pakai nilai yang masuk akal dan catat di laporan verifikasi sebagai perkiraan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (navigasi desktop/mobile duplikat) + tombol dropdown "MENÚS" + tautan home
2. Hero — headline "COMEDOR DE TACOS Y TORTILLAS DE COL & MX" + alamat + foto pill + badge bundar pink "Reserva restaurante"
3. Two floors — dua kartu besar: "SEGUNDO PISO — BARRA DE TACOS" dan "TERCER PISO — COMEDOR"
4. Manifesto — satu kata per baris + paragraf lanjutan + tautan "CONOCE MÁS"
5. Marquee — band scrolling kontinu, frasa diulang dua belas kali
6. Barra / Comedor (lagi) — dua kartu lanjutan: "BARRA DE TACOS" dan "COMEDOR"
7. Social — "@clovermillprime — SÍGUENOS" + lima tautan Instagram
8. Footer — heading besar + navigasi + alamat + kredit + copyright + tautan legal
Halaman Comedor (/comedor): isi halaman TIDAK terekam dalam observasi — lihat section 12.
Halaman Nosotros (/nosotros): isi halaman TIDAK terekam dalam observasi — lihat section 12.

## 7. PER SECTION
### 7.1 Header (navigasi desktop/mobile duplikat)
- Tautan home (teks/logo persisnya tidak terekam — lihat section 12).
- Menu, berurutan, huruf kapital semua: "NOSOTROS" / "BARRA DE TACOS" / "COMEDOR" / "SOCIAL".
- Tombol dropdown "MENÚS" — membuka dropdown; isi dropdown TIDAK teramati (lihat section 12).
- Tidak ada: jam live, kolom pencarian, ikon keranjang/akun, pengalih bahasa — tidak ada di catatan; jangan ditambahkan.
- Berapa baris headernya dan apa yang berubah saat scroll: tidak teramati — lihat section 12.

### 7.2 Hero
- Foto: foto berbentuk pill/lengkung (arched/pill frame) dengan outline pink — isinya orang di bawah pergola kayu. Foto termuat setelah menunggu (lambat di first paint).
- Teks, verbatim, berurutan:
  - Headline besar: "COMEDOR DE TACOS Y TORTILLAS DE COL & MX"
  - Alamat: "CARRERA 00 #12—34, SEGUNDO PISO Y TERCER PISO, ESQUINA SUR ORIENTE DE LA PLAZA DEL MOLINO, CIUDAD ARCILLA, COLOMBIA" (perhatikan: "#65—66" memakai em dash —, bukan hyphen).
- Badge bundar pink di kanan bawah: "Reserva restaurante" (huruf kecil-kapital seperti tertulis: "Reserva restaurante").
- Tombol lain di hero: TIDAK ADA yang tercatat — jangan ditambahkan.
- Render live: foto hero termuat setelah menunggu, tapi headline dan navigasi tidak terlihat di screenshot first-paint — hanya ground gradien, foto pill, dan badge bundar pink. Teks ada di halaman dan SiteInspire capture (tampilan mobile) menunjukkan hero yang dimaksud.

### 7.3 Two floors — dua kartu besar
- Kartu 1: "SEGUNDO PISO — BARRA DE TACOS: Un destino obligado para tacos fuera de serie. Conoce más"
  - Label lantai: "SEGUNDO PISO"; judul: "BARRA DE TACOS"; isi: "Un destino obligado para tacos fuera de serie."; tautan: "Conoce más".
- Kartu 2: "TERCER PISO — COMEDOR: Un espacio donde usted y el maíz son protagonistas. Conoce más"
  - Label lantai: "TERCER PISO"; judul: "COMEDOR"; isi: "Un espacio donde usted y el maíz son protagonistas."; tautan: "Conoce más".
- Foto/gambar di dalam kartu: tidak teramati dari catatan — lihat section 12.
- Target tautan "Conoce más": tidak teramati satu per satu — kartu Comedor mengarah ke /comedor dan kartu Barra de Tacos mengarah ke /taqueria mengikuti peta situs (§2); catat sebagai asumsi di laporan verifikasi.

### 7.4 Manifesto
- Satu kata per baris, besar (verbatim, urutan persis):
  "EN Clover Mill Prime" / "LA TRADICIÓN" / "MEXICANA" / "SE" / "ENCUENTRA" / "CON" / "LAS" / "COSTUMBRES" / "COLOMBIANAS."
  (Perhatikan titik di akhir "COLOMBIANAS." — ada di catatan.)
- Diikuti paragraf (TERPOTONG di catatan — dibiarkan terpotong, jangan dilengkapi):
  "MAÍCES 100% NATIVOS CULTIVADOS POR AGRICULTORES COLOMBIANOS Y TACOS QUE FUSIONAN LO MEJOR DE AMBAS C…"
- Tautan: "CONOCE MÁS" (target tautannya tidak teramati — lihat section 12).

### 7.5 Marquee
- Band scrolling kontinu (marquee bergerak terus-menerus).
- Tiga frasa, diulang DUA BELAS KALI (12×) — total 36 kemunculan frasa dalam satu putaran band:
  "PURO MAÍZ NACIONAL" / "CULTIVADO POR MANOS COLOMBIANAS" / "100% COLOMBIANO"
  (Urutan frasa per pengulangan seperti tertulis di atas; pemisah antar frasa tidak teramati — lihat section 12.)
- Tidak ada tombol, tautan, atau teks lain di band marquee yang tercatat.

### 7.6 Barra / Comedor (lagi) — dua kartu lanjutan
- Kartu 1: "BARRA DE TACOS — Los tacos que redefinen la tradición. Conoce más"
  - Judul: "BARRA DE TACOS"; isi: "Los tacos que redefinen la tradición."; tautan: "Conoce más".
- Kartu 2: "COMEDOR — Una experiencia culinaria con puro maíz colombiano. Conoce más"
  - Judul: "COMEDOR"; isi: "Una experiencia culinaria con puro maíz colombiano."; tautan: "Conoce más".
- Foto/gambar di dalam kartu: tidak teramati dari catatan — lihat section 12.
- Perbedaan dengan section 7.3: kartu-kartu ini TANPA label lantai ("SEGUNDO PISO"/"TERCER PISO") dan dengan teks isi yang berbeda — jangan disamakan.

### 7.7 Social
- Heading/teks: "@clovermillprime — SÍGUENOS"
- Lima tautan Instagram (grid Instagram tercatat sebagai komponen). URL kelima tautan dan label masing-masing TIDAK teramati — lihat section 12.
- Foto/gambar grid Instagram: tidak dideskripsikan di catatan — lihat section 12.

### 7.8 Footer
- Heading besar: "COMEDOR DE MAÍZ DE COLOMBIA Y DE MÉXICO"
- Navigasi footer: "Nosotros", "Barra de Tacos", "Comedor", "Social" (huruf Title Case seperti tercatat di footer — berbeda dengan huruf kapital semua di header; JANGAN diseragamkan).
- Alamat lagi (teks persisnya di footer tidak teramati secara terpisah — alamat yang tercatat adalah alamat hero di §7.2; jangan mengarang varian footer — lihat section 12).
- Kredit: "WEBSITE HECHO X TRAZO STUDIO"
- Copyright: "© 2025 Clover Mill Prime. TODOS LOS DERECHOS RESERVADOS."
- Tautan legal: "Contacto", "Política de Privacidad", "Términos de Servicio" (target tautannya tidak teramati — lihat section 12).
- Tidak ada: newsletter signup, form, atau teks lain di footer yang tercatat — jangan ditambahkan.

### 7.9 Halaman Comedor (/comedor)
- Isi halaman TIDAK terekam dalam observasi (hanya URL dan namanya yang diketahui dari peta situs). Replika membangun halaman ini sebagai kerangka header + footer yang sama dengan homepage, dengan judul halaman "COMEDOR" (dari label navigasi) dan penanda bahwa isi belum terekam — JANGAN mengarang isi menu, foto, atau teks halaman ini. Lihat section 12.

### 7.10 Halaman Nosotros (/nosotros)
- Isi halaman TIDAK terekam dalam observasi (hanya URL dan namanya yang diketahui dari peta situs). Replika membangun halaman ini sebagai kerangka header + footer yang sama dengan homepage, dengan judul halaman "NOSOTROS" (dari label navigasi) dan penanda bahwa isi belum terekam — JANGAN mengarang isi, foto, atau teks halaman ini. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Dropdown "MENÚS": catatan lama menyatakan tombol membuka dropdown (model interaksi: klik untuk buka — isi dropdown tidak teramati); observasi live 23 Nov 2026: klik TIDAK membuka dropdown yang terlihat (lihat §8A baris 6 dan §12).
- Marquee: band scrolling KONTINU (bergerak terus-menerus, bukan carousel yang diklik, bukan pagination). Frasa diulang 12×.
- Kartu dua lantai dan kartu Barra/Comedor: kartu statis dengan tautan "Conoce más" — bukan accordion, bukan carousel, bukan tab.
- Manifesto: teks statis satu kata per baris — bukan animasi scramble/glitch yang tercatat.
- Badge "Reserva restaurante": tombol bundar — targetnya (langkah eksternal/booking) tidak teramati; jangan mengarang alur reservasi.
- Foto hero: foto diam dalam frame pill/lengkung dengan outline pink — bukan video, bukan slider.
- State komponen: loading state — foto hero lambat termuat di first paint (capture pertama observasi live 23 Nov 2026: hanya gradien + frame pill gelap kosong + link nav; hero penuh hadir setelah ~5 detik); tidak ada loader/preloader yang tercatat. Empty/no-data state, error state, hover state, active state, disabled state, filter/sort/search, pagination/load more/infinite scroll: tidak ada di catatan — jangan ditambahkan atau ditebak.
- Animasi lain: tidak ada yang tercatat selain marquee yang scroll kontinu dan foto hero yang termuat setelah menunggu.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee scrolling kontinu | auto | Band marquee bergerak ke kiri terus-menerus; teks serif italic raksasa dalam pill kuning/pink, 3 frasa ("PURO MAÍZ NACIONAL" / "CULTIVADO POR MANOS COLOMBIANAS" / "100% COLOMBIANO") diulang 12× | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Kecepatan marquee | auto | Marquee melayang sangat lambat ke kiri: ~1 lebar karakter dalam 3 detik (4,97% pixel yang di-sample berubah dalam 3,01 detik); durasi loop penuh tidak teramati | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Hero load-in | load | Capture pertama segera setelah navigasi: hanya gradien teal→green→yellow→cream, frame pill gelap kosong, dan link nav — tanpa logo, foto, atau headline; setelah wait 5 detik hero penuh hadir (logotype "Clover Mill Prime" bertekstur, foto orang makan taco dalam frame membulat ber-border pink, headline, alamat, kartu "SEGUNDO PISO / TERCER PISO"); apakah ini staged fade/slide atau slow asset load tidak bisa dipisahkan | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Hero statis setelah load | load / idle | Foto hero, logotype, dan headline tidak bergerak: 0,00% pixel yang di-sample berubah selama 2,49 detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Perubahan logo header saat scroll | scroll | Setelah scroll, logotype "Clover Mill Prime" kiri atas ter-render abu desaturasi dan terpotong-potong horizontal, versus huruf bertekstur penuh warna di hero; tetap dalam keadaan terpotong itu selama di-scroll; mekanisme (scroll-linked atau artefak rendering) tidak terverifikasi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Dropdown "MENÚS" terbuka | klik | Klik "MENÚS" tidak menghasilkan perubahan terlihat: tombol tetap dalam keadaan collapsed, tidak ada panel menu yang muncul di screenshot atau struktur halaman setelah klik; tidak diklaim rusak — mungkin butuh hover atau trigger lain | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Pemisah antar frasa marquee | auto | Pemisah antar frasa di band marquee tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati band marquee, catat pemisah antar frasa |
| 8 | Isi dropdown "MENÚS" | klik | Daftar item di dalam dropdown tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "MENÚS" (dan coba hover), catat isi dropdown |
| 9 | Target tautan badge "Reserva restaurante" | klik | Tujuan badge bundar pink (langkah eksternal/booking) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik badge, catat tujuannya |
| 10 | Rotasi badge "Reserva restaurante" | load / idle | Badge bundar pink kanan bawah (teks melengkung mengelilingi ikon jagung di tengah); orientasi tampak identik di tampilan yang berselang beberapa detik — tidak ada rotasi yang terdeteksi dalam window ini; rotasi lambat tidak dikecualikan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati badge dalam window lebih lama, catat apakah berputar |
| 11 | Scramble/glitch pada manifesto | auto | Manifesto adalah teks statis satu kata per baris; tidak ada animasi scramble/glitch yang tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati manifesto saat load dan scroll, catat efek scramble/glitch bila ada |
| 12 | Hover animation pada kartu | hover | Tidak ada hover animation yang teramati di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap kartu, catat perubahan apa pun |
| 13 | Animasi entrance/scroll section lain | scroll | Statement "EN Clover Mill Prime / LA TRADICIÓN MEXICANA SE ENCUENTRA CON LAS COSTUMBRES COLOMBIANAS." dibangun dari word span individual dan paragraf "MAÍCES 100% NATIVOS…" serta tombol pill "CONOCE MÁS" sepenuhnya terlihat setelah scroll; entrance kata-per-kata tidak tertangkap di tengah jalan; gerakan section lain tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dari atas ke bawah, tangkap entrance kata-per-kata statement dan gerakan tiap section |
| 14 | Perilaku header saat scroll | scroll | Apakah header fixed, menyusut, atau hilang saat scroll tidak tercatat (perubahan logo header tercatat di baris 5) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan catat perilaku header |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" yang tercatat adalah navigasi: klik menu → halaman Nosotros / Barra de Tacos / Comedor / Social; klik "Conoce más" → halaman terkait; klik tombol "MENÚS" → dropdown terbuka; klik "Reserva restaurante" → langkah eksternal/booking (tidak teramati, jangan dibangun).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati: tampilan mobile terlihat lewat SiteInspire capture (hero: foto lengkung + headline + alamat — tampilan mobile menunjukkan hero yang dimaksud). Layout desktop vs mobile secara detail (posisi header, susunan kartu, ukuran teks per viewport) BELUM TERVERIFIKASI dari catatan — jangan ditebak; replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.
- Navigasi tercatat sebagai "duplicated desktop/mobile navigation" — dua versi navigasi yang sama ada di struktur halaman.
- Apakah ada menu hamburger di mobile: tidak teramati — lihat section 12.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero selain badge "Reserva restaurante"; tidak ada tombol "back to top" yang tercatat.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat di homepage; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat.
- Tidak ada loader/preloader yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak ada di catatan situs ini.

## 12. YANG BELUM PASTI
- Teks/logo tautan home di header — tidak terekam (hanya "tautan home" yang tercatat); JANGAN dikarang (replika memakai kata "Clover Mill Prime" sebagai tautan home dari nama situs — catat sebagai asumsi di laporan verifikasi).
- Isi dropdown "MENÚS" — tidak teramati (tidak ada href langsung, tidak ada daftar item); JANGAN dikarang.
- Target tautan badge "Reserva restaurante" — tidak teramati; reservasi tampaknya langkah eksternal/booking.
- Target tautan "CONOCE MÁS" di manifesto — tidak teramati.
- Target tautan "Conoce más" per kartu — tidak terverifikasi satu per satu (mengikuti peta situs §2).
- Warna teks di atas bagian gradien terang (kuning/cream) — tidak teramati secara terpisah.
- Foto/gambar di dalam keempat kartu (dua lantai + Barra/Comedor) — tidak teramati dari catatan.
- Pemisah antar frasa di marquee — tidak teramati.
- URL dan label kelima tautan Instagram di section Social — tidak teramati; begitu pula foto grid Instagram.
- Teks alamat persis di footer — hanya alamat hero yang terekam verbatim; varian footer tidak teramati secara terpisah.
- Target tautan footer "Contacto", "Política de Privacidad", "Términos de Servicio" — tidak teramati.
- Perilaku header saat scroll (fixed/menyusut/hilang) dan jumlah baris header — tidak teramati.
- Apakah ada menu hamburger di mobile — tidak teramati.
- Isi halaman Comedor (/comedor) dan Nosotros (/nosotros) — TIDAK terekam sama sekali; replika hanya membangun kerangka header + footer + judul halaman, dengan penanda isi belum terekam. Isi halaman Barra de Tacos (/taqueria) dan Social (/social) juga tidak terekam — kedua halaman itu TIDAK dibangun di pass ini.
- Paragraf manifesto terpotong di catatan ("…AMBAS C…") — dibiarkan terpotong, JANGAN dilengkapi.
- Layout tablet/mobile detail — belum terverifikasi (hanya hero mobile yang terlihat lewat SiteInspire capture).
- Hex warna dan nama font — tidak dipublikasikan; semua hex di section 3 adalah PERKIRAAN VISUAL.
- Foto berhak cipta: foto hero (orang di bawah pergola kayu) dan semua foto lain tidak bisa disalin mentah — replika memakai pengganti (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs situs asli) TIDAK dilakukan di pass ini.
- Revisi 23 Nov 2026 (observasi live batch 4) — konflik dengan catatan lama:
  - Dropdown "MENÚS": catatan lama (§8 dan §9) menyatakan klik membuka dropdown; observasi live 23 Nov 2026: klik "MENÚS" tidak membuka dropdown yang terlihat (tombol tetap collapsed, tidak ada panel di screenshot/struktur). Tidak diklaim rusak — mungkin butuh hover atau trigger lain. Isi dropdown tetap belum teramati.
  - Hero first paint: catatan lama menyatakan foto pill dan badge bundar pink terlihat di first paint; observasi live 23 Nov 2026: capture pertama hanya gradien + frame pill gelap kosong + link nav, tanpa logo/foto/headline. Hero penuh hadir setelah wait 5 detik; staged fade/slide vs slow asset load tidak bisa dipisahkan.
  - Marquee: kecepatan kini terukur — ~1 lebar karakter ke kiri per 3 detik, sangat lambat; durasi loop penuh belum teramati.
  - Header saat scroll: logo berubah jadi abu desaturasi dan terpotong-potong horizontal setelah scroll (baru teramati 23 Nov 2026); apakah header fixed/menyusut/hilang tetap belum teramati.
  - Badge "Reserva restaurante": tidak ada rotasi terdeteksi dalam window beberapa detik; rotasi lambat tidak dikecualikan — belum teramati.
  - Statement scroll reveal: teks dibangun dari word span individual; entrance kata-per-kata tidak tertangkap — belum teramati.
