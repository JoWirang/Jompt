# SPESIFIKASI REPLIKA — Clearway 70 (#709, Lapa, batch 142)

## 1. IDENTITAS
- Situs: Clearway 70 — https://clearway70.example
- Nomor: #709 (fase 2 Lapa)
- Folder: `lapa/seth-lukin/`
- Judul tab homepage: "Clearway 70"

## 2. RINGKASAN
Clearway 70 adalah digital product designer berbasis di Denver (UX, web, interaction, motion, visual; fokus mobile & web). Homepage dengan hero latar hitam (teks sangat besar "Clearway 70", karakter pixel-art di tengah, speech bubble "HI THERE!", unicorn pixel bertitik di kanan), TIDAK ADA H1 di homepage — teks besar "Clearway 70" bukan heading. Header sticky berupa top bar berisi "hello@clearway70.example" dan "LINKEDIN.COM/IN/SETHLUKIN". Section: "A bit about me" (portrait + "RESUME"), "SELECTED WORKS" / "FEATURED WORK" (TWINBY, LUUNA, ADC SPACE; filter UX/UI, WEB, VISUAL, MOTION, EXPERIMENTS), "5 YEARS IN DESIGN" + daftar skill, stamp melingkar termasuk "THE NEW SCHOOL", H2 "I'D LOVE TO HEAR ABOUT YOUR PROJECT", footer "LET'S BUILD TOGETHER" ("START A PROJECT", "SAY HI", "DENVER, CO", "LAST UPDATED FEB 2026"). Jam footer tidak bisa diandalkan (11:53 PM → 11:54 PM → 11:35 PM setelah reload) — TIDAK dibangun. Elemen "Lottie animation" ada di struktur halaman tetapi gerakannya tidak terverifikasi. Kelima sub-page (pricing/about/blog/contact/careers) adalah halaman 404 yang SAMA dengan bebek (H1 "404" + "AT LEAST HERE'S A SPINNING DUCK", bebek mallard bersandal jepit biru di latar hitam, tombol play putih "play audio" yang TIDAK diklik, link H3 "GO BACK TO HOMEPAGE"; TANPA header dan TANPA footer). Tanpa harga, tanpa video player, tanpa cookie dialog, tanpa loader.

## 3. STRUKTUR NAVIGASI
- Header sticky: top bar dengan "hello@clearway70.example" (kiri) dan "LINKEDIN.COM/IN/SETHLUKIN" (kanan), tetap terlihat di atas pada setiap posisi scroll dari hero sampai footer. Keduanya adalah H3 di struktur halaman.
- TIDAK ada menu "MENU" / overlay navigasi.
- Footer homepage: H2 "LET'S BUILD TOGETHER", tombol/link "START A PROJECT" dan "SAY HI", "DENVER, CO" dengan jam, "LAST UPDATED FEB 2026".
- Halaman 404: TANPA header dan TANPA footer; hanya link H3 "GO BACK TO HOMEPAGE".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js): #000 (42×), #eee (10×), #fff (6×), #b2b2b2, #e2e2e2, #111, #000c, #cfcfcf, #c8a6ff, #666. Hero dan halaman 404 berlatar hitam; aksen merah pada tab filter terpilih (UX/UI outlined in red).
- Font (terminal): Manrope (19×), Inter (15×), "PP Neue Montreal Bold" (10×), Onest, Fragment Mono, var(--display), var(--pixel).
- Ukuran teks tersering (terminal): 18px, 16px, clamp(34px,12.1vw,184px), 32px, 12px, clamp(44px,9.4vw,150px), clamp(26px,3.4vw,48px), 20px. Breakpoint: min-width 810px / 1200px; aturan max-width 362px. Border-radius 999px (2×). prefers-reduced-motion: 7 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (latar hitam): teks sangat besar "Clearway 70" (BUKAN heading — pakai <p>); karakter pixel-art di tengah (panel berlabel); speech bubble "HI THERE!"; unicorn pixel bertitik di kanan (panel berlabel).
2. "A bit about me": H3 "DIGITAL PRODUCT DESIGNER BASED IN DENVER"; H3 "UX, WEB, INTERACTION, MOTION, VISUAL"; H3 "I'm a digital product designer with a focus on mobile & web. I also have a weird, obsessive love for motion, micro-interactions, and all things pixel."; portrait (panel berlabel); link "RESUME".
3. "SELECTED WORKS" / "FEATURED WORK" (H3): filter tab "UX/UI" (terpilih, outlined in red), "WEB", "VISUAL", "MOTION", "EXPERIMENTS"; proyek "TWINBY", "LUUNA", "ADC SPACE" (panel berlabel); link "VIEW ALL WORK".
4. H2 "5 YEARS IN DESIGN"; daftar skill: "UX/UI", "MOBILE DESIGN", "WEB DESIGN", "VISUAL DESIGN", "MOTION DESIGN", "ART DIRECTION", "PRODUCT MINDSET", "DESIGN SYSTEMS", "USER RESEARCH" (item selanjutnya di bawah fold view tidak terbaca penuh — dicatat di laporan-beda); stamp melingkar termasuk "THE NEW SCHOOL" (panel berlabel).
5. H2 "I'D LOVE TO HEAR ABOUT YOUR PROJECT".
6. Footer (lihat §10).

