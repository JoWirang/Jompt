# SPESIFIKASI REPLIKA — Northbound 776 (#863, SiteInspire, batch 173)

## 1. IDENTITAS
- Situs: Northbound 776 — https://northbound776.example (tanpa redirect)
- Nomor: #863 (fase 2 SiteInspire)
- Folder: `siteinspire/Northbound 776/`
- Judul tab homepage: "Home | Northbound 776"

## 2. RINGKASAN
Northbound 776 adalah creative agency: homepage dengan H1 headline besar, hero video iframe playing muted, work tiles (Paramount+, Coors Light) dengan zoom/scaling mengikuti scroll, H2 "The most awarded agency of 2025.", section News, dan foto grup Emmy Awards yang pinned sambil zoom. Empat sub-halaman (/pricing, /about, /blog, /contact) adalah 404 identik dengan gambar gunting merah besar; /careers → /careers/ dengan heading "Come work with us." dan 8 lowongan. Cookie bar hitam di semua halaman, TIDAK didismiss. Footer tidak terlihat visual — dibangun dari konten halaman + catatan. TANPA harga di halaman mana pun.

## 3. STRUKTUR NAVIGASI
- Header: logo "Northbound 776" + navigasi replika (About, News, Contact, Careers) — label nav tidak tercatat di laporan.
- Footer (dari konten halaman, tidak terlihat visual): "©now Northbound 776, LLC. All rights reserved.", social links, Privacy Policy, Terms and Conditions, Contact, Sitemap, "Do Not Sell My Personal Information (for CA)".

## 4. WARNA & TIPOGRAFI
- Font (terminal): DroteskNo5 (Bold/Medium/Regular), GT Pressura, GTPressuraMono, Gothic, Hiragino, NotoSansJP.
- Warna (terminal): #000, #fff, #0000d5 (biru), #d05005, #959595, #f4f4f4, #9ea7aa.
- Ukuran teks (terminal): paling umum 14px, 16px, 28px, 20px; 42px; 100px.
- Durasi/easing (terminal): animasi slide 30s linear infinite; turn-on 3s linear 1s forwards; warm-up 1.5s ease-in 3s forwards + cycle 1s ease-in-out 6s alternate infinite; warm-up 1s ease-in 2.25s forwards; keyframes cycle, slide, turn-on, warm-up; transisi paling umum .12s ease-out, all .2s, all .3s, all .5s cubic-bezier(.19,1,.22,1); easing paling umum ease-out (22).
- Breakpoint (terminal): max-width 767px (188), 1024px (132); min-width 1025px (17); prefers-reduced-motion: 5 rules.
- Radius (terminal): 50% (10), 2px (2), 5px (1).

## 5. URUTAN SECTION HOMEPAGE
1. H1 "When the world's biggest brands need their biggest ideas, they come to us."
2. Hero video iframe (PA MOE4 HAIL_PATRICK, Unmute/Pause/Play; progress 19→24).
3. H2 "Our work" — work tiles (Paramount+, Coors Light).
4. H2 "The most awarded agency of 2025."
5. H2 "News" — 5 berita (ringkasan).
6. H2 "2025 Emmy Awards Nominations" — foto grup Emmy pinned, zoom perlahan.
7. Footer (dari konten halaman).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; tidak ada mata uang atau jumlah yang muncul.
- Stats: "The most awarded agency of 2025."; 2025 Emmy Awards Nominations.

