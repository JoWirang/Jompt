# SPESIFIKASI REPLIKA — Velora East (#692, Godly, batch 139)

## 1. IDENTITAS
- Situs: Velora East — https://veloraeast.example
- Nomor: #692 (fase 2 Godly)
- Folder: `godly/Velora East/`
- Judul tab homepage: "Free Online AI Photo Editor | Instant and Effortless Photo Editing"
- Logo: "Velora East" di kiri header.

## 2. RINGKASAN
Velora East adalah editor foto AI online. Homepage berlatar putih dengan aksen oranye (#ff6a3b), header STICKY, hero dengan H1 yang baris keduanya berotasi ("AI-Style" / "No Skills Needed"), foto portrait before/after, 8 section alat AI, blog "Get Inspired", testimoni (★ 4.8), FAQ, dan cookie dialog putih di kanan bawah. /about, /contact, /careers adalah halaman 404 situs.

## 3. STRUKTUR NAVIGASI
- Header (STICKY — `position:sticky` 2× di CSS, "sticky" 1× di HTML mentah; menempel di semua tampilan scroll): logo "Velora East" kiri; tengah "Open Editor" (oranye/merah, dengan ikon), "Enhance" (dropdown), "Portrait" (dropdown), "Products" (dropdown), "Pricing" dengan badge "40% OFF"; kanan "Start free trial" (tombol outline oranye) dan "Log in" (tombol outline).
- Header yang sama di semua halaman.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #ff6a3b (oranye utama, 54×), #FF813C (oranye link), #ffb462, #f5f7fa (latar abu muda), #29CC6A (hijau), #434141 (teks sekunder), #222 (teks H1).
- Font (terminal): Rounded Geometric A (Regular/Medium/SemiBold/Bold/ExtraBold/Black/ExtraLight/Light — file woff2 di /statics/font/rounded-geometric/).
- Breakpoint (terminal): 640 / 768 / 810-811 / 1024 / 1245 / 1280 / 1285 / 1536 px. prefers-reduced-motion: 3 aturan.
- H1 di HTML mentah (BERBEDA dari observasi browser — lihat §12): "Your Photo Editor. Refine. Reimagine." — font-RoundedBold, 32px/leading 1.5, #222; 36px @veloraeast–1280px; 48px @≥1280px.
- Radius tersering: 9999px (pill) 10×, 20px 8×.
- Container: max-w 1200px (juga 1120px).

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 berotasi "Photo Editing Like a Pro, AI-Style / No Skills Needed"
2. "Trusted by Creatives Worldwide" (logo pers)
3. "Popular AI Tools" (6 alat)
4. "Enhance Every Detail" (3 kartu)
5. "AI Face Retouch" (3 kartu)
6. "Perfect Portraits" (3 kartu)
7. "Transform Photos into Art" (3 kartu)
8. "Create Your Own Photos" (3 kartu)
9. "Remove Objects Instantly" (3 kartu)
10. "Get Inspired" (3 kartu blog)
11. "What Velora East Users Are Saying" (testimoni, ★ 4.8)
12. "Your Desktop & Mobile Companion" (badge toko aplikasi)
13. "Try It Free" (CTA)
14. "Frequently Asked Questions" (6 pertanyaan)
15. Footer

## 6. HARGA & STATISTIK
- Homepage: tidak ada harga di section homepage, selain badge "40% OFF" pada "Pricing" di header.
- /pricing (atas halaman): toggle "Monthly" / "Annually".
  - "Free" — "$0" — fitur: "100 Credits Per Month", "Access to web editing tools", "Basic AI photo editing tools", "20+ AI filters & effects", "Access to AI Image Generator". Tombol: "Start Editing Free".
  - "Web Plus" — Monthly — "$15.95/month" — "Billed Monthly" — "$191.40/year". Tombol: "Start Free Trial".
  - "Web Plus" — Annually — "$13.33 /month", "SAVE 40%", "Billed Yearly $95.95/year", ditandai "Most Popular". Tombol: "Start Free Trial".
  - Kedua kartu Web Plus mencantumkan: "Everything in Free", "AI Face Retouch", "AI Photo Enhancer", "AI Image Extender", "AI Object Remover", "AI Background Remover", "AI Image Generator", "AI Portrait Generator", "AI Headshot Generator", "AI Hairstyle Changer", "Priority processing", "Commercial use licence".
  - Mata uang ditampilkan sebagai "$" di halaman; tidak ada kode mata uang ISO di atas halaman pricing, jadi tidak dinyatakan di sini.
  - Catatan ambiguitas (laporan): kartu tahunan juga menampilkan "$8" di samping "$13.33 /month"; format coret/harga asli tidak terverifikasi — lihat §12.
- Rating: "Excellent" dengan "★ 4.8 Rating".

## 7. DETAIL HOMEPAGE
- Hero: H1 persis seperti diekstrak "Photo Editing Like a Pro, AI-Style No Skills Needed"; di screenshot baris kedua berotasi: satu tampilan "AI-Style", tampilan lain "No Skills Needed". Copy: "Just upload your photo and let AI instantly perfect it with professional edits in seconds—no skills, no hassle." Di bawah tombol: "No credit card required". Tombol: "Upload Image" (primer, dengan ikon upload), "Try Sample Images" (dengan thumbnail contoh kecil), plus di header "Open Editor" dan "Start free trial". Badge App Store dan Google Play sebagai gambar. Foto hero: portrait wanita gaya before/after di kanan hero. Tidak ada video player.
- "Trusted by Creatives Worldwide": logo pers "Daily Lens", "NATION TODAY", "The Morning", "Fortune Weekly", "Cosmoworld", "VOGA", "GRAZIELLA", "ELLA".
- "Popular AI Tools" — "Find the perfect AI tool for every editing need." 6 alat: "AI Face Retouch" — "Instantly retouch your face for flawless skin & features."; "AI Photo Enhancer" — "Improve clarity, lighting, and colors with AI."; "AI Image Extender" — "Extend photos seamlessly into any size."; "AI Object Remover" — "Erase unwanted objects with a click."; "AI Background Remover" — "Instantly remove backgrounds with precision."; "AI Image Generator" — "Generate unique visuals from text prompts." Link: "View All Tools →".
- "Enhance Every Detail" — "From subtle touch-ups to stunning transformations, fine-tune every aspect of your photos with powerful AI tools." Kartu: "AI Photo Enhancer" — "Transform old or blurry photos into sharp, vivid masterpieces."; "AI Image Upscaler" — "Instantly upgrade resolution without losing detail."; "AI Image Extender" — "Expand your image canvas seamlessly in any direction."
- "AI Face Retouch" — "Get perfect skin, brighter eyes, and natural-looking features with just one click." Kartu: "AI Blemish Remover" — "Smooth skin and remove imperfections naturally."; "AI Skin Tone Adjuster" — "Achieve even, radiant skin effortlessly."; "Teeth Whitening" — "Brighten your smile in seconds."
- "Perfect Portraits" — "Create studio-quality portraits with stunning effects, dynamic lighting, and flawless edits." Kartu: "AI Portrait Generator" — "Turn selfies into professional portraits instantly."; "AI Headshot Generator" — "Generate polished headshots for work or social media."; "AI Hairstyle Changer" — "Try on new hairstyles and colors virtually."
- "Transform Photos into Art" — "Turn your photos into stunning works of art with creative filters and effects." Kartu: "AI Cartoon Generator" — "Turn your photos into fun cartoon-style art."; "AI Avatar Generator" — "Create unique avatars for gaming or social media."; "AI Anime Generator" — "Transform photos into stunning anime-style art."
- "Create Your Own Photos" — "Generate new images from text, or transform existing ones with AI magic." Kartu: "AI Image Generator" — "Generate stunning visuals from text prompts."; "AI Image to Image" — "Transform images into new styles or variations."; "AI Anime Generator" — "Turn your photos into anime-style art." (nama alat ini muncul di dua section).
- "Remove Objects Instantly" — "Erase unwanted objects, people, or distractions from your photos in seconds." Kartu: "AI Object Remover" — "Remove any object with one click."; "AI Background Remover" — "Instantly remove or replace backgrounds."; "AI Person Remover" — "Erase people from photos seamlessly." Ilustrasi menunjukkan kotak seleksi garis putus-putus merah dan label "Remove Objects".
- "Get Inspired" — "Explore tutorials, guides, and ideas to unlock the full potential of your creativity." Kartu blog: "How to Edit Like a Pro: 10 Hidden Velora East Features" — "SEP 18, 2026"; "How to Create Storybook-Style Portraits with Velora East" — "SEP 11, 2026"; "How to Use AI Replace in Velora East: Step-by-Step Guide" — "SEP 09, 2026". Link: "View All Blogs".
- "What Velora East Users Are Saying" — "Excellent" dengan "★ 4.8 Rating". Testimoni persis: Grace Jonah — "This is my favorite photo editing app of all time. I love the natural look and the smooth skin. It's my go-to for every photo."; James Whitley — "This app is amazing — it makes my photos look professional without any effort. The AI tools are super easy to use and the results are stunning."; Alex — "I've tried many photo editors, but this is by far the easiest and most effective. The before and after difference is incredible."
- "Your Desktop & Mobile Companion" — "Take Velora East with you wherever you go — edit stunning photos on any device, anytime." Badge: "Download on the App Store" dan "Get it on Google Play".
- "Try It Free" — "No Sign Up Required" — "Start editing right away — no account or download needed." Tombol: "Start Editing Free".
- "Frequently Asked Questions" — 6 pertanyaan, hanya yang pertama terbuka: "Is Velora East free to use?", "What is Velora East?", "What is the best photo editor for beginners?", "What devices does Velora East support?", "Can I use Velora East for professional photo editing?", "How do I get started with Velora East?" Jawaban pertama yang terlihat: "Yes, Velora East is free to use for basic editing features. You can download the app for free and access a range of tools at no cost. However, to unlock the full suite of features and advanced tools, we offer an Velora East subscription that gives you access to premium tools, filters, and more."
- Cookie dialog (homepage saat load awal dan setelah reload; juga di pricing; kanan bawah, kartu putih): "🍪 We value your privacy" — "We and our partners use cookies and similar technologies to improve your experience, analyse site traffic and personalise content and ads. You can manage your cookie preferences by clicking on "Cookie Settings" or accept all cookies by clicking on "Accept All"." Tombol: "Accept All" (hitam) dan "Cookie Settings" (abu-abu). Tidak ada tombol "Reject". Tidak diklik.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (rotasi kata) | title-animation .4s (opacity 0 + translateY(40px) → opacity 1) ada di CSS; durasi rotasi kata tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Tombol (hover) | transition: all .15s linear ada di CSS; color .25s ease-out | linear (tersering); color .25s ease-out | terverifikasi |
| 3 | Fade-in konten scroll | feature-fade-in .15s ease-out ada di CSS | ease-out | terverifikasi |
| 4 | Loader/spinner | swiper-lazy-preloader 42px di CSS; spin 1s linear infinite; 0 elemen loader terlihat di observasi browser | linear | terverifikasi |
| 5 | Cookie dialog | 2 "cookie" di HTML mentah; dialog teramati di browser (teramati) | tidak tercatat | terverifikasi |
| 6 | Header sticky | position:sticky 2× di CSS; "sticky" 1× di HTML mentah; header menempel (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Video hero | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Pulse/shimmer | pulse 2s cubic-bezier(.4,0,.6,1) infinite; shimmer 1.5s infinite ada di CSS | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 9 | Before/after hero | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Logo pers | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 11 | FAQ accordion | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 12 | Font/ukuran H1 | H1 di HTML mentah "Your Photo Editor. Refine. Reimagine." (BERBEDA dari observasi browser); RoundedBold 32px HP, 36px @veloraeast–1280, 48px @≥1280, #222 | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Rotasi kata kedua H1 hero ("AI-Style" / "No Skills Needed") — durasi tidak diukur.
- Konten muncul saat scroll (section, kartu alat, gambar, kartu blog muncul saat masuk viewport); dari still screenshot tidak bisa dibedakan fade/slide-in dari lazy loading; tidak ada timing yang diukur.
- Tidak ada gerakan kontinu lain yang terlihat — tidak ada carousel auto-play, marquee, atau gerakan video di homepage maupun atas sub-page. Hero before/after dan gambar "Enhance" statis di screenshot; slider perbandingan tidak digeser (klik tidak diizinkan).
- Cookie dialog muncul di homepage dan pricing, tidak terlihat di tangkapan atas /about, /blog, /contact, /careers.
- Tidak ada video player di homepage maupun atas sub-page.

## 9. SUBPAGE
- /pricing — H1: "Choose a Right Plan" (ejaan seperti di halaman). H2/sub-copy: "Start simple, upgrade when you're ready." Toggle: "Monthly" / "Annually". Harga di §6. Heading "How Credits Work" baru masuk ke bawah viewport atas; halaman ini tidak di-scroll.
- /about — H1: "404". Copy: "Page Not Found" dan "The page you are looking for doesn't exist." Tidak ada H2, copy, atau harga. Ini halaman 404 situs dengan header Velora East normal, bukan halaman error browser.
- /blog — H1: "Learn with Velora East". Copy: "Discover Trending Articles, Tips, & Tutorials About Photo Editing, Portrait & AI Tools." Field "Search..." dan tombol filter: "All", "Photo Editing", "Portrait", "AI Tools", "Guides", "Tutorials", "AI Headshot". Label: "Featured Article". Kartu unggulan: "SEP 15, 2026" — "How to Use AI Replace in Velora East: Step-by-Step Guide". Tidak ada harga.
- /contact — H1: "404". Copy: "Page Not Found" dan "The page you are looking for doesn't exist." Tidak ada H2, copy, atau harga.
- /careers — H1: "404". Copy: "Page Not Found" dan "The page you are looking for doesn't exist." Tidak ada H2, copy, atau harga.

## 10. FOOTER
- Di atas footer, CTA "Try It Free" diulang. Teks footer: "The best AI photo editor for instant, effortless edits — perfect for creators of all levels."
- Products: "Open Editor", "AI Face Retouch", "AI Photo Enhancer", "AI Image Extender", "AI Object Remover", "AI Background Remover", "AI Image Generator".
- AI Tools: "AI Hairstyle Changer", "AI Headshot Generator", "AI Portrait Generator", "AI Cartoon Generator", "AI Avatar Generator", "AI Anime Generator", "AI Image to Image".
- Company: "Blog", "Pricing", "About Us", "Contact Us", "Careers" — catatan: footer mencantumkan About Us, Contact Us dan Careers, padahal URL langsung /about, /contact dan /careers mengembalikan halaman 404 di atas.
- Learn: "Help Center", "Guides", "Tutorials", "Inspiration".
- Sosial: "Instagram", "Facebook", "YouTube", "Pinterest", "TikTok".
- Legal: "Privacy Policy", "Terms of Service", "License Agreement", "Cookie Policy".
- Baris bawah: "© 2026 Velorix Imaging (Harbor City) Pte. Ltd. All Rights Reserved." Area "Research Awards" dengan badge penghargaan kecil juga terlihat di footer (nama badge tidak terbaca di screenshot).

## 11. ALUR PENGGUNA
- Hero → alat AI → inspirasi blog → testimoni → companion → CTA coba gratis → FAQ → footer.
- /pricing adalah halaman plan; /about, /contact, /careers adalah 404 situs; /blog adalah daftar artikel.

## 12. YANG BELUM PASTI
- H1 di HTML mentah BERBEDA dari observasi browser: HTML mentah menampilkan "Your Photo Editor. Refine. Reimagine." sedangkan browser menampilkan H1 berotasi "Photo Editing Like a Pro, AI-Style / No Skills Needed". Build mengikuti observasi browser; perbedaan ini dicatat untuk Moy.
- Format coret/harga asli pada kartu tahunan Web Plus ("$8" versus "$13.33 /month") dan mana harga yang didiskon, di luar teks dan "SAVE 40%" seperti dikutip.
- Harga paket kredit dan isi lengkap halaman pricing di bawah atasnya, karena halaman itu tidak di-scroll.
- Jawaban lima pertanyaan FAQ yang tertutup; hanya jawaban pertama yang terbuka di tampilan.
- Nama pada badge kecil "Research Awards" di footer, yang tidak terbaca di screenshot.
- Kata persis pada badge App Store / Google Play di luar "Download on the App Store" / "Get it on Google Play" hasil ekstraksi, karena itu badge gambar.
- Mengapa cookie dialog terlihat di homepage dan pricing tapi tidak di tangkapan atas /about, /blog, /contact dan /careers.
- Apakah ada video di bawah atas sub-page, atau di bawah footer homepage.
- Tujuan/perilaku link atau tombol apa pun, karena tidak ada yang diklik.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 12 baris (8V/3B/1X); sel Durasi/Easing terisi: 13.
