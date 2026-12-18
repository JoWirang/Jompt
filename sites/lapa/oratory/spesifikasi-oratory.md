# SPESIFIKASI REPLIKA — Clearway 62 (#811, Lapa, batch 163)

## 1. IDENTITAS
- Situs: Clearway 62 — https://clearway62.example
- Nomor: #811 (fase 2 Lapa)
- Folder: `lapa/Clearway 62/`
- Judul tab homepage: "Clearway 62 | Web Design Sprints for B2B Tech Startups"

## 2. RINGKASAN
Clearway 62 adalah studio web design sprint untuk B2B tech startup early-stage: situs profesional fixed-price fixed-timeline dalam waktu kurang dari sebulan, proses 4 langkah (Understand, Design, Build, Refine), perbandingan dengan freelancer dan agensi tradisional. Harga homepage "From $5k per project" / "Starts from just $5k". /pricing redirect ke clearway62.example "Clearway 62 is now Clearway 62" (Clearway 62 menjadi Clearway 62); /careers redirect ke clearway62.example /contact 404 "Page not found" / "404 ERROR". TIDAK ADA cookie banner di halaman mana pun. Video showreel ada di page data (showreel.mp4) tetapi areanya putih kosong di browser — dibangun sebagai panel berlabel. Beberapa gambar work-grid gagal load (kotak putih kosong).

