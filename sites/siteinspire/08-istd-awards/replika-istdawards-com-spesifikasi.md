# SPESIFIKASI REPLIKA — Beacon Labs 166
# URL: https://beaconlabs166.example
# JENIS SITUS: Company profile / landing page — situs program penghargaan (Beacon Labs 166 International Typographic Awards 2024)
# Tanggal observasi: 22 Nov 2026 (live, desktop; observasi Fase 1 di siteinspire-research-2026-11-22.md §8)
# Tanggal Fase 0: 22 Nov 2026, 19:31–19:47 WIB (siteinspire-fase-0-batch1-2026-11-22.md §08)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan di situs maupun di halaman detail SiteInspire — jangan karang hex/font.
# Sumber: HANYA ~/workspace/design-prompts/siteinspire-research-2026-11-22.md (§8) dan ~/workspace/replika-website/siteinspire-fase-0-batch1-2026-11-22.md (§08). Situs live TIDAK dibuka lagi untuk pass ini.
# Harga/tanggal adalah snapshot 22 Nov 2026.

---

## 1. IDENTITAS
- Nama situs: Beacon Labs 166 — Beacon Labs 166 International Typographic Awards 2024
- URL: https://beaconlabs166.example
- JENIS SITUS: Company profile / landing page — situs program penghargaan (Beacon Labs 166 International Typographic Awards 2024). Multi-page. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- SiteInspire: published 10 November 2026. Categories: Big Type; Black & White; Typography; Awards. Credits: Nearfield — Development. Tidak ada award SiteInspire yang ditampilkan.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Home / → /about, /categories, /judges (overlay menu; "Judges 2024" → /judges).
- "Enter Now" adalah tautan EKSTERNAL: https://beaconlabs166.example (platform pendaftaran, akun/pembayaran untuk masuk — HANYA tampilan luarnya yang bisa direplikasi; isi platform pendaftaran tidak direplikasi).
- Hierarki: Home → About / Categories / Judges (saudara). Replikasi dulu: Home + About + Categories.
- Tanpa login di domain ini sendiri (beaconlabs166.example). Tidak ada paywall di domain ini.
- Sifat konten: STATIS (konten penghargaan). Tidak ada harga live, stok, feed, atau data API. Hero homepage adalah tipografi animasi (Lottie fullscreen) di atas hitam — efektif tema gelap, tanpa toggle terang/gelap. Tanpa video, audio, peta, atau 3D yang teramati. Bahasa Inggris saja.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam ~#000000 (perkiraan visual — hitam pekat, sesuai deskripsi "bidang hitam")
- Teks utama: off-white ~#F5F2EA (perkiraan visual — "off-white", bukan putih murni)
- Skema MURNI MONOCHROME: hitam dan off-white saja. Tidak ada warna aksen yang teramati di situs ini.
- Tidak ada hex yang dipublikasikan — semua hex di atas adalah perkiraan visual dari deskripsi warna, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Tipografi adalah seluruh desain.
- Display: huruf raksasa off-white — I, S, T, D — serif/sans hybrid, tersebar di bidang hitam (hero). Frasa di sekitar huruf memakai huruf kapital.
- Body copy: sans kecil polos dalam huruf kapital.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif untuk huruf raksasa dan sans polos untuk body yang mirip.
- Berat font: tidak terverifikasi secara spesifik — jangan mengarang berat (jangan tulis "bold" atau "medium" sebagai fakta teramati).
- Radius sudut, bayangan, garis pemisah: tidak teramati/dicatat dalam observasi — lihat section 12.

## 5. LAYOUT UMUM
- Homepage: satu halaman panjang dengan hero fullscreen di atas, lalu section-section di bawahnya, diakhiri footer.
- Header: hanya "MENU" di kanan atas yang teramati di first paint / hero. Tidak ada header bar konvensional (logo + nav) yang tercatat di homepage — navigasi ada di balik overlay menu yang dibuka dari "MENU".
- Menu overlay: fullscreen, dibuka dari "MENU" (kanan atas).
- Lebar maksimum, padding sisi, jarak antar-section: tidak tercatat dalam observasi — lihat section 12. Jangan mengarang angka layout sebagai fakta teramati.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Hero — animasi Lottie fullscreen (huruf I, S, T, D raksasa + frasa di sekitarnya), "MENU" di kanan atas
2. Menu overlay (komponen, dibuka dari "MENU")
3. Intro
4. Why Enter
5. Judges 2024
6. Categories
7. How to Enter (empat langkah bernomor)
8. Submit your work / Key Dates (blok besar "ENTER NOW")
9. Sponsors & Partners
10. Footer

