# SPESIFIKASI REPLIKA — Bramble Labs 59 (#778, Lapa, batch 156)

## 1. IDENTITAS
- Situs: Bramble Labs 59 — https://bramblelabs59.example (alamat tugas https://bramblelabs59.example GAGAL DNS; situs live ada di bramblelabs59.example)
- Nomor: #778 (fase 2 Lapa)
- Folder: `lapa/Bramble Labs 59/`
- Judul tab homepage: "Bramble Labs 59 / Design studio for funded tech teams"

## 2. RINGKASAN
Bramble Labs 59 adalah studio desain produk dan brand senior untuk funded tech teams, berbasis di Dubai, dipimpin Chris Brammell. Situs bersih abu-abu muda dengan teks hitam: nav pill sticky, bottom bar sticky, H1 "Your senior design function", kartu layanan, work grid dengan 4 reel video autoplay, carousel testimoni, tabel perbandingan, statistik. /pricing redirect ke /approach (tanpa harga); /blog 404; /contact redirect ke /book (kalender gagal load); /careers live dengan 2 lowongan. TIDAK ADA cookie dialog.

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK): nav pill dengan logo mark, "Work", "Services", "Studio", tombol hitam "Get started".
- Bottom bar sticky: "Your senior design function", "hello@bramblelabs59.example", "Based in Dubai, working worldwide".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #000, #d9d9d9, #6f6f6f, #fafafa, #e0e0e0, #7c5cfa.
- Font (terminal): a pixel-raster display serif, a geometric sans, a monospace, a neo-grotesk display sans.
- Ukuran teks (terminal): H1 var(--type-hero) 56px desktop / 40px mobile, line-height 1.05, letter-spacing -.042em, weight 500. Radius tersering: 999px, 8px, 50%, 4px. Breakpoint: 820px, 980px, 640px. prefers-reduced-motion: 9 aturan (5 reduce).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Your senior design function" ("senior" gaya script kontras); copy "We are a senior product and brand studio for funded teams."; tombol "See the work" / "Get started"; intro "We turn funded teams' thinking into products people can actually use. No juniors, no templates, no rebriefs — just senior people, shipping with you."; strip logo klien: Nolla, Vocalis AI, Pellar, Crest Chain, Common Drift, Nuvault, Rova, Etherline.
2. "Design that holds up in the build." — kartu layanan "What we do": "Brand and launch", "Design engineering", "Design systems", "Websites", "Product design" (strategy and architecture to screens and states), "AI products".
3. "See the work." — 10 item kerja (lihat §7) + tombol "See all work".
4. "What founders say." — carousel testimoni (3, tanpa nama individu; teks quote TIDAK dibangun).
5. "How we work" — langkah: "A week of working together", "We start with your thinking", "We take the lead", "Built-in feedback loops", "You only pay for the days you use", "A team that gets up to speed fast".
6. "What's it like to hire us, instead?" — tabel "Bramble Labs 59" vs "A senior designer" vs "A design agency" ("From day one", "Fixed rate", "No setup or recruitment").
7. "Bramble Labs 59 in brief." — statistik "20+ years of combined experience", "50+ teams worked with", "$400M+ raised by clients".
8. CTA — "Working on something that deserves better design?"
9. Footer dengan wordmark raksasa "Bramble Labs 59".

