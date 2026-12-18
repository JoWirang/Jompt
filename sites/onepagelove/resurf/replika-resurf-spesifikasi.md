# SPESIFIKASI REPLIKA — NightRun Lab (nightrunlab.example)
# URL: https://nightrunlab.example
# JENIS SITUS: Company profile / landing page (aplikasi Mac/iPhone/iPad: personal knowledge base & bookmark manager)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + One Page Love gallery).
# Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, Environment 1).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — warna dan
# tipografi dideskripsikan saja, TIDAK ADA hex yang diklaim di mana pun dalam spesifikasi ini.
# Tidak ada nilai "third-party reported" untuk NightRun Lab; jangan tambahkan hex dari sumber lain.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/23-resurf/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md bagian 1. NightRun Lab (Fase 0).
# KONFLIK SUMBER: catatan Tole dan Fase 0 berbeda di beberapa titik (hero, testimonial,
# nav, product-tour). Build mengikuti FASE 0 (observasi browser live, paling baru) — lihat section 12.
# Maker (per One Page Love, dalam catatan Tole): Deep Lakhani. Harga: $39 (lisensi).

---

## 1. IDENTITAS
- Nama situs: NightRun Lab
- URL: https://nightrunlab.example
- JENIS SITUS: Company profile / landing page — aplikasi Mac/iPhone/iPad: personal knowledge base & bookmark manager ("A Personal Context Library"). Aplikasi itu sendiri ada di balik download/instalasi dan bukan bagian dari landing site publik.
- Judul halaman (title tag) — per catatan Tole: "NightRun Lab: Personal Knowledge Base & Bookmark Manager for Mac". (Tidak terverifikasi di Fase 0 — lihat section 12.)
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:27 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah deskripsi galeri One Page Love (dipublikasikan 21 Oct 2026, diperbarui 19 Oct 2026); Fase 0 dari pembukaan homepage + halaman anak di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://nightrunlab.example — "A Personal Context Library that remembers."
- Nav atas (terverifikasi di Fase 0, browser): Story (/about), Roadmap (/roadmap), Updates, Pricing (/license), Resources (dropdown), "Get NightRun Lab".
  - Menu Resources (dropdown) TIDAK DIBUKA saat Fase 0 — isinya disimpulkan dari footer (Guides, FAQ, Blog, Updates, Roadmap) dan ditandai sebagai KESIMPULAN, bukan teramati — lihat section 12.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. Tole membaca halaman sebagai "single scrolling landing page" — itu bertentangan dengan Fase 0; build mengikuti Fase 0 (multi-page).
- Footer (terverifikasi di Fase 0) — EMPAT kolom + tagline + baris copyright:
  - Product: Download for Mac, iPhone and iPad, Chrome extension, Pricing, Manage license
  - Compare: vs mymind, vs Raindrop.io, vs Anybox, vs Eagle, mymind alternatives, All comparisons
  - Learn: Guides, FAQ, Blog, Updates, Roadmap
  - Company: Story, Support, Feedback, Press kit, Affiliates, Follow on X
  - Tautan footer lain (tercatat di Fase 0 tanpa penempatan kolom): Terms, Privacy.
  - Tagline footer (verbatim): "A Personal Context Library. Local-first, on Mac, iPhone and iPad."
  - Baris copyright: "© 2026 NightRun Lab"
  - Pengelompokan label ke dalam empat kolom di atas adalah hasil observasi Fase 0.
- Halaman anak yang dibangun pada pass ini (per instruksi): homepage (/), Pricing (/license), Story (/about), Roadmap (/roadmap).
- Halaman anak yang TIDAK dibangun pada pass ini (isi tidak tercatat): Updates, halaman perbandingan (vs mymind / Raindrop.io / Anybox / Eagle, mymind alternatives, All comparisons), Guides, FAQ, Blog, Support, Feedback, Press kit, Affiliates, Terms, Privacy. Tautan ke halaman-halaman itu memakai href "#" dengan komentar penjelas.
- "Manage license" adalah satu-satunya tautan mirip akun — TIDAK DIBUKA/DIMASUKI saat observasi; halaman akun TIDAK dibangun.
- Tanpa halaman login; tanpa paywall yang teramati.
- Sifat konten: sebagian besar konten marketing STATIS; homepage punya product-tour interaktif dengan tab dan video demo 11 detik. Tanpa audio, peta, atau 3D yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa di header atau footer. Tema: TERANG, tanpa toggle gelap/terang (terkonfirmasi Fase 0).
- Urutan replikasi (per Fase 0): homepage, Pricing (/license), Story (/about), Roadmap (/roadmap).

