# SPESIFIKASI REPLIKA — Kestrel Works Digital (#787, Lapa, batch 158)

## 1. IDENTITAS
- Situs: Kestrel Works Digital — https://kestrelworksdigital.example
- Nomor: #787 (fase 2 Lapa)
- Folder: `lapa/haley-park/`
- Judul tab homepage: "Kestrel Works Digital | Software Designer"

## 2. RINGKASAN
Kestrel Works Digital adalah portfolio software designer. Homepage: H1 "Kestrel Works Digital", H6 "Software design" dan "Assorted tomfoolery", H5 "Work projects" dan "Lil projects", footer H2 "Let's be friends?". Latar hijau gelap dengan teks krem pucat dan ilustrasi gothic-arch garis pucat. PERHATIAN: homepage menyajikan DUA versi berbeda antar load — versi pertama (12:28–12:30) "Big projects" (Nook, Good Minds, Notary, Stanza, Lilo); versi terakhir yang stabil (12:31–12:32) "Work projects" / "Lil projects". Build memakai versi terakhir + v1 dicatat lengkap di note panel. /pricing, /blog, /contact, /careers semuanya 404; /about live. TIDAK ADA harga, TIDAK ADA cookie dialog, TIDAK ADA video/iframe.

## 3. STRUKTUR NAVIGASI
- Navigasi atas: "Work W", "Thoughts T", "About Me A".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #153d33 (hijau gelap — latar), #fff, #000; desain: latar hijau gelap, teks krem pucat.
- Font (terminal): a wispy display serif (serif — H1, class font-wispy), an old-style editorial serif, a grotesk, a mono, a variable sans.
- H1 (terminal): text-align center; font-size clamp(4rem, 7vw, 6rem); a wispy display serif. H6: font-size clamp(1.3rem, 1.5vw, 1.6rem). Breakpoint: 40rem / 48rem / 64rem / 80rem / 96rem (640 / 768 / 1024 / 1280 / 1536 px). prefers-reduced-motion: 5 aturan.
- Transisi (terminal): default transition 150ms (--default-transition-duration: .15s); width 0.18s linear; opacity 120ms ease; opacity 80ms ease; background-color/border-color 0.3s ease-out; translate .13s spring; scale 40ms ease-out; left/clip-path/translate/transform .22s–.24s cubic-bezier(.22,1,.36,1).

## 5. URUTAN SECTION HOMEPAGE (versi terakhir, 12:31–12:32)
1. Hero: H1 "Kestrel Works Digital"; H6 "Software design" dan "Assorted tomfoolery".
2. "Work projects" (H5): "Clinea" (2026), "Echo Plus" (2024 - 2025), "Autonomic Branding" (2024), "Adeptly" (2024), "Projects at Quadrant" (2021 - 2024), "Designing Delvia" (2020 - 2021), "Redesigning Pinchly" (2019).
3. "Lil projects" (H5): "Flashchords" (iOS, 2024), "Physics Journal Cover Art" (3D, 2022), "Diamond Dogs" (3D, 2022), "The Verdant Knight Poster" (3D, 2022), "Search Stickies" (FigJam plugin, 2022), "Colorvalue" (Figma plugin, 2022), "Vapor Vaders" (Game dev, 2020), "Pong" (Game dev, 2020), "Danse Macabre" (Branding, 2018), "Labors of Hercules" (Game dev, 2020), "René" (iOS, 2019), "Requiem" (Collage, 2018), "Yippie Ki-Yay" (Motion, 2017).
4. Footer: H2 "Let's be friends?" + "haha jk... unless??"; link "Twitter", "Substack", "Medium", "Dribbble", "GitHub", "Instagram", "Literal", "Are.na", "Figma", "Letterboxd", "LinkedIn"; tombol "Colophon C", link "Archive R"; "❦ I showed you my footer please respond ❦".
5. Ilustrasi gothic-arch garis pucat besar di belakang/di bawah nama proyek.

