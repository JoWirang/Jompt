# SPESIFIKASI REPLIKA — Kestrel Works 85 (#706, Lapa, batch 142)

## 1. IDENTITAS
- Situs: Kestrel Works 85 (Tessellate) — https://kestrelworks85.example
- Nomor: #706 (fase 2 Lapa)
- Folder: `lapa/teamwork-graph/`
- Judul tab homepage: "Tessellate Kestrel Works 85"
- Meta description (terminal): "Visualize your connected work context, query the graph, surface personal insights, and build AI experiences - all from Kestrel Works 85 Explorer."

## 2. RINGKASAN
Kestrel Works 85 adalah produk Tessellate: graph yang otomatis membangun konteks Kestrel Works 85 dari semua tempat kerja, menjadi context engine untuk AI. Homepage berlatar hitam: intro animasi full-screen "Kestrel Works 85", hero graph jaringan (dotted lines, ikon aplikasi, foto portrait, status pills), carousel signals/context, connectors (~100 pre-built), terminal section, browser/desktop-agent section (MCP), benchmark (44% / 48%), demo graph "Project Fairydust", statistik live yang angkanya berubah antar load. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya REDIRECT ke homepage — tidak ada konten sub-page sama sekali.

## 3. STRUKTUR NAVIGASI
- Header (sticky/fixed secara visual): "Tessellate Kestrel Works 85", "About", "CLI", "MCP", "Benchmark", "Sign up", "Log in". Ada juga tombol menu "About" dan "Sections of About".
- Sub-page redirect: semua URL /pricing, /about, /blog, /contact, /careers mengarah ke https://kestrelworks85.example (homepage).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS library design-system): satu biru produk kuat (paling sering) dengan dua tint biru lebih muda, abu-abu netral gelap dan terang untuk teks/border, sedikit merah dan ungu. Latar homepage hitam (observasi browser). Kode hex tidak dipublikasikan.
- Font (terminal): sans variabel netral untuk body; sans display bermerek untuk heading; sans teks bermerek untuk body brand; mono untuk kode. Nama font tidak dipublikasikan.
- Ukuran teks tersering (terminal): 14px, 11px, 24px, 10px, 28px, 18px, 36px, 20px. Radius tersering: 3px, 6px, 24px, 10px, 4px, 999px. Breakpoint: min-width 30rem / 40rem / 48rem.

## 5. URUTAN SECTION HOMEPAGE
1. Intro animasi (reload): full-screen "Kestrel Works 85" huruf sangat besar, coretan kuning di huruf "O", huruf "A" berbentuk network graph kecil.
2. Hero: H1 "Kestrel Works 85"; sub-heading "Meet the graph that automatically builds your Kestrel Works 85 context from everywhere you work"; tombol "See your graph preview"; jaringan dotted lines menghubungkan ikon aplikasi, foto portrait, dan status pills "To do", "On track", "At risk", "Done".
3. Statistik live (angka berubah antar load — lihat §6).
4. H2 "Every signal from your work, in one place" (carousel signals/context/where work happens; kontrol "Show previous", "Show next", "Show \"The context engine behind smarter AI\"", "Show \"Context, wherever work happens\"").
5. H2 "The context engine behind smarter AI".
6. H2 "Context, wherever work happens".
7. H2 "The more you connect, the smarter your AI gets" (connectors, ~100 pre-built; "Browse connectors (opens in a new tab)").
8. H2 "Every agent, grounded in the right context" (agen: "Ravel Dev", "Caret", "Scriptor", "Quill Code", "Twinstar CLI", "MCP", "Quill", "ChatMuse", "Dara", "Bramble Pilot", "Likeable", "Framekit", "Codehub Pilot").
9. H3 "In your agent terminal" (terminal section; "Download the Kestrel Works 85 CLI").
10. H3 "In your browser and desktop agents" ("Connect to the Ravel MCP server").
11. H2 "Benchmark your AI. Measure the impact of your graph." (counter 0% → 44% dan 48%).
12. Demo graph "Project Fairydust" (node: "Project Owner", "Associated Goal", "Relevant Conversations", "Contributors", "Completed Work", "Progress Demos", "Design Updates", "Documented Decisions", "Merged Pull Requests"); tombol "See your Kestrel Works 85"; sample-question: "Draft my weekly project update" (ditampilkan tertekan), "Investigate the root cause of this regression", "How is our work actually tracking to business goals and key results?", "What happened while I was on leave?"; "Join the waitlist , (opens new window)".
13. H2 "Tour our demo or start exploring your own graph".
14. Footer (lihat §10).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA di halaman mana pun yang dikunjungi.
- Statistik — TIDAK TETAP antar load, dikutip sebagai nilai teramati saat itu (bukan angka tetap):
  - Load pertama ~04:46: "Pieces of work indexed" 18,812,742,869; "Relationships curated" 306,099,718,773; "Weekly queries" 450,935,989; "Customers using" 350K+. Dua angka pertama naik beberapa ribu antar tampilan.
  - Setelah reload ~04:49: 33,295,390,678; 167,221,480,451; 511,183,582; 350K+.
  - Load berikutnya: 33,283,579,713; 167,137,792,497; "Weekly queries" tetap 511,183,582 setelah reload.
