# PROMPT FINAL — REPLIKA Halftone Studio

Bangun ulang website Halftone Studio (https://halftonestudio.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video hero diganti panel berlabel + animasi CSS sederhana, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Halftone Studio

- URL: https://halftonestudio.example
- Jenis situs: studio branding (sistem identitas)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Halftone Studio
- URL: https://halftonestudio.example
- Jenis situs: studio branding — satu halaman panjang + halaman studio/notes/contact/careers
- Tanggal observasi: 26 Nov 2026 ~21:12–21:15 +03 — observasi visual live oleh Agot sendiri via browser
- Judul halaman: "Halftone Studio | Halftone Studio"

## §2. PETA SITUS

Situs dengan halaman: homepage; /pricing 404; /about redirect ke /studio.html (termuat); /blog redirect ke /news.html (termuat); /contact redirect ke /contact.html (termuat); /careers redirect ke /careers.html (termuat).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu halaman panjang) |
| Pricing | /pricing | 404 (tetap di URL, judul "Page not found — Halftone Studio", heading "/ 404", teks "This page has moved on.") |
| About | /about | Redirect dan termuat sebagai https://halftonestudio.example (judul "Studio — how the work is made | Halftone Studio", heading "A brand is not how it looks. It is whether every part agrees.") |
| Blog | /blog | Redirect dan termuat sebagai https://halftonestudio.example (judul "Notes — writing on positioning and systems | Halftone Studio", heading "All notes", tujuh catatan Jan–Jul 2026, contoh "Perception is the product.", "One logic across every surface.", "Research before taste.") |
| Contact | /contact | Redirect dan termuat sebagai https://halftonestudio.example (judul "New business — Halftone Studio", heading "New business. Tell us what the brand has to carry.", form dengan label "NAME", "EMAIL", "COMPANY", "WHAT THE BRAND NEEDS", "TIMING", "BUDGET", "THE PROJECT", "Send it ↗" — label saja, tidak diisi) |
| Careers | /careers | Redirect dan termuat sebagai https://halftonestudio.example (judul "Careers — freelance and collaboration | Halftone Studio", heading "The work is made by people. We are particular about which ones.", "No open listings.", form dengan "NAME", "EMAIL", "WHAT YOU DO", "WHERE THE WORK LIVES", "A FEW LINES", "Send it ↗") |

Catatan peta situs:

- Kode status HTTP persis tidak terverifikasi dari log jaringan.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar utama |
| Putih | #FFFFFF | Tipografi |
| Abu-abu | #888888 | Heading sebelum reveal |
| Merah | #E63B2E | Tombol melingkar |

## §4. TIPOGRAFI

- Sans-serif besar huruf kapital untuk heading.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu halaman panjang gelap, hero layar penuh, lalu section berurutan dengan heading besar dan kartu kerja, serta footer besar berkumpul.
- Tidak ada banner cookie yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):

