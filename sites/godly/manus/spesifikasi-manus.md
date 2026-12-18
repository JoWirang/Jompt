# SPESIFIKASI REPLIKA — Solstice Works Two (#683, Godly, batch 137)

## 1. IDENTITAS
- Situs: Solstice Works Two — https://solsticeworkstwo.example
- Nomor: #683 (fase 2 Godly)
- Folder: `godly/Solstice Works Two/`
- Judul tab homepage: "Solstice Works Two: Hands On AI"
- Meta description (terminal): "Solstice Works Two is the action engine that goes beyond answers to execute tasks, automate workflows, and extend your human reach."

## 2. RINGKASAN
Solstice Works Two adalah AI "hands on" yang mengeksekusi tugas, bukan hanya menjawab. Homepage sangat minimal: hanya hero (H1 + kotak input + chip saran + thumbnail video "Introducing Solstice Works Two 2.0") lalu blok penutup/footer dengan tombol download. Ada bar Black Friday dengan countdown yang berdetik. Header sticky; bar pengumuman tidak sticky.

## 3. STRUKTUR NAVIGASI
- Bar pengumuman (homepage, di atas header, tidak sticky): "Up to 33% off this Black Friday" + countdown "Ends in 3 days 05:08:34" (berdetik; "3 days" tidak berubah selama observasi).
- Header (sticky): logo "Solstice Works Two"; nav "Product", "Solutions", "Pricing", "Resources", "Company"; kanan "Sign in" dan tombol gelap "Try Solstice Works Two Free".
- /pricing dan /about: teks Black Friday yang sama muncul DI BAWAH header ("Up to 33% off this Black Friday Ends in 3 days 05:07:48" di /pricing; "…05:07:38" di /about).
- /blog: tidak ada bar Black Friday; bar abu-abu di bawah header: "Introducing Solstice Works Two 2.0 →".
- /contact dan /careers: tanpa bar pengumuman, header, maupun footer — hanya 404 polos.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #34322d, #0081f2, #f8f8f7, #1a1a1a, #1f1f1f, #1a93fe, #e5e7eb, #9ca3af.
- Font (terminal): stack sistem (-apple-system, Segoe UI…), a book serif / a book serif (serif, dipakai H1), a math font.
- H1 (terminal): class "text-center font-serif … text-[36px]", margin bawah 32px. Container max-w 1080px / 768px / 90%.
- Breakpoint: 560/640/768/1024/1280/1440. Radius tersering: 9999px (pill). Ukuran teks tersering: 14px, 13px, 16px, 24px, 32px. prefers-reduced-motion: 11 aturan @solsticeworkstwo.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "What can I do for you?"
2. Blok penutup/footer — H2 "Less structure. More time for what actually matters."
3. Footer (kolom + baris bawah)

## 6. HARGA & STATISTIK
- Homepage: tidak ada harga; satu-satunya teks terkait harga adalah "Up to 33% off" di bar Black Friday.
- /pricing (tampilan tahunan; "Annually" terpilih): Free "$0 / month", "Try Solstice Works Two on simple tasks", "300 credits / day"; Pro "$17 / month", "billed yearly", "For everyday productivity", "4,000 credits / month", tombol "Get Started"; Max "$134 / month", "$200" dicoret, "$1,600 for first year, then $2,000/year, before tax", badge "33% OFF", "Run your work and business", "40,000 credits / month", tombol "Get Started". Tombol "Get Started" di ketiga plan. Semua harga memakai "$"; tidak ada mata uang lain di atas halaman.
- Harga bulanan (non-tahunan) tidak teramati — toggle tidak diklik.

## 7. DETAIL HOMEPAGE
- Hero: H1 "What can I do for you?"; kotak input placeholder "Ask anything"; kontrol "Model", "Slides", "+", "Browse", "Attach", "Record"; chip saran: "📊 Create an Excel file", "🌐 Build a website", "🗺️ Research a city", "🎥 Create a video", "🧑‍💼 Analyze my resume".
- Thumbnail video di tengah hero: still orang di depan komputer, tombol play melingkar, caption "Introducing Solstice Works Two 2.0". Tidak ada kontrol player, autoplay, muted, atau loop yang terlihat; tidak diputar.
- Blok penutup: H2 "Less structure. More time for what actually matters."; copy (ringkasan): mengajak mengunduh Solstice Works Two dan menggunakannya di iOS, Android, macOS dan Windows; tombol "Download for Mac" dan "Download for Windows"; baris "iOS, Android, macOS, Windows".
- Pada load pertama, teks hero, kotak input dan chip tidak terlihat di screenshot pertama padahal ada di teks halaman; setelah satu reload terlihat. Apakah itu fade-in atau render lambat tidak dapat dipastikan dari observasi saja.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (fade-in) | home-enter .5s cubic-bezier(.22,1,.36,1) backwards ada di CSS; text-fade-in .4s cubic-bezier(.33,1,.68,1) forwards ada di CSS | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 2 | Countdown Black Friday | countdown berdetik tiap 1 detik (terverifikasi observasi); tidak ada nilai durasi di CSS | tidak tercatat | terverifikasi |
| 3 | Harga rolling digits | rolling/countup/digit 308 penyebutan di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Header sticky | header-fade-in .4s cubic-bezier(.33,1,.68,1) forwards ada di CSS; header sticky (terverifikasi observasi) | cubic-bezier(.33,1,.68,1) | terverifikasi |
| 5 | Tombol (hover) | transition-duration .15s (67× di CSS) | cubic-bezier(.4,0,.2,1) (66× di CSS) | terverifikasi |
| 6 | Video thumbnail hero | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Loader/spinner | 0 elemen loader/spinner terlihat (terverifikasi observasi); loading-blink 1.4s infinite ada di CSS | tidak tercatat | terverifikasi |
| 8 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Marquee | keyframe marquee ada di CSS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Shimmer teks | shimmer-text-sweep 1.333s linear infinite ada di CSS | linear | BELUM terverifikasi |
| 11 | Spin | spin .45s linear 2 ada di CSS | linear | BELUM terverifikasi |
| 12 | FrameSwitch | frameSwitch .9s step-end infinite ada di CSS | step-end | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Countdown Black Friday berdetik tiap detik (05:08:34 → 05:08:22 → 05:08:05 selama observasi).
- Hero muncul setelah load (fade-in atau render tertunda — tidak dapat dipastikan).
- Angka harga dirender sebagai rolling digits (digit tampak bertumpuk/teracak di ekstraksi teks, sementara screenshot menunjukkan "$17" dan "$134" bersih).
- Gambar kartu recent-post di /blog termuat belakangan; dua kartu masih blank putih saat tangkapan.
- Tidak ada loader/spinner atau dialog cookie yang terlihat.

