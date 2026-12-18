# SPESIFIKASI REPLIKA — Cinder Works 34 (#855, SiteInspire, batch 171)

## 1. IDENTITAS
- Situs: Cinder Works 34 — https://cinderworks34.example
- Nomor: #855 (fase 2 SiteInspire)
- Folder: `siteinspire/Cinder Works 34/`
- Judul tab homepage: "Award Winning Brand Design Agency | Cinder Works 34"

## 2. RINGKASAN
Cinder Works 34 adalah brand design agency (London & New York) — homepage H1 "Dive Deeper. Surface Brilliance.", hero carousel 3 slide (BYOMA, McDonald’s, Seedlip) yang auto-rotate antar capture, work carousel (Absolut Haring, Skinny Pop, Driscoll’s, Hum, CVS, Lucozade), "The Latest" (8 item), client list 73 item (hanya 7 nama yang tercatat di laporan yang dibangun), FAQ ("Where are you based?" expanded), footer "© Cinder Works 34 1992 - 2026", Certified B Corporation. /pricing dan /blog 404 (H1 "Oops! That page can’t be found."); /about TANPA H1 (H2 "No grit, no Cinder Works 34."); /contact H1 "Ready to dive deeper? Studios in London and New York. Let’s talk."; /careers H1 "We are the Pearlfishers.". TANPA harga di halaman mana pun; TANPA video/iframe di halaman mana pun; TANPA section testimoni. Bagian atas semua sub-halaman tampil area gelap kosong di screenshot pertama padahal heading ada di konten halaman.

## 3. STRUKTUR NAVIGASI
- Header: logo "Cinder Works 34."; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: "© Cinder Works 34 1992 - 2026", Privacy Policy, Cookie Policy, LinkedIn/Instagram, Certified B Corporation logo, wordmark besar "Cinder Works 34".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #f7f7f7 (body bg), #32373c, #000000, #abb8c3, #ffffff, #f78da7, #cf2e2e, #ff6900, #fcb900, #7bdcb5, #00d084, #8ed1fc.
- Font (terminal): Inter (body), Roboto (headings); fallback -apple-system, "Open Sans".
- Ukuran teks (terminal): font-size tersering 14px, 18px, 16px, 26px, 20px, 30px, 40px, 12px; radius 8px, 999px, 9999px, 10px, 50%, 4px, 99px; breakpoint max-width 767 / 1024 / 360 px, min-width 768px; container max-width 1024px; hero banner rasio 16/9; hero image 1904×1071.
- Durasi/easing (terminal): gradientShift 8s ease infinite; moveBackground 10s alternate infinite; transisi block-size .3s ease + content-visibility .3s ease allow-discrete, transform .3s ease, transform .4s ease, opacity .4s, background 0.2s + border-color 0.2s, transition-delay .6s; keyframes Gutenberg (fade-in, rotate, pulse, shake, fade-out, skeleton-pulse, fade-in-scale) + "scale" 0%→100% transisi 300ms ease-in-out.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Dive Deeper. Surface Brilliance." + carousel 3 slide (BYOMA, McDonald’s, Seedlip).
2. H2 "Dive into new possibilities. We go deep into insights, strategy, culture, and craft. To raise your brand's influence, impact, and ambitions."
3. "Our work": Absolut Haring, Skinny Pop, Driscoll’s, Hum, CVS, Lucozade.
4. "Latest from the studio" / H2 "The Latest": 8 item (lihat §7).
5. "Our clients": 7 nama tercatat (dari 73 item).
6. H2 "FAQs": item pertama "Where are you based?" expanded.
7. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing sendiri adalah 404.
- Stats: client list 73 item (hanya 7 nama tercatat di laporan yang dibangun).

