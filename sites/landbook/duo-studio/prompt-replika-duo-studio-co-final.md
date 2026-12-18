# PROMPT REPLIKA — Oakhaven Studio Digital (oakhavenstudiodigital.example)

Replika 1:1 website https://oakhavenstudiodigital.example berdasarkan spesifikasi observasi live 27 Nov 2026 (Batch 18 DPS, No. gabungan 286). Bangun SATU file HTML mandiri (index.html) yang mereplika homepage + halaman Work dalam file yang sama.

## ATURAN WAJIB (langgar = gagal)

1. Teks copy VERBATIM persis seperti di spesifikasi, termasuk typo dan spasi hilang. Jangan perbaiki typo, jangan lengkapi teks yang terpotong.
2. JANGAN PERNAH karang kode hex warna atau nama font. Warna dideskripsikan dengan kata-kata saja; font memakai keluarga generik (sans-serif/serif/monospace) saja.
3. Semua durasi animasi = "tidak tercatat" kecuali spesifikasi mengukur satu (di sini: tidak ada yang terukur).
4. Jangan pakai CSS text-transform untuk teks kapital — tulis huruf besarnya LITERAL.
5. Tanpa elemen audio di build.
6. Banner cookie/persetujuan TIDAK PERNAH direplika di build — teksnya hanya ada di spesifikasi §12.
7. Kontradiksi dicatat apa adanya di kedua sisi, jangan didamaikan.
8. Jam live "AM / PM" + waktu HARUS memakai JS waktu nyata (zona waktu Amerika/New_York) — JANGAN hardcode "08:00 EST".
9. Kata hero berputar System → Story → Experience secara loop; kata "Experience" tampil dengan gaya serif/italic yang lebih ringan.
10. Semua gambar/foto adalah placeholder berlabel, bukan aset asli. Jangan buat file preview apa pun.

## SPESIFIKASI (verbatim, jangan diubah)

# SPESIFIKASI REPLIKA — Oakhaven Studio Digital (oakhavenstudiodigital.example)

- No. gabungan: 286
- URL: https://oakhavenstudiodigital.example
- Judul browser: "Oakhaven Studio Digital | An Independent Baltimore Design Studio"
- Galeri: Landbook
- Batch: 18 DPS
- Tanggal observasi: 27 Nov 2026
- Sumber: laporan-inspeksi-batch-18-dps.md (Part 1)

## §1. Identitas situs

- Nama situs: Oakhaven Studio Digital
- Domain: oakhavenstudiodigital.example
- Jenis: situs studio desain independen (Baltimore) — portofolio, layanan, penghargaan, kontak.
- Judul browser: "Oakhaven Studio Digital | An Independent Baltimore Design Studio"
- Bahasa: Inggris.
- Tidak ada login gate, tidak ada age gate. Banner cookie ADA (lihat §12).

## §2. Peta situs

- Homepage: https://oakhavenstudiodigital.example (satu halaman panjang, 9 blok utama + footer).
- Halaman kedua yang dibuka saat observasi: Work — https://oakhavenstudiodigital.example (heading "SELECTED WORK", kontrol tampilan "Grid / Gallery / List", Grid terpilih, 8 proyek yang sama seperti homepage, blok footer/kontak yang sama).
- Navigasi atas (sticky): "Oakhaven Studio Digital" (kiri); "+ Work", mark logo di tengah, "Grid / Gallery / List" (di halaman Work); "AM / PM", jam live mis. "08:00 EST", "Contact", "Menu" (kanan). Juga tombol "PAUSE VIDEOS" dan tautan "SKIP TO CONTENT".

## §3. Palet warna

- Latar utama: off-white / krem.
- Teks: hitam.
- Aksen: merah terang (mis. angka "01", "+ Work", garis bawah "Awards", heading "Our Awards", marquee email).
- Footer: latar hitam, teks putih, logo raksasa "Oakhaven Studio Digital" merah di tampilan footer (hitam di atas krem di bagian lain halaman).
- Tidak ada kode warna yang dipublikasikan di situs; semua warna di atas dideskripsikan dengan kata-kata saja.

## §4. Tipografi

- Heading: sangat besar, tebal, huruf besar (kapital), gaya sans-serif yang padat (condensed).
- Body/label: sans-serif polos, ukuran lebih kecil.
- Satu kata kecil di hero ("Experience" dan kawan-kawan) tampil dengan gaya berbeda yang lebih ringan, bergaya serif/italic.
- Tidak ada nama font yang dicatat di situs.

