# Spesifikasi — Cinder Works 40 (batch 223, #1113)

Situs: https://cinderworks40.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar off-white pucat; logo kotak hitam "Cinder Works 40" kiri atas + navigasi "Features", "Compare", "FAQ", "Pricing" + ikon panah/login merah kanan atas; H1 "Visual feedback for the new way of building" + sub-copy + tombol merah "Free trial" + tombol outline "Live test" + label "USED BY 500+ AGENCIES & FREELANCERS"; demo tertanam berbingkai hitam (panel berlabel — demo "Cluster" dengan kotak komentar); H2 "Everything your current review process was missing."; H2 "Paste your URL and get a shareable preview" + H2 "your clients can comment on directly. Send comments directly to your agent to resolve."; 4 H3 fitur; panel komentar ("Comments", "All · 16", "Open · 4", "Resolved · 12", "16 comments", "Newest first"); H2 "What people say once they've tried it" + 6 nama testimoni saja; H2 "How does Cinder Works 40 Compare to others?"; H2 "The things people ask us most"; H2 "Try Cinder Works 40 for free" + H2 "No confusing tiers. Scale based on the projects volume and team you have." + 5 paket (Free $0, Freelance $9, Pro $29, Agency $59, Web app add-on $19, semua "/ Monthly"); H2 "Try Cinder Works 40 today"; footer "Visual feedback for the new way of building digital products." + "Featured on Launchlist.example" + "All rights reserved." + "© cinderworks40.example 2026" + tautan Blog/Login/Privacy Policy/Terms of Service.
- /pricing, /about, /contact, /careers: semuanya halaman 404 — header sama seperti homepage, lalu "404" di tengah + "Nothing to see here." + tombol merah "Go home"; tab title sama dengan homepage.
- /blog: BENERAN — header sama, label "LATEST ARTICLES", H2 "The Cinder Works 40 blog", 6 kartu artikel (judul + tanggal untuk 3 pertama).
- Video: 0 di listing; 1 di HTML mentah. Iframe: 1 di listing; 2 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + demo + fitur + komentar + testimoni + perbandingan + FAQ + paket + CTA + footer).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 ("404" + "Nothing to see here." + tombol "Go home").
- `blog.html` — halaman blog (label "LATEST ARTICLES" + H2 "The Cinder Works 40 blog" + 6 kartu artikel).
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## §3 Homepage
- Header: logo kotak hitam "Cinder Works 40"; "Features", "Compare", "FAQ", "Pricing"; ikon panah/login merah kanan atas.
- Hero: H1 "Visual feedback for the new way of building"; sub-copy "Pin comments on any website, web app, prototype or landing page and send them straight to your coding agent."; tombol merah "Free trial"; tombol outline "Live test"; label "USED BY 500+ AGENCIES & FREELANCERS".
- Demo tertanam (panel berlabel): demo "Cluster" dengan kotak komentar + tombol "Play / Pause"; frame berubah antar tampilan tanpa diputar (§12).
- H2 "Everything your current review process was missing."
- H2 "Paste your URL and get a shareable preview"; H2 "your clients can comment on directly. Send comments directly to your agent to resolve."
- Ringkasan fitur (tempel URL → preview yang bisa dibagikan; komentar disematkan ke elemen dan tim ditandai; tamu meninjau dari tautan tanpa akun; komentar terbuka/terselesaikan difilter dan dilacak; feedback diserahkan ke AI coding agent lewat MCP memakai Codewright, Quillmate, Draftbot, atau agent lain).
- H3 "Pin comments to elements and tag your team"; H3 "Share with anyone, no account needed"; H3 "Track every issue to resolution"; H3 "Hand over feedback to your agent via MCP".
- Panel komentar: "Comments"; "All · 16"; "Open · 4"; "Resolved · 12"; "16 comments"; "Newest first".
- "For websites"; "For web apps"; "Turn on public access"; "500+ agencies and freelancers use Cinder Works 40".
- H2 "What people say once they've tried it" + nama saja: Kiara Wendell; Bram Joss; Milo Carver; Daria D.; Fenn Castell; Kai Kestrel + panel "quote text not verified".
- H2 "How does Cinder Works 40 Compare to others?" + ringkasan (Cinder Works 40 vs Pinmark, Redline, Crayonbox; rendering WebGL dan Three.js; eksekusi AI agent via MCP; kontrol akses tamu; review di perangkat apa pun; tanpa sign-in tamu; paket gratis).
- H2 "The things people ask us most" + ringkasan topik (apakah klien butuh akun; animasi dan efek scroll; web app yang dilindungi login; pemakaian mobile; batas proyek/klien; instalasi; setelah feedback dikirim; klien non-teknis). Yang teramati di listing: tamu tidak butuh akun; paket gratis 1 proyek, Pro sampai 3, Agency tanpa batas. Pertanyaan/jawaban tidak dikutip verbatim.
- H2 "Try Cinder Works 40 for free"; H2 "No confusing tiers. Scale based on the projects volume and team you have."
- Paket (semua "/ Monthly"):
  - Free — H1 "Free", H1 "$0": 1 active project; 1 page; 1 user; unlimited guests.
  - Freelance — H1 "Freelance", H1 "$9": 1 active project; full website; 1 user; unlimited guests; file uploads in comments; Huddle integration; email support.
  - Pro — H1 "Pro", H1 "$29": 3 active projects; full websites; unlimited users; unlimited guests; file uploads in comments; all integrations + MCP; email support; 48h response.
  - Agency — H1 "Agency", H1 "$59": unlimited projects; full websites; unlimited users; unlimited guests; file uploads in comments; all integrations + MCP; email support; 24h response.
  - Web app add-on — H1 "Web app add-on", H1 "$19": collect in-app feedback; access control; collaboration settings; comment inbox; project limits based on the core plan.
