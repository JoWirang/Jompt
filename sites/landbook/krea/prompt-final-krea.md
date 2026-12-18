Bangun ulang website KinetixOps 83 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — KinetixOps 83

- URL: https://kinetixops83.example (redirect ke https://kinetixops83.example)
- Jenis situs: SaaS AI kreatif gambar/video/3D
- Tanggal observasi: 27 Nov 2026 (06:48–06:55 +03), viewport desktop 1919×998; homepage direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: KinetixOps 83
- URL: https://kinetixops83.example (redirect ke https://kinetixops83.example)
- Jenis situs: SaaS AI kreatif gambar/video/3D
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:48–06:55 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage bergaya aplikasi gelap. /pricing, /blog dan /careers termuat; /about dan /contact 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (redirect ke kinetixops83.example) |
| Pricing | /pricing | Termuat, tanpa redirect, tanpa 404, tanpa modal, tanpa dialog cookie |
| About | /about | Termuat, tanpa redirect, 404 |
| Blog | /blog | Termuat, tanpa redirect, tanpa 404 |
| Contact | /contact | Termuat, tanpa redirect, 404 (identik dengan /about) |
| Careers | /careers | Redirect ke https://kinetixops83.example (papan Ashby eksternal) |

- TIDAK ADA loader/spinner saat load atau reload. TIDAK ADA dialog cookie di homepage atau halaman lain — JANGAN bangun dialog cookie.
- Modal Black Friday adalah batas utama: modal terpusat muncul di atas homepage (hadir saat load pertama di tab baru, dan setelah scrolling di tab pertama); saat terbuka, halaman di belakang meredup/blur dan scrolling, PageDown dan End TIDAK menggerakkan konten utama — modal mengunci scrolling latar dan menutupi tengah viewport — section homepage bawah karenanya TIDAK dapat diperiksa visual secara penuh; heading, teks dan kartu di bawah diambil dari teks/DOM halaman sendiri dalam urutan baca — catat di §12.
- TIDAK ADA alamat, nomor telepon atau alamat email yang ditemukan di halaman mana pun — JANGAN karang.

## §3. DESAIN GLOBAL

- Halaman gelap bergaya aplikasi (bukan header marketing konvensional); blog halaman terang (putih), berbeda dari halaman gelap.
- Sidebar kiri fixed ~288 px; konten utama di kanan sidebar.
- Aksen kuning pada blok diskon; pill putih untuk CTA.

## §4. HEADER / SIDEBAR (HOMEPAGE)

- Sidebar kiri fixed (~288 px, separator "Resize Sidebar") berisi "Toggle Sidebar" + logo "KinetixOps 83" (teks saja) + "Search" / "Home" / "Image" / "Video" / "Enhancer" / "Ad Studio" / "Edit" / "Motion" + beberapa tombol "More" + bawah "Pricing 70% OFF" + "Enterprise" + "MCP" + pill putih "Get started" (TIDAK diklik).
- Bagian atas sidebar juga menunjukkan "KinetixOps 83" / "Bots" / "Agent" / "Node Editor" / "Train Lora" / "Files" / "API" / "Sign in" dalam teks halaman (teks saja).
- Konten utama di kanan sidebar. TIDAK ADA bar navigasi atas-tengah konvensional di homepage.
- Banner pengumuman (atas konten utama): "BLACK FRIDAY 70% OFF EXPIRES 01 DAYS 04 HRS [06–10] MINS [detik berdetak] SECS" (replika pakai countdown live JS + catatan).

## §5. HOMEPAGE

### Hero
- Persegi panjang hitam membulat besar + lapisan teks "FINAL HOURS, UP TO 75% OFF BLACK FRIDAY · THE BEST SEEDANCE 2.5 PRICE ON THE MARKET EXPIRING IN 01 DAYS 04 HOURS [06–07] MINUTES [detik] SECONDS" + tombol "Claim offer" dan "See plans" (TIDAK diklik) + blok kuning di kanan hero (sebagian terlihat) tampak membawa angka diskon besar (panel berlabel).
- Gambar/video latar hero TIDAK dapat dideskripsikan sepenuhnya: gelap, blur dan sebagian besar tertutup modal — konten gambarnya TIDAK terverifikasi di luar treatment gelap/kuning itu — replika pakai panel gelap/kuning + catatan.