## §5. Layout

- Satu kolom penuh, halaman panjang yang di-scroll vertikal.
- Navigasi atas sticky, tetap terlihat saat scroll.
- Hero teks besar di kiri, teks pengantar di kanan.
- "SELECTED WORK": daftar/grid proyek dengan gambar placeholder berlabel.
- Footer: logo raksasa "Oakhaven Studio Digital" memenuhi lebar, di atas latar hitam.
- Marquee email berulang di footer.

## §6. Urutan section (homepage)

1. Hero: "WE WORK / ON THE / [kata berputar]".
2. "SELECTED WORK" — 8 proyek.
3. Intro/manifesto.
4. "WHAT WE DO" — 5 layanan.
5. "OUR CAPABILITIES" — 5 layanan yang sama.
6. "MEET DUO".
7. Awards: "Our Awards".
8. "Let's build something good." — kontak.
9. Footer: logo raksasa "Oakhaven Studio Digital" + marquee email + tautan.

## §7. Per-section (teks verbatim)

### 7.1 Hero

- "WE WORK"
- "ON THE"
- Kata berputar (teramati bergantian): "System", "Story", "Experience".
- "A BALTIMORE STUDIO FOR BRANDING, WEBSITES, AND CONTENT."
- "We're a Baltimore-based design studio with a human-centered approach to building brands and websites that work for you."

### 7.2 SELECTED WORK

- Heading: "SELECTED WORK"
- Proyek (8): "Here & Away", "Frenos", "Maryland Film Festival", "Advance Illinois", "Africa Dream Safaris", "Made Good", "Genimex Group", "Vista Theater".
- Label contoh: "Strategy · Brand Identity · Website · Graphic Design".

### 7.3 Intro/manifesto

- "Duo is an independent design studio that gets a kick out of making brands, websites and content work."
- "We're made up of a team of multi-disciplinary designers, developers and strategists who have a shared belief: that great design can make good things happen."

### 7.4 WHAT WE DO

- Heading: "WHAT WE DO"
- Item (5), masing-masing dengan "Learn More": "Strategy", "Brand Identity", "Websites", "Graphic Design", "Content".

### 7.5 OUR CAPABILITIES

- Heading: "OUR CAPABILITIES"
- Item (5): "Strategy", "Brand Identity", "Websites", "Graphic Design", "Content".

### 7.6 MEET DUO

- Heading: "MEET DUO"
- "We are a small team with big ideas and even bigger ambitions."
- "We're an energetic bunch who bring the same enthusiasm to everything we do. Our team is small, but our passion is mighty."
- "Meet Duo"

### 7.7 Awards

- Heading: "Our Awards"
- "Awwwards — Site of the Day — 12"
- "FWA — FWA of the Day — 4"
- "CSSDA — Website of the Day — 7"
- "The Webby Awards — Honoree — 3"
- "Behance — Featured in Branding — 2"
- "Adweek — Ad of the Day — 1"

### 7.8 Kontak

- "Let's build something good."
- "Start a conversation"
- "hello@oakhavenstudiodigital.example"
- "©2026 Oakhaven Studio Digital"

### 7.9 Footer

- Logo raksasa: "Oakhaven Studio Digital" (merah di atas hitam pada tampilan footer; hitam di atas krem di bagian lain).
- "Let's build something good."
- "A BALTIMORE STUDIO FOR BRANDING, WEBSITES, AND CONTENT."
- "hello@oakhavenstudiodigital.example"
- "Instagram", "LinkedIn", "Facebook"
- "(410) 449-0366"
- "©2026 Oakhaven Studio Digital"
- "Privacy Policy", "Cookie Preferences"
- Marquee footer (berulang): "hello@oakhavenstudiodigital.example"

### 7.10 Halaman kedua — Work (https://oakhavenstudiodigital.example)

- Heading: "SELECTED WORK"
- Kontrol tampilan: "Grid / Gallery / List" (Grid terpilih).
- 8 proyek yang sama seperti homepage, dengan label:
  - "Here & Away — Strategy · Brand Identity · Website · Graphic Design"
  - "Frenos — Brand Identity · Graphic Design · Website"
  - "Maryland Film Festival — Brand Identity · Graphic Design · Website"
  - "Advance Illinois — Graphic Design · Website · Print Design · Data Visualization"
  - "Africa Dream Safaris — Digital Brand · Website"
  - "Made Good — Messaging · Website · E-Commerce"
  - "Genimex Group — Digital Brand · Website · Graphic Design"
  - "Vista Theater — Digital Brand · Website · Graphic Design"