- Benchmark: dua counter besar pertama menunjukkan "0%" / "0%", lalu menghitung naik ke "44%" dan "48%". Teks pendamping (ringkasan): pengujian internal melihat peningkatan kualitas jawaban hingga 44% dan token hingga 48% lebih sedikit.

## 7. DETAIL HOMEPAGE
- Loader / intro yang benar-benar terlihat: load pertama layar hitam dengan empat titik kecil berwarna (ungu, oranye, biru, hijau) di tengah, lalu area utama hitam sekitar 25 detik. Setelah reload: intro animasi full-screen "Kestrel Works 85" (lihat §5 butir 1). Setelah itu hero menampilkan jaringan dotted lines (lihat §5 butir 2). Antar dua pengamatan berturut-turut setelah reload, node hero tidak tampak bergerak — gerakan hero berkelanjutan di luar intro TIDAK terverifikasi.
- Masalah load pertama: hero dan konten utama blank hitam saat load pertama; konten baru muncul setelah scroll (tampak lazy loading). Setelah reload, hero tampil. Saat scroll, browser melaporkan banyak gambar pending; pada beberapa load satu gambar 16 × 16 di atas dilaporkan tidak tersedia — tidak teridentifikasi gambar apa.
- Connector logos: di posisi scroll connectors, screenshot menunjukkan pita hitam yang sebagian besar kosong; logo connector tidak terlihat jelas.
- Tombol/link lain: lihat §5 butir 4 dan 12.
- Cookie dialog: TIDAK ADA di halaman mana pun. Video player: TIDAK ADA. Loader spinner: TIDAK ADA (hanya intro hitam + titik-titik).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro/loader (4 titik warna, layar hitam ~25 detik) | 0 "loader" di HTML mentah; layar hitam ~25 detik teramati di browser; durasi animasi titik tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 2 | Intro lettering "Kestrel Works 85" (coretan kuning di "O") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Hero graph (dotted lines, node, status pills) | tidak tercatat (node tidak tampak bergerak antar pengamatan) | tidak tercatat | BELUM terverifikasi |
| 4 | Statistik live (angka naik terus) | tidak tercatat (angka berubah antar load; durasi hitung tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 5 | Benchmark counter 0% → 44% / 48% | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Header (sticky/fixed) | header fixed (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Tombol/hover (DS library) | transition-duration 175ms (2× di CSS); .25s; .24s; .56s; .7s | cubic-bezier(.4,1,.6,1) (34× di CSS) | terverifikasi |
| 8 | Carousel (Show previous / Show next) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Modal/blanket/panel (DS library) | modal enter .25s; blanket enter .25s, exit .2s; panel enter .15s, exit .2s | cubic-bezier(.4,0,0,1); cubic-bezier(.6,0,.8,.6) (20× di CSS) | terverifikasi |
| 10 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog teramati di browser | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Intro animasi full-screen saat reload ("Kestrel Works 85" + coretan kuning + "A" network graph).
- Hero graph: dotted lines + ikon aplikasi + foto portrait + status pills ("To do", "On track", "At risk", "Done").
- Carousel dengan kontrol "Show previous" / "Show next" dan tombol "Show ..." per section.
- Statistik live yang angkanya naik terus (bukan angka tetap).
- Benchmark counter 0% → 44% / 48%.
- Demo graph "Project Fairydust" dengan 9 node bernama (lihat §5 butir 12) + sample-question buttons (satu ditampilkan tertekan).
- Header tetap di atas selama scroll homepage.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA redirect ke https://kestrelworks85.example (homepage). Tidak ada halaman pricing, about, blog, contact, atau careers; tidak ada 404; tidak ada teks "pricing" yang terlihat. Bagian atas yang ditampilkan adalah bagian atas homepage: H1 "Kestrel Works 85", sub-heading "Meet the graph that automatically builds your Kestrel Works 85 context from everywhere you work", tombol "See your graph preview". /careers: mula-mula layar loading hitam dengan satu titik putih, lalu hero graph tampil. Tidak ada H1, H2, tombol, harga, atau footer yang berbeda untuk sub-page mana pun — TIDAK terverifikasi.

## 10. FOOTER
- "Tessellate", "Copyright © 2026", "Privacy policy", "Terms", "Impressum", "Change language, currently English". H2: "Company", "Products", "Resources", "Learn". Link: "Careers", "Events", "Blogs", "Investor Relations", "Tessellate Foundation", "Press kit", "Contact us", "Ravel", "Tracklet", "Tracklet Align", "Tracklet Service Desk", "Pageline", "Clipwave", "Boardly", "Codecrate", "See all products →", "Technical support", "Purchasing & licensing", "Tessellate Community", "Knowledge base", "Marketplace", "My account", "Create support ticket →", "Partners", "Training & certification", "Documentation", "Developer resources", "Enterprise services", "See all resources →".

## 11. ALUR PENGGUNA
- Intro (reload) → hero graph → statistik → carousel signals/context → connectors → terminal → browser/desktop agents → benchmark → demo graph Project Fairydust → CTA "Tour our demo or start exploring your own graph" → footer.
- Semua tautan sub-halaman kembali ke homepage (redirect).

## 12. YANG BELUM PASTI
- Apakah logo connector memang tampil (pita hitam kosong di screenshot) — tidak terverifikasi.
- Gambar 16 × 16 yang dilaporkan tidak tersedia pada beberapa load — tidak teridentifikasi.
- Gerakan berkelanjutan hero graph di luar intro — tidak terverifikasi (node tidak tampak bergerak).
- Angka statistik adalah live counter — TIDAK dibangun sebagai angka tetap; dibangun dengan nilai teramati + panel catatan.
- Durasi intro (~25 detik layar hitam) adalah pengamatan browser, bukan nilai CSS; titik-titik intro tidak punya nilai durasi di CSS.
- Nilai durasi/easing di §8A baris 7 dan 9 berasal dari file CSS library design-system yang didownload dari situs; homepage sendiri adalah JS shell (6.015 byte, H1 tidak ada di HTML mentah) dan gaya halaman spesifiknya ada di JS bundle, bukan di file CSS — nilai animasi spesifik halaman (intro, counter) tidak ditemukan di CSS.
- Tidak ada harga, cookie dialog, atau video player di situs ini (terverifikasi observasi + 0 temuan di HTML mentah).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — sub-page menampilkan homepage, H1 yang sama).
- §8A counts: 11 baris (3V/8B/0X); sel Durasi/Easing terisi: 8.
