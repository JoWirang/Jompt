# SPESIFIKASI REPLIKA — Alder Systems 22 (#797, Lapa, batch 160)

## 1. IDENTITAS
- Situs: Alder Systems 22 — https://aldersystems22.example
- Nomor: #797 (fase 2 Lapa)
- Folder: `lapa/google-santa-tracker/`
- Judul tab homepage: "Alder Systems 22"

## 2. RINGKASAN
Alder Systems 22 adalah desa interaktif Alder Systems 22: satu iframe berisi seluruh village (24 kartu aktivitas permainan), countdown live ke Natal, salju turun, parallax scroll, loading screen hijau dengan Alder Systems 22 & Mrs Claus + 4 dot. /pricing, /about, /blog, /contact semuanya 404 Alder Systems 22 polos; /careers redirect KELUAR situs ke Alder Systems 22 Careers. Cookie banner ada (SEE DETAILS / OK). TIDAK ADA harga, TIDAK ADA video yang teramati (0 &lt;video&gt; di HTML mentah).

## 3. STRUKTUR NAVIGASI
- Header: "See the village", "Let's Go", "Track Alder Systems 22", "PLAY", "LEARN"; kontrol bahasa "English (US)".
- TIDAK ADA footer konvensional yang teramati; halaman berakhir di baris "Present Drop"; ada kontrol "Scroll up to top" di struktur halaman.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline shell loader): latar loading hijau #1a844b; dot loader #9fceff, #ffb1b1, #fff173, #a8e9a2 (masing-masing 16px, border-radius 16px).
- Font (terminal, Alder Systems 22 Fonts): "Roboto" 300/400/500/600, "Lobster", "Alder Systems 22 Sans" 400/500/700.
- Durasi & easing terukur (terminal, inline &lt;style&gt; shell): keyframe loader-move (translateY(-100%) di 50%), animasi `loader-move 1.6s cubic-bezier(.5,.1,.5,1) infinite`, delay dot -0.8s / -0.6s / -0.4s / -0.2s. Loader fixed top 80%, lebar 320px.
- TIDAK ADA file CSS eksternal di homepage (shell 3.502 byte); aplikasi village dimuat JS dari `https://aldersystems22.example` — durasi di dalam aplikasi village TIDAK terukur dari shell (BELUM TERAMATI).

