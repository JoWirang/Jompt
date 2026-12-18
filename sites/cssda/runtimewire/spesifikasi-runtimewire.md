# Spesifikasi — Halcyon Co West (batch 244, #1218)

Situs: https://halcyoncowest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://halcyoncowest.example — judul "Halcyon Co West: Breaking tech news. Before everyone else.".
- Tidak ada banner cookie, modal, pop-up, dinding sign-in, atau pemeriksaan bot yang SEEN; header memuat "SIGN IN" (tidak diblokir, tidak diklik); "Cookie settings" listing-only di footer.
- Banner giveaway hitam SEEN di atas sepanjang waktu: "Extended through Nov. 30: Win an NVIDIA DGX Spark" + "Enter free"; bar "The Daily Briefing" dengan kolom email, "SUBSCRIBE", "or", "USE GOOGLE".
- Fixed: header atas (logo Halcyon Co West, search, kontrol tema, "SIGN IN"), baris navigasi utama ("PRO", "Today", "Top", "Latest", "Investigations", "AI", "Startups", "Originals", "More", "RSS"), banner giveaway hitam di bawahnya; bar Daily Briefing ikut ter-scroll.
- H1 beranda: "HoneyBook names Fiverr and Artlist veteran Amit Ashkenazi as CFO" (SEEN); sub-copy diringkas: Amit Ashkenazi akan memimpin keuangan, strategi, dan pemasaran saat platform usaha kecil milik Oz Alon menata ulang di sekitar AI; "Published 12 minutes ago • 3 min read"; foto besar orang-orang di workshop/kafe; di kanan "Editor's picks" dengan sepuluh judul cerita + thumbnail.
- Heading beranda: H2 "Archive95 preserves 268,205 early web pages and media from 37 sources" (SEEN); H2 "Editor's picks" (SEEN); H3 "INVESTIGATIONS" (SEEN); enam H4 investigasi (SEEN); H3 "Stories" (SEEN) + "No Stories were published in the last 24 hours." + H4 "LEADING ALL OF Halcyon Co West" + "READING STREAK" (SEEN); H2 "Found something worth covering?" (SEEN); H4 "LATEST FUNDINGS" / "AI INFRA STATUS" / "FUNDING HEATMAP" (SEEN); H2 "Join Halcyon Co West — it's free." (SEEN); H2 "Halcyon Co West Pro" + H3 "Put Halcyon Co West to work." (SEEN); H2 "LATEST TECH FUNDINGS" (SEEN); H2 "AI INFRA STATUS" (instance kedua, SEEN); H2 "MORE TECH NEWS FROM OUR NETWORK" (SEEN); footer H2 "Get the latest tech news" (SEEN), H3 "The Daily Briefing" (SEEN), H4 "Company" / "Sections" / "Resources" / "Editorial" / "Follow us" (SEEN); footer H3 "Editor's picks" + H4 "The Daily Briefing" listing-only; heading duplikat bawah ("Editor's picks" / "Investigations" / "Stories" / "LATEST FUNDINGS") listing-only.
- Fitur: berita HoneyBook CFO, cerita Archive95, sepuluh "Editor's picks", enam "INVESTIGATIONS", kanal "Halcyon Co West LIVE" 24/7, buletin "The Daily Briefing", aplikasi Halcyon Co West ("Listen when you're too busy to read"), giveaway NVIDIA DGX Spark ("Enter free", "No purchase necessary"), Halcyon Co West Pro ("Put Halcyon Co West to work." / "Instant feeds, model comparisons and the full newsletter").
- Harga: tidak ada harga yang SEEN; satu-satunya harga di listing adalah Halcyon Co West Pro "$12/month. Cancel anytime." (listing-only, tidak SEEN); jumlah pendanaan di bawah "LATEST FUNDINGS" (misalnya $700M, €1M, $1.2B) adalah jumlah putaran pendanaan, BUKAN harga produk; penawaran pembaca SEEN: "Already pay for The Information PRO? Get a year of Halcyon Co West Pro, no card required."
- Testimoni: tidak ada; nama leaderboard di bawah "LEADING ALL OF Halcyon Co West" (Wall 17, Aivo Värk, Shanti Harris, Juan Carlos, Kevin Liang) adalah leaderboard pembaca, BUKAN testimoni.
- Footer SEEN: "hello@halcyoncowest.example", "hello@halcyoncowest.example", "hello@halcyoncowest.example", "© 2026 Halcyon Co West, Inc. All rights reserved.", "Breaking tech news. Before everyone else.", "Halcyon Co West is an independent startup and technology publication based in Austin, Texas and San Francisco, California." / "Send news, corrections, and tips to hello@halcyoncowest.example." Tidak ada alamat pos, tidak ada telepon.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe ("Halcyon Co West LIVE" / "Watch live" SEEN tetapi tidak ada elemen video yang terdaftar, tidak ada video yang dikonfirmasi).