1. Header: "Halftone Studio" / "BRAND™", navigasi "WORK", "STUDIO", "NOTES", "START A PROJECT"
2. Tombol melingkar merah "BRAND NW · Halftone Studio · SAY HI ·" + "↗"
3. Hero: foto/still video layar penuh seseorang memakai headset VR, gelap/redup, tanpa teks headline; elemen video di disabled melaporkan "Video Unable to play media."
4. "/ STUDIO POSITION": "We build the system a brand is judged by." (ringkasan: studio memulai dari apa yang harus dibuktikan brand, lalu membangun sistem mencakup naming, identitas, digital, motion, packaging, rollout), "Studio ↗"
5. "Selected work": strip berulang + kartu proyek "Fusion House" (STRATEGY, IDENTITY, HOSPITALITY), "Chime" (IDENTITY, DIGITAL, MUSIC TECHNOLOGY), "Jewels" (ART DIRECTION, IDENTITY, CULTURE), "Grit" (STRATEGY, IDENTITY, PACKAGING), "Seva" (PACKAGING, BEAUTY, ART DIRECTION), "Change" (STRATEGY, IDENTITY, DIGITAL), "S/C Labs" (IDENTITY, DIGITAL, MOTION)
6. "/ PRACTICE": "Four areas, one system. Each answering to the same position.", item tertutup "Position", "Identity", "Digital", "Rollout"
7. "/ CONTACT": "For brands that need a clearer position and a world people can see." (ringkasan: pengunjung membagikan konteks, timing, dan tingkat perubahan; studio menjawab setiap pesan dalam 48 jam), "Start a project ↗"
8. Footer: "SIGNAL", "hello@halftonestudio.example↗", deskripsi studio singkat, "Instagram", "LinkedIn", "Behance", kolom WORK ("SELECTED WORK", "FUSION HOUSE", "CHIME", "CHANGE"), kolom STUDIO ("STUDIO", "RECOGNITION", "NOTES", "CONTACT"), kolom PRACTICE ("POSITION", "IDENTITY", "DIGITAL", "ROLLOUT"), kolom CONTACT ("NEW BUSINESS", "CAREERS", "COLLABORATIONS", "hello@halftonestudio.example"), "COPYRIGHT Halftone Studio 2026", "POSITION · IDENTITY · PRESENCE", "IMPRINT | PRIVACY"

Halaman /studio.html:

1. "A brand is not how it looks. It is whether every part agrees." (judul "Studio — how the work is made | Halftone Studio")

Halaman /news.html:

1. "All notes", tujuh catatan Jan–Jul 2026, contoh "Perception is the product.", "One logic across every surface.", "Research before taste." (judul "Notes — writing on positioning and systems | Halftone Studio")

Halaman /contact.html:

1. "New business. Tell us what the brand has to carry.", form dengan label "NAME", "EMAIL", "COMPANY", "WHAT THE BRAND NEEDS", "TIMING", "BUDGET", "THE PROJECT", "Send it ↗" — label saja, tidak diisi (judul "New business — Halftone Studio")

Halaman /careers.html:

1. "The work is made by people. We are particular about which ones.", "No open listings.", form dengan "NAME", "EMAIL", "WHAT YOU DO", "WHERE THE WORK LIVES", "A FEW LINES", "Send it ↗" (judul "Careers — freelance and collaboration | Halftone Studio")

Halaman 404 (/pricing — sama):

1. "/ 404", "This page has moved on." (judul "Page not found — Halftone Studio")

## §7. PER SECTION