### Modal Black Friday
- Replika tampilkan modal + catatan: modal terpusat muncul di atas homepage + sisi kiri gambar/video warna-warni tanda LED bercahaya "BLACK FRIDAY", "SEEDANCE 2.5" (pink, merah, biru, hijau, kuning di atas hitam — panel berlabel + animasi CSS) + sisi kanan "BLACK FRIDAY" + heading "The best Seedance 2.5 price on the market" + "Plus up to 70% off yearly plans, for a limited time only." + blok kuning "UP TO 75% OFF" + "on Seedance 2.5" + "Ends in 01 DAYS 04 HOURS 07 MINUTES [detik] SECONDS" + tombol pill putih "Claim offer →" + tombol "Close" (×) melingkar kanan atas (TIDAK diklik — replika tampilkan modal + tombol close non-fungsional + catatan).

### Section berurutan (homepage, urutan DOM/teks — replika bangun sesuai teks/DOM + catatan "bagian bawah homepage dari teks/DOM, TIDAK sepenuhnya terverifikasi visual karena modal")
1. Carousel hero pengumuman: "Try Motion Editor", "Try Video Swap", "Sign up to the Waitlist", "Try Video 2.0", "Open Ad Studio", "Announcement", "Try KinetixOps 83 3", "Try Nano Banana 2.1", "Get the plugin" (KinetixOps 83 After Effects), "Try Ideogram 4.5", "Try GPT Image 2.5", "Open Seedance Studio" / "Try Seedance 2.5", "Try MiniMax H3", "Try KinetixOps 83 2" (dua kali, dengan tombol "Read more") (TIDAK diklik).
2. "Introducing Motion Editor – AI motion designer" — carousel dengan "Previous slide" / "Next slide" (TIDAK diklik).
3. "Introducing KinetixOps 83 3" — kotak prompt "Describe an idea or upload an image to edit it..." + "Add image" + "Auto" + "Thinking effort: Fast" + "Batch size" 3 + "Generate images" yang disabled (replika tampilkan kotak prompt non-fungsional + catatan) + chip contoh berputar (2 set yang teramati — replika tampilkan chip berputar + catatan).
4. "Get KinetixOps 83 into ChatGPT" — "Get the world's best image, video, and upscaling models in ChatGPT in 3 simple steps." + tombol "Add to ChatGPT" (TIDAK diklik).
5. Baris kartu: "KinetixOps 83 Agent — Turn an idea into images and videos. Agent plans, creates, and refines them with you. Open Agent"; "Create images — Nano Banana, GPT & more."; "Create with plugins — Use KinetixOps 83 in your creative software."; "Create videos — Seedance, MiniMax & more."; "Make ads — Complete ad campaigns in seconds."; "Connect your agent — KinetixOps 83 in Claude & ChatGPT."; "Render as you draw — Create on a live canvas." (TIDAK diklik).
6. "Create with KinetixOps 83 Agent" — carousel template: "Bakery Rebrand — A gold-and-green Y2K logo, carried through to Japanese dessert packaging"; "Product Photoshoot — Turn a single photo of your product into a full lifestyle photography shoot"; "NYC Fashion Film"; "Pop Art Comic"; "Swap Model & Background"; "Liquid Logo Sting"; "Swap the Editorial Look"; "Werewolf Romance"; "Action Movie Scene"; "Swap the Storefront" — masing-masing dengan "Use template" (TIDAK diklik).
7. "Introducing KinetixOps 83 Agent" — "A new era / Introducing the intelligent KinetixOps 83 Agent. The future of generative media." + "Auto / Medium" + "KinetixOps 83 2 — An image model built for aesthetics."
8. Galeri/pencarian: "Search gallery" + textbox "Search gallery" + "Search by image" + tab "Images" (ditekan) / "Moodboards" + "See more" + istilah contoh "retro futurism", "liminal spaces", "Drop to search by image" (TIDAK digunakan — replika tampilkan kotak pencarian non-fungsional + catatan).
9. Direktori tautan footer (TIDAK ADA alamat, telepon atau email — JANGAN karang): "Create" (AI Image Generator, AI Video Generator, Image to Video, AI Drama Generator, KinetixOps 83 Agent "New", Ad Studio "New", Sketch to Image, AI Character Generator, 3D Model Generator, T-Shirt Design Maker, Polaroid Photo Generator); "Video Models" (Seedance 2.5, Kling 4, Kling AI, Veo 3.1, MiniMax H3, MiniMax H3 Max, Wan 3.0, Runway, All Video Models); "Edit" (AI Image Editor, Image to Image, AI Hairstyle Changer, AI Clothes Changer, Face Swap, Video Face Swap, Remove Text from Image, Object Remover, Photo to Cartoon, Change Lighting, Motion Transfer, Lip Sync); "Image Models" (KinetixOps 83 3 "New", KinetixOps 83 2, Nano Banana Pro, ChatGPT Images 2, FLUX 3, Seedream 5.0 Pro, All Image Models); "Enhance" (Photo Enhancer, Image Upscaler, Video Upscaler, Background Remover, AI Vectorizer, Unblur Image, Colorize Photo, All AI Apps); "Solutions" (Architecture, Interior Design, Gaming, All Solutions); "KinetixOps 83" (Pricing, Enterprise, All Models, API, MCP, Plugins); "Resources" (Blog, Guides, Academy, Customer Stories, KinetixOps 83 Alternatives, Release Notes); "Ask AI about KinetixOps 83" (Ask ChatGPT / Claude / Gemini / Perplexity / Grok about KinetixOps 83); baris bawah "© 2026 KinetixOps 83", "Terms", "Privacy", "Security", "Subprocessors", "Careers", "Press", "Documentation", sosial "X", "LinkedIn", "Reddit", "YouTube", "Discord" (TIDAK diklik).