## 6. HARGA & STATISTIK
- TIDAK ada harga di mana pun. TIDAK ada statistik. Satu-satunya angka: "5 YEARS IN DESIGN" dan "LAST UPDATED FEB 2026".

## 7. DETAIL HOMEPAGE
- Animasi: TIDAK ADA gerakan yang terverifikasi sebagai gerakan kontinu dari tampilan diam. Elemen "Lottie animation" ada di struktur halaman (menurut observasi browser; string "lottie" 0× di HTML mentah — kemungkinan dimuat lewat JS).
- Jam footer: "11:53 PM", lalu "11:54 PM" pada tampilan berurutan sebelum reload; setelah reload "11:35 PM" — TIDAK bisa dipastikan sebagai jam live yang andal; TIDAK dibangun sebagai jam, hanya panel catatan.
- Reload: satu reload dilakukan dari footer; posisi scroll dipulihkan di footer setelah reload (halaman TIDAK kembali ke atas), menampilkan "LET'S BUILD TOGETHER" lagi.
- Cookie dialog: TIDAK ADA. Loader: TIDAK ADA. Video player: TIDAK ADA. Tidak ada yang gagal load di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Page load (tanpa loader) | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |
| 2 | Header sticky (top bar) | transition-duration .45s (1× di CSS, elemen tidak terikat); header sticky (terverifikasi observasi) | ease-out (14× di CSS) / cubic-bezier(.44,0,.56,1) (1×) | terverifikasi |
| 3 | Jam footer (tidak bisa diandalkan) | jam footer berubah-ubah (11:53 PM / 11:54 PM / 11:35 PM); tidak dibangun | tidak tercatat | BELUM terverifikasi |
| 4 | Elemen Lottie animation | elemen Lottie ada di struktur halaman (observasi browser); string "lottie" 0× di HTML mentah; gerakan tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | Bebek "spinning" (404) | orientasi bebek berbeda antar load; rotasi kontinu tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 6 | Hero (karakter pixel, "HI THERE!", unicorn) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Filter tab (UX/UI terpilih, outline merah) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Stamp melingkar ("THE NEW SCHOOL") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Video | 0 <video> di HTML mentah; tidak ada video teramati di browser | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky top bar (email + LinkedIn, H3).
- Hero hitam: teks raksasa + karakter pixel-art + bubble "HI THERE!" + unicorn pixel bertitik (semua panel berlabel).
- Portrait "A bit about me" (panel berlabel) + link "RESUME".
- Filter tab karya: UX/UI terpilih (outline merah), WEB, VISUAL, MOTION, EXPERIMENTS (tab statis; tidak ada pemfilteran yang terverifikasi).
- Kartu proyek TWINBY / LUUNA / ADC SPACE (panel berlabel).
- Daftar skill + stamp melingkar (panel berlabel).
- TIDAK ada jam footer (hanya panel catatan). TIDAK ada video, TIDAK ada cookie dialog, TIDAK ada loader.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers: SEMUA halaman 404 yang SAMA (teks identik). TANPA header dan TANPA footer di atas. Dua H1: "404" dan "AT LEAST HERE'S A SPINNING DUCK". H3/link: "GO BACK TO HOMEPAGE". Bebek mallard bersandal jepit biru di tengah, latar hitam; tombol play putih persegi (▶) di bawahnya, berlabel "play audio" di struktur halaman — TIDAK diklik saat observasi (dibangun sebagai tombol tanpa fungsi audio + catatan). Orientasi bebek berbeda antar load (konsisten dengan rotasi; rotasi kontinu TIDAK diklaim). Catatan load: di /pricing satu gambar dilaporkan masih pending saat sampling (228 × 201 px), meskipun bebek terlihat di screenshot. TIDAK ada harga, plan, H2, konten sub-page, cookie dialog, loader, atau video.

## 10. FOOTER
- Homepage: H2 "LET'S BUILD TOGETHER"; tombol/link "START A PROJECT" dan "SAY HI"; "DENVER, CO" (dengan jam — jam TIDAK dibangun, lihat §7); "LAST UPDATED FEB 2026".
- Halaman 404: TIDAK ADA footer.

## 11. ALUR PENGGUNA
- Hero → A bit about me → Selected Works / Featured Work (filter tab) → 5 Years in Design (skill + stamp) → "I'd love to hear about your project" → footer "Let's build together".
- Semua sub-page → 404 bebek → "GO BACK TO HOMEPAGE".

## 12. YANG BELUM PASTI
- Gerakan Lottie TIDAK terverifikasi; string "lottie" tidak ada di HTML mentah.
- Jam footer TIDAK bisa diandalkan — TIDAK dibangun.
- Item skill di bawah fold view tidak terbaca penuh — hanya 9 item yang tercatat yang dibangun.
- Judul tab halaman 404 TIDAK tercatat di laporan — dipakai judul netral "404 | Clearway 70" (dicatat di laporan-beda).
- Orientasi bebek berbeda antar load — panel bebek yang sama dipakai di kelima halaman 404; perbedaan orientasi dicatat di laporan-beda.
- H1 counts: 0/2/2/2/2/2 (index/pricing/about/blog/contact/careers — homepage 0 H1; tiap halaman 404 punya dua H1: "404" + "AT LEAST HERE'S A SPINNING DUCK").
- §8A counts: 11 baris (1V/10B/0X); sel Durasi/Easing terisi: 6.