- Header: "Halftone Studio" / "BRAND™", navigasi "WORK", "STUDIO", "NOTES", "START A PROJECT".
- Tombol melingkar merah "BRAND NW · Halftone Studio · SAY HI ·" + "↗".
- Hero: foto/still video layar penuh seseorang memakai headset VR, gelap/redup, tanpa teks headline; elemen video di disabled melaporkan "Video Unable to play media."; di replika diganti still photo berlabel + panel, BUKAN tag video.
- "/ STUDIO POSITION": "We build the system a brand is judged by." (ringkasan: studio memulai dari apa yang harus dibuktikan brand, lalu membangun sistem mencakup naming, identitas, digital, motion, packaging, rollout), "Studio ↗".
- "Selected work": strip berulang + kartu proyek "Fusion House" (STRATEGY, IDENTITY, HOSPITALITY), "Chime" (IDENTITY, DIGITAL, MUSIC TECHNOLOGY), "Jewels" (ART DIRECTION, IDENTITY, CULTURE), "Grit" (STRATEGY, IDENTITY, PACKAGING), "Seva" (PACKAGING, BEAUTY, ART DIRECTION), "Change" (STRATEGY, IDENTITY, DIGITAL), "S/C Labs" (IDENTITY, DIGITAL, MOTION).
- "/ PRACTICE": "Four areas, one system. Each answering to the same position.", item tertutup "Position", "Identity", "Digital", "Rollout".
- "/ CONTACT": "For brands that need a clearer position and a world people can see." (ringkasan: pengunjung membagikan konteks, timing, dan tingkat perubahan; studio menjawab setiap pesan dalam 48 jam), "Start a project ↗".
- Footer: "SIGNAL", "hello@halftonestudio.example↗", deskripsi studio singkat, "Instagram", "LinkedIn", "Behance", kolom WORK ("SELECTED WORK", "FUSION HOUSE", "CHIME", "CHANGE"), kolom STUDIO ("STUDIO", "RECOGNITION", "NOTES", "CONTACT"), kolom PRACTICE ("POSITION", "IDENTITY", "DIGITAL", "ROLLOUT"), kolom CONTACT ("NEW BUSINESS", "CAREERS", "COLLABORATIONS", "hello@halftonestudio.example"), "COPYRIGHT Halftone Studio 2026", "POSITION · IDENTITY · PRESENCE", "IMPRINT | PRIVACY".
- Halaman /studio.html: "A brand is not how it looks. It is whether every part agrees."
- Halaman /news.html: "All notes", tujuh catatan Jan–Jul 2026, contoh "Perception is the product.", "One logic across every surface.", "Research before taste."
- Halaman /contact.html: "New business. Tell us what the brand has to carry.", form dengan label "NAME", "EMAIL", "COMPANY", "WHAT THE BRAND NEEDS", "TIMING", "BUDGET", "THE PROJECT", "Send it ↗".
- Halaman /careers.html: "The work is made by people. We are particular about which ones.", "No open listings.", form dengan "NAME", "EMAIL", "WHAT YOU DO", "WHERE THE WORK LIVES", "A FEW LINES", "Send it ↗".
- Halaman 404: "/ 404", "This page has moved on."
- Harga/uang: TIDAK ada harga di homepage; satu-satunya angka uang di halaman kontak, di dropdown "BUDGET": "Under €5k", "€5k – €15k", "€15k – €40k", "€40k – €100k", "Over €100k"; plus "50/50 payment structure" (diringkas, bukan harga). Angka lain bukan uang: "48 hours", "2026", "three years", nomor section "01"–"04".

## §8. KOMPONEN & INTERAKSI

