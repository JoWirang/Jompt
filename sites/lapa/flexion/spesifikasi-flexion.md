# SPESIFIKASI REPLIKA — Lumen Craft 55 (#715, Lapa, batch 143)

## 1. IDENTITAS
- Situs: Lumen Craft 55 — https://lumencraft55.example
- Nomor: #715 (fase 2 Lapa)
- Folder: `lapa/Lumen Craft 55/`
- Judul tab homepage: tidak tercatat.
- Meta description (terminal): "Lumen Craft 55 combines command, motion and control into one unified foundation model deployable at scale across all robot morphologies."

## 2. RINGKASAN
Lumen Craft 55 membangun foundation model general-purpose untuk robot humanoid ("the unified intelligence layer for the next generation of humanoid robots"). Homepage: hero gambar/video robot humanoid full-bleed, headline hero yang level heading-nya TIDAK terverifikasi, section /001 The Problem, /002 Lumen Craft 55's Model, morphologies, /003 Insights/News, /004 Open Roles, "Hear from our Founders", footer CTA. /pricing dan /blog 404 "Page Not Found"; /about H1 "Our Team"; /contact H1 "Get in touch" + form; /careers H1 "We're Building the Team".

## 3. STRUKTUR NAVIGASI
- Header (sticky/fixed secara visual; tetap terlihat di atas di setiap screenshot scroll homepage, dan sama di setiap sub-page): logo "Lumen Craft 55" kiri; link "Technology", "About", "Careers", "News", "Contact" dalam pil putih kanan.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline): #f3f2ef, #2f2625, #179aeb, #d38eec, #ff86c6, #ffc4bc, #ff793f, #cc6002, #f7f5f2, #061b12, #8c8c8c.
- Font (terminal): HeadGrotesk-Medium/Regular, WideSans-Medium, GridMono-Regular, UISans, PlainMono (file woff2 di cdn.example).
- Ukuran teks / radius / breakpoint: CSS utama inline di 6 blok <style> (144.773 karakter); breakpoint max-width 809.98px / 1199px / 1439px, min-width 810px / 1200px / 1440px. Ukuran teks dan radius: tidak tercatat secara terukur (builder JS-driven).

## 5. URUTAN SECTION HOMEPAGE
1. Hero (headline hero — teks biasa, level heading TIDAK terverifikasi; "Watch video"; "Discover the technology")
2. Intro (H2 "Lumen Craft 55 is building the unified intelligence layer for the next generation of humanoid robots")
3. /001 The Problem
4. /002 Lumen Craft 55's Model ("The brain behind every robot")
5. Morphologies ("Deployable on any morphology")
6. /003 Insights / News ("We're building robot AI for real-world impact"; 3 artikel)
7. /004 Open Roles ("Shape the future"; "Building the robots' brain")
8. "Hear from our Founders"
9. Footer CTA + footer

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun yang diamati.
- Statistik model di section model TIDAK dicatat (tidak bisa diverifikasi ulang angka persisnya) — JANGAN dibangun.

