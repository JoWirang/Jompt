# SPESIFIKASI REPLIKA — Kestrel Works 41 (#757, Lapa, batch 152)

## 1. IDENTITAS
- Situs: Kestrel Works 41 — https://kestrelworks41.example
- Nomor: #757 (fase 2 Lapa)
- Folder: `lapa/Kestrel Works 41/`
- Judul tab homepage: "Kestrel Works 41 | Robotics for beauty"
- Meta description (terminal): "At Kestrel Works 41 we're using precision robotics and computer vision technology to build beauty automation. Subscribe for updates and early access."

## 2. RINGKASAN
Kestrel Works 41 adalah robotika untuk kecantikan: makeup otomatis dengan robotika presisi dan computer vision. Homepage: hero dengan H1 "Looks you'll love. Effortlessly applied.", kartu fitur, section "Look your best every day", "Automate your daily application", "Frontier technology for your daily life", "How it works", "The perfect look, every single time", "Your favourites, flawlessly replicated", "A vision for beauty that works as hard as you do", pemilih look, "Beauty beyond the mirror", "Precision, designed with you in mind", "See it in action", area press, "Kestrel Works 41 in action", "Let's stay in touch", footer "Kestrel Works 41". /pricing, /about, /blog, /contact semuanya 404; /careers halaman nyata dengan 4 role di Oakland, CA. TIDAK ADA harga, cookie dialog, loader, atau video yang terlihat di browser.

## 3. STRUKTUR NAVIGASI
- Header homepage: logo "Kestrel Works 41" di kiri atas; nav hanya "Careers"; tombol "Get in touch" (pill hitam, kanan atas). Header TIDAK sticky/fixed: terlihat di atas saat load awal, tidak ada di screenshot mana pun setelah scroll ke bawah.
- 404: header "Careers" + "Get in touch" saja; footer seperti homepage.
- /careers: header "Careers" + "Get in touch"; footer seperti homepage.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #fbf9fb (latar), #ece9f6 (panel), #f3f3f3, #fafafa, #2e2f53 (teks gelap), #3898ec (link), #5d6c7b (teks sekunder), #c8c8c8 (border).
- Font (terminal): "Certeau Pro", "Ppeditorialold" (editorial), "Roboto Flex", "Geist Mono".
- H1 di HTML mentah: class .h1, letter-spacing -.135rem; font-size tidak dinyatakan eksplisit di class .h1 (aturan h1 default Webflow 38px ada di CSS).
- Breakpoint (terminal): max-width 479px, 767px, 991px; min-width 768px. Container .w-container max-width 940px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Looks you'll love. Effortlessly applied." Sub-heading: "Precision robotics. Beautifully consistent results." Field "Email address" + tombol "Subscribe", "Unsubscribe anytime. Privacy policy" di bawahnya. Hero image: wanita dengan mata tertutup, wajah disinari cahaya berwarna (panel berlabel).
2. Kartu fitur (H3): "Full-stack innovation" — "Custom hardware + AI-powered software"; "Daily ritual reimagined" — "Save time, unlock pro-level results"; "Merging beauty + tech" — "Premium industrial design meets personalization"; "Safe & effortless" — "Designed for the face, built with care".
3. "Look your best every day" (H3) — "The daily ritual of applying makeup has remained a manual process for centuries, until now".
4. "Automate your daily application" (H3) — "As AI moves from pixels to atoms, a new era of consumer robotics is beginning".
5. "Frontier technology for your daily life" (H3) — "We are creating a beauty filter and self-expression engine for the real world".
6. "How it works" (H3) — "Kestrel Works 41 is an intelligent, personalized makeup experience".
7. "The perfect look, every single time" (H2) — empat item bernomor (H3): "01" "Flawless by design"; "02" "Perfect for everyday"; "03" "Personalised for you"; "04" "Made for on-the-go".
8. "Your favourites, flawlessly replicated" (H2) — "Save your looks" dan "Recall your saved looks, instantly"; teks tentang mereplikasi look "from a photo" dan "Our AI finds the exact shades".
9. "A vision for beauty that works as hard as you do" (H2) — "You don't need to be a professional makeup artist to look like one". Panel video berlabel di section ini (lihat §12).
10. "A look for every face, every day." (H2) — pemilih look: "Natural", "Glam", "Evening", "Bold", "Dewy", "Romantic", "Classic", "Soft", "Fresh", "Night Out", "Elegant", "Radiant".
11. "Beauty beyond the mirror" (H2) — "Kestrel Works 41 is the first step toward a world where beauty is effortless and inclusive"; "More than a product, it's a movement" ("Join the movement" / "Get the latest updates").
12. "Precision, designed with you in mind" (H2) — label "The applicator" dan "The Kestrel Works 41 app"; langkah "Scan your face" / "Choose your look" / "Apply with ease".
13. "See it in action" (H2) — tombol/link "Book a demo", "See it in action", "Watch the film", "Discover the technology".
14. "We believe in the power of everyday beauty" (H2) — area press/testimoni yang menyebut nama: "Vanity Fair", "Vogue", "The Cut", "Women's Wear Daily", "Dazed" (nama saja; teks quote tidak tercatat).
15. "A look for every face, every day." (H2, kemunculan kedua) / "Kestrel Works 41 is an intelligent, personalized makeup experience" (H2) / "Kestrel Works 41 in action" — "Each look is calibrated to your unique facial geometry, skin tone, and vibe using cutting-edge computer vision and precision robotics" (H2).
16. "Want to follow our journey?" (H3) / "Let's stay in touch" (H2) — "Subscribe" / "Unsubscribe anytime. Privacy policy".
- Footer: kata besar "Kestrel Works 41" (H2), "Interested in working with us?", "hello@kestrelworks41.example", "Kestrel Works 41 Robots, Inc. ⓒ 2026", "Privacy" / "Terms" / "Cookie Preferences".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage maupun di atas sub-page. Tidak ada angka harga dan tidak ada mata uang.

