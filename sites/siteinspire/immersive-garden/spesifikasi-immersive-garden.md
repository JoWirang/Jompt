# SPESIFIKASI REPLIKA — Meridian Studio 315 (#856, SiteInspire, batch 172)

## 1. IDENTITAS
- Situs: Meridian Studio 315 — https://meridianstudio315.example (tanpa redirect)
- Nomor: #856 (fase 2 SiteInspire)
- Folder: `siteinspire/immersive-garden/`
- Judul tab homepage: "Meridian Studio 315"

## 2. RINGKASAN
Meridian Studio 315 adalah studio digital experiences — homepage dengan loading counter 0–100, hero line "Innovative digital experiences studio", showreel (gambar diam + label "Play"), "Our approach", 13 proyek terlihat visual + "See all projects (51)", awards + testimonial (nama saja), footer email Paris. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 template sama. TANPA harga di halaman mana pun. TANPA cookie banner. TANPA video/iframe di halaman mana pun. Teks dirender huruf demi huruf; view tidak mengekspos struktur H1/H2 semantik — build TIDAK punya H1 di halaman mana pun.

## 3. STRUKTUR NAVIGASI
- Header: logo "Meridian Studio 315"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: "Meridian Studio 315", hello@meridianstudio315.example, "Copy to clipboard", "14 avenue Claude Vellefaux", "Paris 75010", "Newsletter", X / Instagram / Linkedin.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #e8e8e8 (paper), #030303 (ink), #a6a6a6, #000, #ff0, #90ee90.
- Font (terminal): HelveticaNeueLight, HelveticaNeueRegular, PSTimes.
- Ukuran teks (terminal): font-size tersering 14px; hero 3.8888888889vw (74.48px di ≥1440px, 44px di ≤560px); 58.52px, 47.88px, 37.24px, 34px, 23px; breakpoint min-width 1915.2px / 1440px / 2560px, max-width 432px / 560px / 768px / 1024px / 1440px.
- Durasi/easing (terminal): transisi opacity .25s/.3s/.5s/.6s/.7s/1s/1.5s/1.9s ease, cubic-bezier(.445,.05,.55,.95), cubic-bezier(.165,.84,.44,1); transform .5s/.75s ease; background-color/color .5s ease; inline style: all .4s cubic-bezier(.77,0,.175,1), all 3s ease. Tidak ada @meridianstudio315 di CSS yang diambil — animasi patung 3D WebGL-driven.

## 5. URUTAN SECTION HOMEPAGE
1. Loader: counter 0–100 + hero letters fade kata demi kata + prompt "Click to enable sound".
2. Hero: hero line "Innovative digital experiences studio".
3. "Showreel": gambar diam greenhouse/plants + label "Play".
4. "Our approach" + mission line "We partner with exceptional clients, helping drive their success."
5. Proyek (13 terlihat visual) → "See all projects (51)".
6. Awards (dari teks halaman).
7. Testimonials (nama saja).
8. Footer (fade in di atas gambar floral gelap).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; tidak ada harga atau mata uang di homepage.
- Stats: 51 proyek ("See all projects (51)").

## 7. DETAIL HOMEPAGE
- H1: 0 — view tidak mengekspos struktur H1/H2 semantik. Hero line "Innovative digital experiences studio" dibangun sebagai teks ber-style, BUKAN h1.
- Label: "Innovative digital experiences studio" (hero), "Showreel", "Our approach", "See all projects (51)".
- Loading: load pertama stall — counter macet di 81 selama beberapa menit, layar hanya hero pucat, ~41 × 0,7-layar scroll tanpa perubahan visual. Setelah satu reload, counter mencapai 100 dalam ~10 detik dan scroll normal. 0 HTML image decoded/pending/unavailable di setiap view — imagery bukan elemen &lt;img&gt; biasa (kemungkinan canvas/WebGL atau CSS background).
- Animasi/gerakan: loading counter 0–100 + hero letters fade kata demi kata + prompt "Click to enable sound"; patung 3D Meridian Studio 315 putih terus morph/rotate (rusa, burung, bunga, katak, pohon) di belakang gambar proyek yang parallax; label kursor berubah "Play"/"Discover" di atas gambar; scene menggelap ke hitam di akhir dan footer fade in.
- Cookie banner: tidak ada di halaman mana pun.
- Video/iframe: tidak ada video atau iframe di halaman mana pun. Showreel = gambar diam + label "Play" (tidak diklik).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loading counter 0–100 | counter 0–100; reload mencapai 100 dalam ~10 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Hero letters fade kata demi kata | tidak tercatat (fade teramati, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 3 | Patung 3D Meridian Studio 315 morph/rotate | tidak tercatat (morph/rotate terus-menerus teramati, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 4 | Parallax gambar proyek mengikuti scroll | parallax mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Footer fade in | tidak tercatat (fade-in teramati saat scroll, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 6 | Scene menggelap ke hitam di akhir | menggelap mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Transisi opacity | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 8 | Transisi transform | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 9 | Transisi background-color / color | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 10 | Sub-halaman blank sebelum tampil | blank ~10 detik sebelum tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader counter 0–100 dijalankan script.js dalam ~10 detik (timing reload), lalu fade out; 404 counter tetap "0".
- "Click to enable sound" dan label "Play" showreel tidak pernah diaktifkan saat observasi — tombol tidak berfungsi di build.
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Page not found - Meridian Studio 315". TANPA H1. Black intro + logo putih "Meridian Studio 315" + hero line fade-in sangat lambat + counter "0" + pesan "The page you are looking for, does not exist." + link "Back to home" (ada di konten halaman, tidak terlihat di layar — hero terlihat setelah ~20 detik sementara pesan belum). Tanpa konten harga. Tanpa cookie banner. Video/iframe tidak ada.
- /about — 404, tanpa redirect. Title sama. Pola sama; counter "0" di setiap observasi. Tanpa konten about.
- /blog — 404, tanpa redirect. Title sama. Pola sama. Tanpa konten blog.
- /contact — 404, tanpa redirect. Title sama. Pola sama. Tanpa konten contact; satu-satunya kontak adalah email + alamat Paris di footer homepage.
- /careers — 404, tanpa redirect. Title sama. Pola sama; layar masih hitam seluruhnya setelah 10 detik. Tanpa konten careers.

## 10. FOOTER
- Lihat §3. Footer fade in di atas gambar floral gelap.

## 11. ALUR PENGGUNA
- Homepage live; kelima sub-halaman 404 template sama, tanpa redirect.

## 12. YANG BELUM PASTI
- H1 mentah homepage di HTML: "Transcend anything seen or felt before by crafting unparalleled experiences for ambitious brands." (class .hero__text1, font-size 3.8888888889vw, PSTimes, visibility:hidden) — teks ini TIDAK muncul di observasi browser (hero line yang terlihat adalah "Innovative digital experiences studio"). Build mengikuti observasi browser (TANPA H1); varian mentah dicatat di sini menunggu verifikasi Moy.
- Proyek Longines, Midwam, Orano, Cartier Watches &amp; Wonders, GLEEC, Aten7 / Toom Archives ada di teks halaman tapi tidak tertangkap screenshot — tidak dibangun sebagai tile.
- Blurb Louis Vuitton VIA hanya tercatat ujungnya ("…through its first digital trunk") — awalnya tidak dibangun.
- Mission, awards, dan testimonial ada di teks halaman tapi tidak terlihat di layar saat scroll-through — dibangun dengan panel catatan.
- 0 &lt;video&gt; di HTML mentah; 39 &lt;img&gt;; 0 iframe; 0 "USD".
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
