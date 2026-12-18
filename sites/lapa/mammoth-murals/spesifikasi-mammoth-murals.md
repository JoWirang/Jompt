# SPESIFIKASI REPLIKA — Vespera 84 (#823, Lapa, batch 165)

## 1. IDENTITAS
- Situs: Vespera 84 — https://vespera84.example
- Nomor: #823 (fase 2 Lapa)
- Folder: `lapa/mammoth-murals/`
- Judul tab homepage: "Vespera 84 | Mural agency based in Alabama, Harlow Bend"

## 2. RINGKASAN
Vespera 84 adalah mural agency di Harlow Bend, Carolla. Homepage: H1 "Vespera 84 THAT MAKE YOUR BUSINESS IMPOSSIBLE TO IGNORE."; hero mural kuning (gambar lambat — pending saat load pertama, termuat setelah reload); showreel "SHOWREEL" / "COMING SOON" (bukan video); marquee bands; logo strip berputar; 9 proyek work; layanan 01 Vespera 84 / 02 SIGNS / 03 GHOST SIGNS; Why work with us (4 item); testimoni 3 kartu (nama saja) + kartu Google 5/5; FAQ 10 pertanyaan (jawaban diringkas); CTA "LET'S MAKE A MURAL". /about live (tanpa H1, display "NEVER GO EXTINCT"); /contact live (H1 "Get in touch"); /pricing, /blog, /careers 404 "Page Not Found". TIDAK ADA harga di mana pun; TIDAK ADA cookie banner. 1 &lt;video&gt; + 1 &lt;iframe&gt; di HTML mentah (tidak teramati di browser — tidak dibangun sebagai video).