## 7. DETAIL HOMEPAGE
- Hero: area gambar/video robot humanoid full-bleed. Headline terbesar (TIDAK dibangun sebagai H1 — level heading tidak terverifikasi, tampil sebagai teks biasa): "One model deployable on any morphology capable of performing any task." Teks hero lain: "Watch video", link/tombol "Discover the technology".
- Intro: H2 "Lumen Craft 55 is building the unified intelligence layer for the next generation of humanoid robots". Paragraf diringkas (bukan disalin): software robot saat ini terfragmentasi; Lumen Craft 55 bertujuan menggantinya dengan satu foundation model general-purpose.
- /001 The Problem: teks terlihat "Current approaches do not scale", "Humanoid robots are fragmented by software", "One model. Every humanoid."
- /002 Lumen Craft 55's Model: H2 "The brain behind every robot". Link/tombol "Learn more" dan "Watch video". Headline: "Lumen Craft 55 builds a foundation model for general-purpose humanoid intelligence". Tab/label: "Lumen Craft 55's AI System", "World Model", "Human Data", "Generalist Policy", "RoboVerse".
- Morphologies: teks "Deployable on any morphology", "Morphologies", nama robot "Strider G1", "Strider H1", "Quarto GR-2", "Halvar G1", "Halvar G1 Pro", "Strider H1-2", "Axion A2", "Axion G1". H2 "Explore the technology behind Lumen Craft 55", link/tombol "Explore Technology".
- /003 Insights / News: H2 "We're building robot AI for real-world impact". 3 artikel: "The Generalist era is here" — "Aug 14, 2026"; "Training the Brain of a Robot" — "Aug 11, 2026"; "Deploying Generalist Models on Real Robots" — "Jul 31, 2026". Link "See all News".
- /004 Open Roles: label "Shape the future" dan "Building the robots' brain", teks awal "We're rewriting the rules of robotics. Join us to help build the intelligence powering the next generation of humanoids." Tabel pekerjaan kolom "Position", "Department", "Location"; peran termasuk AI Engineering dan Software Engineering di Zürich, Switzerland dan San Francisco, United States.
- "Hear from our Founders": H2 dengan teks persis itu di atas footer CTA. Nama founder TIDAK tercatat secara terbaca — JANGAN dibangun.
- Footer CTA dan footer: kata "Lumen Craft 55" dalam huruf besar, "Shape the Future" di atasnya. H2 "Whether you're interested in our product, partnerships, or joining our team, we'd love to hear from you." Link/tombol "Get in Touch". Kolom footer: "Explore" — "Technology", "About", "Careers", "News"; "Connect" — "LinkedIn", "X / Twitter", "Youtube"; "Contact" — "Reach out", "Talgasse 30 8099 Zurich, Switzerland", "1004 Example Avenue, San Francisco, CA, 94199, United States"; plus "Privacy Policy", "Imprint", "© 2025 Lumen Craft 55 Robotics AG".
- Reload: 1 reload dari footer; halaman reload di posisi footer, konten sama, tanpa loader dan tanpa cookie dialog.
- Animasi/video: hero area gambar/video robot full-bleed dan link "Watch video" tampil, tapi tidak ada kontrol play/pause yang terlihat dan gerakan tidak bisa dikonfirmasi dari screenshot diam — TIDAK diklaim ada video yang diputar. Tidak ada animasi bergerak lain yang terverifikasi. Tidak ada kegagalan load di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Headline hero (teks biasa, level heading tidak terverifikasi) | tidak tercatat (builder JS-driven; tidak ada aturan animation/transition di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Loader | 0 "loader" di HTML mentah; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Video (raw HTML) | 4 <video> di HTML mentah (file mp4 yang sama ×4, loop, muted, playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 4 | Header (sticky white pill) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | tanpa aturan transition di CSS | tidak tercatat | BELUM terverifikasi |
| 6 | Scroll-reveal (section muncul saat scroll) | tidak tercatat (tidak ada @keyframes di CSS) | tidak tercatat | BELUM terverifikasi |
| 7 | Cookie/modal | tidak tercatat (tidak ada cookie dialog) | tidak tercatat | BELUM terverifikasi |
| 8 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Carousel model-card (morphologies) | tidak tercatat (builder JS-driven; tidak ada durasi di CSS) | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky (pil putih) di semua halaman.
- Hero full-bleed robot + link "Watch video" (tanpa kontrol terlihat) — panel berlabel, BUKAN video.
- Tab/label model: "Lumen Craft 55's AI System", "World Model", "Human Data", "Generalist Policy", "RoboVerse".
- Daftar robot morphologies (8 nama, lihat §7).
- Tabel pekerjaan /004 Open Roles (kolom Position, Department, Location).
- 4 elemen <video> di HTML mentah (file mp4 yang sama ×4, loop, muted, playsinline) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video.
- Tidak ada loader, cookie dialog, atau video player yang terlihat.

## 9. SUBPAGE
- /pricing — 404. Judul tab tidak tercatat. H1 "Page Not Found". Teks persis: "The page you are looking for does not exist or may have been moved." Link: "Back to Home". Latar: foto robot dengan "Lumen Craft 55 ROBOTICS" di dada dan wajah biru bercahaya (panel berlabel). Tidak ada harga, paket, atau konten pricing lain.
- /about — halaman live, hanya bagian atas dibaca (tidak di-scroll). H1 "Our Team". Di bawahnya: "/003 The Team", "Shape the future", "Building the robots' brain", heading yang dimulai "We are a…". Area hero besar di atas heading sempat hitam dan browser melaporkan satu gambar di atas (1904 × 793) masih loading/incomplete saat capture. Tidak ada cookie dialog, loader, harga, atau video player di atas.
- /blog — 404, bentuk sama seperti /pricing. H1 "Page Not Found". Teks persis: "The page you are looking for does not exist or may have been moved." Link: "Back to Home". Tidak ada daftar blog, artikel, atau konten blog lain di atas. Catatan: navigasi situs memakai "News", bukan "Blog".
- /contact — halaman live, hanya bagian atas dibaca (tidak di-scroll). H1 "Get in touch". Latar: foto robot di luar ruangan dengan lanskap pegunungan (panel berlabel). Form dengan field/label: "Inquiry Reason" (dropdown, default "Sales"; opsi: "Investor", "Partnerships", "Sales", "Suppliers", "Media", "Candidates", "Other"), "Full Name" (placeholder "Your name"), "Email", "Message" (placeholder "Enter a message..."). Tombol: "Send message". Form TIDAK diisi dan TIDAK dikirim. Tidak ada harga, cookie dialog, loader, atau video player di atas.
- /careers — halaman live, hanya bagian atas dibaca (tidak di-scroll). H1 "We're Building the Team". Di bawahnya: "/004 Open Roles", "Shape the future", "Building the robots' brain", teks awal "We're rewriting the rules of robotics. Join us to help build the intelligence powering the next generation of humanoids." Tabel pekerjaan dengan kepala "Position", "Department", "Location" mulai di bawah viewport atas; peran individual di bawah atas TIDAK terverifikasi secara visual di halaman ini. Saat capture, browser melaporkan satu hero image di atas (1904 × 793) masih loading/incomplete, meski foto close-up kepala dan bahu robot (dengan "Lumen Craft 55 ROBOTICS" dan "EYE" terlihat) tampak di screenshot. Tidak ada cookie dialog, loader, harga, atau video player di atas.

## 10. FOOTER
- Lihat §7. H2 "Whether you're interested in our product, partnerships, or joining our team, we'd love to hear from you."; "Shape the Future"; "Lumen Craft 55"; kolom Explore / Connect / Contact; "Talgasse 30 8099 Zurich, Switzerland"; "1004 Example Avenue, San Francisco, CA, 94199, United States"; "Privacy Policy"; "Imprint"; "© 2025 Lumen Craft 55 Robotics AG".

## 11. ALUR PENGGUNA
- Hero → Intro → /001 The Problem → /002 Lumen Craft 55's Model → Morphologies → /003 Insights/News → /004 Open Roles → "Hear from our Founders" → Footer CTA.
- /pricing dan /blog menuju 404 "Page Not Found"; /about, /contact, /careers halaman live (hanya atas yang dibaca).

## 12. YANG BELUM PASTI
- Level heading headline hero (tampil sebagai teks biasa, bukan heading berlabel) — TIDAK dibangun sebagai H1.
- Apakah hero berupa gambar diam atau video autoplay (tidak ada kontrol atau gerakan terkonfirmasi) — dibangun sebagai panel berlabel.
- Statistik model di section model dan nama founder (tidak terbaca ulang secara persis) — TIDAK dibangun.
- Konten di bawah viewport atas /about, /blog, /contact, /careers — tidak di-scroll, tidak dibangun.
- Apakah cookie dialogue / announcement bar / pop-up muncul setelah menunggu lebih lama — tidak terlihat, tidak bisa dibuktikan dari observasi saja.
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers — homepage TIDAK punya H1).
- §8A counts: 9 baris (1V/7B/1X); sel Durasi/Easing terisi: 7.
