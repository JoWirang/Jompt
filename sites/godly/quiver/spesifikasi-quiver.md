# SPESIFIKASI REPLIKA — PixelDrift North

- URL: https://pixeldriftnorth.example (tidak ada redirect yang teramati)
- JENIS SITUS: RSS reader app — homepage panjang (hero gelap + 11 section terang) + kelima sub-page halaman 404 generik
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual; nilai CSS terukur ada di prompt-final (INSPEKSI TERMINAL).

## §1. IDENTITAS

- Nama situs: PixelDrift North
- URL: https://pixeldriftnorth.example
- Judul tab homepage: "PixelDrift North: the RSS reader for everything you follow"
- Bahasa: Inggris.
- Jenis: homepage panjang (12 section) + /pricing, /about, /blog, /contact, /careers semuanya halaman 404 generik (tanpa header/nav/hero/footer PixelDrift North).

## §2. PETA SITUS

- / (homepage) — LOADED: Hero / Why PixelDrift North / Sources / Filters / Watch, read, listen / Reading List / Devices / Small things / Sync / Pricing / FAQ / Final call-to-action / Footer.
- /pricing — 404 (judul tab "404: NOT_FOUND", H1 "This page doesn't exist").
- /about — 404 (identik, request ID berbeda).
- /blog — 404 (identik, request ID berbeda).
- /contact — 404 (identik, request ID berbeda).
- /careers — 404 (identik, request ID berbeda).

## §3. PALET WARNA