- Tombol melingkar merah "BRAND NW · Halftone Studio · SAY HI ·" + "↗" di header.
- Heading berubah abu-abu→putih saat scroll (scroll reveal).
- Teks "Selected work" berulang mengisyaratkan strip marquee tetapi gerakannya TIDAK terverifikasi di tampilan diam; akordion "/ PRACTICE" dan akordion careers tidak dibuka/diuji; kedua form "Send it ↗" tidak diisi/dikirim; efek hover tidak diuji; semua durasi tidak tercatat.
- Video hero TIDAK berputar saat observasi; elemen video di disabled melaporkan "Video Unable to play media."; di replika diganti still photo berlabel + panel, BUKAN tag video. Tidak ada loader atau carousel yang terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Heading berubah abu-abu→putih saat scroll (scroll reveal) | Scroll | Heading berubah abu-abu→putih saat scroll (scroll reveal) | 900ms cubic-bezier(.16,1,.3,1) (tbFade, .tb-fade, motion.css) | V |
| 2 | Tombol melingkar merah "BRAND NW · Halftone Studio · SAY HI ·" + "↗" | Page load | Tombol melingkar merah "BRAND NW · Halftone Studio · SAY HI ·" + "↗" tampil di header | 18s linear infinite (mo-badge-spin, .badge--link .ring, motion.css) | V |
| 3 | Halaman /studio.html | Klik | Halaman /studio.html termuat dari redirect /about (judul "Studio — how the work is made | Halftone Studio", "A brand is not how it looks. It is whether every part agrees.") | tidak tercatat | B |
| 4 | Halaman /news.html | Klik | Halaman /news.html termuat dari redirect /blog (judul "Notes — writing on positioning and systems | Halftone Studio", "All notes", tujuh catatan Jan–Jul 2026) | tidak tercatat | B |
| 5 | Halaman /contact.html | Klik | Halaman /contact.html termuat dari redirect /contact (judul "New business — Halftone Studio", "New business. Tell us what the brand has to carry.", form dengan "Send it ↗") | tidak tercatat | B |
| 6 | Halaman /careers.html | Klik | Halaman /careers.html termuat dari redirect /careers (judul "Careers — freelance and collaboration | Halftone Studio", "The work is made by people. We are particular about which ones.", "No open listings.", form dengan "Send it ↗") | tidak tercatat | B |
| 7 | Halaman kerja individu | Klik | Halaman kerja individu ("Fusion House", "Chime", "Jewels", "Grit", "Seva", "Change", "S/C Labs") tidak diklik/diuji | tidak tercatat | B |
| 8 | Catatan individu | Klik | Catatan individu di /news.html tidak diklik/diuji | tidak tercatat | B |
| 9 | "RECOGNITION" / "IMPRINT" / "PRIVACY" | Klik | Tautan "RECOGNITION", "IMPRINT", "PRIVACY" tidak diklik/diuji | tidak tercatat | B |
| 10 | Tautan sosial / email | Klik | Tautan Instagram/LinkedIn/Behance dan tautan email ("hello@halftonestudio.example", "hello@halftonestudio.example") tidak diklik/diuji | tidak tercatat | B |
| 11 | Akordion "Position" / "Identity" / "Digital" / "Rollout" dan akordion careers ("Strategy", "Identity", "Image", "Motion", "Digital", "Delivery") | Klik | Akordion "/ PRACTICE" ("Position", "Identity", "Digital", "Rollout") dan akordion careers ("Strategy", "Identity", "Image", "Motion", "Digital", "Delivery") tidak dibuka/diuji | 550ms cubic-bezier(.22,1,.36,1) (grid-template-rows) + opacity 350ms (.ed-acc-panel, brandnw-ed.css) | B |
| 12 | Form "Send it ↗" | Klik | Kedua form "Send it ↗" (contact dan careers) tidak diisi/dikirim | tidak tercatat | B |
| 13 | Apakah video hero berputar di browser lain | Page load | Apakah video hero berputar di browser lain tidak terverifikasi; di browser observasi elemen video melaporkan "Video Unable to play media." | autoplay + muted + loop + playsInline terverifikasi di HTML mentah (herovideo/brandnw-hero.mp4); durasi klip tidak tercatat | B |
| 14 | Apakah strip "Selected work" bergerak | Page load | Apakah strip "Selected work" bergerak tidak terverifikasi di tampilan diam; teks "Selected work" berulang mengisyaratkan marquee | 26s linear infinite (tbMarqLTR / tbMarqRTL, .tb-marq, motion.css) | B |
| 15 | Kode status HTTP persis | Page load | Kode status HTTP persis tidak terverifikasi dari log jaringan | tidak tercatat | B |
| 16 | Alamat Berlin / sebutan Awwwards | Page load | Alamat Berlin dan sebutan Awwwards tidak terlihat di homepage — tidak bisa dipastikan ada atau tidak | tidak tercatat | B |
| 17 | Gambar gagal decode di /studio.html, /news.html, /contact.html, /careers.html | Page load | Beberapa gambar di /studio.html, /news.html, /contact.html, /careers.html dilaporkan gagal/pending decode di screenshot sampel, meskipun teks sekitarnya ter-render | tidak tercatat | B |
| 18 | Efek hover | Hover | Efek hover tidak diuji | 350ms ease (color) / 300ms cubic-bezier(.16,1,.3,1) (transform, var(--ed-ease)) / gambar kartu 1.1s cubic-bezier(.16,1,.3,1) (.ncard__media img) | B |
| 19 | Durasi animasi | Page load | Durasi tidak ditiming | tidak tercatat | B |
| 20 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 21 | Video hero | Page load | Video hero TIDAK berputar saat observasi; elemen video di disabled melaporkan "Video Unable to play media."; di replika diganti still photo berlabel + panel, BUKAN tag video | autoplay + muted + loop + playsInline terverifikasi di HTML mentah (herovideo/brandnw-hero.mp4); durasi klip tidak tercatat | X |

