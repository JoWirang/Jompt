# PROMPT FINAL — Velora 91 (#742, Lapa, batch 149)

Replika 1:1 situs Velora 91 (https://velora91.example) — homepage 6 seksi + panel waitlist melayang + 4 sub-halaman 404 Framer identik + /careers (redirect ke situs jobs Ashby). Tulis SEMUA copy dari spesifikasi `spesifikasi-cowboy-space.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (sticky): "Velora 91 CORP. ✦" di kiri atas; nav "NEWS", "STORE", "CAREERS" di kanan atas.
- Hero (latar gelap): label "A NEW FRONTIER IN SPACE"; H1 tiga baris "POWERING" / "HUMANITY FROM THE" / "HIGH FRONTIER"; teks hero sesuai ringkasan spesifikasi §5; tombol "WATCH THE FILM", "MEET BIG IRON"; foto still horizon Bumi sebagai panel berlabel + panel catatan bahwa film TIDAK dibangun sebagai video.
- "01 — STAMPEDE" — "Stampede is our planned fleet of orbital data centers. Big Iron is its 1-megawatt satellite platform, designed with four solar wings, a laser link, an AI supercomputer and radiators." Link: "LEARN MORE".
- "Big Iron" / "Built for Orbit" — "Big Iron brings solar power, computing and laser connectivity together in orbit." / "Big Iron is designed to carry its data center into orbit. There, the outer shell will open into radiators and solar wings" / "Big Iron is designed to stand 90 meters tall, with nine Clydesdale engines on the booster and one on the upper stage." Sub-heading: "Stowed Solar Wings", "Solar Wings", "Laser Links", "Big Radiators", "AI Supercomputers".
- "02 — TRAILHEAD" / "Trailhead" / "America's Launch Site for the High Frontier" — "Trailhead is our future launch facility in Refugio County, Texas, where rockets and satellites will be built and launched." / "Our team will build America's next great spaceport, starting with the first launch targeted for 2028." Label: "OUR FIRST LAUNCH, TARGETED FOR 2028".
- "03 — OUR TEAM" — "Our team brings together engineers, operators and dreamers from across the aerospace and computing industries, united by one mission: to build humanity's power grid in space." / "The Velora 91 way means moving fast, owning the outcome and building something that lasts." Link: "SEE OPEN ROLES".
- "04 — BIG IRON EXPRESS" / "Built for Builders" / "Built to ship fast. Priced to scale." — "Big Iron Express is a 4U AI supercomputer built for research, hobbyists and makers. Starting at $3,499." / "The first production run is limited to 100 units, and founding members will get first access to the final production model." / "Become a founding member today and help shape the future of AI in orbit." Tombol: "GO TO SHOP", "BECOME A FOUNDING MEMBER", "JOIN THE WAITLIST".
- Panel melayang (fixed kanan bawah): "INTRODUCING BIG IRON EXPRESS" — "The future of AI computing, delivered to your desk. Join the waitlist for the 4U AI supercomputer built for researchers, hobbyists, and makers." Field email "Your email", tombol "Submit" + panel catatan bahwa panel ini tidak terlihat di screenshot footer terakhir.
- Footer: wordmark besar "Velora 91 CORP."; "The High Frontier, Within Reach"; "Subscribe to our newsletter for the latest updates from Velora 91."; form newsletter; "NEWS", "STORE", "CAREERS", "Privacy Policy", "Terms of Service"; "© 2026 Velora 91 Corporation. All rights reserved."; panel catatan disclaimer forward-looking-statements (ringkasan).

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html: SEMUA 404 Framer identik. H1: "Page Not Found". H2: "This page could not be found." Link: "Return to the homepage" (ke index.html). TIDAK ADA header, nav, footer, atau harga.
- careers.html: halaman jobs Ashby (tujuan redirect). Judul: "Velora 91 Corp. Jobs". TIDAK ADA H1. "Open Positions (66)", filter (Department, Employment Type, Location, Location Type), tombol "Reset filters" (disabled), "No filters applied". H2 departemen + 6 judul pekerjaan Avionics pertama + jumlah departemen/lokasi sesuai spesifikasi §9. Footer: "Learn more about Ashby", "Powered by" Ashby, "Privacy Policy", "Security", "Vulnerability Disclosure".

## ATURAN
- 0 video, 0 gambar, 0 inline script. 2 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN mengarang testimoni atau teks apa pun. Panel catatan bila perlu.
- Harga "Starting at $3,499" ditulis apa adanya ("$" saja, tanpa kode mata uang).
- Form waitlist/newsletter presentasional saja (tidak ada pengiriman).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat (tidak ada @velora91 di CSS; tidak ada transition inline) | tidak tercatat | BELUM terverifikasi |
| 2 | Video hero ("WATCH THE FILM") | 2 <video> di HTML mentah (loop, muted, playsinline, preload none); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Header/nav (sticky) | tidak tercatat (nav "NEWS"/"STORE"/"CAREERS" tetap terlihat saat scroll, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Panel melayang waitlist | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 6 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 7 | Section Big Iron / scroll | tidak tercatat (tidak ada @velora91 di CSS) | tidak tercatat | BELUM terverifikasi |
| 8 | Tombol/hover | tidak ada aturan transition di CSS/HTML mentah | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora91.example — dicek terminal 28 Nov 2026, homepage 395.909 byte, CSS 10 style block inline, total 159.145 karakter (Framer, tanpa file CSS eksternal).
- Font: "Panell Bold" + "Panell Condensed Bold" + "Panell Condensed SemiBold Italic" + "Panell Wide Bold" + "Panell Wide-TRIAL Bold" + "Inter".
- Warna token: #f9f7f3 (latar), #1f1509 (teks), #f47d49 (oranye aksen), #dbd4cd (garis), #c14f09, #222b1a, #6b391a, #9c9791, #ebe6e0, #76716a.
- Durasi & easing: TIDAK ADA @velora91; TIDAK ADA animation shorthand; TIDAK ADA duration class; TIDAK ADA aturan transition di CSS maupun inline style; satu-satunya "ease" di CSS (1×). Semua durasi/easing §8A "tidak tercatat" kecuali temuan terminal yang dicatat.
- Breakpoint: min-width 1200px (desktop), 810–1199.98px, max-width 809.98px, max-width 700px. Radius tersering: 8px, 5px, 50%. Ukuran teks tersering: 16px, 17px, 15px, 40px, 28px, 32px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: 6 tag (duplikat responsif): "Powering" 175.10px / 36px; "Humanity From The" 71.60px / "Humanity From" 36px; "High Frontier" 169.54px / "the High Frontier" 36px. Observasi browser: 3 baris H1.
- 2 elemen <video> di HTML mentah (film yang sama, 1080pfullcut.mp4, 2×; loop, preload none, muted, playsinline, poster) TIDAK dibangun sebagai video — hero tampil sebagai foto still di browser.
- 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "Earth's energy grid can't run at the pace of AI. We are building a space-based power grid with solar-powered GPU data centers in Low Earth Orbit."
- Folder /tmp/cowboy-space-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