### Gerakan
- Detik countdown berdetak turun sekali per detik di banner, hero dan modal (10 menit 26 detik → 06 menit 55 detik antar capture, hari/jam stabil 01/04 — replika pakai countdown live + catatan).
- Set chip contoh KinetixOps 83 3 berubah antar pengamatan (carousel berputar — replika pakai chip berputar + catatan).
- Gambar kiri modal menunjukkan frame yang sedikit berbeda antar capture (gambar/video bergerak — gerakan/durasi persis TIDAK terverifikasi — replika pakai animasi CSS + catatan).

## §6. PRICING (pricing.html — dari /pricing)

- Judul "KinetixOps 83 Pricing | AI Creative Tools for Everyone". Halaman gelap + nav marketing atas sticky: logo KinetixOps 83 + "App" / "Features" / "Plugins" / "Image Generator" / "Video Generator" / "Upscaler" / "API" / "MCP" / "Pricing" / "Enterprise" + "Sign up for free" (pill putih) + "Log in" (TIDAK diklik).
- H1 "Pick your plan" + toggle penagihan "Monthly 25% off" / "Yearly 70% off" (Yearly tercentang default — replika tampilkan toggle pada Yearly + catatan).
- Harga (harga yang ditagih tahunan, harga bulanan yang dicoret ditampilkan — tulis "$" saja): Free "$0/month", 100 unit/hari; Basic 40% off, 5,000 unit/bulan, "~200 Nano Banana 2.1 generations", "~16 Seedance 2.5 videos", "$9" dicoret, "$5/month", "Save $48 compared to monthly"; Pro "Most popular", 50% off, 20,000 unit/bulan, "~803" / "~65", "$42" dicoret, "$21/month", "Save $168"; Max 70% off, 60,000 unit/bulan (slider 40k/60k/80k/100k), "~2,410" / "~197", "$140" dicoret, "$42/month", "Save $756"; Business 52% off, 80k unit/bulan, "~3,214" / "~262", "$200" dicoret, "$96/month"; Enterprise "Custom pricing".
- Diskon model di kartu: Pro Seedance 2.5 −60%, Kling 4.0 −20%, KinetixOps 83 3 −25%, GPT Image 2.6 −20%, Nano Banana Pro −45%; Max Seedance 2.5 −75%, Kling 4.0 −50%, KinetixOps 83 3 −50%, GPT Image 2.6 −45%, Nano Banana Pro −65%.
- "For Teams and Enterprises" + "SOC 2" + field kode penawaran "Have an offer code? Enter it to see your discount before checkout." + "Redeem" (TIDAK diisi — replika tampilkan field non-fungsional + catatan).
- "Find the best plan for you" plan-finder (pertanyaan "What are you here to make?", "How much content each month?" — slider menunjukkan ~40 video Kling 4.0 / 23,240 unit dan ~60 gambar Nano Banana Pro / 4,680 unit, direkomendasikan "Max" di "$94" dicoret / "$28/month", "Save $504" — replika tampilkan plan-finder statis + catatan).
- "Compute top-ups — One-time packs, added to your balance right away. Compute units are valid for 90 days": 100,000 unit "$249.50" → "$176.99", −29%, "$1.77 / 1K units"; 50,000 "$124.75" → "$89.99", −28%, "$1.80 / 1K"; 24,000 "$59.88" → "$44.99", −25%, "$1.87 / 1K"; 10,000 "$24.95" → "$19.99", −20%, "$2.00 / 1K"; 5,000 "$12.00", "$2.40 / 1K"; 2,000 "$4.99", "$2.50 / 1K"; masing-masing dengan tombol "Sign in required" (TIDAK diklik).
- Tabel "Compare Plans in Detail": Free "$0/month", Basic "$5.25/month" (catatan: $5.25 di sini vs $5/month di kartu — replika tampilkan apa adanya + catatan), Pro "$21/month", Max "$42/month", Business "$96/month", Enterprise "Custom".
- FAQ "Frequently Asked Questions" (11 pertanyaan tertutup — judul saja, jawaban TIDAK terverifikasi — replika tampilkan accordion tertutup + catatan; contoh judul: "What's the difference between plans?", "How do compute units work?", "How do credit rollovers work?", "What is SAML SSO…?", "How does billing work?", "Do plans include a commercial license?") + "Still have questions?" / "Contact Sales" (TIDAK diklik) + footer yang sama seperti homepage ("© 2026 KinetixOps 83").
- Satu-satunya field mirip form: textbox kode penawaran — TIDAK ADA form kontak.

