# PROMPT FINAL — REPLIKA 1:1 NightRun Lab (nightrunlab.example)
# URL: https://nightrunlab.example
# JENIS SITUS: Company profile / landing page (aplikasi Mac/iPhone/iPad: personal knowledge base & bookmark manager)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch + One Page Love gallery)
# | Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — warna dan
# tipografi dideskripsikan saja, TIDAK ADA hex yang diklaim.
# Spesifikasi lengkap: replika-resurf-spesifikasi.md. Laporan perbedaan:
# replika-resurf-laporan-beda.md. Replika hasil build:
# NightRun Lab/index.html (+ pricing.html, about.html, roadmap.html).
# KONFLIK SUMBER: catatan Tole dan Fase 0 berbeda di hero dan testimonial — build
# mengikuti FASE 0 (observasi browser live, paling baru). Lihat §12.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
NightRun Lab (https://nightrunlab.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "A Personal Context Library that remembers." tetap begitu.
  "Buy a license · $39" tetap begitu (perhatikan "·"). "7-day free trial · macOS 14.3+
  (Apple Silicon & Intel) · Free on iPhone & iPad" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat untuk situs ini — bila
  menemukannya saat observasi ulang, pertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$39" jangan jadi "$40". "$59" jangan jadi "$60".
  "11 detik" video demo jangan diubah. "© 2026 NightRun Lab" jangan diubah tahunnya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah baris harga di homepage,
  JANGAN tambah sticky header minimal, JANGAN beri label karangan pada kedua feature grid
  ("Capture"/"Search & AI") — audit format lama merekomendasikannya, tapi situs asli
  TIDAK punya ketiganya. JANGAN tambah section testimonial — Fase 0 menyatakan tidak ada
  testimonial/quote yang terlihat di homepage.
- JANGAN UBAH MODEL INTERAKSI. Product tour aslinya 9 tab yang diklik untuk mengganti
  panel — jangan dibuat accordion, carousel, atau scroll-pinned. Video demo 11 detik
  aslinya video — jangan dibuat pemutar yang diklaim berfungsi bila hanya stand-in.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + Pricing
  (/license) + Story (/about) + Roadmap (/roadmap) tetap begitu; jangan jadikan satu
  halaman panjang, jangan tambah halaman Updates/perbandingan/Guides/FAQ/Blog yang
  isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Tagline footer tetap di footer, bukan di hero. "© 2026 NightRun Lab"
  tetap di baris bawah footer.
- JANGAN UBAH BERAT FONT. Headline aslinya tenang/restrained — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat untuk
  situs ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Screenshot aplikasi Mac berhak cipta — bangun
  ulang mockup UI dari teks terekam; kalau harus memakai pengganti, catat itu sebagai
  perbedaan di laporan verifikasi. Video demo 11 detik diganti placeholder/stand-in —
  jangan klaim video berfungsi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
NightRun Lab — https://nightrunlab.example — Company profile / landing page (aplikasi Mac/iPhone/iPad:
personal knowledge base & bookmark manager, "A Personal Context Library"). Maker (per
One Page Love): Deep Lakhani. Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch +
galeri One Page Love) + Fase 0 22 Nov 2026, 21:20–21:27 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://nightrunlab.example Nav: Story /about, Roadmap /roadmap, Updates,
Pricing /license, Resources (dropdown), "Get NightRun Lab".
- Menu Resources TIDAK DIBUKA saat Fase 0 — isinya disimpulkan dari footer (Guides, FAQ,
  Blog, Updates, Roadmap); tandai sebagai kesimpulan, bukan teramati.
- Footer (empat kolom): Product (Download for Mac, iPhone and iPad, Chrome extension,
  Pricing, Manage license); Compare (vs mymind, vs Raindrop.io, vs Anybox, vs Eagle,
  mymind alternatives, All comparisons); Learn (Guides, FAQ, Blog, Updates, Roadmap);
  Company (Story, Support, Feedback, Press kit, Affiliates, Follow on X). Plus Terms,
  Privacy (penempatan kolom tidak tercatat). Tagline: "A Personal Context Library.
  Local-first, on Mac, iPhone and iPad." — "© 2026 NightRun Lab".
- "Manage license" satu-satunya tautan mirip akun — tidak dibuka/dimasuki; halaman akun
  TIDAK dibangun. Tanpa halaman login.