Documented: 2 movement(s). Not observed: 19 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://halftonestudio.example — diunduh 27 Nov 2026 (Riyadh). Homepage 111.229 byte. CSS 11 file, total 230.158 karakter (brandnw-typography-system.css 4.934; brandnw-typo.css 3.567; brandnw-ed.css 31.920; motion.css 3.586; hero.css 4.992; footer.css 2.836; flat.css 15.736; palette.css 7.463; type.css 5.403; chrome.css 148.436; ads-consent.css 1.285) + 18 blok <style> inline di homepage (75.377 karakter). Semua file terunduh sekali jalan, tidak ada yang diblokir.

Font: "Suisse" (suisseintl-book.ttf, TTF — bukan woff2; @font-face di inline <style>), "Suisse Medium", "Suisse Mono" (suisseintl-mono.ttf). Variabel: --ed-font: "Suisse","Helvetica Neue",Arial,sans-serif; --ed-mono: "Suisse Mono","SFMono-Regular",Consolas,monospace. Judul display .ed-display font-size clamp(46px,7vw,120px), line-height .98, letter-spacing var(--ed-tight).

Warna token: tinta #151616 / #161615 / #0b0b0a; latar #f4f4f2 / #f2f4f4 / #f2f2ef; aksen merah #ff3b1d (disc tombol melingkar, 9×).

Prompt box / elemen utama: H1 ADA di HTML mentah — `<h1 class="studio-main tb-reveal" style="margin-top:clamp(14px,1.6vw,24px)"><span class="dim">We build the system</span><br>a brand is judged by.</h1>`; .studio-main max-width 58%. Easing utama --ed-ease: cubic-bezier(.16,1,.3,1).

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
| --- | --- | --- | --- |
| Hero reveal (edHeroReveal) | 1.2s | cubic-bezier(.16,1,.3,1) (--ed-ease), delay .08s | motion.css |
| Hero zoom (edHeroZoom) | 1.5s | cubic-bezier(.16,1,.3,1), delay .08s | motion.css |
| Hero masuk (heroIn, inline) | 1.6s | ease, both | inline <style> |
| Scroll reveal / fade (tbFade) | 900ms | cubic-bezier(.16,1,.3,1), delay .1s/.22s/.34s | motion.css |
| Judul statement (hs-title, inline) | opacity 1.1s, transform 1.2s | ease / cubic-bezier(.16,1,.3,1) | inline <style> |
| Marquee "Selected work" (tbMarqLTR / tbMarqRTL) | 26s linear infinite | linear | motion.css |
| Logo drift (logoDrift / brand-logo-links, inline) | 55s linear infinite | linear | inline <style> |
| Cincin tombol melingkar (mo-badge-spin) | 18s linear infinite | linear | motion.css |
| Akordion (.ed-acc-panel) | grid-template-rows 550ms + opacity 350ms | cubic-bezier(.22,1,.36,1) | brandnw-ed.css |
| Tanda akordion (.ed-acc-item .sign) | 400ms | cubic-bezier(.16,1,.3,1) | brandnw-ed.css |
| Hover: warna | 350ms | ease | chrome.css |
| Hover: transform | 300ms | cubic-bezier(.16,1,.3,1) (--ed-ease) | chrome.css |
| Hover: gambar kartu (.ncard__media img) | 1.1s | cubic-bezier(.16,1,.3,1) | chrome.css |
| Hover: border-color | 250ms / 300ms | ease | chrome.css |
| Clip-path (inline) | 750ms / 900ms | cubic-bezier(.8,0,.12,1) / cubic-bezier(.16,1,.3,1) | inline <style> |
| Video hero | autoplay + muted + loop + playsInline | — | HTML mentah (herovideo/brandnw-hero.mp4) |

