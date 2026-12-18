# SPESIFIKASI REPLIKA — Studio Vesper Two (studiovespertwo.example)
# URL: https://studiovespertwo.example
# JENIS SITUS: Personal portfolio — sketchbook / process archive ("This is the practice.
# Every day sketches, brainfarts and ideas flying around in my backpack and apartment.")
# — jenis ini MENURUT catatan Tole (galeri the gallery + text fetch), TIDAK TERVERIFIKASI
# live di Fase 0 (lihat peringatan di bawah).
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — TETAPI data live site berasal dari text
# fetch atas crawl tertanggal 20 Oct 2026; percobaan fetch Tole pada 22 Nov 2026 kena
# rate-limit 429. Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser).
# Catatan: TIDAK ADA nilai hex dan TIDAK ADA nama font yang dipublikasikan di sumber mana
# pun. Semua warna di bawah ini adalah PERKIRAAN VISUAL / deskripsi, bukan nilai dari
# stylesheet. Hex di §3 adalah pilihan stand-in netral untuk build, bukan nilai teramati.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/04-studiovespertwo/prompt.md (catatan
# Fase 1 Tole) dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0).
#
# ⚠️ PERINGATAN — SITUS TIDAK TERVERIFIKASI LIVE (Critical, lihat §12):
# Fase 0 (22 Nov 2026): https://studiovespertwo.example maupun https://studiovespertwo.example GAGAL
# DIMUAT — "studiovespertwo.example redirected you too many times" (ERR_TOO_MANY_REDIRECTS).
# Tidak ada jenis, peta situs, atau konten yang bisa diamati live. Catatan Tole sendiri
# juga menyatakan situs ini NOT VERIFIED (fetch-nya kena rate-limit 429 pada 22 Nov 2026).
# Spesifikasi ini HANYA dari prompt.md Tole (fakta dari halaman galeri the gallery +
# text fetch atas crawl 20 Oct 2026). TIDAK ADA fakta yang ditebak. Replika ini TIDAK
# BISA dinyatakan final tanpa observasi live ulang setelah situs bisa dimuat lagi.

---

