# SPESIFIKASI REPLIKA — Studio Vesper 42 (studiovesper42.example)
# URL: https://studiovesper42.example
# JENIS SITUS: Company profile / landing page — real-estate / single office building (satu gedung kantor multi-tenant di Kade 9-wharf, Valmarin Noord)
# Tanggal observasi: 22 Nov 2026 (Fase 1 Tole: text/DOM fetch live site; Fase 0: 22 Nov 2026, 21:20–21:26 WIB, browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari observasi, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan oleh situs atau galeri — warna dan tipografi dideskripsikan,
# tidak dikarang. Nama warna Green, Yellow, Pink, Red adalah nama entrance/ruang gedung itu sendiri di situs asli.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/15-the1/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md bagian 5 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Studio Vesper 42 (ditulis "Studio Vesper 42" di galeri Lapa; logo di situs adalah mark "➊" — angka 1 dalam lingkaran)
- URL: https://studiovesper42.example
- JENIS SITUS: Company profile / landing page — real-estate / single office building. Satu gedung kantor multi-tenant, 28,800 sq.m., di Kade 9-wharf, Valmarin Noord. Bukan toko, bukan blog, bukan SaaS.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (baris 0–524 dari 1.279 baris halaman; fetch kedua untuk baris 524–1.279 ditolak 429 rate-limit, jadi footer/blok kontak bawah TIDAK terverifikasi di Fase 1); Fase 0 dari pembukaan homepage di browser (footer dan kontak teramati di Fase 0).

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Nav berupa anchor in-page: About, Building, Amenities, Access, Availability, Get in touch (mis. #about).
- Satu-satunya halaman terpisah adalah halaman legal: Privacy Policy, Cookies, Terms of use (di footer). Isi ketiga halaman legal TIDAK terobservasi — lihat section 12.
- Halaman utama untuk ditiru: homepage tunggal dengan section berurutan (lihat section 6).
- Tanpa login/paywall. Tanpa halaman di balik login.
- Sifat konten: sebagian besar konten marketing STATIS, dengan video latar hero (video player dengan kontrol pause/unmute/fullscreen; saat Fase 0 video tampak "buffering" — isi video tidak terverifikasi) dan tautan keluar "Open Map App" di section Access (peta berupa tautan keluar, BUKAN embed peta). Tanpa audio atau 3D. Bahasa: Inggris saja — tidak ada pemilih bahasa. Tema: abu terang dengan aksen merah — tidak ada toggle gelap/terang.
- Dibangun di Framer (aset builder-cdn.example teramati di live page, per catatan Tole).

## 3. PALET WARNA (perkiraan visual — BUKAN nilai dari stylesheet)
- Latar utama: abu terang / netral terang (perkiraan visual: abu muda, mendekati #e8e8e6 / #ededeb) — tema "abu terang" menurut Fase 0.
- Teks utama: tinta gelap / near-black (perkiraan visual: #1a1a1a).
- Aksen: merah (perkiraan visual: merah terang/saturasi tinggi, mendekati #e8291c / #ed1c24) — dipakai sebagai aksen, per Fase 0 "tema abu terang dengan aksen merah".
- Warna identitas gedung (empat bidang warna datar, saturasi tinggi, sebagai wayfinding — hijau, kuning, pink, merah; masing-masing adalah nama entrance/ruang):
  - The Green: hijau datar saturasi tinggi (perkiraan visual: #2fae4e / hijau terang).
  - The Yellow: kuning datar saturasi tinggi (perkiraan visual: #f5d90a / kuning terang).
  - The Pink: pink datar saturasi tinggi (perkiraan visual: #f06ba7 / pink terang).
  - The Red: merah datar saturasi tinggi (perkiraan visual: #e8291c / merah terang).
  - Semua hex di atas adalah PERKIRAAN VISUAL. Tidak ada hex yang dipublikasikan situs atau galeri; rebuild harus memakai empat bidang warna yang jelas berbeda (hijau, kuning, pink, merah), bukan kode hex brand yang dikarang.
- Fotografi full-bleed arsitektur industrial Kade 9 wharf berdampingan dengan bidang warna.

## 4. TIPOGRAFI
- Display type oversized, bold, terasa condensed — judul hero "For the one who is" dalam skala sangat besar. Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Statement lines dengan letter-spacing lebar ("V e s p e r t h a t i s m u l t i - t e n a n t …", "W h y a r e w e t h e o n e ?", "K a d e 9 - w h a r f") — ritme poster/arsitektural.
- Label kecil dan baris availability ("Available from 400 sq.m. LFA") dalam ukuran kecil dan polos.
- Berat font: display bold (teramati); body regular. Jangan menebak berat di luar yang teramati.
- Mark "➊" (angka 1 dalam lingkaran) adalah logo sekaligus perangkat grafis berulang.
- Radius sudut: tidak tercatat — tampil datar/industrial, tanpa sudut membulat yang menonjol. Bayangan: tidak tercatat. Garis pemisah: tidak tercatat rinci.

## 5. LAYOUT UMUM
- Satu halaman panjang, full-bleed untuk foto dan bidang warna; teks display oversized memenuhi lebar.
- Top strip berupa marquee berulang di paling atas.
- Section berurutan dari atas ke bawah (lihat section 6); pola CTA berulang "Are you the one?" + "Learn more" / "Contact us" setelah tiap section besar.
- Pengulangan adalah sistemnya: beberapa section/frasa muncul berulang di markup live (artefak Framer/marquee) — di replika tiap konten semantik dirender sekali, pengulangan visual marquee ditandai aria-hidden (lihat section 8).
- Jarak antar-section: lega, ritme poster. Lebar maksimum / padding sisi persis: tidak tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage tunggal (atas ke bawah) — urutan mengikuti nav anchor Fase 0 (About, Building, Amenities, Access, Availability, Get in touch) dan urutan section yang diinstruksikan untuk pass ini:
1. Top strip (marquee): "Adress, Primo Real Estate" berulang
2. Header / navigasi (anchor in-page)
3. Hero — "For the one who is [kata berputar]" + subhead + "Are you the one?" + "Learn more"
4. About — "One of a kind": "The ➊ is a multi-tenant 28,800 sq.m. office building…" + paragraf lengkap + "Are you the one?" / "Contact us"
5. "Why are we the one?" — empat alasan
6. Building — empat ruang berkode warna (The Green / The Yellow / The Pink / The Red) dengan garis availability
7. Amenities — daftar amenitas + neighbourhood (marker ➊)
8. Access — "At the heart of the thriving Kade 9-wharf" + tautan "Open Map App"
9. Availability — empat entrance dengan status ketersediaan
10. Get in touch — "Are you the one?" + kontak (PRIMO Real Estate, Lowland Real Estate, alamat)
11. Footer — kolom Adress / PRIMO Real Estate / Lowland Real Estate / Legal + paragraf Disclaimer
- CATATAN SINTESIS: urutan relatif "Why are we the one?" vs Building vs Amenities vs neighbourhood TIDAK terverifikasi penuh — catatan Tole menempatkan colour spaces sebelum story dan neighbourhood sebelum amenities, sementara nav Fase 0 menempatkan About → Building → Amenities → Access → Availability → Get in touch. Urutan di atas mengikuti nav Fase 0 (observasi browser live, paling baru) dan dicatat di section 12.

## 7. PER SECTION
### 7.1 Top strip (marquee)
- Teks berulang (verbatim, ejaan ASLI — "Adress" tanpa 'd', JANGAN diperbaiki): "Adress, Primo Real Estate, Adress, Primo Real Estate, Adress, Primo Real Estate".
- Berupa strip atas yang berulang/scroll (marquee).

### 7.2 Header / navigasi
- Nav berupa anchor in-page (verbatim, urutan seperti Fase 0): About, Building, Amenities, Access, Availability, Get in touch.
- Logo: mark "➊". Posisi dan bentuk header persis (fixed? menyusut saat scroll?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang, tombol CTA terpisah di header (tidak tercatat).

### 7.3 Hero
- Video latar: video player dengan kontrol pause/unmute/fullscreen. Saat Fase 0 video tampak "buffering" — ISI VIDEO TIDAK TERVERIFIKASI. Di replika diganti penanda placeholder, jangan karang isi video.
- H1 (verbatim): "For the one who is" diikuti kata berputar:
  - "Creative", "Social", "Sportive", "Colorful", "Efficient", "Attractive", "Original", "Sustainable", "Driven"
  - (Per catatan Tole, "Active" dan "Starting" muncul di rotasi berikutnya — keduanya ikut dimasukkan dalam rotasi replika, lihat section 12.)
- Subhead (verbatim): "Office space at Kade 9-wharf" — "Where industrial heritage seamlessly blends with modern architecture."
- Di bawah hero: "Are you the one?" dan tombol/tautan "Learn more".
- TIDAK ADA tombol lain di hero yang tercatat.

### 7.4 About — "One of a kind"
- Heading statement (verbatim): "The ➊ is a multi-tenant 28,800 sq.m. office building located at the Kade 9 in Valmarin Noord"
- Paragraf lengkap (verbatim, JANGAN perbaiki typo "thats" dan "quests" — lihat catatan di bawah):
  "Studio Vesper 42 thats multi-tenant. A 28,800 sq.m. office building located at the Kade 9 wharf in Valmarin North. Studio Vesper 42 that stands out with its robust, massive and tough look, complementing the architectural lines of the adjacent Craneway and the industrial character of Kade 9 wharf. Studio Vesper 42 at Valmarin's most diverse creative hub, already housing iconic (Dutch) companies such as HUMA, VTM, Paravista, Denfield, and Pernet Rocard. We are attractive, colorful, sustainable and we have lots of space."
- Di bawah section: "Are you the one?" dan "Contact us".
- CATATAN ATURAN MOY: teks di atas disalin verbatim dari catatan Tole — "Studio Vesper 42 thats multi-tenant" (tanpa apostrof) dan "your quests" (di section 7.5) adalah ejaan ASLI situs dan TIDAK diperbaiki di replika. Generation prompt lama Tole merekomendasikan memperbaikinya — instruksi itu DITOLAK oleh aturan Moy (lihat laporan verifikasi).

### 7.5 "Why are we the one?"
- Judul section (verbatim): "Why are we the one?"
- Empat alasan, masing-masing judul + paragraf (verbatim):
  1. "We are attractive" — "Studio Vesper 42 with an attractive atmosphere and amazing views, inviting you to step into the office. In addition, we strive to build a strong sense of community that seamlessly fits the vibrant culture of the Kade 9 wharf."
  2. "We are colorful" — "At the ➊ you will have your very own recognizable entrance. By using different colors for different entrances, your company will stand out. By following the colors, you and your quests will arrive at your destination quickly and easily." ("quests" adalah ejaan asli — JANGAN jadi "guests".)
  3. "We are sustainable" — "Studio Vesper 42 that's ready for the future. Highly energy efficient (class A), our flexible office spaces accommodate the diverse needs of all tenants. On top of that, we offer plenty of sustainable solutions for car & bike parking."
  4. "We have a lot of space" — "With mighty office floors nearing 2,465 sq.m, we create an attractive office for both creative and corporate tenants. In addition, we offer excellent underground parking."

### 7.6 Building — empat ruang berkode warna
- Pola tiap kartu: bidang warna datar + nama ruang + gambar + garis availability.
- Empat ruang (verbatim, status mengikuti FASE 0 — lihat konflik di section 12):
  - "The Green — Available from 400 sq.m. LFA"
  - "The Yellow — Available from 207 sq.m. LFA"
  - "The Pink — Not Available"
  - "The Red — Not Available"
- Gambar tiap ruang: foto interior/ruang kantor (berhak cipta) — di replika diganti bidang warna + gradien stand-in, dicatat di laporan verifikasi.
- Setelah section ini: "Are you the one?" (pola CTA berulang, per catatan Tole).

### 7.7 Amenities
- Daftar amenitas sebagai pasangan gambar-caption dengan marker ➊ (verbatim):
  - "➊ Entrance hall"
  - "➊ Gym"
  - "➊ Restaurant Kadeklub"
  - "➊ Lunch facilities"
  - "➊ Boardroom"
- Foto tiap amenitas: berhak cipta — di replika diganti stand-in, dicatat di laporan verifikasi.
- Neighbourhood (marker ➊, verbatim):
  - "➊ Kade 9-werf"
  - "➊ Craneway"
  - "➊ Street Gallery"
  - "➊ Lotte's"
- Pemetaan neighbourhood ke section Amenities vs section sendiri TIDAK terverifikasi — lihat section 12.

### 7.8 Access
- Location statement (verbatim, terverifikasi di baris 513 catatan Tole): "At the heart of the thriving Kade 9-wharf"
- Tautan keluar (verbatim): "Open Map App" — tautan keluar, BUKAN peta embed. Di replika dibangun sebagai tautan (href ke Map App untuk studiovesper42.example — URL persis tautan asli tidak tercatat; lihat section 12).
- Detail akses lain (transportasi, jarak, rute): TIDAK tercatat — jangan dikarang.

### 7.9 Availability
- Empat entrance dengan status (verbatim, mengikuti Fase 0):
  - "The Green — Available from 400 sq.m. LFA"
  - "The Pink — Not Available"
  - "The Yellow — Available from 207 sq.m. LFA"
  - "The Red — Not Available"
- Urutan penulisan di section ini mengikuti urutan Fase 0 (Green, Pink, Yellow, Red). Tidak ada filter availability, tidak ada form enquiry yang terverifikasi.

### 7.10 Get in touch
- "Are you the one?" + "Contact us" (pola CTA berulang).
- Kontak (verbatim, dari Fase 0):
  - Alamat: "mt. Examplestraat 38-40, 0000 XX Valmarin"
  - PRIMO Real Estate: "hello@studiovesper42.example", "+31 (0)6 0000 0001"
  - Lowland Real Estate: "hello@studiovesper42.example", "+31 (0)6 0000 0002"
- KONFLIK EMAIL (lihat section 12): footer menampilkan "hello@studiovesper42.example" di satu tempat dan "hello@studiovesper42.example" di section kontak. Keduanya dibangun di tempatnya masing-masing; jangan pilih satu diam-diam.

### 7.11 Footer
- Kolom (verbatim, dari Fase 0):
  - "Adress" (ejaan asli — JANGAN diperbaiki): "mt. Examplestraat 38-40, 0000 XX Valmarin"
  - "PRIMO Real Estate": "hello@studiovesper42.example" (di footer — lihat konflik §12), "+31 (0)6 0000 0001"
  - "Lowland Real Estate": "hello@studiovesper42.example", "+31 (0)6 0000 0002"
  - "Legal": "Privacy Policy", "Cookies", "Terms of use" (tautan ke halaman legal terpisah; isi TIDAK terobservasi — dibangun sebagai halaman kerangka dengan penanda)
- Paragraf "Disclaimer": ada di footer menurut Fase 0, tetapi TEKSNYA TIDAK TERCATAT di kedua sumber — di replika hanya heading "Disclaimer" + penanda, JANGAN karang isinya.
- Baris copyright / tahun: tidak tercatat — lihat section 12.
- Tanpa testimonial/quote di situs ini (terkonfirmasi Fase 0).

## 8. KOMPONEN & INTERAKSI
- Hero rotating word: kata berganti (Creative / Social / Sportive / Colorful / Efficient / Attractive / Original / Sustainable / Driven, lalu Active / Starting) — animasi transien; di replika dibangun sebagai rotasi sederhana (fade/slide) dengan kata-kata itu; JANGAN bekukan satu kata sebagai H1 tetap tanpa catatan.
- Top strip marquee: teks "Adress, Primo Real Estate" berulang dan bergulir; duplikat visual ditandai aria-hidden agar screen reader mendengar sekali.
- Colour-space cards: kartu dengan bidang warna + gambar + garis availability; reveal saat scroll (perilaku hover persis TIDAK tercatat — jangan klaim perilaku hover yang tidak teramati).
- Mark "➊": logo dan bullet/marker berulang untuk neighbourhood dan amenity.
- Pola CTA berulang: "Are you the one?" + "Learn more" / "Contact us" setelah tiap section besar.
- Video player hero: kontrol pause/unmute/fullscreen teramati di Fase 0; isi video tidak terverifikasi (buffering) — replika memakai placeholder dengan kontrol non-fungsional yang ditandai, bukan video palsu.
- "Open Map App": tautan keluar, bukan embed.
- State komponen: empty/loading/error/hover/active — TIDAK tercatat rinci di kedua sumber. Tidak ada accordion, carousel yang diklik, filter/sort, pagination, atau load more yang terverifikasi. Tidak ada form enquiry yang terverifikasi.
- Pengulangan section di markup live (artefak Framer/marquee): karakteristik rendering, bukan pilihan desain — replika merender tiap konten semantik sekali.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Kata hero berputar (Creative / Social / Sportive / Colorful / Efficient / Attractive / Original / Sustainable / Driven, lalu Active / Starting) | auto | Kata di H1 berganti antar rest 5 detik: "Social" → "Creative" → "Sustainable" teramati; jangan bekukan satu kata sebagai H1 tetap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi live 23 Nov 2026, batch 33) |
| 2 | Top strip marquee bergulir | auto | Teks "Adress, Primo Real Estate" berulang dan bergulir | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Video latar hero terputar | auto | Video TIDAK PERNAH main: di setiap tampilan selama ~10 detik tertulis "buffering", total waktu scrubber "0:00", kontrol "Unmute" dan "Fullscreen" [disabled] — elemen video ada, tetapi tidak memutar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: live 23 Nov 2026, batch 33 — klaim video terputar dibantah; video tetap "buffering" di "0:00") |
| 4 | "Why are we the one?" — sekuens panel warna full-screen pinned, terikat scroll | scroll | Satu klaim per langkah scroll: merah "We are attractive", lalu kuning "We are colorful" (strip panel merah terlihat di tepi kiri selama transisi); panel merah tidak auto-advance selama rest 4 detik | tidak tercatat | Terverifikasi (sumber: live 23 Nov 2026, batch 33) |
| 5 | Logo "Studio Vesper 42" dan hamburger tetap pinned di atas saat scroll | scroll | Logo dan hamburger lingkaran hitam tetap terlihat di atas saat scroll | tidak tercatat | Terverifikasi (sumber: live 23 Nov 2026, batch 33) |
| 6 | Hamburger membuka menu gelap full-screen | klik | Menu gelap full-screen dengan link besar "About", "Building", "Amenities", "Access", "Availability", "Get in touch", alamat "mt. Examplestraat 38-40", "0000 XX Valmarin", dan kontak; hamburger menjadi "×" penutup | tidak tercatat | Terverifikasi (sumber: live 23 Nov 2026, batch 33) |
| 7 | Klik "About" menutup menu + anchor-navigasi ke #about | klik | Menu tertutup dan halaman anchor-navigasi ke https://studiovesper42.example section "One of a kind" | tidak tercatat | Terverifikasi (sumber: live 23 Nov 2026, batch 33) |
| 8 | Hero load-in: headline muncul, foto bangunan termuat | load | Tampilan pertama abu/kosong hanya dengan "Studio Vesper 42" dan hamburger; headline hero "For the one who is Social" muncul dalam 5 detik; empat foto bangunan colour-block butuh sekitar 10 detik untuk termuat; tidak ada preloader text atau counter | tidak tercatat | Terverifikasi (sumber: live 23 Nov 2026, batch 33) |
| 9 | Colour-space cards reveal + colour field sweep saat scroll | scroll | Kartu ruang muncul saat scroll dengan bidang warna menyapu masuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Mark "➊" dan heading section fade-up saat scroll | scroll | Mark "➊" dan heading section memudar naik saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Hover kartu ruang: bidang warna menguat + garis availability tampil | hover | Bidang warna kartu menguat dan garis availability tampil saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: live 23 Nov 2026, batch 33 — hover link bangunan "The Green": tidak ada perubahan terlihat; klaim lama dari catatan Tole / generation prompt lama) |
| 12 | Klik link menu lain (Building, Amenities, Access, Availability, Get in touch) | klik | Navigasi/animasi saat link menu lain diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: link menu lain belum diklik di observasi 23 Nov 2026 |
| 13 | Unmute/play video hero | klik | Perilaku unmute/play video hero | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: unmute/play tidak diklik (aturan tanpa audio); video tetap "buffering" di "0:00" |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi anchor in-page (klik menu → scroll ke section); klik "Learn more" / "Contact us" → section kontak; klik "Open Map App" → keluar ke Map App; klik tautan Legal → halaman legal terpisah.
- Tidak ada transaksi; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Risiko responsif utama (per catatan Tole): display type oversized dan baris letter-spacing lebar — belum teramati di lebar kecil.

## 11. YANG TIDAK ADA
- Tidak ada harga sewa, tidak ada denah lantai (floor plan), tidak ada filter availability, tidak ada form enquiry (di bagian yang terverifikasi).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada popup, modal, banner cookie, atau newsletter signup yang teramati.
- Tidak ada kolom pencarian, keranjang, atau checkout.
- Tidak ada testimonial/quote.
- Tidak ada peta embed — hanya tautan "Open Map App".
- Tidak ada login/paywall.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "IMPROVEMENT RECOMMENDATIONS" di generation prompt-nya) merekomendasikan MEMPERBAIKI typo (Adress → Address, quests → guests, thats → that's), MENAMBAH aksi per-space ("Check availability", "Join the waiting list"), form enquiry, dan facts strip — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK memperbaiki typo dan TIDAK menambahkan aksi/form/facts strip. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK THE RED: catatan Tole (text fetch live) menulis "The Red — Available from 400 sq.m. LFA"; Fase 0 (browser live, 22 Nov 21:20–21:26 WIB) menulis "The Red — Not Available". Build mengikuti FASE 0 (observasi browser live, paling baru). Kemungkinan status berubah antar fetch atau salah satu sumber salah baca; perlu cek ulang live.
- KONFLIK EMAIL: footer menampilkan "hello@studiovesper42.example" di satu tempat dan "hello@studiovesper42.example" di section kontak (catatan tugas + Fase 0). Fase 0 sendiri mencantumkan "hello@studiovesper42.example" di bawah kolom footer "PRIMO Real Estate". Keduanya dibangun di tempatnya masing-masing (footer: hello@studiovesper42.example; Get in touch: hello@studiovesper42.example) dan dicatat di sini; mana yang benar di tiap tempat perlu cek ulang live.
- KONFLIK / KETIDAKPASTIAN URUTAN SECTION: urutan Tole (hero → colour spaces → story → four reasons → neighbourhood → amenities → location statement) vs urutan nav Fase 0 (About → Building → Amenities → Access → Availability → Get in touch). Urutan di section 6 mengikuti nav Fase 0; penempatan "Why are we the one?" setelah About, dan neighbourhood di dalam Amenities, adalah sintesis — bukan hasil observasi langsung.
- Kata rotasi hero "Active" dan "Starting": muncul di rotasi berikutnya menurut catatan Tole (text fetch), tidak tercantum di daftar 9 kata Fase 0. Keduanya dimasukkan dalam rotasi replika dengan catatan ini.
- Isi video latar hero: tidak terverifikasi (buffering saat Fase 0). Replika memakai placeholder bertanda.
- KONTRADIKSI VIDEO HERO (observasi live 23 Nov 2026, batch 33): elemen video hero ADA (dengan kontrol Unmute/Fullscreen) tetapi tetap "buffering" di "0:00" dengan kedua kontrol disabled — video TIDAK PERNAH main selama ~10 detik observasi, meski presentasi situs dipimpin video. Ini BUKAN "tidak ada video": elemen video ada, tetapi tidak memutar. Replika memakai placeholder bertanda.
- Isi ketiga halaman legal (Privacy Policy, Cookies, Terms of use): TIDAK terobservasi. Dibangun sebagai halaman kerangka dengan penanda; isinya JANGAN dikarang.
- Teks paragraf "Disclaimer" di footer: ada menurut Fase 0, teksnya TIDAK tercatat. Replika hanya menampilkan heading + penanda.
- Baris copyright / tahun footer: tidak tercatat di kedua sumber.
- URL persis tautan "Open Map App": tidak tercatat (hanya labelnya). Replika menautkan ke pencarian Map App untuk alamat gedung; itu pendekatan, bukan URL terverifikasi.
- Perilaku header saat scroll (fixed? menyusut? hilang?): tidak tercatat.
- Perilaku hover kartu ruang dan animasi reveal saat scroll: tidak tercatat rinci.
- Lebar maksimum, padding sisi, dan jarak antar-section persis: tidak tercatat.
- Judul halaman (title tag): tidak tercatat.
- Foto/gambar berhak cipta (foto wharf, interior ruang, amenitas): tidak bisa disalin mentah — replika memakai bidang warna/gradien stand-in; dicatat sebagai perbedaan di laporan verifikasi.
- Footer/blok kontak bawah (baris 524–1.279): tidak terverifikasi di Fase 1 Tole (fetch kedua 429) — detail footer di spesifikasi ini berasal dari Fase 0 (browser), bukan dari text fetch.
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: status availability adalah snapshot observasi 22 Nov 2026, bukan live.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
