# SPESIFIKASI REPLIKA — Halcyon Co Press (#711, Lapa, batch 143)

## 1. IDENTITAS
- Situs: Halcyon Co Press (MONOLOG) — https://halcyoncopress.example
- Nomor: #711 (fase 2 Lapa)
- Folder: `lapa/Halcyon Co Press/`
- Judul tab homepage: "MONOLOG | Brand and Web Design Studio founded By Huy"
- Meta description (terminal): "We build brand identities and websites for ambitious B2B companies whose presence hasn't caught up to their reputation. Trusted by Vinamilk, Shortscut, OH Architecture."

## 2. RINGKASAN
MONOLOG adalah studio desain brand dan web untuk founder B2B, berbasis di Hanoi dan Melbourne. Homepage: hero H1 + kartu hasil klien mengambang, logo brand yang dibantu, area testimoni (nama saja, isi kutipan tidak terverifikasi), "Our best work" (6 kartu), layanan (6), proses proyek (3 langkah, total 10–15 minggu), FAQ (pertanyaan saja — jawaban tidak dibuka), harga di area FAQ, CTA akhir, footer dengan jam live Hanoi. Tiga sub-halaman (/pricing, /blog, /careers) 404 hitam identik; /about berupa panel samping di atas homepage yang diredupkan (tanpa H1); /contact H1 + panel abu-abu besar yang kosong.

## 3. STRUKTUR NAVIGASI
- Header (sticky/fixed secara visual): logo "MONOLOG" kiri; nav "About", "Services", "Process", "Work", "FAQ", "Contact" di tengah; "Book a call" kanan.
- Header tetap terlihat di homepage, /about, dan /contact; halaman 404 TIDAK ada header sama sekali.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #1c1c1c, #eaf9fb, #fafaf9, #e8e8e3, #ddddd5, #d1d1c7, #bfbfb1, #8c8c73, #938f8a, #6b645c, #524d47, #393632, #080807, #181715, #fcfcfc.
- Font (terminal): Khteka (display, woff2 a7d6036fed16b25d.woff2 500 dan 4aaaddf20a888a84.woff2 700) + Animo + Suisse Mono.
- Ukuran teks tersering (terminal): hanya 8px dan 1em/.425em yang tercatat sebagai nilai font-size literal di CSS (ukuran lain lewat variabel CSS). Radius tersering: .15rem, 3000px. Breakpoint (min-width): 30rem, 48rem, 62rem, 90rem, 120rem.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (H1 "Websites and identities that reflect your ambition"; kartu hasil klien mengambang; tombol "SEE HOW THEY WON")
2. "Brands we've helped" (strip logo)
3. Testimoni (counter 01/02, 02/02; nama saja)
4. "Great B2B founders deserve a brand as good as their product." (H2)
5. "We close That gap." (H2)
6. "Our best work, your next advantage." (H2; 6 kartu kerja; "View All Stories")
7. "What we do" (H2; 6 layanan)
8. "PROJECT PROCESS" / display "PROJECT JOURNEY" (3 langkah; "TOTAL TIMELINE" / "10–15 WEEKS")
9. "Here's what you need to know" (H2; 5 pertanyaan FAQ; harga di area ini)
10. "READY TO BUILD SOMETHING WORTH TALKING ABOUT?" (H2; display "LET'S BUILD AN" / "EXPERIENCE" / "THAT MOVES" / "PEOPLE"; "Tell us your story")
11. Footer ("LET'S WORK TOGETHER"; jam live Hanoi)

## 6. HARGA & STATISTIK
- "Starting at $20k US dollar" (deskriptif; literal situs "$20k USD" dicatat di §12).
- "Most founders invest between $25k–$50k" (apa adanya — tanpa literal USD).
- Kartu hasil klien: "7x" / "Pipeline growth"; "2.5x" / "Revenue in year one"; "5x" / "Revenue in year one"; "4.5x" / "Signups in 3 months"; "18x" / "Website traffic"; "40%" / "Shorter sales cycle".

