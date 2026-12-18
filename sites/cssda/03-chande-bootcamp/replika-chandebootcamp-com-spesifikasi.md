# SPESIFIKASI REPLIKA — Margin Works One
# URL: https://marginworksone.example
# JENIS SITUS: Company profile / landing page (acara/Margin Works One komunitas desain di Vietnam)
# Tanggal observasi: 22 Nov Margin Works One (research CSSDA 14:44–15:02 WIB; Fase 0 19:17–19:30 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md (§3) dan
# ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md (§03).
# AWARD (dari listing CSSDA, bukan teks situs): Website of the Day 19 Nov Margin Works One;
# UI 8.47, UX 8.35, Innovation 8.37, judge 8.39; category Other; tags Animated,
# Scroll, WebGL. By Kira Lam, Vietnam.

---

## 1. IDENTITAS
- Nama situs: Margin Works One (Margin Works One)
- URL: https://marginworksone.example
- JENIS SITUS: Company profile / landing page — acara/Margin Works One komunitas desain di Vietnam, oleh Mova Collective. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Tanggal observasi: 22 Nov Margin Works One
- Acara (dari Fase 0): 02–04 Okt Margin Works One, Hanoi. PERHATIAN: panel gelap hero menampilkan tanggal berbeda — "26 — 28 DEC Margin Works One / Margin Works One VILLA" (lihat §7.2 dan §12; konflik ini dicatat, bukan diselesaikan dengan mengarang).
- Judul halaman: tidak terekam — lihat §12.

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://marginworksone.example
- Halaman 2: Gallery — https://marginworksone.example (TERVERIFIKASI — dibuka di Fase 0). Dicapai dari blok "01 GALLERY" di header dan tombol Gallery di nav atas.
- Halaman 3: About — https://marginworksone.example (TERVERIFIKASI — dibuka di Fase 0). Dicapai dari blok "02 ABOUT" di header dan tombol About di nav atas.
- "Contact" di Site Index footer adalah tautan mailto (hello@marginworksone.example), BUKAN halaman kontak — jangan dibuat halaman kontak.
- Hierarki: homepage halaman primer; Gallery dan About halaman sekunder. Urutan replikasi: Home, lalu Gallery, lalu About.
- Tautan eksternal (terverifikasi): email → mailto:hello@marginworksone.example. Tautan sosial media di footer ADA, tetapi nama akun dan URL-nya TIDAK terekam — lihat §12.
- Sifat konten: SEBAGIAN BESAR STATIS (teks dan angka tetap). Satu-satunya elemen dinamis: (1) jam header "HANOI, VN — HH:MM:SS — GMT+7" yang berdetak tiap detik (waktu Hanoi, GMT+7; teramati "14:54:36"), (2) tombol video "Watch our Recap" (destinasi video tidak terekam — lihat §12). Tidak ada harga live, stok, feed, atau data API. Tidak ada peta, audio, atau 3D yang diamati. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang saja, tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar utama / panel cream (off-white/cream): ~#F2EEE3–#F5F1E6 (perkiraan)
- Hijau gelap nyaris-hitam (deep green, panel gelap + blok header): ~#0E2A1E–#12291F (perkiraan)
- Hijau lime/neon cerah (aksen, blok header, tombol menu): ~#BFF747–#C6F232 (perkiraan)
- Hitam (teks raksasa di panel cream, kotak-kotak mosaic): ~#111111 (perkiraan)
- Teks utama di panel cream: hitam ~#111111; teks di panel gelap: cream ~#F2EEE3
- Mosaic hero: kotak-kotak hijau / hitam / cream (tiga warna palet di atas)

## 4. TIPOGRAFI
- Display: grotesque uppercase condensed SANGAT TEBAL (teramati — heavy/black), leading rapat, huruf kapital semua. Dipakai untuk "Margin Works One BY. MOVA (©26)", heading section, angka ("06 YEARS"), daftar roles, dan teks besar lainnya.
- Isi/label: grotesque kecil, huruf kapital semua (teramati pada label header, jam, dan penanda). Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed sangat tebal + grotesque kecil yang mirip.
- Radius sudut: ~0 — blok-blok header dan panel berbentuk kotak tajam (teramati). Tidak ada sudut membulat yang tercatat.
- Bayangan: tidak ada yang tercatat.
- Divider: garis pemisah antar blok header (segmen-segmen bar) — warna mengikuti bloknya.