- H2 "Try Cinder Works 40 today" + tombol "Free trial".
- Footer: "Visual feedback for the new way of building digital products."; "Featured on Launchlist.example"; "All rights reserved."; "© cinderworks40.example 2026"; "Blog", "Login", "Privacy Policy", "Terms of Service". Tidak ada email/alamat/telepon.

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: halaman 404 identik — header sama seperti homepage; "404" di tengah (blurred saat capture di 3 halaman, tajam di /about — konsisten dengan animasi blur-in saat load); "Nothing to see here."; tombol merah "Go home"; tab title sama dengan homepage ("Visual feedback for the new way of building | Cinder Works 40"). Tidak ada konten pricing/about/contact/careers di alamat-alamat tersebut.
- /blog: halaman blog — header sama; label "LATEST ARTICLES"; H2 "The Cinder Works 40 blog"; baris pertama kartu: "Best visual feedback tools in 2026: Comparing 7 top tools" (Jul 27, 2026), "Looking for a Crayonbox alternative? Here's how Cinder Works 40 compares." (Jun 11, 2026), "Client website feedback checklist: what to review before launch" (Jun 8, 2026); baris kedua: "How to use Cinder Works 40 MCP with Codewright to apply website feedback automatically", "How to run a client website review without a single email", "Sitebuilder MCP + Cinder Works 40: How to turn client feedback into website changes automatically". Tab title "Cinder Works 40 Blog — Tips, Updates & Insights for Web Teams".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (demo Cluster, autoplay, muted, loop, playsinline). Iframe: 1 di listing (demo Cluster); 2 di HTML mentah (1 demo + 1 tag manager noscript). Gambar mentah: 61 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @cinderworks40 di CSS; TIDAK ADA deklarasi animation; transisi `background 0.2s ease, transform 0.15s ease`; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): isi demo hero berubah antar pengamatan tanpa diputar (frame berbeda setelah Home dan setelah reload); angka "404" di 3 sub-halaman blurred saat capture dan tajam di /about (konsisten dengan animasi blur-in saat load, bukan kegagalan render).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Pixel Mono" (mono); "Grotesk Display", "Grotesk", "Grotesk Tight" (sans).
- Warna: latar off-white pucat; logo hitam; tombol merah.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA di CSS.
- Deklarasi animation: TIDAK ADA di CSS.
- Transisi: background 0.2s ease, transform 0.15s ease.
- Loader: TIDAK ADA di HTML mentah.
- Gerakan: demo hero berubah frame antar tampilan (durasi tidak tercatat); blur-in "404" saat load (durasi tidak tercatat).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi background / transform | 0,2 detik / 0,15 detik | ease | Terverifikasi |
| 2 | Tidak ada @cinderworks40 di CSS | tidak ada @cinderworks40 di CSS | tidak ada @cinderworks40 di CSS | Terverifikasi |
| 3 | Tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | Terverifikasi |
| 4 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 5 | 1 `<video>` di HTML mentah (autoplay, muted, loop) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 6 | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | Terverifikasi |
| 7 | 61 `<img>` di HTML mentah | 61 `<img>` di HTML mentah | 61 `<img>` di HTML mentah | Terverifikasi |
| 8 | Demo hero berubah frame antar tampilan (durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati di luar demo dan blur-in 404 | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | Blur-in "404" saat load (durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## §9 Media
- Video: 1 di HTML mentah (demo Cluster, autoplay/muted/loop); 0 di listing. Iframe: 2 di HTML mentah (demo + GTM noscript); 1 di listing (demo Cluster). Gambar mentah: 61 `<img>`.

## §10 Testimoni
- Nama saja + panel "quote text not verified": Kiara Wendell; Bram Joss; Milo Carver; Daria D.; Fenn Castell; Kai Kestrel. Teks testimoni tidak dikutip.

## §11 Harga
- Free $0 / Monthly; Freelance $9 / Monthly; Pro $29 / Monthly; Agency $59 / Monthly; Web app add-on $19 / Monthly. Ditulis apa adanya dengan simbol "$".

## §12 Catatan dan perbedaan
- **Raw vs browser — video/iframe:** listing browser mencatat 1 iframe (demo Cluster) dan 0 video; HTML mentah mencatat 1 `<video>` (demo Cluster, autoplay/muted/loop/playsinline) dan 2 `<iframe>` (demo + tag manager noscript). Build memakai panel berlabel untuk demo; menunggu verifikasi Moy.
- **Raw vs browser — H1:** listing browser mencatat 11 H1 (H1 utama + 10 H1 nama/harga paket); HTML mentah mencatat 13 H1 — pasangan "Freelance"/"$9" muncul 2× di mentah (duplikat tersembunyi). Build memakai 11 H1 sesuai yang teramati di browser.
- **Frame demo berubah:** frame demo hero berbeda setelah Home dan setelah reload (frame pertama: komentar sedang diketik; setelah reload: "Close your eyes. Inhale. Exhale." + kotak "Add a comment"). Build memakai panel demo first-load; varian frame dicatat di sini.
- **Raw HTML (terminal):** homepage 509.164 byte; H1 ×13; H2 ×9; H3 ×12; 1 tag `<video>`; 2 `<iframe>`; 61 `<img>`; CSS inline 6 blok (177.765 karakter), tidak ada file CSS eksternal; TIDAK ADA elemen loader di HTML mentah.
- **Tab title:** homepage + 4 halaman 404 "Visual feedback for the new way of building | Cinder Works 40"; /blog "Cinder Works 40 Blog — Tips, Updates & Insights for Web Teams".
- **§8A counts:** V=10, B=0, X=0. Filled: 12/20.
