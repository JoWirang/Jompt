# SPESIFIKASI REPLIKA — Alder Systems 82 (#772, Lapa, batch 155)

## 1. IDENTITAS
- Situs: Alder Systems 82 — https://aldersystems82.example
- Nomor: #772 (fase 2 Lapa)
- Folder: `lapa/` (slug situs)
- Judul tab homepage: "Alder Systems 82"

## 2. RINGKASAN
Alder Systems 82 adalah visual artist, illustrator, dan motion designer berbasis di Hollow Bay, Northport. Homepage: hero kolase dengan dua H1 "Alder Systems 82" / "Alder Systems 82"; grid Featured Work 6 karya; seksi About scroll-driven yang di-pin (teks muncul kata demi kata, panel biru berganti gambar); footer biru + band pink Contact + status bar bawah dengan jam live. /about live (hero biru, tanpa H1, 8 awards); /pricing, /blog, /contact, /careers semuanya 404 template identik. TIDAK ADA cookie dialog, TIDAK ADA video, TIDAK ADA harga/statistik.

## 3. STRUKTUR NAVIGASI
- Header (persistent di atas): link kiri "BOARD", "COLLABS", "DRAW", "FILMS", "ABOUT"; kanan tombol hijau "LET'S CONNECT" dan ikon menu.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline site builder): #fef7f6 (background), #050505 (teks), #686a62, #303030, #eeedfd, #f9f7ef, #e9ecef. Biru footer/hero dan pink band Contact adalah aproksimasi (tidak ada token biru/pink di CSS mentah).
- Font (terminal): display condensed tebal, display dekoratif, script tulisan tangan, sans polos, display ekstra tebal.
- Ukuran teks tersering (terminal): 16px, 14px, 20px, 12px; H1 180px / 160px. Radius: tidak ada border-radius di CSS. Breakpoint site builder: 809px / 1199px / 1200px / 1599px. prefers-reduced-motion: 0 aturan.
- Animasi JS-driven site builder: 0 @aldersystems82, 0 animation shorthand, 0 transition di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Alder Systems 82" dan H1 "Alder Systems 82" (dua H1 terpisah) di atas kolase padat berwarna (panel berlabel); sub-heading "VISUAL ARTIST" dan "ILLUSTRATOR"; copy "Based in Hollow Bay, Northport" dan "Let's connect".
2. "Featured Work" (H2) — grid 3 kolom, 6 kartu (tahun, kategori, label "VIEW"): "2025 COLLAB — The Mysterious World — FILMS, ILLUSTRATION"; "2024 DRAW — Jade's Inner Compass — ILLUSTRATION"; "2025 COLLAB — Chasing The Light — FILMS"; "2024 DRAW — The Power Of Now — ILLUSTRATION"; "2024 COLLAB — Through My Lens — FILMS, ILLUSTRATION"; "2025 DRAW — The Light Of The Night — ILLUSTRATION".
3. Image band dengan label "Films" dan "Illustrator", dan baris "Curiosity. Instinct. Love for Storytelling."
4. "About" (H2) — seksi pinned scroll-driven: teks kiri muncul kata demi kata (abu-abu muda ke hitam), panel biru kanan berganti gambar: ilustrasi hewan merah; screenshot software 3D di bawah label "PROCESS" besar yang terpotong; potret hitam-putih; sketsa dengan kata "COMPASSIONATE", "EMPOWERED", "RESILIENT"; figur terbalik dengan katak. Kata peran berputar warna biru: "Visual Artist.", "Illustrator", "Motion designer.", "Artist". Copy: Alder Systems 82 adalah visual artist, illustrator, dan motion designer berbasis Hollow Bay yang "explores motion as a language of color, form and emotion", bercerita "both striking and deeply personal"; pengalaman lebih dari empat tahun di film, kampanye brand, editorial, dan proyek galeri; bekerja di media digital dan tradisional, memadukan kerajinan tangan dengan motion 2D dan 3D.
5. Footer biru besar: "Explore — BOARD / COLLABS / DRAW / FILMS" kiri; "Follow — PHOTOGRAM / FOLIOHUB / PROFILENET / PINBOARD" kanan. Band pink bawah: teks putih besar "Contact" dan "hello@aldersystems82.example".
6. Status bar tipis di bawah halaman (selalu terlihat): titik biru + "Available to work", "Last updated March 2026", jam live (mis. "Sat - 11:58:14 AM - Local time") dengan titik hijau.

## 6. HARGA & STATISTIK
- TIDAK ADA harga atau statistik di mana pun dalam observasi.

