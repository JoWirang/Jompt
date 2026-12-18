# SPESIFIKASI REPLIKA — Kestrel Studio Works

- URL: https://kestrelstudioworks.example
- Jenis situs: Portofolio freelance — web & AI developer (Saltmere), gaya blueprint / gambar teknis
- Tanggal observasi: 27 Nov 2026 (01:55–02:06 +03); homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kestrel Studio Works
- URL: https://kestrelstudioworks.example
- Jenis situs: Portofolio freelance — web & AI developer untuk creative agencies
- Tanggal observasi: 27 Nov 2026 (01:55–02:06 +03), viewport desktop 1919×998
- Judul halaman: homepage (judul tidak tercatat terpisah); /about "Kestrel Studio Works | Freelance Web & AI Developer in Saltmere"; /blog "Web Development & AI Blog | Kestrel Studio Works"; /contact "Hire a Freelance Web & AI Developer | Kestrel Studio Works"; /pricing dan /careers "Page not found | Kestrel Studio Works"

## §2. PETA SITUS

Homepage + /about, /blog dan /contact yang termuat (redirect trailing slash); /pricing dan /careers 404 kustom yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| About | /about/ (trailing slash) | Termuat (hanya bagian atas dibaca) |
| Blog | /blog/ (trailing slash) | Termuat (index 9 entri) |
| Contact | /contact/ (trailing slash) | Termuat (hanya bagian atas dibaca) |
| Pricing | /pricing | 404 kustom ("This sheet was never drawn.") |
| Careers | /careers | 404 kustom (identik dengan /pricing) |

- Tidak ada dialog cookie yang terlihat; tidak ada yang muncul.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet — kecuali tiga swatch yang benar-benar terlihat di layar di dalam screenshot case-study coachlarenvale.example.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Off-white / kertas hangat | #F6F1EA | Latar utama |
| Hampir hitam | #22282A | Teks utama |
| Hijau gelap | #2F5F5B | Swatch di screenshot case-study coachlarenvale.example |
| Biru vivid | #2E5BFF | Aksen: tombol, tautan, caret, highlight "404"/"Blog", dot warna aksen di header |
| Hitam | #111111 | Loader, area footer "I do dev." |
| Abu-abu | #888888 | Sub-heading |

## §4. TIPOGRAFI

- Headline display sangat besar ("I do dev.", "Field notes.", "Let's talk.") dalam grotesque sans yang berat; sub-heading abu-abu yang lebih kecil; teks teknis monospace kecil untuk label, statistik, koordinat dan baris gaya terminal ("$ GET /pricing", "◆ MACHINE · GENERATED · 19 TOKENS · 1674 MS").
- Nama font dan kode hex persis tidak terverifikasi (kecuali tiga swatch di atas); hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout lebar, full-bleed dan lapang, dengan headline display sangat besar, garis hairline tipis, garis grid/ruler gaya blueprint, label monospace uppercase kecil dan marker section bernomor ([01]–[06]) memberi nuansa gambar teknis; garis kontur topografi menghias hero dan halaman kontak.
- Header (persisten, latar kertas hangat terang, garis tipis, label monospace kecil): logo "KS." kiri dengan "Kestrel Studio Works / WEB & AI DEV"; nav tengah "01 Work 02 Services 03 About 04 Blog"; kanan: theme toggle, dot warna aksen biru, tombol command-palette "⌘K" dan pill hitam "Let's talk". Badge Awwwards hitam vertikal "W. Honors" duduk di tepi kanan. Ruler / grid overlay di atas dengan persentase scroll (terlihat di 25%, 38%, 63% dst.) berjalan di seluruh halaman.

## §6. URUTAN SECTION PER HALAMAN