## 6. HARGA & STATISTIK
- TIDAK ADA harga. TIDAK ADA statistik. TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Kestrel Works Digital". H6: "Software design", "Assorted tomfoolery". H5: "Work projects", "Lil projects". H2 (footer): "Let's be friends?" — TIDAK ADA H2 di body utama.
- VERSI PERTAMA homepage (12:28–12:30, dicatat lengkap di note panel, BUKAN versi utama build): baris "I craft products that are both intuitive and delightful — and look pretty damn good too.", "I design, so when people ask what I do for a living, I don't have to say…", "Wanna see my work?" dan daftar "Big projects": "Nook" (2023, "A cozy little bookshelf for your social reading"), "Good Minds" (2024, "Find your people, find your path"), "Notary" (2018 - 2024, "A tool that thinks it can do it all"), "Stanza" (2023, "A better way to read the things you love"), "Lilo" (2018, "A home for your plants, and your plant-parent journey"). Pada re-open 12:31 dan reload 12:32 halaman konsisten menampilkan versi "Work projects"/"Lil projects". Penyebab perubahan tidak dapat ditentukan dari observasi visual saja.
- Loading: TIDAK ADA kegagalan loading di homepage atau /about; 0 gambar pending/tidak tersedia di semua tampilan. Area kosong: pada versi pertama, frame ornate tengah di area small-projects tampak kosong tanpa preview proyek; pada versi terakhir, area proyek hanya menampilkan nama teks dan arch garis, tanpa gambar proyek.
- Reload: reload kembali ke atas menampilkan konten yang sama seperti sebelum reload; langkah reload lambat (hasilnya melaporkan deadline) tapi halaman kemudian tampil normal.
- Animasi: TIDAK ADA animasi/gerakan yang tampak di tampilan still selama scroll, reload, atau navigasi; ilustrasi arch dan gambar kucing tidak tampak bergerak antar screenshot.
- Cookie dialog: TIDAK ADA di halaman mana pun. Video/iframe: TIDAK ADA yang teramati.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Squiggly link hover (moveIn) | 32s linear (animation-duration: 32s di CSS inline; delay 0.18s) | linear | terverifikasi |
| 2 | Squiggly link width | 0.18s linear (transition: width 0.18s linear di CSS inline) | linear | terverifikasi |
| 3 | Button loading spinner | 1s linear infinite (animation: clinea-ui-button-loading-spin di CSS) | linear | terverifikasi |
| 4 | Transisi opacity | 120ms ease / 80ms ease (transition: opacity di CSS inline) | ease | terverifikasi |
| 5 | Default transition | 150ms (--default-transition-duration: .15s di CSS) | ease (tersering di CSS, 11×) | terverifikasi |
| 6 | Transisi background/border | 0.3s ease-out (transition: background-color, border-color 0.3s ease-out di CSS inline) | ease-out | terverifikasi |
| 7 | Keyframe growWidth | keyframe growWidth ada di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Loader | 1 hit "loader" di HTML mentah (scriptLoader Next.js); tidak ada elemen loader teramati di browser | tidak tercatat | terverifikasi |
| 9 | Video | 0 &lt;video&gt; di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Gambar | 0 gambar pending/gagal di semua tampilan (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Daftar proyek sebagai teks + tahun (panel berlabel, bukan gambar).
- Footer link sosial (11 link) + "Colophon C" + "Archive R".
- TIDAK ADA cookie dialog, TIDAK ADA video.

## 9. SUBPAGE
- /pricing — 404. H1: "404 Not Found". H5: "The page you were looking for doesn't exist." Tombol "Take me home". Footer H2: "Let's be friends?" seperti homepage. TIDAK ADA harga. Panel foto kucing tabby memeluk boneka plush di area arch tengah (tampil diam di semua screenshot; apakah elemen video atau latar CSS tidak dapat ditentukan dari observasi visual saja — dibangun sebagai panel berlabel).
- /about — H1: "I'm a design jack-of-all-trades, master of some." TIDAK ADA H2 di body utama; footer H2: "Let's be friends?" Copy ringkasan (dari laporan): product design "and a bit of everything else", rentang kerja fintech dan healthtech, food dan film, beauty dan books, plus "a host of weird little side projects"; di luar desain: keramik, cello ("badly"), berkebun "With about 30% success rate" dan sedang mencoba menanam zucchini, plus jalan panjang, membaca, memasak, dan mengelus kucing "B.B." Footnote: "1 Named after B.B. King and the baby in Kill Bill."; "2 Founding Designer, "UX/UI Designer", Content Editor, Art Director, Illustrator". TIDAK ADA harga.
- /blog — 404 identik dengan /pricing: H1 "404 Not Found", H5 "The page you were looking for doesn't exist.", tombol "Take me home", footer H2 "Let's be friends?".
- /contact — 404 identik dengan /pricing dan /blog.
- /careers — 404 identik dengan tiga 404 lainnya.

## 10. FOOTER
- Lihat §5 butir 4 dan §7.

## 11. ALUR PENGGUNA
- Hero → Work projects → Lil projects → footer. /pricing, /blog, /contact, /careers → 404; /about live.

## 12. YANG BELUM PASTI
- Dua versi homepage: HTML mentah saat inspeksi terminal berisi versi TERAKHIR ("Work projects"/"Lil projects"; "Clinea", "Echo Plus", dst. masing-masing 1×; "Nook", "Good Minds", "Stanza", "Lilo", "Big projects", "Wanna see my work" 0×) — konsisten dengan build versi terakhir. Versi pertama hanya tercatat dari observasi browser 12:28–12:30; penyebab pergantian tidak diketahui.
- Gambar kucing di halaman 404: 0 HTML image ter-decode/pending/tidak tersedia di semua tampilan — apakah elemen video atau latar CSS tidak dapat ditentukan; tampil diam; dibangun sebagai panel berlabel.
- 0 &lt;video&gt; / 0 &lt;iframe&gt; / 0 "cookie" di HTML mentah; 1 hit "loader" (scriptLoader Next.js).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16.