## §7. 404 (404.html — template yang sama untuk /about + /contact)

- Judul "KinetixOps 83" + heading besar terpusat verbatim "The page you're looking for can't be found." + subteks verbatim "It may have moved, or the link may be wrong." + tombol "Go back to home" (TIDAK diklik) + nav marketing gelap yang sama dan footer yang sama seperti /pricing.
- TIDAK ADA form, TIDAK ADA konten about, TIDAK ADA alamat/kontak.

## §8. BLOG (blog.html — dari /blog)

- Judul "KinetixOps 83 Blog". Halaman terang (putih), berbeda dari halaman gelap + bar pengumuman biru di atas "New The KinetixOps 83 3 Technical Report is out Read the report →" + tombol "Dismiss announcement" (dibiarkan tidak disentuh — replika tampilkan bar + tombol non-fungsional + catatan) + header gelap di bawahnya: logo "KinetixOps 83 Blog" + "App" / "Image Generator" / "Video Generator" / "Upscaler" / "API" / "Pricing" / "Enterprise" + "Sign up for free" + "Log in" (TIDAK diklik).
- H1 "Blog" + kategori "All", "Case Studies", "KinetixOps 83 Originals" + kotak pencarian "Search blog posts..." (hanya teramati, TIDAK digunakan — replika tampilkan kotak pencarian non-fungsional + catatan).
- Kartu pertama: "KinetixOps 83 3 Technical Report" (Research, Erwann Millon, Nov 3, 2026 — potret fashion wanita berambut platinum memakai kacamata shield amber — panel berlabel); "Multiplayer Nodes: Build KinetixOps 83 Workflows Together, Live" (Product, The KinetixOps 83 Team, Oct 22, 2026 — grafik peach, lampu jamur merah, "Nodes, now multiplayer."); "Rebuilding the fashion workflow" (Case Studies, Aug 6, 2026 — tas tangan hijau glossy, "TASKIN GOEC"); lalu "From almost to Doodles" (Jul 30, 2026), "A runway show without a runway" (Jul 22, 2026), "KinetixOps 83 2 Technical Report" (Jun 23, 2026), dan daftar "Articles" panjang kembali ke 2025 (termasuk "KinetixOps 83 Originals 01: ROCKET", Nov 17, 2026; "The Rise of Microdramas…", Nov 12, 2026; "Introducing Ad Studio", Oct 29, 2026; "Introducing KinetixOps 83 3", Oct 15, 2026).
- Footer blog berbeda dari homepage: kolom "KinetixOps 83" (Log In, KinetixOps 83 Agent, KinetixOps 83 3, Pricing, Enterprise, Models, Model Licensing, Download iOS), "About" (News, Case Studies, Discord), "Solutions" (Architecture, Interior Design, Ecommerce, Gaming), "Models" (KinetixOps 83 3, KinetixOps 83 2, Seedance 2.5, Seedance 2, Nano Banana 2, Wan 3.0, Veo 3.1, KinetixOps 83 1, Kling, Hailuo 3, GPT-IMG-2), "All Tools", "Resources" (Pricing, Careers, Terms of Service, Privacy Policy, Security, Press, Release Notes, API, Image Galleries, AI Apps, Documentation), "© 2026 KinetixOps 83. All rights reserved.", sosial X, LinkedIn, Instagram, Reddit, YouTube (TIDAK diklik).
- TIDAK ADA form kontak; hanya kotak pencarian.