Homepage: header + ruler → loader (hitam) → hero ("I do dev." + label HUMAN/MACHINE + tombol) → [01] MANIFESTO → [02] SELECTED WORK (carousel pinned 4 slide) → [03] SERVICES → [04] HOW I WORK WITH AGENCIES (4 langkah) → [05] FROM THE BLOG (3 entri) → [06] NEXT → footer (hitam, "I do dev." outline raksasa).
/about: H1 "Hi, I'm Kestrel Studio Works. …" + fakta → [01] LONG STORY SHORT → [02] CHANGELOG → [03] PRINCIPLES → [04] TOOLBOX → [05] OFF THE CLOCK → [06] FAQ → [07] NEXT.
/blog: H1 "Field notes." + statistik + filter topik → entri terbaru #009 → index 8 entri → subscribe.
/contact: H1 "Let's talk." + fakta → [01] THE BRIEF → [02] PREFER TO TALK? → [03] WHAT HAPPENS NEXT → [04] ELSEWHERE → [05] BEFORE YOU WRITE.
/pricing, /careers: halaman 404 kustom identik.

## §7. PER SECTION

- Loader (terlihat saat load pertama dan lagi setelah reload): layar hitam, "KS." di tengah, "PLOTTING kestrelstudioworks.example" kiri atas, "REV. 2026" kanan atas, "HUMAN + MACHINE" kiri bawah, persentase kanan bawah (97% terlihat), lalu hero.
- Hero: eyebrow "Kestrel Studio Works · FREELANCE WEB & AI DEVELOPER" dan "BASE CAMP · 41.20° N, 2.70° W · SALTMERE", pill "TAKING ON NEW CLIMBS". H1: "I do dev." dalam huruf hitam sangat besar, diikuti "Web & AI development for creative agencies, when the idea is hard to build." Label "● HUMAN · WRITTEN BY HAND" dan "◆ MACHINE · GENERATED · 19 TOKENS · 1674 MS". Sub-line: "Mapping the hard terrain of the web since 1999. Now the map includes AI." Tombol/tautan: "Send me the hard part →" (pill hitam) dan "See the work". Gambar garis kontur/topografi samar mengisi latar hero, dengan marker crosshair/koordinat.
- [01] MANIFESTO — "FIG. 01 · WIREFRAME → PRODUCTION". Headline: "Keep the idea. Change what gets in its way." Paragraf (diringkas): agensi membawa ide; Kestrel Studio Works mengantarkannya melewati produksi secara utuh. Ilustrasi wireframe-ke-produksi ditampilkan (panel berlabel di replika).
- [02] SELECTED WORK — "CASE STUDIES AND FIELD REPORTS". Intro (diringkas): beberapa klien bisa disebutkan namanya, yang lain tetap rahasia, jadi entri itu menunjukkan bagaimana proyek dibangun. Carousel pinned yang digerakkan scroll dengan 4 slide, maju saat halaman di-scroll (bukan autoplay bertiming yang teramati):
  - 01 / 2026 — "coachlarenvale.example, restyled" — "LAREN VALE · PSYCHOLOGIST AND COACH, SALTMERE" — "WORDPRESS · SAGE · GSAP · LENIS". Screenshot situs tertanam menampilkan desain hijau/krem; swatch warna yang terlihat di screenshot itu berbunyi "#f6f1ea", "#22282a", "#2f5f5b". Tautan "Visit the site".
  - 02 / 2026 — "A retail site drawn from one letter" — "RETAIL · THROUGH AN AGENCY" — "WORDPRESS · GSAP · LENIS". Screenshot situs hijau gelap tertanam dengan motif "K" diagonal.
  - 03 / 2026 — "Image SEO that runs every day" — "MANUFACTURER · WORDPRESS" — "CODEWRIGHT CLI · MCP · SEARCH CONSOLE". Menampilkan nama file gambar yang diganti namanya (mis. "niche-keyword-product-front.jpg"), "alt ✓", "caption ✓", dan baris terminal "$ codewright › seo-images"; tombol "Rename another".
  - 04 / 2026 — "kestrelstudioworks.example, redesigned" — "OWN STUDIO · SALTMERE" — "ASTRO · GSAP · WEBGL". Skor Lighthouse mobile ditampilkan sebagai "98 HOME" dan "99 BLOG" (Sept 2026). Tautan "Read the case study". Tab bawah "Plot / Build / Live" dengan progress bar.
