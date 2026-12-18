# SPESIFIKASI REPLIKA — Meridian Studio Studio (#859, SiteInspire, batch 172)

## 1. IDENTITAS
- Situs: Meridian Studio Studio — https://meridianstudiostudio.example (tanpa redirect untuk homepage dan /about)
- Nomor: #859 (fase 2 SiteInspire)
- Folder: `siteinspire/Meridian Studio Studio/`
- Judul tab homepage: "Meridian Studio Studio - Award Winning 3D and Interactive Web Studio"

## 2. RINGKASAN
Meridian Studio Studio adalah studio 3D/interactive web — situs TIDAK PERNAH render visual saat observasi: setiap halaman hanya layar hitam + loader (progress bar tipis abu-abu + counter "000"→"001"→"005" macet). Semua copy dibangun dari struktur halaman (bukan verifikasi visual), seperti preseden BOYD batch 162. /pricing, /blog, /contact, /careers redirect ke homepage; /about tetap di URL-nya. TANPA harga di halaman mana pun. TANPA cookie banner. TANPA video/iframe yang terlihat.

## 3. STRUKTUR NAVIGASI
- Header: logo "Meridian Studio Studio"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer (struktur halaman saja, tidak terlihat visual): "Suite 2 9 Marsh Street Bristol, BS1 4AA United Kingdom", hello@meridianstudiostudio.example, hello@meridianstudiostudio.example, "©2026 Meridian Studio Studio Creative Studio", "R&D: meridianstudiostudio.example", "Built by Meridian Studio Studio with ❤️", heading newsletter "Subscribe to our newsletter".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #fff, #000, #0ff, #0016ec, #e90000, #c1ff00, #1a2ffb, #ff4c41, #2b2e3a, #f0f1fa, #e4e6ef.
- Font (terminal): Aeonik, IBMPlexMono, LusionMono.
- Ukuran teks (terminal): font-size tersering 1em, .875em, 1.25em, 8vw, .75em, 4vw, 2.7vw; H1 #home-hero-title font-size 2.5vw, line-height 1.1, grid-column 4 / span 5 (1.7vw di min-aspect-ratio 21/9); radius 100% (12 aturan), 100px, 3px, 1.125rem; breakpoint max-width 812px (129 aturan), 1000px, 560px, 380px, 480px, min-width 1600px.
- Durasi/easing (terminal): text-animation 3s .2s infinite cubic-bezier(.1,0,.1,1); arrow-animation 3s infinite .3s cubic-bezier(.1,0,.1,1); transisi transform .3s/.4s/.5s/.6s, opacity .4s/.5s, background .3s/.5s, color .25s/.3s/.4s/.5s; easing tersering cubic-bezier(.4,0,.1,1) dan cubic-bezier(.35,0,0,1).

## 5. URUTAN SECTION HOMEPAGE
1. Loader hitam: progress bar tipis abu-abu + counter "000" (macet di "005").
2. Hero: H1 "We create 3D visual storytelling and interactive web experiences that help brands stand out" + "SCROLL TO EXPLORE" + "PLAY REEL".
3. H2 (dirangkum): combining design, motion, 3D and development for digital experiences.
4. "A SELECTION OF IMMERSIVE DIGITAL EXPERIENCES CREATED FOR AMBITIOUS BRANDS AND FORWARD THINKING TEAMS".
5. "Bold Ideas, Brought to Life" / "Featured Work" (12 proyek).
6. "Where Creative Ideas Become Immersive Experiences".
7. "STEP INTO A NEW WORLD / AND LET YOUR / IMAGINATION RUN WILD".
8. "IS YOUR BIG IDEA READY TO GO WILD?" + "Let's work together!" + "SEE ALL PROJECTS".
9. Footer (struktur saja).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing bukan halaman terpisah.
- Stats: awards /about — Awwwards 58, FWA 32, CSSDA 43, The Webby Awards 11, D&AD 2, Cannes Lions 1.

