# SPESIFIKASI REPLIKA — Rivulet Ceramics One (#873, SiteInspire, batch 175)

## 1. IDENTITAS
- Situs: Rivulet Ceramics One — https://rivuletceramicsone.example
- Nomor: #873 (fase 2 SiteInspire)
- Folder: `siteinspire/Rivulet Ceramics One/`
- Judul tab homepage: "Rivulet Ceramics One"

## 2. RINGKASAN
Rivulet Ceramics One adalah studio kreatif pemenang penghargaan (VFX/animasi/immersive); homepage H1 "Rivulet Ceramics One" hanya di struktur (logo image), hero hitam dengan 1 iframe di struktur (tidak ada yang playing), /pricing dan /blog 404 ("SOMETHING WENT WRONG"), /about H1 "ABOUT" dengan H2 Vision/Mission/Purpose tanpa teks, /contact H1 "CONTACT" dengan 7 studio + email departemen, /careers H1 "CAREERS" dengan jumlah lowongan per kota + iframe "Life at Rivulet Ceramics One" (panel, tidak dimainkan). TANPA harga, TANPA testimoni. Cookie banner HANYA di homepage + /about, TIDAK didismiss.

## 3. STRUKTUR NAVIGASI
- Header: logo "Rivulet Ceramics One" (H1 struktur saja) + nav Rivulet Ceramics One / Advertising / Film / Episodic / Immersive / Technology / Careers / News / Contact + ikon sosial X, Instagram, Facebook, YouTube, LinkedIn, Vimeo.
- Footer: link studio "London", "Montréal", "Chicago", "Los Angeles", "New York", "Mumbai", "Melbourne"; tiga link sosial hanya tampil sebagai "What" di struktur (ikon, tidak berlabel); link legal "Sustainability", "Anti Slavery Statement", "Cookies & Privacy", "Terms & Conditions", "Supplier Code of Conduct"; "Site by Netting". Footer TANPA email/alamat/telepon. Di first load cookie banner menutupi link legal bawah di screenshot, meski ada di struktur.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #fff (50), #00b9ff (20), #02050b (19).
- Font (terminal): a grotesque sans with a system fallback; a condensed display sans; a rounded sans; a medium sans; an icon font.
- Durasi/easing (terminal): transisi 0.2s ease-in-out (22, paling umum), 0.4s ease-in-out (8), 0.25s ease (4), 0.3s linear/ease (4 masing-masing); keyframes indeterminate 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite, indeterminate-short 2.1s cubic-bezier(0.165,0.84,0.44,1) infinite, spinner 1s linear infinite; easing ease-in-out (41), ease (28); radius 2px (21), 50% (18); font-size 2rem (18), 1rem (17), 4rem (7), 6rem (4); breakpoint min-width 992px (31), max-width 992px (19), max-width 600px (13), min-width 768px (13); H1 adalah visually-hidden span "Rivulet Ceramics One" di .fs-hero; CSS 2 file, 286.101 karakter.
- H1 mentah: 1 H1 "Rivulet Ceramics One" sesuai observasi browser; 0 &lt;video&gt;; 3 &lt;iframe&gt; vs 1 yang teramati — dicatat §12; 15 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header (logo + nav).
2. Hero hitam (iframe di struktur, tidak playing) + H2 intro panjang.
3. 4 layanan: Advertising / Film / Episodic / Immersive (H2).
4. H2 "40 YEARS OF Rivulet Ceramics One".
5. H2 "NEWS".
6. H2 "OUR LATEST CASE STUDIES".
7. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing adalah 404 tanpa konten pricing.
- "40 YEARS OF Rivulet Ceramics One" (bukan harga).

