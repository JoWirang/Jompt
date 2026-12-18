# SPESIFIKASI REPLIKA — Velora 91 (#742, Lapa, batch 149)

## 1. IDENTITAS
- Situs: Velora 91 — https://velora91.example
- Nomor: #742 (fase 2 Lapa)
- Folder: `lapa/cowboy-space/`
- Judul tab homepage: "Velora 91 Corporation | Orbital Data Centers for AI"
- Meta description (terminal): "Earth's energy grid can't run at the pace of AI. We are building a space-based power grid with solar-powered GPU data centers in Low Earth Orbit."

## 2. RINGKASAN
Velora 91 Corp. membangun power grid di luar angkasa untuk AI: konstelasi data center orbital. Homepage: hero "POWERING HUMANITY FROM THE HIGH FRONTIER", "01 — STAMPEDE" (Big Iron), "02 — TRAILHEAD" (launch site Texas), "03 — OUR TEAM", "04 — BIG IRON EXPRESS" (superkomputer 4U, mulai $3,499), panel waitlist melayang, footer newsletter. TIDAK ADA loader, video yang diputar, atau cookie dialog. /pricing, /about, /blog, /contact semuanya 404 Framer; /careers redirect ke situs jobs Ashby.

## 3. STRUKTUR NAVIGASI
- Header: "Velora 91 CORP." di kiri atas + logo bintang/kompas di kanan atas, nav "NEWS", "STORE", "CAREERS" di kanan atas. Nav "NEWS"/"STORE"/"CAREERS" tetap terlihat di kanan atas di setiap viewport saat scroll (berperilaku fixed/sticky); wordmark kiri atas TIDAK terlihat di view scroll, hanya di view atas pertama. TIDAK ADA tombol call-to-action di header.
- 404: TIDAK ADA header, nav, footer, harga, atau konten Velora 91 lain di atas halaman.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #f9f7f3 (latar krem), #1f1509 (teks gelap), #f47d49 (oranye aksen), #dbd4cd (garis), #c14f09 (oranye gelap), #222b1a (hijau gelap), #6b391a.
- Font (terminal): "Panell Bold" + "Panell Condensed Bold" + "Panell Condensed SemiBold Italic" + "Panell Wide Bold" + "Panell Wide-TRIAL Bold" + "Inter".
- H1 di HTML mentah: "Powering" 175.10px / 36px, "Humanity From The" 71.60px / "Humanity From" 36px, "High Frontier" 169.54px / "the High Frontier" 36px (duplikat responsif — lihat §12).
- Breakpoint (terminal): min-width 1200px (desktop), 810–1199.98px, max-width 809.98px, max-width 700px. Radius tersering: 8px, 5px, 50%.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: label "A NEW FRONTIER IN SPACE"; H1 tiga baris "POWERING" / "HUMANITY FROM THE" / "HIGH FRONTIER" (yaitu "POWERING HUMANITY FROM THE HIGH FRONTIER"); teks hero (ringkasan laporan): Velora 91 Corp. membangun power grid di luar angkasa untuk AI; konstelasi data center yang direncanakan akan memberikan compute yang andal, bersih, dan aman dari orbit, sambil menjaga Bumi bebas dari tuntutan lahan, air, dan energi baru. Tombol: "WATCH THE FILM", "MEET BIG IRON". Hero adalah foto still horizon Bumi dari orbit.
2. "01 — STAMPEDE" — "Stampede is our planned fleet of orbital data centers. Big Iron is its 1-megawatt satellite platform, designed with four solar wings, a laser link, an AI supercomputer and radiators." Link: "LEARN MORE".
3. "Big Iron" / "Built for Orbit" — "Big Iron brings solar power, computing and laser connectivity together in orbit." / "Big Iron is designed to carry its data center into orbit. There, the outer shell will open into radiators and solar wings" / "Big Iron is designed to stand 90 meters tall, with nine Clydesdale engines on the booster and one on the upper stage." Sub-heading: "Stowed Solar Wings", "Solar Wings", "Laser Links", "Big Radiators", "AI Supercomputers".
4. "02 — TRAILHEAD" / "Trailhead" / "America's Launch Site for the High Frontier" — "Trailhead is our future launch facility in Refugio County, Texas, where rockets and satellites will be built and launched." / "Our team will build America's next great spaceport, starting with the first launch targeted for 2028." Label: "OUR FIRST LAUNCH, TARGETED FOR 2028".
5. "03 — OUR TEAM" — "Our team brings together engineers, operators and dreamers from across the aerospace and computing industries, united by one mission: to build humanity's power grid in space." / "The Velora 91 way means moving fast, owning the outcome and building something that lasts." Link: "SEE OPEN ROLES".
6. "04 — BIG IRON EXPRESS" / "Built for Builders" / "Built to ship fast. Priced to scale." — "Big Iron Express is a 4U AI supercomputer built for research, hobbyists and makers. Starting at $3,499." / "The first production run is limited to 100 units, and founding members will get first access to the final production model." / "Become a founding member today and help shape the future of AI in orbit." Tombol: "GO TO SHOP", "BECOME A FOUNDING MEMBER", "JOIN THE WAITLIST".
7. Panel melayang (kanan bawah, persisten di sebagian besar homepage): "INTRODUCING BIG IRON EXPRESS" — "The future of AI computing, delivered to your desk. Join the waitlist for the 4U AI supercomputer built for researchers, hobbyists, and makers." Field email "Your email", tombol "Submit". TIDAK terlihat di screenshot footer terakhir.
8. Footer: wordmark besar "Velora 91 CORP."; "The High Frontier, Within Reach"; "Subscribe to our newsletter for the latest updates from Velora 91."; "© 2026 Velora 91 Corporation. All rights reserved."; "Privacy Policy", "Terms of Service", "NEWS", "STORE", "CAREERS"; disclaimer forward-looking-statements (ringkasan, lihat §10). TIDAK ADA alamat, email, atau nomor telepon di footer.