- Konten STATIS + product tour interaktif dengan tab dan video demo 11 detik. Tanpa audio,
  peta, atau 3D. Bahasa Inggris saja. Tema TERANG, tanpa toggle gelap/terang.

## 3. PALET WARNA (dideskripsikan saja — TIDAK ADA hex yang dipublikasikan)
Latar putih/sangat terang; teks utama gelap (nyaris hitam); kartu fitur softly shaded
(netral terang, sedikit lebih gelap dari latar). Tidak ada nama warna aksen atau hex yang
dipublikasikan — jangan klaim hex apa pun. Warna saturasi muncul hampir hanya di dalam
screenshot produk.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Spacious editorial
typography: headline besar yang tenang dengan line spacing lega, body face lebih kecil
dan polos. Headline sentence case, restrained, tidak shouty. Berat font tidak tercatat —
jangan menebak; gunakan berat medium/reguler yang tenang, jangan extra-bold.

## 5. LAYOUT UMUM
Centred single column, vertical rhythm lega, editorial dan tenang. Large native-app
previews adalah perangkat visual utama; feature grid terstruktur dan tenang. Satu gaya
headline editorial, satu gaya kartu (softly shaded), badge "Opt-in" satu-satunya label
berulang.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (badge, H1, subhead, CTA, preview aplikasi) → Product tour (9 tab +
video demo 11 detik) → Capture features (grid 5 kartu) → Search features (grid 7 kartu)
→ AI section → Closing CTA → Footer (empat kolom).
(Urutan relatif tour vs feature grids adalah sintesis — lihat §12.)
Pricing (/license): header → H1 "Pay once. Keep NightRun Lab." + sub → opsi lisensi → footer.
Story (/about): header → H1 "The idea behind NightRun Lab" + sub → paragraf pembuka → footer.
Roadmap (/roadmap): header → H1 "What's next" + sub → In progress → Planned → To do → footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo NightRun Lab. Tengah: Story, Roadmap, Updates, Pricing, Resources (dropdown).
Kanan: tombol "Get NightRun Lab". Dropdown Resources: isi disimpulkan dari footer (Guides, FAQ,
Blog, Updates, Roadmap) — kesimpulan, bukan teramati.

### Hero
Badge: "#1 Product of the Day on Product Hunt"
H1: "A Personal Context Library that remembers."
Subhead: "Save notes, bookmarks, screenshots and PDFs in one local library. Find anything, then hand that context to your agents."
Tombol: "Download for Mac" dan "Buy a license · $39"
Preview aplikasi besar di bawah copy: screenshot aplikasi Mac (stand-in di replika).

### Product tour
9 tab (urutan persis): Library, Image details, Reader, Notes, Inbox, Search, Spaces,
PDFs, Assistant. Klik tab mengganti panel. Video demo 11 detik di dalam tour — diganti
placeholder/stand-in; jangan klaim video berfungsi. Isi tiap tab TIDAK tercatat (penanda).

### Capture features (grid 5 kartu)
- "Quick Capture" — "Save notes, links, and screenshots with a global shortcut on Mac."
- "Inbox First" — "Save now, organize later."
- "Spaces & Tags" — "Organize bookmarks, notes, and files by project, research topic, or idea."
- "Visual bookmark library" — "Browse saved bookmarks, images, and screenshots together in a visual library."
- "From Any App" — "Capture from Mac, Chrome, and iPhone into one library."
Heading section TIDAK tercatat — jangan tambahkan heading karangan.

### Search features (grid 7 kartu)
- "Search your saved content" — "Search notes, saved articles, PDF text, and words inside screenshots with local full-text search."
- "Voice Memos" — "Record thoughts before they disappear."
- "Highlight & Annotate" — "Highlight articles and annotate PDFs. Keep your notes beside the source."
- "AI Summaries" — "Opt-in. Revisit articles, links, and PDFs faster." (badge "Opt-in")
- "Bring Your Own AI" — "Opt-in. Use your own key from OpenAI, Anthropic, Gemini or OpenRouter, or run models locally with Ollama." (badge "Opt-in")
- "Your agents, connected" — "Claude, Cursor or Codex can search and read your library over MCP."
- "Fully local" — "Keep your library on your devices. Browse and search offline, with optional private iCloud sync."
Heading section TIDAK tercatat — jangan tambahkan heading karangan.

### AI section
Heading: "AI that works with your library."
Sub-copy: "Your agents can read it. AI keeps it organized."
- "Works with your agents" — "Claude, Cursor and Codex can search and read it over MCP."
- "Organizes itself" — "Opt-in. New captures get a title, tags and a Space."
Baris: "Articles, PDFs, images, audio, video, code, and more. Every format renders natively."

