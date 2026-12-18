# SPESIFIKASI REPLIKA — Forma Studio Two
# URL: https://formastudiotwo.example
# JENIS SITUS: Portfolio (web developer)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:02 WIB; Fase 0 19:17–19:30 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md bagian 4 (Forma Studio Two)
#         + ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md bagian 04 (Fase 0)
# OVERLAP: situs ini juga ada di Lapa batch 2 (11-forma-studio-two, sudah selesai format Moy v2).
# Prompt ini dibuat terpisah per galeri, dari research file CSSDA ini saja — bukan salinan
# dari folder Lapa. Catatan overlap ini ada di sini sesuai aturan yang sudah ditetapkan.
# CSSDA detail page: https://formastudiotwo.example

---

## 1. IDENTITAS
- Nama situs: Forma Studio Two
- URL: https://formastudiotwo.example
- JENIS SITUS: Portfolio (web developer). Bukan toko, bukan blog, bukan SaaS, bukan company profile murni — galeri karya seorang web developer + halaman About + halaman detail proyek.
- Award: Website of the Day 18 Nov 2026; UI 8.82, UX 8.55, Innovation 8.60, judge 8.66 (tertinggi dari sepuluh situs CSSDA batch ini); category Web Design / Web Development; tags Animated, Parallax, WebGL. Indonesia.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://formastudiotwo.example
- Halaman 2: About — https://formastudiotwo.example (terverifikasi).
- "Projects" adalah anchor homepage (#ho-wo) yang mencantumkan 14 proyek — BUKAN halaman terpisah. Tautan "Projects" di nav mengarah ke anchor #ho-wo di homepage.
- Halaman detail proyek: masing-masing proyek punya halaman detail di bawah /work/<slug>, mis. /work/orbis (terverifikasi). Total 14 halaman detail proyek (satu per proyek, lihat §7.4).
- Hierarki: homepage halaman primer; About halaman sekunder; halaman detail proyek (/work/<slug>) anak dari daftar proyek homepage. Urutan replikasi: Home, lalu About, lalu 1–2 halaman proyek (ORBIS dulu, karena URL-nya terverifikasi).
- Nav (teks + urutan, dari live DOM): HOME / PROJECTS(14) / ABOUT. Tautan sosial: INSTAGRAM / LINKEDIN / GITHUB / X. Email: hello@formastudiotwo.example.
- Sifat konten: STATIS. Satu-satunya elemen dinamis: waktu lokal live yang ditampilkan (WITA, GMT+8). Tidak ada harga live, stok, feed, atau data API. Tanpa video, audio, peta, atau 3D yang diamati. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema gelap (hitam) saja, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar loader: hitam pekat ~#000000 (perkiraan) dengan garis putih tipis di tengah.
- Latar hero: abu-abu muda ~#D8D8D8–#DEDEDE (perkiraan), bertekstur grain.
- Persegi hero: hitam pekat ~#000000–#0A0A0A (perkiraan).
- Teks di atas persegi hitam: putih ~#FFFFFF.
- Display type index proyek: abu-abu raksasa ~#9A9A9A–#B0B0B0 (perkiraan) — abu-abu sedang/terang di atas latar terang.
- Teks utama (microcopy, nav, daftar): hitam ~#000000–#111111 (perkiraan) di atas latar terang; putih ~#FFFFFF di atas latar hitam (loader, persegi hero).
- Siluet T-shirt hero: hitam ~#000000 (perkiraan).
- Tekstur grain: grain/noise halus di atas latar abu-abu muda.
- Tidak ada warna aksen lain yang teramati (tidak ada oranye, biru, merah, atau aksen warna lain yang tercatat).

## 4. TIPOGRAFI
- Display: uppercase condensed extra-bold, sangat besar — dipakai untuk "Forma Studio Two" (putih di atas persegi hitam) dan untuk index proyek ("P.01 OA", "P.02 V", dst. — abu-abu raksasa).
- Microcopy: mono/grotesque kecil — dipakai untuk microcopy hero "Forma Studio Two (A WEB ENGINEER)… INDEPENDENTLY IN WEB DEVELOPMENT SINCE 2022", label nav, status, dan teks kecil lainnya.
- Logo kecil: "FS".
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai condensed extra-bold yang mirip (mis. grotesque condensed, berat extra-bold) + mono/grotesque kecil untuk microcopy.
- Radius sudut: tidak ada sudut membulat yang teramati (persegi hitam hero tajam, ~0).
- Bayangan: tidak ada yang terverifikasi.
- Garis pemisah: garis putih tipis di tengah layar loader; garis pemisah antar-section tidak terverifikasi secara terpisah.

## 5. LAYOUT UMUM
- Homepage: hero visual besar (siluet T-shirt + persegi hitam berisi nama) di atas, lalu index proyek dengan display type raksasa yang overlap gambar.
- Header/nav: HOME / PROJECTS(14) / ABOUT + tautan sosial INSTAGRAM / LINKEDIN / GITHUB / X. Posisi persis nav (atas tetap/fixed atau tidak) TIDAK terverifikasi — lihat §12.
- Layout full-bleed atau container, lebar maksimum, padding sisi, dan jarak antar-section: TIDAK terverifikasi (situs live macet di loader di sesi ini; desain yang dimaksud hanya terlihat di CSSDA capture — lihat §12).
- Index proyek: display type abu-abu raksasa yang overlap gambar proyek.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Loader (setiap kali halaman dimuat — layar hitam "Loading portfolio")
2. Header / navigasi: HOME / PROJECTS(14) / ABOUT + sosial INSTAGRAM / LINKEDIN / GITHUB / X
3. Hero — siluet T-shirt hitam di latar abu-abu muda bertekstur grain, persegi hitam berisi "Forma Studio Two" putih raksasa, logo kecil "FS", microcopy "Forma Studio Two (A WEB ENGINEER)… INDEPENDENTLY IN WEB DEVELOPMENT SINCE 2022"
4. "WEB PORTFOLIO 2025" dan "SELECTED WORKS" (judul/penanda daftar karya)
5. Index proyek — 14 proyek (P.01–P.14), display type abu-abu raksasa yang overlap gambar
6. Awards tally (CSSDA WOTD, WOTM, SOTD, FWX, AWARDLINE, dst.)
7. Kontak / CTA — "Let's create a web experience you can be proud of" + email hello@formastudiotwo.example
8. Kredit "ORBIS AGENCY" + status "AVAILABLE (01/2027)" + waktu lokal live (WITA, GMT+8)
Halaman About (/about): isi TIDAK terekam — lihat §12. Hanya URL-nya yang terverifikasi.
Halaman detail proyek (/work/<slug>, mis. /work/orbis): isi TIDAK terekam — lihat §12. Hanya URL contoh /work/orbis yang terverifikasi.

## 7. PER SECTION
### 7.1 Loader
- Latar: hitam pekat, satu layar penuh.
- Teks: "Loading portfolio" (tulisan persis seperti teramati).
- Garis putih tipis di tengah layar.
- Perilaku teramati: layar tetap hitam setelah ~8 detik di sesi ini — situs macet di loader dan konten tidak tampil secara visual, meskipun DOM termuat penuh. Durasi normal loader (bila situs tidak macet) TIDAK terverifikasi.
- TIDAK ADA (yang teramati): persen angka, progress bar, spinner, logo, atau teks lain di layar loader.

### 7.2 Header / navigasi
- Menu, berurutan: "HOME" / "PROJECTS(14)" / "ABOUT". "PROJECTS(14)" mencantumkan jumlah proyek dalam kurung — angka 14 sesuai jumlah proyek yang terdaftar.
- Sosial: "INSTAGRAM" / "LINKEDIN" / "GITHUB" / "X".
- Email: "hello@formastudiotwo.example".
- Status: "AVAILABLE (01/2027)".
- Perilaku header saat scroll (fixed/menyusut/hilang), posisi persis tiap elemen, dan href persis tautan sosial: TIDAK terverifikasi — lihat §12.

### 7.3 Hero
- Gambar: siluet T-shirt hitam di latar abu-abu muda bertekstur grain (CSSDA capture — desain yang dimaksud; bukan observasi live, karena live macet di loader).
- Persegi hitam berisi teks putih raksasa condensed: "Forma Studio Two".
- Logo kecil: "FS".
- Microcopy, verbatim (seperti tercatat di research, termasuk elipsis): "Forma Studio Two (A WEB ENGINEER)… INDEPENDENTLY IN WEB DEVELOPMENT SINCE 2022".
- Tombol di hero: TIDAK ADA yang tercatat.
- Framing/posisi persis siluet, persegi, logo, dan microcopy: hanya seperti dideskripsikan di atas; posisi piksel TIDAK terverifikasi — lihat §12.

### 7.4 Index proyek — "SELECTED WORKS" (anchor #ho-wo)
- Penanda: "WEB PORTFOLIO 2025" dan "SELECTED WORKS".
- Pola tiap baris: nomor + nama proyek dalam display type abu-abu raksasa yang overlap gambar proyek.
- Bentuk yang tampil di hero/index (CSSDA capture, terpotong oleh overlap gambar): "P.01 OA", "P.02 V", dst. — bentuk ini tampak TERPOTONG (nama proyek tidak tampil penuh di capture), bukan nama lengkap.
- Bentuk lengkap dari live DOM (nama proyek utuh, verbatim):
  - P.01 OVALS
  - P.02 VERDEL
  - P.03 TICKO
  - P.04 A DAY — SEASONS OF YOUTH
  - P.05 BINARIO
  - P.06 OSTRA
  - P.07 KENZO-LINE
  - P.08 RIKA
  - P.09 HIKARI
  - P.10 YUKIO
  - P.11 MOMI
  - P.12 TAKUO
  - P.13 SORAKU
  - P.14 YUNO
- Total: 14 proyek — sesuai "PROJECTS(14)" di nav.
- Masing-masing proyek punya halaman detail di bawah /work/<slug>; hanya /work/orbis yang URL-nya terverifikasi. Slug untuk 13 proyek lainnya TIDAK terverifikasi — lihat §12.
- Gambar tiap proyek, caption, kategori, tahun, dan urutan tampil persis tiap baris: TIDAK terekam — lihat §12.
- Model interaksi index (klik baris → halaman detail; hover; filter): tidak terverifikasi secara terpisah selain tautan ke /work/<slug>.

### 7.5 Awards tally
- Tally mencantumkan CSSDA WOTD, WOTM, SOTD, FWX, AWARDLINE, dst.
- Hitungan tampil sebagai "0?" — tally ter-render sebagai nol di teks DOM yang terlihat di sesi ini. Angka hitungan per penghargaan TIDAK terverifikasi (kemungkinan angka belum ter-render saat DOM dibaca, atau memang tampil nol) — JANGAN dikarang; lihat §12.
- Daftar lengkap penghargaan di tally (selain yang disebut di atas) TIDAK terekam — lihat §12.

### 7.6 Kontak / CTA + kredit
- CTA kontak, verbatim: "Let's create a web experience you can be proud of".
- Email: "hello@formastudiotwo.example".
- Status: "AVAILABLE (01/2027)".
- Kredit: "ORBIS AGENCY".
- Posisi persis CTA, email, status, dan kredit (footer vs section kontak terpisah): TIDAK terverifikasi — lihat §12.
- Bentuk tautan email (mailto:) dan tautan sosial: TIDAK terverifikasi satu per satu — lihat §12.

### 7.7 Halaman About (/about)
- URL terverifikasi: https://formastudiotwo.example
- Isi halaman (judul, teks bio, foto, daftar layanan, timeline, dsb.): TIDAK TEREKAM dalam research file maupun file Fase 0. JANGAN dikarang — halaman ini dibangun sebagai marker saja (lihat laporan verifikasi).

### 7.8 Halaman detail proyek (/work/orbis dan /work/<slug> lainnya)
- URL contoh terverifikasi: https://formastudiotwo.example (proyek P.01 OVALS).
- Isi halaman detail (judul studi kasus, deskripsi, gambar, hasil, kredit, tautan next project, dsb.): TIDAK TEREKAM dalam research file maupun file Fase 0. JANGAN dikarang — halaman ini dibangun sebagai marker saja (lihat laporan verifikasi).

## 8. KOMPONEN & INTERAKSI
- Loader: layar hitam "Loading portfolio" + garis putih tipis; di sesi ini macet (tetap hitam setelah ~8 detik). Apakah loader ini animasi sementara yang normalnya hilang, atau memang macet karena aset berat: TIDAK terverifikasi — lihat §12.
- Index proyek: display type raksasa yang overlap gambar (efek parallax tercatat di tag CSSDA: Animated, Parallax, WebGL) — perilaku parallax/scroll persisnya TIDAK terverifikasi dari catatan yang ada.
- Jam lokal live: waktu lokal ditampilkan (WITA, GMT+8), berubah live. Format persis jam (HH:MM:SS atau HH:MM) TIDAK terekam — lihat §12.
- Teks scramble/glitch: tidak ada yang tercatat di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader "Loading portfolio" | load | Layar hitam dengan garis horizontal putih tipis di tengah ("Loading portfolio" di data halaman); halaman utama terlihat setelah tunggu 6 detik (waktu load persis tidak tercatat) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 2 | Hero diam — tidak ada gerakan kontinu | diam | Hero "Forma Studio Two" (tipografi putih raksasa di hitam, terpotong di tepi) identik setelah tunggu 5 detik; tidak ada gerakan kontinu yang teramati saat diam | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 3 | Scroll sangat lambat/halus | scroll | Scroll terasa sangat lambat/halus saat halaman di-scroll | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 4 | Zoom terikat scroll foto portrait hingga full screen + teks awards hijau | scroll | Foto portrait kecil membesar masif hingga memenuhi layar saat scroll, dengan teks awards muncul hijau terang ("3×AWARDLINE INDEPENDENT OF THE YEAR (NOMINEE 2023-25)", "8×AWARDLINE SITE OF THE DAY", "AVAILABLE FROM: 01/2027", "MORE ABOUT →") | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 5 | Daftar proyek muncul setelah zoom | scroll | Daftar proyek "P.01 OA" hingga "P.14 CG" (14 proyek, contoh ORBIS AGENCY, MARA VASSEL, ALEC COLLINS) tampil setelah foto portrait memenuhi layar | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 6 | Hover baris proyek: highlight + nama di footer | hover | Baris proyek yang di-hover menjadi hitam (baris lain abu), panahnya hitam, dan namanya muncul di baris footer | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 7 | Hover baris proyek: preview di tengah berganti | hover | Gambar preview di tengah berganti ke gambar proyek yang di-hover setelah lag ~3 detik — contoh hover "P.03 AC" mengganti preview dari portrait wanita (P.02) ke lampu (Alec Collins) | ~3 detik (lag pergantian; durasi transisi tidak tercatat) | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 21, 23 Nov 2026) |
| 8 | Loader macet / situs tidak termuat | load | Klaim lama: loader macet (tetap hitam setelah ~8 detik) dan konten tidak tampil | tidak tercatat | TIDAK terverifikasi di observasi — halaman utama terlihat setelah tunggu 6 detik pada 23 Nov 2026, jadi loader hilang dan situs termuat |
| 9 | Jam lokal live WITA | waktu | Jam lokal live (WITA, GMT+8) tidak disebut dalam laporan Fase 2 batch 21; tidak teramati ulang di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah jam lokal live masih tampil, posisinya, dan format persisnya (HH:MM:SS atau HH:MM) |
| 10 | Animasi scramble/glitch | load / scroll | Tidak ada scramble/glitch yang disebut dalam laporan Fase 2 batch 21 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah ada teks scramble/glitch saat load atau scroll |
| 11 | Klik nav "ABOUT" / tautan proyek | klik | Nav "ABOUT" di luar layar pada posisi scroll itu dan kliknya dilaporkan tidak terlihat, jadi perilaku klik nav tidak dites; tautan proyek tidak diklik (mereka keluar dari situs) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "ABOUT" saat nav terlihat dan catat tujuannya; tautan proyek keluar dari situs, jadi perilakunya perlu dicatat tanpa mengklik bila tidak perlu |
| 12 | Menu / carousel / accordion / modal | klik | Tidak ada menu, carousel, accordion, atau modal yang teramati di homepage pada sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah ada menu, carousel, accordion, atau modal di homepage atau halaman lain |
| 13 | Durasi / easing persis zoom scroll, hover, dan smooth scroll | scroll / hover | Durasi, easing, dan keyframes tidak diukur dalam laporan Fase 2 batch 21 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi/easing via DevTools atau capture berwaktu untuk zoom scroll, pergantian preview hover, dan smooth scroll |
- Filter/sort/search, pagination, "load more", accordion, carousel: tidak ada yang tercatat di situs ini.
- State komponen (kosong/loading/error/hover/aktif/nonaktif): hanya loading state yang teramati (loader macet); sisanya TIDAK terverifikasi.
- Hover state: tidak diverifikasi sistematis.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik HOME → homepage; klik PROJECTS → anchor #ho-wo di homepage; klik ABOUT → /about; klik baris proyek → /work/<slug>; klik sosial/email → tautan eksternal/mailto (href tidak terverifikasi satu per satu).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (sesi browser 22 Nov 2026). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi ini. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA di hero yang tercatat.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat (tag CSSDA menyebut WebGL, tapi tidak ada elemen 3D yang diamati secara terpisah).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (tema gelap/hitam saja, tanpa toggle — per Fase 0).
- Tidak ada komentar, widget chat, atau tombol "back to top" yang tercatat.

