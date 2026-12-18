# SPESIFIKASI REPLIKA — Velora 17 (#779, Lapa, batch 156)

## 1. IDENTITAS
- Situs: Velora 17 — https://velora17.example
- Nomor: #779 (fase 2 Lapa)
- Folder: `lapa/general-intelligence-company/`
- Judul tab homepage: "Velora 17"

## 2. RINGKASAN
Velora 17 adalah applied AI lab di New York yang membangun "Cofounder" — AI yang mengoperasikan seluruh bisnis. Homepage: hero skyline pixel-art New York di malam hari dengan H1 serif, jam live NYC, kartu kaca, diagram scroll-driven Fig. 1–5, section Cofounder biru dengan contoh ketik, 3 kartu artikel visi. /pricing, /blog dan /contact semuanya 404 ("This page does not exist."). /about dan /careers live. Cookie pill di semua halaman. TIDAK ADA harga, video, atau iframe.

## 3. STRUKTUR NAVIGASI
- Header: pill navigation di tengah — logo mark, "About", "Writing", "Careers", tombol gelap "Get Cofounder". Jam live di kanan atas (mis. "3:52 AM NYC"). Sticky header TIDAK terverifikasi.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #fff, #2c2c2c, #646464, #b4b8b4, #dee2de, #eef1ed, #fefffc, #f9faf7, #1f4fd8 (biru Cofounder).
- Font (terminal): Geist Mono, "af", ppmondwest (serif H1).
- Ukuran teks (terminal): H1 text-[20.8px] HP / sm:24px / lg:27px / 3xl:32px, text-shadow 0 0 4.978px rgba(255,255,255,.80); ukuran tersering 15px, 32px, 48px, 18px. Radius tersering: .3125rem, .375rem, 27px, 12px, 8px. Breakpoint: 40/48/64/80/96rem, 420px, 400px, 1920px. Container max-w 1440px (hero). prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: skyline pixel-art New York malam — gedung pencakar langit menyala, bulan purnama, pohon musim gugur di kiri-kanan, bintang; pill nav di tengah atas; jam live "3:52 AM NYC" (berjalan ke "3:55 AM NYC"); H1 serif di tengah "The Velora 17 Of New York"; kartu kaca bawah-kiri dengan H2 "AI that runs businesses autonomously", copy "The Velora 17 is an applied AI lab working towards automating businesses full-stack with AI." + tautan "Get to know us".
2. Vision intro: "We envision a world where anyone with an idea and some unique insight can start a business." / "A world where someone can wake up with an idea for a company, open their laptop, and create it in real time." / "Where starting up a real world company is as easy as playing a video game."
3. Specialised agents: "Existing specialized agents have shown success in multiple fields", kata "Coding", "Customer Support", "Marketing", "Sales", lalu "but these are all isolated systems. They need a coordinator."
4. Diagram scroll-driven (di-pin, indikator progres vertikal 5 bar): "Fig. 1 Isolated system of specialised agents" — "Agents are effective at narrow use cases, showing success in verticals like customer support and code generation. Humans must coordinate across functions, and spend large amounts of time reviewing outputs."; "Fig. 2 Coordinated agents" — "Cofounder coordinates specialized agents by acting as a manager, assigning tasks and reviewing their outputs in line with your business goals."; "Fig. 3 Coordination" — "In a world of agentic companies, the primary role of humans is to provide unique insight into the business: taste, expertise, and domain knowledge."; "Fig. 4 Coordinating departments" — "Departments are run by their own coordinators who can manage agents and the day-to-day functions of an entire department."; "Fig. 5 Coordinating business functions" — "A company led by an all-encompassing Cofounder; one that thinks and executes at the level of the business, not just individual tasks." Diagram node-and-connector: "Business" di atas, "Cofounder" di bawahnya, node "Marketing", "Product", "Finance", "Support".
5. Cofounder (latar biru solid): H2 "Cofounder lets you automate your business with natural language", copy "Cofounder can help you with things like competitor research" (mengetik, dengan kursor), tombol "Get Cofounder", copy "Everyone needs a Cofounder, not everyone has one.", kartu notifikasi: "New message from Cofounder — now — ✏️ Here's your daily competitor update: Acme.io launched a new AI-powered".
6. Artikel visi: H2 "Our vision for the future of the world" + "Read more articles", 3 kartu dengan thumbnail skyline + "Read on Cofounder": "Cofounder and Ramp bring incorporation to founders" (Nov 18, 2025); "Yohei Nakajima is building ActiveGraph with Cofounder" (Nov 11, 2025); "Daria Ansh, Founder of Veery, is building safer cosmetic dentistry with Cofounder" (Sep 30, 2025).
7. Footer CTA di atas foto taman senja: "We're building tools for businesses that run themselves" + "If that sounds interesting to you, come work with us".
8. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga atau statistik di halaman mana pun.