## 9. SUBPAGE
- /pricing: H1 "Solstice Works Two Pricing Plans"; baris pendukung (ringkasan): pengguna bisa ganti plan atau batalkan kapan saja; toggle "Monthly" dan "Annually · Save up to 33%" ("Annually" terpilih); tiga plan di §6; daftar fitur lengkap di bawah fold tidak teramati.
- /about: heading display terbesar "About Us" (level heading TIDAK dikonfirmasi sebagai H1 — dibangun sebagai paragraf display, bukan H1); gambar gaya lukisan tangan robot dan tangan manusia (ala Creation of Adam); label "Our Mission" + kalimat "To extend human reach by giving everyone the code to leverage their life."; konten di bawah atas tidak teramati.
- /blog: H1 "Blog"; banner "Introducing Solstice Works Two 2.0 →"; featured post "Introducing Solstice Works Two 2.0" ("Product · September 28, 2026"; ringkasan: model lebih kuat, dirancang untuk pekerjaan jangka panjang, mode "Agent" baru menjalankan dan mengelola hingga 100 sub-agent simultan; gambar lebar antarmuka produk + orang di meja); H2 "Recent posts"; filter: All, Academy, Customer Stories, Product, Resources, Other; tiga recent post pertama: "How to Make Gamekit Games with AI — No Coding Required" (Product · Nov 16, 2026); "Meet Solstice Works Two 2.0: Built for Serious Work — Introducing Data Agent and Agent Mode" (Product · Nov 6, 2026); "Rebuilding Solstice Works Two: What it takes to deliver a great AI product" (Product · Oct 30, 2026). Dua gambar kartu masih blank putih (loading tidak lengkap).
- /contact: halaman 404 polos putih gaya Next.js; judul tab "Solstice Works Two"; H1 "404"; H2 "This page could not be found."; tanpa header, nav, bar, footer, tombol, atau konten lain.
- /careers: halaman 404 polos putih gaya Next.js; judul tab "404: This page could not be found."; H1 "404"; H2 "This page could not be found."; tanpa header, nav, bar, footer, tombol, atau konten lain.

## 10. FOOTER
- H2 penutup + tombol download (lihat §7) + baris "iOS, Android, macOS, Windows".
- Link sosial hanya ikon tanpa label teks: X, Linkwork, Tubeview, Snapgram, Chatroom, Clipstream.
- Kolom: Products — Solstice Works Two 2.0, Pricing, Changelog, Download, Solstice Works Two API, Solstice Works Two on Mobile; Resources — Solstice Works Two Academy, Solstice Works Two Blog, Solstice Works Two Template Gallery, Solstice Works Two MCP, Solstice Works Two Status, Solstice Works Two Brand Kit; Solutions — Marketing, Sales, Education, Legal, Design, Engineering, Research, Product Management; Company — About us, Careers, Contact us, Terms of Service, Privacy Policy, Security & Trust, Do Not Sell or Share My Personal Information.
- Baris bawah: "© 2026 Solstice Works Two", "English", "All Systems Operational" dengan titik hijau.
- Catatan: link footer "Careers" dan "Contact us" mengarah ke /careers dan /contact, namun kedua URL langsung itu mengembalikan 404 polos; link itu sendiri tidak diklik.

## 11. ALUR PENGGUNA
- Hero → input "Ask anything" / chip saran → thumbnail "Introducing Solstice Works Two 2.0" → blok download → footer.
- /pricing → toggle tahunan/bulanan → plan Free/Pro/Max → "Get Started".
- Link footer "Careers"/"Contact us" mengarah ke halaman 404 polos.

## 12. YANG BELUM PASTI
- Apakah thumbnail hero "Introducing Solstice Works Two 2.0" adalah video yang bisa diputar atau tautan gambar statis; autoplay, muted, loop, durasi, kontrol — tidak diklik/diputar.
- Apakah header sticky di /pricing, /about, /blog — hanya bagian atas yang teramati tanpa scroll.
- Apakah loader/spinner/dialog cookie muncul di momen lain atau setelah interaksi — tidak terlihat di tangkapan, interaksi tidak diuji.
- Waktu akhir pasti countdown Black Friday, apa yang terjadi saat mencapai nol, dan harga bulanan — toggle tidak diklik.
- Daftar fitur pricing lengkap dan semua konten /about dan /blog di bawah atas — tidak teramati.
- Apakah link footer/header/tombol download berfungsi dan ke mana — tidak diklik.
- Level heading "About Us" di /about — teks display terbesar, tapi tidak dilabeli H1 di tampilan observasi.
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 12 baris (6V/5B/1X); sel Durasi/Easing terisi: 17.