### Closing CTA
Heading: "Start building your personal context library."
Tombol: "Download for Mac"
Note: "7-day free trial · macOS 14.3+ (Apple Silicon & Intel) · Free on iPhone & iPad"

### Testimonials — TIDAK DIBANGUN
Fase 0: tidak ada testimonial/quote terlihat di homepage. (Catatan Tole mencatat
"Loved by people who use it" + 3 kutipan — konflik, lihat §12; build mengikuti Fase 0.)

### Pricing (/license)
H1: "Pay once. Keep NightRun Lab."
Sub: "Try it free for a week. One payment to keep it. No subscription."
Opsi: Free trial; lisensi $39; atau $59 untuk lisensi + dua kursi tambahan untuk satu
komputer tambahan. Susunan kartu dan teks tombol TIDAK tercatat (pendekatan di replika).

### Story (/about)
H1: "The idea behind NightRun Lab"
Sub: "Why I'm building a thinking tool that doesn't make you think about it."
Paragraf pertama (awal saja): "I always wanted an app where I could quickly capture my thoughts, ideas, and inspiration, along with visuals I like, and store everything in one place…"
Kelanjutan TIDAK tercatat (penanda).

### Roadmap (/roadmap)
H1: "What's next"
Sub: "What we're building to make NightRun Lab more open, intelligent, and useful."
- "In progress" — Smart Spaces
- "Planned" — Import and export from other tools, Camera capture for iOS, Twitter bookmark sync, RSS feed sync
- "To do" — Firefox extension

### Footer
Tagline: "A Personal Context Library. Local-first, on Mac, iPhone and iPad."
Empat kolom (lihat §2) + "© 2026 NightRun Lab". Terms/Privacy di baris bawah (penempatan pendekatan).

## 8. KOMPONEN & INTERAKSI
- Tombol: "Download for Mac", "Buy a license · $39" (hero); "Get NightRun Lab" (nav); "Download for Mac" (closing CTA).
- Product-tour tabs: 9 tab — klik mengganti panel; video demo 11 detik (stand-in).
- Feature cards: kartu softly shaded, judul pendek + satu baris deskripsi; badge kecil "Opt-in" pada fitur AI.
- App preview: screenshot aplikasi Mac besar di hero (stand-in).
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

- State komponen sistematis TIDAK tercatat — hanya hover ringan pada kartu yang dipakai; animasi scroll/parallax tidak diklaim sama dengan aslinya.
- Loader/preloader: tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu → halaman
terkait; "Download for Mac" → unduhan (tidak diikuti); "Buy a license · $39" → pembelian
(tidak dilakukan); "Manage license" → halaman mirip akun (tidak dibuka). Free trial 7 hari
— alur trial tidak diamati sampai selesai.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada testimonial/quote yang terlihat di homepage (per Fase 0); tidak ada harga/tabel
harga di homepage; tidak ada video (selain demo 11 detik di tour), audio, peta, penampil 3D,
atau embed lain; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada form,
kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau halaman
login di landing publik. Perbaikan audit format lama Tole (tambah baris harga di homepage,
tambah sticky header minimal, beri label grid "Capture"/"Search & AI") SENGAJA tidak
diterapkan — aturan Moy: tiru situs apa adanya.

