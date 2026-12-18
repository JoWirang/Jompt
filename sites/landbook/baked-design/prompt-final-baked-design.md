Bangun ulang website Margin Works Digital agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Margin Works Digital

- URL: https://marginworksdigital.example
- Jenis situs: Design subscription untuk startup (Vancouver, BC)
- Tanggal observasi: 27 Nov 2026 (06:36–06:46 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Margin Works Digital (marginworksdigital.example)
- URL: https://marginworksdigital.example
- Jenis situs: Design subscription untuk startup
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:36–06:46 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing termuat, /about termuat, /contact termuat, /blog dan /careers memakai template 404 kustom yang sama ("Overbaked").

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing/ | Termuat penuh (trailing slash ditambahkan) |
| About | /about/ | Termuat penuh |
| Blog | /blog | 404 kustom "Overbaked", URL tetap /blog tanpa trailing slash |
| Contact | /contact/ | Termuat penuh |
| Careers | /careers | 404 kustom "Overbaked" yang sama, tanpa redirect |

- Header putih terlihat di atas dan sebagian besar tampilan yang di-scroll termasuk paling bawah; dalam satu viewport transisi mid-hero TIDAK terlihat — fully sticky/fixed TIDAK dapat dikonfirmasi.
- Tautan "Skip to content" ada di struktur halaman.
- TIDAK ADA loader. TIDAK ADA dialog cookie di halaman mana pun.

## §3. DESAIN GLOBAL

- Latar putih, teks hitam, pill abu-abu; pill hitam untuk CTA utama.
- Tipografi sans-serif hitam tebal untuk headline; teks kecil abu-abu untuk label.
- Grid masonry dua kolom untuk Selected work; kartu besar dengan gambar + nama + deskripsi singkat.

## §4. HEADER (HOMEPAGE)

- Header putih: pill abu-abu kiri atas "marginworksdigital.example" (teks saja) + pill abu-abu kanan atas "case studies" / "services" / "pricing" / "clients" / "about" + pill hitam "book a call" (TIDAK diklik).
- Header terlihat di atas dan sebagian besar tampilan yang di-scroll termasuk paling bawah; dalam satu viewport transisi mid-hero TIDAK terlihat — fully sticky/fixed TIDAK dapat dikonfirmasi, replika pakai header fixed/sticky + catatan.
- Tautan "Skip to content" ditampilkan + catatan.

## §5. HOMEPAGE

### Hero — state tertutup
- Hampir seluruhnya putih/kosong, ikon tangan line-art kecil di tengah (panel berlabel), headline hitam besar "A design subscription for startups".
- Subtext berputar yang dimulai "Currently working with ai health research, compute markets, ai agents for businesses, marketing agen…" (terpotong di tampilan — daftar lengkap TIDAK terverifikasi; replika tampilkan baris berputar terpotong + catatan).
- Tombol pill hitam "Book a call" di bawah (TIDAK diklik) + pill abu-abu "Pause motion" kiri bawah + teks abu-abu tengah bawah "Move to look around, scroll to open".
- Strip horizontal kartu case-study di tepi bawah hero (bergerak horizontal; item awal bergeser antar viewport): "Context Dev $9M, General Catalyst", "Stoa 212 backed", "Comp AI $37.5M raised", "Craft Kleiner and Spark backed", "Text.AI $1.5M seed", "Peec AI $21M Series A", "Glidepath $50M+ fund", "Euka $5M seed", "Raylu $8M Series A", "0.email Seed, 1984 Ventures", "tash". Durasi TIDAK ditiming.

### Hero — state terbuka / kolase
- Setelah scrolling: kolase padat gambar proyek yang dapat di-pan — screenshot website, ponsel, poster, foto, beberapa caption kecil — mengisi viewport (panel berlabel) + "Book a call" pill hitam di tengahnya (TIDAK diklik) + "Pause motion" + "Move to look around, scroll to open". Pemicu scroll/gerakan mouse; durasi TIDAK ditiming.
- Pill hitam "Book a call" juga mengambang terpusat di bawah viewport saat scrolling melalui hero dan Selected work; TIDAK terlihat di viewport footer terakhir.

### Selected work
- Heading "Selected work" + grid masonry 2 kolom, 30 kartu tertaut (panel berlabel + nama + deskripsi singkat; tag "YC S26 / W26 / W27" kanan atas — TIDAK diklik):
  1. OpenTag (YC S26) "Brand, mascots + landing page" — jalan bata merah + maskot plush warna-warni
  2. Stoa (YC S26) "Brand, pricing page + site"
  3. Context Dev (YC S26) "Homepage + web app" — kota malam + billboard pink
  4. Text.AI (YC W26) "AI companion for group chats"
  5. Jubilee "Mortgage marketing site"
  6. Kite "Website and onboarding" — poster beige/biru "Kite."
  7. Craft 721 "Private aviation platform" — hidung jet pribadi saat senja
  8. Spaceflow (YC S26) "Brand and website" — laptop UI knowledge-graph
  9. Mazie "AI marketing co-pilot" — billboard halte bus malam "Your best marketing hire isn't human"
  10. Zinc "Website design and build" — truk hitam pixelated + Z putih
  11. Radar "Product design for aircraft maintenance" — laptop di cutting mat hijau, UI pesawat, N812BA
  12. onetwenty "Longevity app" — tangan memegang ponsel, latar gelap
  13. Gatekeep "AI learning with video" — folder hijau logo "g" tersenyum
  14. Coach AI (YC S26) "Brand identity + campaign" — tablet grafik pemain basket oranye
  15. Glidepath "Website + nav for Craft's exchange fund" — ponsel di kursi kaca amber, "Keep more. Compound everything."
  16. Godpack (YC W27) "The marketplace for internet culture" — pack Pokémon "Brilliant Stars", "Gengar ex $4,280 · Grail 1 in…"
  17. Homeroom "Brand and site, formerly WeOS" — billboard malam (gambar sama seperti Context Dev)
  18. Inkbox (YC S26) "Brand, site, web app in 12 days" — gurita plush ungu beret
  19. Mochi "AI platform for influencers"
  20. Peec AI "AI search analytics for marketing teams" — billboard "How do AI search engines see my brand?" di gedung bata
  21. tash (YC S26) "Trading card portfolio app" — tangan memegang ponsel UI kartu trading
  22. Comp AI "Brand, site and marketing for AI compliance" — gambar TIDAK tertangkap jelas, TIDAK terverifikasi, TIDAK ditebak (kartu tanpa gambar + catatan)
  23. SQNC "Longevity app" — pria bertato jersey sepeda putih minum smoothie hijau botol "SQNC"
  24. Oro "Gold savings app" — jumper rajut abu-abu + ponsel aplikasi emas, "Buy, sell, and earn 4%", $5,296.40, $1,042.56, 7x
  25. Raylu "Web app and website" — laptop di ruangan beton gelap, UI company-profile Google
  26. Answer.One "AI visibility snapshot for businesses" — billboard gedung starburst hitam/cyan "answer.one"
  27. Menza (YC W26) "AI data analyst" — dashboard laptop latar biru pucat, bukit rumput
  28. Avenue "Local events platform" — tangan memegang ponsel acara "Abstract Horizons", $39+
  29. 0.email (YC W26) "Email app and site, now Orchid" — saku kemeja corduroy hijau + ponsel
  30. Mineral "Brand and marketing" — pola biru pucat + squiggle/titik navy
- 2 kartu testimoni di dalam grid: "€110k ARR now, still growing >30% WoW & raised €7m across two rounds - just weeks apart" — Marius Meiners, Peec AI (dengan foto — panel berlabel); "huge kudos to both of you. incredible work in helping alfi get off the ground since day 1. hope you …" — Rushi Shah, Text.ai (terpotong).
- Satu viewport melaporkan satu gambar unavailable/gagal load (943×660, tepi atas); item terdampak TIDAK dapat diidentifikasi.

### A few favourites
- Heading "A few favourites": lima gambar case-study tergantung di tali jemuran dengan clothespin, sedikit miring, lebih lebar dari viewport sehingga nama ujung terpotong ("penTag", "meroom", "inkbox", "Stoa", "ntext Dev"): OpenTag (maskot plush di jalan), Homeroom (billboard malam), Inkbox (gurita plush ungu), Stoa (layar panggung), Context Dev (screenshot website). Gambar miring bergoyang seperti kain; durasi TIDAK ditiming.

## §6. FOOTER

- TIDAK ADA alamat / nomor telepon / copyright yang terlihat — JANGAN karang.
- Hanya baris pill "Pages": "case studies", "services", "pricing", "clients", "YC", "about", "contact", "privacy" (TIDAK diklik) + tombol collapsed "scrapbook ⌄" (TIDAK diklik). Baris footer yang sama di /pricing, /about, /contact.
- Perilaku lain: tab tidak aktif berganti judul menjadi "👋 come back, the oven's on".

## §7. PRICING (pricing.html — dari /pricing/)

- Judul "Design subscription pricing · Margin Works Digital". H1 "Design subscription pricing" + intro "A flat monthly plan for ongoing design and build, or a one-off project. No contracts, pause or cancel anytime."
- 3 kartu: Basic "$6,917 a month", "2–3 updates a week", "Senior designers, product design (web + mobile), marketing sites, private Slack channel", tombol "Start Basic"; Pro "Most pick this", "$8,999 a month", "3–4 updates a week", "Everything in Basic, plus branding, Framer, full-stack dev and design systems for LLMs", tombol hitam "Start Pro"; Projects "from $10,000", "One-off work, priced per project", "Not after a subscription? Tell us what you need and we'll price the project.", tombol "Book a call" dan "Send a message" (TIDAK diklik).
- "Not sure which? Book a 30-min call and we'll set it up together. Every YC company gets 10% off every month, any batch. What fits in a month?"
- Section 3 kolom:
  - "How it works" — intro 30 menit, Slack privat, async, tanpa standing meeting, update = pekerjaan selesai + tautan Figma dan sering Loom; contoh: hero Spaceflow, landing page Kite, home screen onetwenty; kutipan "I LOVE IT. Perfect. Nailed it first shot." — Yahia, Context Dev.
  - "Which plan fits" — Basic = satu aliran, satu request; Pro = brand+site+product paralel; Projects dari $10,000; kutipan Peec AI.
  - "What fits in a month" — Inkbox YC S26: brand, konten, website, web app, diluncurkan hari ke-12; Glidepath: nama baru ke situs live dalam 10 hari; TextPort: onboarding, light mode, redesign aplikasi desktop, website baru dalam satu bulan; kutipan Adam, Mineral.
- "Questions" FAQ: "Is there a contract?" — "No. Pause or cancel any month…"; "Do YC companies get a discount?" — "Yes, 10% off every month, any batch: $6,225 for Basic or $8,099 for Pro. Refer another founder and y…" (terpotong); "Who does the work?" — desainer senior ex Meta, Netflix, HubSpot, Expa, founding designer di… (terpotong); "Who owns the work?" — "You own all the intellectual property once payment is processed. We're happy to sign an NDA."; plus kutipan Rushi Shah/Text.ai.
- TIDAK ADA form.

## §8. ABOUT (about.html — dari /about/)

- Judul "About · Margin Works Digital". H1 "About Margin Works Digital" + intro: studio desain dan build async untuk startup, berbasis Vancouver, BC, dijalankan Nick.
- "What we are" — 200+ klien sejak dimulai, 36 di situs ini termasuk 12 Y Combinator-backed; kutipan Prahar Patel, Text.ai.
- "Who runs it" — foto miring Nick minum kopi (panel berlabel), "Nick is the founder and creative director. 17+ years in product and marketing design, including Meta… Nick reviews everything that ships. The studio is a small team of senior designers and developers who have worked at Meta, Netflix, HubSpot and Expa, and been founding designers at 25+ startups.", kutipan Adam, Mineral.
- "How we work" — bullet: booking intro 30 menit, lalu tanpa standing meeting; Slack privat, pekerjaan biasanya siap dalam hitungan hari; paket bulanan flat dalam dolar: Basic $6,917 (2–3 update seminggu) dan Pro $8,999 (3–4 update seminggu), detail di marginworksdigital.example tanpa kontrak, pause/cancel setiap bulan, setiap perusahaan YC 10% off setiap bulan, batch apa pun; kutipan Yahia/Context Dev.
- "Where to find us" — Email: hello@marginworksdigital.example; Book a call: cal.com/Margin Works Digital/30min; Nick di X: x.com/nickbakeddesign; halaman Contact: marginworksdigital.example (TIDAK diklik).
- TIDAK ADA form.

## §9. 404 (404.html — template kustom yang sama untuk /blog + /careers)

- Judul browser "Overbaked · Margin Works Digital".
- Ilustrasi isometrik putih besar oven conveyor bakery di atas bench — depositor menjatuhkan adonan, belt membawa pastry, "Margin Works Digital" di oven, gauge di atas (panel berlabel).
- Teks di bawah panel oven: "MOVE ACROSS TO CHANGE THE BELT SPEED" (kiri) dan "3.9 cm/min · 28 min at 404°F · overbaked" (kanan; nilai belt-speed berubah 3.6 → 3.8 → 3.9 antar viewport saat mouse bergerak — mouse-driven, durasi TIDAK ditiming; replika pakai nilai belt-speed berubah dengan mouse + catatan).
- H1 "This page got overbaked." + teks "There's no page at this address. It may have moved." + tombol hitam "Back to Margin Works Digital" (TIDAK diklik).
- TIDAK ADA nav footer dan TIDAK ADA form di halaman ini. TIDAK ADA daftar blog/careers.

## §10. CONTACT (contact.html — dari /contact/)

- Judul "Contact · Margin Works Digital". H1 "Contact Margin Works Digital" + intro "Tell us what you're building. Send a message, pick a time for a call, or email us."
- 2 kolom: kiri form "Send a message" (TIDAK diisi/dikirim) field Name* (required), Email* (required), Company (opsional), Message* (required) + tombol hitam "Send message" (replika tampilkan form terlihat saja + tombol non-fungsional + catatan); di bawahnya kutipan Adam, Mineral.
- Kanan papan jam dot-matrix live (hitam, teks kuning) waktu Vancouver dan Riyadh — teramati "It's 8:45 PM in Vancouver and 6:45 AM where you are.", menit berdetak 8:44 → 8:45 PM / 6:44 → 6:45 AM (replika pakai jam live JS + catatan).
- "Or book a 30-min call with Nick and Alex" + widget Cal.com tertanam: "🧁 Margin Works Digital Design Intro", "Nick - Founder", "Here's what we will be doing for ~15 mins — Quick intro's / Work & Process / Your project & goals / Invite you to Margin Works Digital Slack", "Requires confirmation", "30m", "Cal Video", timezone "Asia/Riyadh", kalender November 2026 dengan Fri 27th terpilih (biru), waktu tersedia hari itu 6:00pm, 6:30pm, 7:30pm, 8:00pm, 8:30pm (Asia/Riyadh), banyak tanggal greyed out/tidak tersedia, dan Dec 1, 2, 4, 7, 8, 9, 11 ditampilkan tersedia (replika tampilkan kalender + slot sebagai teks, TIDAK ada booking nyata + catatan).
- Section bawah "Email and elsewhere": hello@marginworksdigital.example ("· tap to copy"), "Margin Works Digital on X", "Nick on X", "LinkedIn", "Dribbble", "Contra", "Vancouver, BC 🇨🇦, working with founders in every time zone." (TIDAK diklik), kutipan "Looks absolutely amazing, thank you! Going to work on getting this shipped next week." — Textport.
- TIDAK ADA form lain selain form pesan dan widget booking Cal.com.

## §11. FORMULIR

- Form "Send a message" di /contact (Name*, Email*, Company, Message*) — ditampilkan saja, TIDAK diisi/dikirim, tombol non-fungsional.
- Widget booking Cal.com di /contact — kalender + slot sebagai teks, TIDAK ada booking nyata.

## §12. CATATAN & ANOMALI

- Header fully sticky/fixed TIDAK dapat dikonfirmasi (satu viewport transisi mid-hero tidak menampilkannya) — replika pakai header fixed/sticky + catatan.
- Subtext hero berputar terpotong di tampilan; daftar lengkap TIDAK terverifikasi.
- Kartu Comp AI gambarnya TIDAK tertangkap jelas — TIDAK terverifikasi, TIDAK ditebak; replika tampilkan kartu tanpa gambar.
- Satu gambar gagal load (943×660, tepi atas) dalam satu viewport; item terdampak TIDAK dapat diidentifikasi.
- Nilai belt-speed oven 404 berubah mengikuti mouse (3.6 → 3.8 → 3.9 cm/min).
- Jam dot-matrix live memakai waktu nyata pengunjung (Vancouver dan Riyadh).
- Tab tidak aktif berganti judul menjadi "👋 come back, the oven's on".
- Harga ditulis dengan "$" saja (Basic $6,917, Pro $8,999, Projects from $10,000, diskon YC $6,225/$8,099); TIDAK ADA kode mata uang tiga huruf di build.
- TIDAK ADA loader dan TIDAK ADA dialog cookie di situs asli.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Subtext hero berputar (Currently working with…) | Load otomatis | Baris teks berganti, terpotong di tampilan | Tidak ditiming | Terverifikasi |
| 2 | Strip kartu case-study hero bergerak horizontal | Load / scroll | Item awal bergeser antar viewport | Tidak ditiming | Terverifikasi |
| 3 | Hero kolase terbuka saat scroll (scroll-driven) | Scroll | Kolase padat gambar proyek memenuhi viewport | Tidak ditiming | Terverifikasi |
| 4 | Pill Book a call mengambang saat scroll hero dan Selected work | Scroll | Pill hitam terpusat di bawah viewport | Tidak ditiming | Terverifikasi |
| 5 | Nilai belt-speed oven 404 berubah mengikuti mouse | Gerakan mouse | Nilai berubah 3.6 ke 3.8 ke 3.9 cm/min | Tidak ditiming | Terverifikasi |
| 6 | Jam dot-matrix live Vancouver dan Riyadh berdetak | Load (waktu berjalan) | Menit berdetak 8:44 ke 8:45 PM / 6:44 ke 6:45 AM | Real-time | Terverifikasi |
| 7 | Gambar A few favourites bergoyang seperti kain di tali jemuran | Load | Gambar miring sedikit, bergoyang | Tidak ditiming | Terverifikasi |
| 8 | Judul tab browser berubah saat tab tidak aktif | Tab tidak aktif | Judul menjadi come back, the oven's on | Tidak ada | Terverifikasi |
| 9 | Dropdown dan hover menu | Hover / klik | Keadaan hover tidak diuji | 0.15s ease-out | BELUM terverifikasi |
| 10 | Video autoplay | Tidak ada pemicu | Tidak ada video autoplay di situs | 3 <video> di HTML mentah (muted + loop + playsinline, tanpa autoplay) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 1 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://marginworksdigital.example — dicek terminal 27 Nov 2026, homepage 156.652 byte, CSS 0 file eksternal — seluruh CSS inline di homepage, 2 blok <style>, total 66.392 karakter.
- Font: Inter (inter-latin.woff2, inter-latin-ext.woff2) + Inter Fallback. Tema retro easter-egg (html.era-1999) memakai Comic Sans MS / Tahoma / Times New Roman — bukan tema utama.
- Warna token: :root --bg #fff, --ink #111, --muted #1119, --surface #f4f4f2, --accent #e8288a, --accent-text #c8186f, --danger #c2261b, --mark #fff1a6; tersering #ffffff (28×), #111111 (25×), #000000 (18×), #ededea (13×), #eaf2ff (12×), #2f80ff (8×).
- Prompt box / elemen utama: tidak ada prompt box; H1 .wh-lead font-size var(--fs-m) = 15px, line-height var(--lh-m) = 22px. CATATAN: observasi browser menyebut headline "hitam besar", nilai stylesheet 15px (h1/h2/h3 semua var(--fs-m)); kemungkinan skala via transform scroll-driven pada .wh-stage (240svh, sticky) — perlu verifikasi ulang.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Page-in / page-out | 0.25s / 0.15s | cubic-bezier(.22,1,.36,1) / cubic-bezier(.4,0,1,1) | wh-page-in .25s both; wh-page-out .15s both |
| Kata blur-in | 0.38s | cubic-bezier(.2,.7,.2,1) | .w — animation .38s both blurInUp |
| Kartu masuk | 0.3s | cubic-bezier(.2,.8,.2,1) | cardIn .3s both |
| Teks masuk | 0.36s / 0.42s | cubic-bezier(.2,.8,.2,1) | appearIn .36s both; chIn .42s both |
| Hover / transisi umum | 0.15s | ease-out | transition background-color/color/scale/opacity .15s ease-out (dominan; ease-out 77×); .2s/.35s pada beberapa elemen |
| Dots loading | 1s infinite | delay .15s/.3s | .dots i — animation 1s infinite dot |
| Orb dekoratif | 2.2s / 1.6s | linear / ease-in-out infinite | .orb — orbTurn 2.2s linear infinite + orbBreathe 1.6s ease-in-out infinite |
| Shimmer | 1.8s | linear infinite | .shimmer |
| Oven overlay | 4.5s | both | html.oven body:after — animation 4.5s both ovenOn |
| Video | 3 <video> di HTML mentah | muted + loop + playsinline, tanpa autoplay | homepage.html (godpack.mp4; mvhinkb0-calm1.mp4; mvh6c2pf-bfe73.mp4 — di kartu proyek/kolase) |
| era-marquee / era-blink | 9s linear infinite / 1s step-end infinite | — | HANYA milik tema easter-egg html.era-1999, BUKAN subtext hero atau strip case-study — tidak dipetakan ke §8A |
- Layout & mobile: breakpoint width<=520/620/640/760px, >=1100px, >=1400px; hero stage height 240svh sticky top 0; H1 15px (lihat catatan di atas); prefers-reduced-motion: reduce 14 aturan.
- Yang BELUM TERAMATI: durasi rotasi subtext hero dan strip kartu case-study (JS Astro, tidak ada keyframe marquee untuk keduanya di CSS); durasi pembukaan kolase hero scroll-driven; durasi belt-speed oven 404 (mouse-driven); durasi goyangan gambar favourites (tidak ada keyframe sway/float di CSS); tidak ada file CSS eksternal — seluruh CSS inline di homepage.