## 7. DETAIL HOMEPAGE
- H1: 1 — "We create 3D visual storytelling and interactive web experiences that help brands stand out" (raw HTML: id home-hero-title — sama dengan observasi browser; dibangun sebagai H1 + panel catatan bahwa tidak pernah terlihat visual).
- H4: "Bold Ideas, Brought to Life"; "Featured Work".
- H2: dirangkum — memperkenalkan kombinasi design, motion, 3D dan development untuk digital experiences (baris penuh terpotong di tampilan halaman, tidak dikutip penuh).
- Teks lain dari struktur halaman: "SCROLL TO EXPLORE", "PLAY REEL", "A SELECTION OF IMMERSIVE DIGITAL EXPERIENCES CREATED FOR AMBITIOUS BRANDS AND FORWARD THINKING TEAMS", "Where Creative Ideas Become Immersive Experiences", "STEP INTO A NEW WORLD / AND LET YOUR / IMAGINATION RUN WILD", "IS YOUR BIG IDEA READY TO GO WILD?", "Let's work together!", "SEE ALL PROJECTS".
- Featured Work (struktur halaman): Oryzo AI, Atlas Motion, Devin AI, Of The Oak, Everswap, Porsche: Dream Machine, Synthetic Human, Meta: Spatial Fusion, Spaace - NFT Marketplace, DDD 2024, Choo Choo World, Soda Experience.
- Loading/blank: situs tidak pernah render visual di browser ini. Setiap halaman menampilkan layar hampir seluruhnya hitam. Di homepage satu-satunya elemen terlihat adalah progress bar tipis abu-abu di tengah dan counter kecil di kiri bawah "000", merayap ke "001" lalu "005" selama sekitar dua menit, bar terisi sedikit dari kiri. Setelah satu reload, satu frame hitam murni tanpa counter/bar, lalu loader kembali di "005". Teks halaman ada di struktur halaman sepanjang waktu, tapi tidak ada section, gambar, proyek, atau footer yang pernah terlihat. Setiap screenshot melaporkan 0 gambar HTML decoded, 0 pending, 0 unavailable — situs tampaknya mengandalkan canvas/WebGL, bukan gambar HTML, dan tidak ada yang ter-render.
- Animasi/gerakan: tidak ada konten, animasi, atau gerakan lain yang teramati, karena loader menutupi segalanya.
- Cookie banner: tidak ada di keenam kunjungan; tidak ada yang di-dismiss.
- Video/iframe: tidak ada video atau iframe yang terlihat di halaman mana pun; homepage hanya menampilkan kontrol "PLAY REEL" / "Watch reel" yang tidak dipakai.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader counter homepage 000→005 | counter 000→005 macet ~2 menit + reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Loader /about macet di "000" | counter tidak pernah lewat "000" (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | text-animation | 3s, delay .2s (terukur di CSS) | cubic-bezier(.1,0,.1,1) infinite | terverifikasi |
| 4 | arrow-animation | 3s, delay .3s (terukur di CSS) | cubic-bezier(.1,0,.1,1) infinite | terverifikasi |
| 5 | Transisi transform | .3s / .4s (terukur di CSS) | cubic-bezier(.4,0,.1,1) | terverifikasi |
| 6 | Transisi opacity | .4s / .5s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | Transisi background | .3s / .5s (terukur di CSS) | cubic-bezier(.35,0,0,1) | terverifikasi |
| 8 | Transisi color | .25s / .3s / .4s / .5s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Seluruh viewport hitam, 0 gambar HTML | seluruh viewport hitam, 0 gambar HTML ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Kontrol "PLAY REEL" tidak dipakai | tidak tercatat (kontrol tidak dipakai, video tidak terlihat) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader ditampilkan macet di "005" dengan bar terisi ~5% — sesuai nilai terjauh yang teramati; loader sengaja tidak pernah selesai karena loader live tidak pernah selesai saat observasi.
- Kontrol "PLAY REEL" tidak dipakai saat observasi — tidak berfungsi di build.
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;); tidak ada &lt;video&gt;/iframe.

## 9. SUBPAGE
- /pricing — redirect ke https://meridianstudiostudio.example (homepage). Title "Meridian Studio Studio - Award Winning 3D and Interactive Web Studio". Tanpa halaman pricing, tanpa harga, tanpa 404. Visual: black loader identik ("000").
- /about — tetap di URL-nya. Final URL https://meridianstudiostudio.example — Title "Meridian Studio Studio - About Us". Visual: black loader identik ("000"); atas dibaca dari struktur halaman saja. Baris atas: "WE ARE A CREATIVE PRODUCTION STUDIO CRAFTING UNIQUE DIGITAL EXPERIENCES", lalu "SCROLL TO EXPLORE". Heading di struktur halaman: H3 "Subscribe to our newsletter"; H5 "AWARDS", "ARTICLES", "TALKS". Awards: Awwwards 58, FWA 32, CSSDA 43, The Webby Awards 11, D&AD 2, Cannes Lions 1. Tim: Edan Kwan, COFOUNDER & CREATIVE DIRECTOR (satu-satunya nama tim di bagian atas yang dibaca). TANPA H1 yang tercatat — tidak dibangun. Tanpa harga.
- /blog — redirect ke https://meridianstudiostudio.example (homepage). Title sama. Tanpa halaman blog, tanpa 404. Visual: black loader identik ("001" di frame yang ditangkap).
- /contact — redirect ke https://meridianstudiostudio.example (homepage). Title sama. Tanpa halaman contact, tanpa 404. Visual: black loader identik ("000").
- /careers — redirect ke https://meridianstudiostudio.example (homepage). Title sama. Tanpa halaman careers, tanpa 404. Screenshot saat capture hitam murni (tanpa counter/bar di frame itu).

## 10. FOOTER
- Lihat §3 — footer dari struktur halaman saja, tidak pernah terlihat visual.

## 11. ALUR PENGGUNA
- /pricing, /blog, /contact, /careers redirect ke homepage; /about satu-satunya sub-URL yang tetap. Tidak ada 404.

## 12. YANG BELUM PASTI
- Seluruh konten dibangun dari struktur halaman — TIDAK ADA yang terverifikasi visual. Build ini butuh penggantian menyeluruh (wholesale replacement) begitu observasi live berhasil.
- Judul artikel di bawah H5 "ARTICLES" dan judul talk di bawah H5 "TALKS" tidak tercatat di laporan — tidak dibangun.
- Nama tim selain Edan Kwan tidak tercatat di laporan — tidak dibangun.
- 0 &lt;video&gt; di HTML mentah; 0 &lt;img&gt;; 0 iframe; 0 "USD".
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13. (Koreksi diri saat verifikasi: hitungan awal 15 salah — R6 dan R8 hanya terisi sel Durasi (Easing "tidak tercatat"), R10 tidak terisi.)