## §2 Struktur halaman
- `index.html` — beranda (header + nav + banner giveaway fixed + bar briefing + featured H1 + Archive95 + Editor's picks + Investigations + Stories/leaderboard + LIVE panel + "Found something worth covering?" + fundings + join + Pro + app + latest fundings + network + footer).
- `pricing.html` — halaman 404 (tanpa H1; ASCII "404" + "THE PAGE YOU ARE LOOKING FOR DOESN'T EXIST OR HAS BEEN MOVED." + "RETURN TO THE MAINFRAME").
- `about.html` — halaman ABOUT (H1 "Original reporting on the systems reshaping technology." + breadcrumb + tab + iklan Carbon + ringkasan + pendiri Ryan Merket).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman CONTACT (H1 "Get in touch" + tab "WORK WITH US" + lokasi + "Email is the fastest way in, and a human decides on corrections." + "News tips & story ideas" / "Corrections" → hello@halcyoncowest.example).
- `careers.html` — halaman CAREERS (H1 "Help us cover the founders the press keeps missing." + tab "WORK WITH US" + peran "ROLE 01 · CONTRACT" — "Startup News Writer").
- `style.css` — gaya (header fixed; banner giveaway hitam; tema terang).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header (logo Halcyon Co West, search, kontrol tema, "SIGN IN"), baris nav (PRO, Today, Top, Latest, Investigations, AI, Startups, Originals, More, RSS), banner giveaway hitam, bar "The Daily Briefing".
- H1 SEEN: "HoneyBook names Fiverr and Artlist veteran Amit Ashkenazi as CFO".
- Ringkasan: Halcyon Co West adalah publikasi startup dan teknologi independen yang meliput berita AI dan ekonomi startup — berita utama, investigasi, pendanaan, kanal live, buletin harian, dan penawaran Pro.
- Heading dalam urutan halaman (SEEN kecuali dicatat listing-only): H1 HoneyBook CFO; H2 Archive95; H2 "Editor's picks"; H3 "INVESTIGATIONS"; enam H4 investigasi; H3 "Stories"; H4 "LEADING ALL OF Halcyon Co West"; H4 "READING STREAK"; H2 "Found something worth covering?"; H4 "LATEST FUNDINGS" / "AI INFRA STATUS" / "FUNDING HEATMAP"; H2 "Join Halcyon Co West — it's free."; H2 "Halcyon Co West Pro"; H3 "Put Halcyon Co West to work."; H2 "LATEST TECH FUNDINGS"; H2 "AI INFRA STATUS" (kedua); H2 "MORE TECH NEWS FROM OUR NETWORK"; footer H2 "Get the latest tech news"; footer H3 "The Daily Briefing"; footer H4 "Company" / "Sections" / "Resources" / "Editorial" / "Follow us".
- Sepuluh judul "Editor's picks" tidak dinamai di laporan observasi — tidak ada judul yang dibangun.
- Enam investigasi (H4): "ChatGPT code warns linking an ad account could lock your business admins out"; "SCOOP: ChatGPT code reveals OpenAI's desktop editor for business AI agents"; "SCOOP: OpenAI adds a remote switch for how Codex models run agent teams"; "SCOOP: ChatGPT code reveals a hidden editor for text inside images"; "Duffy's FAA removed contract requirements for Peraton, whose lobbyist was his former aide"; "WARNING: Grok Bot's new X switch says the reading bill is yours".
- Leaderboard ("LEADING ALL OF Halcyon Co West"): Wall 17, Aivo Värk, Shanti Harris, Juan Carlos, Kevin Liang.
- Harga: "$12/month. Cancel anytime." (listing-only, Halcyon Co West Pro). Jumlah pendanaan BUKAN harga.
- Testimoni: TIDAK ADA.
- Footer: tiga alamat email + "© 2026 Halcyon Co West, Inc. All rights reserved." + tagline + deskripsi lokasi.
- Area kosong: ruang putih kosong besar di bawah "Stories", area pendanaan/heatmap, dan bagian Pro; tidak ada pesan error.

## §4 Sub-halaman
- /pricing: TANPA H1 (NONE). Angka ASCII "404" SEEN + "THE PAGE YOU ARE LOOKING FOR DOESN'T EXIST OR HAS BEEN MOVED." + "RETURN TO THE MAINFRAME"; retry identik. Tidak ada harga.
- /about: H1 "Original reporting on the systems reshaping technology." (SEEN); breadcrumb "PUBLICATION / ABOUT" dengan tab "About", "In Public", "The Machine", "FAQ", "Funding & Independence"; iklan Carbon "NVIDIA L4 GPUs. 5-second cold starts. Scale to zero when idle."; pendiri Ryan Merket dinamai di listing di bawah atas; berbasis Austin + San Francisco; bootstrapped/founder-funded.
- /blog: TANPA H1 (NONE). Bentuk 404 identik dengan /pricing; retry identik.
- /contact: H1 "Get in touch" (SEEN); label "WORK WITH US" dengan tab "Advertise", "Advertiser portal", "Partnerships", "Contact", "Submit News", "Careers"; lokasi "AUSTIN, TEXAS · SAN FRANCISCO, CALIFORNIA"; independen, dipimpin pendiri Ryan Merket; "Email is the fastest way in, and a human decides on corrections."; "News tips & story ideas" dan "Corrections" keduanya memberi "hello@halcyoncowest.example".
- /careers: H1 "Help us cover the founders the press keeps missing." (SEEN); tab "WORK WITH US" yang sama dengan "Careers" disorot; mempekerjakan penulis kontrak (pendiri/startup/venture tahap awal, dibayar per post yang diterbitkan, byline nyata, di mana saja, jam sendiri); peran pertama "ROLE 01 · CONTRACT" — "Startup News Writer", "What you'll cover" dimulai dari putaran seed dan Series A.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 18 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan yang dapat diverifikasi dari still — tidak ada durasi.
- Loading: pemuatan pertama foto featured berupa blank abu-abu besar + thumbnail Editor's picks blank abu-abu (11 pending, 0 decoded); setelah scrolling + Home ter-load (11 decoded, 0 pending); ruang putih kosong besar di bawah "Stories", area funding/heatmap, dan bagian Pro, tanpa pesan error. Varian reload: atas tidak berubah, foto featured ter-load; cek gambar setelah reload 9 pending (thumbnail kolom kanan), 2 decoded.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Inter (sans), Newsreader (serif editorial), JetBrains Mono, Georgia serif.
- Warna: --color-bg #0a0a0f; --color-text #0a0a0f; --color-accent #f97316; --color-line #e5e5ea; --color-panel #f5f5f7; --color-muted #55555e.
- Kelas durasi Tailwind: 100/150/200/300/500/700/1000.
- Posisi: hanya utilitas .fixed/.sticky Tailwind (tidak ada aturan position khusus header yang teridentifikasi).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): rw-river-pop .26s ease-out; rw-river-fresh .48s cubic-bezier(.2,.8,.2,1); rw-badge-stamp .52s cubic-bezier(.2,.9,.3,1.2) .12s; pro-rise .7s cubic-bezier(.2,.8,.2,1); caret-blink 1.25s ease-out infinite; rw-caret-blink 1.1s step-end infinite; pulse-dot 1.6s ease-in-out infinite; ticker 60s linear infinite; pro-ring-spin 6s linear infinite; nfo-flicker 6s steps(40,end) infinite; xp-frame-ping 2.6s ease-out infinite; xp-badge-shimmer 2.8s ease-in-out infinite; lc-ping 1.6s cubic-bezier(0,0,.2,1) infinite; lc-rise .26s cubic-bezier(.2,.8,.2,1); quick-summary-open .42s cubic-bezier(.16,1,.3,1); quick-summary-spin .28s linear infinite; rw-river-tick 5s linear; accordion-down/up .2s ease-out; enter/exit .15s ease.
- Transisi: border-color .15s; grid-template-rows .36s cubic-bezier(.22,1,.36,1); opacity .1s ease-out / .3s ease-in .1s / .6s ease-out + transform .6s cubic-bezier(.2,.8,.2,1); transform .24s ease.
- prefers-reduced-motion: ADA (12 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (fixed) | tidak tercatat (header fixed teramati di browser; tidak ada aturan position khusus header yang teridentifikasi di CSS — hanya utilitas .sticky/.fixed Tailwind) | tidak tercatat | Belum terverifikasi |
| 2 | Ticker (60 detik) | 60 detik (ticker 60s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Cincin Pro (pro-ring-spin) | 6 detik (pro-ring-spin 6s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Kursor berkedip (caret-blink) | 1,25 detik (caret-blink 1.25s ease-out infinite, terverifikasi di CSS) | ease-out | Terverifikasi |
| 5 | Animasi masuk cerita (rw-river-pop) | 0,26 detik (rw-river-pop .26s ease-out both, terverifikasi di CSS) | ease-out | Terverifikasi |
| 6 | Animasi cerita baru (rw-river-fresh) | 0,48 detik (rw-river-fresh .48s cubic-bezier(.2,.8,.2,1) both, terverifikasi di CSS) | cubic-bezier(.2, .8, .2, 1) | Terverifikasi |
| 7 | Transisi umum (border-color) | 0,15 detik (transition border-color .15s, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (12 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 18 `<img>` di HTML mentah.
- Area kosong: ruang putih kosong besar di bawah "Stories", area funding/heatmap, dan bagian Pro; tidak ada pesan error.

## §10 Testimoni
- TIDAK ADA testimoni. Nama leaderboard (Wall 17, Aivo Värk, Shanti Harris, Juan Carlos, Kevin Liang) adalah leaderboard pembaca, BUKAN testimoni — tidak ada teks kutipan yang dibangun.

## §11 Harga
- TIDAK ADA harga yang SEEN. Harga listing-only: Halcyon Co West Pro "$12/month. Cancel anytime." — dibangun sebagai harga listing dengan catatan §12.
- Jumlah pendanaan ($700M, €1M, $1.2B) adalah jumlah putaran pendanaan, BUKAN harga produk — tidak dibangun sebagai harga.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 ("Halcyon Co West", teks logo) vs browser H1 "HoneyBook names Fiverr and Artlist veteran Amit Ashkenazi as CFO" — H1 browser di-render JS; build mengikuti browser (H1 HoneyBook CFO), menunggu Moy.
- Raw vs browser — Pro price: "$12/month" TIDAK ADA di HTML mentah — dibangun sebagai harga listing, menunggu Moy.
- Raw vs browser — LIVE: "Halcyon Co West LIVE" TIDAK ADA di HTML mentah; area "Halcyon Co West LIVE" / "Watch live" SEEN tetapi tidak ada elemen video di listing — dibangun sebagai panel berlabel, bukan pemutar video.
- Raw vs browser — video/iframe: 0/0 di listing dan mentah — sama.
- Harga Halcyon Co West Pro "$12/month. Cancel anytime." listing-only (tidak SEEN di screenshot) — dicatat di sini dan di laporan-beda.
- Tidak ada literal "USD" di situs ini; harga "$12/month" memakai simbol "$" dan ditulis apa adanya.
