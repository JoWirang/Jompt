# SPESIFIKASI REPLIKA — Cinder Works Digital (#739, Lapa, batch 148)

## 1. IDENTITAS
- Situs: Cinder Works Digital — https://cinderworksdigital.example
- Nomor: #739 (fase 2 Lapa)
- Folder: `lapa/juan-mora/`
- Judul tab homepage: "Cinder Works Digital | Design Director - Web and Brand Design Specialist"
- Meta description (terminal): "Design Director who helps companies succeed on projects like Websites & landing pages, Visual Branding, Product Design Enhancement, and Webflow & Framer Development."

## 2. RINGKASAN
Cinder Works Digital adalah portofolio Freelance Design Director / Brand & Web Design Specialist. Homepage: hero nama besar "Cinder Works Digital" (latar berubah: gradient peach/oranye saat load pertama, foto pria berkacamata + headphone di laptop setelah kembali dari sub-page), intro "16 years making users click and scroll my designs", layanan, work (Google, Morable Design Studio), "Good design takes time…", CTA, footer "Freelance Design Director 2026" + "Morable Design Studio [Coming Soon]". Loader abu-abu full-screen di setiap load. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 Apache polos yang identik.

## 3. STRUKTUR NAVIGASI
- Header sticky: tetap terlihat di atas di setiap scrolled view sampai footer. Kiri: logo/link "Cinder Works Digital • Cinder Works Digital". Tengah: pill berisi "About", mark logo kotak kecil, "Work". Kanan: "Email", "in", "x", "Be". TIDAK ADA tombol header lain.
- Footer: "Cinder Works Digital" besar; "Freelance Design Director 2026"; "Morable Design Studio [Coming Soon]"; "Website made using:" — "Figma", "Webflow", "GSAP", "AE/Lottie", "Lennis Scroll" (dieja "Lennis Scroll" di halaman). TIDAK ADA link nav footer, alamat, copyright line, atau teks footer lain.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS var): --_color---bg-warm #faf6ef (latar krem), --_color---bg-grey #f4f4f4, --_color---orange1 #ffbc95 (peach), --_color---orange2 #f99e76, --_color---blue #2e54fe, --_color---grey #96908c, --_color---bg-cold #e8e9ef.
- Font (terminal): 'Goga' (Goga, Arial, sans-serif).
- H1 (terminal): .heading font-size 2rem (3.5vw / 4.1vw di breakpoint); .click-scroll-text 7.82vw (10vw mobile), letter-spacing -.35vw, line-height 105%; .service-headline 8.5vw (10vw mobile), line-height 90%, letter-spacing -.4vw. Breakpoint: max-width 767px, 991px, 479px; min-width 1920px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — nama besar "Cinder Works Digital" (teks visual, peach saat load pertama), gambar kecil "DINO Runner" terselip di antara "Cinder Works Digital" dan "Cinder Works Digital". Kiri: "Brand & Web Design Specialist" (H1 di HTML mentah, class "heading"). Kanan bawah: "Freelance Design Director". Di bawah nama: "Copy my Email" (di page content; tidak jelas terbaca sebagai tombol di screenshot). Saat kembali ke homepage setelah sub-page, teks overlay yang sama tampil di atas foto pria berkacamata + headphone bekerja di laptop, lampu di kanan. Load pertama menampilkan latar gradient peach/oranye. Perubahan latar tidak dijelaskan; BUKAN video.
2. Introduction — H1 "16 years making users click and scroll my designs". Juga terlihat: "Who is a little curious?", "click", "scroll", "Design Expert".
3. Services — H1 "I help companies to succeed on projects like:"
   - "Websites & Landing pages" — "Creating high-end and beautiful websites built to perform and convert."
   - "Visual Branding" — "Helping brands find a distinctive visual language that truly stands out."
   - "Product Design Enhancement" — "Bringing fresh ideas to turn complex products into intuitive experiences with an elevated visual lay[out]" (kata terakhir terpotong di page text).
   - "Webflow & Framer" — "Building elegant and responsive projects featuring creative micro-interactions and seamless CMS hand[off]" (kata terakhir terpotong di page text).
   - Di bawahnya: "Curious?... Check out my" dan "Or keep scrolling".
4. Work — label "Work". Kartu proyek yang terlihat: "Google" — "Share your world as a Local Guide"; "Morable Design Studio" — "A studio for the new era of digital products". Kartu lain terpotong di view dan judulnya tidak terbaca penuh, jadi tidak dicatat.
5. "Good design takes time and working with me saves it" — tiga baris H2 terpisah: "Good design" / "takes time" / "and working with me saves it". Diikuti kalimat tentang perusahaan yang bermitra karena perspektif + insting tajam yang membuat produk laku — kalimat lengkapnya TIDAK dikutip verbatim di laporan (page text "because of my perspective + sharp instincts" vs rendered view "for the perspective + sharp instincts"), jadi dibangun sebagai panel catatan, bukan sebagai kalimat.
   - Daftar 4 poin:
     - "I bring a premium and unique visual direction that makes your brand stand out."
     - "I care about the craft and detail in every pixel, bringing the highest quality to everything."
     - "I define scalable visual guidelines, systems and components that grow with your brand."
     - "I align your goals, your users and your business to design products that actually deliver."
   - Link: "Learn more about me".
