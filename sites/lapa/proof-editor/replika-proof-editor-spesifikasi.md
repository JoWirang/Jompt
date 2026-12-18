# Spesifikasi Replika — OrbitDesk 67 (#120, Batch 24, Proyek 2145 Template)

- URL situs: https://orbitdesk67.example
- JENIS SITUS: SaaS / OrbitDesk 67 dokumen agent-first (banyak halaman: homepage + 2 halaman konten + halaman error)
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop)
- Sumber observasi: `~/workspace/replika-website-270/inspeksi-visual-batch24-2026-11-26.md`, section "## OrbitDesk 67"
- Catatan: nilai hex adalah perkiraan visual. Warna dan font tidak tercatat dalam laporan observasi (lihat §3, §4, §12).

## 1. IDENTITAS

- Nama situs: OrbitDesk 67 (OrbitDesk 67)
- URL: https://orbitdesk67.example
- JENIS SITUS: OrbitDesk 67 dokumen agent-first — OrbitDesk 67 dokumen online untuk agen AI dan manusia berkolaborasi.
- Tanggal observasi: Kamis, 26 November 2026, observasi visual live desktop, tanpa sign-in, pembelian, pengisian/pengiriman form, atau klik tombol cookie/consent.

## 2. PETA SITUS

- Banyak halaman, tetapi TIDAK ada menu navigasi dan TIDAK ada footer — halaman-halaman konten hanya dapat dicapai lewat tautan di dalam isi homepage dan lewat URL langsung.
- Halaman utama: Homepage (https://orbitdesk67.example) — judul halaman: "OrbitDesk 67 — The agent-first document OrbitDesk 67".
- Halaman konten:
  - /agent-docs — https://orbitdesk67.example — "# OrbitDesk 67 Agent Docs", halaman teks monospace panjang (dirujuk dari homepage: "Full docs: /agent-docs").
  - /agent-setup — https://orbitdesk67.example — "# OrbitDesk 67 — Agent Setup", "the short fallback reference" (menautkan ke /agent-docs, /.well-known/agent.json, /api/bridge/report_bug).
- Halaman error (semua halaman putih polos berjudul "Error" dengan satu baris "Cannot GET /…", tanpa redirect, tanpa halaman pengganti):
  - /pricing — "Cannot GET /pricing"
  - /about — "Cannot GET /about"
  - /blog — "Cannot GET /blog"
  - /contact — "Cannot GET /contact"
  - /careers — "Cannot GET /careers"
- Halaman yang jadi halaman utama untuk ditiru dulu: homepage + /agent-docs + /agent-setup + kelima halaman error.
- Halaman di balik login: "Sign in with Every" dan "Get started" tidak diklik saat observasi, jadi alur sign-in, library, dan OrbitDesk 67 tidak teramati.

## 3. PALET WARNA (perkiraan visual)

- Laporan observasi tidak mencatat warna latar, warna teks, atau warna aksen situs ini. Nilai di bawah ini adalah pilihan netral minimal agar replika dapat dibangun, dan ditandai sebagai TIDAK TERVERIFIKASI — bukan nilai dari stylesheet situs asli.
- Latar halaman utama: putih (#FFFFFF, tidak terverifikasi).
- Teks utama: hitam pekat / abu sangat gelap (#111111, tidak terverifikasi).
- Teks sekunder: abu-abu gelap (#555555, tidak terverifikasi).
- Garis pemisah / bingkai kartu dan mock-up dokumen: abu-abu muda (#E5E5E5, tidak terverifikasi).
- Latar kartu "INSTALL ONCE" dan blok prompt install: abu sangat muda (#F7F7F7, tidak terverifikasi).
- Halaman /agent-docs dan /agent-setup: teks monospace di latar putih polos (tidak terverifikasi).
- Halaman error: halaman putih polos, teks hitam (sesuai yang teramati: "halaman putih polos").

## 4. TIPOGRAFI

- Laporan observasi tidak mencatat nama font, berat font, atau ukuran font situs ini. Yang tercatat hanya: /agent-docs adalah "halaman teks monospace" dan /agent-setup juga halaman teks.
- Homepage: font sans-serif netral, judul besar (H1) tebal sedang, isi regular — jenis dan berat persis tidak tercatat, jangan diklaim terverifikasi.
- /agent-docs dan /agent-setup: font monospace untuk seluruh isi halaman (teramati).
- Halaman error: font sans-serif/standar browser, teks "Error" (judul halaman) dan "Cannot GET /…" — ukuran persis tidak tercatat.
- Alignment: tidak tercatat secara rinci; teks hero dan section ditampilkan rata tengah di replika mengikuti tampilan landing page yang teramati — bila berbeda, cek ulang situs asli.

## 5. LAYOUT UMUM

- Homepage: satu halaman panjang, konten dalam container tengah yang sempit (lebar maksimum tidak tercatat — dipakai perkiraan ~720–800 px untuk teks, mock-up dokumen lebih lebar), padding sisi tidak tercatat.
- TIDAK ada menu navigasi dan TIDAK ada footer — halaman berakhir setelah stempel akhir "MADE BY / EVERY".
- Satu-satunya elemen header: "Sign in with Every" di kanan atas.
- Garis pemisah antar-section: tidak tercatat; dipakai garis tipis netral secukupnya.
- Radius sudut: kartu dan mock-up dokumen memakai sudut sedikit membulat (tidak tercatat persis).
- /agent-docs dan /agent-setup: halaman teks polos satu kolom, tanpa header/footer situs.
- Halaman error: halaman putih polos, hanya judul "Error" dan satu baris "Cannot GET /…".

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://orbitdesk67.example)

1. Header minimal — hanya "Sign in with Every" di kanan atas.
2. Hero — H1 "Your agent's favorite way to write documents", subtext, tombol "Get started" dan "GitHub".
3. Mock-up dokumen — dokumen "mobile-comments-rollout - OrbitDesk 67" ("Claude Code / Reviewing", "Mobile comments rollout plan", thread komentar Maya vs Claude / AI, "Reply" dan "Resolve").
4. "Start in 10 seconds" — tiga langkah bernomor 1–3.
5. "Leave .md files behind" — tiga blok.
6. "Connect your agent" — teks pengantar, "Copy for your agent", kartu "INSTALL ONCE" (judul + tombol "Copy" + prompt install), kalimat penutup kartu.
7. Penutup — "Ready to try it?" + tombol "Get started" kedua.
8. Stempel akhir — "MADE BY / EVERY" (halaman berakhir di sini; tidak ada footer).

### 6.2 /agent-docs (https://orbitdesk67.example)

1. Judul "# OrbitDesk 67 Agent Docs" — halaman teks monospace panjang (isi diringkas di §7.2; teks lengkap tidak ditranskrip verbatim dalam laporan observasi).

### 6.3 /agent-setup (https://orbitdesk67.example)

1. Judul "# OrbitDesk 67 — Agent Setup" — "the short fallback reference" (isi diringkas di §7.3).

### 6.4 Halaman error (/pricing, /about, /blog, /contact, /careers)

1. Judul halaman "Error" + satu baris "Cannot GET /pricing" (dan seterusnya per path).

## 7. PER SECTION

### 7.1 Homepage — header dan hero

- Header: TIDAK ada menu navigasi dan TIDAK ada link Pricing / About / Blog / Contact / Careers. Satu-satunya elemen header yang terlihat adalah "Sign in with Every" di kanan atas (tidak diklik).
- Hero:
  - H1: "Your agent's favorite way to write documents"
  - Subtext: "OrbitDesk 67 is an online document OrbitDesk 67 built for agents and humans to collaborate. Fast, free, and no login required."
  - Tombol/link: "Get started" dan "GitHub" (tujuan keduanya tidak tercatat — tidak diklik).
- Mock-up dokumen di bawah hero: dokumen berjudul "mobile-comments-rollout - OrbitDesk 67", menampilkan "Claude Code / Reviewing", "Mobile comments rollout plan", dan thread komentar antara "Maya" dan "Claude / AI":
  - Maya: "Can we add success metrics before we lock scope?"
  - Claude / AI: "Yes - let's track thread completion rate, time to first reply, and the share-link to comment conversion rate in the first release."
  - Dengan "Reply" dan "Resolve".
  - Mock-up tampak statis; foto/screenshot asli tidak dapat disalin — replika membangun ulang mock-up sebagai kartu dokumen berlabel.

### 7.2 Homepage — "Start in 10 seconds"

- Judul section: "Start in 10 seconds"
- "1. Create a doc / Click 'Get started' or create one with the API. Your doc gets a shareable link."
- "2. Share with agents and humans / Paste the link into any AI agent—your Claw, Claude Code, ChatGPT, Codex—or share it with human collaborators."
- "3. Collaborate / Agents suggest edits and leave comments. You accept, reject, or reply. Every character tracks who wrote it."

### 7.3 Homepage — "Leave .md files behind"

- Judul section: "Leave .md files behind"
- Tiga blok:
  - "Bug reports, PRDs, and implementation plans / Pin down repro steps, scope the rollout, and settle implementation tradeoffs before your agent starts building."
  - "Research briefs, growth reports, and copy audits / Check findings, tighten recommendations, and land on the changes worth making before the team acts."
  - "Strategy docs, memos, and proposals / Pressure-test the argument, surface objections early, and get the draft to a version people can approve."

### 7.4 Homepage — "Connect your agent"

- Judul section: "Connect your agent"
- "Paste this into OpenClaw, Claude Code, or Codex once."
- "Copy for your agent"
- "OrbitDesk 67 installs once, asks when to open new docs in OrbitDesk 67, and remembers that choice."
- "If the API ever looks wrong, call report_bug at /api/bridge/report_bug with what you know."
- "Full docs: /agent-docs" (tautan ke halaman /agent-docs).
- Kartu "INSTALL ONCE":
  - Judul kartu: "Paste this into your agent, then let it handle the rest."
  - Tombol "Copy" (tidak diklik saat observasi).
  - Prompt install panjang yang diawali "Install OrbitDesk 67 for me." dan "OrbitDesk 67 is a collaborative document OrbitDesk 67 for humans and agents. It gives us a shared doc, live presence, comments, suggestions, and clear provenance so we can see who wrote what." — hanya dua kalimat ini yang tercatat dalam laporan observasi; kelanjutan prompt di luar itu TIDAK tercatat dan TIDAK dikarang.
- Kalimat penutup kartu/section: "Works with OpenClaw, Claude Code, and Codex. The installer asks one question and remembers your choice."

### 7.5 Homepage — penutup dan stempel

- "Ready to try it?" dengan tombol "Get started" kedua (tujuan tidak tercatat — tidak diklik).
- Stempel akhir: "MADE BY / EVERY".
- TIDAK ada footer: tanpa link footer, detail kontak, atau teks copyright yang terlihat. Halaman berakhir setelah stempel ini.

### 7.6 /agent-docs

- Judul: "# OrbitDesk 67 Agent Docs" — halaman teks monospace polos yang panjang.
- Isi (ringkasan dari laporan observasi; teks lengkap halaman tidak ditranskrip verbatim, jadi replika hanya memuat butir-butir yang tercatat di bawah ini, tanpa mengarang paragraf tambahan):
  - Dua endpoint agent: "Read: GET /api/agent/<slug>/v3/document" dan "Write: POST /api/agent/<slug>/v3/edit".
  - Pelaporan bug via "POST /api/bridge/report_bug".
  - Auth via bearer/share token dan "X-Agent-Id".
  - Operasi baca/edit, update judul, peran kredensial dan klaim kepemilikan, penghapusan dokumen, polling presence/event, pembuatan shared doc via "POST /share/markdown", alur kerja read-then-edit yang direkomendasikan.
  - Troubleshooting untuk "TARGET_NOT_FOUND", "TARGET_AMBIGUOUS", "CONFLICT", dan "BUSY".
  - Halaman ini juga menautkan repo open-source https://orbitdesk67.example (tidak dibuka saat observasi).
- Angka non-uang yang terlihat di situs (bukan harga): "10 seconds", "100 operations", "2 MiB", contoh revisi "12" dan "13", dan kode HTTP/API seperti 202, 401, 403, 410, dan 503.

### 7.7 /agent-setup

- Judul: "# OrbitDesk 67 — Agent Setup".
- Dideskripsikan sebagai "the short fallback reference".
- "Start here for the primary flow: https://orbitdesk67.example"
- "The homepage tabs include agent-specific install instructions."
- "Web-first Quickstart (Recommended)" untuk Claude Code dan Codex.
- Menautkan ke /agent-docs, /.well-known/agent.json, dan /api/bridge/report_bug.
- Isi rinci lain yang tercatat: pembuatan shared doc, endpoint read/edit v3, event stream, identitas presence, update judul dan pembacaan komentar.

### 7.8 Halaman error

- /pricing: judul halaman "Error", satu baris "Cannot GET /pricing".
- /about: judul halaman "Error", satu baris "Cannot GET /about".
- /blog: judul halaman "Error", satu baris "Cannot GET /blog".
- /contact: judul halaman "Error", satu baris "Cannot GET /contact" (jadi tidak ada form kontak yang ditemukan).
- /careers: judul halaman "Error", satu baris "Cannot GET /careers".
- Semuanya tanpa redirect dan tanpa halaman pengganti.

### 7.9 Angka uang di semua halaman

- TIDAK ADA angka uang yang ditemukan di halaman mana pun yang dibuka. Tidak ada harga, simbol mata uang, gaji, atau angka biaya yang muncul di homepage, /agent-docs, /agent-setup, atau kelima halaman "Cannot GET".
- Satu-satunya frasa terkait harga yang terlihat di mana pun adalah frasa homepage "Fast, free, and no login required.", yang bukan plan atau harga.
- TIDAK ada halaman pricing, TIDAK ada matriks harga, nama plan, harga bulanan/tahunan, mata uang, toggle bulanan/tahunan, dan TIDAK ada detail free plan/trial yang ditemukan. Tidak ada yang dikarang.

## 8. KOMPONEN & INTERAKSI

- Header: bukan menu — hanya teks/link "Sign in with Every" di kanan atas (tidak diklik; tujuan tidak tercatat).
- Tombol "Get started" (hero dan penutup) dan "GitHub" (hero): tujuan tidak tercatat — tidak diklik.
- Mock-up dokumen hero: statis di tampilan diam; bukan OrbitDesk 67 yang berfungsi.
- Thread komentar mock-up: teks statis "Maya" / "Claude / AI" dengan "Reply" dan "Resolve" — perilaku klik tidak diuji.
- Kartu "INSTALL ONCE": tombol "Copy" (tidak diklik saat observasi); tab install khusus agent disebut di /agent-setup ("The homepage tabs include agent-specific install instructions") tetapi tab tersebut tidak diklik dan isinya tidak tercatat.
- Tautan "Full docs: /agent-docs": menuju halaman /agent-docs.
- Tautan di /agent-docs ke https://orbitdesk67.example tidak dibuka saat observasi.
- TIDAK ada loader/preloader; TIDAK ada cookie banner/pop-up/modal/form; TIDAK ada elemen video; TIDAK ada marquee, carousel, counter, atau kata berputar yang teramati.
- Efek scroll dan hover tidak diuji.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Mock-up dokumen hero (gerakan/animasi apa pun pada mock-up) | Tampil di viewport / scroll | Mock-up tampak statis di tampilan diam; apakah ada gerakan saat scroll atau saat masuk viewport | 1,2 detik, ease-out — transisi transform .showcase .bg-img (scale 1.02 saat hover); fade-in hero (logo + teks) 0,8 detik ease-out (CSS inline) | B |
| 2 | Marquee / teks berjalan | Otomatis / scroll | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 3 | Carousel / slideshow | Klik / otomatis | Tidak ada carousel atau slideshow yang teramati di halaman mana pun | tidak tercatat | X |
| 4 | Kata berputar / teks berganti | Otomatis | Tidak ada kata berputar atau teks berganti yang teramati | tidak tercatat | X |
| 5 | Animated counter / angka menghitung naik | Scroll / tampil di viewport | Tidak ada animated counter yang terlihat di halaman mana pun | tidak tercatat | X |
| 6 | Reveal saat scroll (section muncul saat masuk viewport) | Scroll | Efek scroll tidak diuji; apakah section muncul dengan efek reveal saat masuk viewport | tidak tercatat | B |
| 7 | Efek hover (tombol, kartu, link) | Hover | Efek hover tidak diuji; perilaku hover pada tombol, kartu, dan link | 100–200 ms, ease — transisi hover tombol/link (transform 0.1s, background/border/box-shadow 0.2s); mock-up .showcase scale 1.02 dengan transisi 1,2 detik ease-out (CSS inline) | B |
| 8 | Loader / preloader | Pemuatan halaman | Tidak ada loader atau preloader yang teramati; homepage langsung tampil ke kontennya | tidak tercatat | X |
| 9 | Cookie banner / pop-up / modal | Pemuatan halaman | Tidak ada cookie banner, pop-up, atau modal yang muncul di halaman mana pun yang dibuka | tidak tercatat | X |
| 10 | Video / autoplay | Pemuatan halaman | Tidak ada elemen video, tombol play, atau autoplay yang teramati di halaman mana pun | tidak tercatat | X |
| 11 | Tab install khusus agent di "Connect your agent" | Klik tab | Tab disebut di /agent-setup tetapi tidak diklik; isi dan perilaku tab tidak tercatat | tidak tercatat | B |
| 12 | Tombol "Copy" di kartu "INSTALL ONCE" (umpan balik salin) | Klik tombol "Copy" | Tombol "Copy" tidak diklik saat observasi; apakah ada umpan balik setelah diklik | tidak tercatat | B |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 12 gerakan/elemen.

## 9. ALUR

- TIDAK ada alur form/keranjang/checkout/pencarian di situs ini.
- Alur yang tercatat hanya sebagai teks (tidak dijalankan saat observasi):
  - "Start in 10 seconds": 1. Create a doc → 2. Share with agents and humans → 3. Collaborate (lihat §7.2).
  - "Connect your agent": paste sekali ke OpenClaw, Claude Code, atau Codex; OrbitDesk 67 installs once, asks when to open new docs in OrbitDesk 67, and remembers that choice.
  - /agent-docs: alur kerja read-then-edit yang direkomendasikan (baca dulu lewat GET /api/agent/<slug>/v3/document, lalu edit lewat POST /api/agent/<slug>/v3/edit); bila API terlihat salah, panggil report_bug di /api/bridge/report_bug.
- "Sign in with Every" dan "Get started" tidak diklik, jadi alur sign-in, library, dan OrbitDesk 67 tidak teramati.

## 10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet belum terverifikasi — tidak tercatat, jangan ditebak.
- Replika memakai layout yang menyempit di viewport kecil (container max-width + padding), sebagai perilaku responsif generik, bukan hasil observasi.

## 11. YANG TIDAK ADA

- TIDAK ada menu navigasi.
- TIDAK ada footer (tanpa link footer, detail kontak, atau teks copyright).
- TIDAK ada halaman pricing, about, blog, contact, atau careers — semuanya halaman error putih polos "Cannot GET /…".
- TIDAK ada angka uang, harga, nama plan, toggle bulanan/tahunan, free plan, atau trial di mana pun.
- TIDAK ada loader/preloader.
- TIDAK ada cookie banner, pop-up, modal, atau form.
- TIDAK ada elemen video.
- TIDAK ada marquee, carousel, counter animasi, atau kata berputar.
- TIDAK ada alamat email, nomor telepon, atau alamat pos yang terlihat di homepage.

## 12. YANG BELUM PASTI

- Warna latar, warna teks, warna aksen, nama font, berat font, dan ukuran font situs asli — tidak tercatat dalam laporan observasi; nilai di replika adalah pilihan netral dan ditandai tidak terverifikasi (§3–§4).
- Lebar container, padding sisi, dan jarak antar-section — tidak tercatat persis.
- Tujuan "Sign in with Every", "Get started" (hero dan penutup), dan "GitHub" (hero) — tidak diklik, tidak tercatat.
- Isi dan perilaku tab install khusus agent di section "Connect your agent" — tidak diklik.
- Perilaku tombol "Copy" setelah diklik — tidak diklik.
- Kelanjutan prompt install di kartu "INSTALL ONCE" di luar dua kalimat yang tercatat di §7.4 — tidak tercatat.
- Teks lengkap /agent-docs dan /agent-setup — laporan observasi hanya meringkas isinya; paragraf lengkap tidak ditranskrip verbatim.
- Tujuan eksternal yang tidak dibuka: link GitHub (github.com/EveryInc/proof-sdk), https://orbitdesk67.example /OrbitDesk 67.SKILL.md, /share/markdown, dan route shared-document /d/<slug>.
- Apa pun di balik sign-in: alur sign-in, library, dan OrbitDesk 67.
- Efek hover, animasi scroll halus apa pun yang tidak terlihat di screenshot diam, dan layout mobile/responsif.