## 6. HARGA & STATISTIK
- TIDAK ADA harga, rentang harga, day rate, atau jumlah mata uang di halaman mana pun. "We charge by the day, not the hour." (tanpa angka).
- Statistik teks: "20+ years of combined experience", "50+ teams worked with", "$400M+ raised by clients". Angka kerja: Nolla "$7.7M Series A", Vocalis AI "$100M ARR", Pellar "$15M+ raised", Crest Chain "$8M raised", Nuvault "$5M raised", Common Drift "1,000+ members".
- Mata uang hanya simbol "$"; TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Your senior design function" (level 1; "senior" gaya script kontras).
- H2 (berurutan): "Design that holds up in the build.", "See the work.", "What founders say.", "How we work", "What's it like to hire us, instead?", "Bramble Labs 59 in brief.", "Working on something that deserves better design?", footer "Bramble Labs 59", "Contact", "Follow".
- Work grid (10 item): Nolla — "Banking for under 18s", "$7.7M Series A"; Vocalis AI — "Voice AI platform", "$100M ARR"; AI content platform — "Turns text prompts into full video ads"; Relayer — "AI voice agents for businesses"; Pellar — "Crypto infrastructure", "$15M+ raised"; ROVA — "AI investment analyst"; Crest Chain — "Blockchain infra", "$8M raised"; Etherline — "Decentralised exchange"; Nuvault — "Security data platform", "$5M raised"; Common Drift — "Crypto education", "1,000+ members".
- Animasi/gerakan: kartu layanan masuk blur/lalu tajam saat scroll; setiap kartu kerja mengembang hampir selebar penuh saat masuk viewport (showcase scroll-driven yang di-pin, satu reel proyek per satu waktu: Nolla, Vocalis AI, AI content platform, Relayer, Pellar, ROVA, Crest Chain, Etherline, Nuvault, Common Drift); 4 reel kerja adalah video autoplay muted tanpa kontrol player. Logo strip tampak statis.
- Testimoni: 3 quote pendek yang diringkas di laporan, diatribusikan ke founder di Nolla, Vocalis AI dan Nuvault — teks quote TIDAK dibangun; dibangun sebagai panel nama perusahaan + catatan "Quote text not verified".
- Cookie dialog: TIDAK ADA — saat load, scroll, maupun setelah reload. Hanya tautan "Cookies" di footer.
- Video: 4 video homepage (reel kerja) autoplay muted. Gambar decode normal (9 di atas halaman).
- Loading/kegagalan: alamat tugas bramblelabs59.example mula-mula gagal DNS (3 percobaan), lalu situs termuat di bramblelabs59.example; reload kembali ke atas halaman yang sama; TIDAK ADA spinner atau gambar rusak.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Page enter (seluruh halaman) | animation page-enter .7s var(--ease-out) both ada di CSS | cubic-bezier(.22, 1, .36, 1) (--ease-out) | terverifikasi |
| 2 | Header (sticky nav pill) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Kartu layanan blur→tajam saat scroll | transition transform .62s var(--motion-curve) ada di CSS | cubic-bezier(.2, 1, .25, 1) (--motion-curve) | terverifikasi |
| 4 | Kartu kerja mengembang saat scroll | transition transform .62s var(--motion-curve) ada di CSS | cubic-bezier(.2, 1, .25, 1) (--motion-curve) | terverifikasi |
| 5 | Reel kerja (video autoplay) | 5 <video> di HTML mentah (muted, loop, playsinline, preload=none); 4 reel autoplay teramati di browser | tidak tercatat | terverifikasi |
| 6 | Carousel testimoni | animation quote-wait 7s linear forwards ada di CSS | linear | terverifikasi |
| 7 | Hero H1 (text reveal) | animation text-reveal-failsafe 0s 3s forwards ada di CSS; durasi reveal tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Tombol/hover | transition background-color var(--hover-fade) (.22s ease) ada di CSS | ease | terverifikasi |
| 9 | Cookie | 6× "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | tidak terverifikasi |
| 10 | Kalender /book (spinner loading) | spinner loading teramati di browser; kalender tidak pernah termuat (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header nav pill sticky + bottom bar sticky.
- Kartu layanan (blur→tajam) dan kartu kerja (mengembang) — scroll-driven.
- Reel video kerja sebagai panel berlabel (bukan &lt;video&gt;).
- Carousel testimoni: 3 panel perusahaan + catatan "Quote text not verified".
- Tabel perbandingan 3 kolom.
- Kalender /book sebagai panel blank + spinner (gagal load).

## 9. SUBPAGE
- /pricing — REDIRECT ke https://bramblelabs59.example H1: "We work as your senior design function." H2: "How we work", "Two ways teams bring us in", "Common questions.", "Working on something that deserves better design?". Copy: "Our approach is built around trust. You give us your thinking, we turn it into a product." Proses "01 Discovery", "02 Design", "03 Build", "04 Launch"; model "Dedicated" ("A small team working with you every day.") dan "Flexible" ("Book time as you need it, with no lock-in."); "We charge by the day, not the hour." FAQ "Common questions." — "Is this a design subscription?", "How do we start working together?", "Do you offer a trial?", "Who is on the team?", "Do you work with startups or only funded teams?", "How fast can we start?", "What if we need to pause?" (jawaban TIDAK tercatat). Tombol: "Book a call", "Get started", "Send us a message", "See the work". TIDAK ADA video, iframe, cookie dialog, atau kegagalan load.
- /about — live. H1: "A design studio for funded tech teams." H2: "Directed by Chris Brammell.", "Based in Dubai, working worldwide.", "From the first decision to the shipped screen.", "AI makes the work faster. It doesn't make the decisions.", "A base in Dubai.", "Working on something that deserves better design?". Copy: "We help funded teams get from decision to shipped product, without the overhead of a big agency or the risk of a single hire."; "Bramble Labs 59 is a studio led by Chris Brammell, who previously led design at a Dubai-based exchange and worked with funded teams across the UK, the US, Europe and the Middle East."; "Why teams hire us" — "Small, senior, remote."; proses "01 Decide", "02 Build", "03 Ship"; "AI makes the work faster. It doesn't make the decisions."; "Tools we use" — "Figma, Cursor, ChatGPT, Perplexity, Framer, Slack and Asana — used to deliver the work faster, not to replace the thinking."; "Bramble Labs 59 OS — A clear working method…"; "This site — Built in Framer…". Penutup: "Chris Brammell, Founder and creative director". Statistik 20+/50+/$400M+ yang sama (dengan angka gambar lebih rendah yang sama). TIDAK ADA video, iframe, cookie dialog, atau kegagalan load.
- /blog — 404. H1: "This page isn't here." Copy: "It may have moved. These will get you back on track." Tombol: "Get started", "See the work", "Design engineering". H2 hanya footer. TIDAK ADA daftar blog atau post. Navigasi footer memakai "Notes" bukan blog (tautan tidak diikuti).
- /contact — REDIRECT ke https://bramblelabs59.example H1: "Pick a time to talk." H2: "Prefer email?". Eyebrow "Book a call"; "Find a time that suits you, and we will talk through your project and the best way to work together."; tab "Book a call" (terpilih) dan "Send a message"; "Prefer email? Write to us at hello@bramblelabs59.example."; "We reply to every message within one working day." Tombol: "Book a call", "Send a message". KEGAGALAN: area kalender di bawah tab kosong putih dengan spinner loading kecil di tengah + teks "If the calendar doesn't load, open it directly." — masih kosong dengan spinner terlihat saat observasi ulang ~1 menit kemudian. TIDAK ADA kalender dan TIDAK ADA elemen iframe di data halaman. TIDAK ADA cookie dialog.
- /careers — live. H1: "Design the products that don't have patterns yet." H2: "Currently hiring", "Senior people, written updates, real ownership.", "A short process, built around real work.", "Working on something that deserves better design?". Copy: "Bramble Labs 59 is a senior design studio for funded teams. Small, senior and remote, led by Chris Brammell." Dua lowongan, keduanya "Contract, part-time to start · Remote": "Senior product designer" — "Lead client projects end to end. Own the work, guide one or two designers, and be the design lead clients work with day to day."; "Visual and brand designer" — "Shape how our clients look and feel: brand identities, visual systems, websites and launch work, alongside the product team." Gaya kerja: "01 / Async-first" (komunikasi tertulis di Slack, sebagian overlap jam Dubai, UTC+4), "02 / Ownership", "03 / Standards" (detail 02–03 TIDAK tercatat). Proses hiring: "01 / Your work" (portofolio; "Chris reads every application."), "02 / A conversation", "03 / A paid trial", "04 / Onboarding" ("we lock in your rate and days, add you to Slack and Asana, and put you on a live project."). "Not seeing a role that fits? Send your work to hello@bramblelabs59.example anyway." Tombol: "View open roles", "Send us your work". TIDAK ADA video, iframe, cookie dialog, atau kegagalan load.

## 10. FOOTER
- Lihat §7. Footer: H2 "Bramble Labs 59", "Contact", "Follow"; "© Bramble Labs 59 Studio Limited"; "hello@bramblelabs59.example"; tautan "Cookies"; wordmark raksasa "Bramble Labs 59".

## 11. ALUR PENGGUNA
- Hero → layanan → kerja → testimoni → cara kerja → perbandingan → ringkasan → CTA → footer.
- /pricing → /approach; /blog → 404; /contact → /book; /about, /careers → live.

## 12. YANG BELUM PASTI
- Domain tugas bramblelabs59.example GAGAL DNS (Chrome: "bramblelabs59.example's DNS address could not be found"); situs live di bramblelabs59.example; percobaan bramblelabs59.example /about, /contact semuanya mendarat di homepage bramblelabs59.example dengan path hilang.
- 5 <video> di HTML mentah (4 reel + 1 ai-content-post.mp4); 1 <iframe> = a tag manager tersembunyi; 0 "loader"; 6× "cookie" di HTML mentah.
- Selisih angka: elemen gambar membawa angka lebih rendah ("12+", "30+", "$240M+"; Nolla $4.6M vs teks $7.7M; Vocalis AI $60M vs $100M; Pellar $10M+ vs $15M+; Crest Chain $5M vs $8M; Nuvault $3M vs $5M; Common Drift 600+ vs 1,000+) — dibangun angka TEKS yang terlihat; penyebab (mis. counter animasi) tidak bisa dipastikan dari observasi still.
- Laporan menyebut "five steps" untuk "How we work" tapi mendaftar 6 item — keenamnya dibangun seperti terdaftar.
- Isi sel tabel perbandingan untuk kolom "A senior designer" dan "A design agency" TIDAK tercatat — dibangun sebagai "—" + catatan.
- Jawaban FAQ /approach (7) TIDAK tercatat — dibangun sebagai catatan.
- Detail "Ownership" dan "Standards" di /careers TIDAK tercatat — dibangun sebagai catatan.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/0B/1X); sel Durasi/Easing terisi: 15.