- [03] SERVICES — tautan "ALL SERVICES →". Tiga entri tertaut: "Web development for agencies" (tag "ASTRO", "GSAP", "WORDPRESS", "DRUPAL"); "AI for agencies" (tag "CODEWRIGHT CLI", "CUSTOM WORKFLOWS"); "AI in products" (tag "RAG", "AI SDK"). Masing-masing punya deskripsi satu baris (situs motion-heavy/build CMS; pelatihan Codewright CLI hands-on dan workflow kustom; chatbot/pencarian semantik yang berlandaskan konten klien).
- [04] HOW I WORK WITH AGENCIES — "UNDER NDA · ANONYMISED". Heading: "Your design on top. My code underneath." Empat langkah: "01 Brief" (panggilan, deck, batasan; balas dengan pertanyaan dan gambaran pertama scope); "02 Prototype" (interaksi sulit dijalankan di browser sebelum siapa pun jatuh cinta pada mock-up); "03 Build" (staging sejak hari pertama, daftar keputusan tertulis, tanpa big reveal); "04 Handover" (dokumen, pelatihan CMS, repo bersih).
- [05] FROM THE BLOG — tautan "ALL POSTS →". Tiga entri: "09 JUN 2025 Creating a custom n8n Node for WordPress: managing Custom Post Types — AI IN PRACTICE"; "21 APR 2025 How to Build a Desktop Kubernetes Cluster with Turing Pi 2 - part 2 — DEV"; "15 APR 2025 … part 1 — DEV".
- [06] NEXT — "30 MINUTES". Heading: "Tell me what you're building." Tautan: "Book a 30-min call ↗" dan "Or send a brief".
- Footer: teks outline besar "I do dev."; di atasnya "Got a brief that needs to move?" dan "Let's talk." Kolom: SITE (Work, Services, About, Blog); ELSEWHERE (LinkedIn, GitHub, RSS); CONTACT (Send a brief, Book a call). Baris privasi: "COOKIES 9 BANNERS 9 ADS 9", "PRIVACY SPEC · REV. 2026", tautan "READ THE COOKIE POLICY →". Baris bawah: "© 2026 Kestrel Studio Works · DESIGNED AND BUILT IN SALTMERE", "PRESS ⌥ G FOR THE GRID · ⌘K FOR EVERYTHING ELSE", tautan legal "PRIVACY / COOKIES / ACCESSIBILITY", dan "Awwwards Honors: see this site on Awwwards".
- /about: H1 "Hi, I'm Kestrel Studio Works. Freelance web & AI developer in Saltmere, building for creative agencies since 2004." Fakta: "BASED Saltmere, Lunaria", "FROM Corvello, Lunaria", "MODE Remote · by project", "STATUS Taking on new projects". Section: "[01] LONG STORY SHORT" ("I built my first website with tables." / "Twenty-seven years later, I still care where every cell ends up."), "[02] CHANGELOG" ("GIT LOG --REVERSE --ONELINE"), "[03] PRINCIPLES" ("Accessible." "Superfast." "Just cool."), "[04] TOOLBOX", "[05] OFF THE CLOCK", "[06] FAQ" (diperbarui 30 Sep 2026), "[07] NEXT" ("Now you know me. Your turn."). Halaman about hanya dibaca di bagian atas; isi Changelog, Toolbox, Off the clock dan FAQ tidak di-scroll masuk — replika menampilkan heading section + catatan belum terverifikasi visual penuh, isi tidak dikarang.
- /blog: H1 "Field notes.", sub-heading "A web development & AI blog, written from real agency projects." Statistik: "ENTRIES 09", "WORDS 11,952", "SINCE 2024", "LAST ENTRY 09 Jun 2025". Filter topik: "All 9, Dev 5, AI in practice 1, Reviews 1, Freelance 2". Entri terbaru #009 (09 Jun 2025, 4 min): "Creating a custom n8n Node for WordPress: managing Custom Post Types". Index mencantumkan 8 entri lebih lanjut: "How to Build a Desktop Kubernetes Cluster with Turing Pi 2 - part 2" (21 Apr 2025), "… part 1" (15 Apr 2025), dua entri freelance remote-work (bagian 1–2), "WordPress in 2025", UI tips, review Hidden Potential, dan "Hello World" (2024) — judul lengkap keempat entri terakhir tidak tercatat verbatim saat observasi; replika mencantumkan deskripsinya dengan catatan. Tema: Dev, AI in practice, AI for agencies ("FIRST ENTRY COMING SOON"), Reviews. Section subscribe: "No schedule. No newsletter spam." (RSS / LinkedIn). Replika tidak membuat halaman artikel individual.
- /contact: H1 "Let's talk.", sub-heading "A brief, a call or a plain email. I reply within 24 hours, Monday to Friday." (dengan caret ketik biru). Fakta: "EMAIL hello@kestrelstudioworks.example" (tombol Copy), "REPLY Within 24h · Mon–Fri", "LOCAL TIME 00:06 CET · off · reply tomorrow", "STATUS Taking on new projects". Tombol: "Write a brief ↓", "Book a 30-min call". Section lebih lanjut tercantum (tidak di-scroll masuk): "[01] THE BRIEF" ("≈ 2 MIN · 6 FIELDS", "Tell me what you're building. I'll tell you what it takes."), "[02] PREFER TO TALK?" ("VIDEO CALL · 30 MIN", "Thirty minutes. No slides."), "[03] WHAT HAPPENS NEXT" (4 langkah), "[04] ELSEWHERE" (4 kanal), "[05] BEFORE YOU WRITE" (diperbarui 30 Sep 2026). Form brief di /contact TIDAK di-scroll masuk saat observasi — replika menampilkan heading section + catatan tidak terverifikasi visual penuh; field form tidak dikarang. Jam lokal di /contact live (JS, Europe/Madrid — "LOCAL TIME 00:06 CET · off · reply tomorrow" sebagaimana terlihat).
- /pricing dan /careers: 404 kustom identik — "✗ BUILD FAILED · SHEET 404 · EXIT 404" (untuk /pricing; "COMPILING SHEET 404_" untuk /careers), H1 "This sheet was never drawn.", "The link is broken or the page moved during the redesign. The router has a few guesses." Panel terminal: "~/kestrelstudioworks.example · ROUTER", "$ GET /pricing" (atau "$ GET /careers"), "✗ 404 route not found · 20 routes checked", saran bernomor (cari di situs untuk "pricing" — 0 hasil, "Try 'ai', 'astro' or 'kubernetes'"; baca blog /blog/; tulis ke Kestrel Studio Works /contact/; pulang /), "404" outline besar dalam frame blueprint bergaris putus-putus.
- Harga: TIDAK ADA harga, angka mata uang, tarif atau biaya di mana pun di homepage atau di salah satu kelima path (bagian atas tiap halaman; section bawah kontak/form kontak tidak dibaca). Angka yang terlihat adalah tanggal, koordinat, counter token/ms, hitungan (09 entri blog, 11,952 kata), skor Lighthouse 98/99, dan "20 routes checked".