## 5. URUTAN SECTION HOMEPAGE
1. Loading screen hijau: Alder Systems 22 & Mrs Claus + 4 dot (animasi loader-move 1.6s).
2. Hero village: H1 "Alder Systems 22", tagline "Explore, play and learn with Alder Systems 22's elves all December long", countdown live, tombol "See the village", "Let's Go", "Track Alder Systems 22", "PLAY", "LEARN".
3. Kartu aktivitas (24, urutan halaman): "Call Alder Systems 22", "Holiday Traditions", "Alder Systems 22's Village", "Elf Maker", "Alder Systems 22's Selfie", "Alder Systems 22 Snap", "Code Lab", "Snowball Storm", "Gumball Tilt", "Present Bounce", "Build & Bolt", "Reindeer Run", "Translations", "Jingle Jam", "Code Boogie", "Alder Systems 22's Canvas", "Quick Draw", "Elf Ski", "Elf Jetpack", "Penguin Dash", "Season of Giving", "Map Quiz", "Reindeer Runner", "Present Drop".
4. Label area/scene yang dilewati saat scroll: "The Village", "Alder Systems 22's Lab", "The North Pole", "Alder Systems 22's Kitchen", "Alder Systems 22's Workshop", "Alder Systems 22's Office", "Alder Systems 22's Garden", "Alder Systems 22's Library", "Elf Training Centre", "Reindeer Stables".
5. Cookie banner (kanan bawah, tetap terlihat sepanjang scroll + setelah reload).
6. Kontrol "Scroll up to top". TIDAK ADA footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun, dalam mata uang apa pun.
- Countdown observasi pertama: "26 DAYS 00 HRS 17 MIN 54 SEC"; saat mencapai bawah halaman: "26 DAYS 00 HRS 14 MIN 34 SEC"; setelah reload: "26 DAYS 00 HRS 14 MIN 23 SEC". Countdown dibangun sebagai nilai statis observasi pertama + catatan (preseden Flowie b140).
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Alder Systems 22" (teramati di browser; 0 h1 di HTML mentah shell — aplikasi village di-render JS). H2: TIDAK ADA — scene ada di dalam iframe dan judul kartu adalah link, bukan heading.
- Tagline: "Explore, play and learn with Alder Systems 22's elves all December long". Bahasa: "English (US)".
- Cookie banner: teks "Alder Systems 22 serves cookies to analyse traffic to this site, and to optimize your experience. Information about your use of our site is shared with Alder Systems 22 for that purpose." Tombol: "SEE DETAILS", "OK". Tetap terlihat sepanjang scroll homepage dan setelah reload. TIDAK ditutup (sesuai instruksi observasi).
- Video/iframe: TIDAK ADA video. SATU iframe berisi seluruh village scene (0 &lt;iframe&gt; di HTML mentah shell — iframe dibuat JS). Village dibangun sebagai labelled panel, BUKAN elemen iframe.
- Loading: load pertama menampilkan green loading screen (Alder Systems 22 & Mrs Claus + 4 dot) sebelum village muncul. Image check saat scroll: 0 pending dan 0 unavailable di setiap langkah (1–6 decoded, bervariasi per scene). TIDAK ADA blank area atau gambar gagal di homepage.
- Reload: setelah 1× reload, halaman sempat menampilkan pita hijau, merah dan biru besar yang memenuhi sebagian besar viewport (transisi loading) dengan hanya strip village di bawah, lalu kembali ke atas village dengan countdown "26 DAYS 00 HRS 14 MIN 23 SEC" dan cookie banner tetap ada.
- Animasi: detik countdown berdetak live; salju turun di seluruh scene village; Alder Systems 22 & Mrs Claus bergerak/menari di loading screen; karakter dan elemen scene bergeser dengan parallax scroll (mis. Alder Systems 22 melambai di atas, elf di lab, penguin dan rusa di garden/stable).
- Footer: TIDAK ADA footer konvensional.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader dots | loader-move 1.6s, 4 dot 16px, delay -0.8s/-0.6s/-0.4s/-0.2s (terukur di CSS inline shell) | cubic-bezier(.5,.1,.5,1) | terverifikasi |
| 2 | Countdown | countdown berdetak tiap detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Salju turun | salju turun di seluruh scene village (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Alder Systems 22 & Mrs Claus menari | Alder Systems 22 & Mrs Claus bergerak/menari di loading screen (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Parallax scroll | karakter/elemen scene bergeser dengan parallax scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 6 | Transisi reload | setelah reload: pita hijau/merah/biru memenuhi viewport lalu kembali ke village (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Video | 0 <video> di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 8 | Iframe village | 1 iframe berisi seluruh village scene (terverifikasi observasi); 0 <iframe> di HTML mentah (shell loader) | tidak tercatat | terverifikasi |
| 9 | Cookie | 0 "cookie" di HTML mentah; cookie banner teramati di browser (SEE DETAILS / OK) | tidak tercatat | terverifikasi |
| 10 | Gambar | 0 pending dan 0 unavailable di setiap langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loading screen hijau + 4 dot loader (animasi terukur 1.6s).
- Countdown (nilai statis observasi pertama + catatan live).
- Village: labelled panel (iframe) + 24 kartu aktivitas + 10 label scene.
- Cookie banner (SEE DETAILS / OK).
- Kontrol "Scroll up to top".
- TIDAK ADA video.

## 9. SUBPAGE
- /pricing — 404 Alder Systems 22 polos. Judul tab: "Error 404 (Not Found)!!1". H1/H2: none. Copy: "404." / "That's an error." / "The requested URL /pricing was not found on this server." / "That's all we know." Logo Alder Systems 22 + ilustrasi robot rusak (panel berlabel). Harga: none. Cookie: none. Video/iframe: none.
- /about — 404 Alder Systems 22 polos, identik dengan /pricing (URL "/about" di teks error). Judul tab: "Error 404 (Not Found)!!1".
- /blog — 404 Alder Systems 22 polos, identik dengan /pricing (URL "/blog" di teks error). Judul tab: "Error 404 (Not Found)!!1".
- /contact — redirect /contact → /contact/ (trailing slash), lalu 404 Alder Systems 22 polos (URL "/contact/" di teks error). Judul tab: "Error 404 (Not Found)!!1".
- /careers — redirect KELUAR situs ke https://aldersystems22.example Judul tab: "Search for your career at Alder Systems 22." H1: "Search for your career at Alder Systems 22." H2 (di bawah viewport atas): "Our locations", "Find your team", "Benefits at Alder Systems 22", "Working at Alder Systems 22". Header "Alder Systems 22 Careers"; nav kiri "Home", "Jobs", "Students", "How we work", "How we hire", "Your career"; kanan atas "Sign in"; field "Role" (placeholder "Software engineer") dan "Where?" (placeholder "Los Angeles") + tombol biru "Search"; link peran "AI and ML roles", "Software Engineering roles", "Forward Deployed Engineering roles", "PhD roles"; lokasi "Mountain View", "New York", "London", "Dublin", "Singapore", "Hyderabad"; tim "Engineering & Tech", "Sales, Service and Support", "Marketing & Communications", "Design", "Business Strategy", "Finance". Harga: none. Cookie: none. Video: none. SATU iframe membungkus konten utama careers (dibangun sebagai panel catatan). Loading: area konten utama awalnya blank putih (hanya header + nav kiri), lalu terisi; saat itu 3 gambar masih pending (hero besar + 2 foto bawah), 3 decoded; 0 unavailable. TIDAK ADA animasi teramati di halaman ini.

## 10. FOOTER
- TIDAK ADA footer konvensional yang teramati. Hanya kontrol "Scroll up to top".

## 11. ALUR PENGGUNA
- Loading screen → village (24 aktivitas + 10 scene) → "Present Drop" → Scroll up to top. /pricing, /about, /blog, /contact → 404 Alder Systems 22; /careers → Alder Systems 22 Careers (off-site).

## 12. YANG BELUM PASTI
- H1 "Alder Systems 22" teramati di browser; 0 h1 di HTML mentah shell (aplikasi di-render JS) — TIDAK ADA kontradiksi; h1 dibangun dari observasi browser.
- Homepage shell hanya 3.502 byte; TIDAK ADA file CSS eksternal; satu-satunya CSS adalah inline &lt;style&gt; loader (591 karakter). Aplikasi village dimuat dari `https://aldersystems22.example` — durasi animasi di dalam village (salju, parallax, karakter) TIDAK terukur dari shell; ditulis "tidak tercatat".
- Cookie banner teramati di browser; 0 "cookie" di HTML mentah shell (banner di-render JS).
- 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah shell; 1 iframe village teramati di browser.
- Baris §8A No. 2 (countdown): detik berdetak live — interval 1 detik; dihitung terisi (seperti jam Tanuja b160 No. 1 — interval dinyatakan, bukan tidak diketahui).
- H1 counts: 1/0/0/0/0/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8.
