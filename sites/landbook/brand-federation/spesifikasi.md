# SPESIFIKASI REPLIKA — Camber Design Digital

- URL: https://camberdesigndigital.example
- JENIS SITUS: Situs perusahaan — konsultan strategi & branding
- Tanggal observasi: 27 Nov 2026 (11:06–11:08 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hilang saat scroll (tidak sticky) | Scroll | Header hanya terlihat di paling atas; setelah scroll setengah layar header tidak lagi terlihat di screenshot mana pun saat scroll ke bawah; terlihat lagi setelah kembali ke atas | Tidak ditiming | Terverifikasi |
| 2 | Hero blank putih lalu tampil | Load | Saat load pertama hero hampir seluruhnya blank putih di 2 screenshot pertama (hanya teks "Contact Us" / "Get Started" yang samar); hero pita oranye baru muncul setelah scroll setengah layar. Setelah reload hero tampil penuh saat kembali ke atas | Tidak ditiming | Terverifikasi |
| 3 | Cookie dialog menutupi konten tengah saat scroll | Scroll | Kartu cookie putih di tengah-bawah viewport tetap di posisi yang sama selama scroll dan berulang kali menutupi konten tengah: sebagian subhead hero, heading Services, heading network, dan CTA footer | Tidak ditiming | Terverifikasi |
| 4 | Cookie banner hilang lalu muncul lagi setelah reload | Reload | Di screenshot pertama segera setelah reload, cookie banner tidak terlihat di atas footer; banner muncul lagi di screenshot berikutnya setelah kembali ke atas | Tidak ditiming | Terverifikasi |
| 5 | Kartu carousel sebagian di luar layar kanan | Load | Kartu case study di tepi kanan tampak sebagian terpotong/keluar layar, konsisten dengan carousel yang bisa di-scroll horizontal | Tidak ditiming | Terverifikasi |
| 6 | Durasi fade-in hero | Load | Tidak ada durasi yang terukur untuk fade-in / first paint hero yang blank putih | Tidak ditiming | BELUM terverifikasi |
| 7 | Rotasi carousel testimoni & case studies | Waktu / Klik | Panah dan dot carousel terlihat tapi TIDAK diklik; apakah carousel berputar otomatis, kecepatannya, dan arahnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Gerakan logo grid "Brands We've Worked With" | Load / Scroll | Logo di baris bawah sempat tampak tumpang tindih/terpotong di satu screenshot — mungkin tangkapan tengah transisi grid yang bergerak, tapi tidak terkonfirmasi | tidak ada marquee di CSS (0 kemunculan 'marquee'); gerakan logo grid digerakkan JS | BELUM terverifikasi |
| 9 | Durasi muncul kembali cookie banner setelah reload | Reload | Jeda kemunculan kembali banner setelah reload tidak diukur | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada layar loader, spinner, atau teks loading yang terlihat saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 11 | Pop-up newsletter / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, chat widget, atau dialog sign-in yang terlihat di homepage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Camber Design Digital
- URL: https://camberdesigndigital.example → https://camberdesigndigital.example (www. ditambahkan + trailing slash)
- Judul tab homepage: "Camber Design Digital: Strategic Consultancy for Brands"
- Bahasa: Inggris.
- Jenis: situs perusahaan — strategic consultancy untuk brand (research, strategy, implementation).

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 polos (satu 404 bersama dengan /blog, /contact, /careers).
- /about — LOADS (H1 "The Camber Design Digital Difference").
- /blog — 404 polos (satu 404 bersama dengan /pricing, /contact, /careers).
- /contact — 404 polos (satu 404 bersama dengan /pricing, /blog, /careers).
- /careers — 404 polos (satu 404 bersama dengan /pricing, /blog, /contact).
- Navigasi header: wordmark "Camber Design Digital" + mark kiri; "About", "Services", "Case Studies", "News & Viewpoints" (chevron), "Contact Us" (pill putih, teks oranye, panah), "Join" (chevron). Dropdown "News & Viewpoints" dan "Join" TIDAK dibuka saat observasi.

## §3. DESAIN GLOBAL

- Latar: hero oranye/merah dengan pita mengalir; section putih; CTA footer navy gelap; footer putih.
- Teks: putih di atas hero oranye; hitam/navy di atas putih; aksen oranye (#E85D2A perkiraan) untuk tombol dan highlight.
- Font: sans-serif modern; headline besar tebal sedang.
- Layout: konten tengah lebar maksimum; grid 3 kolom untuk Services; grid logo untuk klien.
- Radius sudut: pill untuk tombol; kecil untuk kartu.

## §4. HEADER / NAVIGASI

- Header TIDAK sticky — hanya terlihat di paling atas; setelah scroll setengah layar header tidak terlihat lagi di screenshot; terlihat lagi setelah kembali ke atas.
- Homepage: wordmark putih "Camber Design Digital" + mark di atas hero oranye; nav putih; pill "Contact Us" putih teks oranye; "Join" dengan chevron.
- /about: header BERBEDA — latar putih, mark navy gelap saja (tanpa wordmark "Camber Design Digital" yang terlihat di screenshot), teks navigasi navy gelap, pill "Contact Us" oranye dengan teks putih.
- Cookie dialog: kartu putih di tengah-bawah viewport dengan tombol tutup "×" kanan atas; teks (diringkas): situs menyimpan cookie untuk mengumpulkan info interaksi pengunjung, mengingat mereka, dan meningkatkan/menyesuaikan pengalaman serta analytics/metrics, dengan tautan Privacy Policy; menolak berarti info tidak dilacak, dengan satu cookie untuk mengingat preferensi itu. Kontrol kiri ke kanan: "Cookies settings" (teks oranye bergaris bawah), "Accept" (pill oranye solid), "Decline" (pill putih outline oranye). Dialog tetap di posisi tengah-bawah selama scroll dan berulang kali menutupi konten tengah. TIDAK diklik/diterima/ditolak/ditutup.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — latar oranye/merah dengan pita melengkung mengalir. H1: "Turn your brand into a force for growth." Di bawah H1 ada garis vertikal tipis dengan panah bawah, lalu subhead: "The best brands aren’t built on the promises they make, they’re built on the promises they can keep." Tombol: "Get Started" — pill putih, teks oranye, panah. Saat load pertama hero sempat blank putih (hanya teks "Contact Us" / "Get Started" yang samar); pita oranye baru muncul setelah scroll setengah layar.
2. Services — Label "SERVICES". Intro (diringkas): Camber Design Digital membantu semua aspek upaya marketing, dari research dan brand strategy sampai design, naming, digital activation, dan fractional marketing leadership, lewat Camber Design Digital, proses yang disiplin, dan eksekusi tanpa cela. Tautan: "Our Services". 3 kolom:
   - "Research": "Brand Equity Studies", "Segmentation", "Consumer Research", "Brand Tracking", "Value Gap and Competitive Analysis".
   - "Strategy": "Brand Strategy and Positioning", "Brand Architecture", "Messaging Strategy", "Organizational Culture and Training", "Naming and Brand Identity".
   - "Implementation": "Activation Planning and Management", "Creative Development", "Fractional Marketing Leadership", "Digital, Social, and Media Planning", "Digital Design", "Corporate Training".
3. Our Partners — 3 kartu portrait: "Kelly O'Keefe", "Founding Partner"; "Matt Williams", "Managing Partner"; "Rian Chandler-Dovis", "Managing Partner".
4. Brands We've Worked With — grid logo. Logo yang terlihat: "Quartet", "Crutchfield", "GEICO", "Sodexo", "Chermayeff & Geismar & Haviv", "PepsiCo", "Walmart", "UPS", "MIT", "Land O'Lakes", "Dominion Energy", "VCU Brandcenter", "Radius Recycling", "IARA", "CarMax", "Capital One", "Mercy Corps", "The Martin Agency", "Children's Hospital Foundation", "GoTo Foods", "Virginia Community College System", "Chesapeake Financial Shares". Di satu screenshot logo baris bawah tampak tumpang tindih/terpotong.
5. Network / Camber Design Digital — Heading: "Backed by a network of 250+ brand and marketing specialists." Foto portrait tersebar TANPA nama atau caption yang terlihat di screenshot. Tautan: "Meet the Camber Design Digital".
6. Testimonials — Eyebrow: "THE PROMISES WE'VE KEPT". Intro: "Don't just take our word for it. Read our Client Testimonials." Satu testimoni terlihat, dari "Tamara Lundgren", "Chairman, President and CEO, Radius Recycling" — memuji proyek rebranding sebagai "extraordinary success" yang dieksekusi mulus dan mendapat pujian universal, dan dampaknya akan bertahan (diringkas — teks kutipan lengkap tidak dikutip kata-per-kata). Panah kiri/kanan carousel dan dot terlihat tapi TIDAK diklik.
7. Case Studies — Heading: "CASE STUDIES". 6 kartu berbeda dalam carousel (enam yang sama berulang di page text sebagai loop):
   - "GoTo Foods" — grup restoran diberi fokus lebih dengan nama baru dan identitas visual bersama Chermayeff & Geismar & Haviv.
   - "Corus" — strategi merger dan akuisisi yang menyatukan organisasi ke dalam satu budaya.
   - "Radius Recycling" — rebrand transformasional untuk pembuat baja berusia 117 tahun, bersama Chermayeff & Geismar & Haviv.
   - "Virginia Community College System" — mengganti nama tiga Virginia Community Colleges yang dinamai dari enslavers.
   - "IARA" — membantu asosiasi menghidupkan kembali perannya dengan anggota dan meningkatkan retensi dan rekrutmen.
   - "Chesapeake Financial Shares" — membantu portofolio Chesapeake berkembang sambil tetap setia pada nilai dan komitmen pada pelanggan.
8. News & Viewpoints — Heading: "News & Viewpoints". 4 kartu terlihat jelas di screenshot; page text mencantumkan 6 item:
   - "VIEWPOINTS", "MAY 15": "Organizational Brand Strategy: Building the Foundation with Research".
   - "MEET THE Camber Design Digital", "MAR 5": "Suzy Rohler".
   - "VIEWPOINTS", "FEB 26": "When Nonprofit Donors Back Innovation—And When They Don't".
   - "VIEWPOINTS", "FEB 23": "‘Gateway Giving:’ The Importance of Non-Monetary Giving" — judul TERPOTONG di screenshot ("‘Gateway … of Non-…").
   - Hanya dari page text, tidak terlihat di screenshot: "NEWS", "FEB 20": "Richmond Times-Dispatch: Kelly O'Keefe is telling the story of America to a divided audience"; "NEWS", "FEB 18": "Rian Chandler-Dovis On Mastering Organizational Brand Strategy: Exact Podcast". Tiap kartu ada "READ MORE". Tautan: "View All".
9. Beer & Brands — Heading terbelah per baris: "Beer & Brands". Subhead: "Hoppy Brand Conversations at Richmond’s Best Craft Breweries". Copy (diringkas): Kelly O’Keefe dan Matt Williams membahas brand, strategi brand, dan taktik sambil minum bir. Tautan: "View All". Di bawah: area persegi gelap/hitam di kiri dan foto Kelly O’Keefe di kanan. Teks terlihat: "Episode 28", "Cross-Border Collaboration".
10. Footer call-to-action — Label "READ NEXT" / "About Us", lalu: "Energize Your Brand, Catalyze your Growth." Tautan: "Let's build your brand". Area navy gelap; cookie banner sempat menutupi sebagian di screenshot.
11. Footer — mark oranye bergaya di kiri, tanpa wordmark yang terlihat di screenshot footer. Tautan: "About Camber Design Digital", "Services", "News & Viewpoints", "Join", "Newsletter", "Privacy Policy". Baris bawah: "Copyright © 2024 Camber Design Digital". Ikon LinkedIn dan YouTube di kanan bawah (ikon saja, tanpa label terlihat). TANPA email, telepon, atau alamat di footer, header, atau badan homepage.

## §6. HARGA & STATISTIK

- TIDAK ADA harga di mana pun di homepage. Tidak ada mata uang, harga, atau fee yang muncul.
- SATU-SATUNYA statistik: "250+" dalam "Backed by a network of 250+ brand and marketing specialists." Tidak ada angka, counter, atau persentase lain di homepage.

## §7. DETAIL HOMEPAGE

- Hero oranye/merah pita mengalir; H1 "Turn your brand into a force for growth."; subhead (§5 butir 1); tombol "Get Started".
- Cookie dialog kartu putih tengah-bawah menutupi konten tengah berulang (subhead hero, heading Services, heading network, CTA footer).
- Testimoni Tamara Lundgren (Radius Recycling) — isi diringkas, bukan kutipan panjang kata-per-kata.
- Case Studies 6 kartu (carousel loop); News & Viewpoints 4 kartu terlihat jelas + 2 item hanya dari page text; Beer & Brands "Episode 28".
- Footer: "Copyright © 2024 Camber Design Digital" (tahun 2024 apa adanya).

## §8. SUBPAGE

- /pricing + /blog + /contact + /careers — SATU 404 polos bersama (tanpa redirect selain www.; judul tab "Not Found"):
  - Halaman putih polos dengan ikon dokumen/tanda seru abu-abu gelap besar di tengah.
  - Heading level 2 (BUKAN H1): "Page Not Found".
  - Baris: "The page you are looking for doesn't exist or has been moved".
  - TANPA header, navigasi, footer, kotak pencarian, tautan home, atau konten lain yang terlihat. Cookie banner tidak terlihat di screenshot 404 (meskipun dialog cookie tercantum di page structure untuk /blog, /contact, /careers).
  - TIDAK ADA harga, kontak, posting blog, atau lowongan di path-path ini, karena halaman tidak ada di URL tersebut.
- /about — LOADS (judul tab "About Camber Design Digital"):
  - Hero abu-abu terang. H1: "The Camber Design Digital Difference". Lead: "Strong and resilient brands aren’t built by the promises you make. They’re rooted in the promises you can keep."
  - Intro (diringkas): Camber Design Digital bekerja dengan bisnis, universitas, dan nonprofit yang brand-nya tidak bekerja cukup keras, menemukan apa yang membuat mereka spesial dan mengubah brand menjadi katalis pertumbuhan; kepemimpinannya pernah memberi nasihat untuk GEICO, Capital One, Walmart, UPS, MIT, Harvard Medical School, Mercy Corps, dan PepsiCo.
  - Perbandingan dua panel "VS.": "Camber Design Digital" versus "TRADITIONAL AGENCIES" (senior leader di setiap engagement; ahli di industri klien; marketer berpengalaman) dan "Camber Design Digital" versus "TRADITIONAL CONSULTANTS" (strategi kelas dunia, hasil terbukti; praktisi berpengalaman; solusi cost-effective dan actionable).
  - "Our Partners": Kelly O'Keefe ("CHIEF EXECUTIVE OFFICER, FOUNDING PARTNER"), Matt Williams ("PRESIDENT, MANAGING PARTNER"), Rian Chandler-Dovis ("CHIEF OPERATING OFFICER, MANAGING PARTNER") — masing-masing dengan biografi panjang, tautan "LinkedIn →" dan "Reach out to …".
  - "Our Team": 4 orang — "Suzy Rohler", "SENIOR DIRECTOR OF ENGAGEMENT STRATEGY"; "Andrew Allen", "BRAND STRATEGIST & RESEARCHER"; "Chelsea Glowacki", "BRAND STRATEGIST"; "Bobby Johnston", "BRAND STRATEGIST" — masing-masing dengan biografi dan tautan "Meet … →".
  - "The Camber Design Digital": jaringan spesialis di seluruh dunia termasuk brand strategists, fractional marketing leaders, project managers, researchers, dan digital experts. Tautan: "Meet the Camber Design Digital".
  - "Brands we've energized": 5 item carousel yang berulang, termasuk Avidus (firma penasihat keuangan, brand produk baru), rebrand pembuat baja 117 tahun bersama Chermayeff & Geismar & Haviv, strategi merger/akuisisi Corus, messaging platform Children’s Hospital Foundation, dan penggantian nama tiga Virginia Community Colleges yang dinamai enslavers.
  - CTA footer dan footer sama seperti homepage. TANPA email, telepon, atau alamat.
  - Catatan visual: gambar hero besar di kanan hero /about masih loading/blank di kedua screenshot (dilaporkan sebagai gambar pending 960×1040), jadi sisi kanan hero tampak abu-abu terang kosong.

## §9. KOMPONEN & INTERAKSI

- Header TIDAK sticky (hilang setelah scroll setengah layar); header /about berbeda (latar putih, mark navy, nav navy, pill "Contact Us" oranye).
- Hero sempat blank putih saat load pertama (fade-in / load lambat — tidak terverifikasi mekanismenya).
- Cookie dialog tetap di tengah-bawah viewport selama scroll dan menutupi konten tengah; tidak diklik.
- Carousel testimoni (panah + dot) dan case studies (6 kartu loop, kartu tepi kanan sebagian keluar layar) — kontrol TIDAK diklik.
- Logo grid klien sempat tampak tumpang tindih di satu screenshot (mungkin tangkapan tengah transisi).
- Dropdown "News & Viewpoints" dan "Join" TIDAK dibuka.
- TIDAK ADA form, login, atau checkout di halaman yang diobservasi.

## §10. ALUR

- Tidak ada alur form/keranjang/checkout yang terverifikasi. Struktur homepage dan /about tidak mencantumkan field form di tampilan yang ditangkap.

## §11. YANG TIDAK ADA

- TIDAK ADA harga di mana pun.
- TIDAK ADA email, telepon, atau alamat di homepage, header/footer, atau /about.
- /pricing, /blog, /contact, /careers TIDAK ADA sebagai halaman konten — keempatnya 404 polos.
- TIDAK ADA loader yang terverifikasi, TIDAK ADA pop-up newsletter/modal.

## §12. YANG BELUM PASTI

- Teks yang terpotong/tertutup: subhead hero, heading/intro Services, heading network, dan area "Let's build your brand" sebagian tertutup cookie banner di screenshot; wording lengkap di spec ini berasal dari page text, bukan screenshot yang jelas.
- Judul kartu News ke-4 terpotong di screenshot ("‘Gateway … of Non-…"); 2 item News (FEB 20 dan FEB 18) hanya dari page text, tidak terlihat di screenshot — mungkin berada lebih jauh di kanan carousel.
- Batas kartu case study di tepi kanan dan logo grid baris bawah yang terpotong/tumpang tindih tidak bisa diverifikasi persis.
- Gambar hero /about tidak terlihat ter-render (pending 960×1040).
- Durasi, kecepatan, dan pemicu animasi: fade-in hero, gerakan logo grid, rotasi carousel testimoni/case studies, dan kemunculan kembali cookie banner setelah reload — tidak ada yang diukur.
- Tujuan semua tautan yang tidak diklik (dropdown, "Read More", "View All", "Get Started", "Contact Us", "Meet the Camber Design Digital", LinkedIn, Beer & Brands, cookie "Accept"/"Decline"/"Cookies settings"/"×", tautan footer).
- Tidak adanya email/telepon/alamat/harga adalah ketiadaan di halaman yang diobservasi — bukan bukti tidak ada di URL lain yang tidak dikunjungi.