## 7. DETAIL HOMEPAGE
- Cookie dialog: TIDAK ADA di homepage maupun sub-page. Satu-satunya teks terkait cookie adalah link/footer "Cookie Preferences".
- Loader: TIDAK ADA.
- Video: TIDAK ADA yang terlihat / tidak bermain. "See it in action" dan "Watch the film" adalah tombol/link di data halaman; tidak diklik, jadi tidak ada video yang dimulai atau dicek. 1 elemen <video> ada di HTML mentah (lihat §12) — TIDAK dibangun sebagai video.
- Loading: selama scroll, beberapa section tampil sebagai area putih besar di screenshot, gambar dilaporkan pending lalu tampil (decoded) di view berikutnya. Dibangun sebagai teks/panel biasa; tidak ada gambar rusak yang dibangun. Logo sempat pending di screenshot awal lalu tampil.
- Reload: URL dan judul tidak berubah; konten sama.
- Footer: elemen kecil "Verifying…" dengan link "Cloudflare" / "Privacy" / "Terms" muncul di data halaman di footer dalam satu view scroll; tidak ada interstitial pemblokir, challenge, atau pesan yang terlihat di screenshot mana pun — tidak dibangun (lihat §12).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (.h1) | tidak ada aturan transition/animation pada .h1 di CSS | tidak tercatat | terverifikasi |
| 2 | Transisi umum (all) | all .3s | tidak tercatat | tidak terverifikasi |
| 3 | Tinggi elemen (height) | .5s | cubic-bezier(.075, .82, .165, 1) | tidak terverifikasi |
| 4 | Transform | .2s | linear | tidak terverifikasi |
| 5 | Spinner (spin) | .8s linear infinite | linear | tidak terverifikasi |
| 6 | Loading Splide (splide-loading) | 1s linear infinite | linear | tidak terverifikasi |
| 7 | Video (vision block) | 1 <video> di HTML mentah (muted, autoplay, loop, preload metadata); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Header (tidak sticky) | tidak tercatat (header tidak sticky, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending (logo, section) | gambar pending teramati di browser (logo dan section images; tampil kemudian) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Form subscribe (hero + penutup): field email + tombol "Subscribe"; form tidak disubmit di replika (presentasional saja).
- Tombol "Get in touch": pill hitam di header, ke contact.html (404 di situs asli).
- Pemilih look: 12 pilihan ("Natural" … "Radiant") sebagai daftar presentasional.
- Tombol "Book a demo" / "See it in action" dan link "Watch the film" / "Discover the technology": presentasional (tidak diklik saat observasi).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact — SEMUANYA 404 identik, tanpa redirect. Judul tab: "Not Found". H1: "404". Teks persis: "This is not the page you are looking for". Link: "return home" (ke index.html). Header "Careers" + "Get in touch". Footer seperti homepage. TIDAK ADA harga.
- /careers — halaman nyata. Judul tab: "Careers". H1: "Join us in building a machine that feels magical". Intro: "Based in Oakland, CA" dan "We're building a beauty device that unlocks the magic of makeup for everyone." Role (semua "Oakland, CA • In office", masing-masing tombol "View open role"): "Head of Engineering", "Mechanical Engineer (Contract)", "Mechanical Engineer", "Robotics Systems Engineer". TIDAK ADA H2 di atas; role adalah H3. TIDAK ADA harga, cookie dialog, loader, atau video.

## 10. FOOTER
- Lihat §5. Kata besar "Kestrel Works 41" (H2); "Interested in working with us?"; "hello@kestrelworks41.example"; "Kestrel Works 41 Robots, Inc. ⓒ 2026"; "Privacy" / "Terms" / "Cookie Preferences".

## 11. ALUR PENGGUNA
- Hero → kartu fitur → Look your best → Automate → Frontier → How it works → The perfect look → Your favourites → A vision → look picker → Beauty beyond the mirror → Precision → See it in action → press → Kestrel Works 41 in action → Let's stay in touch → Footer.
- "Careers" → /careers. /pricing, /about, /blog, /contact → 404; "return home" kembali ke homepage.

## 12. YANG BELUM PASTI
- TIDAK ADA harga di mana pun — tidak ada mata uang yang ditampilkan; tidak ada literal mata uang untuk dicatat.
- 1 elemen <video> di HTML mentah (overlay-application-gradient.mp4; muted, playsinline, autoplay, loop, preload metadata, di vision-block) TIDAK terlihat sebagai video di observasi browser — browser tidak melihat video player atau pesan error. Video TIDAK dibangun sebagai video; dibangun sebagai panel berlabel di section "A vision for beauty that works as hard as you do" (penempatan blok vision di HTML mentah) dan temuan ini dicatat di sini menunggu verifikasi Moy.
- 2× "cookie" di HTML mentah; dialog cookie tidak pernah tampil di browser.
- Elemen "Verifying…" (Cloudflare) muncul di data halaman di footer dalam satu view scroll; tidak terlihat di screenshot mana pun — tidak dibangun.
- Heading "Look your best every day", "Automate your daily application", "Frontier technology for your daily life", "How it works", dan "Want to follow our journey?" TIDAK ada di daftar H2 laporan — dibangun sebagai H3 agar urutan H2 tetap persis seperti laporan (13 H2).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — 404 punya H1 "404").
- §8A counts: 10 baris (3V/0B/7X); sel Durasi/Easing terisi: 14.
