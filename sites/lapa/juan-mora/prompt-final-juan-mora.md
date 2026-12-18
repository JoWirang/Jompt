# PROMPT FINAL — Cinder Works Digital (#739, Lapa, batch 148)

Replika 1:1 situs Cinder Works Digital (https://cinderworksdigital.example) — homepage portofolio (6 seksi) + 5 sub-halaman 404 Apache identik. Tulis SEMUA copy dari spesifikasi `spesifikasi-juan-mora.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Loader: panel full-screen abu-abu "Cinder Works Digital • Cinder Works Digital" + progress bar peach (statis, tanpa klaim durasi).
- Header sticky: kiri "Cinder Works Digital • Cinder Works Digital"; tengah pill "About", mark logo kotak, "Work"; kanan "Email", "in", "x", "Be".
- Hero: nama besar "Cinder Works Digital" sebagai teks visual (BUKAN heading), dengan gambar kecil "DINO Runner" di antara "Cinder Works Digital" dan "Cinder Works Digital"; latar gradient peach/oranye. Kiri: H1 "Brand & Web Design Specialist". Kanan bawah: "Freelance Design Director". Di bawah nama: "Copy my Email". Panel catatan: saat kembali dari sub-page, latar hero yang sama tampil di atas foto pria berkacamata + headphone di laptop (panel catatan, bukan gambar).
- Intro: H1 "16 years making users click and scroll my designs". Teks: "Who is a little curious?", "click", "scroll", "Design Expert".
- Layanan: H1 "I help companies to succeed on projects like:"
  - "Websites & Landing pages" — "Creating high-end and beautiful websites built to perform and convert."
  - "Visual Branding" — "Helping brands find a distinctive visual language that truly stands out."
  - "Product Design Enhancement" — "Bringing fresh ideas to turn complex products into intuitive experiences with an elevated visual lay[out]" (kata terakhir terpotong di page text — tulis "lay[out]" apa adanya).
  - "Webflow & Framer" — "Building elegant and responsive projects featuring creative micro-interactions and seamless CMS hand[off]" (tulis "hand[off]" apa adanya).
  - "Curious?... Check out my" dan "Or keep scrolling".
- Work: label "Work". Kartu: "Google" — "Share your world as a Local Guide"; "Morable Design Studio" — "A studio for the new era of digital products". Kartu lain tidak dibangun (judul tidak terbaca penuh).
- "Good design takes time and working with me saves it": tiga baris H2 terpisah ("Good design" / "takes time" / "and working with me saves it"). Kalimat lanjutan tentang perusahaan yang bermitra TIDAK dikutip verbatim di laporan — dibangun sebagai panel catatan dengan kedua fragmen ("because of my perspective + sharp instincts" vs "for the perspective + sharp instincts"), bukan sebagai kalimat.
  - "I bring a premium and unique visual direction that makes your brand stand out."
  - "I care about the craft and detail in every pixel, bringing the highest quality to everything."
  - "I define scalable visual guidelines, systems and components that grow with your brand."
  - "I align your goals, your users and your business to design products that actually deliver."
  Link: "Learn more about me".
- CTA: H2 "Let’s build something people remember", "from global tech companies to growing startups.", H2 "Let's talk" dan H2 "hello@cinderworksdigital.example" (link).
- Footer: "Cinder Works Digital" / "Cinder Works Digital" besar sebagai dua baris H2; "Freelance Design Director 2026"; "Morable Design Studio [Coming Soon]"; "Website made using:" — "Figma", "Webflow", "GSAP", "AE/Lottie", "Lennis Scroll".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 Apache polos identik. Judul tab "404 Not Found". H1 "Not Found". Teks persis: "The requested URL was not found on this server."; "Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request." TIDAK ADA header, footer, navigasi, cookie dialog, harga, atau konten lain.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 7 elemen <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 untuk nama besar "Cinder Works Digital" (teks visual, bukan heading).
- JANGAN mengarang testimoni atau teks apa pun. TIDAK ADA cookie dialog. TIDAK ADA harga.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworksdigital.example — dicek terminal 28 Nov 2026, homepage 39.555 byte, CSS 2 file (juan-portfolio-2026.webflow.css 81.434 byte + webflow.css 38.924 byte), total 120.358 karakter.
- Font: 'Goga' (Goga, Arial, sans-serif).
- Warna token: --_color---bg-warm #faf6ef; --_color---bg-grey #f4f4f4; --_color---orange1 #ffbc95 (peach); --_color---orange2 #f99e76; --_color---blue #2e54fe; --_color---grey #96908c; --_color---bg-cold #e8e9ef.
- Durasi & easing: transition all .275s / .2s / .3s / .4s / .5s; transition all .3s cubic-bezier(.275, 2.254, .281, .996); transition all .3s cubic-bezier(.292, 1.932, .281, .996); transition all .4s/.5s cubic-bezier(.165, .84, .44, 1); transition background-color 100ms, color 100ms; animation spin 0.8s infinite linear (satu-satunya keyframe: spin).
- Layout & mobile: H1 .heading font-size 2rem (3.5vw / 4.1vw breakpoint); .click-scroll-text 7.82vw (10vw mobile), letter-spacing -.35vw, line-height 105%; .service-headline 8.5vw (10vw mobile), line-height 90%, letter-spacing -.4vw. Breakpoint max-width 767px / 991px / 479px; min-width 1920px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: 3× berteks ("Brand & Web Design Specialist" class "heading"; "16 years making users click and scroll my designs" class "click-scroll-text"; "I help companies to succeed on projects like:" class "service-headline"). TIDAK ADA H1 kosong di HTML mentah.
- 7 <video> di HTML mentah (6 autoplay loop muted playsInline poster juan-video-loading.jpg + 1 video-embed autoplay loop muted playsInline) — TIDAK dibangun sebagai video.
- 1 "loader" di HTML mentah (.container-loader, fixed, z-index 995). 0 "cookie" di HTML mentah.
- Meta description: "Design Director who helps companies succeed on projects like Websites & landing pages, Visual Branding, Product Design Enhancement, and Webflow & Framer Development."
- Catatan: CSS sempat diblokir Mod_Security ("Not Acceptable!") saat di-curl dengan UA pendek; berhasil diunduh dengan UA Chrome lengkap pada retry ke-1.
- Folder /tmp/juan-mora-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