Halaman About (/about) dan Categories (/categories): isi detail di luar homepage TIDAK terobservasi dalam sumber ini (lihat section 12). Di replika, About dibangun hanya dari materi homepage yang terverifikasi (teks intro + "WE CHAMPION THE CHANGING SHAPE OF LANGUAGE" + fakta eligibility), dan Categories dibangun hanya dari daftar delapan kategori yang terverifikasi di homepage. Tidak ada teks baru yang dikarang untuk kedua halaman itu.

## 7. PER SECTION
### 7.1 Hero — animasi Lottie fullscreen
- Latar: hitam penuh satu layar. First paint: hampir seluruhnya layar hitam dengan hanya "MENU" terlihat sementara animasi Lottie fullscreen dimuat. Render penuh setelah load singkat.
- Komposisi: huruf raksasa I, S, T, D serif/sans hybrid off-white tersebar di bidang hitam, dengan kata-kata diletakkan di sekitar, di antara dan menembus huruf-huruf itu:
  - "THE CHANGING SHAPE OF LANGUAGE"
  - "BEACON SOCIETY OF TYPE DESIGNERS"
  - "OF TYPOGRAPHIC"
  - Satu frasa berjalan diagonal, satu frasa vertikal (frasa mana yang diagonal dan mana yang vertikal tidak dicatat secara spesifik — lihat section 12).
- "MENU" di kanan atas.
- Huruf dan kata BERGERAK saat animasi diputar (animasi Lottie yang berjalan, bukan gambar diam).
- Tombol: TIDAK ADA tombol di hero selain "MENU" — tidak ada tombol CTA di hero yang tercatat.

### 7.2 Menu overlay
- Dibuka dari "MENU" (kanan atas). Overlay fullscreen.
- Daftar tautan, persis, berurutan:
  - HOME
  - ABOUT
  - WHY ENTER
  - JUDGES 2024
  - WINNERS 2024
  - CATEGORIES
  - HOW TO ENTER
  - ELIGIBILITY
  - KEY DATES
  - FAQS
  - CONTACT
  - ENTER NOW
