# Spesifikasi Replika 1:1 — Julian Weber

- **URL:** https://julianweber.example
- **JENIS SITUS:** Portfolio (freelance designer & art director)
- **Tanggal observasi:** 27 Nov 2026, Env 1 07:44–07:57 +03 (live browser, reload 2×) dan Env 2 08:00–08:10 +03 (observasi ulang, 3 load)
- **Sumber:** laporan inspeksi DPS batch 01 (laporan-inspeksi-batch-01-dps.md) — bagian No. 205 Env 1 dan Env 2
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Julian Weber
- URL: https://julianweber.example
- Jenis situs: Portfolio (freelance designer & art director)
- Tanggal observasi: 27 Nov 2026
- Judul tab homepage: tidak tercatat di laporan
- Judul tab Profile: "Julian Weber — Freelance designer & art director"

## 2. PETA SITUS

- Banyak halaman (perilaku single-page app).
- Halaman utama: homepage (https://julianweber.example)
- Halaman kedua: Profile (https://julianweber.example) — dicapai dengan klik "Profile" di header; terbuka tanpa loader (instan, setelah jeda singkat saat klik). Konten Profile juga tetap ada di struktur halaman homepage (situs berperilaku sebagai single-page app; klik logo "Julian Weber" mengembalikan URL ke https://julianweber.example).
- Mode Space Opera: bukan halaman terpisah — skin ulang homepage yang sama (teks kuning di starfield hitam, kursor light-blade biru), dicapai dengan klik tombol "Space Opera" yang memicu reload halaman penuh; klik "Normal" memuat ulang ke tampilan normal.
- Kontradiksi: baris "Available September 2026" ada di header mode Normal, tapi hilang sepenuhnya di mode Space Opera (hanya "Services" dan "Recognition" yang tersisa); dicatat apa adanya di kedua sisi.
- Tujuan tautan footer ("Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter", "Course") dan tombol "Email me": BELUM TERAMATI (tidak diklik).
- Tujuan klik pada tile proyek: BELUM TERAMATI (tile adalah artikel yang bisa diklik JavaScript, bukan link; klik di Env 1 terblokir loader, di Env 2 tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Seluruh situs: background hitam, teks putih.
- Loader: hitam solid dengan "0%" putih kecil di tengah (load Space Opera: "0%" kuning).
- Tile proyek: foto berwarna penuh dan screenshot website di atas dasar hitam.
- Mode Space Opera: teks kuning di starfield hitam (titik-titik putih/bintang tersebar di background); kursor light-blade biru menyala.
- Tidak ada warna lain di homepage itu sendiri.

## 4. TIPOGRAFI

(described, no font names published)

- Typeface sans-serif polos besar tanpa hiasan; heading dan body text keluarga yang sama dengan ukuran berbeda, spasi lega.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header: bar atas, teks putih di hitam — kiri "Julian Weber", "Available September 2026", "Services" + daftarnya, "Recognition" + daftarnya; kanan atas link "Profile" dan tombol "Email me".
- Di bawah header ada area hitam kosong besar, lalu grid proyek.
- Grid proyek: 19 proyek, tiap proyek adalah baris tile gambar, tiap tile bernomor (1, 2, 3, 4, 5, 6).
- Kontrol kiri bawah: "Grid" / "Gallery" (link).
- Kontrol kanan bawah: "Normal" / "Space Opera" (tombol).
- Footer: "©2026", "Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter" (tombol), "Course".
- Tidak ada headline hero atau paragraf intro di homepage — informasi header adalah satu-satunya teks pengantar; halaman langsung dari header ke grid proyek.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://julianweber.example)
1. Header
2. Area hitam kosong besar
3. Grid proyek — 19 proyek, masing-masing baris tile gambar bernomor
4. Footer

### Halaman Profile (https://julianweber.example)
1. Header (link "Profile" ditandai sebagai halaman saat ini)
2. Intro — "Hello, My name is Julian. ..."
3. Newsletter — "Newsletter", "Every two weeks I share ...", "Join 2,500+ readers.", "A newsletter for designers who want to work with better clients, create better work, and built the live they dream of."
4. "Past Issues" — daftar 10 judul artikel
5. Course — "Course", "I created a course to help designers land clients, work smarter and live better."
6. Footer — "©2026", "Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter", "Course"

### Mode Space Opera (skin homepage yang sama)
1. Starfield hitam (tanpa teks atau kontrol) → setelah scroll sekali, teks kuning "Click to enter" muncul di tengah
2. Klik "Click to enter" → grid proyek yang sama dengan skin Space Opera (teks kuning, starfield, kursor light-blade biru)

## 7. PER SECTION

### 7.1 Header (homepage)
- "Julian Weber"
- "Available September 2026"
- "Services" — "Information Architecture", "Web Design & Art Direction", "Interaction design"
- "Recognition" — "Site of the Day (15x)", "Gallery Pick of the Day (13x)", "Independent of the year Nominee (4x)", "Site of the Year Nominee (3x)", "Web Honours (3x)", "Digital Laurels (2x)", "Site Showcase feature (6x)"
- "Profile" (link, kanan atas), "Email me" (tombol, kanan atas)
- Di mode Space Opera, baris "Available September 2026" hilang dari header (hanya "Services" dan "Recognition" yang tersisa).

### 7.2 Grid proyek (homepage)
- 19 proyek, berurutan, verbatim:
  1. Studio Nadi
  2. The Lookback
  3. DoMore
  4. Rae®
  5. 40 Harbor Row
  6. Reid Marlow®
  7. Vesko™
  8. Ingraham
  9. Costa
  10. Sunny Belle
  11. 88 Park Crescent
  12. Better Now®
  13. Maxim®
  14. Energy Park
  15. Flow
  16. Fantasy
  17. Arkhaven
  18. Hush Earplugs
  19. Maxim XX
- Tiap proyek adalah baris tile gambar, tiap tile bernomor (1, 2, 3, 4, 5, 6).
- Teks yang terlihat di dalam tile proyek (verbatim):
  - Tile Studio Nadi — "FORM FOLLOWS FEELING"
  - Tile 2 — "THE PARTICULARS OF EACH PROJECT ARE WHAT COMBINE TO MAKE AN ORIGINAL, MEMORABLE CONCEPT."
  - Tile 3 — "PARTNERS IN CREATION"
  - Tile 4 — "RECENT PROJECTS"
  - Tile The Lookback — "(BN®S) TLB/2026" dan "Better Now® THE LOOKBACK (BN®S/2026)"
- Detail gambar tile selain teks di atas: tidak tercatat rinci di laporan.

### 7.3 Kontrol bawah (homepage)
- Kiri bawah: "Grid" / "Gallery" (link).
- Kanan bawah: "Normal" / "Space Opera" (tombol).

### 7.4 Footer (homepage dan Profile)
- "©2026", "Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter" (tombol), "Course".

### 7.5 Loader
- Env 1: layar penuh hitam dengan "0%" putih kecil di tengah, tidak berubah setelah 10 detik dan setelah 15 detik lagi (total 25 detik) di load 1; load 2 (reload, menunggu 20 detik lagi) sama — persentase tidak pernah bergerak. Di struktur halaman di balik loader, 11 gambar pada satu titik dilaporkan gagal dimuat/decode, dan 8 video dilaporkan "Unable to play media."
- Env 2: loader bergerak, tapi sangat lambat.
  - Load 1 (awal, ~08:01): "0%" putih kecil di tengah. Setelah 45 dtk: "36%". Setelah ~105 dtk: "95%" (di checkpoint ini browser melaporkan 11 gambar ter-decode dan halaman mencantumkan 8 video "Unable to play media"). Setelah ~135 dtk: "99%". Pada ~150 dtk loader menunjukkan "100%" dan homepage fade in.
  - Load 2 (klik "Space Opera" ~08:05): reload penuh, loader mulai lagi dari "0%", kali ini kuning bukan putih. Setelah 45 dtk: baru "8%". Setelah ~105 dtk loader selesai dan halaman menjadi starfield hitam tanpa teks atau kontrol (0 elemen interaktif terdeteksi). Setelah scroll sekali, teks kuning "Click to enter" muncul di tengah. Klik itu masuk ke skin Space Opera.
  - Load 3 (klik "Normal" ~08:08): reload penuh lagi dari "0%" (putih), tapi homepage sudah terlihat saat dicek 45 dtk kemudian — jauh lebih cepat, tampaknya karena cache.

### 7.6 Mode Space Opera
- Seluruh situs berubah ke teks kuning di starfield hitam (titik-titik putih/bintang tersebar di background).
- Pointer mouse diganti light-blade biru yang mengikuti kursor (bilah diagonal, menyala).
- Tidak ada teks opening-crawl yang terlihat — modenya adalah grid proyek yang sama dengan skin berbeda, bukan crawl berjalan.
- "Click to enter" muncul hanya setelah scroll sekali di starfield.
- Baris "Available September 2026" tidak ada di header mode ini.

### 7.7 Halaman Profile
- Judul tab: "Julian Weber — Freelance designer & art director". URL: https://julianweber.example
- Verbatim:
  - "Hello, My name is Julian. I am a freelance designer & art director from Rotterdam, Netherlands. I have been in the industry for 15+ years and have worked with over 200 brands and agencies, designing websites for over 150 sites and collaborating with numerous developers, project managers, strategists, copywriters, and brands."
  - "I specialize in creating clean, usable interfaces that are both functional and beautiful. I combine strategy and structure with striking visuals and intuitive interactions, guiding visitors toward action."
  - "I believe that the way a website looks and feels matters as much as its content. A great design should be effortless to use and have a clear purpose, making it easy for visitors to find what they need."
  - "When I am not at my desk, I love to go on a run, hang out with my family, try a new restaurant, listen to a podcast, or search for that one record that completes my vinyl collection. I live in Rotterdam, Netherlands with my wife and two kids, and my office is just around the corner."
- Section Newsletter: "Newsletter" — "Every two weeks I share design-related tips and insights, along with the books I'm reading, the podcasts I'm listening to, and the restaurants I'm trying. Join 2,500+ readers." — dan, verbatim termasuk typo, "A newsletter for designers who want to work with better clients, create better work, and built the live they dream of." ("live" seperti ditampilkan; kemungkinan "life" yang dimaksud.)
- "Past Issues" — 10 judul, verbatim:
  - "A Designer’s Brain, a Better Eye, and a 2025 Wrapped."
  - "How I built my website? The Process, The Decisions, The Challenges"
  - "How I Built my Website? The Process, The Decisions, The Challenges" (judul yang sama muncul dua kali, sekali "built" huruf kecil dan sekali "Built" huruf besar)
  - "The Most Used Design Plugins in My Workflow"
  - "How to present your work with confidence"
  - "What if your portfolio website was a shop?"
  - "How to turn visitors into clients"
  - "How to find a client in 5 steps"
  - "How to price your design work"
  - "How to talk about your price with confidence"
- Section Course: "Course" — "I created a course to help designers land clients, work smarter and live better."
- Gambar poster (Ingraham) miring dan kemiringan/posisinya berubah dengan scroll (efek parallax/rotasi).
- Footer di Profile: "©2026", "Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter", "Course". Link "Profile" ditandai sebagai halaman saat ini.

## 8. KOMPONEN & INTERAKSI

- Loader: counter persentase 0% → 100% (Env 1 mentok di "0%" lebih dari 45 detik di dua load; Env 2 bergerak sangat lambat, load 1 selesai ~150 detik).
- Reveal homepage setelah loader: grid dan header fade/slide masuk.
- Scroll reveal: tile proyek muncul (fade-in) saat masuk viewport, saat scroll ke bawah dan ke atas lagi. Tidak ada reveal staggered per huruf/kata.
- Hover (diuji 2× pada tile "Studio Nadi"): tidak ada perubahan jelas di screenshot — tile yang di-hover tetap sama; tile lain tampak sedikit meredup, tapi tidak bisa dikonfirmasi sebagai efek hover bukan state statis. Tidak ada preview ikut kursor atau zoom di mode Normal.
- Toggle "Space Opera" / "Normal": masing-masing memicu reload halaman penuh dengan loader; transisinya adalah reload itu sendiri, bukan animasi dalam halaman.
- Mode Space Opera: pointer mouse diganti light-blade biru yang mengikuti kursor; semua teks jadi kuning di atas starfield. "Click to enter" muncul hanya setelah scroll sekali. Tidak ada opening-crawl.
- Toggle "Gallery": klik tidak menghasilkan perubahan layout yang terlihat di screenshot (grid tile tampak sama). Tidak ada animasi teramati.
- Halaman Profile: gambar poster (Ingraham) miring dan kemiringan/posisinya berubah dengan scroll (efek parallax/rotasi).
- Page source (nilai CSS/JS) tidak bisa diperiksa — browser menolak alamat view-source — jadi tidak ada durasi animasi yang bisa diambil dari kode, kecuali timing loader yang diukur jam.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Counter persentase preloader (0% → 100%) | Load — awal halaman | Terverifikasi | terukur jam: 36% ~45 dtk, 95% ~105 dtk, 99% ~135 dtk, 100% ~150 dtk |
| 2 | Reveal homepage (grid + header fade/slide masuk) | Load — homepage | Terverifikasi | tidak tercatat |
| 3 | Tile proyek fade-in saat masuk viewport | Scroll — grid proyek | Terverifikasi | tidak tercatat |
| 4 | Lightsaber biru mengikuti kursor | Gerakan kursor — mode Space Opera | Terverifikasi | tidak tercatat |
| 5 | Poster Profile (Ingraham) miring/bergeser ikut scroll (parallax/rotasi) | Scroll — halaman Profile | Terverifikasi | tidak tercatat |
| 6 | Hover tile proyek (Studio Nadi, diuji 2×) | Hover — grid proyek | BELUM TERAMATI | tidak tercatat |
| 7 | Toggle "Gallery" | Klik "Gallery" — homepage | BELUM TERAMATI | tidak tercatat |
| 8 | Toggle "Space Opera" / "Normal" | Klik — kontrol kanan bawah | BELUM TERAMATI | tidak tercatat |
| 9 | "Click to enter" muncul setelah scroll (mode Space Opera) | Scroll — starfield | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load halaman → loader hitam "0%" putih kecil di tengah; Env 2: counter naik perlahan (36% ~45 dtk, 95% ~105 dtk, 99% ~135 dtk, 100% ~150 dtk) → homepage fade/slide masuk. Env 1: loader mentok di "0%" lebih dari 45 detik di dua load.
2. Scroll → tile proyek fade-in saat masuk viewport (naik-turun sama).
3. Klik "Space Opera" → reload penuh, loader kuning dari "0%" (~105–125 dtk) → starfield hitam tanpa teks/kontrol → scroll sekali → "Click to enter" (kuning) muncul di tengah → klik → grid proyek dengan skin Space Opera (teks kuning, starfield, kursor light-blade biru).
4. Klik "Normal" → reload penuh, loader putih "0%" → homepage terlihat (lebih cepat, ~45 dtk, tampaknya karena cache).
5. Klik "Profile" → URL berubah ke /profile setelah jeda (tanpa loader) → halaman Profile.
6. Klik logo "Julian Weber" → URL kembali ke https://julianweber.example (homepage).
7. Klik "Gallery" → tidak ada perubahan layout yang terlihat.
8. Alur "Email me", tautan footer, dan klik tile proyek: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada headline hero atau paragraf intro di homepage.
- Tidak ada banner cookie di halaman yang dikunjungi.
- Tidak ada teks opening-crawl di mode Space Opera.
- Tidak ada spinner / teks loader selain counter persentase.

## 12. YANG BELUM PASTI

- Hover tile proyek: BELUM TERAMATI (diuji 2× pada "Studio Nadi", tidak ada perubahan terkonfirmasi; tile lain tampak sedikit meredup tapi tidak bisa dikonfirmasi sebagai efek hover).
- Toggle "Gallery": BELUM TERAMATI (klik tidak menghasilkan perubahan layout yang terlihat).
- Toggle "Space Opera" / "Normal" sebagai animasi: BELUM TERAMATI (transisinya adalah reload halaman penuh, bukan animasi dalam halaman).
- "Click to enter" muncul setelah scroll: BELUM TERAMATI sebagai gerakan (muncul setelah scroll sekali; efek gerakannya tidak teramati).
- Tujuan tautan footer ("Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter", "Course") dan tombol "Email me": BELUM TERAMATI (tidak diklik).
- Tujuan klik pada tile proyek: BELUM TERAMATI (tile adalah artikel yang bisa diklik JavaScript, bukan link).
- Detail gambar tile proyek selain teks yang terlihat di dalamnya: tidak tercatat rinci di laporan.
- Durasi fade-out loader sendiri: tidak tercatat (hanya checkpoint counter yang terukur jam).
- Durasi / easing semua animasi lain: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Env 1: struktur halaman berisi homepage lengkap — 19 proyek, services, recognition, dan footer — sementara layar yang terlihat hanya menampilkan loader hitam di "0%", yakni situs mengklaim (lewat counternya) tidak ada yang termuat, sementara kontennya sudah ada di balik loader.
  - "Available September 2026" masih ditampilkan di header, padahal tanggal observasi 27 November 2026 — September 2026 sudah lewat, tapi tetap disajikan sebagai tanggal ketersediaan.
  - Di mode Space Opera baris "Available September 2026" hilang dari header sepenuhnya, sementara di mode Normal ada.
  - Daftar Recognition berkata "Independent of the year Nominee (4x)" — verbatim, dengan "of the year" huruf kecil — sementara entri tetangga memakai title case ("Site of the Year Nominee (3x)").
  - Baris newsletter berbunyi "built the live they dream of" (typo untuk "life"), sementara baris course di sebelahnya berbunyi "live better" — kata yang sama dipakai dengan benar di sana.
  - Daftar "Past Issues" berisi artikel yang sama dua kali dengan kapitalisasi berbeda: "How I built my website? The Process, The Decisions, The Challenges" dan "How I Built my Website? The Process, The Decisions, The Challenges".
  - Selama loading, 8 video dicantumkan "Unable to play media" dan gambar dilaporkan tidak tersedia di satu checkpoint, namun setelah loader selesai tile proyek menampilkan gambarnya dengan normal.
  - Footer berkata "©2026" di kedua halaman, sementara header masih mengiklankan ketersediaan September 2026.
  - Env 1: tile proyek diberi heading tidak konsisten, mis. "Studio Nadi 1", lalu tile yang diberi heading hanya "2", "3", "4" — penomoran adalah bagian dari heading seperti ditampilkan.
