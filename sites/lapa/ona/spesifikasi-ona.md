# SPESIFIKASI REPLIKA — Bramble Labs 47 (#843, Lapa, batch 169)

## 1. IDENTITAS
- Situs: Bramble Labs 47 — https://bramblelabs47.example
- Nomor: #843 (fase 2 Lapa)
- Folder: `lapa/Bramble Labs 47/`
- Judul tab homepage: "Bramble Labs 47 · Run background agents"

## 2. RINGKASAN
Bramble Labs 47 adalah "Enterprise software factory" — platform background agents untuk enterprise. Homepage: H1 "The Enterprise software factory."; pill "Bramble Labs 47 is now part of OpenAI" di semua halaman; logo pelanggan JPMorgan Chase, BNY, Verizon, Capital One, Goldman Sachs, LPL Financial; Bramble Labs 47 Summit '26; testimoni tanpa nama (hanya atribusi "Top 100 global company"); kartu blog "Bramble Labs 47 is joining OpenAI", "Introducing Veto: Code quality, guaranteed.", "How to ship faster with Bramble Labs 47". /pricing redirect ke /contact/sales (form sales, tanpa harga); /about (leadership 48 nama depan); /blog redirect ke /stories; /contact (dua kartu, tanpa form di atas); /careers (hanya "Loading job opportunities..." + spinner). TIDAK ADA harga di halaman mana pun. Cookie banner kanan bawah di semua halaman. Video hero kosong 00:00; 2 video di HTML mentah; 1 iframe.

## 3. STRUKTUR NAVIGASI
- Header: logo "Bramble Labs 47"; link Platform, Use cases, About, Blog, Contact; tombol "Book a demo", "Contact sales".
- Footer: "©2026 Bramble Labs 47"; kolom Platform, Use cases, Compare Bramble Labs 47, Resources, Company; link "Ask AI about Bramble Labs 47".
- Pill persisten di tengah bawah setiap halaman: "Bramble Labs 47 is now part of OpenAI".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): teks gelap #0a0e19; hitam/putih/abu-abu dominan; aksen merah #fb2c36 (token red-500), hijau #00a544.
- Font (terminal): "ABC Diatype", "ABC Diatype Mono", "Martina Plantijn" (serif, H1); file woff2 ABCDiatype-Regular / Martina-Plantijn-Light.
- Ukuran teks (terminal): H1 2rem (mobile) / 2.75rem (md) / 3.5rem (lg) / 4rem (xl), Martina Plantijn, weight 300, line-height 1.05, letter-spacing -0.02em; font-size tersering 1rem, .875rem, 1.125rem; radius tersering .5rem, 50%. Breakpoint: min-width 768 (50 aturan), 1024.
- Durasi/easing (terminal): logo marquee 25s linear infinite (×2); onaLogoRotate 6s cubic-bezier(.4,0,.2,1) infinite; fade-in / scale-in 0.2s ease-out; swiper-preloader-spin 1s linear infinite; transition transform 0.675s cubic-bezier(.19,1,.22,1) (tersering), opacity 0.25s/0.3s linear; duration classes 150/200/250/300/500ms.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "The Enterprise software factory."; sub "Run background agents"; panel video hero kosong (kontrol 00:00/00:00, Play, Playback speed 1x, Unmute, Fullscreen).
2. "Put your agents to work across the Enterprise": logo pelanggan (JPMorgan Chase, BNY, Verizon, Capital One, Goldman Sachs, LPL Financial); kartu "Code modernization" (kotak abu-abu kosong 559×372, hanya alt text, unavailable).
3. "What customers can achieve with Bramble Labs 47": testimoni tanpa nama — atribusi "Top 100 global company" + panel "quote text not verified".
4. "Bramble Labs 47 Summit '26 — the first ever developer conference for the Enterprise software factory": pembicara Alistair Gray, Joey Wang, Nikhil Ramakrishnan, Lawrence Jones.
5. "Enterprise-ready for everything that matters".
6. "Read the latest from Bramble Labs 47": kartu "Bramble Labs 47 is joining OpenAI", "Introducing Veto: Code quality, guaranteed.", "How to ship faster with Bramble Labs 47".
7. "Make every Enterprise a tech company".
8. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.

