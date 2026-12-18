# SPESIFIKASI REPLIKA — Northbound 656 (#854, SiteInspire, batch 171)

## 1. IDENTITAS
- Situs: Northbound 656 — https://northbound656.example (redirect ke https://northbound656.example)
- Nomor: #854 (fase 2 SiteInspire)
- Folder: `siteinspire/Northbound 656/`
- Judul tab homepage: "Northbound 656 | Your reinvention and experience partner"

## 2. RINGKASAN
Northbound 656 adalah partner reinvention dan experience (bagian dari Capgemini Invent) — homepage TANPA H1 (heading pertama H2 "Welcome to the pond"), hero hitam "Play" + 4 dot carousel, "Our work" 9 tile (Lenovo, SGS, Barilla, bank besar Eropa, Vodafone, Google, perusahaan consumer-electronics besar, BHP, animal-husbandry/AI), "How we work" (9 kapabilitas), "Latest insights", "Our principles" (5 prinsip), "Ready to make your mark?" + form kontak. /pricing 404 halaman polos ("Page not found", title kosong, tanpa header/nav/footer); /about redirect ke /culture (H1 "Feel at home among brave dreamers and curious rebels"); /blog redirect ke /designmind (H1 "Views from the pond"); /contact H1 "Let’s talk about what we can make, build, scale together"; /careers H1 "Do the best work of your life". TANPA harga di halaman mana pun. Cookie banner hadir di semua halaman kecuali 404 /pricing. Tidak ada &lt;video&gt; yang terdaftar di observasi browser; iframe form kontak + reCAPTCHA di homepage dan /contact. Tidak ada gerakan yang terverifikasi.