## 3. PALET WARNA (dideskripsikan saja — TIDAK ADA hex yang dipublikasikan)
- Latar: putih / sangat terang.
- Teks utama: gelap (nyaris hitam).
- Kartu fitur: softly shaded — warna netral terang yang lembut, sedikit lebih gelap dari latar.
- Tidak ada nama warna aksen atau hex yang dipublikasikan untuk situs ini — jangan klaim hex apa pun.
- Tidak ada warna saturasi kuat yang teramati di chrome situs; warna muncul hampir hanya di dalam screenshot produk (preview aplikasi Mac).
- Catatan: galeri One Page Love menggambarkannya sebagai "spacious editorial typography, large native-app previews and a structured grid of softly shaded feature cards" — deskripsi ini berasal dari galeri, bukan dari situs.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan untuk situs ini — jangan karang nama font.
- Karakter yang teramati/dideskripsikan: spacious editorial typography — headline besar yang tenang dengan line spacing yang lega, dan body face yang lebih kecil dan polos. Headline memakai sentence case dan restrained, tidak shouty.
- Berat font: tidak tercatat berat pastinya di kedua sumber — jangan menebak berat; gunakan berat medium/reguler yang tenang, jangan extra-bold.
- Radius sudut: kartu fitur softly shaded (radius lembut, tidak tercatat nilainya). Bayangan: tidak tercatat. Divider: tidak tercatat.

## 5. LAYOUT UMUM
- Centred single column, vertical rhythm yang lega, editorial dan tenang.
- Large native-app previews (screenshot aplikasi Mac) adalah perangkat visual utama; feature grid terstruktur dan tenang.
- Satu gaya headline editorial, satu gaya kartu (softly shaded), badge "Opt-in" sebagai satu-satunya label berulang (per catatan Tole).
- Konsistensi tinggi: satu gaya headline editorial, satu gaya kartu.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif product-tour vs feature grids TIDAK terverifikasi (lihat section 12):
1. Header / nav (logo, Story, Roadmap, Updates, Pricing, Resources dropdown, "Get NightRun Lab")
2. Hero — badge "#1 Product of the Day on Product Hunt", H1, subhead, CTA "Download for Mac" + "Buy a license · $39", preview aplikasi besar
3. Product tour — tab interaktif: Library, Image details, Reader, Notes, Inbox, Search, Spaces, PDFs, Assistant + video demo 11 detik (hanya Fase 0; posisi relatif terhadap feature grids tidak tercatat)
4. Capture features (grid 5 kartu — hanya catatan Tole)
5. Search features (grid 7 kartu — hanya catatan Tole)
6. AI section — "AI that works with your library." (hanya catatan Tole)
7. Closing CTA — "Start building your personal context library." (hanya catatan Tole)
8. Footer — empat kolom + tagline + © 2026 NightRun Lab

Pricing (/license):
1. Header / nav (sama)
2. H1 "Pay once. Keep NightRun Lab." + sub "Try it free for a week. One payment to keep it. No subscription."
3. Opsi lisensi: Free trial, lisensi $39, atau $59 untuk lisensi + dua kursi tambahan untuk satu komputer tambahan (rincian susunan kartu TIDAK tercatat — lihat section 12)
4. Footer (sama)

Story (/about):
1. Header / nav (sama)
2. H1 "The idea behind NightRun Lab" + sub "Why I'm building a thinking tool that doesn't make you think about it."
3. Paragraf pembuka (dimulai: "I always wanted an app where I could quickly capture my thoughts, ideas, and inspiration, along with visuals I like, and store everything in one place…" — kelanjutan TIDAK tercatat)
4. Footer (sama)