## 7. DETAIL HOMEPAGE
- Hero: H1 persis "Websites and identities that reflect your ambition". Teks hero (ringkasan laporan, BUKAN verbatim): studio brand dan web design untuk founder B2B, bekerja dari Hanoi dan Melbourne, ditutup kalimat "No shortcuts. No templates."
- Kartu hasil klien (lihat §6), masing-masing dengan tombol "SEE HOW THEY WON".
- "Brands we've helped": logo "O", "SUPERSOLID", "MAMMOTH MURALS", "HISS", "SLIK", "SHORTCUT", "YOUTHLAB", dan satu logo terpotong di tepi kanan diawali "CROSS C…" (nama lengkap tidak terbaca).
- Testimoni: counter "01/02" lalu "02/02". Nama: "Tanya Yuen", "Co-founder, Supersolid"; "Jonathon Shannon", "Founder, OH"; "Johnny Hyde", "Founder, Mammoth Murals". ISI kutipan TIDAK tercatat — panel "quote text not verified".
- H2 "Great B2B founders deserve a brand as good as their product."
- H2 "We close That gap."
- "Our best work, your next advantage." (H2). Kartu kerja berurutan: "01" / "OH"; "02" / "Supersolid"; "03" / "Mammoth Murals"; "04" / "HISS"; "05" / "SLIK"; "06" / "Shortscut". Label: "Website Design", "Visual Identity", "Brand Strategy", "Website Development", "3D Development", "Website Strategy". Tombol: "View All Stories".
- "What we do" (H2). Layanan sebagai H2: "Brand Strategy", "Visual Identity", "Website Strategy", "Website Design", "Website Development", "3D Development". "3D Development" tampil highlighted putih di satu posisi scroll.
- Proses: H2 "PROJECT PROCESS", display text "PROJECT JOURNEY". Langkah: "01" / "Shape the strategy" / "1–2 WEEKS"; "02" / "Design the identity" / "3–5 WEEKS"; "03" / "Build the website" / "5–8 WEEKS". "TOTAL TIMELINE" / "10–15 WEEKS".
- FAQ: H2 "Here's what you need to know". Pertanyaan persis: "How long does a typical project take?", "What does a project cost?", "Do you work with startups or established companies?", "What do you need from us to start?", "Can you redesign our current website?" Jawaban TIDAK dibuka — tidak dibangun.
- Harga di area FAQ (lihat §6).
- CTA akhir: H2 "READY TO BUILD SOMETHING WORTH TALKING ABOUT?"; display "LET'S BUILD AN" / "EXPERIENCE" / "THAT MOVES" / "PEOPLE"; tombol "Tell us your story".
- Footer: "LET'S WORK TOGETHER"; "hello@halcyoncopress.example"; "Hanoi" / "Melbourne"; nav "Home", "About", "Services", "Work", "Process", "FAQ", "Contact"; "Socials" — "LinkedIn", "Instagram", "X", "Facebook"; "Ask AI" — "ChatGPT", "Claude", "Gemini", "Grok", "Perplexity"; "Hanoi Time" / "08:57:00 AM" / "Saturday Nov 28 2026 GMT+07" (jam tampak live — bergerak selama kunjungan; snapshot saat observasi); "Back to top"; "©2026 MONOLOG Studio"; "『Refuse to be underestimated. 』".
- Animasi yang terlihat bergerak: headline hero muncul baris demi baris dengan huruf terpotong/terdistorsi saat load pertama dan setelah reload; kartu hasil klien mengambang di atas hero; kartu Work menumpuk/menggeser masuk saat scroll. Tidak ada video yang terlihat diputar.
- Loading: 0 gambar pending/unavailable di tampilan yang diambil. Di satu tampilan awal, kolom testimoni kiri menunjukkan dua persegi abu-abu polos; tidak bisa dipastikan apakah itu gambar yang masih loading atau bagian desain.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (reveal baris demi baris) | transition transform .65s / .9s ada di CSS | cubic-bezier(.16,1,.35,1); var(--animation-expo-out) cubic-bezier(.2,1,.36,1) | terverifikasi |
| 2 | Loader | 0 "loader" di HTML mentah; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Grain overlay | animation .5s steps(6,end) infinite grain-animation ada di CSS | steps(6,end) | terverifikasi |
| 4 | Kartu Work (stacking/slide saat scroll) | transition transform .65s ada di CSS | cubic-bezier(.16,1,.35,1) | terverifikasi |
| 5 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol/hover | transition color .25s, background-color .25s; hover .2s ada di CSS | ease | terverifikasi |
| 7 | Video (raw HTML) | 9 <video> di HTML mentah (loop, muted, playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Testimonial carousel | tidak tercatat (tidak ada durasi carousel di CSS; tidak terlihat bergerak sendiri) | tidak tercatat | BELUM terverifikasi |
| 9 | Cookie/modal | tidak tercatat (tidak ada cookie dialog) | tidak tercatat | BELUM terverifikasi |
| 10 | Jam live Hanoi (footer) | tidak tercatat (jam bergerak, durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 11 | FAQ accordion | transition grid-template-rows .6s ada di CSS | cubic-bezier(.625,.05,0,1) | terverifikasi |
| 12 | Panel About (slide-in) | transition clip-path .45s, transform .45s ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero headline reveal: muncul baris demi baris dengan huruf terpotong/terdistorsi saat load dan reload.
- Kartu hasil klien mengambang di atas hero.
- Kartu Work: stacking/sliding masuk saat scroll.
- Testimoni: counter 01/02 → 02/02; tidak terlihat maju sendiri.
- FAQ: pertanyaan saja; jawaban tidak dibuka.
- Jam live Hanoi di footer (bergerak selama kunjungan).
- Grain overlay: animasi .5s steps(6,end) infinite di CSS.
- 9 elemen <video> di HTML mentah (loop, muted, playsinline — file .webm/.mp4 work reels) TIDAK terlihat diputar di browser; TIDAK dibangun sebagai video.

## 9. SUBPAGE
- /pricing, /blog, /careers — SEMUANYA 404 identik, tanpa redirect. Halaman hitam polos dengan ikon dokumen/"!" putih, H1 "Page Not Found", teks persis: "The page you are looking for doesn't exist or has been moved". TIDAK ada header, footer, navigasi, tombol, link, harga, H2, atau cookie dialog. Judul tab: "MONOLOG | Not Found".
- /about — BUKAN halaman penuh: homepage tampak diredupkan di kiri, panel "About" terbuka di kanan. TIDAK ADA H1. Teks panel persis: "About the studio", "EST 2022", "BASED IN MELBOURNE AND HANOI", "listen", "create". Teks pembuka panel (ringkasan): Huy memperkenalkan diri, memulai MONOLOG karena founder B2B terhambat brand dan website yang lemah, dan menjelaskan pendekatan studio terhadap cerita founder. Foto seorang pria tampak di panel dengan kata "create" di atasnya (panel berlabel, bukan foto). Judul tab: "MONOLOG | About the Studio".
- /contact — H1 "Next steps start with a call." Header tampak ("MONOLOG", "About", "Services", "Process", "Work", "FAQ", "Contact", "Book a call"). Teks intro (ringkasan): percakapan 30 menit untuk mendengar cerita dan tujuan founder, tanpa kewajiban dan tanpa sales pitch. Di bawah intro: panel abu-abu besar yang KOSONG — tidak ada kalender, form, tombol, atau kontrol booking yang terlihat di bagian atas; tetap kosong di dua tampilan terpisah. Judul tab: "MONOLOG | Contact".

## 10. FOOTER
- Lihat §7. "LET'S WORK TOGETHER"; "hello@halcyoncopress.example"; "Hanoi" / "Melbourne"; nav "Home", "About", "Services", "Work", "Process", "FAQ", "Contact"; "Socials" — "LinkedIn", "Instagram", "X", "Facebook"; "Ask AI" — "ChatGPT", "Claude", "Gemini", "Grok", "Perplexity"; "Hanoi Time" / "08:57:00 AM" / "Saturday Nov 28 2026 GMT+07"; "Back to top"; "©2026 MONOLOG Studio"; "『Refuse to be underestimated. 』".

## 11. ALUR PENGGUNA
- Hero → Brands we've helped → Testimoni → "Great B2B founders…" → "We close That gap." → Our best work → What we do → PROJECT PROCESS → FAQ → CTA akhir → Footer.
- Nav "About" membuka panel samping; nav "Contact" ke halaman kontak; /pricing, /blog, /careers menuju 404 hitam yang sama.

## 12. YANG BELUM PASTI
- Isi kutipan testimoni (Tanya Yuen, Jonathon Shannon, Johnny Hyde) TIDAK tercatat — hanya nama dan jabatan; TIDAK dibangun sebagai kutipan.
- Apakah dua persegi abu-abu di kolom testimoni awal adalah gambar yang masih loading atau bagian desain — tidak bisa dipastikan; tidak ada pesan error.
- Apakah panel abu-abu kosong di /contact adalah area loading atau memang kosong — tidak ada pesan error; tidak dibangun sebagai form/kalender.
- Logo brand kedelapan terpotong ("CROSS C…") — nama lengkap tidak terbaca.
- Jawaban FAQ tidak dibuka — tidak dibangun.
- Apakah cookie dialog / announcement bar / pop-up muncul setelah menunggu lebih lama — tidak terlihat, tidak bisa dibuktikan dari observasi saja.
- Literal "USD" di situs asli ("$20k USD") ditulis deskriptif "US dollar" di build; "$25k–$50k" (tanpa literal USD) ditulis apa adanya.
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers — /about tanpa H1; 404 punya H1 "Page Not Found").
- §8A counts: 12 baris (7V/4B/1X); sel Durasi/Easing terisi: 16.