## 7. DETAIL HOMEPAGE
- H1: dua H1 terpisah, "Alder Systems 82" dan "Alder Systems 82" (2× masing-masing di HTML mentah — varian duplikat; observasi browser 2 H1). H2: "Featured Work", "About", "Explore", "Follow", "Contact".
- Loading: cek gambar pertama browser melaporkan 21 gambar "unavailable" padahal gambar yang sama terlihat di screenshot; cek scroll berikutnya melaporkan 12–14 gambar ter-decode dan 0 unavailable — artefak sampling/lazy-loading, bukan gambar rusak yang terlihat.
- Cookie dialog: TIDAK ADA. Video: TIDAK ADA video autoplay; 0 &lt;video&gt; di HTML mentah. Iframe: TIDAK ADA.
- Reload: reload 1x kembali ke URL dan judul yang sama, posisi scroll kembali di footer.
- Jam live di status bar: jam berjalan (interval tidak tercatat).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header | header persistent di atas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | About pinned scroll sequence | pinned scroll-driven (terverifikasi observasi); durasi tidak tercatat di CSS (JS-driven site builder) | tidak tercatat | terverifikasi |
| 4 | Rotating role words | role words berputar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Hero collage fade-in | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Tombol/hover | tidak ada aturan transition di CSS (JS-driven site builder) | tidak tercatat | terverifikasi |
| 7 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah | tidak tercatat | terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 10 | Gambar pending | 21 gambar dilaporkan unavailable di cek pertama (artefak sampling/lazy-loading); 12–14 gambar ter-decode kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 11 | Jam live (status bar) | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- About pinned: teks kiri + panel biru kanan (sticky di build).
- Role words berputar (biru) — dibangun sebagai teks statis dengan semua kata.
- Status bar bawah: jam live dibangun dengan JavaScript (update tiap detik), teks awal dari laporan.
- Kolase hero dan gambar About: panel berlabel, bukan gambar asli.

## 9. SUBPAGE
- /pricing — 404. H1: "404". TIDAK ADA H2. Halaman 404 polos abu-abu muda dengan "404" hitam sangat besar di tengah dan satu link bergaris bawah "← BACK TO HOME". TIDAK ADA header, navigasi, footer, harga, plan, atau copy lain. Sembilan foto potret kecil tersebar di sekitar "404". Loading: awal 0 ter-decode, 9 pending; observasi ulang 3 ter-decode, 6 masih pending — gambar masih loading progresif.
- /about — live. H1: TIDAK ADA. H2: TIDAK ADA. H3: "VISUAL", "ARTIST", "AWARDS". Hero biru solid dengan "VISUAL" di kiri, "ARTIST" di kanan, foto potret tengah (wanita berbaju hijau memegang buku merah, duduk di kursi di pantai — panel berlabel). Header seperti homepage dengan "LET'S CONNECT", tombol hijau "DOWNLOAD RESUME" di kanan bawah. Saat load pertama hero biru solid dan kosong; potret tengah fade-in di observasi ulang (7 gambar ter-decode, 1 pending, lalu 8 ter-decode, 0 pending). Copy: "Alder Systems 82 is a Hollow Bay-based motion designer and Illustrator exploring motion as a language of color, form, and emotion."; "With over four years of experience, she has created visuals for films, brand campaigns, editorial work, and gallery projects."; "I make visuals that make people feel something."; "Based in Hollow Bay, Northport"; "Worked with: Kestrel Films | Streamwell | Stride | Searchly | Tuneloop"; "Beyond the work: Film lover. Sketcher. Coffee enthusiast. Always exploring." Awards (masing-masing tercatat dua kali — duplikat marquee): "Reelhouse Staff Pick 2025 — Chasing The Light"; "Render Awards — Best Motion 2025 — The Mysterious World"; "New Ink Collective — Wood Pencil 2025 — Jade's Inner Compass"; "Webcraft Awards — Honourable Mention 2024 — Portfolio Website"; "The Bright Show — Bronze 2024 — Through My Lens"; "FolioHub — Feature 2024 — Jade's Inner Compass"; "Fresh Ones — Shortlist 2024 — The Power Of Now"; "Moving Image Awards — Best Student Film 2023 — The Light Of The Night". TIDAK ADA cookie dialog, video, iframe.
- /blog — 404, template identik dengan /pricing. H1: "404". TIDAK ADA H2. Loading awal: 7 ter-decode, 2 pending.
- /contact — 404, template identik. H1: "404". TIDAK ADA H2. Email "hello@aldersystems82.example" hanya muncul di footer homepage, bukan di sini. Loading awal: 6 ter-decode, 3 pending.
- /careers — 404, template identik. H1: "404". TIDAK ADA H2. Loading: semua 9 gambar ter-decode, 0 pending — satu-satunya halaman 404 tanpa pending di capture pertama.

## 10. FOOTER
- Lihat §5 butir 5–6.

## 11. ALUR PENGGUNA
- Hero → Featured Work → image band → About (pinned) → footer biru → band Contact → status bar.
- /pricing, /blog, /contact, /careers → 404 identik; /about → halaman live.

## 12. YANG BELUM PASTI
- 0 &lt;video&gt;, 0 "loader", 0 "cookie" di HTML mentah — konsisten dengan observasi browser.
- 2 H1 di HTML mentah (masing-masing "Alder Systems 82" dan "Alder Systems 82" 2× — varian duplikat); observasi browser 2 H1; build memakai 2 H1.
- Daftar awards tercatat dua kali di halaman (duplikat marquee) — build menampilkan daftar sekali + panel catatan.
- Warna biru footer/hero dan pink band Contact adalah aproksimasi (tidak ada token biru/pink di CSS mentah).
- Animasi JS-driven site builder: 0 @aldersystems82, 0 animation, 0 transition di CSS — durasi animasi tidak tercatat di code.
- Jam live: interval tidak tercatat.
- H1 counts: 2/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 11 baris (6V/4B/1X); sel Durasi/Easing terisi: 7.