## 5. LAYOUT UMUM
- Full-bleed, bar header empat segmen di tepi atas, hero grid asimetris dua kolom (kiri mosaic, kanan panel cream).
- Header: satu baris, empat segmen + tombol menu; perilaku saat scroll (fixed? menyusut? hilang?) TIDAK terekam — lihat §12.
- Jarak antar-section, lebar maksimum, dan padding sisi TIDAK terekam — lihat §12.
- Layout tablet/mobile BELUM TERVERIFIKASI.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai urutan DOM yang tercatat di research):
1. Header (bar empat segmen + tombol menu)
2. Hero — mosaic pixel kiri + panel cream kanan "Margin Works One BY. MOVA (©26)"; di bawahnya panel gelap "26 — 28 DEC Margin Works One / Margin Works One VILLA / Margin Works One" + indikator "SCROLL MORE" dengan progress dots
3. Intro — "A three-day gathering for the Vietnam design community" / "A return to nature. A return to each other."
4. "06 YEARS" komunitas
5. "Margin Works One" — three-day retreat for those who see design as a craft
6. Moments gallery
7. Manifesto — dengan frasa yang di-highlight dalam kurung "(RISE OF AI)", "(BY AI)"
8. Daftar roles — DESIGNERS / DESIGN ENGINEERS / CREATIVE DEVELOPERS / FILMMAKERS / MUSICIANS / 3D ARTISTS
9. Agenda — "12 events, 3 days, and one shared rhythm" (12 acara)
10. Souvenirs — TOTE BAG / T-SHIRT / STICKER PACK
11. Testimonial carousel
12. Daftar panjang nama peserta yang bergulir (scrolling list)
13. Footer — "BECOME A PARTNER / REGISTER FOR Margin Works One", tautan sosial, site index, credits "3D Hummingbird", "Made by Lantern Lab", "Design by Kira"
Halaman Gallery (/gallery): isi TIDAK terekam — lihat §12. Hanya struktur header + footer yang direplikasi + marker.
Halaman About (/about): isi TIDAK terekam — lihat §12. Hanya struktur header + footer yang direplikasi + marker.

## 7. PER SECTION
### 7.1 Header (bar empat segmen, tepi atas)
- Urutan segmen, kiri ke kanan:
  1. Blok logo cream: "Margin Works One" (kapital, teks gelap di latar cream).
  2. Jam live: "HANOI, VN — 14:54:36 — GMT+7" (format: kota + jam HH:MM:SS berdetak tiap detik + zona "GMT+7"; "14:54:36" adalah nilai saat observasi, bukan nilai tetap).
  3. Blok hijau gelap: "01 GALLERY" (teks cream di latar hijau gelap) — tautan ke /gallery.
  4. Blok hijau cerah: "02 ABOUT" (teks gelap di latar hijau cerah) — tautan ke /about.
  5. Tombol menu lime dengan empat titik (•• / empat dot) — isi menu yang dibukanya TIDAK terekam (lihat §12).
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang yang tercatat.

### 7.2 Hero
- Grid asimetris dua kolom:
  - Kiri (setengah): pixel-mosaic — kotak-kotak hijau/hitam/cream yang LARUT / MEMBENTUK ULANG foto saat scroll (efek pixelasi/WebGL scroll-driven). Di dalam mosaic ada potret, berurutan dengan penomoran:
    - "01 Kai Hollow"
    - "02 Hiro Pane"
    - "03 Tamsin Dao"
    - "04 Hana Ngo"
    (Nama + nomor persis seperti tercatat; gunakan mockup atau gambar generated sebagai pengganti foto.)
  - Kanan (setengah): panel cream dengan teks hitam raksasa, verbatim: "Margin Works One BY. MOVA (©26)" — termasuk titik setelah "BY" dan "(©26)" persis seperti tercatat.
- Di bawah hero: panel gelap dengan teks verbatim: "26 — 28 DEC Margin Works One / Margin Works One VILLA / Margin Works One" (pemisah " / " persis seperti tercatat).
- Indikator "SCROLL MORE" dengan progress dots di bawah/di dekat panel gelap. Jumlah dot yang persis TIDAK terekam — lihat §12.
- Tombol: TIDAK ADA tombol CTA yang tercatat di hero (satu-satunya tombol video yang tercatat di situs ini adalah "Watch our Recap" — penempatan persisnya tidak terekam, lihat §7.3 dan §12).