## 1. IDENTITAS
- Nama situs: The Practice — Studio Vesper Two
- URL: https://studiovespertwo.example
- JENIS SITUS: Personal portfolio — sketchbook / process archive. Menurut catatan Tole: "a sketchbook / process archive. 'This is the practice. Every day sketches, brainfarts and ideas flying around in my backpack and apartment.' By Studio Vesper Two, Tokyo-based." Jenis ini TIDAK TERVERIFIKASI live di Fase 0 (situs gagal dimuat).
- Entri galeri: the gallery — Published 2025-04-01 (Lapa Inspiration #13); halaman galeri: https://studiovespertwo.example Tidak ada gallery score yang dipublikasikan di halaman galeri the gallery.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026, berdasarkan text fetch atas crawl 20 Oct 2026 (fetch langsung 22 Nov 2026 gagal, 429). Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser, gagal dimuat).
- Sumber observasi: catatan Fase 1 Tole ditulis dari halaman galeri the gallery (dibuka live 22 Nov 2026 — deskripsi dan tanggal terbit terverifikasi; screenshot galeri berupa gambar dan tidak bisa dibaca dari teks) + text fetch live site atas crawl 20 Oct 2026 (homepage copy, label navigasi, indeks sketch, dan footer terverifikasi; fetch mengulang konten yang sama tiga kali — itu artefak crawler, bukan fitur situs live). Fase 0: percobaan buka https://studiovespertwo.example dan https://studiovespertwo.example di browser — keduanya gagal (ERR_TOO_MANY_REDIRECTS).

## 2. PETA SITUS
- Arsitektur: TIDAK TERVERIFIKASI. Fase 0 tidak bisa mengamati apa pun (redirect loop). Catatan Tole menggambarkan SATU halaman arsip (homepage = seluruh konten yang terekam: greeting → intro → jam → indeks sketch → pesan akhir → footer). Apakah situs aslinya satu halaman atau banyak halaman TIDAK BISA DITENTUKAN dari sumber yang ada — jangan diasumsikan.
- Navigasi yang terekam (label saja, dari text fetch): "The Practice", "The Project", "The Sound", "The Files", "The Human", plus tautan eksternal "Photos", "Posts", "Canvas". Label yang sama (lima item pertama) berulang di bawah halaman.
- URL tujuan tiap item navigasi TIDAK tercatat di kedua sumber — lihat section 12. Tidak diketahui apakah "The Project" / "The Sound" / "The Files" / "The Human" adalah halaman lain, anchor, atau tautan eksternal.
- Halaman login/paywall: tidak ada yang tercatat; tidak ada indikasi login/paywall di sumber yang ada.
- Urutan replikasi pada pass ini: homepage (satu-satunya halaman yang datanya terekam). Halaman lain TIDAK dibangun karena URL dan isinya tidak tercatat.
- Sifat konten: konten arsip STATIS (teks + tanggal indeks) dengan SATU elemen dinamis yang terekam: jam live Tokyo ("東京 JST" + waktu saat ini). Tidak ada video, audio, peta, 3D, atau embed yang teramati dalam fetch. Bahasa: Inggris (dengan label jam berbahasa Jepang "東京 JST"). Mode gelap/terang: tidak tercatat — jangan diasumsikan.

## 3. PALET WARNA (perkiraan visual / deskripsi — TIDAK ADA hex yang dipublikasikan)
- Latar: plain, light, paper-like (deskripsi Tole: "plain, light, paper-like background"). TIDAK ADA hex yang dipublikasikan di sumber mana pun.
- Teks: dark, ink-like (deskripsi Tole: "dark ink-like text"). TIDAK ADA hex yang dipublikasikan.
- Aksen: TIDAK ADA warna aksen yang tercatat. Tole: "no decorative colour system; do not invent a palette" — "The sketches provide all the colour on the page."
- Hex stand-in yang dipakai di build (PILIHAN BUILDER, bukan nilai teramati — ditandai sebagai perkiraan visual):
  - Latar halaman: #faf9f6 (off-white netral, perkiraan visual)
  - Teks utama: #1c1c1a (hampir hitam, perkiraan visual)
  - Teks sekunder (tanggal, jam, footer): #55524d (abu gelap, perkiraan visual)
  - Teks penanda: #8a8781 (abu, perkiraan visual)
  - Garis pemisah: #e3e1dc / #eceae5 (abu sangat muda, perkiraan visual)
- Tidak ada gradien, tidak ada panel berwarna, tidak ada warna saturasi di chrome situs (menurut deskripsi Tole).

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan di sumber mana pun. Deskripsi Tole: "Small, plain, functional type"; "the navigation and labels are short uppercase-style words"; "No display typography is used — the type gets out of the way of the drawings."
- Build memakai sans-serif sistem netral (perkiraan visual, bukan nama font teramati): -apple-system / "Segoe UI" / Helvetica / Arial, ukuran isi 15px, line-height 1.6, berat regular (400) untuk semua teks termasuk greeting — TIDAK ADA teks display/bold yang tercatat.
- Greeting "Hello 👋" — ukuran sama dengan teks isi (tidak ada display type yang tercatat).
- Label navigasi: kata-kata pendek ("The Practice", "The Project", "The Sound", "The Files", "The Human") — huruf besar di awal kata seperti tercatat (bukan all-caps).
- Indeks sketch: baris ID + tanggal, tipe kecil dan fungsional.
- Jam live: "東京 JST" + waktu, tipe kecil.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak tercatat secara visual (build memakai hairline tipis netral sebagai pemisah baris indeks — pendekatan, lihat section 12).

## 5. LAYOUT UMUM
- Satu kolom sempit, rata kiri, ritme vertikal lega (deskripsi Tole: "generous vertical rhythm", "single readable column").
- Lebar maksimum / padding sisi: TIDAK tercatat di sumber mana pun. Build memakai kolom max-width 640px dengan padding sisi 20px — pendekatan, bukan nilai teramati (lihat section 12).
- Tidak ada hero image, tidak ada panel, tidak ada kartu, tidak ada grid — seluruh halaman adalah teks + daftar.
- Urutan vertikal: header/greeting → intro → jam → indeks sketch → pesan akhir → footer.

## 6. URUTAN SECTION PER HALAMAN
Homepage — satu-satunya halaman yang datanya terekam (atas ke bawah, menurut catatan Tole §3):
1. Header / greeting: "Hello 👋" + navigasi
2. Intro: satu paragraf
3. Live clock: "東京 JST" + waktu Tokyo saat ini
4. Sketch index: daftar kronologis ID 087 → ID 001 (88 baris termasuk ID 065 yang duplikat)
5. End of the archive: pesan akhir + tautan bawah
6. Footer: copyright + "Made with love in Tokyo, JP"

## 7. PER SECTION
### 7.1 Header / greeting
- Sapaan (verbatim): "Hello 👋"
- Navigasi atas (verbatim, urutan persis): "The Practice", "The Project", "The Sound", "The Files", "The Human", "Photos", "Posts", "Canvas".
- "Photos", "Posts", "Canvas" adalah tautan eksternal (menurut catatan Tole). URL tujuan TIDAK tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: logo terpisah, kolom pencarian, ikon keranjang/akun, tombol CTA, pengalih bahasa, toggle gelap/terang.

### 7.2 Intro
- Satu paragraf (verbatim): "This is the practice. Every day sketches, brainfarts and ideas flying around in my backpack and apartment. I hope they can inspire or help someone out there."

### 7.3 Live clock
- Label (verbatim): "東京 JST" + waktu Tokyo saat ini.
- Contoh waktu yang terekam di fetch: "10:12:29 PM" (format 12-jam dengan detik).
- Perilaku persis jam (update tiap detik? formatnya?) TIDAK terverifikasi di luar contoh fetch — Tole mencatat "its exact behaviour is not verified". Build memakai update tiap detik dalam format yang sama dengan contoh fetch ("10:12:29 PM") — pendekatan, lihat section 12.
- Posisi jam: setelah intro, sebelum indeks sketch (menurut urutan §3 catatan Tole).

### 7.4 Sketch index
- Daftar kronologis, terbaru dulu, tiap entri berupa ID + tanggal. Rentang terverifikasi: ID 087 tertanggal 2025/06/29 sampai ID 001 tertanggal 2022/08/30.
- Format entri di fetch: "ID, 087, 2025/06/29" (ID, nomor, tanggal YYYY/MM/DD).
- Daftar LENGKAP 88 baris, dalam urutan persis seperti tercatat di prompt.md Tole — JANGAN diurutkan ulang, JANGAN "perbaiki" duplikat dan urutan yang melompat (aturan Moy: jangan perbaiki yang asli):
  - 087 — 2025/06/29; 086 — 2025/02/06; 085 — 2025/01/23; 084 — 2025/01/23; 083 — 2025/01/23; 082 — 2024/03/02; 081 — 2023/12/09; 080 — 2023/11/25; 078 — 2023/11/25; 077 — 2023/11/25; 079 — 2023/11/25; 074 — 2023/09/16; 076 — 2023/11/16; 075 — 2023/11/11; 071 — 2023/07/08; 073 — 2023/09/16; 072 — 2023/08/13; 070 — 2023/06/14; 069 — 2023/05/21; 068 — 2023/04/11; 067 — 2023/04/11; 066 — 2023/04/02; 065 — 2023/03/23; 065 — 2023/03/08 (ID 065 DUPLIKAT, dengan dua tanggal berbeda — dipertahankan apa adanya); 063 — 2023/02/11; 061 — 2022/12/18; 064 — 2023/03/08; 062 — 2023/02/11; 060 — 2022/12/18; 057 — 2022/12/04; 058 — 2022/12/04; 059 — 2022/12/14; 056 — 2022/11/19; 055 — 2022/11/19; 054 — 2022/11/01; 053 — 2022/11/01; 052 — 2022/10/17; 051 — 2022/10/17; 050 — 2022/10/04; 048 — 2022/09/22; 047 — 2022/09/22; 046 — 2022/09/17; 049 — 2022/10/04; 045 — 2022/09/17; 044 — 2022/09/11; 039 — 2022/09/04; 043 — 2022/09/11; 042 — 2022/09/06; 041 — 2022/09/06; 040 — 2022/09/05; 038 — 2022/09/04; 034 — 2022/09/04; 037 — 2022/09/04; 036 — 2022/09/04; 035 — 2022/09/04; 033 — 2022/08/24; 032 — 2022/08/24; 029 — 2022/09/03; 026 — 2022/09/03; 031 — 2022/09/03; 030 — 2022/09/03; 025 — 2022/09/03; 024 — 2022/09/03; 027 — 2022/09/03; 028 — 2022/09/03; 023 — 2022/09/03; 022 — 2022/09/03; 021 — 2022/09/03; 016 — 2022/09/01; 020 — 2022/09/03; 018 — 2022/09/03; 019 — 2022/09/03; 017 — 2022/09/03; 015 — 2022/09/01; 014 — 2022/09/01; 013 — 2022/09/01; 012 — 2022/09/01; 011 — 2022/09/01; 010 — 2022/09/01; 009 — 2022/09/01; 008 — 2022/09/01; 007 — 2022/08/30; 006 — 2022/08/30; 005 — 2022/08/30; 004 — 2022/08/30; 003 — 2022/08/30; 002 — 2022/08/30; 001 — 2022/08/30.
  - Total: 88 baris, 87 ID unik (001–087, semua ada), ID 065 muncul dua kali. Urutan TIDAK sepenuhnya menurun — ada 14 lompatan naik (mis. 077 → 079, 074 → 076, 071 → 073, 061 → 064, 057 → 058 → 059, 046 → 049, 039 → 043, 034 → 037, 026 → 031, 024 → 027 → 028, 016 → 020, 018 → 019). Semua dipertahankan persis seperti tercatat.
- Gambar sketch: fetch teks TIDAK menampilkan gambar sketch, judul sketch, atau interaksi hover/zoom apa pun. Keberadaan/tampilan gambar per entri TIDAK TERVERIFIKASI dari sumber yang ada — lihat section 12. Di build, gambar TIDAK dibuat (tidak ada thumbnail karangan); hanya ada penanda "[Sketch images: not recorded in the observation]" di atas daftar.
- TIDAK ADA filter, pencarian, atau pengelompokan tahun di situs asli menurut catatan yang ada — jangan ditambahkan.

### 7.5 End of the archive
- Baris pertama (verbatim): "Ohhh that's the end 🥺"
- Baris kedua (verbatim): "Just come back, I will always add more! Till then .." (dua titik di akhir, seperti tercatat — jangan "diperbaiki" menjadi tiga titik atau satu titik).
- Tautan bawah (verbatim, urutan persis): "The Sound", "The Project", "The Files", "The Human". Perhatikan: urutan ini BERBEDA dengan navigasi atas, dan "The Practice" TIDAK muncul di tautan bawah — dipertahankan apa adanya.

### 7.6 Footer
- Teks footer (verbatim, urutan seperti tercatat): "© 2026" — "All rights reserved" — "Made with love in" — "Tokyo, JP".
- Catatan: "© 2026" berasal dari crawl 20 Oct 2026 — tahun seperti tercatat, jangan diubah.
- Tidak ada tautan legal, alamat email, nomor telepon, atau alamat lain yang tercatat di footer.

## 8. KOMPONEN & INTERAKSI
- Daftar navigasi: tautan teks biasa, dipakai di atas dan di bawah (lima item pertama berulang di bawah; "Photos", "Posts", "Canvas" hanya di atas).
- Paragraf intro: satu blok copy, dipakai sekali.
- Jam live: "東京 JST" + waktu. Dipakai sekali (pengulangan di fetch adalah artefak crawler, bukan situs).
- Baris indeks sketch: ID + tanggal. Dipakai 88 kali — seluruh isi halaman adalah komponen berulang ini.
- Pesan akhir: dua baris + tautan. Dipakai sekali.
- Footer: copyright + "Made with love in Tokyo, JP". Dipakai sekali.
- Model interaksi yang TERVERIFIKASI: TIDAK ADA interaksi yang terverifikasi selain jam live yang menampilkan waktu Tokyo saat ini. Hover/zoom/klik pada baris indeks, thumbnail, filter, dan animasi fade-in TIDAK teramati di fetch dan TIDAK tercatat — jangan dibangun.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 1 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Gagal muat — redirect loop (ERR_TOO_MANY_REDIRECTS) | load / buka URL | Chrome menampilkan "This page isn't working / studiovespertwo.example redirected you too many times. / ERR_TOO_MANY_REDIRECTS" dengan link "Try deleting your cookies" dan tombol Reload. Dicoba tiga varian pada 23 Nov 2026: https://studiovespertwo.example , https://studiovespertwo.example dan https://studiovespertwo.example — ketiganya berakhir di redirect loop yang sama (bare domain redirect ke www, yang loop). Tidak ada preloader, konten, gerakan, scroll, hover, atau perilaku klik yang bisa diamati. Ini misconfig redirect sisi situs, bukan bot check. | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 32, 23 Nov 2026, cloud browser Environment 2; cocok dengan temuan Fase 0 22 Nov 2026) |
| 2 | Preloader / loader | load | Tidak dapat diamati — situs tidak termuat sama sekali, jadi ada/tidaknya preloader, teks/logo/counter loader tidak bisa ditentukan. | tidak tercatat | BELUM TERAMATI — perlu observasi ulang setelah redirect loop teratasi: amati frame pertama saat load, ada/tidak preloader dan perilakunya |
| 3 | Jam live Tokyo berdetak tiap detik | waktu | Jam "東京 JST" menampilkan waktu Tokyo saat ini dan berubah tiap detik menurut text fetch atas crawl 20 Okt 2026; TIDAK bisa dikonfirmasi live karena situs tidak termuat pada 23 Nov 2026. | tidak tercatat | BELUM TERAMATI — perlu observasi ulang setelah redirect loop teratasi: konfirmasi live apakah jam berdetak tiap detik, format 12-jam/24-jam, dan posisinya |
| 4 | Fade-in baris indeks saat scroll | scroll | Klaim lama (generation prompt lama): baris indeks (ID + tanggal) memudar masuk perlahan saat scroll — tidak ada bukti live; tidak dapat diamati karena situs tidak termuat. | tidak tercatat | BELUM TERAMATI — perlu observasi ulang setelah redirect loop teratasi: amati apakah baris indeks fade-in saat masuk tampilan |
| 5 | Hover baris: highlight + thumbnail muncul | hover | Klaim lama (generation prompt lama): baris disorot dan thumbnail sketch muncul saat hover — tidak ada bukti live; tidak dapat diamati karena situs tidak termuat. | tidak tercatat | BELUM TERAMATI — perlu observasi ulang setelah redirect loop teratasi: amati hover tiap baris indeks |
| 6 | Klik baris membuka sketch lebih besar | klik | Klaim lama (generation prompt lama): klik baris indeks membuka sketch dalam tampilan lebih besar — tidak ada bukti live; tidak dapat diamati karena situs tidak termuat. | tidak tercatat | BELUM TERAMATI — perlu observasi ulang setelah redirect loop teratasi: amati klik baris indeks dan apa yang terbuka |
- Catatan revisi 23 Nov 2026: baris 2–4 lama (fade-in, hover, klik) sebelumnya berstatus TIDAK terverifikasi; direklasifikasi menjadi BELUM TERAMATI karena observasi 23 Nov 2026 tidak membantahnya — situs tidak termuat sehingga perilaku itu tidak dapat diamati, bukan terbukti tidak ada. Jam live (baris 3) sebelumnya Terverifikasi dari crawl saja; diturunkan menjadi BELUM TERAMATI karena konfirmasi live tidak mungkin dilakukan selama situs tidak termuat. Tidak ada durasi/easing/keyframe yang diukur — jangan dikarang.
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber.
- Pagination / "load more" / infinite scroll: TIDAK tercatat — daftar tampil sebagai satu daftar panjang.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: sapa → baca satu paragraf intro → scroll indeks kronologis sketch (ID 087 → ID 001) → sampai di akhir ("Ohhh that's the end 🥺" / "Just come back, I will always add more! Till then .."). Tidak ada tujuan konversi selain "come back".
- Navigasi: klik tautan nav → tujuan TIDAK TERCATAT (URL tidak diketahui) — tautan di build tidak mengarah ke mana pun (href="#") dan dicatat sebagai keterbatasan di laporan verifikasi.

## 10. RESPONSIF
- TIDAK TERVERIFIKASI. Hanya satu text fetch ukuran desktop yang dilakukan Tole; tidak ada layout mobile yang diamati. Fase 0 gagal memuat situs sama sekali.
- Build memakai fallback responsif dasar (kolom tunggal, padding mengecil di ≤480px) — layout ini ASUMSI, bukan hasil observasi (lihat laporan verifikasi).
- Risiko mobile yang dicatat Tole: daftar ID/tanggal yang panjang harus tetap bisa dipindai dalam satu kolom tanpa horizontal scrolling.

## 11. YANG TIDAK ADA
- Tidak ada hero image, tidak ada section layanan, tidak ada form kontak — "the spareness is the design" (catatan Tole).
- Tidak ada tombol CTA di halaman mana pun yang terekam.
- Tidak ada filter, pencarian, atau pengelompokan tahun untuk 87 entri indeks (menurut catatan yang ada).
- Tidak ada popup, modal, banner cookie, atau newsletter yang teramati.
- Tidak ada video, audio, peta, penampil 3D, atau embed yang teramati dalam fetch.
- Tidak ada pengalih bahasa (selain label "東京 JST") dan tidak ada toggle gelap/terang yang tercatat.
- Tidak ada kolom pencarian, keranjang, atau checkout.
- Tidak ada rute kontak di halaman selain tautan Photos/Posts/Canvas.
- Tidak ada pengantar tentang siapa Studio Vesper Two selain "Tokyo-based" (dari catatan galeri) — intro menjelaskan prosesnya, bukan orangnya.
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH thumbnail sketch per entri dengan click-to-enlarge, pengelompokan indeks per tahun dengan sticky year headings, lazy-loading thumbnail, fade-in saat scroll, dan hover-highlight pada baris. Itu rekomendasi audit/robustness format lama, BUKAN fakta situs asli — gambar, judul, dan interaksi hover/zoom TIDAK teramati di fetch. Aturan Moy melarang menambah elemen dan mengubah model interaksi: replika TIDAK menambahkan thumbnail, TIDAK mengelompokkan per tahun, TIDAK membuat click-to-enlarge, dan TIDAK menambahkan animasi fade-in/hover. Penyimpangan sadar ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- ⚠️ CRITICAL — SITUS TIDAK TERVERIFIKASI LIVE: Fase 0 (22 Nov 2026, 21:20–21:30 WIB) gagal memuat https://studiovespertwo.example dan https://studiovespertwo.example (ERR_TOO_MANY_REDIRECTS). Catatan Tole sendiri menyatakan situs ini NOT VERIFIED (fetch 22 Nov 2026 kena 429). Revisi 23 Nov 2026: redirect loop MASIH BERLANJUT — inspeksi animasi Fase 2 batch 32 (23 Nov 2026, cloud browser Environment 2) mencoba tiga varian URL (https://studiovespertwo.example , https://studiovespertwo.example , https://studiovespertwo.example) dan ketiganya berakhir di loop yang sama. SELURUH spesifikasi ini bersandar pada text fetch atas crawl 20 Oct 2026 + halaman galeri the gallery — bukan observasi live 22 Nov 2026. Replika TIDAK BISA dinyatakan final tanpa observasi live ulang setelah situs bisa dimuat lagi. Cek ulang nanti, jangan replikasi dari ingatan.
- ⚠️ CRITICAL — Gambar sketch: fetch teks tidak menampilkan gambar sketch, judul sketch, atau interaksi apa pun per entri. Situs ini adalah sketchbook — gambar hampir pasti adalah konten utamanya — tetapi TIDAK ADA satu pun gambar/judul yang terekam di sumber yang ada. Build menampilkan daftar teks ID + tanggal saja dengan penanda. Observasi ulang live diperlukan untuk mengetahui apakah tiap entri menampilkan gambar, seberapa besar, dan bagaimana layoutnya.
- ⚠️ CRITICAL — Jenis situs & peta situs: jenis "personal portfolio / sketchbook archive" dan arsitektur satu halaman HANYA menurut catatan Tole; Fase 0 tidak bisa memverifikasi keduanya. URL tujuan "The Project" / "The Sound" / "The Files" / "The Human" (dan apakah itu halaman lain atau anchor) TIDAK tercatat. Halaman-halaman itu TIDAK dibangun pada pass ini.
- Data indeks adalah snapshot crawl 20 Oct 2026, bukan live 22 Nov 2026: entri terbaru ID 087 tertanggal 2025/06/29; entri setelah tanggal itu (bila ada) tidak tercatat. Footer "© 2026" seperti tercatat di crawl.
- Duplikat ID 065 (2023/03/23 dan 2023/03/08) dan 14 lompatan urutan naik: dipertahankan persis seperti tercatat. Apakah itu cerminan situs asli atau artefak crawl TIDAK BISA dipastikan tanpa observasi live — jangan "diperbaiki" sebelum verifikasi.
- Perilaku persis jam live ("東京 JST"): hanya contoh "10:12:29 PM" yang terekam; apakah jam berdetak tiap detik, format 12-jam atau 24-jam, dan posisinya persis di halaman TIDAK terverifikasi di luar urutan section. Build memakai tick tiap detik format 12-jam sesuai contoh — pendekatan.
- Posisi dan tampilan persis tiap elemen (jarak, ukuran, alignment, apakah nav sebaris dengan greeting atau di bawahnya): TIDAK tercatat secara visual — fetch teks tidak memberi layout. Build memakai susunan greeting di atas nav, satu kolom sempit rata kiri — pendekatan.
- Lebar maksimum kolom (640px), padding, ukuran font (15px), dan garis pemisah hairline di build: pendekatan builder, BUKAN nilai teramati.
- Semua nilai hex di §3: pilihan stand-in netral builder (perkiraan visual). TIDAK ADA hex yang dipublikasikan atau teramati — jangan klaim sebagai nilai stylesheet.
- TIDAK ADA nama font yang dipublikasikan atau teramati — sans-serif sistem di build adalah pendekatan.
- Judul halaman (title tag): tidak tercatat di kedua sumber. Build memakai "The Practice — Studio Vesper Two" — pendekatan, bukan nilai teramati.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan diasumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: tidak ada indikasi; tidak teramati.
- Konten dinamis: jam live Tokyo adalah satu-satunya elemen dinamis yang terekam; nilainya di build dihitung live (Asia/Tokyo), bukan snapshot.
- Foto/gambar berhak cipta: gambar sketch tidak bisa disalin mentah dan tidak terekam — replika tidak memakai gambar apa pun, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Fakta galeri (bukan fakta situs): the gallery mempublikasikan entri ini 2025-04-01 (Lapa Inspiration #13); "Tokyo-based"; "No gallery score is published on the the gallery page." Fakta-fakta ini berasal dari halaman galeri, bukan dari situs studiovespertwo.example sendiri.