## §8. KOMPONEN & INTERAKSI

- Loader saat load pertama dan setelah reload: layar hitam dengan persentase yang menghitung (97% terlihat) sebelum hero muncul.
- Headline hero/kontak muncul dengan efek mengetik dan caret biru yang berkedip.
- Section Selected Work pinned dan 4 slide-nya maju dengan scrolling; persentase ruler header naik saat halaman di-scroll (25%, 38%, 63% terlihat).
- Garis kontur/grid samar dan marker crosshair adalah bagian dari artwork hero.
- Jam lokal di /contact live ("LOCAL TIME 00:06 CET · off · reply tomorrow").
- Tidak ada video autoplay yang terlihat. Tidak ada carousel yang terlihat maju sendiri.
- Theme toggle, kontrol warna aksen dan command palette ⌘K tidak digunakan saat observasi.
- Semua durasi tidak ditiming.

## §9. ALUR

- Form brief di /contact tidak di-scroll masuk saat observasi; field form tidak dibaca. Tidak ada form yang diisi atau dikirim. Tidak ada alur lain.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, angka mata uang, tarif atau biaya di build.
- Tidak ada halaman /pricing atau /careers yang termuat (keduanya 404 kustom).
- Tidak ada halaman artikel blog individual (hanya index 9 entri).
- Tidak ada video autoplay atau carousel yang maju sendiri di build.
- Tidak ada dialog cookie.
- Tidak ada alur sign-in, pembelian, form terkirim atau checkout di halaman ini.