- Tujuan tautan tiap item (kecuali yang terverifikasi di §2: ABOUT → /about, CATEGORIES → /categories, JUDGES 2024 → /judges, ENTER NOW → https://beaconlabs166.example) TIDAK terverifikasi dari sumber ini — lihat section 12.

### 7.3 Intro
- Teks, verbatim (terpotong di sumber — dibiarkan terpotong, jangan dilengkapi):
  - "Beacon Labs 166 INTERNATIONAL TYPOGRAPHIC AWARDS 2024 — Recognising and rewarding typographic excellence since 1992, the 2024 Beacon Labs 166 International Typographic…"
- Eligibility (fakta, tercatat di section ini):
  - Work produced, launched or published between 1 January 2022 and 31 December 2023.
  - Work created while a student is not eligible.
- Tautan/teks: "Download an information pack HERE and enter your work now." (tujuan tautan "HERE" tidak terverifikasi — lihat section 12).
- Beacon Labs 166 membership gives an entry discount.
- "WE CHAMPION THE CHANGING SHAPE OF LANGUAGE" dengan "READ MORE".

### 7.4 Why Enter
- Teks, verbatim (terpotong di sumber — dibiarkan terpotong, jangan dilengkapi):
  - "Like all activities the Society is involved with, the Beacon Labs 166's International Typographic Awards sets o…"
  - "Encompassing more than just aesthetics or traditional craft skills, the awards offer a space to cele…"
- Dengan "READ MORE".

### 7.5 Judges 2024
- Paul Barrow (PB) dan lainnya ("others" — nama-nama lain tidak tercatat dalam sumber ini, jangan dikarang).
- Astra Stavely juga disebut (peran/detail tidak tercatat — jangan dikarang).
- Teks, verbatim:
  - "Previous judges include Wim Croft, Rudi Bauer, Lucia Robbins, Dawson Carr, Vera Dittmer, Jim Northam, Zack Kyle, Hamish Moor, Carol Robbins and Erik Spielmann."
- Tautan/teks: "FIND OUT MORE ABOUT THE 2024 JUDGES".

### 7.6 Categories
- Delapan kategori, persis:
  - Identity
  - Print
  - Motion & Digital
  - Type Design
  - Environmental
  - Packaging
  - Books
  - Other Works
- Tautan/teks: "LEARN MORE ABOUT THE CATEGORIES HERE".

### 7.7 How to Enter (empat langkah bernomor)
- Empat langkah bernomor, persis:
  1. Eligibility — work produced 1 Jan 2022–31 Dec 2023.
  2. Cost per entry — Early bird members £75 / non-members £95; members £95 / non-members £125.
  3. Deadline — Early bird 6 December 2023, closing date 14 February 2024.
  4. Enter — register an account "HERE" to enter the 2024 Awards.
- Tautan/teks: "READ OUR FAQS".
- Catatan angka: "1 Jan 2022–31 Dec 2023" adalah bentuk singkat dari tanggal di langkah 1 sebagaimana tercatat di sumber; bentuk lengkapnya ("1 January 2022 and 31 December 2023") ada di section Intro (§7.3). Jangan ubah angka/tanggal mana pun.

### 7.8 Submit your work / Key Dates
- Blok besar "ENTER NOW".
- Key Dates, persis:
  - Early bird entries 6 December 2023
  - Submission deadline 14 February 2024
  - Winners notified 21 May 2024
  - Awards ceremony 18 October 2024
- Tautan/teks: "READ OUR FAQS".

### 7.9 Sponsors & Partners
- Media Partners:
  - Iris Magazine
  - Grafika Weekly
  - Visorama
- Supporting Partners:
  - Kiln Type
  - Mercantile Type
  - B3-Type
  - Design Revisited
  - Fedrano Papers
  - Feliz Type
  - Fennel Print
  - St Brigid Foundation
  - Surtipos
  - The Forge Types
  - Tipoteca Westmark Fondazione
  - Typotheka
- Bentuk tampilan logo tiap partner (logo gambar vs teks) tidak tercatat dalam sumber — lihat section 12.

### 7.10 Footer
- Teks, verbatim: "Beacon Labs 166 INTERNATIONAL TYPOGRAPHIC AWARDS 2024"
- Logo Beacon Labs 166 (bentuk persis logo tidak tercatat — lihat section 12).
- Tautan footer: About / Judges / Categories / FAQs / Contact / Credits.
- Terms & Conditions, Privacy Policy.
- "Follow us on:" Instagram, X, Facebook.
- "ENTER NOW" terakhir (di footer).
- Alamat email/telepon/alamat fisik di footer: tidak tercatat dalam sumber — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Hero: animasi Lottie yang BERJALAN — huruf dan kata bergerak/drift dan tersusun ulang di bidang hitam. Animasi ini BUKAN teks scramble/glitch yang membeku; keadaan akhirnya adalah komposisi huruf + frasa yang bisa dibaca. Di replika, Lottie diganti animasi CSS sederhana (huruf dan frasa bergeser halus) yang berakhir pada komposisi yang bisa dibaca — JANGAN bekukan frame tengah animasi.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 14 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Animasi Lottie hero — entrance saat load | load | Capture pertama layar hitam semua hanya "MENU" kanan atas; di observasi berikutnya poster penuh sudah ada: huruf krem raksasa I, S, T, D tersebar di bidang hitam dengan teks miring "THE CHANGING SHAPE OF LANGUAGE", "BEACON SOCIETY OF TYPE DESIGNERS", "OF TYPOGRAPHIC"; entrance itu sendiri tidak tertangkap atau diukur | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Lottie hero setelah load | none | Tidak ada yang bergerak: perubahan pixel terukur 0% selama 9,9 detik; Lottie main sekali saat load (atau menahan satu frame still) dan tidak loop | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | First paint hero | load | First paint hampir seluruhnya layar hitam dengan hanya "MENU" terlihat sementara animasi Lottie fullscreen dimuat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Menu overlay dibuka — klaim lama: fullscreen | klik | Klaim lama: overlay fullscreen dengan 12 item dibuka dari "MENU" kanan atas | tidak tercatat | TIDAK terverifikasi di observasi |
| 5 | Menu overlay dibuka — teramati live | klik | Panel krem slide masuk dari kanan menutupi ~setengah kanan viewport (HOME, ABOUT, WHY ENTER, JUDGES 2024, WINNERS 2024, CATEGORIES, HOW TO ENTER, ELIGIBILITY, KEY DATES, FAQS, CONTACT, ENTER NOW dalam caps condensed hitam); hero Lottie hitam tetap terlihat di setengah kiri | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Perilaku tutup menu overlay | klik | Klik "CLOSE" membalikkan overlay dan mengembalikan hero penuh | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Reaksi mouse-move di hero | gerak pointer | Gerakkan pointer ke kiri (lebar 15%) dan kanan (lebar 85%) di hero: tidak ada yang bergerak, 0% perubahan pixel di kedua posisi — tidak ada parallax atau gerakan mengikuti kursor | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Durasi dan koreografi entrance Lottie | load | Durasi entrance dan koreografi huruf yang persis tidak tercatat — entrance selesai sebelum bisa ditonton | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar animasi hero dari awal, ukur durasi entrance dan catat koreografi tiap huruf |
| 9 | Frasa diagonal vs vertikal | auto | Frasa mana yang berjalan diagonal dan mana yang vertikal tidak dicatat secara spesifik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati komposisi hero, catat orientasi tiap frasa |
| 10 | Posisi persis huruf dan frasa hero | auto | Posisi persis tiap huruf I, S, T, D dan tiap frasa di bidang hitam tidak tercatat (hanya "tersebar", "di sekitar, di antara dan menembus") | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tangkap frame akhir animasi, catat posisi tiap huruf/frasa |
| 11 | Hero pinned / scroll-scrub Lottie | scroll | Scroll ke bawah 0,5 dan 2,0 halaman: komposisi hero tetap terlihat tidak berubah di screenshot langsung setelah tiap scroll (hero pinned/sticky); tekan End melompat langsung ke footer sponsor, jadi scrolling halaman berfungsi; scrub scroll Lottie tidak menghasilkan perubahan terlihat di langkah itu — apakah Lottie di-scroll-scrub sama sekali tidak dapat dipastikan dari observasi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan selangkah demi selangkah, catat apakah komposisi Lottie berubah dengan scroll |
| 12 | Animasi entrance/scroll section di bawah hero | scroll | Gerakan saat section muncul di viewport tidak tercatat (WHY ENTER, JUDGES 2024, CATEGORIES, HOW TO ENTER, KEY DATES, SPONSORS ter-render pada state akhir di lompatan footer; tidak ada gerakan reveal yang tertangkap) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dari atas ke bawah perlahan, catat gerakan tiap section |
| 13 | Hover animation tautan menu overlay | hover | Perubahan tampilan tautan saat di-hover tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap item menu overlay, catat perubahannya |
| 14 | Animasi transisi antar halaman | klik | Gerakan saat berpindah halaman (About/Categories/Judges) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: navigasi antar halaman, catat transisinya |

- Menu overlay: dibuka dari "MENU" (kanan atas), tampil fullscreen dengan 12 item (§7.2). Perilaku tutup overlay (tombol close / klik di luar) tidak tercatat — lihat section 12.
- How to Enter: empat langkah bernomor yang tampil sekaligus (bukan accordion — tidak ada perilaku buka/tutup yang tercatat).
- Key Dates: daftar tanggal yang tampil sekaligus.
- ENTER NOW: tampil berulang (blok Key Dates dan footer); tujuan eksternal https://beaconlabs166.example (platform pendaftaran).
- State komponen (kosong/loading/error/hover/aktif/nonaktif): tidak terverifikasi sistematis dalam sumber — kecuali first paint hero (layar hitam + hanya "MENU" sementara Lottie dimuat). Jangan mengarang state.
- Filter/sort/search/pagination/load more/infinite scroll: tidak ada yang tercatat di situs ini — jangan ditambahkan.
## 9. ALUR (jika ada)
- Alur masuk (enter): 4 langkah di §7.7 — (1) cek eligibility, (2) biaya per entry, (3) deadline, (4) register an account "HERE" untuk masuk ke 2024 Awards (platform eksternal https://beaconlabs166.example).
- Tidak ada form, keranjang, atau checkout di domain beaconlabs166.example sendiri. Tidak ada transaksi yang diselesaikan saat observasi; tidak ada akun yang dibuat; tidak ada form yang dikirim.
- Navigasi: menu overlay → halaman About / Categories / Judges; footer → About / Judges / Categories / FAQs / Contact / Credits, Terms & Conditions, Privacy Policy.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (observasi live 22 Nov 2026; ukuran viewport tidak tercatat). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (huruf hero mengecil, daftar menumpuk) dan itu adalah ASUMSI, bukan hasil observasi — dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login di domain ini).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada newsletter, langganan, keranjang, atau checkout di domain ini.
- Tidak ada harga jual produk (angka £75 / £95 / £125 adalah biaya per entry penghargaan, bukan harga beli).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat di homepage; tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tombol CTA di hero selain "MENU".

## 12. YANG BELUM PASTI
- Teks yang terpotong di sumber (ditandai "…") — JANGAN dilengkapi: akhir paragraf intro ("the 2024 Beacon Labs 166 International Typographic…"), kedua paragraf Why Enter ("sets o…", "cele…"). Isi lengkapnya perlu observasi ulang di situs asli.
- Frasa hero: frasa mana yang berjalan diagonal dan mana yang vertikal tidak dicatat spesifik; posisi persis tiap huruf I, S, T, D dan tiap frasa di bidang hitam tidak tercatat (hanya "tersebar", "di sekitar, di antara dan menembus"). Durasi/ritme/loop animasi Lottie tidak tercatat.
- Isi halaman About (/about) di luar materi homepage: tidak terobservasi. Isi halaman Categories (/categories) di luar daftar delapan kategori: tidak terobservasi (deskripsi tiap kategori tidak tercatat). Isi halaman Judges (/judges), Winners 2024, Why Enter, How to Enter, Eligibility, Key Dates, FAQs, Contact, Credits, Terms & Conditions, Privacy Policy: tidak terobservasi — halaman-halaman itu TIDAK dibangun di pass ini kecuali About dan Categories (dari materi homepage yang terverifikasi saja).
- Daftar lengkap judges 2024: hanya Paul Barrow (PB) dan Astra Stavely yang bernama dalam sumber; nama lain tidak tercatat — jangan dikarang.
- Tujuan tautan yang tidak terverifikasi: "HERE" pada "Download an information pack HERE" (URL information pack tidak tercatat); "HERE" pada langkah 4 How to Enter (diduga platform pendaftaran https://beaconlabs166.example belum terverifikasi sebagai target tautan itu); tujuan "READ MORE" (Intro dan Why Enter); tujuan "READ OUR FAQS"; tujuan "FIND OUT MORE ABOUT THE 2024 JUDGES" (diduga /judges); tujuan tautan footer (FAQs, Contact, Credits, Terms & Conditions, Privacy Policy) dan tautan sosial (Instagram, X, Facebook — handle/URL tidak tercatat).
- Perilaku tutup menu overlay (tombol close, klik di luar, tombol Esc) tidak tercatat.
- Bentuk persis logo Beacon Labs 166, bentuk logo tiap sponsor/partner (gambar vs teks), dan apakah ada foto/gambar lain di halaman (selain tipografi hero) tidak tercatat.
- Ukuran font, berat font, lebar maksimum, padding, jarak antar-section, radius sudut, bayangan, garis pemisah: tidak tercatat dalam sumber.
- Layout tablet/mobile: belum terverifikasi.
- Hex dan nama font: TIDAK dipublikasikan — semua hex di spesifikasi ini adalah perkiraan visual.
- Halaman di balik login/paywall: platform pendaftaran eksternal https://beaconlabs166.example (akun/pembayaran) — hanya tampilan luarnya yang bisa direplikasi; isi platform tidak direplikasi di pass ini.
- Konten dinamis: tidak ada yang teramati di domain ini; harga/tanggal adalah snapshot 22 Nov 2026 (Early bird 6 December 2023, closing 14 February 2024, winners notified 21 May 2024, ceremony 18 October 2024; biaya £75 / £95 / £125).
- Foto/gambar berhak cipta: tidak ada foto yang tercatat di situs ini — desainnya murni tipografi; tidak ada foto yang perlu diganti.

### Konflik — observasi live 23 Nov 2026 (batch 6, §8A baris 4)
- Menu overlay BUKAN fullscreen (klaim lama di §5, §7.2, §8 dan §8A baris 3 lama): live, panel krem slide masuk dari kanan menutupi ~setengah kanan viewport dan hero Lottie hitam tetap terlihat di setengah kiri (§8A baris 5). Tutup via klik "CLOSE" terverifikasi live (§8A baris 6); tutup via klik di luar / Esc masih BELUM TERAMATI.
- Lottie hero BUKAN animasi yang terus bergerak/drift (klaim lama di §7.1 dan §8: "Huruf dan kata BERGERAK saat animasi diputar", "animasi Lottie yang BERJALAN — huruf dan kata bergerak/drift"): live, setelah load tidak ada yang bergerak — 0% perubahan pixel selama 9,9 detik; Lottie main sekali saat load (atau menahan satu frame still) dan tidak loop (§8A baris 2). Entrance-nya sendiri (durasi dan koreografi huruf) tidak tertangkap — masih BELUM TERAMATI (§8A baris 8).
- Tidak ada parallax / gerakan mengikuti kursor di hero: pointer di 15% dan 85% lebar menghasilkan 0% perubahan pixel (§8A baris 7).
- Hero pinned / scroll-scrub Lottie dan scroll reveal section di bawah hero tidak dapat dipastikan dari observasi ini — masih BELUM TERAMATI (§8A baris 11–12).
