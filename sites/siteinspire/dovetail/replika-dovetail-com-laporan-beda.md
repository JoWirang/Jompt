# Laporan Beda — Driftless Lab (replika vs situs asli)

- **URL:** https://driftlesslab.example
- **JENIS SITUS:** SaaS riset pelanggan
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-14-siteinspire (laporan-inspeksi-batch-14.md) + replika-dovetail-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Pricing | Hero, produk, cerita | Foto / screenshot produk asli (panel interface abu-abu muda / putih dengan aksen berwarna, foto pelanggan) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Hero | Headline dengan kata-kata terakhir bergaya pixelated / blocky dekoratif + tekstur karakter/simbol abu-abu samar | Kata-kata terakhir headline memakai gaya monospace dengan letter-spacing (pendekatan deskriptif); tekstur karakter latar tidak direplika | Ukur gaya pixelated dan tekstur latar dari situs asli bila memungkinkan | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif / serif / monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Modal "Introducing Digital Twins" | Modal muncul di load 1; pada reload tidak tampil di foreground | Modal tampil saat load dan bisa ditutup dengan tombol "Close" (tidak ada logika reload) | Amati perilaku modal di kunjungan ulang dan samakan | Low |
| 5 | Homepage | Hero | Urutan animasi panel "Feed the facts machine" / "Customer Success Twin" dengan timing asli | Panel tampil statis lengkap (urutan chat tidak dianimasikan bertahap); durasi tidak tercatat di observasi | Ukur urutan dan durasi animasi panel dari situs asli bila memungkinkan | Low |
| 6 | Semua | Semua | Homepage + halaman Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage, Pricing | Semua | Durasi / easing transisi dan reveal saat scroll persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Banner atas: "ASK. NEVER GUESS. INTRODUCING DIGITAL TWINS →" + tombol "Dismiss banner".
- Header: nav "Product", "Solutions", "Resources" (dropdown tertutup), "Enterprise", "Customers", "Pricing"; kanan "Log in", "Book a demo".
- Modal load 1: "Introducing Digital Twins" / "Talk to your customers, without talking to your customers." / "Build a portfolio of Digital Twins to pressure-test ideas, run sales role plays, and run ultra fast interviews on real evidence, not vibes." / "Build a Digital Twin" / "Explore Digital Twins" / "See what's new" / "Driftless Lab" / "ASK. NEVER GUESS." / "NEW".
- Hero: "The Customer Context Layer that turns every sales call, support ticket, and user interview into context for agents, each linked to underlying evidence and revenue impact." + tombol "Book a demo" / "Start free trial" + badge "G2 / CAPTERRA / TRUSTRADIUS" + panel "Feed / the / facts / machine / Customer Success Twin / Which accounts are at risk this quarter? / Corvel Health. Their champion left in August, and the new stakeholder has asked about cost per seat on every call since. Get their VP Product in the room before renewal. / 5 sources from Sales calls and Customer success / Chat with Customer Success Twin / Stop".
- "Build your customer context layer" + body verbatim.
- "Turn every customer interaction into context" + 3 sub-judul + body "Connect 30+ sources, including Gong, Salesforce Service Cloud, Qualtrics, Google Play Store, and G2 reviews..." + "Explore integrations".
- Cerita Renato Leite (Head of Research Ops, Itaú Unibanco) + "30hrs / Weekly time saved per user / A full workweek back, every week. Powered by AI analysis." + "Download the Forrester Total Economic Impact™ Study".
- "Turn raw data into rich context" + body + daftar "MULTIMODAL DATA PROCESSING" 10 item lengkap + daftar singkat "INDEXATION / CLASSIFICATION / SYNTHESIS / EMBEDDING / ENRICHMENT / REDACTION / TRANSCRIPTION / TRANSLATION / DIARIZATION / OCR".
- "Put the customer in every prompt" + body + 4 sub-poin + "Build a portfolio of evergreen Digital Twins..." + "Explore Digital Twins".
- Cerita Kevonte Mitchell (Staff UX Researcher, Okta) + "66% / Faster shipping / Faster from discovery to delivery—without sacrificing quality."
- "Make your software self improving" + body + 5 langkah 01–05 lengkap.
- "Govern customer context at scale" + body + 6 sub-poin lengkap (Multiplayer AI, Built-in privacy, Shared standards, Predictable token usage, Granular permissions, Enterprise-grade security).
- "In their words, not ours / See all stories" + 6 cerita pelanggan (Renato Cerqueira Leite, Martin Jerkovic, Craig Boustred, Constance Docos, Matthew Klopfenstein, Danielle Reid) dengan judul dan kutipan verbatim; catatan duplikasi kartu/caption dicatat.
- Penutup "The best never guess".
- Footer: 8 kolom (PLATFORM 11 link, ROLES 6, USE CASES 3, RESOURCES 7, COMPARISONS 13, CUSTOMERS 8, CONTACT 2, COMPANY 2) + "© 2026 Driftless Lab RESEARCH PTY. LTD." + "COOKIE PREFERENCES" + "LEGAL & PRIVACY" + "FOLLOW US" (LinkedIn, X, Instagram, YouTube).
- Halaman Pricing: "Pricing | Driftless Lab One", headline "Turn customer context into your competitive edge" + body + "THE BEST NEVER GUESS", logo Amazon/Toyota/Canva/Ford/Notion, "Choose your Driftless Lab One plan", 3 kartu plan (Bronze 5 users "$4,800 a year" + "credits at 15c each" + tombol "Coming soon" disabled; Silver 25+ users + "Talk to sales"; Gold 100+ users + 30-day free trial + "Talk to sales"), catatan "Additional users available on Silver and Gold plans. Gold includes a 30-day free trial.", seksi-seksi, "Pay only for the work that gets done" (3 baris kredit), "You stay in control" / "Get an estimate" / "Learn how credits work", penutup terpotong di "Start a free 30-d[ay trial]", "FAQs" 9 pertanyaan tanpa jawaban (terpotong).
- Tidak ada form yang diisi; "Log in" tidak dipakai; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi dropdown nav "Product", "Solutions", "Resources" (tidak dibuka).
- Alur "Book a demo", "Start free trial", "Log in", "Explore integrations", "Explore Digital Twins", "Download the Forrester Total Economic Impact™ Study" (tidak diklik).
- Isi halaman nav "Enterprise", "Customers" dan halaman cerita pelanggan (tidak dibuka).
- Teks penutup halaman Pricing setelah "Start a free 30-d[ay trial]" (terpotong).
- Jawaban 9 pertanyaan "FAQs" halaman Pricing (terpotong).
- Perilaku modal di kunjungan berikutnya setelah reload.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