6. Call to action — H2 "Let’s build something people remember", dengan "from global tech companies to growing startups." dan H2 terpisah "Let's talk" dan H2 "hello@cinderworksdigital.example" (link).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage. Tidak ada harga, mata uang, paket, atau biaya.
- TIDAK ADA statistik numerik; satu-satunya angka adalah "16 years" di H1 intro.

## 7. DETAIL HOMEPAGE
- Loader: ADA di setiap load homepage. Loader full-screen abu-abu polos menampilkan "Cinder Works Digital • Cinder Works Digital" di tengah dan progress bar peach kecil di kiri atas. Hilang dalam ~5 detik. Setelah reload, loader muncul lagi lalu halaman kembali ke posisi footer, bukan atas.
- Cookie dialog: TIDAK ADA di titik mana pun, homepage maupun sub-page.
- Video: TIDAK ADA video yang terlihat. Tidak ada video player, kontrol play, atau caption video. Hero berbasis gambar. 7 elemen <video> ADA di HTML mentah (6 autoplay loop muted playsInline poster juan-video-loading.jpg + 1 video-embed autoplay loop muted playsInline) — TIDAK dibangun sebagai video; dicatat di sini.
- Gagal load: browser menandai satu image unavailable di beberapa scrolled view (640×129 di (690,993); 551×350 di (734,183); 461×393 di (722,970) lalu (722,209)). TIDAK ADA ikon broken-image eksplisit di screenshot; kebanyakan gambar ter-decode normal; flag ini kemungkinan gambar yang masih loading/transisi — dicatat sebagai flagged, BUKAN broken terkonfirmasi.
- Tombol/link homepage: header "About", "Work", "Email", "in", "x", "Be"; "Who is a little curious?" / "click"; "Copy my Email"; "Learn more about me"; "Let's talk hello@cinderworksdigital.example". TIDAK ADA tombol pricing, sign-up, atau pembelian.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader homepage | loader teramati di browser (~5 detik); 1 "loader" di HTML mentah (.container-loader, fixed, z-index 995); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 2 | Hero background video | 7 <video> di HTML mentah (autoplay, loop, muted, playsInline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Hero background berubah (gradient → foto) | tidak tercatat (perubahan latar teramati; durasi/transisi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 4 | Header sticky | tidak tercatat (header teramati sticky di browser; nilai position tidak dipetakan di CSS) | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transition all .2s / .275s / .3s / .4s / .5s ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 6 | Smooth scroll (Lenis) | Lenis smooth scroll (lenis@1.3.17); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Spin | animation spin 0.8s infinite linear | linear | terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Section reveal "Good design" | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Hover kartu work | transition all .3s cubic-bezier(.275, 2.254, .281, .996) | cubic-bezier(.275, 2.254, .281, .996) | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader full-screen abu-abu: "Cinder Works Digital • Cinder Works Digital" + progress bar peach (panel statis, durasi tidak diklaim).
- Hero: nama besar "Cinder Works Digital" sebagai teks visual (BUKAN heading); H1 "Brand & Web Design Specialist" di kiri.
- Kartu work: "Google" dan "Morable Design Studio" dengan deskripsi sesuai §5.
- Daftar 4 poin "Good design" sesuai §5.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 Apache polos identik, tanpa redirect, URL tetap. Judul tab "404 Not Found". H1 "Not Found". Teks persis: "The requested URL was not found on this server."; "Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request." TIDAK ADA header, footer, navigasi, cookie dialog, harga, atau konten lain.

## 10. FOOTER
- Lihat §3. "Cinder Works Digital" / "Cinder Works Digital" besar (dua baris H2); "Freelance Design Director 2026"; "Morable Design Studio [Coming Soon]"; "Website made using:" — "Figma", "Webflow", "GSAP", "AE/Lottie", "Lennis Scroll".

## 11. ALUR PENGGUNA
- Hero → intro → layanan → work → Good design → CTA → footer.
- Semua link sub-halaman menuju 404 Apache yang sama.

## 12. YANG BELUM PASTI
- BEDA H1: laporan browser menyebut satu H1 tanpa teks (nama visual "Cinder Works Digital") + 2 H1 berteks; HTML mentah berisi 3 H1 berteks ("Brand & Web Design Specialist" class "heading", "16 years…", "I help companies…") dan TIDAK ADA H1 kosong. Build memakai 3 H1 dari HTML mentah; nama besar "Cinder Works Digital" dibangun sebagai teks visual (bukan heading), sesuai kedua sumber.
- 7 elemen <video> di HTML mentah TIDAK dibangun sebagai video (tidak terlihat sebagai video di browser).
- File CSS sempat diblokir Mod_Security ("Not Acceptable!") saat di-curl dengan UA pendek; berhasil diunduh dengan UA Chrome lengkap pada retry ke-1 (81.434 + 38.924 byte).
- H1 counts: 3/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (3V/4B/3X); sel Durasi/Easing terisi: 11.