Roadmap (/roadmap):
1. Header / nav (sama)
2. H1 "What's next" + sub "What we're building to make NightRun Lab more open, intelligent, and useful."
3. Section "In progress" — Smart Spaces
4. Section "Planned" — Import and export from other tools, Camera capture for iOS, Twitter bookmark sync, RSS feed sync
5. Section "To do" — Firefox extension
6. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo NightRun Lab (bentuk logo TIDAK tercatat — lihat section 12).
- Tengah: Story, Roadmap, Updates, Pricing, Resources (dropdown).
- Kanan: tombol "Get NightRun Lab".
- Dropdown Resources TIDAK DIBUKA saat Fase 0 — isi disimpulkan dari footer: Guides, FAQ, Blog, Updates, Roadmap (KESIMPULAN, bukan teramati).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero (homepage)
- Badge (verbatim): "#1 Product of the Day on Product Hunt"
- H1 (verbatim, mengikuti Fase 0 — observasi browser live): "A Personal Context Library that remembers."
- Subhead (verbatim, Fase 0): "Save notes, bookmarks, screenshots and PDFs in one local library. Find anything, then hand that context to your agents."
- Tombol: "Download for Mac" dan "Buy a license · $39"
- Preview aplikasi besar di bawah copy: screenshot aplikasi Mac (visual bookmark library, search) — gambar produk berhak cipta, diganti stand-in di replika (lihat laporan verifikasi).
- KONFLIK HERO (lihat section 12): catatan Tole mencatat headline berbeda — "Save, organize, and search your notes, bookmarks, and files." dengan sub-copy "A personal context library for research, visual inspiration, and everyday ideas. Fully local and private by default." Build mengikuti Fase 0.
- Tidak ada: form, kolom pencarian di hero.

### 7.3 Product tour (homepage)
- Tour interaktif dengan TAB (terverifikasi Fase 0): Library, Image details, Reader, Notes, Inbox, Search, Spaces, PDFs, Assistant (9 tab, urutan seperti tercantum).
- Video demo 11 detik di dalam tour — video diganti placeholder/stand-in di replika; jangan klaim video berfungsi (lihat laporan verifikasi).
- Isi tiap tab (judul/panel per tab) TIDAK tercatat di kedua sumber — di replika tiap tab menampilkan panel stand-in berlabel nama tabnya, bukan konten yang dikarang (lihat section 12).
- Model interaksi: klik tab mengganti panel yang tampil (per Fase 0: "product-tour interaktif dengan tab").

### 7.4 Capture features (grid 5 kartu — hanya catatan Tole)
- "Quick Capture" — "Save notes, links, and screenshots with a global shortcut on Mac."
- "Inbox First" — "Save now, organize later."
- "Spaces & Tags" — "Organize bookmarks, notes, and files by project, research topic, or idea."
- "Visual bookmark library" — "Browse saved bookmarks, images, and screenshots together in a visual library."
- "From Any App" — "Capture from Mac, Chrome, and iPhone into one library."
- Heading section untuk grid ini TIDAK tercatat (catatan Tole menyebut grid "tidak berlabel" sebagai masalah) — jangan tambahkan heading karangan.

### 7.5 Search features (grid 7 kartu — hanya catatan Tole)
- "Search your saved content" — "Search notes, saved articles, PDF text, and words inside screenshots with local full-text search."
- "Voice Memos" — "Record thoughts before they disappear."
- "Highlight & Annotate" — "Highlight articles and annotate PDFs. Keep your notes beside the source."
- "AI Summaries" — "Opt-in. Revisit articles, links, and PDFs faster." (badge "Opt-in")
- "Bring Your Own AI" — "Opt-in. Use your own key from OpenAI, Anthropic, Gemini or OpenRouter, or run models locally with Ollama." (badge "Opt-in")
- "Your agents, connected" — "Claude, Cursor or Codex can search and read your library over MCP."
- "Fully local" — "Keep your library on your devices. Browse and search offline, with optional private iCloud sync."
- Heading section untuk grid ini TIDAK tercatat — jangan tambahkan heading karangan.