## 3. STRUKTUR NAVIGASI
- Header: logo "Northbound 656"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: "Studios", "Culture", "DE&I", "Play", social links, "© 2026 Northbound 656, part of Capgemini Invent", "Privacy Policy", "Terms of Use", "Cookie Policy", "Cookie Settings".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #212529 (ink), #000000, #ffffff, #007bff, #6c757d, #dc3545, #28a745, #dee2e6, #343a40, #ffc107, #17a2b8, #f8f9fa, #e2c5e4, #4ee601 (hijau Northbound 656).
- Font (terminal): "frogSerif", GT America, SFMono-Regular.
- Ukuran teks (terminal): font-size tersering 16px, 20px, 18px, 24px, .875rem, 1.25rem, 14px, 1rem, 40px, 60px, 48px; radius .25rem, .3rem, 1rem, .2rem, 50%, 16px, .5rem, 10rem; breakpoint min-width 576 / 768 / 992 / 1200 px; container max-width 1140px / 1440px / 1470px; prefers-reduced-motion: reduce 19 aturan.
- Durasi/easing (terminal): Ribbon sideA/sideB 30s linear infinite; progress-bar-stripes 1s linear infinite; spinner-border/spinner-grow .75s linear infinite; transisi opacity .2s ease, background-color/border-color/box-shadow .15s ease-in-out, all .5s, all .35s, transform .35s, opacity .25s ease-in-out, all .45s, right .35s, all .3s ease, transform .15s; inline carousel: opacity 2000ms ease, visibility 2000ms ease.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (hitam): "Play" + 4 dot carousel (dot pertama aktif).
2. "Welcome to the pond": 3 testimoni (Antonello Crimi, Juan Garcia, Denice P…).
3. "Our work": 9 tile.
4. "How we work": 9 kapabilitas.
5. "Latest insights": The frogcast, The Future of Work, Design Mind 2026.
6. "Our principles": Purpose Driven, Make it Happen, Keep it Human, Be Curious, Aim High.
7. "Ready to make your mark?" + panel form kontak.
8. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun. Careers menyebut "competitive and equitable pay" tanpa angka.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 0 — tidak ada H1 di konten homepage yang teramati; heading pertama H2.
- H2: "Welcome to the pond", "Our work", "How we work", "Latest insights", "Our principles", "Ready to make your mark?"
- Loading/blank: di atas 3 decoded, 0 pending, hero hitam/blank. Saat scroll pending: dua potret 322×322 di "Welcome to the pond"; semua 9 tile "Our work" (0 decoded, 9 pending, 720×0 / 345×0) grid hitam kosong judul/teks saja; gambar "How we work" (0×767, pending) sisi kanan blank. Gambar "Latest insights" dan "Our principles" termuat. 0 unavailable. Pending = loading belum selesai saat sampling — konsisten dengan lazy loading/timing, bukan kegagalan permanen terbukti. Reload di footer: 9 decoded, 0 pending.
- Animasi/gerakan: tidak ada gerakan yang terverifikasi dari still screenshot. Dot carousel hero mengisyaratkan hero berputar; ada gradient band; tidak ada autoplay/animasi yang teramati jalan.
- Reload: satu reload di posisi footer. URL dan title tidak berubah, cookie banner tetap hadir, 9 decoded, 0 pending.
- Cookie banner: hadir di homepage, /about, /blog, /contact, /careers; tidak ada di 404 /pricing. Teks "We respect your privacy" + teks panjang + tombol "Manage Cookie settings", "Decline all Cookies", "Allow all Cookies". Banner fixed menutupi ~25% bawah viewport termasuk sebagian footer. DOM juga berisi "Cookies settings were saved successfully!", namun banner tetap terlihat — tidak ada yang di-dismiss/accept.
- Video/iframe: tidak ada elemen &lt;video&gt; yang teramati di konten halaman, tidak ada video yang terlihat jalan di still screenshot. Hero area hitam besar dengan "Play" + 4 dot. Iframe ada di homepage dan /contact: iframe form kontak + iframe reCAPTCHA ("I’m not a robot"). Tidak ada video/iframe di atas /about, /blog, /careers, /pricing.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel (4 dot, "Play") | tidak tercatat (rotasi tidak terverifikasi) | tidak tercatat | terverifikasi |
| 2 | Slick carousel slide fade (inline) | 2000ms (terukur di HTML mentah) | ease | terverifikasi |
| 3 | Ribbon sideA / sideB | 30s (terukur di CSS) | linear infinite | terverifikasi |
| 4 | progress-bar-stripes | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 5 | spinner-border / spinner-grow | .75s (terukur di CSS) | linear infinite | terverifikasi |
| 6 | Transisi opacity | .2s (terukur di CSS) | ease | terverifikasi |
| 7 | Transisi all | .5s (terukur di CSS) | tidak tercatat | terverifikasi |
| 8 | Tile "Our work" pending (0 decoded, 9 pending) | 9 tile tampil grid hitam kosong, judul/teks saja (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Header image /culture pending (1904×918) | header image pending, area di bawah intro putih kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Header image /careers pending | header image pending, hanya strip tipis terlihat + putih kosong di bawah (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero carousel: statis (dot pertama aktif; rotasi tidak terverifikasi, interval tidak tercatat).
- Form kontak + reCAPTCHA: panel berlabel, bukan iframe/form aktif.
- Cookie banner: tombol tidak berfungsi (banner tidak di-dismiss saat observasi).
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404 halaman polos. Final URL https://northbound656.example (tanpa redirect). Title kosong. Heading "Page not found" (level heading tidak tercatat di laporan — dibangun sebagai teks biasa, bukan H1). Teks "Uh oh, looks like you’ve stumbled upon a problem! Don’t worry, we help design solutions. In the meantime, check out some of the other cool stuff we’ve made:" — tidak ada item saran yang terlihat di atas; sisa viewport putih kosong. Tanpa header, navigasi, footer, cookie banner, harga, video/gambar (0 decoded, 0 pending, 0 unavailable). Satu-satunya 404.
- /about — redirect ke /culture. Title "Northbound 656 Culture | Northbound 656, part of Capgemini Invent". H1 "Feel at home among brave dreamers and curious rebels". Tidak ada H2 di konten atas; label section: "Explore the pond", "Careers & Internships", "Diversity, Equity & Inclusion", "Studios at a glance", "Our History", "The Northbound 656 manifesto", "What we do". Intro dirangkum: "the pond" tim global desainer, strategist, engineer, data scientist, bagian Capgemini Invent. Cookie banner hadir. Loading: 2 decoded, 1 pending — header image besar (1904×918) pending, area di bawah intro putih kosong.
- /blog — redirect ke /designmind. Title "Design Mind | Thought Leadership | Reports | Trends | Blogs | Northbound 656". H1 "Views from the pond". Sub-teks dirangkum: koleksi thought leadership, report, tren, blog. Filter: "Sectors", "Capabilities", "Type", "Clear all", "Apply", "Load More". Kartu artikel di bawah viewport atas. Cookie banner hadir. Loading: 2 decoded, 1 pending (375×200); area artikel di bawah filter hitam/blank di atas.
- /contact — live. Title "Advance your Business with Design and Innovation | Northbound 656, part of Capgemini Invent". H1 "Let’s talk about what we can make, build, scale together". Eyebrow "Get in touch". Nama saja: Chiara Diana, Vice President, Chief Design Officer & Head of Northbound 656 Innovation Team (kutipan dirangkum: Northbound 656 bisa membantu reinvent bisnis lewat desain dan teknologi). Cookie banner hadir. Iframe: form kontak dalam iframe + iframe reCAPTCHA ("I’m not a robot"); form tidak diisi. 3 decoded, 0 pending di atas. Tanpa harga.
- /careers — live. Title "Work with us | Career Opportunities | Northbound 656, part of Capgemini Invent". H1 "Do the best work of your life". Eyebrow "Careers & Internships"; sub-teks "Join our team of hybrid, diverse talents to challenge the status quo and solve problems"; link "See Open Roles ↓". H3: "Culture", "Career growth", "Community", "Internship Program", "Our Alumni Network", "Our Benefits". Daftar open roles panjang (lokasi London, New York, San Francisco, Atlanta, Chicago, Dallas, Paris, Berlin, Utrecht, Oslo, Munich, Seattle, Diegem). Cookie banner hadir. Tanpa harga/angka gaji; tanpa video/iframe di atas. Loading: 2 decoded, 1 pending — header image "frog_Innovation_Team_header" (1904×918) pending, hanya strip tipis terlihat + putih kosong di bawah.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- northbound656.example → northbound656.example /about → /culture; /blog → /designmind; /contact dan /careers tanpa redirect; hanya /pricing 404.

## 12. YANG BELUM PASTI
- Nama lengkap testimoni ketiga ("Denice P…", surname terpotong di teks observasi) tidak tercatat — tidak dilengkapi.
- Isi kutipan testimoni dan kutipan Chiara Diana tidak tercatat — hanya nama + panel "quote text not verified".
- Judul peran individual di open roles /careers tidak tercatat — hanya lokasi yang dibangun.
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- 6 &lt;video&gt; di HTML mentah homepage (showreel autoplay muted loop, mis. frog-showreel_thumbnail2.mp4) — observasi browser tidak mendaftarkan &lt;video&gt; dan tidak ada video yang terlihat jalan; hero tampil hitam/blank. Dicatat di sini, TIDAK dibangun sebagai video, menunggu verifikasi Moy. 51 &lt;img&gt;; 1 iframe (form/reCAPTCHA); 0 "USD".
- H1 counts: 0/0/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
