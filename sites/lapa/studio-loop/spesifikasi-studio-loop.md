# SPESIFIKASI REPLIKA — Axis Collective Prime (#764, Lapa, batch 153)

## 1. IDENTITAS
- Situs: Axis Collective Prime — https://axiscollectiveprime.example
- Nomor: #764 (fase 2 Lapa)
- Folder: `lapa/studio-loop/`
- Judul tab homepage: "Axis Collective Prime"

## 2. RINGKASAN
Axis Collective Prime adalah studio multi-craft Brasil (audiovisual, motion, social-first campaigns). Homepage: hero H1 "We" + "create with us" / "make it yours" (script oranye); services; work (10 proyek); who we are + stats; Axis Collective Prime Team; clients (14 brand); closing CTA + newsletter. Loader coklat gelap dengan wordmark oranye "Axis Collective Prime". TIDAK ADA harga. /pricing 404; /about tanpa H1 teridentifikasi; /blog, /contact, /careers live. TIDAK ADA cookie dialog (footer hanya link "Cookies").

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK): logo "Axis Collective Prime" lowercase kiri, nav "Work", "About", "Careers", "Blog", tombol "Start a Project".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #2c180f (cokelat gelap, 52×), #f5f3ee (krem), #fe3d06 (oranye), #f7f6f0, #c7c6ff.
- Font (terminal): neoFormaSans, neoFormaSerif, lateCinemaScript (script), neoFormaIcons.
- Ukuran teks tersering (terminal): 24px, 16px, 15px, 17px, 18px, 26px. Radius tersering: 8px, .25rem, 6px, 12px, 16px. Breakpoint: min-width 820px; Tailwind 40/48/64/80/96rem; 580px / 1024px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: eyebrow "[A multi-craft studio]"; H1 "We" + "create with us" / "make it yours" (script oranye); teks "The studio that creates impossible to ignore audiovisual and social campaigns."; tombol "START A PROJECT" / "SEE OUR WORK".
2. "Our Services" + 6 layanan.
3. "Our Work" + 10 proyek.
4. "Who we are" + "What we do" + stats.
5. "The Axis Collective Prime Team" — 7 anggota.
6. "Clients" / "Who trusts us" — 14 brand.
7. Closing CTA / newsletter — "Let's make something worth watching".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun. /pricing 404.
- Stats: "15+ Projects delivered", "8+ Brands served", "6 Years creating".

## 7. DETAIL HOMEPAGE
- H1: "We" (level 1). Baris pendamping: "create with us" dan "make it yours" (script oranye).
- H2 (persis, berurutan): "Our Services"; "Our Work"; "Who we are"; "What we do"; "The Axis Collective Prime Team"; "Clients"; "Who trusts us"; "Let's make something worth" (dengan "watching" di bawahnya, script oranye).
- Services: Strategy — "Positioning, messaging, and campaign thinking before anything gets made."; Branding — "Identity and visual language that stands out and stays consistent everywhere."; Social & Content — "Content and campaigns built for social feeds, from concept to post."; Audiovisual — "Film, motion and video made to be watched, shared, and remembered."; Design — "Design that connects visuals, words, and motion into one clear story."; Web — "Websites and digital experiences built to launch fast and grow with you."
- Work: "KIKO MILANO — Sicily Diaries" / "MASCARA"; "H2OH! KISS CAMPAIGN"; "ALEXA: 10 YEARS IN BRAZIL"; "THE CHALLENGE BEHIND THE LENS"; "JAZZ FESTIVAL"; "CHILDREN'S BOOK DAY CAMPAIGN"; "SUMMER 2026"; "ROCK IN RIO"; "CASA DE VERÃO"; "KIKO MILANO".
- Team: Camila — Founder & CEO; Renata — Creative Director; Caio — Designer; Pedro — Motion Designer; Rafael — Video Editor; Maria — Social Media; peran "Art Director".
- Clients: Amazon, KIKO MILANO, Havaianas, Rock in Rio, Warner Music, Zé Delivery, Spotify, Aperol, Campari Group, Itaú, Nubank, Claro, Seara, Netflix.
- Closing: "Let's make something worth watching"; link "Your next project starts looping here"; "Get the best of Axis Collective Prime delivered to your inbox weekly"; "Get first access to new work, studio stories, and blog posts." Field "Your email", tombol "Subscribe" dan "JOIN THE Axis Collective Prime".
- Cookie dialog: TIDAK ADA (footer hanya link "Cookies").
- Loader: terlihat. Saat reload, loader full-screen coklat gelap menampilkan wordmark oranye "Axis Collective Prime" besar, lalu hilang dan konten muncul. Saat load pertama viewport juga coklat gelap solid sebelum konten muncul; TIDAK ADA teks loader selain "Axis Collective Prime".
- Video: TIDAK ADA video yang terlihat/diputar; TIDAK ADA elemen video, kontrol play, atau pesan error. Hero gelap karena gambar pending, BUKAN video. 3 elemen &lt;video&gt; ada di HTML mentah (CTA stopmotion; 2 tersembunyi 0-size, 1 notebook.webm) — TIDAK dibangun sebagai video, dicatat di §12.
- Gambar: 5 gambar hero pending/not decoded saat load pertama dan selama scroll (lalu 2, lalu 4 ter-decode); di /about 2 gambar pending; di /blog 5 gambar pending, artikel tampil sebagai placeholder abu-abu. TIDAK ADA pesan error gambar.
- Footer: "Axis Collective Prime"; "STORIES. SYSTEMS. INTERNET"; "[FROM BRASIL TO EVERYWHERE]"; "2026"; kontak "hello@axiscollectiveprime.example" dan "+55 11 91345-2833"; link "Privacy Policy", "Cookies"; nav "Work", "About", "Careers", "Blog".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Clients marquee | animation 46s linear infinite ClientsMarquee scroll ada di CSS | linear | terverifikasi |
| 4 | CTA stopmotion | animation 1s step-end infinite cta-stopmotion ada di CSS | step-end | terverifikasi |
| 5 | Grid col in/out | animation .6s cubic-bezier(.16,1,.3,1) both grid-col-in / .6s cubic-bezier(.7,0,.84,0) grid-col-out ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 6 | Divider drift | animation 5s linear infinite divider-drift ada di CSS | linear | terverifikasi |
| 7 | Tombol/hover | transition transform .25s cubic-bezier(.16,1,.3,1), color .2s ada di CSS; duration-150/200/300/500/700/1000 ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah; loader coklat gelap dengan wordmark "Axis Collective Prime" terlihat di browser, durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Video | 3 <video> di HTML mentah (CTA stopmotion; 2 tersembunyi 0-size, 1 notebook.webm) | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending | 5 gambar hero pending saat load pertama, ter-decode kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader: overlay coklat gelap + wordmark oranye "Axis Collective Prime" yang hilang setelah load (replika; durasi tidak diklaim).
- Clients marquee: strip brand berjalan dengan animation 46s linear infinite (nilai terukur CSS).
- Newsletter: field "Your email" + tombol "Subscribe" / "JOIN THE Axis Collective Prime" (tidak di-submit).
- Video: TIDAK dibangun (hanya dicatat).