## 7. DETAIL HOMEPAGE
- H1: "When the world's biggest brands need their biggest ideas, they come to us."
- H2: "Our work", "The most awarded agency of 2025.", "News", "2025 Emmy Awards Nominations".
- H3 news items (ringkasan): why Northbound 776 works, winning at Cannes Lions, Agency of the Year, The One Show, Emmy nominations.
- Testimonials: tidak ada nama testimoni yang terlihat.
- Video: hero video iframe ("PA MOE4 HAIL_PATRICK…") dengan kontrol Unmute, Pause, Play; progress maju 19→24 antar view (playing muted) — dibangun sebagai panel berlabel.
- Work tiles: Paramount+ dan Coors Light imagery. Coors Light tile pertama menunjukkan area hitam kosong besar di atas gambar, lalu terisi.
- Loading/blank: load pertama hero sebagian besar putih kosong (garis biru kecil, tanda hitam kecil, tanpa headline/frame video); setelah reload headline dan frame video render (karakter termasuk figur gaya Sonic/Knuckles, Halo, sheriff). Image check: 0 decoded, 0 pending, 0 unavailable sepanjang waktu.
- Animasi/gerakan: zoom/scaling gambar work mengikuti scroll; header sembunyi saat pinned section; tombol "TOP" back-to-top muncul akhir scroll; foto Emmy pinned zoom perlahan.
- Scroll: ~20 scroll × 0,7 layar — footer TIDAK terlihat visual: foto grup Emmy final full-screen tetap pinned, zoom perlahan, dengan heading "2025 Emmy Awards Nominations" di atasnya.
- Cookie banner: black bar di bawah halaman, tombol "Decline" dan "Accept", link Privacy Policy dan Cookie Policy. Teks dimulai "We use cookies to enable website functionality, understand the performance of our site, provide social media features, and serve more relevant content to you…". Hadir di semua halaman, TIDAK didismiss.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero video iframe playing muted | progress 19 → 24 antar view, video playing muted (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | First load hero blank white | hero putih kosong, setelah reload headline + video frame render (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Coors Light tile black then loaded | tile hitam kosong lalu terisi (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Scroll-driven zooming/scaling | gambar work zoom/scale mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Header hid saat pinned section | header sembunyi saat pinned section (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol TOP muncul akhir scroll | tombol "TOP" muncul akhir scroll, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | slide | 30s linear infinite | linear | terverifikasi |
| 8 | turn-on | 3s linear, delay 1s, forwards | linear | terverifikasi |
| 9 | warm-up + cycle | warm-up 1.5s ease-in, delay 3s, forwards; cycle 1s ease-in-out, delay 6s, alternate infinite | ease-in / ease-in-out | terverifikasi |
| 10 | Transisi all .5s | .5s | cubic-bezier(.19,1,.22,1) | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie bar: tombol Decline/Accept menutup bar di replika (di live TIDAK didismiss).
- Tombol "TOP": muncul setelah scroll (replika: setelah 600px), kembali ke atas saat diklik.
- Header: sembunyi saat section Emmy pinned terlihat (replika: scroll-driven).
- Video/iframe = panel berlabel, bukan video sungguhan.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact — 404 IDENTIK, tanpa redirect, title "404 | Northbound 776": H1 "404 error. Page not found.", H2 "Speaking of “not found”, here are a few other items we can’t find.", link-link (ringkasan): The One Show, Cannes Lions, Fast Company, Adweek, lainnya. Visual: gunting merah besar di atas putih. Browser menandai 1 gambar unavailable di (520, 603), 864×495 px, sebagai loading/decoding failed, meskipun gambar gunting terlihat. TANPA video/iframe, TANPA harga.
- /careers → /careers/ (trailing slash ditambahkan), title "Careers | Northbound 776": heading atas "Come work with us." (tulisan besar, TIDAK dilabel H1 — dibangun sebagai teks ber-style, BUKAN h1). Intro (ringkasan): staff smart, driven, genuine, peduli satu sama lain dan pekerjaan; Northbound 776 salah satu tempat kerja terbaik/paling inovatif. H2 judul pekerjaan (di bawah top view): "Northbound 776 Account Supervisor", "Northbound 776 Group Account Director", "Northbound 776 Account Manager", "Northbound 776 Executive Group Account Director", "Northbound 776 PR & Communications Manager", "Northbound 776 Creative Director", "Northbound 776 - Associate Creative Director, Copywriting", "Northbound 776 Associate Creative Director, Art" — semua USA, NY - New York City, Full time. Awalnya area di bawah intro putih kosong besar (tanpa foto kantor/job card di top view); saat dibaca ulang, foto kantor cerah (orang di sofa biru, tangga) sudah termuat; image check 2 decoded, 0 pending, 0 unavailable. Job card tetap di bawah fold. TANPA video/iframe, TANPA harga.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage → work tiles → News → Emmy pinned → footer (tidak tercapai visual). /careers → /careers/ (trailing slash). /pricing /about /blog /contact → 404 identik.

## 12. YANG BELUM PASTI
- Nilai terminal: homepage mentah 49.627 byte; CSS 1 file (183.370 karakter) /dist/app.min.css?1791830519. 0 &lt;video&gt;; 0 &lt;img&gt;; 1 iframe; 0 "USD" di HTML mentah; teks H1 tidak ada di HTML mentah (JS-rendered).
- H1 counts: 1/1/1/1/1/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