## §9. CAREERS (careers.html — redirect ke https://kinetixops83.example)

- Judul "KinetixOps 83 Jobs". Halaman putih + logo KinetixOps 83 kotak hitam terpusat di atas (teks saja) + "Open Positions (14)" + filter "Department", "Employment Type", "Location", "Location Type" (dropdown, "Reset filters" disabled, "No filters applied" — TIDAK digunakan — replika tampilkan filter statis + catatan).
- Departemen: Engineering (4), Research (4), GTM (1), Marketing & Growth (1), Operations (2), KinetixOps 83 Studio (2); semua "Full time (14)", lokasi San Francisco (14) / Remote (3).
- Ke-14 role, semua "San Francisco • Full time • On-site" kecuali yang dicatat: Engineering — Fullstack Engineer, Growth Engineer, Product Engineer, Software Engineer, Backend; Research — Machine Learning Engineer, ML Engineer - Personalization & Recommendation Systems, ML Researcher - Image / Video Diffusion, ML Researcher - Posttraining; GTM — Creative Lead (San Francisco; Remote); Marketing & Growth — Influencer Marketing Lead; Operations — Finance Lead, Partnerships Lead; KinetixOps 83 Studio — Creative (San Francisco; Remote), Motion Designer (San Francisco; Remote).
- Footer "Powered by Ashby", "Privacy Policy", "Security", "Vulnerability Disclosure".
- TIDAK ADA form aplikasi yang dibuka atau diisi.

## §10. FOOTER (HOMEPAGE)

- Direktori tautan footer seperti §5 poin 9 + baris bawah "© 2026 KinetixOps 83", "Terms", "Privacy", "Security", "Subprocessors", "Careers", "Press", "Documentation", sosial "X", "LinkedIn", "Reddit", "YouTube", "Discord" (TIDAK diklik).
- TIDAK ADA alamat jalan atau detail kontak yang terlihat di footer.

## §11. DIALOG COOKIE

- TIDAK ADA dialog cookie di situs mana pun — JANGAN bangun.

## §12. CATATAN & ANOMALI

- Konten gambar hero homepage dan layout visual penuh section homepage di bawah hero TIDAK sepenuhnya terverifikasi visual (terhalang modal yang TIDAK di-dismiss); bagian bawah homepage dibangun dari teks/DOM dalam urutan baca.
- Harga Basic di tabel perbandingan ($5.25/month) berbeda dari kartu ($5/month) — ditampilkan apa adanya + catatan.
- TIDAK ADA teks cookie apa pun; TIDAK ADA loader; durasi animasi TIDAK ditiming (hanya detak countdown per detik yang terverifikasi).
- TIDAK ADA alamat, nomor telepon atau alamat email di halaman mana pun.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Countdown Black Friday berdetak per detik (banner, hero, modal) | Otomatis (per detik) | Detik berkurang; hari/jam stabil 01/04 | 1 detik | Terverifikasi |
| 2 | Chip contoh KinetixOps 83 3 berputar / berubah antar pengamatan | Otomatis | Set chip contoh berganti | Tidak ditiming | Terverifikasi |
| 3 | Gambar kiri modal Black Friday bergerak (frame berubah) | Otomatis | Frame gambar/video berubah antar capture | Tidak terverifikasi | Terverifikasi |
| 4 | Modal mengunci scrolling latar saat terbuka | Buka modal | Halaman belakang meredup/blur; PageDown dan End tidak menggerakkan konten | Tidak ada | Terverifikasi |
| 5 | Carousel Motion Editor (Previous / Next slide) | Klik panah | Slide berganti | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Carousel template KinetixOps 83 Agent bergeser | Klik / otomatis | Template berganti | Tidak terverifikasi | BELUM terverifikasi |
| 7 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 8 | Dialog cookie muncul | Load | Tidak ada dialog cookie di situs mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kinetixops83.example — dicek terminal 27 Nov 2026, homepage 0 byte.
- BELUM TERAMATI — terminal diblokir (curl empty reply, HTTP 000, 2 percobaan), nilai CSS tidak bisa diambil. Tanpa bypass.
- Font: tidak tercatat
- Warna token: tidak tercatat
- Prompt box / elemen utama: tidak tercatat
- Durasi & easing: tidak tercatat
- Layout & mobile: tidak tercatat
- Yang BELUM TERAMATI: semua nilai CSS (homepage tidak terunduh).