### 7.6 AI section (hanya catatan Tole)
- Heading (verbatim): "AI that works with your library."
- Sub-copy (verbatim): "Your agents can read it. AI keeps it organized."
- Blok 1: "Works with your agents" — "Claude, Cursor and Codex can search and read it over MCP."
- Blok 2: "Organizes itself" — "Opt-in. New captures get a title, tags and a Space."
- Baris (verbatim): "Articles, PDFs, images, audio, video, code, and more. Every format renders natively."

### 7.7 Closing CTA (hanya catatan Tole)
- Heading (verbatim): "Start building your personal context library."
- Tombol: "Download for Mac"
- Note (verbatim): "7-day free trial · macOS 14.3+ (Apple Silicon & Intel) · Free on iPhone & iPad"

### 7.8 Testimonials — TIDAK DIBANGUN (konflik sumber)
- Catatan Tole mencatat section "Loved by people who use it" dengan tiga kutipan (Venkat, Cofounder, Encrata; shivam, @nightrunlab; Toms Stals, Web designer) + tautan "Read more from people using NightRun Lab" — teks lengkap kutipan ada di catatan Tole.
- Fase 0 (browser live) menyatakan: "Tidak ada testimonial/quote terlihat di homepage."
- KONFLIK — build mengikuti Fase 0: section testimonial TIDAK dibangun. Kutipan Tole disimpan di section 12 sebagai bahan observasi ulang, bukan sebagai isi build.

### 7.9 Pricing (/license)
- H1 (verbatim, Fase 0): "Pay once. Keep NightRun Lab."
- Sub (verbatim, Fase 0): "Try it free for a week. One payment to keep it. No subscription."
- Opsi (verbatim, Fase 0): Free trial; lisensi $39; atau $59 untuk lisensi + dua kursi tambahan untuk satu komputer tambahan.
- Susunan kartu/tabel harga, teks tombol, dan detail lain TIDAK tercatat — lihat section 12.
- Catatan Tole (konflik sebagian): "$39 figure appears only in page metadata" dan "no pricing table on the home page" — ini konsisten dengan tidak adanya harga di homepage, tetapi Fase 0 memverifikasi harga $39/$59 ada di halaman /license.

### 7.10 Story (/about)
- H1 (verbatim, Fase 0): "The idea behind NightRun Lab"
- Sub (verbatim, Fase 0): "Why I'm building a thinking tool that doesn't make you think about it."
- Paragraf pertama (verbatim, awal saja — kelanjutan TIDAK tercatat): "I always wanted an app where I could quickly capture my thoughts, ideas, and inspiration, along with visuals I like, and store everything in one place…"
- Isi lanjutan halaman TIDAK tercatat — lihat section 12.

### 7.11 Roadmap (/roadmap)
- H1 (verbatim, Fase 0): "What's next"
- Sub (verbatim, Fase 0): "What we're building to make NightRun Lab more open, intelligent, and useful."
- Section "In progress" — item: Smart Spaces
- Section "Planned" — item: Import and export from other tools, Camera capture for iOS, Twitter bookmark sync, RSS feed sync
- Section "To do" — item: Firefox extension
- Deskripsi tiap item, urutan di dalam tiap section, dan elemen lain TIDAK tercatat — lihat section 12.

### 7.12 Footer (semua halaman)
- Tagline (verbatim): "A Personal Context Library. Local-first, on Mac, iPhone and iPad."
- Empat kolom (lihat section 2):
  - Product: Download for Mac, iPhone and iPad, Chrome extension, Pricing, Manage license
  - Compare: vs mymind, vs Raindrop.io, vs Anybox, vs Eagle, mymind alternatives, All comparisons
  - Learn: Guides, FAQ, Blog, Updates, Roadmap
  - Company: Story, Support, Feedback, Press kit, Affiliates, Follow on X
- Tautan lain: Terms, Privacy (penempatan kolom TIDAK tercatat — diletakkan di baris bawah footer).
- Baris copyright: "© 2026 NightRun Lab"
- Heading kolom: "Product", "Compare", "Learn", "Company" — seperti tercantum di Fase 0.