## 3. STRUKTUR NAVIGASI
- Header: logo "Clearway 62"; link "About", "Work", "Pricing", "Blog"; tombol "Book a free call" / "Book a call".
- Footer: "©2026 Clearway 62. All rights reserved.", "Now booking for December", email "hello@clearway62.example", link "About", "Work", "Pricing", "Blog", "LinkedIn", "X", "Instagram", "Privacy Policy", "Terms of Service", "Cookie Policy".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js): biru #1041d6, #2255e8; teks gelap #0f172a, #1e293b, #475569, #64748b; hijau #22c55e; latar #fff, #f9fcff; abu #C8D3EA, #E0E5F1; oranye #d97757.
- Font (terminal): "PP Mondwest", "PP NeueBit", "Sohne", "Sohne Mono", "Tiempos".
- Ukuran teks (terminal): 12px, 15px, 16px, 17px, 18px, 21px, 28px, 32px, 40px, 48px. Container max-width 1200px. Breakpoint: min-width 640/768/1024/1280/1536 + max-width 991/767. Radius tersering 16px, 9999px, 24px, 12px. prefers-reduced-motion: 1 aturan.
- Easing tersering (terminal): ease-out (14×), ease-in-out (14×), ease (12×), cubic-bezier(.16,1,.3,1) (4×), cubic-bezier(.4,0,.2,1) (3×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "We help B2B tech startups look like market leaders"; sub-H2 "Get a professional website in less than a month"; harga "From $5k per project"; tombol "Book a free call", "See Our Work". Latar interaktif "PixelBlast" (page data); tidak ada gerakan tertangkap di screenshot statis.
2. Perbandingan: H2 "Traditional design agencies weren't built with early-stage B2B tech startups in mind" — perbandingan Clearway 62 vs freelancer vs agensi tradisional.
3. Proses 4 langkah: "Understand", "Design", "Build", "Refine".
4. "Why startups choose Clearway 62" (H2) + stats: "5.0", "100+ Projects Delivered", "25+ Happy Clients", "15+ Global Industries", "9+ Years of Experience".
5. Testimoni: H2 "What founders and operators have said about working with Clearway 62" — 14 nama saja (lihat §7).
6. Selected work: H2 "Selected work" — 14 nama klien (lihat §7); beberapa kartu tampil sebagai kotak putih kosong karena gambar gagal load.
7. FAQ: H2 "Frequently asked questions".
8. Showreel: elemen video "Clearway 62 design showreel" di page data; area tampil putih kosong besar antara FAQ dan call to action akhir — dibangun sebagai panel berlabel.
9. Call to action akhir: H2 "Ready to look and feel like an established player?"; tombol "Work With Us", "Book a call", "Start the Conversation", "Let's Talk", "Say Hello", "Ask a Question".

## 6. HARGA & STATISTIK
- Harga: "From $5k per project" / "Starts from just $5k" (homepage). TIDAK ADA harga lain. Angka £ ("£52,154.25", "£63,333.20", "£64,125.88") hanya terlihat di dalam screenshot klien di work grid — BUKAN harga Clearway 62, tidak dibangun sebagai harga.
- Statistik: "5.0", "100+ Projects Delivered", "25+ Happy Clients", "15+ Global Industries", "9+ Years of Experience".

## 7. DETAIL HOMEPAGE
- H1: "We help B2B tech startups look like market leaders".
- H2 (berurutan): "Get a professional website in less than a month"; "Traditional design agencies weren't built with early-stage B2B tech startups in mind"; "Why startups choose Clearway 62"; "What founders and operators have said about working with Clearway 62"; "Selected work"; "Frequently asked questions"; "Ready to look and feel like an established player?"
- Klien/work: "Rhetorich", "Gruntwork", "Peec AI", "Tahoe", "Mesa", "Onwish", "SaleSqueze", "Bpa", "Vector", "Salesforge", "Braintrust", "B2B Rocks", "BPAG", "Enhanced".
- Testimoni (nama saja): Dora Stoyanova, Nick Frolov, Niclas Ernst, Jonathan Siddharth, Adam Nathan, Aymeric Vautier, Maxence Fourrier, Daniel Dees, Michael Chen, Jack Smith, Yash Bhardwaj, Josh Smith, Olu Babalola, Michael W. — teks testimoni tidak dikutip.
- Loading: image check melaporkan gambar unavailable di tiga posisi scroll di "Selected work" grid — 4 gambar (772 × 436) di satu posisi, 4 di posisi lain, 2 di posisi ketiga — screenshot menunjukkan kotak putih kosong besar di kartu work. Di posisi lain gambar dilaporkan decoded, 0 pending. Kartu work umumnya juga punya area putih besar di atas gambar screenshot sebagai bagian layout. Area showreel antara FAQ dan call to action akhir tampil sebagai ruang putih kosong besar.
- Animasi/gerakan: tidak ada gerakan yang terlihat di screenshot statis. Hero digambarkan di page data sebagai latar interaktif "PixelBlast", tetapi tidak ada gerakan tertangkap.
- Reload: setelah satu reload URL, judul dan atas halaman tidak berubah, tetap tanpa cookie banner.
- Cookie banner: TIDAK ADA di halaman mana pun.
- Video/iframe: TIDAK ADA iframe. 1 elemen video "Clearway 62 design showreel" di page data (homepage, /about, /blog); tidak ada player/kontrol terlihat; areanya putih kosong.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero PixelBlast | latar interaktif "PixelBlast" (page data); tidak ada gerakan tertangkap di screenshot statis; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | fadeIn | animation .4s ease-out forwards fadeIn ada di CSS | ease-out | terverifikasi |
| 3 | fadeInUp | animation .6s ease-out forwards fadeInUp ada di CSS | ease-out | terverifikasi |
| 4 | blurIn | animation .8s cubic-bezier(.16,1,.3,1) forwards blurIn ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 5 | mockupFadeIn | animation .9s cubic-bezier(.16,1,.3,1) forwards mockupFadeIn ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 6 | Showreel video | transition-all duration-700 ease-out ada di CSS; video tidak terlihat bermain, area putih kosong (terverifikasi observasi) | ease-out | terverifikasi |
| 7 | Cursor floats | cursorFloat1 6s, cursorFloat2 7s, cursorFloat3 5s ease-in-out infinite; cursor-bob 1.5s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 8 | Gradient shift / hue-rotate | gradient-shift 4s ease-in-out infinite; hue-rotate 8s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 9 | connectorSlide | animation 12s linear infinite both connectorSlide ada di CSS | linear | terverifikasi |
| 10 | Transitions | transition background .2s, box-shadow .2s, transform .1s; transform .3s ease-out ada di CSS | ease-out | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Book a free call" / "Book a call" / "See Our Work" / "Work With Us" (statis).
- Showreel dibangun sebagai panel berlabel dengan fade-in 700ms ease-out (opacity 0, blur 10px, translateY 10px → terlihat), sesuai inline style video di HTML mentah.
- Kartu work yang gambarnya gagal load dibangun sebagai panel kosong berlabel.
- TIDAK ADA cookie banner di build (tidak teramati di halaman mana pun).

## 9. SUBPAGE
- /pricing — redirect ke https://clearway62.example H1 "Clearway 62 is now Clearway 62"; H2 "Same model, more room". Artikel berita tanggal "September 23, 2026", kategori "News": Clearway 62 menjadi Clearway 62; tim dan model kerja berlanjut dengan cakupan lebih luas dari sprint website saja; menyebut Niclas Ernst, Founder, Noda. TIDAK ADA angka harga di atas halaman. Navigasi: "Pricing", "Details", "About", "Explore", "Book a call". Footer: "©2026 Clearway 62 U.S. Services Inc."
- /about — H1 "One thing, done well"; H2 "Ready to look and feel like an established player?". Memperkenalkan founder Riley Hennigh, "Founder, Clearway 62"; ringkasan: studio fokus mendesain dan membangun website untuk B2B tech startup, proses dan pengalaman klien. Tombol "Work With Us", "Book a call", "Let's Talk". TIDAK ADA harga di atas. Elemen video "Clearway 62 design showreel" ada di page data di bawah bagian founder — dibangun sebagai panel berlabel.
- /blog — H1 "Notes on web design"; H2 "Building Better Websites with AI" dan "Ready to look and feel like an established player?". Satu post terlihat di atas, tanggal "JUNE 26, 2026", tag "AI", "WEB DESIGN", "DESIGN PROCESS"; ringkasan: AI mempercepat produksi, tetapi penilaian dan selera desain tetap menentukan kualitas. Tombol "Read Article". Area putih kosong besar di bawah post, tempat elemen video showreel ada di page data — dibangun sebagai panel berlabel.
- /contact — 404. H1 "Page not found"; H2s: none. Label "404 ERROR"; teks menjelaskan halaman mungkin sudah pindah, dihapus, atau tidak pernah ada; mengarahkan kembali ke home atau ke work. Tombol "Back to Home" dan "View Our Work". Judul tab memakai judul homepage ("Clearway 62 | Web Design Sprints for B2B Tech Startups").
- /careers — redirect ke https://clearway62.example H1 "Careers at Clearway 62"; H2s: none di page data. Ringkasan: Clearway 62 adalah tim kecil terfokus yang menjalankan sprint terstruktur untuk mendesain brand dan halaman web, terutama untuk perusahaan teknologi, dengan fixed-scope fixed-price; mengundang lamaran dari yang bisa mendesain atau engineering. Role terbuka: "Visual Designer", "Brand Designer", "Design Engineer", masing-masing "Full-time, Contract, Remote". Kontak "hello@clearway62.example", tombol "Copy email address", link "Learn more about the program here" untuk desainer early-career. Catatan: H1 ada di page data tetapi tidak terlihat di screenshot atas (screenshot dimulai dari paragraf pembuka). Footer: "©2026 Clearway 62 U.S. Services Inc."

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Hero → perbandingan → proses 4 langkah → stats → testimoni → selected work → FAQ → showreel → call to action → footer. /pricing dan /careers redirect ke clearway62.example; /contact 404; /about dan /blog live di clearway62.example.

## 12. YANG BELUM PASTI
- 1 &lt;video&gt; di HTML mentah (muted, playsInline, preload none, aria-label "Clearway 62 design showreel", source "/videos/showreel.mp4", class "transition-all duration-700 ease-out", inline style "opacity:0;filter:blur(10px);transform:translateY(10px)") — tidak ada player terlihat di browser; area tampil putih kosong; dibangun sebagai panel berlabel, bukan video.
- Angka £ di work grid hanya ada di dalam screenshot klien — bukan harga Clearway 62; tidak dibangun sebagai harga.
- 0 iframe; 0 "cookie"; 0 "loader"; 0 "USD" di HTML mentah.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 18.
