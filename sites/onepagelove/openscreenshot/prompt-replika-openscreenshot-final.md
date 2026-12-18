# PROMPT FINAL REPLIKA — Note & Type Lab

- URL: https://notetypelab.example
- Jenis situs: landing ekstensi browser (screenshot full-page, open-source, satu halaman + blog + support)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website Note & Type Lab (https://notetypelab.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: Note & Type Lab
- URL: https://notetypelab.example
- Jenis situs: landing ekstensi browser — ekstensi gratis open-source untuk screenshot full-page di Chrome dan Firefox (capture, annotate, export image/PDF, record tab), semuanya berjalan lokal, tanpa akun, tanpa upload, tanpa watermark, berlisensi MIT; plus API screenshot hosted opsional (Note & Type Lab Cloud) dan tool CLI/MCP untuk script dan AI agent
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Full-Page Screenshots for Chrome & Firefox — Note & Type Lab"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + blog + support + Cloud (subdomain terpisah). Empat sub-path standar (/pricing, /about, /contact, /careers) menampilkan halaman error 404 browser.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing (domain utama) | /pricing | Diketik langsung — 404 halaman error browser ("This notetypelab.example page can't be found", "HTTP ERROR 404", tombol "Reload"); tidak ada halaman pricing di domain utama |
| About | /about | Diketik langsung — 404 halaman error browser yang sama; tidak ada halaman About khusus di nav atau footer; padanan live terdekat: homepage + "GitHub" di footer |
| Blog & guides | /blog | Diketik langsung — LIVE, redirect ke https://notetypelab.example (trailing slash); H1 "Make screenshots useful." |
| Contact | /contact | Diketik langsung — 404 halaman error browser yang sama; tidak ada contact form; padanan live terdekat: https://notetypelab.example (H1 "Support & FAQ") |
| Careers | /careers | Diketik langsung — 404 halaman error browser yang sama; tidak ada link careers/jobs di nav atau footer; padanan live terdekat: catatan "Contribute" di halaman support ("the extension is MIT licensed. Pull requests are welcome.") |
| Support & FAQ | /support | Link footer "Support & FAQ" — live, H1 "Support & FAQ" |
| Cloud pricing | https://notetypelab.example | Link "Cloud" di header homepage — subdomain terpisah, BUKAN halaman /pricing domain utama; H1 "Simple, metered pricing." |

Catatan peta situs:

- Tidak ada sign-in di situs utama dan tidak ada yang dicoba.
- Link footer lain (Docs, Use cases, Alternatives, Roadmap, Compare, Privacy, MIT License) tidak dibuka — tujuan tidak terverifikasi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam / abu-abu sangat gelap | #111111 | Teks utama, heading |
| Abu-abu | #6B7280 | Teks sekunder |
| Abu-abu muda | #F5F5F4 | Latar kartu / section |
| Biru | #2563EB | Link / tombol aksen (perkiraan visual) |
| Hitam | #000000 | Tombol utama "Add to Chrome" (perkiraan visual) |

## §4. TIPOGRAFI

- Font display: grotesque besar (teramati) untuk H1 "Full-page screenshots. Fully local. Private. Easy to use."
- Font isi: sans-serif (teramati), berat regular.
- Font mono: monospace (teramati) untuk perintah CLI "npx Note & Type Lab shot https://notetypelab.example --out shot.png --full".
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu halaman panjang; header satu baris: logo "Note & Type Lab" kiri, "Cloud", tombol "Add to Chrome" kanan.
- Hero: H1 besar, subtext, dua tombol ("Add to Chrome", "View on GitHub"), tab hero 5 item, screenshot hero.
- Section berurutan: strip statistik, screenshot hero, testimoni, fitur (3 kartu), privacy (tabel), link compare, developers, FAQ (accordion), CTA 3 langkah, catatan penutup.
- Footer multi-kolom: kolom merek, Product, Project, "MORE BY @notetypelab", Language (11 bahasa).

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Header — logo "Note & Type Lab", "Cloud", tombol "Add to Chrome"
2. Hero — H1 "Full-page screenshots. Fully local. Private. Easy to use."; subtext "Capture pages in Chrome or Firefox. Add annotations, then save an image or PDF. No account required."; tombol "Add to Chrome", "View on GitHub"; tab hero "Capture", "Annotate", "Export", "Record", "CLI & MCP"
3. Strip statistik — "95 stars on GitHub", "1k users on the Chrome Web Store", "72 users on Firefox Add-ons", "5-star rated on the Chrome Web Store", "MIT licensed", "Works offline"
4. Screenshot hero — "Screenshots feature OpenTechCheck, our website technology lookup tool." / "Visit OpenTechCheck"
5. Testimoni — "David Mackinnon, Chrome Web Store review", "· 5/5"
6. Fitur — "Capture a page or region", "Edit before you share", "Record a browser tab"
7. Privacy — "Your captures stay on your device." + tabel (Account/None, Upload/None, Telemetry/None, Watermark/None, Host permissions at install/None, License/MIT)
8. Link compare — "Compare Note & Type Lab, GoFullPage, and FullPage Capture"
9. Developers — "Capture screenshots from scripts and AI agents." ("4.9k downloads on npm", "npx Note & Type Lab shot https://notetypelab.example --out shot.png --full"); "Document incidents", "Capture pages in CI"
10. FAQ — "Frequently asked questions" (8 pertanyaan)
11. CTA — "Take your first screenshot" (langkah: "Add it to your browser", "Capture a page", "Edit and save")
12. Catatan penutup — "Screenshots work on desktop Firefox, Chrome, Edge, Brave, Arc and other Chromium browsers. Recording is Chrome-only."
13. Footer — merek, Product, Project, "MORE BY @notetypelab", Language

### Blog & guides (/blog/)

1. H1 "Make screenshots useful."
2. Subtext: "Capture a page, explain a problem, or automate a repeatable workflow. Start with the task you need to finish."
3. Section "Everyday screenshots" — 4 judul artikel
4. Section "Developers & agents" — 2 judul artikel

### Support & FAQ (/support)

1. H1 "Support & FAQ"
2. Subtext: "Answers to common questions, known limitations, and how to get help."
3. Rute kontak: "Open a GitHub issue" ("github.com/pghqdev/Note & Type Lab/issues"), "Leave a review" di "Chrome Web Store"
4. Catatan "Contribute": "the extension is MIT licensed. Pull requests are welcome."

### Cloud pricing (https://notetypelab.example — subdomain terpisah)

1. H1 "Simple, metered pricing."
2. Subtext: "Failed renders and cache hits are free. Overage bills per extra render, capped by you."
3. Plan: "Free" ("Free", "100 renders/mo"); "Starter" ("$9/mo", "2,000 renders/mo", "$0.006/extra render", "Coming soon"); "Growth" ("$29/mo", "10,000 renders/mo", "$0.004/extra render", "Coming soon"); "Scale" ("$99/mo", "50,000 renders/mo", "$0.003/extra render", "Coming soon")
4. Tombol: "Start free"
5. Catatan: "Annual billing = 10 months. Prices in USD. Cancel anytime from the dashboard."

## §7. PER SECTION

### Homepage — Header

- Logo teks "Note & Type Lab" (kiri).
- Link "Cloud" (tengah/kanan).
- Tombol "Add to Chrome" (kanan).
- Tidak ada alamat email di header.

### Homepage — Hero

- H1: "Full-page screenshots. Fully local. Private. Easy to use."
- Subtext: "Capture pages in Chrome or Firefox. Add annotations, then save an image or PDF. No account required."
- Tombol: "Add to Chrome", "View on GitHub" (tujuan keduanya tidak dibuka — Chrome Web Store, GitHub, Firefox Add-ons).
- Tab hero (5): "Capture", "Annotate", "Export", "Record", "CLI & MCP" — switching tab TIDAK diuji.

### Homepage — Strip statistik

- "95 stars on GitHub", "1k users on the Chrome Web Store", "72 users on Firefox Add-ons", "5-star rated on the Chrome Web Store", "MIT licensed", "Works offline".

### Homepage — Screenshot hero

- Teks: "Screenshots feature OpenTechCheck, our website technology lookup tool."
- Link: "Visit OpenTechCheck" (tidak dibuka).

### Homepage — Testimoni

- "David Mackinnon, Chrome Web Store review", "· 5/5" (isi kutipan testimoni tidak tercatat).

### Homepage — Fitur

- Tiga kartu: "Capture a page or region", "Edit before you share", "Record a browser tab" (deskripsi kartu tidak tercatat).

### Homepage — Privacy

- Heading: "Your captures stay on your device."
- Tabel (2 kolom, 6 baris): "Account" / "None", "Upload" / "None", "Telemetry" / "None", "Watermark" / "None", "Host permissions at install" / "None", "License" / "MIT".

### Homepage — Link compare

- Link teks: "Compare Note & Type Lab, GoFullPage, and FullPage Capture" (halaman tujuan tidak dibuka).

### Homepage — Developers

- Heading: "Capture screenshots from scripts and AI agents."
- "4.9k downloads on npm", perintah CLI: "npx Note & Type Lab shot https://notetypelab.example --out shot.png --full".
- "Document incidents", "Capture pages in CI" (detail tidak tercatat).

### Homepage — FAQ

- Heading: "Frequently asked questions" (8 pertanyaan).
- Satu pertanyaan yang tercatat: "Is my data sent to a server?" — jawaban TIDAK dibuka.
- 7 pertanyaan lain TIDAK tercatat judulnya (bukan karangan — lihat §12).

### Homepage — CTA

- Heading: "Take your first screenshot".
- Tiga langkah: "Add it to your browser", "Capture a page", "Edit and save".

### Homepage — Catatan penutup

- "Screenshots work on desktop Firefox, Chrome, Edge, Brave, Arc and other Chromium browsers. Recording is Chrome-only."

### Homepage — Footer

- Kolom merek: "Note & Type Lab" / "Free, open-source screenshots for Chrome and Firefox." / "© 2026 Note & Type Lab" / "@notetypelab" / "FEATURED ON Index by Dodo Payments".
- Product: "Docs", "Blog & guides", "Use cases", "Full-page screenshots by browser", "Alternatives", "Roadmap", "Support & FAQ", "Compare", "Note & Type Lab Cloud".
- Project: "GitHub", "MIT License", "Privacy".
- "MORE BY @notetypelab": "OpenTechCheck", "HN Terminal", "Minimalist Notes", "Musing", "Support Open-Source".
- Language: "English", "Deutsch", "Español", "Français", "Italiano", "日本語", "한국어", "Português (Brasil)", "Русский", "简体中文", "繁體中文" (hanya English yang terverifikasi).
- Tidak ada alamat email di footer.

### Blog & guides (/blog/)

- H1: "Make screenshots useful."
- Subtext: "Capture a page, explain a problem, or automate a repeatable workflow. Start with the task you need to finish."
- Section "Everyday screenshots": "How to take a full-page screenshot in Chrome", "How to save a full-page screenshot as a PDF", "How to redact sensitive information in a screenshot", "Full-page screenshot extensions compared (2026)".
- Section "Developers & agents": "Take website screenshots from the command line", "Set up a local screenshot MCP server for an AI agent".
- Isi artikel individual TIDAK dibaca.

### Support & FAQ (/support)

- H1: "Support & FAQ".
- Subtext: "Answers to common questions, known limitations, and how to get help."
- Rute kontak: "Open a GitHub issue" ("github.com/pghqdev/Note & Type Lab/issues"), "Leave a review" di "Chrome Web Store".
- Footer Cloud juga mencantumkan "hello@notetypelab.example" dan "Report a problem" (halaman Cloud tidak dibuka penuh).
- Catatan "Contribute": "the extension is MIT licensed. Pull requests are welcome."

### Cloud pricing (subdomain)

- H1: "Simple, metered pricing."
- Subtext: "Failed renders and cache hits are free. Overage bills per extra render, capped by you."
- Plan "Free": "Free", "100 renders/mo".
- Plan "Starter": "$9/mo", "2,000 renders/mo", "$0.006/extra render", "Coming soon".
- Plan "Growth": "$29/mo", "10,000 renders/mo", "$0.004/extra render", "Coming soon".
- Plan "Scale": "$99/mo", "50,000 renders/mo", "$0.003/extra render", "Coming soon".
- Tombol: "Start free".
- Catatan: "Annual billing = 10 months. Prices in USD. Cancel anytime from the dashboard."
- Homepage Cloud: "Start free — 100 renders/mo".
- Harga ekstensi browser: "Free", "Free and open source", "No account required" (tidak ada harga lain di situs utama).

### Halaman 404 browser (/pricing, /about, /contact, /careers)

- Teks halaman error browser: "This notetypelab.example page can't be found", "No webpage was found for the web address: https://notetypelab.example" (URL berubah per path), "HTTP ERROR 404", tombol "Reload".
- Bukan halaman 404 custom situs — ini halaman error browser yang ditampilkan situs live.

## §8. KOMPONEN & INTERAKSI

- Tab hero (5 tab): kontrol tab; switching TIDAK diuji — perilaku switching tidak terverifikasi.
- Accordion FAQ ("+" icon): kontrol lipat/buka; jawaban TIDAK dibuka — perilaku ekspansi tidak terverifikasi.
- Tombol "Add to Chrome" / "View on GitHub": link keluar (Chrome Web Store, GitHub, Firefox Add-ons); tujuan tidak dibuka.
- Switch bahasa (11 bahasa): hanya English yang terverifikasi; versi bahasa lain tidak dibuka.
- Link footer: Docs, Use cases, Alternatives, Roadmap, Compare, Privacy, MIT License, dan link "MORE BY @notetypelab" — tujuan tidak dibuka.
- Tidak ada form, tidak ada cookie banner, tidak ada pop-up, tidak ada modal di halaman mana pun yang dikunjungi.
- Tidak ada loader, tidak ada video, tidak ada carousel, tidak ada marquee, tidak ada counter, tidak ada efek typing.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tab hero berganti (Capture / Annotate / Export / Record / CLI & MCP) | Klik tab hero | Tab ada sebagai kontrol; switching tidak diuji — animasi switching tidak terverifikasi | 140ms, cubic-bezier(.2, 0, 0, 1) (transisi warna tombol tab hero; pergantian konten tab tidak ada durasi di CSS) | B |
| 2 | Accordion FAQ terbuka | Klik pertanyaan FAQ ("+" icon) | Accordion ada sebagai kontrol; jawaban tidak dibuka — animasi ekspansi tidak terverifikasi | tidak tercatat | B |
| 3 | Switch bahasa (11 bahasa) | Klik bahasa di footer | Hanya English yang terverifikasi; versi bahasa lain tidak dibuka | tidak tercatat | B |
| 4 | Alur Cloud "Start free" | Klik "Start free" di pricing Cloud | Alur sign-in, akun, atau pembayaran tidak diuji | tidak tercatat | B |
| 5 | Loader / preloader muncul | Page load | TIDAK ADA spinner, animasi logo, atau loading screen di load awal maupun kedua reload; konten langsung ter-render | tidak tercatat | X |
| 6 | Video diputar | Otomatis / klik | TIDAK ADA elemen video atau video player embedded di homepage, blog, support, Cloud, atau pricing Cloud | tidak tercatat | X |
| 7 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 8 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 9 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 10 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |
| 11 | Scroll-reveal / fade saat scroll | Scroll | Section tampil statis saat scroll; TIDAK ADA fade atau reveal yang teramati | tidak tercatat | X |

Documented: 0 movement(s). Not observed: 11 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://notetypelab.example — dicek terminal 27 Nov 2026, homepage 118.047 byte, CSS 0 file eksternal + 1 blok `<style>` inline, total 61.034 karakter.
- Font: Inter (body/display) + JetBrains Mono (mono); file woff2: `inter-latin-400-normal.woff2`, `inter-latin-500-normal.woff2`, `inter-latin-600-normal.woff2`, `jetbrains-mono-latin-500.woff2`.
- Warna token: `--ink` #17171a, `--ink-2` #55555c, `--ink-3` #6e6e76, `--paper` #fff, `--paper-dim` #f6f6f7, `--slab` #17171a, `--accent-ink` #1967d2, `--border` #898992, `--rule` #e9e9ec.
- Prompt box / elemen utama: tidak ada form/prompt box di situs ini; tombol tab hero (`.hero-tab`) memakai `transition: color var(--dur-fast) var(--ease)`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi umum (tombol/link) | 140ms (fast) / 240ms (mid) / 520ms (slow) | cubic-bezier(.2, 0, 0, 1) | inline `<style>` (`--dur-fast:.14s`, `--dur-mid:.24s`, `--dur-slow:.52s`, `--ease`) |
  | Tombol tab hero (`.hero-tab`, warna) | 140ms | cubic-bezier(.2, 0, 0, 1) | inline `<style>` |
  | Scroll-reveal (`.reveal`) | tanpa durasi ms (scroll-linked) | linear | inline `<style>` (`animation: linear both reveal-in view()`; keyframe `reveal-in`: opacity 0→1, translateY(14px)→none) |
  | FAQ (`details`/`summary`) | tidak ada transisi di CSS | — | inline `<style>` |
- Layout & mobile: container `.container-wide` max-width 1040px; hero max-w 1200px; konten max-w 720px; H1 `clamp(2.625rem, 1.4rem + 5vw, 4.5rem)` = 42px → 72px, weight 800, line-height 1.05; breakpoint width<=620px, >=720/760/860/1000/1089px; radius `--r-lg` 16px, `--r-full` 9999px; `prefers-reduced-motion: reduce` ada (animation/transition dimatikan).
- Yang BELUM TERAMATI: keyframe `reveal-in` ada di CSS tapi class `.reveal` TIDAK dipakai elemen homepage mana pun (0 pemakaian di HTML mentah) — konsisten dengan observasi browser (section tampil statis); durasi switching konten tab hero, ekspansi FAQ, dan switch bahasa tidak ada di CSS (FAQ memakai `details`/`summary` native tanpa transisi).

## §9. ALUR

### Membuka blog

1. Ketik /blog → redirect ke https://notetypelab.example (trailing slash) → H1 "Make screenshots useful."

### Membuka pricing Cloud

1. Klik "Cloud" di header homepage → subdomain notetypelab.example → /pricing → H1 "Simple, metered pricing."

### Membuka halaman 404 browser

1. Ketik /pricing, /about, /contact, atau /careers → halaman error browser "HTTP ERROR 404" + tombol "Reload".

## §10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader / preloader.
- Tidak ada video (elemen video maupun embedded) di halaman mana pun yang dikunjungi.
- Tidak ada cookie banner / pop-up / modal / form (newsletter maupun kontak) di halaman mana pun yang dikunjungi.
- Tidak ada halaman pricing di domain utama (hanya 404 browser); pricing hanya ada di subdomain Cloud.
- Tidak ada halaman About khusus; tidak ada halaman Careers/jobs; tidak ada contact form.
- Tidak ada carousel, marquee, counter, efek typing, atau scroll-reveal.
- Tidak ada alamat email di footer situs utama.

## §12. YANG BELUM PASTI

- 7 dari 8 pertanyaan FAQ (selain "Is my data sent to a server?") tidak tercatat judulnya; jawaban semua FAQ tidak dibuka.
- Isi kutipan testimoni David Mackinnon tidak tercatat (hanya nama + "· 5/5").
- Deskripsi tiga kartu fitur ("Capture a page or region", "Edit before you share", "Record a browser tab") tidak tercatat.
- Detail "Document incidents" dan "Capture pages in CI" tidak tercatat.
- Isi artikel blog individual tidak dibaca.
- Tujuan "Add to Chrome" / "View on GitHub" (Chrome Web Store, GitHub, Firefox Add-ons) tidak dibuka.
- Halaman Docs, Use cases, Alternatives, Roadmap, Compare, Privacy, MIT License tidak dibuka.
- Tombol Cloud "Start free", "API docs", "Dashboard", "Status" tidak diuji; alur install, sign-in, akun, atau pembayaran tidak diuji.
- Link "Visit OpenTechCheck" tidak dibuka.
- Versi bahasa non-Inggris tidak dibuka.
- Layout mobile/tablet tidak terverifikasi.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