## 9. SUBPAGE
- /pricing — 404. H1: "Page not found." Teks: "Whatever you were looking for isn’t here anymore, or never was." Tombol: "GO TO HOMEPAGE", "SEE OUR WORK". URL tetap; TIDAK ADA redirect, TIDAK ADA harga.
- /about — live, TANPA H1. Heading tampil: "who are" (dibangun sebagai H2), baris "a multi craft studio. one goal: be impossible to ignore." Di bawahnya "[ Who we are ]" dan "A multi-craft studio with one goal: being responsive to everyday creative needs. By merging audiovisual spheres in every delivery, we prove that creativity plus art are a powerful problem solver." + panel catatan bahwa TIDAK ADA H1 di halaman ini.
- /blog — live. H1: "Blog". Filter: "ALL POSTS", "MOTION", "PRESS", "OPINIONS". Section "Pinned" dan "Articles". Artikel pinned pertama: "THE Axis Collective Prime INSIDE STORY — A STUDY OF MOTION: Axis Collective Prime'S TAKE ON SOCIAL FIRST ANIMATION." Artikel lain: "MOTION — Why motion is our first language", "PRESS — Press release: Axis Collective Prime and spotify".
- /contact — live. H1: "Start project". Teks: "Let's talk about your next project — or just say hi." Juga: "Say hi!" / "Write to us or send us a message on WhatsApp.", "Email — hello@axiscollectiveprime.example", "WhatsApp — +55 11 91345-2833". Form: "Name", "Email", "What's the project about?", tombol "START THE Axis Collective Prime". TIDAK ADA yang diisi.
- /careers — live. H1: "Careers". Teks: "[ Who we are ]" + paragraf yang sama seperti /about. H2: "Apply" + form aplikasi (First name, Last name, Position, Location, Resume / CV (link), Date available, Email address, Portfolio or website, Other social links, specialist-area, team-size and role questions, Skill set, Software proficiency, tombol "APPLY"). TIDAK ADA lowongan yang tampil di atas.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → Services → Work → Who we are → Axis Collective Prime Team → Clients → Closing CTA → Footer.
- /pricing → 404; /about, /blog, /contact, /careers → halaman live.

## 12. YANG BELUM PASTI
- 3 elemen &lt;video&gt; di HTML mentah (CTA stopmotion; 2 tersembunyi 0-size dengan opacity 0, 1 notebook.webm) TIDAK terlihat sebagai video di browser; TIDAK dibangun sebagai video.
- 0 &lt;h1&gt; di HTML mentah — H1 "We" di-render JS; build mengikuti observasi browser (H1 "We").
- 0 "loader" di HTML mentah — loader di-render JS, terlihat di browser; durasi tidak tercatat.
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers — /about TANPA H1).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 14.
