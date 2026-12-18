# SPESIFIKASI REPLIKA — Driftless Nine

- URL: https://driftlessnine.example
- JENIS SITUS: Situs perusahaan SaaS — platform AI image & video generator (generative media)
- Tanggal observasi: 27 Nov 2026 (11:06–11:09 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky, latar transparan &rarr; putih solid | Scroll | Header tetap di atas viewport; di atas hero gelap tanpa latar solid, setelah scroll ke konten terang berlatar putih solid | Tidak ditiming | Terverifikasi |
| 2 | Gambar kartu tampil blank putih saat scroll | Load / Scroll | Area gambar sempat berupa kotak putih kosong saat pertama terlihat: baris kedua kartu APPS, kartu MODELS, banyak tile grid komunitas, dan gambar kartu Blog pertama (browser melaporkan gambar "pending") | Tidak ditiming | Terverifikasi |
| 3 | Dialog "Sign in to Driftless Nine" muncul otomatis di /about & /contact | Load | Di /about dan /contact, dialog sign-in muncul sendiri di tengah antarmuka aplikasi (Continue with Google / Apple / Microsoft / SSO, field email, "Send verification link", "Sign in with password") | Tidak ditiming | Terverifikasi |
| 4 | Loading spinner di /careers | Load | Halaman /careers pertama hanya menampilkan halaman putih kosong dengan loading spinner tanpa teks; setelah sekitar 30 detik halaman termuat penuh | Tidak ditiming | Terverifikasi |
| 5 | "Loading Driftless Nine" spinner di /about & /contact | Load | Saat dibuka, tab /about dan /contact hanya menampilkan "Loading Driftless Nine" dengan spinner dan tanpa elemen interaktif, sebelum antarmuka aplikasi muncul | Tidak ditiming | Terverifikasi |
| 6 | Animasi fade-in saat scroll | Scroll | Tidak ada durasi fade-in atau animasi scroll yang terukur; tidak bisa dikesampingkan dari foto diam | Tidak ditiming | BELUM terverifikasi |
| 7 | Video hero "Play release video" | Klik | Kontrol "Play release video" TIDAK dipakai — apakah ada video/animasi hero tidak terverifikasi | 2 <video> autoplay+loop+muted+playsInline terverifikasi di HTML mentah (poster sama 9a7936b884dad27c); 1 video modal dengan controls (release-video-modal-player) | BELUM terverifikasi |
| 8 | Tab "Credits" dan "API" di /pricing | Klik | Hanya tab "Subscription" yang terlihat (default); tab "Credits" dan "API" TIDAK diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tampilan Monthly di /pricing | Klik | Hanya tampilan Yearly yang terlihat beserta angka Monthly di FAQ; tampilan Monthly dari toggle TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Jawaban FAQ #2–#13 homepage & /pricing | Klik | Hanya pertanyaan pertama yang terbuka di homepage dan /pricing; jawaban 12 pertanyaan lain di tiap halaman TIDAK dibuka dan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader di homepage | Load | Tidak ada teks loader atau spinner di homepage saat load pertama; hero langsung terlihat (satu gambar dilaporkan masih pending) | Tidak ada | TIDAK ada |
| 12 | Cookie banner di homepage / Pricing / Blog | Load | Tidak ada cookie banner atau pop-up yang muncul di homepage, Pricing, maupun Blog selama observasi | Tidak ada | TIDAK ada |
| 13 | Pop-up newsletter / modal | Load / Scroll | Tidak ada pop-up newsletter atau modal lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Driftless Nine
- URL: https://driftlessnine.example (tanpa redirect; trailing slash)
- Judul tab homepage: "Driftless Nine | AI image generator, editing apps and video models"
- Bahasa: Inggris.
- Jenis: situs perusahaan SaaS — platform generative media untuk AI image generation & editing, creative apps, API, dan video models.

## §2. PETA SITUS

- / (homepage).
- /pricing — LOADS di /pricing/ (H1 "Plans & pricing", toggle Monthly/Yearly = Yearly).
- /about — REDIRECT ke root https://driftlessnine.example dan menampilkan APLIKASI Driftless Nine (bukan halaman marketing About); dialog "Sign in to Driftless Nine" muncul otomatis.
- /blog — LOADS di /blog/ (H1 "Blog", 61 kartu posting).
- /contact — REDIRECT ke root https://driftlessnine.example dan menampilkan APLIKASI Driftless Nine (sama seperti /about, contoh prompt berbeda); dialog sign-in muncul otomatis.
- /careers — REDIRECT EKSTERNAL ke https://driftlessnine.example (heading "Open Positions (3)", 3 lowongan).
- Navigasi header: logo "Driftless Nine" kiri; "Apps & Models", "Use cases", "Developers", "Pricing", "Enterprise" tengah; "Sign in", "Sign up" (pill ungu), "Contact sales" (pill putih) kanan. Menu dropdown TIDAK dibuka saat observasi.

## §3. DESAIN GLOBAL

- Latar: hero gelap (gambar bunga); konten terang putih di bawah hero; footer putih.
- Teks: hitam di atas putih; putih di atas hero gelap; aksen ungu (#7C5CFF perkiraan) untuk pill "Sign up" dan highlight.
- Font: sans-serif modern; headline besar tebal sedang.
- Layout: konten tengah lebar maksimum; kartu grid 3 kolom untuk "Three ways to create", 6 kartu APPS, 4 kartu MODELS.
- Radius sudut: sedang (10–14px) untuk kartu; pill untuk tombol.

## §4. HEADER / NAVIGASI

- Header STICKY — tetap di atas viewport selama scroll.
- Di atas hero gelap: tanpa latar solid. Setelah scroll ke konten terang: latar putih solid.
- Isi: "Driftless Nine" kiri; "Apps & Models", "Use cases", "Developers", "Pricing", "Enterprise" tengah; "Sign in", "Sign up" (pill ungu), "Contact sales" (pill putih) kanan.
- TIDAK ADA cookie banner di homepage, Pricing, atau Blog. Satu-satunya kontrol cookie adalah tombol "Cookie settings" di footer (tidak diklik).

## §5. URUTAN SECTION HOMEPAGE

1. Hero — gambar bunga besar membentuk kata "Driftless Nine", dengan "AI" di bawahnya. H1: "The open models for visual intelligence." Intro singkat: platform generative-media untuk AI image generation dan editing, dibuat untuk prompt fidelity, readable text, dan reliable editing. Tombol: "Get started", "Request a demo", "Play release video" (video TIDAK diputar).
2. "Powering teams at the world's most innovative companies" — baris logo perusahaan HANYA sebagai gambar; nama perusahaan TIDAK muncul di teks yang terbaca — JANGAN karang daftar nama perusahaan.
3. "One platform. Three ways to create." — 3 kartu: "Driftless Nine Creative" (create, edit and iterate in one visual workspace, dengan Driftless Nine 4.0/4.5, Driftless Nine Studio dan purpose-built apps); "Driftless Nine API" (build production workflows on one API); "Driftless Nine Agents" (bring visual creation into agent workflows, termasuk Claude dan Cursor via MCP). Tombol: "Start creating", "Explore apps", "Build with API", "Read the docs", "Connect MCP".
4. "APPS" — "AI image editing apps for the work after the first image." 6 kartu: "Precise Edit" (edit area terpilih dari prompt); "Background Remover" (hapus background, unduh PNG transparan); "Object Remover" (cat area objek untuk menghapusnya); "Upscale" (perbesar gambar 2x, 4x atau 8x); "Ad Resizer" (resize satu iklan ke ukuran placement); "Colorways" (ubah warna produk sambil menjaga bentuk, material, print, dan logo). Tautan: "Explore all apps". Baris kedua kartu sempat tampil blank putih saat scroll (gambar pending).
5. "NEW" — "Introducing Driftless Nine 4.6" — precise creative control, edit after edit, preserving chosen details, at up to 4K. Tautan: "Explore Driftless Nine 4.6".
6. "MODELS" — "The models behind the Driftless Nine AI image generator." Kartu: "Driftless Nine 4.5", "Driftless Nine 4.0", "Driftless Nine 3.0", "Driftless Nine Vector" (editable SVG dari prompt atau gambar yang ada). Tautan: "View all models". Kartu sempat tampil blank putih saat scroll.
7. "USE CASES" — "Logos, posters, product photos and consistent characters." 6 item: "Text in images", "Consistent characters", "Vector graphics and SVG", "Print-on-demand designs", "Product photos", "Custom image models".
8. "VIDEO" — "An AI video generator with Seedance, MiniMax and Kling." Video ditagih per detik output. Tarif persis seperti di situs: "Seedance 2.5 — From US $0.103 per second at 480p" (up to 30 seconds); "Seedance 2.0 — From US $0.07 per second at 480p" (up to 15 seconds); "MiniMax Hailuo 3 — From US $0.05 per second at 480p"; "Kling 4.0 — From US $0.157 per second at 720p"; "Kling 3.0 Standard — From US $0.084 per second at 1080p". Catatan: "Rates are from Driftless Nine's pricing catalog as of November 26, 2026. The pricing page shows current rates."
9. "Driftless Nine API" — "One API for AI image and video generation". Poin: satu key mencakup semua model; MCP membawa generation ke agent workflows; pemakaian API prepaid dari saldo kredit; dry run memberi harga request tanpa menagih; v1 API tetap berjalan. Contoh kode Python memanggil https://driftlessnine.example dengan prompt poster. Tombol: "Build with API", "Learn more".
10. "ENTERPRISE" — "Built for the teams producing visual work at scale." Untuk creative teams dan agencies; SOC 2 audited; SSO lewat Microsoft dan Google; input enterprise tidak dipakai untuk melatih shared models. Tombol: "Learn more", "Contact sales".
11. Kutipan pelanggan Skechers (TERVERIFIKASI): "With Driftless Nine, our creative teams can move faster from idea to visualization to refinement, so we iterate quicker, sample smarter, and cut rework and waste." — "Colton Greenberg", "VP of AI Innovation, Skechers".
12. "From the Driftless Nine community" — pilihan karya komunitas: illustration, typography, surreal scenes, visual storytelling. Tombol: "Try Driftless Nine". Banyak tile gambar di grid ini berupa kotak putih kosong saat scroll (gambar pending) — dibangun sebagai panel berlabel.
13. "Frequently asked questions" — 13 pertanyaan; hanya #1 "What is Driftless Nine?" yang terbuka (jawabannya: platform generative-media untuk image generation dan editing, creative apps dan API workflows, bisa dipakai sebagai image generator, image editor, dan video generator). 12 lain closed (tanda "+") dan jawabannya TIDAK terverifikasi: "What is Driftless Nine used for?", "Can Driftless Nine make logos and posters with text?", "Is Driftless Nine a free AI image generator?", "How much does Driftless Nine cost?", "Can I use images made with Driftless Nine commercially?", "Who can see the images I make?", "What can I do with Driftless Nine's AI image editing apps?", "Which AI image and video models are available?", "Does Driftless Nine have an AI video generator?", "Does Driftless Nine have an API for image generation?", "Can businesses and creative teams use Driftless Nine?", "Is Driftless Nine 4.0 an open model?", "Is there an Driftless Nine iOS app or Android app?".
14. Footer.

## §6. HARGA & STATISTIK

- TIDAK ADA harga langganan di homepage. Satu-satunya harga di homepage adalah 5 tarif video per detik (§5 butir 8), dalam dolar AS seperti tertulis ("US $0.103" dst).
- TIDAK ADA statistik standalone (jumlah user, revenue, dsb) di homepage. Angka yang ada hanya angka produk: credits, "up to 4K", upscale "2x, 4x or 8x", durasi video, dan tarif per detik.
- Harga /pricing (Yearly, toggle "Up to 33% off"): Plus "$20" dicoret → "$15" per month, "$180 billed annually", "2,400 priority credits/mo."; Pro "$60" dicoret → "$42" per month, "$504 billed annually", "7,500 priority credits/mo."; Team "$30" dicoret → "$20" per user per month, "$240 per user billed annually", "3,600 priority credits/user/mo."; Enterprise "Contact us", "Postpaid", "Custom credit amount". Catatan di bawah kartu: "Prices are in US dollars and exclude tax." Tabel perbandingan (Yearly): "Pay as you go 1¢/credit", Plus "$15/mo", Pro "$42/mo", Team "$20/user/mo", Enterprise "Custom pricing". Tabel "Using your credits" (contoh 4.6 (2K)): "Very Low 0.8 credits / 1 image", "High 10 credits / 1 image", "High (with source images) 22 credits / 1 image". FAQ pertama /pricing terbuka: monthly Plus $20, Pro $60, Team $30 per user; yearly Plus $15 ($180 annually), Pro $42 ($504 annually), Team $20 per user ($240 per user annually); pay as you go 1¢ per credit; Enterprise custom pricing. Teks "Current prices loaded." tampil di atas footer.

## §7. DETAIL HOMEPAGE

- Hero: gambar bunga membentuk kata "Driftless Nine" + "AI"; H1 "The open models for visual intelligence."; tombol "Get started", "Request a demo", "Play release video".
- Logo strip perusahaan hanya gambar (nama tidak terverifikasi).
- 3 kartu "Three ways to create", 6 kartu APPS, banner 4.6, 4 kartu MODELS, 6 item USE CASES, 5 tarif VIDEO, section API dengan contoh kode Python, section ENTERPRISE, kutipan Skechers (terverifikasi), grid komunitas (banyak tile blank), FAQ 13 pertanyaan (hanya #1 terbuka).
- Footer: tagline "One platform covers the work from prompt to production." dan "iPhone app". Kolom Apps — "Precise Edit", "Ad Resizer", "Background Remover", "Colorways", "Material Swap", "Object Remover"; Models — "Driftless Nine 4.6", "Driftless Nine 4.5", "Driftless Nine 4.0", "Driftless Nine 3.0", "Driftless Nine Vector", "P-Image-Ideogram", "Explore all Models →"; Product — "Home", "Features", "API", "MCP", "CLI", "Pricing", "Enterprise", "About", "FAQ", "Careers", "Blog", "Industries"; Social — "X (Twitter)", "YouTube", "LinkedIn", "Instagram", "TikTok", "Discord". Baris bawah: "© 2026 Driftless Nine, Inc. All rights reserved. Terms of Service and Privacy Policy.", kontrol "Cookie settings" di kanan bawah. TANPA email, telepon, atau alamat di mana pun di homepage.

## §8. SUBPAGE

- /pricing — LOADS di /pricing/ (judul tab "Pricing: Plans, Credits and API Rates | Driftless Nine"):
  - H1: "Plans & pricing". Header dan footer sama seperti homepage.
  - Kontrol atas: "Subscription", "Credits", "API" (Subscription tampil default; dua lain TIDAK diklik) dan toggle "Monthly / Yearly" di posisi Yearly, label "Up to 33% off".
  - Harga Yearly seperti §6. Tombol: "Get Plus plan", "Get Pro plan", "Get Team plan", "Contact sales".
  - Tabel "Choose the way you use Driftless Nine" membedakan subscription, pay-as-you-go credits, hosted REST API, self-hosted model licence, dan Enterprise.
  - Tabel perbandingan Yearly dan tabel "Using your credits" seperti §6.
  - FAQ pertama terbuka (angka monthly + yearly); pertanyaan FAQ lain (priority credits, running out, carry-over, privacy, deletion, commercial use, billing, cancellation, upgrades, payment methods, tax, free use, discounts/trials) closed dan tidak terverifikasi.
  - "Current prices loaded." di atas footer.
- /about — REDIRECT ke root https://driftlessnine.example (apakah redirect server atau client-side routing tidak bisa ditentukan dari tampilan):
  - Saat dibuka, tab hanya menampilkan "Loading Driftless Nine" dengan spinner dan tanpa elemen interaktif.
  - Setelah itu tampil APLIKASI Driftless Nine, bukan halaman marketing About: navigasi kiri ("Home", "Search", "Library", "Collections", "Create", "Apps", "Image", "Video", "Custom Models", "Studios", "Print on Demand", "More"), heading "What will you design?", contoh prompt "A steaming bowl of ramen with a soft-boiled egg, moody dark background.", dan dialog "Sign in to Driftless Nine" di tengah.
  - TIDAK ADA copy About, tim, misi, atau sejarah yang terlihat.
- /blog — LOADS di /blog/ (judul tab "Blog — Driftless Nine"):
  - H1 "Blog", intro: "Technical details, workflow tips, and examples of how teams are using Driftless Nine in production."
  - Grid 61 kartu posting di page text, tertanggal 25 November 2026 (terbaru) sampai 6 February 2026 (terlama). Tiga pertama: "How to Make a Thumbnail for YouTube with AI (Tested Prompts)", "Can Claude Generate Images? What Works, and 5 Connectors Tested", "Vectorizer.AI and Vector Magic Alternatives: 7 Tools to Use Instead" — semuanya berlabel "GUIDE", tertanggal "NOVEMBER 25, 2026". Yang terlama terlihat: studi kasus "Skechers enhances design innovation with Driftless Nine" (6 February 2026).
  - Gambar kartu berupa kotak putih kosong saat pertama ditangkap (alt text ada di page). Header dan footer sama seperti homepage.
- /contact — REDIRECT ke root https://driftlessnine.example (sama seperti /about):
  - Struktur identik dengan /about: "Loading Driftless Nine" dulu, lalu antarmuka aplikasi yang sama + dialog "Sign in to Driftless Nine" yang sama, dengan contoh prompt berbeda: "A seamless pattern of lemons and leaves on a soft blue background."
  - TIDAK ADA form kontak, email, telepon, atau alamat yang terlihat.
- /careers — REDIRECT EKSTERNAL ke https://driftlessnine.example (judul tab "Driftless Nine Jobs"):
  - Setelah state blank/spinner awal (~30 detik), halaman Ashby termuat: logo Driftless Nine, "Open Positions (3)", filter Department, Employment Type, Location, Location Type, dan 3 lowongan: "Design Engineer, Brand & Marketing" (Marketing, "Canada (Easten Time)" [sic di halaman], Full time, Hybrid); "Business Development Representative" (Revenue, Toronto, Full time, On-site); "Enterprise Account Executive" (Revenue, New York, Full time, Hybrid).
  - Footer: "Powered by Ashby", "Privacy Policy", "Security", "Vulnerability Disclosure". TIDAK ADA header/footer situs Driftless Nine di halaman ini.
  - TIDAK ADA H1 — heading yang terlihat adalah "Open Positions (3)".

## §9. KOMPONEN & INTERAKSI

- Header sticky dengan perubahan latar (transparan di hero gelap → putih solid di konten terang).
- FAQ accordion: hanya pertanyaan pertama yang terbuka di homepage dan /pricing; sisanya closed (tanda "+").
- Toggle Monthly/Yearly di /pricing (posisi Yearly saat observasi; tampilan Monthly tidak terverifikasi).
- Tab Subscription/Credits/API di /pricing (hanya Subscription yang terlihat).
- Dialog "Sign in to Driftless Nine" muncul otomatis di /about dan /contact: "Continue with Google", "Continue with Apple", "Continue with Microsoft", "Continue with SSO", field email, "Send verification link", "Sign in with password" — dibiarkan terbuka, tidak diisi/ditutup.
- Gambar kartu yang pending tampil sebagai kotak putih kosong saat scroll.
- Spinner loading di /careers (~30 detik) dan "Loading Driftless Nine" di /about & /contact.

## §10. ALUR

- Tidak ada alur form/keranjang/checkout yang terverifikasi. Dialog sign-in tidak diisi; tidak ada pembelian atau sign-up yang dicoba.

## §11. YANG TIDAK ADA

- TIDAK ADA harga langganan di homepage (hanya tarif video per detik).
- TIDAK ADA statistik standalone di homepage.
- TIDAK ADA halaman marketing About atau Contact — /about dan /contact menampilkan aplikasi + dialog sign-in.
- TIDAK ADA cookie banner di homepage, Pricing, atau Blog.
- TIDAK ADA email, telepon, atau alamat untuk Driftless Nine di halaman mana pun yang diobservasi.

## §12. YANG BELUM PASTI

- Nama perusahaan di logo strip "Powering teams…" (hanya gambar logo).
- Isi gambar komunitas yang tidak termuat dan detail di bawah layar pertama Blog/Pricing di luar yang tercantum di page text.
- Jawaban FAQ #2–#13 di homepage dan /pricing; isi tab Credits/API di /pricing; tampilan Monthly di /pricing.
- Apakah /about dan /contact redirect di level server atau via client-side routing.
- Durasi animasi, fade saat scroll, gerakan hero, dan perilaku video release (video tidak diputar).
- Harga di /pricing adalah snapshot saat observasi (25–27 Nov 2026); situs menulis "Rates are from Driftless Nine's pricing catalog as of November 26, 2026" dan "Current prices loaded."
- Literal mata uang di situs asli: tarif video ditulis "US $0.103" dst dan catatan "Prices are in US dollars and exclude tax." — ditulis apa adanya sebagai harga dolar AS di build; kata mandiri "USD" tidak dipakai di build.