## 7. DETAIL HOMEPAGE
- H1: "Dive Deeper. Surface Brilliance."
- H2: "Dive into new possibilities. We go deep into insights, strategy, culture, and craft. To raise your brand's influence, impact, and ambitions.", "The Latest", "FAQs".
- H3: item work (Absolut Haring, Skinny Pop, Driscoll’s, Hum, CVS, Lucozade); FAQ "Where are you based?" expanded (isi jawaban tidak tercatat).
- "The Latest": Rosalind Michaluk for Happi Magazine; Matt Sia on AI and Creative Instinct; Chloé Templeman at London Packaging Week; Dieline on InDepth: Private Label; Natalie Prout joins Cinder Works 34 LDN; Introducing InDepth: Private Label; SXSW London: No Grit. No Pearl.; InDepth: The Future Face of Beauty.
- Loading: hero image pending saat load pertama (1904×1071), hero tampil tekstur gelap berbutir + band berwarna, tanpa foto bawah air; kemudian termuat sebagai penyelam bawah air di dalam sorotan cahaya. Saat scroll, gambar kartu work dan "The Latest" tampil area gelap berbutir kosong, hanya judul proyek/artikel + category pills terlihat; client-logo row tampil blank dengan 7 logo pending sekaligus (McDonald’s, ALDI, Beiersdorf, The Hershey Company, Driscoll’s, T-Mobile, AB InBev dari daftar 73 item). Setelah reload view footer: 4 decoded, 0 pending. Tidak ada gambar unavailable.
- Animasi/gerakan: hero carousel auto-rotate antar capture (McDonald’s fries, lalu BYOMA products; band bawah pink, lalu merah saat kembali); lingkaran putih besar kadang muncul di atas header kiri atas, menutupi sebagian logo "Cinder Works 34." di satu capture dan tidak ada di capture berikutnya; area work/latest/client adalah carousel/marquee dengan kontrol Previous/Next.
- Reload: satu reload; cookie banner tetap hadir di footer.
- Cookie banner: HADIR, tidak di-dismiss. Teks "We value your privacy" — "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies." Tombol: Customise / Reject All / Accept All. Tetap hadir setelah reload di footer. DOM juga berisi tombol "Manage Consent".
- Video/iframe: tidak ada di halaman mana pun yang dikunjungi.
- Testimoni: tidak ada section testimoni; tidak ada nama testimoni.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel auto-rotate | hero auto-rotated antar capture (McDonald's fries → BYOMA products; band bawah pink → merah) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | gradientShift | 8s (terukur di CSS) | ease infinite | terverifikasi |
| 3 | moveBackground | 10s (terukur di CSS) | alternate infinite | terverifikasi |
| 4 | Transisi transform | .3s / .4s (terukur di CSS) | ease | terverifikasi |
| 5 | Transisi opacity | .4s (terukur di CSS) | tidak tercatat | terverifikasi |
| 6 | Transisi background + border-color | 0.2s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | Lingkaran putih di atas logo | lingkaran putih besar kadang muncul di atas logo kiri atas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Hero image pending lalu termuat | hero image pending (1904×1071) lalu termuat sebagai penyelam bawah air (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Client-logo row pending (7 pending) | 7 logo pending sekaligus, area blank (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Carousel/marquee Previous/Next | kontrol Previous/Next; Previous disabled di posisi pertama (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero carousel: statis (3 slide terdaftar; interval rotasi tidak tercatat).
- Carousel/marquee work/latest/client: kontrol Previous/Next statis.
- FAQ: item pertama expanded (details open).
- Cookie banner: tombol tidak berfungsi (banner tidak di-dismiss saat observasi).

## 9. SUBPAGE
- /pricing — 404. Final URL https://cinderworks34.example (tanpa redirect). Title "Page not found - Cinder Works 34". H1 "Oops! That page can’t be found." H3 "404"; H3 "The Latest"; H2 "FAQs". Tanpa harga. Cookie banner: tidak ada di view yang ditangkap. Top viewport hanya header + area gelap berbutir kosong; heading 404 tidak terlihat di screenshot pertama. Kartu "The Latest" di bawah juga tampil area gambar gelap kosong.
- /about — redirect (trailing slash ditambah): /about/. Title "About Us | Brand Design in London & New York | Cinder Works 34". TANPA H1. H3 "Our story"; H2 "No grit, no Cinder Works 34."; H2 "The Latest"; H2 "FAQs". Cookie banner: tidak ada di view yang ditangkap. Top viewport hanya header + area gelap berbutir kosong, dengan lingkaran putih besar menutupi logo di kiri atas; teks "Our story" / "No grit…" tidak terlihat di screenshot pertama.
- /blog — 404. Final URL https://cinderworks34.example (tanpa redirect). Title "Page not found - Cinder Works 34". H1 "Oops! That page can’t be found." H3 "404"; H3 "The Latest"; H2 "FAQs". Tanpa listing blog/harga. Cookie banner: tidak ada di view yang ditangkap. Top viewport seperti /pricing: hanya header + area gelap berbutir kosong, lingkaran putih besar menutupi logo di kiri atas.
- /contact — redirect (trailing slash ditambah): /contact/. Title "Contact Us | Brand Design Experts | Cinder Works 34". H1 "Ready to dive deeper? Studios in London and New York. Let’s talk." H3 "Get in touch"; H2 "New York"; H2 "London"; H2 "FAQs". Top viewport area gelap kosong di atas dua foto studio (New York subway dan London Tube, satu dengan orang memegang kepala seperti gelembung iridescent); H1 tidak terlihat di screenshot pertama. Cookie banner: HADIR, tidak di-dismiss, teks/tombol sama seperti homepage.
- /careers — redirect (trailing slash ditambah): /careers/. Title "Careers | Brand Designer Jobs | Cinder Works 34". H3 "Careers"; H1 "We are the Pearlfishers."; H2 "Ready to dive in?"; H2 "FAQs". Cookie banner: HADIR, tidak di-dismiss, teks/tombol sama seperti homepage. Top viewport hanya header + area gelap berbutir kosong; H1 tidak terlihat di screenshot pertama.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- /about, /contact, /careers masing-masing mendapat trailing slash; /pricing dan /blog tidak redirect dan mengembalikan halaman 404.

## 12. YANG BELUM PASTI
- Isi jawaban FAQ "Where are you based?" tidak tercatat — tidak dibangun.
- Nama klien selain 7 yang tercatat (dari 73 item) tidak tercatat — tidak dibangun.
- Judul item "The Latest" di halaman 404 tidak tercatat — hanya H3 "The Latest" yang dibangun.
- 3 &lt;video&gt; di HTML mentah homepage (autoplay muted loop background video, mis. DD_KA_Web_R1_03_CLEAN-1.mov, PF_KA_Web_R1_06_CLEAN.mov) — observasi browser tidak mendaftarkan video di halaman mana pun; TIDAK dibangun sebagai video, menunggu verifikasi Moy. 183 &lt;img&gt;; 0 iframe; 0 "USD".
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. (Koreksi Agot 28 Nov 2026: koordinator menulis 13; bacaan Agot: R1 hero auto-rotate interval tidak tercatat = tidak terisi (preseden Landor b170 R2); R7 lingkaran putih yang kadang muncul = anomali visual tanpa durasi = tidak terisi; R10 Previous disabled di posisi pertama = state kontrol statis, bukan fakta timing = tidak terisi.)