- Blok footer/kontak yang sama seperti homepage.

## §8. Komponen & interaksi

- Navigasi atas sticky: "Oakhaven Studio Digital", "+ Work", mark logo tengah, "AM / PM" + jam live, "Contact", "Menu".
- Jam live: "AM / PM" dan waktu (mis. "08:00 EST") berubah mengikuti waktu nyata — di build memakai JS waktu nyata (zona waktu Amerika/New_York), JANGAN hardcode "08:00 EST".
- Tombol "PAUSE VIDEOS": ada di situs; di build ditampilkan sebagai tombol berlabel tanpa fungsi (tidak ada video di build).
- Tautan "SKIP TO CONTENT": ada di situs; di build ditampilkan sebagai tautan berlabel.
- Kata hero berputar: "System" → "Story" → "Experience", berganti/loop terus-menerus; kata "Experience" tampil dengan gaya serif/italic yang lebih ringan — di build kata itu diberi gaya berbeda (serif, miring, lebih ringan).
- Marquee footer: "hello@oakhavenstudiodigital.example" berulang, bergulir horizontal saat scroll.
- Logo raksasa "Oakhaven Studio Digital": membesar/bergerak saat scroll di area footer.
- Kontrol tampilan Work ("Grid / Gallery / List"): Grid terpilih; di build ketiganya ditampilkan, Grid aktif.
- Hover "+ Work" (di-hover dua kali): tidak ada perubahan terlihat.
- Hover gambar proyek: tidak ada perubahan zoom/overlay yang tertangkap.
- Semua gambar proyek di build adalah placeholder berlabel (bukan foto asli).

### §8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero rotating word (System → Story → Experience) | Load + loop, hero | Terverifikasi | tidak tercatat |
| 2 | Load fade-in, hero/projects | Reload, homepage | Terverifikasi | 400ms cubic-bezier(.165,.84,.44,1) |
| 3 | Scroll fade/slide-in | Scroll, all sections | Terverifikasi | tidak tercatat |
| 4 | Giant logo scale + email marquee | Scroll, footer | Terverifikasi | tidak tercatat |
| 5 | Hover, "+ Work" | Hover ×2, nav | BELUM TERAMATI | tidak tercatat |
| 6 | Hover, project image | Hover, Selected Work | BELUM TERAMATI | tidak tercatat |

Ringkasan §8A — Terdokumentasi: 4, Belum teramati: 2.

Catatan §8A: jam live "AM / PM" + waktu bukan animasi — teks live yang berubah mengikuti waktu nyata, dicatat di §8 dan diimplementasikan dengan JS waktu nyata di build.

## §9. Alur

- Masuk homepage → scroll ke bawah melewati hero, Selected Work, manifesto, What We Do, Capabilities, Meet Duo, Awards, kontak, footer.
- Klik "+ Work" atau "Menu" → halaman Work (di build: tampilan kedua dalam file yang sama, tautan "Work" di navigasi).
- Di halaman Work: kontrol "Grid / Gallery / List" (Grid terpilih), 8 proyek, lalu blok footer/kontak yang sama.

## §10. Responsif

- Tidak terverifikasi: observasi hanya pada satu ukuran desktop. Di build, layout dibuat satu kolom penuh dengan lebar maksimal yang meniru tampilan desktop yang teramati; tidak ada klaim perilaku mobile/tablet.

## §11. Yang tidak ada / tidak teramati

- Tidak ada marquee lain selain marquee email footer.
- Tidak ada carousel yang berpindah.
- Tidak ada counter.
- Tidak ada video yang diputar (tombol "PAUSE VIDEOS" ada, tapi tidak ada video yang teramati diputar).
- Hover "+ Work" dan hover gambar proyek: tidak ada perubahan terlihat.
- Tidak ada loading screen dengan teks.
- Tidak ada login gate, tidak ada age gate.

## §12. Yang belum pasti / hanya page data / overlay chrome

