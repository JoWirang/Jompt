Bangun ulang website PulseGrid agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — PulseGrid

- URL: https://pulsegrid.example
- Jenis situs: Company profile / platform analitik budaya kerja (SaaS B2B) — BANYAK HALAMAN (homepage + contact + careers termuat; pricing/about/blog 404)
- Tanggal observasi: 27 Nov 2026 (03:23–03:25 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: PulseGrid
- URL: https://pulsegrid.example
- Jenis situs: Company profile / platform analitik budaya kerja (SaaS B2B)
- Tanggal observasi: 27 Nov 2026 (03:23–03:25 +03), viewport desktop 1919×998
- Judul halaman: "Culture Index | PulseGrid"

## §2. PETA SITUS

BANYAK HALAMAN. Homepage + /contact + /careers termuat; /pricing, /about, /blog adalah 404 yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 (kartu "404 ERROR") |
| About | /about | 404 (identik) |
| Blog | /blog | 404 (identik) |
| Contact | /contact | Termuat (form) |
| Careers | /careers | Termuat (tanpa daftar lowongan) |

- Nav header: "HOME", "SOLUTIONS", "PRODUCTS", "RESULTS", "CAREERS", "LOGIN", tombol biru gelap "LET'S TALK". "HOME" di-highlight biru di homepage; "CAREERS" di-highlight di halaman careers.
- Footer sama di homepage, contact, careers dan halaman 404.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Navy gelap | #12284B | Tombol, aksen, heading |
| Hitam | #111111 | Heading besar |
| Abu-abu gelap | #555555 | Body copy |
| Merah | #D22630 | Aksen kecil, panah, tagline logo |
| Biru muda | #7FA8D9 | Tombol "Accept All" dialog cookie |
| Pastel pink/kuning/biru/hijau | #F2C6CE / #F5DE8A / #BFD4EC / #BFE3C6 | Bar slider, titik-titik |
| Biru-abu pucat | #E8EEF4 | Panel "TOTAL SOLUTION", panel peringatan fraud |

## §4. TIPOGRAFI

- Heading sans-serif besar, tebal, condensed, huruf kapital; body copy sans-serif lebih kecil, lebih ringan, sentence-case; label eyebrow huruf kapital kecil berjarak dalam warna biru atau merah; tombol sans-serif huruf kapital kecil.
- Nama font dan nilai hex persis tidak terverifikasi.

## §5. LAYOUT UMUM

- Halaman satu kolom terpusat yang lebar dengan ruang putih besar; header tetap di atas; hero foto full-width; section slider dua kolom teks/grafik; section empat item dalam baris/grid dengan potret melingkar; pita call-to-action gelap yang pendek; footer dua kolom (logo dan strapline di kiri, tautan nav di kanan). Halaman 404 minimal: satu kartu terpusat di atas latar hampir putih.

## §6. URUTAN SECTION PER HALAMAN

- Homepage: garis multicolor tipis → header → hero → slider "EXECUTIVE ADVISORY + APPLIED ANALYTICS" → "THE TOTAL SOLUTION" / "WHEN TALENT FITS, SCALING HAPPENS" → pita CTA gelap "TAKE THE FIRST STEP" → footer. Dialog cookie "Cookie Preferences" terpasang di tengah viewport di semua halaman.
- Contact: header → eyebrow "CONTACT US" / "WE ARE HERE TO HELP" → heading "LET US KNOW HOW WE CAN HELP" → copy + form → footer (+ dialog cookie).
- Careers: header → hero foto → section "CAREERS" / "WORK WITH PEOPLE WHO BELIEVE PEOPLE DRIVE PERFORMANCE." → section "JOIN OUR TEAM" → panel peringatan fraud → footer (+ dialog cookie).
- Halaman 404 (×3): kartu putih terpusat (pill "404 ERROR" + "This page isn't available." + tombol "Return to Homepage") + footer; TIDAK ADA nav header.

## §7. PER SECTION

### Homepage — garis atas + header

- Garis multicolor tipis di paling atas (merah, kuning, biru, hijau, abu-abu, ungu, biru muda).
- Bar putih di bawahnya. Kiri atas: logo "Culture Index" — figur biru bergaya, "PulseGrid" berwarna merah di bawah, dengan panah merah. Gambar logo lambat di-render saat load pertama dan saat reload (dilaporkan pending, lalu ter-decode), jadi kosong di screenshot paling awal.
- Nav kanan atas: "HOME", "SOLUTIONS", "PRODUCTS", "RESULTS", "CAREERS", "LOGIN", tombol biru gelap "LET'S TALK". "HOME" tampak di-highlight biru di homepage.

### Homepage — hero

- Foto besar interior kantor modern — dinding kaca, kursi meeting dan seseorang di meja di kanan — dengan overlay grafis titik-titik kecil berwarna dan panah merah (foto diganti panel berlabel di replika).
- Eyebrow "PulseGrid"; heading "SCALE YOUR BUSINESS WITH THE RIGHT TALENT"; sub-line "REAL ADVISORS·PROVEN DATA·MEASURABLE RESULTS".
- Dua tombol: "REQUEST FREE DIAGNOSTIC" (biru gelap solid) dan "EXPLORE APPROACH" (outlined).
- Tidak ada statistik, logo klien, testimoni atau harga yang terlihat di hero.

### Homepage — slider "EXECUTIVE ADVISORY + APPLIED ANALYTICS"

- Tampak seperti slider/carousel, bukan grid statis. Tampilan yang terlihat: "TALENT THAT DRIVES RESULTS" di kiri, dengan copy "Culture Index uses proven behavioral data—applied by experienced advisors—to put the right talent in the right roles and drive measurable business results", dan "STRONGER PROFIT" dalam huruf besar di kanan dengan bar horizontal pastel (pink, kuning, biru, hijau).
- Di bawah ada track horizontal dengan empat titik berwarna (pink, biru gelap, hijau, kuning) dan panah menunjuk ke kanan.
- Empat kontrol slide (teks halaman): "Go to Sales That Produce", "Go to Stronger Profit", "Go to Leaders Who Deliver", "Go to Talent That Performs"; fragmen "SALES THAT PRODUCE", "STRONGER PROFIT", "LEADERS WHO DELIVER", "TALENT THAT PERFORMS".
- Slider tidak diklik, jadi slide mana yang default dan apakah auto-advance tidak terverifikasi — replika pakai kontrol manual, jangan klaim autoplay. Slide default replika: "TALENT THAT DRIVES RESULTS" + "STRONGER PROFIT" sebagaimana tampilan yang terlihat.

### Homepage — "THE TOTAL SOLUTION" / "WHEN TALENT FITS, SCALING HAPPENS"

- Copy diringkas: ketika setiap hire dinilai terhadap benchmark perilaku, setiap leader memahami timnya, dan setiap keputusan terlacak ke hasil, hasil menjadi dapat diulang.
- Empat item:
  - "BEHAVIORAL DATA" — "Decades of validated behavioral science mapping how talent thinks, leads, and performs."
  - "EXPERT ADVISORY" — "Real advisors — not algorithms — who turn data into decisions that stick."
  - "STRATEGIC ALIGNMENT" — "Every talent decision tied directly to revenue, retention, and growth."
  - "REPEATABLE GROWTH" — "More consistent performers. Fewer costly mis-hires. Margins that compound."
- Foto potret melingkar (pria berjas gelap dan wanita berblazer gelap, plus potret lain sebagian terlihat di tepi section) berada di atas/di samping item-item ini (diganti panel berlabel di replika).

### Homepage — pita CTA gelap "TAKE THE FIRST STEP"

- Heading "BUILD THE TEAM THAT SCALES YOUR BUSINESS"; "Objective data. Expert guidance. Talent that drives results."
- Tombol/tautan: "REQUEST A DIAGNOSTIC" dan "SEE REAL RESULTS".
- Section berlatar gelap di teks halaman; di screenshot tengahnya tertutup dialog cookie.

### Homepage — footer (sama di homepage, contact, careers, 404)

- Logo lagi; "A disciplined, data-informed approach to hiring, leadership, and culture strategy for organizations that want to scale with confidence."
- "Call +1 816-361-7575 for sales or support."
- Nav: "HOME", "SOLUTIONS", "PRODUCTS", "RESULTS", "CAREERS", "CONTACT US", "VALIDITY", "LOGIN"; tautan "FREE DIAGNOSTIC".
- "© 2026 Culture Index. All rights reserved.", "Website Terms & Conditions", "Privacy Notice", "Manage Cookies".
- Tidak ada alamat pos, alamat email atau alamat Leawood, Kansas yang terlihat di footer atau di halaman mana pun yang diamati — JANGAN tampilkan alamat Leawood.

### Dialog cookie (di SEMUA halaman, tidak disentuh)

- "Cookie Preferences" — "We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. Please choose your preferences below."
- Kategori "Functional / Essential" (Enabled, fixed), "Analytics / Tracking" (Disabled terpilih), "Marketing" (Disabled terpilih).
- Tombol "Reject All", "Confirm Choices", "Accept All". Tombol "Accept All" berwarna biru muda; "Reject All" dan "Confirm Choices" berwarna navy gelap.
- Dialog terpasang di TENGAH viewport saat scrolling di setiap halaman — replika WAJIB tampilkan dialog persis sebagaimana terlihat, tidak disentuh (tombol tidak berfungsi).

### Contact (/contact — termuat)

- Judul "Contact Us | Culture Index". Nav header seperti homepage, dengan "LET'S TALK".
- Eyebrow "CONTACT US", "WE ARE HERE TO HELP", heading "LET US KNOW HOW WE CAN HELP".
- Copy: "We will be in touch soon. Please call us on +1 816-361-7575 or complete the form below, so that we can help you with your inquiry."
- Form (tidak diisi atau dikirim) di panel abu-abu pucat, semua field bertanda *: "First Name*", "Last Name*", "Company Name*", "Company Website*", "Email Address*", "Phone Number*", "How Can We Help?*" (dropdown menampilkan "Select", opsi dari teks halaman: "Login Information", "Software Help", "Billing Question", "Question for Executive Advisor", "Scheduling Question", "Other"), "Please Provide Additional Details*" (placeholder "Hi there, I'm reaching out because ..."), checkbox "I am an existing Culture Index client needing technical or customer support.", tombol "SUBMIT REQUEST".
- Tidak ada foto yang terlihat jelas di hero contact dalam screenshot; panel form mendominasi halaman.

### Careers (/careers — termuat)

- Judul "Careers | Culture Index". "CAREERS" di-highlight di nav header.
- Foto hero (lebar, area 1904×470, lambat loading) orang-orang di kantor/meeting yang terang, dengan eyebrow "CAREERS AT CULTURE INDEX" dan heading "HELP LEADERS UNLOCK PERFORMANCE".
- Section "CAREERS" / "WORK WITH PEOPLE WHO BELIEVE PEOPLE DRIVE PERFORMANCE." Copy diringkas: orang adalah kekuatan pendorong di balik setiap bisnis yang sukses; tim membantu leader membuka performa dengan menyelaraskan orang yang tepat dengan peran yang tepat; pelamar yang termotivasi oleh pekerjaan bermakna, kolaborasi dan lingkungan berkinerja tinggi mungkin menemukan tempat yang tepat di sini; "Explore our current opportunities and discover how you can make an impact."
- Tombol "VIEW OUR OPEN POSITIONS" (tidak diklik, jadi tidak ada daftar lowongan yang terlihat) — JANGAN karang peran apa pun.
- Section "JOIN OUR TEAM" — "Meaningful work. Strong collaboration. Real impact." — "We're looking for people who care deeply about performance, teamwork, and helping businesses grow by making better talent decisions."
- Panel abu-abu pucat memperingatkan: "FRAUDULENT JOB OFFERS AND OTHER HIRING FRAUD SCHEMES" / "STAY ALERT DURING THE HIRING PROCESS." — "Culture Index wants you to be aware of an increasing number of hiring fraud schemes delivered across many platforms. These schemes may create disappointing experiences for people interested in careers with us. Learn more" — dengan dua kartu putih kecil "Awareness / PROTECT YOUR SEARCH" (merah) dan "Trust / VERIFY OPPORTUNITIES" (biru).
- Tidak ada judul pekerjaan, lokasi atau gaji yang terlihat di halaman careers sebagaimana diamati.

### Halaman 404 (×3: /pricing, /about, /blog)

- Kartu putih terpusat di atas latar abu-abu sangat pucat: pill "404 ERROR", heading "This page isn't available.", "The page you're looking for may have moved, been removed, or the link may be outdated. Let's get you back to Culture Index.", tombol "Return to Homepage" (sebagian tertutup dialog cookie).
- Tidak ada nav header yang terlihat di halaman ini; hanya footer seperti di atas.

## §8. KOMPONEN & INTERAKSI

- Dialog cookie terpasang di tengah viewport saat scrolling di setiap halaman (tidak disentuh).
- Slider homepage: track 4 titik berwarna + panah; tidak ada pergantian slide, autoplay atau transisi yang teramati; tidak diklik.
- Gambar logo dan hero lambat di-render (pending lalu ter-decode).
- Tidak ada animasi scroll yang teramati secara jelas; konten tampak statis saat halaman di-scroll.
- Tidak ada video autoplay atau video player di halaman mana pun.
- Efek hover tidak dites.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Dialog cookie tetap di tengah viewport | Scroll | Dialog "Cookie Preferences" tetap terpasang di tengah viewport saat scrolling di setiap halaman | tidak tercatat | Terverifikasi |
| 2 | Gambar logo/hero lambat di-render | Page load | Gambar logo dilaporkan pending lalu ter-decode; kosong di screenshot paling awal | tidak tercatat | Terverifikasi |
| 3 | Slider 4 slide | Klik kontrol / otomatis | Track 4 titik berwarna + panah terlihat; tidak ada pergantian slide atau autoplay yang teramati; tidak diklik | bar berwarna slider (ci-rail) 5s cubic-bezier(.4,0,.2,1) infinite alternate; pergantian slide sendiri tidak ada durasi di CSS | BELUM terverifikasi |
| 4 | Animasi scroll konten | Scroll | Tidak ada animasi scroll yang teramati secara jelas; konten tampak statis saat di-scroll | 0.8s ease-out (opacity + transform, reveal umum); fade-up 0.6s ease-out (section Total Solution) | BELUM terverifikasi |
| 5 | Efek hover | Hover | Hover tidak dites saat observasi | 200ms ease-in-out (umum); 150ms cubic-bezier(.4,0,.2,1) (warna) | BELUM terverifikasi |
| 6 | Loader / spinner | Page load | TIDAK ADA spinner atau grafik loader yang terlihat | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulsegrid.example — dicek terminal 27 Nov 2026, homepage 110.081 byte, CSS 1 file, total 206.215 karakter (+ 9 blok <style> inline, 54.726 karakter).
- Font: Source Sans 3 + Roboto Condensed (Google Fonts); Material Icons. File woff2: sourcesans3 + robotocondensed (fonts.gstatic.com).
- Warna token: biru #1779ff (56×), merah #cd173f, #2563eb, teks #111827, kuning #feca1f / #ffd602, hijau #05aa4f, biru gelap #234b8a / #265eab, ungu #743c97.
- Prompt box / elemen utama: tidak ada prompt box; transisi umum tombol/tautan 200ms ease-in-out; H1 hero inline style color #ffffff + text-shadow.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi umum (tombol/tautan) | 200ms | ease-in-out | CSS (24×) |
  | Transisi warna | 150ms | cubic-bezier(.4,0,.2,1) | inline style (e11-transition-colors) |
  | Hero entrance teks (hv-text-up) | 750ms, delay 350ms | ease-out | inline style |
  | Hero panel masuk kiri/kanan (hv-enter-left/right) | 850ms, delay 100/250ms | ease-out | inline style |
  | Hero float (hv-float-a/b) | 7s / 8s, infinite | ease-in-out | inline style |
  | Bar berwarna slider (ci-rail, ci-pass) | 5s, infinite alternate | cubic-bezier(.4,0,.2,1) | inline style |
  | Reveal umum (opacity + transform) | 800ms | ease-out | CSS |
  | Fade-up section Total Solution (ts-fade-up) | 600ms, delay 400–700ms | ease-out | inline style |
  | Scale-in visual (ts-scale-in) | 700ms, delay 100ms | ease-out | inline style |
  | Expand max-height (0→500px) | 1s | ease-in-out | CSS |
  | Spinner (e11-spin) | 1s, linear infinite | linear | CSS |
  | Pulse (e11-pulse) | 2s, infinite | cubic-bezier(.4,0,.6,1) | CSS |
  | FadeIn / fadeUp | 1s / 2s | ease-in-out / ease-in | CSS |
- Layout & mobile: container max-w-7xl / 1360px; H1 34px HP / 44px sm / 58px md / 90px lg; grid-cols-2; breakpoint min-width 640/768/1024/1280/1536, max-width 640/768; prefers-reduced-motion TIDAK ADA (0 aturan).
- Yang BELUM TERAMATI: durasi dialog cookie (tidak ada aturan khusus cookie di CSS); durasi load gambar logo/hero (decode gambar, bukan CSS); durasi pergantian slide slider (tidak ada di CSS); tidak ada loader di CSS (e11-spin 1s ada tapi tidak terikat loader); H1 kedua "TALENT THAT DRIVES RESULTS" 32px/44px/52px/62px.

## §9. ALUR

- Form contact: isi field bertanda * → pilih "How Can We Help?" → centang checkbox klien (opsional) → "SUBMIT REQUEST". Form tidak diisi atau dikirim saat observasi.
- Tombol "VIEW OUR OPEN POSITIONS" di careers tidak diklik — tidak ada daftar lowongan yang terlihat.
- Tidak ada keranjang/checkout.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA harga, jumlah mata uang, biaya, gaji atau angka biaya di mana pun. Satu-satunya angka: nomor telepon "+1 816-361-7575", label "404 ERROR", tahun copyright "© 2026". Kata "PROFIT" muncul sebagai headline tanpa angka.
- TIDAK ADA alamat pos, alamat email atau alamat Leawood, Kansas di halaman mana pun.
- TIDAK ADA daftar lowongan di halaman careers.
- TIDAK ADA nav header di halaman 404.
- TIDAK ADA loader/spinner, video autoplay, atau video player.
- TIDAK ADA statistik, logo klien atau testimoni di hero.

## §12. YANG BELUM PASTI

- Slide default slider dan apakah auto-advance — tidak terverifikasi (tidak diklik).
- Tujuan tautan nav header/footer (SOLUTIONS, PRODUCTS, RESULTS, VALIDITY, LOGIN, FREE DIAGNOSTIC), tombol hero, "Learn more" di panel fraud careers, "Return to Homepage" di 404, dan "Website Terms & Conditions" / "Privacy Notice" — tidak diklik.
- Beberapa wording homepage (terutama heading "TOTAL SOLUTION" dan pita CTA akhir) dan tombol "Return to Homepage" di 404 dibaca dari teks halaman karena tertutup dialog cookie, bukan sepenuhnya terlihat di screenshot.
- Lokasi Leawood, Kansas dalam brief penugasan tidak terverifikasi — tidak ada alamat yang muncul.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