## 7. DETAIL HOMEPAGE
- H1: 1 — "Rivulet Ceramics One" — HANYA di struktur (logo image), bukan teks terlihat.
- H2: H2 intro panjang (terlihat di top, dikutip verbatim): "Rivulet Ceramics One combines talent and technology to bring life to everything we create, whether in film, episodic, advertising or immersive experiences. Driven by creativity and inspired by the future, we set out every day to reframe the possible."; "Advertising" / "Film" / "Episodic" / "Immersive"; "40 YEARS OF Rivulet Ceramics One"; "NEWS"; "OUR LATEST CASE STUDIES"; H2 banner cookie "We value your privacy" (heading level 2 yang terlihat). H2 hanya di struktur (tidak terlihat sebagai heading): "Main navigation", "Footer", "Legal".
- Konten (diringkas): empat tile kategori (Advertising, Film, Episodic, Immersive) dengan gambar proyek; awards strip (isi tidak tercatat); section "40 YEARS OF Rivulet Ceramics One" dengan paragraf yang merangkum pendirian 1986 di London, pertumbuhan ke tujuh studio, dan pekerjaan di film, televisi, advertising, dan immersive; item NEWS bertanggal 24 November 2026 (film doll-themed feature), 18 November 2026 (penghargaan craft independent film awards), 11 November 2026 (managing director global baru), 4 November 2026 (podcast Rivulet Ceramics One at 40); case study termasuk "Titan Minus One" dan film festive 2025 untuk Larder Market.
- Video/iframe: 1 iframe di struktur homepage, tidak ada yang playing; tidak ada elemen video; tidak ada kontrol video yang terlihat. Gambar lain homepage render normal (3–9 decoded, 0 pending).
- Loading: hero homepage hitam (tidak bisa dipastikan apakah frame video gelap atau video yang tidak render — tidak ada pesan error); gambar Vision /about (adegan jalanan berpendar oranye, 1288×362) dan hero /careers (a cartoon bear mencondongkan topi merahnya, 738×415) lambat lalu ter-decode; 3 gambar kartu Liftoff /careers masih pending di view terakhir.
- Animasi/gerakan: tidak ada gerakan atau animasi yang terlihat di still view.
- Cookie banner: HANYA di homepage + /about, TIDAK ada di /pricing /blog /contact /careers, TIDAK didismiss. Teks: "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies." Tombol: "Customise", "Reject All", "Accept All". H2 banner: "We value your privacy". Setelah reload homepage, di view pertama banner TIDAK ADA di screenshot maupun struktur dan link legal footer terlihat penuh; setelah scroll kembali ke top banner muncul lagi — ketiadaan itu tampaknya terkait timing/scroll, bukan varian halaman berbeda.
- Testimoni: tidak ada di halaman mana pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero homepage hitam (1 iframe, tidak playing) | hero hitam, 1 iframe di struktur, tidak ada yang playing (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Gambar Vision /about + hero /careers lambat lalu decode | Vision /about (adegan jalanan berpendar oranye, 1288×362) + hero /careers (a cartoon bear, 738×415) lambat lalu ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | 3 gambar kartu Liftoff /careers pending | masih pending di view terakhir (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Transisi .2s ease-in-out (paling umum) | 0.2s (terukur di CSS, 22 aturan) | ease-in-out | terverifikasi |
| 5 | Transisi .4s ease-in-out | 0.4s (terukur di CSS, 8 aturan) | ease-in-out | terverifikasi |
| 6 | Transisi .25s ease / .3s linear/ease | 0.25s/0.3s (terukur di CSS) | ease; linear/ease | terverifikasi |
| 7 | indeterminate | 2.1s (terukur di CSS) | cubic-bezier(0.65,0.815,0.735,0.395) infinite | terverifikasi |
| 8 | indeterminate-short | 2.1s (terukur di CSS) | cubic-bezier(0.165,0.84,0.44,1) infinite | terverifikasi |
| 9 | spinner | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 10 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner = panel + tombol (tidak didismiss); tombol tidak menjalankan aksi di replika.
- Iframe "Life at Rivulet Ceramics One" /careers = panel berlabel + tombol Play (tidak dimainkan).
- Transisi cookie banner replika memakai 0.2s ease-in-out (terukur di CSS situs).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://rivuletceramicsone.example title "Page not found | Rivulet Ceramics One". 404: H1 terlihat "SOMETHING WENT WRONG". Body text adalah permintaan maaf singkat + link ke homepage (kata-kata persis tidak tercatat). H2 hanya di struktur: "Main navigation", "Footer", "Legal". Tidak ada cookie banner, tidak ada video/iframe. Template 404 render penuh, termasuk footer standar.
- /about — final URL https://rivuletceramicsone.example title "About | Rivulet Ceramics One". H1 terlihat "ABOUT". H2s "VISION" / "MISSION" / "PURPOSE" tanpa teks (overlay terlihat "VISION" / "REFRAME THE POSSIBLE"); pernyataan bullet-nya merangkum pushing boundaries, inspiring and empowering people, reframing what is possible, dan membangun perusahaan yang inklusif, berkelanjutan, dan adil. Gambar Vision (adegan jalanan berpendar oranye, 1288×362) lambat lalu ter-decode. H2 di bawah fold: "HISTORY" + section tim leadership, lalu "LEADERSHIP", "CREATIVE", "TECHNOLOGY & OPERATIONS", "PEOPLE & CULTURE", "FILM & EPISODIC", "ADVERTISING" (teks/nama tidak tercatat). H2 hanya di struktur: "Main navigation", "Breadcrumb", "Footer", "Legal". Cookie banner ada di halaman ini, TIDAK didismiss — muncul setelah jeda singkat (tidak ada di view otomatis pertama, terlihat beberapa detik kemudian).
- /blog — final URL https://rivuletceramicsone.example title "Page not found | Rivulet Ceramics One". 404, template identik dengan /pricing: H1 terlihat "SOMETHING WENT WRONG" + permintaan maaf singkat + link homepage. Tidak ada listing atau post blog. Tidak ada cookie banner, tidak ada video/iframe.
- /contact — final URL https://rivuletceramicsone.example title "Contact | Rivulet Ceramics One". H1 terlihat "CONTACT". H2 "OUR STUDIOS" di bawah fold. H3 di top untuk tiap kota studio, H4 untuk departemen (nama departemen tidak tercatat). Tidak ada formulir kontak yang terlihat di top; ada link "Our Studio Locations". Email departemen: "hello@rivuletceramicsone.example", "hello@rivuletceramicsone.example", "hello@rivuletceramicsone.example", "hello@rivuletceramicsone.example", "hello@rivuletceramicsone.example", "hello@rivuletceramicsone.example". 7 studio: London — "10 Example Street, London, EX1 0AA", "+44 (0)20 0000 0000", "hello@rivuletceramicsone.example"; Montréal — "100, boulevard Exemple, Montréal, QC, X0X 0X0", "+1 514 000 0000", "hello@rivuletceramicsone.example"; Chicago — "100 Example Ave., Chicago, IL 00000", "+1 312 000 0000", "hello@rivuletceramicsone.example"; Los Angeles — "100 Example Blvd, Suite 1, Santa Monica, CA 00000", "+1 310 000 0000", "hello@rivuletceramicsone.example"; New York — "100 Example Avenue, 7th Floor, New York, NY 00000", "+1 212 000 0000", "hello@rivuletceramicsone.example"; Mumbai — "Unit No. 1, 4th Floor, Example Industrial Park, Plant 1, Example Marg, Mumbai 400000", "+91 22 0000 0000", "hello@rivuletceramicsone.example"; Melbourne — "100 Example Street, South Melbourne, VIC 0000", "+61 3 0000 0000", "hello@rivuletceramicsone.example". Tidak ada cookie banner. Di top: 0 decoded, 0 pending gambar (gambar studio di bawah fold).
- /careers — final URL https://rivuletceramicsone.example title "Careers | Rivulet Ceramics One". H1 terlihat "CAREERS". H2 terlihat "START YOUR JOURNEY" + "YOUR FIRST STEPS INTO THE INDUSTRY"; H2 "LIFE AT Rivulet Ceramics One" di struktur di bawah fold. H2 hanya di struktur: "Main navigation", "Breadcrumb", "Footer", "Legal". Jumlah lowongan: 10 London, 4 New York, 4 Montreal, 2 Mumbai, 1 Melbourne, 2 Los Angeles, 2 Chicago (judul peran tidak tercatat) + link "View all jobs". H3s "INTERNSHIPS", "APPRENTICESHIP", "PRO", "EDUCATION HUB", "MEET THE TEAM"; rute Liftoff internship/apprenticeship/Pro; Education Hub menawarkan resource untuk school leavers, lulusan universitas, dan lainnya; link "Meet the team" ke tim rekrutmen global. Iframe "Life at Rivulet Ceramics One | Rivulet Ceramics One" dengan tombol Play terlihat + thumbnail hitam = panel, TIDAK dimainkan. Hero /careers (a cartoon bear mencondongkan topi merahnya, 738×415) lambat lalu ter-decode; 3 gambar kartu Liftoff masih pending di view terakhir (placeholder abu-abu gelap, kartu pertama hanya sebagian menampilkan logo "LIFTOFF"). Tidak ada cookie banner.

## 10. FOOTER
- Semua halaman: link studio "London", "Montréal", "Chicago", "Los Angeles", "New York", "Mumbai", "Melbourne" + link legal "Sustainability", "Anti Slavery Statement", "Cookies & Privacy", "Terms & Conditions", "Supplier Code of Conduct" + "Site by Netting" + tiga link sosial hanya sebagai "What" di struktur (ikon, tidak berlabel). TANPA email/alamat/telepon di footer.

## 11. ALUR PENGGUNA
- Redirect: tidak tercatat redirect.
- 404: /pricing dan /blog.

## 12. YANG BELUM PASTI
- 3 &lt;iframe&gt; di HTML mentah vs 1 yang teramati — dicatat di sini, TIDAK dibangun sebagai iframe tambahan, menunggu verifikasi Moy.
- 0 &lt;video&gt; mentah; 15 &lt;img&gt;; 0 USD.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16.
- Animasi replika memakai durasi terukur dari CSS situs; tidak ada nilai animasi karangan.