### 7.3 Intro
- Teks verbatim (dua baris, berurutan seperti tercatat):
  - "A three-day gathering for the Vietnam design community"
  - "A return to nature. A return to each other."
- Tombol video "Watch our Recap" ADA di situs ini (tercatat di Fase 0). Penempatan persisnya (section mana) TIDAK terekam — di replika ditempatkan di section intro dan dicatat sebagai penempatan yang belum terverifikasi (lihat §12). Destinasi video tidak terekam.

### 7.4 "06 YEARS" (komunitas)
- Teks yang terekam: "06 YEARS" (angka + kata, persis). Teks pendamping/lengkap section ini TIDAK terekam — lihat §12.

### 7.5 "Margin Works One"
- Judul persis: "Margin Works One".
- Deskripsi yang tercatat di research: three-day retreat for those who see design as a craft. CATATAN: kalimat ini tercatat di research sebagai deskripsi dalam kurung, bukan sebagai kutipan verbatim yang ditandai — status verbatimnya tidak pasti (lihat §12).

### 7.6 Moments gallery
- Section ini ADA (dari DOM). Judul, isi, jumlah item, dan caption TIDAK terekam — lihat §12.

### 7.7 Manifesto
- Section ini ADA (dari DOM). Teks lengkap TIDAK terekam. Yang terekam: dua frasa yang di-highlight dalam kurung, verbatim:
  - "(RISE OF AI)"
  - "(BY AI)"
- Urutan kedua frasa dalam teks TIDAK terekam — lihat §12.

### 7.8 Daftar roles
- Daftar lengkap (verbatim, berurutan seperti tercatat):
  - "DESIGNERS"
  - "DESIGN ENGINEERS"
  - "CREATIVE DEVELOPERS"
  - "FILMMAKERS"
  - "MUSICIANS"
  - "3D ARTISTS"
- Model tampilannya (satu kolom? baris? penomoran?) TIDAK terekam — lihat §12.

### 7.9 Agenda (12 acara)
- Teks yang terekam, verbatim: "12 events, 3 days, and one shared rhythm"
- Jumlah acara: 12. Nama dan isi ke-12 acara TIDAK terekam — lihat §12.

### 7.10 Souvenirs
- Tiga item, verbatim, berurutan seperti tercatat:
  - "TOTE BAG"
  - "T-SHIRT"
  - "STICKER PACK"
- Harga, deskripsi, dan gambar tiap item TIDAK terekam — lihat §12.

### 7.11 Testimonial carousel
- Komponen ini ADA dan modelnya adalah CAROUSEL (tercatat di research). Isi testimoni (kutipan, nama pemberi testimoni) TIDAK terekam — lihat §12. Kontrol carousel (panah/dot) TIDAK terekam.

### 7.12 Daftar nama peserta (scrolling list)
- Komponen ini ADA: daftar panjang nama peserta yang BERGULIR (scrolling list). Nama-nama pesertanya TIDAK terekam — lihat §12.

### 7.13 Footer
- Teks CTA, verbatim, berurutan seperti tercatat:
  - "BECOME A PARTNER"
  - "REGISTER FOR Margin Works One"
- Tautan sosial: ADA, tetapi nama dan URL-nya TIDAK terekam — lihat §12.
- Site index: ADA; isinya TIDAK terekam kecuali satu item — "Contact" adalah tautan mailto "hello@marginworksone.example" (bukan halaman).
- Credits, verbatim:
  - "3D Hummingbird"
  - "Made by Lantern Lab"
  - "Design by Kira"
- Baris copyright / alamat / telepon TIDAK terekam — lihat §12.

### 7.14 Halaman Gallery (/gallery)
- URL terverifikasi: https://marginworksone.example Isi halaman TIDAK terekam (judul, item galeri, caption) — lihat §12. Di replika, halaman ini berisi header + footer yang sama dengan homepage dan marker, bukan teks karangan.