## 7. DETAIL HOMEPAGE
- H1: "The Velora 17 Of New York" (level 1; kata-kata dalam span inline-block; tampak blur/bergeser antar tampilan — konsisten dengan animasi word-cycling atau blur-in).
- H2 (berurutan): "AI that runs businesses autonomously"; "We envision a world where anyone with an idea and some unique insight can start a business."; "Existing specialized agents have shown success in multiple fields"; "Cofounder lets you automate your business with natural language"; "Our vision for the future of the world"; "We're building tools for businesses that run themselves".
- Animasi/gerakan: kata H1 blur/bergeser; titik bercahaya kecil (fireflies/bintang) di skyline hero; jam NYC berjalan real-time; diagram Fig. 1–5 berubah bentuk saat scroll dengan indikator progres; contoh tugas Cofounder mengetik sendiri dengan kursor berkedip, berganti frasa ("competitor research", "CRM enrichment"); gambar hero tetap di-pin sementara kartu intro bergerak di atasnya.
- Cookie dialog: pill putih kanan bawah di semua tampilan: "A few cookies, so things grow and flow just right." + "Decline / Accept". Tidak ditutup.
- Video/iframe: TIDAK ADA.
- Loading/kegagalan: gambar hero dilaporkan pending/unavailable di 3 tampilan pertama, lalu semua ter-decode; secara visual tidak ada yang blank — tampak seperti artefak sampling. TIDAK ADA kegagalan homepage lain.
- Footer: "Home", "About", "Writing", "Careers", "Privacy Policy", "Company", "Get updates in your inbox", ikon X dan LinkedIn, "© The Velora 17 of New York 2026", "Design by Altalogy".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (kata blur/bergeser) | tidak tercatat (animasi blur kata di H1 teramati di browser; tidak ada keyframe blur di CSS — JS-driven) | tidak tercatat | BELUM terverifikasi |
| 2 | Header (pill nav) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Jam live NYC | jam live berubah-ubah; interval tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Diagram Fig. 1–5 (pinned, scroll-driven) | scroll-driven; tanpa durasi tetap di CSS | tidak tercatat | terverifikasi |
| 5 | Contoh ketik Cofounder (dengan kursor) | tidak tercatat (animasi ketik teramati; durasi tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 6 | Animasi hover slideOut | animation slideOut/slideOutVertical .8s linear infinite ada di CSS (group-hover) | linear | terverifikasi |
| 7 | Tombol/hover umum | duration-100/160/200/220/300/400/500/600/1000 ada di CSS (Tailwind) | tidak tercatat | terverifikasi |
| 8 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Cookie pill | 0 "cookie" di HTML mentah; cookie pill teramati di browser (Decline / Accept) | tidak tercatat | terverifikasi |
| 10 | Gambar hero pending | gambar hero dilaporkan pending di 3 tampilan pertama, lalu ter-decode; tidak ada yang blank secara visual (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Pill nav di tengah + jam live NYC (diperbarui tiap detik oleh script.js).
- Diagram Fig. 1–5 sebagai 5 panel berurutan + indikator progres.
- Contoh ketik Cofounder dengan kursor berkedip (script.js mengganti frasa "competitor research" / "CRM enrichment").
- Kartu notifikasi Cofounder.
- Cookie pill di semua halaman.

## 9. SUBPAGE
- /pricing — 404. H1: "This page does not exist." Copy: "The page you're looking for isn't here. Maybe it's been moved, or the address was typed wrong. Either way, we've got your back." Tombol: "Back to homepage". Stempel bundar di tengah: Statue of Liberty dengan teks melingkar "The Velora 17 of New York". Header hanya "About", "Writing", "Careers", "Get Cofounder"; footer hanya "Privacy Policy". Cookie notice tetap ada. TIDAK ADA harga, plan, atau tombol beli.
- /about — live. H1 sama dengan homepage. H2: "Our mission is to make the work of building and running a company disappear."; "By building Cofounder, an AI that operates the entire business."; "Come build with us"; "We're building tools for businesses that run themselves". Hero skyline + pill nav + H1 yang sama. Kartu misi kaca + dua kolom teks panjang (ringkasan prosa di §5 prompt-final). Tombol: "Get Cofounder", "See open roles", "Learn about Cofounder", "Read more articles" + 3 kartu artikel yang sama seperti homepage. Footer sama seperti homepage. Animasi sama (hero, fireflies, jam NYC). TIDAK ADA video/iframe. Semua gambar (3) ter-decode.
- /blog — 404, identik template dengan /pricing. Navigasi situs menamai section ini "Writing", bukan "Blog" — konsisten dengan /blog yang tidak punya halaman. TIDAK ADA post atau daftar artikel.
- /contact — 404, identik template dengan /pricing dan /blog. TIDAK ADA detail kontak, alamat email, form, atau alamat.
- /careers — live. H1: "Come build it with us". H2: "We're building a new kind of company, and the first people in the room matter most."; "Some things we care about"; "Open roles". Hero skyline, pill nav, jam live NYC yang sama. Intro: orang pertama "shape the culture, set the standards, and carry more of the vision than anyone after them"; tim bekerja dari "our office on Fifth Avenue, in the city we're building for — a short walk from Central Park"; hiring "people who are great at what they do, and who are energised by building things". Enam nilai: "Build fast — We move quickly, and we're not afraid to ship."; "Stay humble — We ask questions first, and we're not afraid to be wrong."; "Stay in it — The world is always changing, and we work to stay one step ahead."; "Stay curious — We care about how things work, and we dig into the details."; "Act with ownership — We take responsibility, and we act on it."; "Do the work — We keep our heads down and get things done." Acara: "Want to visit our office or join us for an event? We're hosting an open office every Tuesday from 8:00 - 9:00 AM." 9 lowongan: "Applied AI Engineer — AI — New York"; "Product Engineer — Engineering — New York"; "Research Scientist — Research — New York"; "Senior Product Designer — Design — New York"; "Technical Program Manager — Engineering — New York"; "Growth Lead — Growth — New York"; "Applied AI Engineer (New Grad) — AI — New York"; "Community Lead — Community — New York"; "Machine Learning Engineer — AI — Remote". Masing-masing "Apply now". Catatan: "Don't see your role? We're always looking for great people — write to us at hello@velora17.example". Foto warna besar (kantor/pemandangan jalan) di samping teks intro. TIDAK ADA harga atau angka gaji.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → visi → agen spesialis → diagram → Cofounder → artikel → CTA footer.
- Navigasi situs TIDAK PERNAH menawarkan Pricing, Blog, atau Contact: header "About", "Writing", "Careers", "Get Cofounder" di semua halaman live; footer "Home", "About", "Writing", "Careers", "Privacy Policy", "Company", "Get updates in your inbox" — cocok dengan temuan /pricing, /blog, /contact yang 404.

## 12. YANG BELUM PASTI
- 0 <video> di HTML mentah; 0 <iframe>; 0 "loader"; 0 "cookie" di HTML mentah — padahal cookie pill teramati di browser di semua halaman (dirender JS, bukan di HTML mentah).
- --animate-pulse (pulse 2s cubic-bezier(.4,0,.6,1) infinite) didefinisikan di CSS tapi TIDAK dipakai di HTML mentah (0×) — kursor ketik Cofounder tidak punya sumber durasi CSS; durasi ketik TIDAK tercatat.
- Animasi blur kata H1 dan ketik Cofounder bersifat JS-driven; tidak ada keyframe yang cocok di CSS.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (5V/4B/1X); sel Durasi/Easing terisi: 7.