## 12. YANG BELUM PASTI
- KEADAAN LIVE PALING PENTING: situs live macet di layar hitam "Loading portfolio" dengan garis putih tipis di tengah (masih hitam setelah ~8 detik) di sesi observasi 22 Nov 2026, meskipun DOM termuat penuh. Desain yang dimaksud (hero siluet T-shirt, persegi hitam, index proyek) hanya terlihat di CSSDA capture, bukan live. Replika dibangun dari desain yang dimaksud itu + teks DOM — dan fakta macetnya loader dicatat jujur di sini dan di laporan verifikasi.
- Isi halaman About (/about): TIDAK TEREKAM — tidak ada satu kalimat pun bio/teks About di research file maupun file Fase 0. Jangan dikarang.
- Isi halaman detail proyek (/work/orbis dan 13 lainnya): TIDAK TEREKAM — tidak ada judul studi kasus, deskripsi, gambar, atau kredit per proyek di catatan yang ada. Jangan dikarang.
- Slug URL 13 proyek selain ORBIS: TIDAK terverifikasi (hanya /work/orbis yang dibuka). Jangan ditebak dari nama proyek.
- Hitungan awards tally: tampil sebagai "0?" (nol di teks DOM yang terlihat). Angka sebenarnya per penghargaan TIDAK terverifikasi — jangan dikarang; perlu observasi ulang saat tally ter-render penuh.
- Daftar lengkap penghargaan di tally: hanya CSSDA WOTD, WOTM, SOTD, FWX, AWARDLINE yang disebut; sisanya ("dst.") TIDAK terekam.
- Posisi persis nav/header, perilaku header saat scroll, href persis tautan sosial dan email, posisi CTA/kredit/status, format persis jam live WITA, dan jarak/padding/layout: TIDAK terverifikasi dari catatan yang ada.
- Gambar tiap proyek di index, caption, kategori, dan tahun tiap proyek: TIDAK terekam.
- Perilaku parallax/WebGL persisnya dan durasi normal loader: TIDAK terverifikasi.
- Layout tablet/mobile: belum terverifikasi.
- OVERLAP: situs ini juga ada di Lapa batch 2 (11-forma-studio-two, sudah selesai format Moy v2). Prompt ini tetap dibuat terpisah per galeri dari research file CSSDA ini, sesuai aturan — jangan menyalin dari folder Lapa; bila ada konflik detail antara catatan CSSDA dan catatan Lapa, observasi live ulang yang memutuskan.
- Foto/gambar berhak cipta (siluet T-shirt, foto proyek): tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: jam lokal WITA adalah live di situs asli; di replika dibangun sebagai jam live (zona Asia/Makassar, GMT+8) dan dicatat di laporan verifikasi bahwa nilainya berjalan live seperti aslinya.
- KONFLIK 23 Nov 2026 (inspeksi animasi Fase 2 batch 21 — observasi live, bukan CSSDA capture): (a) klaim "loader macet / situs tidak termuat" TERBANTAH — halaman utama terlihat setelah tunggu 6 detik, loader hilang; durasi load persis tidak tercatat; (b) hero live adalah tipografi putih raksasa "Forma Studio Two" di hitam, terpotong di tepi — BERTENTANGAN dengan deskripsi lama hero siluet T-shirt di latar abu-abu muda bertekstur grain + persegi hitam; perlu observasi ulang untuk memutuskan tampilan hero yang berlaku saat ini; (c) daftar proyek live "P.01 OA" s.d. "P.14 CG" dengan nama contoh ORBIS AGENCY, MARA VASSEL, ALEC COLLINS (P.03 AC) — BERTENTANGAN dengan daftar nama lama dari DOM (P.01 OVALS, P.02 VERDEL, P.03 TICKO, dst.); daftar lengkap 14 nama live belum terekam verbatim, jangan ditebak; (d) teks awards live muncul hijau terang ("3×AWARDLINE INDEPENDENT OF THE YEAR (NOMINEE 2023-25)", "8×AWARDLINE SITE OF THE DAY", "AVAILABLE FROM: 01/2027", "MORE ABOUT →") — BERTENTANGAN dengan tally yang tampil "0?" dan klaim "tidak ada warna aksen"; (e) scroll zoom portrait-ke-fullscreen, scroll sangat lambat/halus, dan hover baris proyek (hitam + panah hitam + nama di footer + preview berganti setelah lag ~3 detik) kini TERVERIFIKASI live dan menggantikan klaim parallax/hover generik yang lama; (f) jam lokal live WITA, klik nav "ABOUT", klik tautan proyek, dan menu/carousel/accordion/modal TIDAK teramati ulang pada 23 Nov — lihat §8A baris 9, 11, 12.