- Banner cookie (ADA, tidak ditutup saat observasi; teksnya HANYA di sini, TIDAK direplika di build): "We use cookies to enhance your experience. See our Privacy Policy for details." Tombol: "DENY" / "ALLOW", "Close and deny cookies".
- Kata hero berputar: hanya tiga kata yang teramati ("System", "Story", "Experience"); apakah ada kata lain dalam loop TIDAK tercatat.
- Label tiap proyek di "SELECTED WORK": laporan hanya memberi satu contoh label ("Strategy · Brand Identity · Website · Graphic Design"); label lengkap tiap proyek tercatat di halaman Work (§7.10) — label homepage per proyek TIDAK tercatat satu-per-satu.
- Durasi baris No. 2 terukur dari inspeksi terminal (fade-in gambar 400ms cubic-bezier(.165,.84,.44,1)); durasi baris lain tetap "tidak tercatat" (tidak ada yang terukur dari observasi visual maupun terminal).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Nilai-nilai di bawah ini terukur dari inspeksi terminal (curl homepage + download CSS + bedah CSS/HTML) pada 27 November 2026. Hanya dipakai untuk mengisi kolom Durasi/Easing §8A bila terikat jelas ke baris tersebut; yang tidak terikat tetap "tidak tercatat". Nama font dan kode hex di section ini SAH sebagai data terukur — jangan pernah dipakai di build.

Sumber: https://oakhavenstudiodigital.example — dicek terminal 27 November 2026, homepage 251.871 byte, CSS 5 file, total 164.632 karakter.

- CSS: 5 file Next.js (_next/static/immutable/chunks/*.css), semua HTTP 200 — terbesar 119.761 byte, total 164.632 karakter.
- Font: PPFormula Condensed Black (PPFormula_CondensedBlack .woff2), PPFormula Narrow Regular, PPNeueMontreal Regular (PPNeueMontreal_Regular .woff2); var --font-montreal, --font-formula-condensed, --font-formula-narrow.
- Warna token: --color-ink #0e0e0e, --color-red #d72424, --color-paper #f3f4ef, --color-brown #2c1a19, --color-ink-soft #0c0b10, --color-muted #cdcdcd.
- Elemen utama / inline style: H1 &lt;h1 class="Display-module-...__size180 HeroHeadline-module-...__headline HeroHeadline-module-...__headlineStacked" aria-label="WE WORK ON THE System"&gt; (ukuran 10rem). Tidak ada inline style transition. Kata hero berputar: `.HeroHeadline__track { transform: translateY(calc(var(--word-roll) * -1 * var(--slot))) }` — TANPA transition di CSS (nilai --word-roll diganti JS). Marquee email footer hanya ada sebagai token warna (--marquee-bg) — tidak ada animasi marquee di CSS.
- Durasi & easing: `--easeOutQuart: cubic-bezier(.165, .84, .44, 1)`. Transisi: transform .2s, color .3s/.6s, opacity .4s, background-color .6s — semuanya var(--easeOutQuart). `.ImagePlaceholder__fadeIn` — `transition: opacity .4s var(--easeOutQuart)`; `.ImagePlaceholder__blurPreview` — `opacity .3s var(--easeOutQuart) .4s` (delay 400ms). Tidak ada @keyframes di CSS. Durasi "6s" yang muncul di hitungan mentah adalah false positive dari nilai ".6s" (0,6 detik).
- Layout & mobile: breakpoint @media 768px (24×) dan 1180px (17×); font-size root 10px, lalu 1.30208vw ≥768px. Font-size tersering 2.8rem, 5rem, 1.6rem; hero 10rem. Border-radius: 0 dan 50%. Max-width: 72.4rem (konten), 1179.98px (breakpoint).
- Yang BELUM TERAMATI: interval pergantian kata hero (baris 1 — track tanpa transition di CSS; interval 3000ms di build adalah placeholder, tidak terukur dari terminal), durasi scroll fade/slide-in (baris 3 — reveal via IntersectionObserver + class, durasinya tidak ada di CSS; fadeIn .4s milik placeholder gambar, bukan reveal section), dan durasi logo raksasa + marquee footer (baris 4 — tidak ada animasi marquee di CSS). Hover "+ Work" (baris 5) dan hover gambar proyek (baris 6) tetap BELUM TERAMATI.
- Durasi §8A yang berubah: baris 2 → 400ms cubic-bezier(.165,.84,.44,1) (fade-in gambar saat load).