### 7.15 Halaman About (/about)
- URL terverifikasi: https://marginworksone.example Isi halaman TIDAK terekam (judul, teks) — lihat §12. Di replika, halaman ini berisi header + footer yang sama dengan homepage dan marker, bukan teks karangan.

## 8. KOMPONEN & INTERAKSI
- Pixel-mosaic hero: efek SCROLL-DRIVEN — kotak-kotak hijau/hitam/cream larut dan membentuk ulang foto saat scroll (efek pixelasi/WebGL di situs asli). Di replika, ditiru dengan pendekatan CSS/JS sederhana (grid kotak yang berubah opacity/posisi mengikuti scroll) — BUKAN WebGL asli; dicatat sebagai pendekatan di laporan verifikasi.
- Jam live Hanoi: berdetak tiap detik, format "HANOI, VN — HH:MM:SS — GMT+7" (zona GMT+7, teramati "14:54:36").
- Indikator "SCROLL MORE" dengan progress dots — jumlah dot tidak terekam.
- Testimonial carousel: model carousel (bukan daftar statis) — isi tidak terekam.
- Daftar nama peserta: scrolling list (bergulir) — isi tidak terekam.
- Tombol menu lime empat titik: fungsi/menu yang dibukanya tidak terekam; di replika tombol ditampilkan tanpa perilaku yang dikarang.
- Tombol "Watch our Recap": tombol video; destinasi tidak terekam.
- Foto: foto asli (potret 4 orang di hero, foto moments gallery) berhak cipta — replika memakai pengganti paling mirip (siluet/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- State komponen: loading state (loader) TIDAK terekam — tidak ada catatan loader di research maupun Fase 0 (lihat §12). Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more — TIDAK ADA yang tercatat di situs ini.
- Hover state: tidak diverifikasi sistematis. Active/selected state nav: tidak terekam.
- Animasi teks scramble/glitch: TIDAK tercatat di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader | load | Layar gelap bertekstur, lalu bar hijau terang terisi dengan "LOADING" dan persentase; teramati di 95% lalu 100%, dengan label "01 WORKJAM" / "02 CHILL & FUN"; total waktu load tidak tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 2 | Kolase foto hero maju otomatis | auto | Potret di kolase hero berganti sendiri: 01 Kai Hollow / 02 Hiro Pane / 03 Tamsin Dao menjadi 05 Tern Motion / 06 Hanlark / 07 Hugo Tan / 08 NMV di tengah sampel; latar tile piksel hijau bergeser; sampling piksel 5 detik: 2,56%, 12,55%, 7,69%, 1,35%, 1,46% per detik | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 3 | Progressbar "Ảnh tiếp theo" (foto berikutnya) | auto | Progressbar terbaca 28, lalu 58 selama sampel ~6 detik (~4–5%/detik), lalu terbaca 28 lagi kemudian di sesi ini (reset); menyiratkan siklus kira-kira ~20 detik — PERKIRAAN dari progressbar, bukan waktu terukur | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 4 | Jam live Hanoi | waktu | Jam berdetak; tampil live di header sticky "HANOI 08:08 GMT+7" (format lama dari riset 22 Nov: "HANOI, VN — 14:54:36 — GMT+7") | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 5 | Header berubah saat scroll | scroll | Header berubah menjadi bar sticky tersegmentasi: Margin Works One \| HANOI 08:08 GMT+7 \| 01 GALLERY \| 02 ABOUT \| Menu, dengan jam live | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 6 | Prompt "SCROLL MORE" | load | Prompt "SCROLL MORE" tampil di hero | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 7 | Overlay Menu + text-scramble | klik | "Menu" membuka overlay hitam layar penuh berisi daftar tim acara; nama-nama terlihat masih di tengah scramble di screenshot (karakter glitch, mis. "MIRA SHAN*%^", "BENNY TRO[", "HANLA^/…"); klik "Menu" lagi menutupnya; waktu settle scramble tidak tercatat | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 8 | Carousel Agenda ("Ảnh sau") | klik | Klik kontrol "Ảnh sau" (foto berikutnya) melompatkan carousel Agenda ke hari ke-3: "04 OCT / EXCHANGE MEMORY GIFTS FAREWELL GET BACK – SAY GOODBYE TO Margin Works One / D-3 8-12", dengan kolase foto, pita piksel hijau, dan stempel Margin Works One melingkar | tidak tercatat | Terverifikasi — observasi live 23 Nov Margin Works One batch 18 |
| 9 | Pixel-mosaic hero larut saat scroll (klaim lama) | scroll | Klaim lama: kotak-kotak hijau/hitam/cream larut dan membentuk ulang foto saat scroll (efek pixelasi/WebGL). Observasi live: kolase berganti OTOMATIS tanpa scroll (baris 2); larut/membentuk ulang saat scroll tidak teramati | tidak tercatat | TIDAK terverifikasi di observasi |
| 10 | Progress dots "SCROLL MORE" (klaim lama) | scroll | Klaim lama: indikator "SCROLL MORE" dengan progress dots. Observasi live: prompt "SCROLL MORE" ada (baris 6), tetapi penanda progres yang teramati adalah progressbar numerik "Ảnh tiếp theo" (baris 3); dots tidak terkonfirmasi | tidak tercatat | TIDAK terverifikasi di observasi |
| 11 | Testimonial carousel | auto | Model carousel (bukan daftar statis) menurut riset; isi testimoni, kontrol, dan pemicu tidak terekam; tidak teramati di sesi live batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat isi, kontrol, dan pemicu carousel |
| 12 | Daftar nama peserta bergulir | auto | Daftar nama peserta panjang yang bergulir (scrolling list) menurut riset; isi nama-nama tidak terekam; tidak teramati di sesi live batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat nama-nama peserta dan arah/kecepatan gulir |
| 13 | Tombol video recap "Xem video recap đầy đủ" | klik | Tombol "Xem video recap đầy đủ" (tonton video recap lengkap) dengan elemen video ADA; tidak diklik (audio), jadi apakah video itu main tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan catat apakah video main |
| 14 | Scroll reveal / fade-in section | scroll | Section ("AN EVENT FOR ALL DESIGNERS TO CONNECT. LISTEN & SHARE", "06 YEARS", "Margin Works One.", baris manifesto "AMID THE RELENTLESS RISE OF AI…", "(12) EVENTS AT Margin Works One", Agenda) muncul di tempatnya saat scroll; fade-in tidak teramati dengan jelas | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah ada fade-in/slide-in saat section masuk viewport |
| 15 | Hover states | hover | Hover tidak dicatat secara terpisah di sesi live batch 18 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap elemen interaktif (menu, kartu, tombol) dan catat perubahannya |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi antar-halaman (header "01 GALLERY" → /gallery; "02 ABOUT" → /about; logo → homepage) dan tautan mailto (Contact → hello@marginworksone.example).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK terekam di research maupun Fase 0 (tidak seperti pilot ZIRKA yang mencatat 1920×1000). Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (Tidak ada menu hamburger yang tercatat; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada halaman kontak (Contact adalah mailto, bukan halaman).
- Tidak ada form apa pun yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada login/paywall/langganan; tidak ada keranjang/checkout/harga jual yang tercatat.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada peta, audio, atau 3D yang diamati.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak tercatat di situs ini.

## 12. YANG BELUM PASTI
- Loader/preloader: TIDAK ADA catatannya di research maupun Fase 0 — tidak diketahui apakah situs ini punya loader, seperti apa tampilannya, dan teksnya. Jangan dikarang; di replika tidak dibuat loader.
- Judul halaman (title tag) homepage, Gallery, dan About — tidak terekam.
- Perilaku header saat scroll (fixed/menyusut/hilang) — tidak terekam.
- Isi menu yang dibuka tombol lime empat titik — tidak terekam.
- Jumlah progress dots pada indikator "SCROLL MORE" — tidak terekam (replika memakai 4 dot, sesuai jumlah potret — ASUMSI, catat sebagai asumsi).
- Penempatan persis tombol "Watch our Recap" dan destinasi videonya — tidak terekam (replika menempatkannya di section intro — penempatan belum terverifikasi).
- Teks pendamping "06 YEARS" — tidak terekam.
- Kalimat deskripsi section "Margin Works One" ("three-day retreat for those who see design as a craft") — tercatat sebagai deskripsi di research, status verbatimnya tidak pasti.
- Judul, item, dan caption moments gallery — tidak terekam.
- Teks lengkap manifesto (hanya "(RISE OF AI)" dan "(BY AI)" yang terekam) dan urutan kedua frasa itu — tidak terekam.
- Model tampilan daftar roles (kolom/baris/penomoran) — tidak terekam.
- Nama dan isi ke-12 acara agenda — tidak terekam.
- Harga/deskripsi/gambar souvenirs — tidak terekam.
- Isi testimoni carousel dan kontrolnya — tidak terekam.
- Nama-nama peserta di scrolling list — tidak terekam.
- Nama dan URL tautan sosial di footer; isi lengkap site index (selain Contact mailto); baris copyright/alamat/telepon footer — tidak terekam.
- Isi halaman Gallery (/gallery) dan About (/about) — tidak terekam; kedua halaman di replika hanya berisi marker.
- Layout desktop/tablet/mobile (termasuk ukuran viewport observasi) — belum terverifikasi.
- Warna hex: semua hex di §3 adalah perkiraan visual, bukan nilai stylesheet.
- KONFLIK TANGGAL: Fase 0 mencatat acara 02–04 Okt Margin Works One, Hanoi, sementara panel gelap hero menampilkan "26 — 28 DEC Margin Works One / Margin Works One VILLA". Kedua nilai dicatat apa adanya; konflik ini perlu dicek ulang di situs asli — jangan diselesaikan dengan mengarang.
- Foto berhak cipta: semua foto (potret hero, foto moments gallery) tidak bisa disalin mentah — replika memakai pengganti (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: jam Hanoi adalah live — di replika dibangun sebagai jam live (zona GMT+7), bukan snapshot statis.
- Revisi 23 Nov Margin Works One (observasi live batch 18) — KONFLIK TEKS HERO/INTRO: sesi live menampilkan hero "2-4 OCTOBER", "KE RETREAT - HANOI, VN", "A COMMUNITY CONNECTING EVENT FOR VIETNAMESE DESIGNERS. IN THE MOST PEACEFUL WAY." dan section intro "AN EVENT FOR ALL DESIGNERS TO CONNECT. LISTEN & SHARE" — berbeda dengan teks hero/intro di spesifikasi lama ("26 — 28 DEC Margin Works One / Margin Works One VILLA", "A three-day gathering for the Vietnam design community", "A return to nature. A return to each other."). Live juga mendukung tanggal Okt (agenda hari ke-3 "04 OCT"); panel "26 — 28 DEC Margin Works One" tetap dicatat apa adanya — konflik ini perlu dicek ulang di situs asli, jangan diselesaikan dengan mengarang.
- Revisi 23 Nov Margin Works One — KONFLIK MODEL MOSAIC: klaim lama mosaic "scroll-driven" TIDAK terverifikasi di observasi; live menunjukkan kolase hero maju OTOMATIS (lihat §8A baris 2–3).
- Revisi 23 Nov Margin Works One — POTRET HERO LEBIH DARI 4: live menampilkan potret 05 Tern Motion, 06 Hanlark, 07 Hugo Tan, 08 NMV selain 01–03; 04 Hana Ngo tidak terlihat di sesi live. Jumlah total potret belum pasti.
- Revisi 23 Nov Margin Works One — TOMBOL VIDEO: live menampilkan tombol "Xem video recap đầy đủ" (Vietnam), bukan "Watch our Recap" (Inggris) seperti catatan lama; penempatan persis dan apakah video main belum teramati.
- Revisi 23 Nov Margin Works One — BARU TERVERIFIKASI LIVE: preloader (bar hijau "LOADING" + %), header sticky tersegmentasi saat scroll, overlay Menu hitam layar penuh + scramble nama tim, carousel Agenda ("Ảnh sau" → hari ke-3 "04 OCT / EXCHANGE MEMORY GIFTS FAREWELL GET BACK – SAY GOODBYE TO Margin Works One / D-3 8-12"), progressbar "Ảnh tiếp theo", baris manifesto "AMID THE RELENTLESS RISE OF AI…", label "(12) EVENTS AT Margin Works One".
- Revisi 23 Nov Margin Works One — MASIH BELUM TERAMATI: fade-in section saat scroll, hover, apakah video recap main, isi/kontrol testimonial carousel, nama-nama peserta di scrolling list, waktu settle scramble Menu, total waktu load preloader, dan durasi/easing semua gerakan (tidak ada DevTools di sesi ini).