## 7. DETAIL HOMEPAGE
- H1: 1 — "The Enterprise software factory." (browser; H1 di HTML mentah "The Enterprise<br/>software factory" tanpa titik — lihat §12).
- H2: "Put your agents to work across the Enterprise"; "What customers can achieve with Bramble Labs 47"; "Bramble Labs 47 Summit '26 — the first ever developer conference for the Enterprise software factory"; "Enterprise-ready for everything that matters"; "Read the latest from Bramble Labs 47"; "Make every Enterprise a tech company".
- Loading/blank: area video hero putih kosong besar; satu gambar pending di awal scroll (24×24 px); kartu "Code modernization" kotak abu-abu kosong 559×372 dengan hanya alt text (unavailable); celah putih besar antar section; setelah reload, enam gambar kecil masih pending saat capture dan halaman kembali ke posisi footer. TIDAK ADA iframe di tampilan yang diamati.
- Animasi/gerakan: tidak ada animasi bergerak yang tertangkap di tampilan statis; video hero tetap 00:00. Satu-satunya indikator gerakan adalah spinner biru kecil di /careers.
- Reload: satu reload dilakukan; halaman kembali ke posisi footer.
- Cookie banner: ada di semua halaman, kanan bawah, tidak pernah ditutup. Teks (diringkas): cookie untuk meningkatkan pengalaman pengguna, dengan link ke cookie policy. Tombol "Customise" dan "Accept".
- Video/iframe: area video hero kosong; 2 video di HTML mentah. TIDAK ADA iframe di tampilan yang diamati (1 iframe di HTML mentah).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero video kosong | area video hero putih kosong, kontrol 00:00/00:00, tidak ada playback (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Logo marquee | 25s (terukur di CSS) | linear infinite | terverifikasi |
| 3 | Bramble Labs 47 logo rotate | 6s (terukur di CSS) | cubic-bezier(.4,0,.2,1) infinite | terverifikasi |
| 4 | Fade-in / scale-in | 0.2s (terukur di CSS) | ease-out | terverifikasi |
| 5 | Swiper preloader spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 6 | Transform transitions | 0.675s (terukur di CSS) | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 7 | Spinner /careers | "Loading job opportunities..." + spinner biru kecil (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Video /about tidak bisa diputar | 2 video "Unable to play media." dan disabled (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar unavailable | kotak abu-abu 559×372 (Code modernization); 4 gambar unavailable di /blog termasuk 2 kartu 556×313 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Tidak ada animasi bergerak | tidak ada animasi bergerak tertangkap di tampilan statis; video hero tetap 00:00 (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner: statis (tombol tidak difungsikan — tidak ditutup saat observasi).
- Pill "Bramble Labs 47 is now part of OpenAI": statis di tengah bawah setiap halaman.
- Spinner /careers: animasi teks di script.js (nilai script, bukan nilai situs).
- Panel video: bukan player.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — redirect ke /contact/sales. Title "Contact sales · Bramble Labs 47". H1 "Talk to us". H2: "Talk to our sales team"; "How can we help?"; "Just ask Bramble Labs 47." TIDAK ADA halaman pricing dan harga; halaman ini form kontak sales ("Full name", "Work email", "Company", "What would you like to achieve with Bramble Labs 47?", "Book a demo").
- /about — live. Title "About Bramble Labs 47". H1 "Make every Enterprise a tech company". H2: "Our operating principles are"; "Leadership team". Leadership 48 nama depan: Timo, Alex, Amjad, Anastasia, Anthony, Benjamin, Bojan, Brenden, Christopher, Daniel, Dev, Evan, Isaac, Jean-Luc, Jee, Jeremy, Jordan, Juri, Karolis, Karlis, Kevin, Kiran, Kristaps, Leo, Lida, Matt, Max, Michal, Mikey, Miles, Nathan, Nikhil, Philip, Pri, Rasmus, Renee, Robert, Scott, Sebastian, Shubham, Siddhant, Sophie, Stefan, Tanmay, Vaida, Varun, Yi, Zied. 2 video "Unable to play media." dan disabled; gambar still hero (orang berjalan) tampil.
- /blog — redirect ke /stories. Title "AI software engineers for enterprise · Bramble Labs 47". H1 "Blog". H2: "Bramble Labs 47 is joining OpenAI"; "Introducing Veto — the first AI QA agent for code changes"; "Bramble Labs 47 Automations: AI code review on autopilot"; "Most popular"; "More recent highlights from Bramble Labs 47"; "Helpful resources". 4 gambar unavailable termasuk 2 kartu besar 556×313; kartu "Bramble Labs 47 is joining OpenAI" dan "Introducing Veto" area gambar putih kosong. Tanggal "June 11, 2026" (×3, sesuai tampilan).
- /contact — live. Title "Contact Bramble Labs 47 · Bramble Labs 47". H1 "How can we help?" H2 "Just ask Bramble Labs 47." H3: "Sales"; "Docs". TIDAK ADA form di atas — hanya dua kartu "Talk to our sales team" dan "Visit our help center". Area kosong besar di atas dan bawah heading.
- /careers — live. Title "Careers at Bramble Labs 47 · Bramble Labs 47". H1 "Careers at Bramble Labs 47". Tanpa H2 di atas. Area lowongan hanya "Loading job opportunities..." + spinner biru kecil; tidak ada lowongan terlihat saat capture; sisa halaman area abu-abu kosong besar.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /contact, /careers live; /pricing → /contact/sales; /blog → /stories; tanpa 404.

## 12. YANG BELUM PASTI
- H1 di HTML mentah "The Enterprise<br/>software factory" (tanpa titik di akhir) vs H1 browser "The Enterprise software factory." — build mengikuti H1 browser.
- Nama belakang dan peran leadership /about tidak tercatat (hanya nama depan).
- Teks operating principles /about tidak tercatat.
- 2 &lt;video&gt; di HTML mentah; 34 &lt;img&gt;; 1 iframe; 0 "USD"; 6 "cookie".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