Layout & mobile: container .frame width 90vw, max-width 1500px, margin 0 auto, padding-inline 25px; grid .frame 1fr 2fr, column-gap clamp(24px,3vw,56px). Breakpoint max-width: 900px (31×), 720px (15×), 640px, 760px, 820px, 560px, 1100px, 860px. Radius: 50% (disc tombol), 999px. prefers-reduced-motion: 16 aturan (marquee dimatikan: .tb-marq-ltr/.tb-marq-rtl animation:none !important).

Yang BELUM TERAMATI: durasi klip video hero (hanya atribut autoplay/muted/loop/playsInline yang terverifikasi; durasi file .mp4 tidak dibaca); ukuran font persis H1 .studio-main (class hanya mengatur max-width 58% + margin-top clamp; ukuran display .ed-display clamp(46px,7vw,120px) bukan class H1 ini); durasi transisi halaman /studio.html, /news.html, /contact.html, /careers.html dan halaman kerja individu (tidak ada nilai di CSS yang diunduh); durasi form "Send it" (tidak ada nilai yang terikat jelas ke form).

TEMUAN vs OBSERVASI BROWSER (dicatat, tidak diubah sepihak): (1) Video hero ADA dan terverifikasi di HTML mentah — `<video class="hero-band" src="herovideo/brandnw-hero.mp4" poster="herovideo/brandnw-hero.jpg" autoplay muted loop playsInline>` — observasi browser mencatat video gagal diputar ("Video Unable to play media") dengan still-photo fallback; replika tetap memakai still photo berlabel + panel sesuai observasi, perlu verifikasi ulang di browser lain. (2) Strip "Selected work" MEMANG marquee — tbMarqLTR/tbMarqRTL 26s linear infinite — observasi browser belum bisa memastikan strip itu bergerak; jawaban: ya, 26 detik per putaran, dua arah (LTR + RTL).

## §9. ALUR

- Alur tersirat: hero → STUDIO POSITION → Selected work → PRACTICE → CONTACT → footer.
- Alur lain: halaman kerja individu, catatan individu, "RECOGNITION", "IMPRINT", "PRIVACY", tautan sosial/email, akordion "Position" / "Identity" / "Digital" / "Rollout" dan akordion careers, kedua form "Send it ↗" — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada harga di homepage; hanya angka uang di dropdown "BUDGET" halaman kontak.
- TIDAK ada halaman pricing (404; satu-satunya halaman 404).
- TIDAK ada video hero yang berputar saat observasi, loader, carousel, atau pop-up yang terverifikasi.
- TIDAK ada banner cookie; TIDAK ada alamat Berlin dan TIDAK ada label Awwwards yang terlihat di homepage.

## §12. YANG BELUM PASTI

- Halaman kerja individu, catatan individu, "RECOGNITION", "IMPRINT", "PRIVACY", tautan Instagram/LinkedIn/Behance, tautan email ("hello@halftonestudio.example", "hello@halftonestudio.example"), akordion "/ PRACTICE" ("Position", "Identity", "Digital", "Rollout") dan akordion careers ("Strategy", "Identity", "Image", "Motion", "Digital", "Delivery"), dan kedua form "Send it ↗" tidak diklik/diuji.
- Apakah video hero berputar di browser lain tidak terverifikasi; apakah strip "Selected work" bergerak tidak terverifikasi di tampilan diam; kode status HTTP persis tidak terverifikasi dari log jaringan; alamat Berlin dan sebutan Awwwards tidak terlihat di homepage — tidak bisa dipastikan ada atau tidak.
- Beberapa gambar di /studio.html, /news.html, /contact.html, /careers.html dilaporkan gagal/pending decode di screenshot sampel, meskipun teks sekitarnya ter-render.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