## 3. STRUKTUR NAVIGASI
- Header: "Home", "About", "Services", "Work", "Contact", "MENU", "CHAT WITH US", "BOOK A DISCOVERY CALL".
- Footer: "HOME", "WORK", "ABOUT", "SERVICES", "CONTACT", "hello@vespera84.example", "2816 Crestline Ave, Ironvale, 00000", "INSTAGRAM", "WEBSITE BY STUDIO H", "©2026 — ALL RIGHTS RESERVED", giant wordmark "Vespera 84".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS site builder): kuning hero; krem (halaman 404); hitam; putih. Token hex tidak diekstrak spesifik (CSS 237.682 byte, warna tersebar di utility).
- Font (terminal): Wide Display (stand-in), "Swiss Grotesk (stand-in)", "Hand Script (stand-in)" (script), neo-grotesque sans/Helvetica/Ubuntu/Segoe UI/Verdana fallback.
- Ukuran teks (terminal): 14px, 18px, 12px, 24px, 38px, 32px, 10px, 15px, 40px, 17px, 1.25rem, 1rem. Breakpoint site builder: max-width 991/767/479; min-width 768/1440/1920. Radius: .15rem, 3px, 50%, 100%. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): cubic-bezier(0.625, 0.05, 0, 1) (24×); --animation-secondary cubic-bezier(0.31,0.75,0.22,1); cubic-bezier(0.83, 0, 0.17, 1) (1×); cubic-bezier(0.16, 1, 0.3, 1) (1×); ease (1×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Vespera 84 THAT MAKE YOUR BUSINESS IMPOSSIBLE TO IGNORE."; subheading "Vespera 84 IS A MURAL AGENCY BASED IN HARLOW BEND, CAROLLA"; tombol "GET A QUOTE", "VIEW OUR WORK", "Open Showreel"; kotak showreel "SHOWREEL" / "COMING SOON" (panel berlabel — bukan video). Panel mural hero (panel berlabel: "Colourful sushi-shop mural with a geisha, a creature, and a Harlow Bend skyline" — lambat termuat).
2. Marquee bands (berulang): "HARLOW BEND, CAROLLA", "LET'S MAKE SOMETHING BIG", "GET STARTED TODAY".
3. Logo strip (berputar): kunjungan pertama "Kitchen Truant", "Nord Trattoria", "Crumb Cake Works", "Axon Row"; setelah reload "Ghiraldo Chocolate", "Livewire Stages", "Back Acre", "HMU".
4. Our work (H2 "Our work"): 9 proyek — "Livewire Stages", "Girl with the Silver Ribbon", "Axon Row", "Kitchen Truant", "Blackwing", "Taco Mesa", "Harlow Medical", "Shaded Glen", "Chowville"; kategori "Vespera 84", "STREET ART", "SIGNAGE"; tombol "VIEW ALL WORK".
5. The art your space deserves (H2 "The art your space deserves").
6. Services (H2 "Services"): "01 Vespera 84", "02 SIGNS", "03 GHOST SIGNS" (masing-masing ringkasan layanan); "LEARN ABOUT OUR SERVICES".
7. Why work with us (H2 "Why work with us"): "Design expertise", "In-house team, in-house quality", "A one-stop shop", "We make it easy".
8. Testimonials (H2 "Testimonials"): 3 kartu — "Olive (Harper) Jensen", "Harlow Bend Tattoo Company", "Thornley Ratcliffe" — nama saja + panel "quote text not verified". Kartu review "Map Reviews" 5/5 (teks tidak dikutip).
9. FAQ (H2 "Frequently asked questions"): 10 pertanyaan (lihat §7; jawaban diringkas, bukan dikutip).
10. Final CTA: "LET'S MAKE A MURAL", "LET'S WORK TOGETHER", "GET IN TOUCH", "LET'S CHAT".
11. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun. FAQ menyebut deposit 50% dengan pelunasan saat selesai; huruf terkecil 1.5" — bukan harga tetap.
- Stats (/about): "90+" / "PROJECTS COMPLETED"; "100%" / "IN-HOUSE, ALWAYS"; "25+" / "YEARS OF PAINTING"; "EST. 1997", "HARLOW BEND, CA".

## 7. DETAIL HOMEPAGE
- H1: "Vespera 84 THAT MAKE YOUR BUSINESS IMPOSSIBLE TO IGNORE." (1 H1 di build; 6 H1 proyek tambahan ada di HTML mentah — dicatat di §12, tidak dibangun sebagai H1).
- H2: "Our work"; "The art your space deserves"; "Services"; "Testimonials"; "Why work with us"; "Frequently asked questions".
- FAQ (10 pertanyaan — jawaban diringkas): "What's the process like from start to finish?"; "How long does a mural take?"; "How much does a mural cost?"; "What if I don't know what I want?"; "Can you work with our branding?"; "How do you handle permits or permissions?"; "Will a mural damage my wall?"; "How long will my mural last?"; "What's the smallest lettering you can paint?"; "What's the largest mural you've ever painted?" Ringkasan jawaban: proses dimulai dengan discovery call, lalu desain, persiapan permukaan dan pengecatan, dengan final walkthrough; waktu dan biaya bervariasi menurut ukuran dan kompleksitas; deposit 50% disebut, pelunasan saat selesai; huruf terkecil yang disebut 1.5" tall. TIDAK ADA harga tetap di jawaban yang terlihat.
- Loading: load pertama — screenshot pertama hampir seluruhnya gelap, lalu hero kuning render tetapi mural hero besar pending (1.840 × 1.035) dan area di bawah H1 blank kuning polos, hanya kotak showreel terlihat. Setelah reload dan scroll ke atas, mural hero termuat penuh (mural sushi-shop warna-warni dengan geisha, makhluk, dan skyline Harlow Bend). Gambar kecil header/chat berulang pending (27 × 31), meski foto avatar kecil akhirnya terlihat di samping "CHAT WITH US". Di work grid, image checker melaporkan 16 lalu 22 unavailable, dan di baris testimoni 3 unavailable (545 × 682) — tetapi screenshot di posisi yang sama menunjukkan foto work dan testimoni ter-render jelas; flag itu checker-reported dan transient, BUKAN gambar kosong yang terlihat. Ikon bintang kecil di area CTA/footer dilaporkan pending dan tampak sebagai kotak kosong kecil.
- Animasi/gerakan: marquee bands berulang; logo strip berputar (logo berbeda antar kunjungan). TIDAK ADA autoplay video yang teramati.
- Reload: satu reload dilakukan; posisi scroll kembali ke footer; scroll ke atas diperlukan untuk kembali ke atas; hero mural termuat penuh setelah reload.
- Cookie banner: TIDAK ADA di halaman mana pun — tidak ada teks atau tombol banner.
- Video/iframe: TIDAK ADA video atau iframe yang teramati; showreel tidak dibuka. 1 &lt;video&gt; (video host mp4 autoplay) + 1 &lt;iframe&gt; (src kosong, video host lightbox) di HTML mentah — tidak dibangun sebagai video; dicatat di §12. Elemen preloader (.preloader_wrap) ada di HTML mentah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Marquee bands | marquee bands berulang (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Logo carousel rotating | logo strip berbeda antar kunjungan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Hero mural slow load | hero mural pending 1840×1035, area kuning polos, termuat penuh setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | First load dark / preloader | screenshot pertama hampir seluruhnya gelap (terverifikasi observasi); preloader_wrap ada di HTML mentah | tidak tercatat | terverifikasi |
| 5 | Spin (CSS) | animation spin .8s linear infinite ada di CSS (lightbox spinner) | linear | terverifikasi |
| 6 | SpriteFrames (CSS) | animation spriteFrames 0.5s steps(4, end) infinite ada di CSS | tidak tercatat | terverifikasi |
| 7 | Wiggle (CSS) | animation wiggle 0.23s steps(2, end) infinite ada di CSS | tidak tercatat | terverifikasi |
| 8 | Transitions (CSS) | transition transform 0.75s/0.6s/0.5s cubic-bezier(0.625,0.05,0,1) ada di CSS; --duration-fast 0.45s | cubic-bezier(0.625,0.05,0,1) | terverifikasi |
| 9 | Video/iframe di HTML mentah | 1 <video> (video host mp4 autoplay) + 1 <iframe> (src kosong, video host lightbox) di HTML mentah; tidak teramati di browser; showreel "COMING SOON" | tidak tercatat | terverifikasi |
| 10 | Header/chat image + CTA star pending | gambar chat 27×31 pending berulang; ikon bintang CTA pending, kotak kosong kecil (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "GET A QUOTE", "VIEW OUR WORK", "Open Showreel", "VIEW ALL WORK", "LEARN ABOUT OUR SERVICES", "BOOK A DISCOVERY CALL" (statis).
- FAQ: pertanyaan sebagai daftar (jawaban ringkas, statis).
- Marquee bands dan logo strip: teks statis berulang + panel catatan rotasi (tanpa animasi berdurasi — durasi tidak tercatat).
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404. Title "Not Found". H1 "Page Not Found"; tanpa H2. Teks: "The page you are looking for doesn't exist or has been moved". Halaman krem polos dengan ikon file/tanda seru hitam (panel berlabel), tanpa header, footer, navigasi, harga, cookie banner, video, atau iframe.
- /about — live. Title "About | Vespera 84". TANPA H1. Display text besar "NEVER GO EXTINCT", dengan "ABOUT US" script kuning di atasnya. H2: "WHERE WE STARTED AND OUR STORY"; "OUR TEAM"; "ANDRE TYNDALL"; "SHAY B"; "LET'S PAINT SOMETHING UNFORGETTABLE". Stats: "90+" / "PROJECTS COMPLETED"; "100%" / "IN-HOUSE, ALWAYS"; "25+" / "YEARS OF PAINTING"; "EST. 1997", "HARLOW BEND, CA". Story diringkas: agency dimulai dengan founder, lalu anggota tim bergabung, tim kecil in-house. Role tim: "OWNER / ARTIST" dan "ARTIST". Gambar mural floral di bawah heading dilaporkan pending (603 × 482) di awal, tetapi sebagian terlihat di screenshot. TIDAK ADA harga, cookie banner, video/iframe di atas halaman.
- /blog — 404, template sama dengan /pricing.
- /contact — live. Title "We're still here painting...". H1 "Get in touch"; tanpa H2 di atas. Tombol/link: "BOOK A CALL WITH US", "hello@vespera84.example", "2816 CRESTLINE AVE, IRONVALE, 00000", "INSTAGRAM". TIDAK ADA form kontak terlihat di atas halaman. 4 decoded, 0 pending, 0 unavailable di atas. TIDAK ADA harga, cookie banner, video/iframe di atas.
- /careers — 404, template sama dengan /pricing dan /blog.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /contact live; /pricing, /blog, /careers 404 template yang sama; tanpa redirect.

## 12. YANG BELUM PASTI
- 7 &lt;h1&gt; di HTML mentah (hero + 6 judul proyek: "Livewire Stages: The Magic City", "Girl with the Silver Ribbon", "Axon Row", "Kitchen Truant", "South Easterly", "Hilltop Hall") — browser hanya mengekspos H1 hero; build mengikuti observasi browser (1 H1 di homepage).
- 1 &lt;video&gt; (video host mp4 autoplay) + 1 &lt;iframe&gt; (src kosong, video host lightbox) di HTML mentah — tidak teramati di browser; showreel "COMING SOON" dibangun sebagai panel berlabel, bukan video.
- Flag unavailable di work grid (16 lalu 22) dan baris testimoni (3) adalah checker-reported transient — screenshot menunjukkan foto ter-render jelas; tidak dibangun sebagai gambar kosong.
- 82 &lt;img&gt; di HTML mentah; 4 "loader" (preloader_wrap + onErrorLoader); 0 "cookie"; 0 "USD".
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 10.