## 12. YANG BELUM PASTI
- KONFLIK HERO: Tole mencatat headline "Save, organize, and search your notes, bookmarks, and files." + sub-copy "A personal context library for research, visual inspiration, and everyday ideas. Fully local and private by default." Fase 0 mengamati H1 "A Personal Context Library that remembers." + subhead "Save notes, bookmarks, screenshots and PDFs in one local library. Find anything, then hand that context to your agents." Build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK TESTIMONIAL: Tole mencatat "Loved by people who use it" + 3 kutipan lengkap (Venkat, Cofounder, Encrata; shivam, @nightrunlab; Toms Stals, Web designer) + "Read more from people using NightRun Lab". Fase 0: tidak ada testimonial/quote terlihat di homepage. Build mengikuti Fase 0 (tidak dibangun); perlu cek ulang live.
- KONFLIK ARSITEKTUR: Tole membaca halaman sebagai single scrolling landing page tanpa label nav; Fase 0 memverifikasi multi-page dengan nav. Build mengikuti Fase 0.
- SINTESIS URUTAN SECTION: urutan relatif product tour vs feature grids tidak terverifikasi.
- ISI TIAP TAB PRODUCT TOUR: hanya nama 9 tab yang tercatat; judul/panel/konten tiap tab dan isi video demo 11 detik tidak tercatat.
- ISI HALAMAN ANAK: susunan kartu harga /license, teks tombol, kelanjutan /about, deskripsi item roadmap, isi Updates/halaman perbandingan/Guides/FAQ/Blog/Support/Feedback/Press kit/Affiliates/Terms/Privacy tidak tercatat.
- ISI DROPDOWN RESOURCES: tidak dibuka saat Fase 0; disimpulkan dari footer — kesimpulan, bukan teramati.
- Bentuk logo, perilaku header saat scroll, title tag (dari catatan Tole) — tidak terverifikasi di Fase 0.
- Animasi scroll/parallax/hover dan state komponen — tidak teramati di Fase 0.
- OBSERVASI LIVE 23 NOV 2026 (batch 5, cloud browser) — HEADLINE BERPUTAR: H1 yang di Fase 0 tercatat statis "A Personal Context Library that remembers." ternyata baris keduanya berputar ("that remembers." → "that works offline." → "open to your agents."). Interval rotasi dan transisi (fade vs. slide) belum terukur — perlu observasi ulang.
- OBSERVASI LIVE 23 NOV 2026 — SCROLL REVEAL DIBANTAH: tidak ada fade/slide saat scroll; kartu fitur, pricing, dan footer tiba sudah terbentuk penuh. Klaim lama §8A #3 (section fade/slide) TIDAK terverifikasi di observasi.
- OBSERVASI LIVE 23 NOV 2026 — PARALLAX TIDAK TERAMATI: tidak ada parallax pada preview aplikasi saat scroll; yang teramati justru panel tour yang pinned/clipped dengan band blur (§8A #12). Klaim lama §8A #5 TIDAK terverifikasi di observasi.
- OBSERVASI LIVE 23 NOV 2026 — VIDEO DEMO TERKONFIRMASI BERFUNGSI: video 11 detik autoplay, loop, dan Pause/Play bekerja ("Pause library demo" ↔ "Play library demo"). Label accessibility tree "Unable to play media." / disabled adalah artefak browser, bukan failure playback — jangan dicatat sebagai video gagal.
- OBSERVASI LIVE 23 NOV 2026 — MARQUEE FORMAT BELUM TERKONFIRMASI: strip duplikat "Articles, Images, Video, Code, PDFs, Notes, Tweets, Posts, Links, Audio…" ada di bawah halaman, tapi gerakan horizontal tidak terkonfirmasi — perlu observasi ulang (kecepatan/arah).
- OBSERVASI LIVE 23 NOV 2026 — KLAIM HOVER TIDAK DIUJI: hover kartu fitur (§8A #4) dan hover tombol download (§8A #7) tidak diuji dalam observasi batch 5 — keduanya tetap TIDAK terverifikasi di observasi.
- Loader/preloader — tidak disebutkan di kedua sumber.
- Layout tablet/mobile — belum terverifikasi. Halaman "Manage license" — tidak dibuka.
- Harga $39/$59 adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.
- Semua nilai warna: dideskripsikan saja — TIDAK ADA hex yang dipublikasikan atau dilaporkan pihak ketiga untuk situs ini; jangan tambahkan hex.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (NightRun Lab/index.html).
- Halaman Pricing, Story, Roadmap: bangun sesuai isi yang tercatat saja (NightRun Lab/pricing.html,
  NightRun Lab/about.html, NightRun Lab/roadmap.html); bagian yang tidak tercatat memakai penanda, jangan dikarang.
- Halaman Updates, perbandingan, Guides, FAQ, Blog, Support, Feedback, Press kit, Affiliates,
  Terms, Privacy: TIDAK dibangun pada pass ini (isi tidak tercatat); tautan memakai href "#".
- Halaman "Manage license": TIDAK dibangun (tidak dibuka saat observasi).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto/video berhak cipta: pakai mockup UI yang dibangun ulang dari teks terekam dan stand-in,
  catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-resurf-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-resurf-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-resurf-final.md` — file ini.
4. Replika hasil build: `NightRun Lab/index.html`, `NightRun Lab/pricing.html`,
   `NightRun Lab/about.html`, `NightRun Lab/roadmap.html`.