- Hero: gelap charcoal/hitam (#0b0c0e / #111214).
- Badan halaman di bawah hero: terang (pale grey/putih #f2f4f7 / #ebecf0).
- Aksen: emas/kuning #ffc73d (outline tombol "Get PixelDrift North", pill).
- Teks: hitam #111214 di atas terang; putih di atas gelap; abu #606872 / #7e828c.
- Header saat scroll: pill hitam mengambang membulat.
- Final CTA: gelap dengan pola arrow/PixelDrift North samar.

## §4. HEADER

- Sticky, dan berubah bentuk saat scroll.
- Di atas homepage, di atas hero gelap, header full-width dan transparan: kiri "Features", "Sources", "Sync", "Pricing"; tengah wordmark/logo "PixelDrift North"; kanan tombol ikon bulan berlabel "Switch to dark appearance" dan pill button outline emas "Get PixelDrift North".
- Nav link menunjuk anchor homepage: Features /#features, Sources /#sources, Sync /#sync, Pricing /#pricing.
- Sekali di-scroll ke bawah, item yang sama mengecil menjadi pill hitam membulat mengambang yang compact, di tengah atas, berisi "PixelDrift North", "Features", "Sync", "Pricing", ikon bulan dan "Get PixelDrift North". Tetap terlihat di atas sampai ke footer.
- Halaman utama di bawah hero terang (pale grey/putih), sementara hero sendiri gelap charcoal/hitam. Label tombol "Switch to dark appearance" menunjukkan situs dalam tampilan terang, dengan hero gelap by design.
- Tidak ada announcement bar.
- TIDAK ada header PixelDrift North di kelima halaman 404 — halaman error generik putih polos tanpa header, nav, hero, footer, gambar atau harga.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — pill eyebrow di atas heading, dengan ikon RSS: "RSS reader for iPhone, iPad and Mac". H1 persis: "All your sources. None of the noise." — "None" italic serif; sisanya bold sans-serif. Copy hero: "Blogs, YouTube, podcasts, Bluesky and Mastodon in one Timeline, with no algorithm and no clutter." Visual hero: tiga mockup iPhone di tengah, menampilkan timeline/feed, dikelilingi label pill kecil mengambang, termasuk "Podcasts", "Bluesky", "Science", "Read Later", "Mastodon", "Long Reads", "Tech", "Music", "YouTube", "Blogs", "Climate" dan "Timeline". Pill di tepi memudar/blur. Ponsel tengah menampilkan feed items; ponsel samping menampilkan list berjudul "Timeline" dan "Blogs". Tombol/link hero: tidak ada tombol App Store di viewport hero pertama. Tepat di bawah ponsel, pada langkah scroll pertama, muncul "Download on the App Store" (badge App Store) dan baris "Free with up to 12 feeds. Sync servers are free and unlimited."
2. "Why PixelDrift North" — H2 "No feed is better than yours." Copy, diringkas: tidak butuh algoritma lain yang memutuskan apa yang penting; PixelDrift North mengutamakan sumbermu dan menyingkir. Tiga kartu di bawahnya: "Follow anyone" — "Blogs, newsletters, YouTube channels, podcasts, Bluesky and Mastodon accounts. If it publishes, PixelDrift North can follow it." Link: "Learn more". "Filter out the noise" — "Mute a topic, a source, or a phrase. Your feed shows what you care about and nothing you don't." Link: "See how filters work" (ke /#filters). "Never lose your place" — "Reading position, folders, and saved stories sync across iPhone, iPad, and Mac — pick up exactly where you left off." Link: "Learn more about sync" (ke /#sync). Tiap kartu punya gambar phone-mockup di bawah copy-nya.
3. Sources — H2 "Follow anyone. Even the ones without feeds." Copy, diringkas: kebanyakan reader hanya mengikuti RSS; PixelDrift North juga mengikuti channel YouTube, podcast dan akun sosial, mengubah semuanya jadi satu timeline bersih. Tiga poin: "YouTube" — "Videos appear in your timeline like any other post — watch without leaving the app." "Podcasts" — "New episodes show up automatically, with summaries so you can decide what's worth your time." "Bluesky & Mastodon" — "Your social feeds, without the doomscroll. Just the accounts you chose, in order." Gambar di kanan: ponsel menampilkan layar follow YouTube, "Follow The Verge", "1,243,000 subscribers", dan feed items.
4. Filters — H2 "Filters that actually work." Copy, diringkas: mute topik, sumber atau satu frasa; PixelDrift North menghapusnya sebelum mencapai timeline, tanpa willpower. Tiga poin: "Filter by topic" — "Hide sports, politics, crypto, or any topic you name. PixelDrift North learns what to skip." "Filter by source" — "Mute a noisy source for a day, a week, or forever. One tap, and it's gone." "Filter by keyword" — "Block a phrase, a team name, or a spoiler. Your feed stays yours." Gambar di kiri: ponsel menampilkan chip filter seperti "NFL", "Politics", "Crypto" dan muted stories.
5. Watch / read / listen — H2 "Watch, read, listen — without leaving the app." Copy, diringkas: video YouTube diputar di timeline, artikel terbuka di reader bersih, dan podcast disertai transkrip dan AI summaries. Checklist: "In-app YouTube playback", "Clean article reader with adjustable type", "Podcast transcripts and summaries", "Save anything for later, offline". Gambar di kanan: ponsel dengan video player dan panel "Reading List".
6. Reading List — H2 "Read what matters, when you have time." Copy, diringkas: simpan artikel, video dan podcast ke Reading List; PixelDrift North memperkirakan waktu baca dan mengurutkan semuanya berdasarkan berapa lama, sehingga bisa menemukan yang pas dengan momenmu. Visual: tab waktu "15 min", "30 min", "60 min", list berjudul "Read 15 minutes" dengan item seperti "Apple's new MacBook Air is the best laptop for most people" (12 min), dan panel "Saved / 12 saved".
7. Devices — H2 "One library, on every device." Copy, diringkas: PixelDrift North berjalan native di iPhone, iPad dan Mac; feed, folder, filter dan posisi baca tetap sync, tanpa akun dan tanpa cloud lock-in. Tiga kartu: "iPhone" — "Your timeline, in your pocket."; "iPad" — "Bigger screen, same feed."; "Mac" — "Full power on the desktop." Di bawahnya: "Native app, built for Apple platforms", "Syncs with iCloud — no account needed", "Works offline, everywhere".
8. Small things — H2 "The small things, handled." Copy, diringkas: reader yang ditinggali harus terasa effortless; PixelDrift North memperhatikan detail. Enam item: "Smart summaries" — "Every story gets a one-line summary, so you know what it's about before you open it." "OPML import" — "Bring your feeds from Reeder, NetNewsWire, or Feedly in seconds." "Keyboard shortcuts" — "Navigate, save, and mark as read without touching the mouse." "Custom themes" — "Light, dark, or sepia — pick a look that fits your mood." "Full-text search" — "Search every article you've ever saved, instantly." "Share sheets" — "Send stories to Notes, Reminders, or anywhere else in one tap."
9. Sync — H2 "Sync that respects your privacy." Copy, diringkas: tanpa akun, tanpa tracking, tanpa iklan; feed sync lewat iCloud, dan satu-satunya yang meninggalkan perangkat adalah yang dibutuhkan untuk menjaga perangkat tetap sync. Tiga kolom: "No account required" — "Start reading in seconds. No email, no password, no profile." "iCloud sync" — "Feeds and reading position sync across your devices, encrypted in transit." "No tracking" — "PixelDrift North doesn't track what you read, who you follow, or how you use it." Gambar: banner "iCloud Sync" — "Your feeds, in sync."
10. Pricing — H2 "Simple pricing, forever." Copy, diringkas: mulai gratis, upgrade saat siap; tiap plan adalah one-time purchase, tanpa subscription, renewal atau kejutan. Toggle "Monthly" / "Yearly -10%" dan tiga kartu $0 / $29 / $99 seperti di §6.
11. FAQ — H2 "Questions, answered." Intro: "Everything else you're wondering about PixelDrift North." Delapan pertanyaan, berurutan: "Can I import my feeds from another reader?", "Do I need an account to use PixelDrift North?", "Does PixelDrift North work offline?", "Which platforms does PixelDrift North support?", "Is there really no subscription?", "What can I follow with PixelDrift North?", "How do filters work?", "Can I try PixelDrift North for free?" Secara visual hanya yang pertama expanded, menampilkan: "Yes. Export an OPML file from Reeder, NetNewsWire, Feedly or any other reader and open it in PixelDrift North. Your folders, feeds, and read states come with it." Tujuh lainnya hanya menampilkan pertanyaan dan chevron; jawabannya ada di page text tetapi tidak visibly expanded, dan tidak diklik untuk mengembangkannya. Ringkasnya, jawaban-jawaban itu: tidak butuh akun (iCloud sync saja); artikel, video dan podcast di-cache untuk dibaca offline; PixelDrift North berjalan native di iPhone, iPad dan Mac; ini one-time purchase termasuk update mendatang; mengikuti blog, newsletter, YouTube, podcast, Bluesky dan Mastodon; filter mute topik, sumber atau keyword; dan versi gratis mencakup sampai 12 feeds dengan basic filters dan iCloud sync.
12. Final call-to-action — H2 "Fill your PixelDrift North." Copy: "Your sources are waiting. Download PixelDrift North and start reading what actually matters." Tombol/link: "Download on the App Store" dan "See Pricing" (ke /#pricing). Di bawahnya: "Free with up to 12 feeds. Sync servers are free and unlimited." Section ini gelap, dengan pola arrow/PixelDrift North samar di latar.
- Footer: di paling bawah, latar terang: logo "PixelDrift North" di kiri, dan baris link di kanan: "Features", "Sync", "Pricing", "FAQ", "Support", "Press", "Privacy", "Terms". Di bawahnya: "© 2026 Snooty Fox LLC." dan "Made for people who still like the open web." Page text juga mencantumkan "Follow us on" dengan "X" dan "Mastodon"; keduanya tidak jelas terlihat sebagai teks di screenshot footer (mungkin hanya ikon), jadi dicatat dari page text saja. Tujuan link footer, dari halaman (tidak diklik): Features /#features, Sync /#sync, Pricing /#pricing, FAQ /#faq, Support mailto:hello@pixeldriftnorth.example, Press mailto:hello@pixeldriftnorth.example, Privacy /privacy, Terms /terms.

## §6. HARGA & STATISTIK

- Free: "$0" — "For trying PixelDrift North" — "Up to 12 feeds", "Basic filters", "iCloud sync", "Ad-free reading" — tombol "Download Free".
- Plus: "$29" — "One-time payment" — "For serious readers" — "Unlimited feeds", "Advanced filters & rules", "AI summaries", "Full-text search", "Custom themes", "Priority support" — tombol "Get PixelDrift North Plus".
- Lifetime: "$99" — "One-time payment" — "Pay once, own it forever" — "Everything in Plus", "All future updates", "Early access to new features", "Lifetime support" — tombol "Get PixelDrift North Lifetime".
- Di atas kartu ada toggle "Monthly" / "Yearly -10%", meski ketiga kartu menampilkan harga one-time. Toggle tidak diklik, jadi tidak dapat diverifikasi apakah toggle mengubah harga.
- Juga di hero dan final call-to-action: "Free with up to 12 feeds. Sync servers are free and unlimited."
- Tidak ada harga lain yang terlihat di homepage.

## §7. DETAIL HOMEPAGE

- Hero: pill eyebrow "RSS reader for iPhone, iPad and Mac" dengan ikon RSS; H1 "All your sources. None of the noise."; copy; tiga mockup iPhone di tengah dengan pill label mengambang ("Podcasts", "Bluesky", "Science", "Read Later", "Mastodon", "Long Reads", "Tech", "Music", "YouTube", "Blogs", "Climate", "Timeline"); "Download on the App Store" + "Free with up to 12 feeds. Sync servers are free and unlimited." di bawah ponsel.
- Tidak ada video: tidak ada elemen video, video player, autoplay, muted atau looping video di homepage atau sub-page. Konten YouTube dan podcast hanya ditampilkan sebagai screenshot/thumbnail ponsel statis.
- Tidak ada loader/spinner: tidak ada loader, spinner atau layar "checking your browser" di load pertama, reload, atau navigasi sub-page. Satu catatan loading: di screenshot pertama tool melaporkan 3 gambar hero unavailable / masih loading atau decoding; saat scroll gambar ter-decode dan tampil normal. Tidak ada spinner yang terlihat di screenshot.
- Tidak ada cookie dialog atau pop-up: tidak ada cookie banner, consent dialog, newsletter pop-up atau overlay lain di homepage (load pertama, reload, atau saat scroll) atau di kelima sub-page.
- FAQ: hanya pertanyaan pertama yang expanded secara visual; 7 jawaban lain ada di page text tetapi tidak dibangun lengkap (hanya pertanyaan + anotasi), karena tidak dibuka saat observasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header morph on scroll | Scroll | Header full-width transparan di atas menjadi pill hitam membulat compact yang mengambang saat di-scroll, dan tetap fixed di atas saat scroll; kembali ke bentuk awal saat scroll balik ke atas | translate 0,45s, spring linear() (chip); reveal 0,77s, spring linear() | Terverifikasi |
| 2 | Section reveal on scroll (data-reveal) | Scroll | Section masuk viewport saat scroll ~0,7 layar; tidak ada fade, slide atau transisi reveal lain yang tertangkap di screenshot diam, jadi reveal scroll tidak dapat dikonfirmasi dari stills | reveal 0,77s, spring linear(); opacity 0,35s / 0,5s ease-out (data-reveal di CSS) | BELUM terverifikasi |
| 3 | Hero floating pills & phone mockups | Load | Pill dan mockup ponsel statis di setiap screenshot diam, di opasitas/blur yang bervariasi di tepi; tidak ada drift, float, rotasi atau gerakan lain yang terlihat antar capture | tidak tercatat — tidak ada keyframe float/drift di CSS | BELUM terverifikasi |
| 4 | FAQ expand (disclose) | Klik | Hanya item pertama yang visibly expanded; item lain menampilkan chevron; tidak ada animasi buka/tutup yang terlihat karena tidak ada item yang diklik | disclose 0,3s, spring linear() (grid-template-rows di CSS) | BELUM terverifikasi |
| 5 | Pricing toggle (Monthly / Yearly -10%) | Klik | Terlihat di atas kartu pricing, tetapi tidak ada perubahan state yang terlihat karena tidak diklik | tidak tercatat | BELUM terverifikasi |
| 6 | Halaman 404 (kelima sub-page) | Load | Sepenuhnya statis; tidak ada gerakan apa pun | Tidak ada | TIDAK ada |
| 7 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar atau teks "loading" yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Header morph: berubah bentuk saat scroll (lihat §8A baris 1).
- Tombol tema "Switch to dark appearance": tidak diklik — tampilan/behavior tidak terverifikasi.
- Toggle pricing "Monthly" / "Yearly -10%": tidak diklik — apakah mengubah harga $29 / $99 tidak terverifikasi.
- FAQ: hanya item pertama expanded; 7 item lain tidak diklik — tampilan jawaban saat expanded tidak terverifikasi (jawaban diringkas dari page text di §5 butir 11).
- Semua link/tombol header dan footer (Features, Sources, Sync, Pricing, FAQ, Support, Press, Privacy, Terms, "Get PixelDrift North", "Download on the App Store"): tidak diklik — tujuan tidak terverifikasi.
- Tidak ada field isian di homepage.

## §9. SUBPAGE

- Kelima sub-page dibuka via URL langsung. Tidak ada yang redirect — tiap URL akhir persis URL yang diminta. Kelimanya menampilkan halaman error generik yang sama (latar putih, konten di tengah, tanpa header PixelDrift North, nav, hero, footer, gambar atau harga), dengan judul tab "404: NOT_FOUND". Di tiap halaman, H1 adalah "This page doesn't exist", diikuti "It may have been moved, removed, or never existed.", tombol hitam "Go back", "404 NOT_FOUND" dengan request ID, dan di paling bawah "VIEW DOCUMENTATION" / "COPY DEBUG PROMPT". Tidak ada cookie dialog, pop-up, loader, video atau animasi di halaman mana pun.
- /pricing — Requested https://pixeldriftnorth.example final sama, tanpa redirect, judul "404: NOT_FOUND". H1: "This page doesn't exist". Tidak ada harga atau konten pricing — pricing hanya ada sebagai section di homepage. Request ID: "iad1::frq4j-1795821076052-39dc45b614e4".
- /about — Requested https://pixeldriftnorth.example final sama, tanpa redirect, judul "404: NOT_FOUND". H1: "This page doesn't exist". Tidak ada konten about. Request ID: "iad1::lf98h-1795821078625-aeb49f6d7479".
- /blog — Requested https://pixeldriftnorth.example final sama, tanpa redirect, judul "404: NOT_FOUND". H1: "This page doesn't exist". Tidak ada konten blog. Request ID: "iad1::wbf4s-1795821081668-f88aaf68d40f".
- /contact — Requested https://pixeldriftnorth.example final sama, tanpa redirect, judul "404: NOT_FOUND". H1: "This page doesn't exist". Tidak ada konten contact. Request ID: "iad1::spmgg-1795821083658-d2009b5b9ce9".
- /careers — Requested https://pixeldriftnorth.example final sama, tanpa redirect, judul "404: NOT_FOUND". H1: "This page doesn't exist". Tidak ada konten careers. Request ID: "iad1::9jlg9-1795821088032-461a6516e7de".
- Catatan: nav/footer situs memakai anchor homepage untuk Features, Sources, Sync, Pricing dan FAQ, dan link mailto untuk Support dan Press; hanya Privacy (/privacy) dan Terms (/terms) yang berupa link halaman terpisah di footer, dan keduanya tidak ada di daftar yang diminta, jadi tidak dibuka.

## §10. FOOTER

- Di paling bawah, latar terang: logo "PixelDrift North" di kiri, baris link di kanan: "Features", "Sync", "Pricing", "FAQ", "Support", "Press", "Privacy", "Terms".
- Di bawahnya: "© 2026 Snooty Fox LLC." dan "Made for people who still like the open web."
- Page text juga mencantumkan "Follow us on" dengan "X" dan "Mastodon"; keduanya tidak jelas terlihat sebagai teks di screenshot footer (mungkin hanya ikon), jadi dicatat dari page text saja.

## §11. ALUR (FLOW)

- Homepage: load (halaman tampil langsung loaded; 3 gambar hero sempat dilaporkan unavailable lalu ter-decode saat scroll) → scroll ~0,7 layar bertahap ke footer (header berubah jadi pill hitam mengambang) → reload sekali (URL dan judul tidak berubah; posisi scroll dipulihkan dekat footer; scroll kembali ke atas untuk cek ulang hero) → sub-page dibuka via URL langsung, kelimanya halaman 404 generik yang sama.

## §12. YANG BELUM PASTI

- Apakah hero pills float/drift, apakah section fade atau slide in saat scroll, dan timing persis animasi apa pun — screenshot diam tidak menunjukkan gerakan, dan tugas melarang klik serta tidak meminta pengukuran timing; nilai di §8A berasal dari inspeksi terminal.
- Apakah toggle "Monthly" / "Yearly -10%" mengubah harga one-time $29 / $99, dan seperti apa jawaban FAQ saat expanded — tidak diklik, sesuai instruksi.
- Tujuan link header/footer di luar alamatnya di page text — tidak diklik.
- Tampilan atau perilaku persis tombol tema ("Switch to dark appearance") — tidak diklik.
- Apakah halaman Privacy (/privacy) dan Terms (/terms) ada — tidak ada di daftar sub-page yang diminta dan tidak dibuka.
- Item footer "Follow us on X / Mastodon" di luar listing page text — tidak jelas terlihat sebagai teks di screenshot footer.
- Layout mobile, dan perilaku apa pun di bawah atas kelima sub-page — hanya atas tiap sub-page yang diobservasi, sesuai instruksi, dan hanya viewport desktop.
- H1 counts: 1/1/1/1/1/1. §8A: 1V / 4B / 2X.
