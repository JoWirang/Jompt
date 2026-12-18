Bangun ulang website Clearway 98 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Clearway 98

- URL: https://clearway98.example (redirect ke https://clearway98.example)
- Jenis situs: Aplikasi web untuk kreator Instagram (attention intelligence)
- Tanggal observasi: 27 Nov 2026 (~07:50–07:54 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Clearway 98
- URL: https://clearway98.example (redirect ke https://clearway98.example)
- Jenis situs: Aplikasi web / landing page untuk kreator Instagram — "attention intelligence": menunjukkan siapa follower yang paling memperhatikan
- Bahasa: Inggris (homepage + pricing), Portugis (blog + halaman 404)
- Tanggal observasi: 27 Nov 2026 (~07:50–07:54 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / → /en/ | Termuat (redirect ke /en/) |
| Pricing | /pricing → /en/pricing/ | Termuat (redirect, tambah /en/ + trailing slash) |
| About | /about | 404 (Portugis, tanpa redirect, tanpa prefix /en/) |
| Blog | /blog → /pt/blog/ | Termuat (redirect ke versi Portugis) |
| Contact | /contact | 404 (Portugis, tanpa redirect) |
| Careers | /careers | 404 (Portugis, tanpa redirect) |

- TIDAK ADA halaman About, Contact, atau Careers yang termuat — ketiganya 404 dengan pesan Portugis yang sama; replika memakai SATU 404.html bersama untuk ketiganya.
- Blog HANYA ada versi Portugis (/pt/blog/) — replika blog.html berbahasa Portugis.

## §3. DESAIN GLOBAL

- Latar putih, teks hitam, aksen merah/coral (sorotan "Tuesday, 7 PM" dan bar chart), abu-abu muda untuk teks sekunder ("Likes are just numbers." abu-abu, "Attention has a name." hitam).
- Tipografi sans-serif; H1 besar; teks mono kecil untuk label ("Built for Instagram creators").
- Header putih sticky/fixed di semua halaman.
- Footer: mark Clearway 98, "Likes are just numbers." / "Attention has a name." (tebal), kolom PRODUCT / LEGAL / SOCIAL, "© 2026 Clearway 98", lalu wordmark raksasa "Clearway 98" abu-abu pucat terpotong di bawah footer.

## §4. HEADER / NAVIGASI (HOMEPAGE, EN)

- Kiri: logo "Clearway 98" (mark melingkar). Tengah: "How it works", "Pricing", "FAQ", "Blog". Kanan: bahasa "PT", "EN" (EN tebal/aktif), "ES"; tombol ikon matahari berlabel "Dark theme"; tombol pill hitam "Get early access".
- Tautan "Skip to main content" ada di halaman.
- Header sticky/fixed — tetap terlihat di atas viewport di setiap posisi scroll di homepage, /pricing dan /blog, dan setelah scroll di halaman 404. Latar header tetap putih; di /blog saat scroll, area header sempat menampilkan pita blur/translusen di atas gambar artikel (satu screenshot).

## §5. HOMEPAGE

### Hero
- H1: "Likes are just numbers. Attention has a name." ("Likes are just numbers." abu-abu, "Attention has a name." hitam).
- Subheadline: "Clearway 98 reveals, by name, who's worth gold on your Instagram — and what to do with each one."
- Tombol: "Get early access" (pill hitam; teks tautannya "Get early access in @clearway98's Instagram Direct").
- Baris mono kecil di bawahnya: "Built for Instagram creators".
- Di bawahnya: figure dotted besar dari titik-titik kecil "@" dan hati dengan foto-foto avatar melingkar kecil tersebar, plus ikon mouse/scroll kecil dengan tombol "scroll to reveal". Angka-angka dotted TIDAK terbaca sebagai teks halaman; di screenshot tampak membaca "30,412" — TIDAK terverifikasi, JANGAN dipakai di replika.

### Navigasi film-acts (tepi kanan, terlihat saat scroll acts)
- Kolom vertikal garis-garis horizontal pendek di tepi kanan; garis act aktif lebih panjang/gelap. Acts: "01 the post", "02 the connection", "03 the stage", "04 the first insight", "05 the action", "06 the result", "07 the next post", "08 your real audience", "09 the invite".

### Section berurutan (homepage)
1. Hero (di atas).
2. "02 · the connection" — H2 "A secure connection. Through Meta's official login." Teks: "You authorize in one tap and disconnect whenever you want. Clearway 98 only understands what's already [terpotong di tampilan]". Kartu mock otorisasi Meta: "Clearway 98 wants to access your account", tombol "Allow". Baris pendukung: "You connect your Instagram", "Never your password.", "Only what's public", "Comments and tags.", "You're in control", "Nothing posts without your OK."
3. "03 · the stage" — H2 "10K follow you. Which ones matter?" Teks: "Behind the number, there are people. Most just pass by, but some always come back, and you never kne[w]". Baris: "6 people show up far more than the rest.", "who deserves a reply · who always shows up · who's worth a conversation". Tombol: "See who comes back most". Baris: "And one of them always comes back".
4. "04 · the first insight" — H2 "One name always comes back." Teks: "She gets there before everyone on almost every post. You'd never noticed." Kartu reveal: "YOUR FIRST REVEAL", "September 7", "@clearway98.prado", "is paying a lot of attention to you.", "attention 92/100 · the highest on your list", "THE COMMENT", "@clearway98.prado", "post 09/02 · 9:12 PM", "That's the third carousel of yours I've saved in full.", "9 comments in 30 days · 3 on the 09/02 post", "ATTENTION · LAST 30 DAYS", "92". Tombol: "See @clearway98.prado". Baris: "This isn't a metric. It's a person".
5. "05 · the action" — H2 "You act and the attention that was there all along answers." Teks: "She'd been commenting for months. Now you're talking." Mock chat: "@b•••a", "@clearway98.ilustra", "active now", "Reacted to your stories·3w", "Bea, just saw your tags! Made my day ❤️", "I thought you'd never notice me.", "Seen", "answered in 4 min". Disclaimer: "Names, handles and conversations are made up and don't represent real people."
6. "06 · the result" — H2 "After you reply, Clearway 98 shows you what changed." Teks: "You see who came back and on which post, and that becomes the next insight." Mock notifikasi: "Superfans on today's post", "now", "Two commented. Worth a reply." Teks tombol/kartu: "Clearway 98 Your last step was measured now See what changed after you acted." Contoh komentar: "@clearway98.ilustra", "3 h", "I'm back! This one's even better ❤️", "Reply", "12", "you", "now", "So good to see you back here, @clearway98.ilustra!" Baris: "Tuesday at 7 PM is your best time to post".
7. "07 · the next post" — H2 "Post at the right time." Subheadline: "When the people who comment are around." Kartu: "Your best time / When your posts engage most." (label "now"); "Time to prepare the post / Carousel, Tue 7 PM. Almost time." (label "now"); mock composer "New post": "My Sunday routine in 5 steps. Save it to try, and tell me which one you'd start with ✨", baris "Tag people", "Add location", "Add music", "Your next post / Carousel · Tuesday, 7 PM", tombol "Share". Bar chart mingguan dengan "Tuesday, 7 PM" disorot merah (bar tertinggi); label hari "Mon", "Tue", "Wed", "Sat", "Sun" sebagian terlihat. Baris: "Post for the people who interact".
8. "08 · your real audience" — H2 "Who follows you isn't who gets you." Teks: "The number swells with people scrolling past. The ones who interact are a different audience, and Clearway 98 shows you who they are." Chart usia (bar, tanpa persentase): "Who follows you is mostly aged 18-24." (bar atas, pita usia "18-24", "25-34", "35-44", "45+"); "Who engages is mostly aged 25-34." (bar bawah, bar "25-34" disorot coral/merah). Footnote: "Totals from Meta, with no names attached". Juga di teks halaman: "Most of your followers are 18 to 24. The people who interact with your posts skew older, mostly 25 t[o]…" (terpotong di tampilan).
9. "09 · the invite" — H2 "There are people who matter on your Instagram that you can't see." Teks: "They're in your comments and your tags. Clearway 98 puts it together and shows you who they are, by na[me]". Tautan/tombol: "Get early access in @clearway98's Instagram Direct". Baris: "Send ANTECIPAR in a DM to @clearway98." (kata "ANTECIPAR" tampil menyatu dengan "Send" di teks halaman; rendering persis tidak sepenuhnya terverifikasi).
10. FAQ — H2 "Frequently asked questions", subheadline "The questions we get asked the most." Enam pertanyaan sebagai tombol: "What is Clearway 98?" (terbuka), "How does it work?" (tertutup), "Does Clearway 98 scrape or access anything private?" (tertutup), "Are my followers exposed, or do they find out?" (tertutup), "Who is Clearway 98 for?" (tertutup), "How much is it, and how do I start?" (tertutup). Hanya jawaban pertama sepenuhnya terlihat: "It's an app that shows you which of your followers pay the most attention to you. You know that person who comments on almost every post, or who's always the first to show up? You see their name, why they stood out and a suggestion for what to do next. We call it attention intelligence." Lima jawaban lain TIDAK diklik — hanya preview terpotong di teks halaman yang terlihat, teks lengkap TIDAK terverifikasi (lihat §12).
11. Area footer: di atas footer, gelembung gaya chat kanan bawah: "Hey, so glad you're here" dan "You've been here for 3:00. We noticed." — ini timer live: terbaca "3:04" di satu tampilan, "3:00" di screenshot bawah, dan "0:06" enam detik setelah reload — menghitung waktu di halaman (menit:detik) dan reset saat reload. Footer: mark Clearway 98, "Likes are just numbers." / "Attention has a name." (tebal), kolom "PRODUCT" (Pricing, Instagram vs Clearway 98, Blog), "LEGAL" (Privacy, Terms, Data deletion), "SOCIAL" (Instagram, TikTok, X), dan "© 2026 Clearway 98". Di bawah footer, wordmark raksasa "Clearway 98" abu-abu pucat terpotong memenuhi bawah halaman. TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer — tidak ada detail kontak di mana pun di homepage.

## §6. PRICING (/en/pricing/)

- Title: "Plans — Clearway 98 · free during the beta". H1: "Get in first. Know who's worth gold." Subheadline: "During the beta, everything is open. After it, you choose."
- Kartu plan: "FREE" — "$0", "everything during the beta", "1 revealed name during the beta"; "CREATOR" — "$ —" (em dash; TIDAK ADA angka), "everything during the beta", "unlimited names during the beta". Catatan: harga Creator bukan angka di halaman.
- Tabel perbandingan "What each plan includes at launch", kolom "FREE" / "CREATOR". Baris (FREE → CREATOR): "Your first reveal, with a name" — Yes → Yes; "Who pays you the most attention" — "no names" → Yes; "Who comes back, comments and tags you" — "no names" → Yes; "Each person's page: what they commented and on which posts" — No → Yes; "Name, context and next step" — No → Yes; "Followers × the people who engage" — No → Yes; "Post performance: reach and number of profile visits" — No → Yes; "The weekly summary" — "no names" → Yes; "New Instagram data" — "every 24 h" → "every 30 min"; "The right action for each person" — No → Yes; "The result of each action" — "no names" → Yes; "A heads-up when someone comes back" — No → Yes; "Cards to post in stories" — Yes → Yes. (Yes/No tampil sebagai ikon centang / strip; "No" tampil sebagai "—" di screenshot.)
- Di bawah tabel: H2 "Free during the beta." Teks: "Everything included. When it ends, you get 14 days to decide." Tombol: "Get early access". Baris: "The Creator price is announced before the beta ends."
- Footer sama seperti homepage. Header sama, sticky.

## §7. BLOG (/pt/blog/ — PORTUGIS)

- Title: "Blog da Clearway 98 · quem presta atenção no seu Instagram". H1: "Quem presta atenção, em detalhe." Subheadline: "Textos sobre as pessoas que voltam aos seus posts, e o que fazer com elas." Header/nav Portugis ("Como funciona", "Planos", "FAQ", "Blog"; "Acesso antecipado"), sticky.
- Enam artikel, grid 3 kolom (2 baris), masing-masing foto, tanggal, waktu baca. Kutipan artikel terpotong di teks halaman; kutipan lengkap TIDAK terverifikasi:
  1. "01 de jul. de 2026 · 5 min de leitura" — "Dá para saber quem viu seu perfil no Instagram?" — "O Instagram não mostra quem visitou seu perfil, e os apps que prometem isso costumam pedir a sua sen…"
  2. "24 de jun. de 2026 · 6 min de leitura" — "Como saber quem mais interage com você no Instagram" — "Comentários e marcações que se repetem mostram quem mais interage com você no Instagram. Como montar…"
  3. "17 de jun. de 2026 · 5 min de leitura" — "Como identificar seus superfãs no Instagram" — "Quem comenta em quase todo post e marca você costuma ser superfã, com ou sem selo. Um método para ac…"
  4. "10 de jun. de 2026 · 5 min de leitura" — "Quem comenta e quem salva seus posts: o que dá para saber" — "Comentário vem assinado, com o @ de quem escreveu; salvamento entra só como número nos Insights do p…"
  5. "03 de jun. de 2026 · 5 min de leitura" — "Como saber quem interage com seus stories" — "As respostas e os votos dos seus stories somem em poucos dias. Onde olhar no próprio Instagram e com…"
  6. "27 de mai. de 2026 · 5 min de leitura" — "Curtidas não são engajamento" — "Um reel com 3 mil curtidas diz quantos passaram por ali. Para saber quem volta, a pista está nos com…" (di screenshot kalimat penuh berlanjut: "…e nas marcações, somados semana a semana.")
- Footer (Portugis): "Likes contam números." / "Atenção tem nome."; kolom "PRODUTO" (Planos, Instagram vs Clearway 98, Blog), "INSTITUCIONAL" (Privacidade, Termos, Exclusão de dados), "SOCIAL" (Instagram, TikTok, X); "© 2026 Clearway 98". Wordmark "Clearway 98" abu-abu pucat terpotong di bawah footer. Gelembung timer yang ada di homepage TIDAK terlihat di halaman ini.

## §8. HALAMAN 404 BERSAMA (Portugis — untuk /about, /contact, /careers)

- Header/nav Portugis: "Como funciona", "Planos", "FAQ", "Blog"; "PT" tebal/aktif, "EN", "ES"; tombol "Acesso antecipado".
- Pesan persis (teks halaman): H1 "@alguém"; di bawahnya "404 · esta página não existe"; H2 "Todo @alguém um dia ganha nome. Esta página, não."; tautan "↩ voltar ao início". Visual: lingkaran hitam besar dengan "@" putih di atas heading, dan di bawahnya "404" dotted raksasa yang samar dari simbol "@" dan hati kecil. TIDAK ADA footer di halaman ini menurut teks halaman. TIDAK ADA konten About / Contact / Careers yang termuat.

## §9. KOMPONEN & INTERAKSI

- Film acts: scroll-pinned — konten act berganti/cross-fade saat scroll, header tetap; indikator garis kanan memanjang/menggelap untuk act aktif.
- Timer waktu-di-halaman: menghitung naik real-time (menit:detik), reset saat reload.
- FAQ: accordion — hanya pertanyaan pertama yang terlihat terbuka; 5 lainnya tertutup (tidak diklik).
- Toggle "Dark theme" dan switcher bahasa PT/EN/ES: tidak diklik — perilakunya tidak terverifikasi.
- Tombol "Get early access": tidak diklik — tujuannya tidak terverifikasi.
- TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA carousel, TIDAK ADA video/autoplay.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile TIDAK terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA loader, TIDAK ADA dialog cookie, TIDAK ADA harga di homepage, TIDAK ADA halaman About/Contact/Careers yang termuat, TIDAK ADA detail kontak (email/telepon/alamat) di mana pun, TIDAK ADA footer di halaman 404.

## §12. YANG BELUM PASTI

- Judul/isi Act 01 ("01 the post") — label hanya di navigasi samping; tidak ada heading/body Act 01 terpisah yang tertangkap; materi post/likes ("A post gets 4,120 likes. But who is paying attention?" + "6 people show up far more than the rest.") tidak bisa dipinkan ke heading Act 01 yang terverifikasi — JANGAN dibangun sebagai teks Act 01.
- Angka dotted hero ("30,412" terbaca dari screenshot) — TIDAK terverifikasi, JANGAN dipakai.
- Rendering persis "Send ANTECIPAR in a DM to @clearway98." (kata "ANTECIPAR" menyatu dengan "Send" di teks halaman).
- Teks lengkap 5 jawaban FAQ yang tertutup (tidak diklik); hanya preview terpotong yang tercatat di §5 butir 10.
- Kutipan lengkap 6 artikel blog (terpotong di teks halaman).
- URL tujuan tautan sosial footer dan "Instagram vs Clearway 98" (tidak diklik).
- Perilaku toggle dark theme, switcher bahasa, dan "Get early access" (tidak diklik).
- Isi di bawah layar pertama halaman 404 selain "404" dotted (tidak ada footer di teks halaman).
- Apakah perubahan judul tab latar ("Something is happening that you're not seeing.") adalah perilaku halaman atau artefak browser — tidak terverifikasi.
### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Film acts berganti / cross-fade saat scroll | Scroll | Konten act yang dipin diganti act berikutnya sementara header tetap | scroll-driven (animation-timeline:scroll(root)), tanpa durasi waktu; entrance elemen 0.8s cubic-bezier(.22,1,.36,1) (emerge-up) | Terverifikasi |
| 2 | Indikator act kanan memanjang / menggelap | Scroll | Garis act aktif di tepi kanan lebih panjang dan lebih gelap | 0.5s ease (act-ring-in) | Terverifikasi |
| 3 | Timer waktu-di-halaman di footer menghitung naik | Otomatis | Teks "You've been here for M:SS" bertambah tiap detik, reset saat reload | Tidak ditiming | Terverifikasi |
| 4 | Lingkaran "@" halaman 404 dari blur abu-abu jadi hitam tajam | Load | Lingkaran hitam "@" awalnya tampak blur abu-abu lalu menajam | view-driven (animation-timeline:view(), keyframe sharpen blur 18px ke 0), tanpa durasi waktu | BELUM terverifikasi |
| 5 | FAQ accordion buka / tutup | Klik pertanyaan | Hanya pertanyaan pertama terbuka; jawaban 5 pertanyaan lain tidak terverifikasi | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 7 | Dialog cookie muncul | Load | Tidak ada dialog cookie | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway98.example — dicek terminal 27 Nov 2026, homepage 289.135 byte (redirect ke https://clearway98.example — versi PT; CSS sama untuk semua locale), CSS 2 file, total 231.166 karakter.
- Font: Geist Variable (sans) + Geist Mono Variable (mono). File woff2: geist-latin-wght-normal.Dm3htQBi.woff2, geist-mono-latin-wght-normal.Cjtb1TV-.woff2.
- Warna token: --act-ring #0095f6 (biru), #FF3040 (merah/coral), #000, #fff.
- Prompt box / elemen utama: tidak ada prompt box/form utama. Transisi default 150ms (--default-transition-duration:.15s). Easing utama --ease-emerge: cubic-bezier(.22,1,.36,1).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Act berganti (scroll) | scroll-driven, tanpa durasi waktu | linear | animation-timeline:scroll(root), act-journey |
| Entrance elemen act | 0.8s | cubic-bezier(.22,1,.36,1) | emerge-up |
| Hero face land | 1.3s, delay 0.55s | cubic-bezier(.22,1,.36,1) | hero-face-land |
| Hero live-in | 0.5s, delay 1.95s | cubic-bezier(.22,1,.36,1) | hero-live-in |
| Hero live ring | 1.1s, delay 2.35s, 2x | cubic-bezier(.22,1,.36,1) | hero-live-ring |
| Indikator act (act-ring-in) | 0.5s | ease | act-ring-in |
| Caret blink | 1.1s step-end infinite | step-end | next-caret |
| Dot pulse | 1.1s ease-in-out infinite | ease-in-out | an-dot / dm-dot |
| Lingkaran "@" 404 (blur-reveal) | view-driven, tanpa durasi waktu | linear | animation-timeline:view(), keyframe sharpen (blur 18px ke 0) |
| FAQ accordion | tidak ditemukan durasi spesifik di CSS | — | — |
| Timer footer | interval tidak ada di file yang terunduh | — | — |
- Layout & mobile: H1 text-[min(1.75rem,6.9vw)] = 28px HP / 30px lebar 400px / 48px sm / 60px lg; breakpoint 640/768/1024/1280/1536px (width 40/48/64/80/96rem); grid 1 kolom HP / sm:3 / lg:8-12 kolom; prefers-reduced-motion ada (34 aturan); radius tersering 1rem-1.4rem.
- Yang BELUM TERAMATI: durasi timer footer (interval tidak ada di HTML mentah — JS bundle tidak diunduh); durasi buka/tutup accordion FAQ (tidak ada aturan CSS spesifik untuk FAQ); durasi total loader (tidak ada loader). 0 tag video di HTML mentah.