## §12. YANG BELUM PASTI

- Tautan tidak diklik (termasuk "Visit the site", "Read the case study", "Book a 30-min call", "Send a brief", tautan footer/sosial dan saran 404), jadi tujuannya tidak diperiksa.
- Halaman kontak hanya dibaca di bagian atas; field form brief dan section "[03] WHAT HAPPENS NEXT / [04] ELSEWHERE / [05] BEFORE YOU WRITE" tidak di-scroll masuk atau dibaca.
- Halaman about hanya dibaca di bagian atas; isi Changelog, Toolbox, Off the clock dan FAQ tidak di-scroll masuk.
- Index blog di bawah entri terbaru dan section layanan/proses/blog homepage dibaca dari data halaman dan pass singkat di layar, bukan dari jeda visual section demi section yang lambat di setiap baris.
- Theme toggle, kontrol warna aksen dan command palette ⌘K tidak digunakan.
- Jam lokal /contact hanya tercatat satu pembacaan (00:06 CET); perilaku live antar pass tidak terverifikasi.
- Durasi loader dan semua durasi gerakan tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader hitam dengan counter % | Page load | Layar hitam 'PLOTTING kestrelstudioworks.example' dengan persentase menghitung (97% terlihat) sebelum hero muncul — di replika loader tampil dengan counter naik lalu menghilang | counter count 1.1s var(--ease-in-out) forwards; keluar lift 0.9s var(--ease-in-out) delay 1.2s (.preloader); durasi total tampil loader tidak tercatat | V |
| 2 | Headline efek mengetik + caret biru berkedip | Page load | Headline hero/kontak muncul dengan efek mengetik dan caret biru yang berkedip — di replika efek mengetik JS + caret berkedip | caret blink 1.1s step-end (4 kedip, .gen-caret.is-idle); durasi efek mengetik tidak tercatat (JS) | V |
| 3 | Selected Work pinned, 4 slide maju saat scroll | Scroll | Section pinned dan 4 slide-nya maju saat halaman di-scroll — di replika carousel scroll JS + tab 'Plot / Build / Live' + progress bar | tidak tercatat | V |
| 4 | Ruler header persentase scroll naik | Scroll | Persentase ruler header naik saat halaman di-scroll (25%, 38%, 63% terlihat) — di replika ruler JS mengikuti progres scroll | tidak tercatat | V |
| 5 | Jam lokal /contact live | Page load | Jam lokal 'LOCAL TIME 00:06 CET · off · reply tomorrow' — hanya satu pembacaan tercatat; live antar pass tidak terverifikasi | tidak tercatat | B |
| 6 | Theme toggle | Klik | Theme toggle tidak digunakan saat observasi | tidak tercatat | B |
| 7 | Kontrol warna aksen | Klik | Kontrol warna aksen tidak digunakan saat observasi | tidak tercatat | B |
| 8 | Command palette ⌘K | Klik | Command palette ⌘K tidak digunakan saat observasi | tidak tercatat | B |
| 9 | Form brief /contact | Scroll | Form brief di /contact tidak di-scroll masuk saat observasi — field form tidak dibaca | tidak tercatat | B |
| 10 | Section Changelog/Toolbox/Off the clock/FAQ /about | Scroll | Section tidak di-scroll masuk saat observasi — isinya tidak dibaca | tidak tercatat | B |
| 11 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat | tidak tercatat | X |
| 12 | Carousel maju sendiri | Page load | TIDAK ADA carousel yang maju sendiri — slide maju saat scroll | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