## 8. KOMPONEN & INTERAKSI
- Tombol: "Download for Mac", "Buy a license · $39" (hero); "Get NightRun Lab" (nav); "Download for Mac" (closing CTA).
- Product-tour tabs: 9 tab (Library, Image details, Reader, Notes, Inbox, Search, Spaces, PDFs, Assistant) — klik tab mengganti panel; video demo 11 detik di dalam tour (stand-in di replika).
- Feature cards: kartu softly shaded dengan judul pendek + satu baris deskripsi; badge kecil "Opt-in" pada fitur AI (AI Summaries, Bring Your Own AI, Organizes itself).
- App preview: screenshot aplikasi Mac besar di hero (stand-in di replika).
- Testimonial cards: TIDAK DIBANGUN (konflik sumber — lihat 7.8 dan 12).
- Animasi (per generation prompt Tole, TIDAK terverifikasi sebagai perilaku live): fade/slide saat scroll, kartu terangkat saat hover, parallax halus pada preview, kartu testimonial muncul satu per satu. Perilaku ini TIDAK teramati di Fase 0 — di replika hanya hover ringan pada kartu yang dipakai; animasi scroll/parallax TIDAK dibangun sebagai perilaku yang diklaim sama dengan aslinya (lihat laporan verifikasi).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 4 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ganti panel product tour | klik | Klik salah satu dari 9 tab (Library, Image details, Reader, Notes, Inbox, Search, Spaces, PDFs, Assistant) mengganti panel yang tampil di dalam tour; gambar tour dan caption swap sebagai satu unit, mis. "Library — 1 of 9" → "Image details — 2 of 9"; lengkap di tampilan post-click, tidak ada crossfade yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Video demo 11 detik di dalam tour | auto | Video demo autoplay saat load dan loop di dalam product tour; screenshot app di dalam panel tour main — tick/tile seleksi berubah frame demi frame (tick biru muncul di tile speaker Braun, "1 selected" / "2 selected"); klik "Pause library demo" membekukannya pada satu frame dan tombol kembali jadi "Play library demo"; klik Play melanjutkannya. Label accessibility tree "Unable to play media." / disabled adalah artefak browser, bukan failure playback — video terlihat main | 11 detik | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Section fade/slide saat scroll | scroll | Section muncul dengan fade/slide saat digulir — TIDAK teramati: observasi live 23 Nov 2026 tidak mendeteksi scroll reveal; kartu fitur, pricing, dan footer tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Kartu fitur terangkat saat hover | hover | Kartu softly shaded terangkat sedikit saat kursor di atasnya | tidak tercatat | TIDAK terverifikasi di observasi |
| 5 | Parallax halus pada preview aplikasi | scroll | Preview aplikasi Mac bergeser dengan parallax halus saat scroll — TIDAK teramati: yang teramati saat scroll justru panel tour yang pinned (lihat #12), bukan parallax pada preview | tidak tercatat | TIDAK terverifikasi di observasi |
| 6 | Kartu testimonial muncul satu per satu | scroll | Kartu testimonial muncul berurutan saat scroll; section testimonial sendiri tidak teramati di Fase 0 | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Hover state tombol download | hover | Tombol download berubah lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi |
| 8 | Dropdown Resources terbuka | klik | Klik "Resources" membuka menu dropdown di nav | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dropdown Resources, catat isi dan cara membukanya |
| 9 | Perilaku header saat scroll | scroll | Header tetap, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gulir halaman, catat perilaku header |
| 10 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |
| 11 | Rotasi kata/frasa headline | auto (on load) | Baris kedua H1 "A Personal Context Library" berputar: "that remembers." → "that works offline." → "open to your agents."; sudah berubah dalam window berwaktu ~4 detik (4.542/213.120 pixel halaman yang di-sample berubah dalam 4 detik — headline + demo video) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Panel tour menempel saat scroll (sticky) | scroll | Gambar tour tetap pinned/clipped di atas viewport dengan band blur di atas dan bawahnya sementara kartu fitur scroll di bawahnya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Daftar format / marquee | auto (on load) | Strip duplikat "Articles, Images, Video, Code, PDFs, Notes, Tweets, Posts, Links, Audio…" di bawah halaman; teks duplikat konsisten dengan marquee looping, tapi gerakan horizontal TIDAK terkonfirmasi dalam window berwaktu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati gerakan horizontal strip, catat kecepatan dan arah |

- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat di landing publik. Pagination/load more/infinite scroll — tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik.
- Alur yang ada hanya navigasi: klik tautan nav/menu → halaman terkait; klik "Download for Mac" → unduhan (tidak diikuti saat observasi); klik "Buy a license · $39" → pembelian lisensi (tidak dilakukan saat observasi); klik "Manage license" → halaman mirip akun (tidak dibuka/dimasuki saat observasi).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.
- Free trial: 7 hari ("Try it free for a week" / "7-day free trial") — alur trial tidak diamati sampai selesai.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text/DOM fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole: responsive tidak terverifikasi; hanya satu fetch ukuran desktop yang dilakukan; tidak ada viewport mobile/tablet yang dicek.

## 11. YANG TIDAK ADA
- Tidak ada testimonial/quote yang terlihat di homepage (per Fase 0 — konflik dengan catatan Tole, lihat 7.8 dan 12).
- Tidak ada harga/tabel harga di homepage (per catatan Tole; harga $39 hanya muncul sebagai CTA "Buy a license · $39" dan di halaman /license).
- Tidak ada video (selain video demo 11 detik di dalam product tour), audio, peta, penampil 3D, atau embed lain di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada halaman login; "Manage license" satu-satunya tautan mirip akun dan tidak dibuka.
- Catatan format lama Tole (bagian "ISSUES" dan "IMPROVEMENT RECOMMENDATIONS" di generation prompt-nya) merekomendasikan MENAMBAH satu baris harga di dekat CTA download, MENAMBAH sticky header minimal (Features, AI, Reviews, Download), dan MEMBERI LABEL pada kedua feature grid ("Capture", "Search & AI") — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan baris harga di homepage, TIDAK menambahkan sticky header dengan label karangan, dan TIDAK memberi label grid karangan. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HERO: catatan Tole mencatat headline "Save, organize, and search your notes, bookmarks, and files." + sub-copy "A personal context library for research, visual inspiration, and everyday ideas. Fully local and private by default." Fase 0 (browser live, 22 Nov 21:20–21:27 WIB) mengamati H1 "A Personal Context Library that remembers." + subhead "Save notes, bookmarks, screenshots and PDFs in one local library. Find anything, then hand that context to your agents." Build mengikuti Fase 0. Kemungkinan situs berubah antara kedua observasi, atau Tole mencatat title/meta sebagai headline. Perlu cek ulang live.
- KONFLIK TESTIMONIAL: catatan Tole mencatat section "Loved by people who use it" dengan tiga kutipan lengkap:
  - Venkat, Cofounder, Encrata — "my brain before NightRun Lab: 47 tabs, 9 read later apps, zero recall. my brain after NightRun Lab: save from mac, iphone, chrome. ask "what did i save about x?" get the exact link, note or highlight in seconds."
  - shivam, @nightrunlab — "I've been looking for an app that lets me capture everything: notes, voice notes, articles, all kinds of media, and quick captures from my desktop—for SO long, and I finally found NightRun Lab! It's exactly what I've been looking for. And the UI makes me love it even more. So much cleaner than mymind!"
  - Toms Stals, Web designer — "NightRun Lab has quickly become a crucial part of my daily workflow as a web designer. I love how quickly I can capture things, how intuitive the UI is, and that it just works offline on my local machine."
  - Plus tautan "Read more from people using NightRun Lab" dan tiga foto avatar kecil (Venkat, shivam, Toms Stals).
  Fase 0 menyatakan tidak ada testimonial/quote terlihat di homepage. Build mengikuti Fase 0 (tidak dibangun). Perlu cek ulang live — mungkin testimonial ada di bawah fold yang tidak terlihat di Fase 0, atau sudah dihapus dari live site.
- KONFLIK ARSITEKTUR: Tole membaca halaman sebagai "single scrolling landing page" tanpa label nav; Fase 0 memverifikasi multi-page dengan nav Story/Roadmap/Updates/Pricing/Resources/"Get NightRun Lab". Build mengikuti Fase 0.
- SINTESIS URUTAN SECTION HOMEPAGE: urutan di section 6 menggabungkan urutan Tole (hero → capture grid → search grid → AI → testimonials → closing CTA) dengan product-tour Fase 0 (posisi relatif terhadap grid tidak tercatat). Urutan relatif tour vs grid TIDAK terverifikasi — penempatan tour setelah hero di spesifikasi ini adalah sintesis, bukan hasil observasi.
- ISI TIAP TAB PRODUCT TOUR: hanya nama 9 tab yang tercatat (Library, Image details, Reader, Notes, Inbox, Search, Spaces, PDFs, Assistant). Judul/panel/konten tiap tab TIDAK tercatat. Video demo 11 detik: isi video TIDAK tercatat.
- ISI HALAMAN ANAK (selain H1/sub/daftar yang tercatat): susunan kartu harga di /license, teks tombol, kelanjutan paragraf /about, deskripsi item roadmap, dan isi Updates/halaman perbandingan/Guides/FAQ/Blog/Support/Feedback/Press kit/Affiliates/Terms/Privacy TIDAK tercatat. Halaman-halaman itu tidak dibangun pada pass ini (kecuali /license, /about, /roadmap dengan isi yang tercatat saja).
- ISI DROPDOWN RESOURCES: tidak dibuka saat Fase 0; isi (Guides, FAQ, Blog, Updates, Roadmap) disimpulkan dari footer — KESIMPULAN, bukan teramati.
- Bentuk logo NightRun Lab, perilaku header saat scroll, dan judul halaman (title tag) — tidak terverifikasi di Fase 0; title tag di atas berasal dari catatan Tole.
- Animasi scroll/parallax/hover dan state komponen — tidak teramati di Fase 0; klaim animasi di generation prompt Tole tidak terverifikasi sebagai perilaku live.
- OBSERVASI LIVE 23 NOV 2026 (batch 5, cloud browser) — HEADLINE BERPUTAR: H1 yang di Fase 0 tercatat statis "A Personal Context Library that remembers." ternyata baris keduanya berputar ("that remembers." → "that works offline." → "open to your agents."). Interval rotasi dan transisi (fade vs. slide) belum terukur — perlu observasi ulang.
- OBSERVASI LIVE 23 NOV 2026 — SCROLL REVEAL DIBANTAH: tidak ada fade/slide saat scroll; kartu fitur, pricing, dan footer tiba sudah terbentuk penuh. Klaim lama §8A #3 (section fade/slide) TIDAK terverifikasi di observasi.
- OBSERVASI LIVE 23 NOV 2026 — PARALLAX TIDAK TERAMATI: tidak ada parallax pada preview aplikasi saat scroll; yang teramati justru panel tour yang pinned/clipped dengan band blur (§8A #12). Klaim lama §8A #5 TIDAK terverifikasi di observasi.
- OBSERVASI LIVE 23 NOV 2026 — VIDEO DEMO TERKONFIRMASI BERFUNGSI: video 11 detik autoplay, loop, dan Pause/Play bekerja ("Pause library demo" ↔ "Play library demo"). Label accessibility tree "Unable to play media." / disabled adalah artefak browser, bukan failure playback — jangan dicatat sebagai video gagal.
- OBSERVASI LIVE 23 NOV 2026 — MARQUEE FORMAT BELUM TERKONFIRMASI: strip duplikat "Articles, Images, Video, Code, PDFs, Notes, Tweets, Posts, Links, Audio…" ada di bawah halaman, tapi gerakan horizontal tidak terkonfirmasi — perlu observasi ulang (kecepatan/arah).
- OBSERVASI LIVE 23 NOV 2026 — KLAIM HOVER TIDAK DIUJI: hover kartu fitur (§8A #4) dan hover tombol download (§8A #7) tidak diuji dalam observasi batch 5 — keduanya tetap TIDAK terverifikasi di observasi.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik "Manage license" — tidak dibuka/dimasuki; isi tidak teramati, tidak dibangun.
- Konten dinamis: harga $39/$59 adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: screenshot aplikasi Mac dan foto avatar testimonial tidak bisa disalin mentah — replika memakai stand-in, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Semua nilai warna: dideskripsikan saja (putih/sangat terang, teks gelap, kartu softly shaded) — TIDAK ADA hex yang dipublikasikan atau dilaporkan pihak ketiga untuk situs ini; jangan tambahkan hex.