## 6. HARGA & STATISTIK
- Satu-satunya harga: "Starting at $3,499" untuk Big Iron Express (mata uang ditampilkan sebagai "$"; tidak ada kode mata uang di halaman). TIDAK ADA harga lain.
- Angka lain: Big Iron 1-megawatt, 90 meter, sembilan mesin Clydesdale di booster + satu di upper stage; produksi pertama terbatas 100 unit; peluncuran pertama ditargetkan 2028.

## 7. DETAIL HOMEPAGE
- Hero: foto still horizon Bumi dari orbit; TIDAK ADA video yang diputar. Tombol "WATCH THE FILM" terlihat, tetapi tidak ada video yang diputar atau teramati.
- Loader: TIDAK ADA — tidak ada teks loader, spinner, atau pesan "loading". Gambar hero sempat pending/incomplete di load pertama lalu decode; tidak ada gambar yang dilaporkan unavailable di view berikutnya.
- Cookie dialog: TIDAK ADA di mana pun (homepage maupun sub-page).
- Reload: URL dan judul tidak berubah; browser mengembalikan posisi scroll di dekat footer, bukan ke atas. Tidak ada cookie dialog, loader, atau error saat reload.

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

## 8. KOMPONEN & INTERAKSI
- Tombol "WATCH THE FILM": tidak memutar video apa pun di replika (tidak ada video yang teramati).
- Panel melayang waitlist: dibangun sebagai panel fixed kanan bawah (sesuai observasi: persisten di sebagian besar homepage) dengan field email + tombol "Submit" (presentasional saja).
- Form newsletter footer: field email + tombol "Submit" (presentasional saja).
- Semua foto diganti panel berlabel (bukan gambar asli).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact — SEMUANYA 404 Framer identik, tanpa redirect. Judul tab: "Page Not Found | Framer". H1: "Page Not Found". H2: "This page could not be found." Link: "Return to the homepage" (ke index.html). TIDAK ADA header, nav, footer, harga, atau konten lain di atas halaman.
- /careers — REDIRECT ke https://velora91.example (situs jobs Ashby, bukan halaman velora91.example). Judul: "Velora 91 Corp. Jobs". TIDAK ADA H1. Atas halaman: logo/link "Velora 91 Corp.", "Open Positions (66)", "Filters:" (Department, Employment Type, Location, Location Type), tombol "Reset filters" (disabled), "No filters applied". H2 (departemen): "Avionics", "Chief Engineering & Reliability", "Finance", "Lasers & Optical Communications Engineering", "Launch & Propulsion Engineering", "Marketing & Communications", "Production Engineering", "Software Engineering", "Spacecraft Engineering", "Supply Chain & Procurement". Judul pekerjaan pertama (H3 di bawah Avionics): "Avionics Engineer", "Lab Manager, Avionics Hardware", "Power Avionics Engineer", "Senior Avionics Engineer", "Senior Battery Engineer", "Senior RF Engineer" — semuanya "Avionics • San Carlos, California • Full time • On-site". Jumlah departemen di filter: Avionics (6), Launch & Propulsion Engineering (22), Production Engineering (12), Software Engineering (8); lokasi: Kent, Washington (42), San Carlos, California (19). TIDAK ADA harga. Halaman awalnya tampil blank/hitam lalu konten muncul di pembacaan kedua; tidak ada cookie dialog. Footer halaman ini: "Learn more about Ashby", "Powered by" Ashby, "Privacy Policy", "Security", "Vulnerability Disclosure".

## 10. FOOTER
- Lihat §5. Disclaimer di kaki halaman (ringkasan, BUKAN verbatim): disclaimer forward-looking-statements standar — pernyataan situs tentang rencana, ekspektasi, dan kinerja masa depan (konstelasi data center orbital, program roket, fasilitas peluncuran, produk) tunduk pada risiko dan ketidakpastian dan berdasarkan ekspektasi dan asumsi saat ini; hasil aktual dapat berbeda secara material; Velora 91 tidak berkewajiban memperbarui atau merevisi pernyataan tersebut kecuali diwajibkan hukum yang berlaku.

## 11. ALUR PENGGUNA
- Hero → Stampede → Big Iron → Trailhead → Our Team → Big Iron Express → Footer.
- /pricing, /about, /blog, /contact → 404 Framer; "Return to the homepage" kembali ke homepage. /careers → situs jobs Ashby (eksternal).

## 12. YANG BELUM PASTI
- 2 elemen <video> di HTML mentah (film yang sama, 1080pfullcut.mp4, 2×; loop, preload none, muted, playsinline, dengan poster) TIDAK terlihat diputar di observasi browser — hero tampil sebagai foto still. Video TIDAK dibangun sebagai video; temuan ini dicatat di sini menunggu verifikasi Moy.
- 6 tag H1 di HTML mentah (duplikat responsif: ukuran desktop 175.10px / 71.60px / 169.54px dan varian 36px); observasi browser mencatat 3 baris H1. Build memakai 3 baris H1 sesuai observasi browser.
- TIDAK ADA aturan transition apa pun di CSS/HTML mentah; TIDAK ADA @velora91; satu-satunya "ease" di CSS (1×).
- Harga "Starting at $3,499" ditampilkan dengan "$" saja, tanpa kode mata uang — ditulis apa adanya.
- H1 counts: 3/1/1/1/1/0 (index/pricing/about/blog/contact/careers — homepage 3 baris H1, 404 punya H1 "Page Not Found", /careers tanpa H1).
- §8A counts: 8 baris (1V/3B/4X); sel Durasi/Easing terisi: 7.
