# SPESIFIKASI REPLIKA — Meridian Studio 53 (#760, Lapa, batch 152)

## 1. IDENTITAS
- Situs: Meridian Studio 53 — https://meridianstudio53.example
- Nomor: #760 (fase 2 Lapa)
- Folder: `lapa/Meridian Studio 53/`
- Judul tab homepage: "Meridian Studio 53: An AI Expert that follows your cursor"
- Meta description (terminal): "Get help right where you're stuck. Meridian Studio 53 sees your screen when you ask, explains what you're looking at, and takes action in apps on your Mac."

## 2. RINGKASAN
Meridian Studio 53 adalah computer use agent (Mac, Apple Silicon) yang bekerja seperti technical co-founder: melihat layar dan bertindak di aplikasi. Homepage: hero dengan H1 "You talk. Meridian Studio 53 builds.", tab "Use Meridian Studio 53 for", "Every app. One Meridian Studio 53.", "Works on your whole computer.", "Simple pricing." (PRO $30/month, MAX $100/month), FAQ, CTA penutup "Hold fn + Control. Say what you want.", footer. /pricing menampilkan harga tahunan yang BERBEDA (PRO $20/mo, MAX $67/mo); /about, /contact, /careers 404; /blog halaman nyata yang sempat blank putih ~10 detik. TIDAK ADA cookie dialog, loader, atau video yang terlihat di browser.

## 3. STRUKTUR NAVIGASI
- Header homepage: TETAP terlihat di atas di setiap screenshot saat scroll (sticky/fixed). Logo "Meridian Studio 53" (gambar/link, kiri atas); nav "How it works", "Pricing", "FAQ"; tombol "Email me the Mac link".
- Header /pricing dan /blog BERBEDA dari homepage: logo "Meridian Studio 53", link "Learn", tombol "SIGN IN" dan "START VIBING".
- 404: TIDAK ADA header atau footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #00A3FF (aksen biru), #0ea5e9, #0284c7, #e2e8f0 (border), #8e8e93, #0f172a (teks), #111827, #1d1d1f, #e5e7eb, #9ca3af, #e0f2fe.
- Font (terminal): -apple-system / "SF Pro Text" / "Inter", "CS-Mono".
- H1 di HTML mentah: 1 tag H1 "You talk. Meridian Studio 53 builds." — tersembunyi secara visual (position absolute, left -9999px, SEO h1); H1 yang terlihat di-render JS, jadi tidak ada aturan transition/animation untuk H1 di CSS.
- Breakpoint (terminal): min-width 768px, 1024px, 640px, 1280px, 1536px; max-width 900px. Radius tersering 50% / 999px, lalu 16px, 18px, 14px, 22px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "You talk. Meridian Studio 53 builds." Teks hero: "Meridian Studio 53 is a computer use agent that works like a technical co-founder." (Kalimat berikutnya terpotong di page view pada "Say what you want and watch it b" dan tidak dikutip lebih jauh.) Tombol/link: "Email me the Mac link", "See how it works", "Windows waitlist". Hero image: "A MacBook with Meridian Studio 53 in the notch" (panel berlabel).
2. "Use Meridian Studio 53 for" (H3) — tab: "Building" (selected), "Work", "School", "Everyday".
3. "Every app. One Meridian Studio 53." — empat grup "Building", "Work", "School", "Everyday"; contoh: "Build any app", "Manage your product", "Brainstorm ideas", "Ship". Link: "View Example Tasks".
4. "Works on your whole computer." — teks pendukung: "Find my design in Figma, then use it to build my app" dan "Open my code editor and implement what I planned in Linear".
5. "Simple pricing." — "7-day free trial with 100 credits"; toggle "Monthly" dan "Yearly SAVE UP TO 33%". Harga (lihat §6).
6. "Frequently asked questions." — "What to know about me, privacy, and getting started." Tab topik: "Getting started", "What it does", "Privacy & safety", "Plans & pricing". Pertanyaan: "What is Meridian Studio 53?", "Do I need to know how to code to use Meridian Studio 53?", "How do I start Meridian Studio 53?", "Does Meridian Studio 53 work on Windows?" (Jawaban tidak tercatat di laporan.)
7. CTA penutup — "Hold fn + Control. Say what you want." — "Meridian Studio 53 sees your screen and does it in your apps. Try it free for 7 days." Tombol: "EMAIL ME THE MAC LINK". Catatan: "Meridian Studio 53 is a Mac app (Apple Silicon). We'll send the link to open on your Mac."
- Footer: link "Home", "How it works", "Pricing", "FAQ", "About", "Learn", "Help Center", "Contact", "Blog", "Legal", "Privacy", "Terms", "Community", "Instagram", "YouTube", "X", "TikTok", "Discord". Bawah: "© 2025 Meridian Studio 53" (tahun apa adanya). Footer mengulang "Email me the Mac link" dan "Meridian Studio 53 is a Mac app (Apple Silicon). We'll send the link to open on your Mac."

## 6. HARGA & STATISTIK
- Harga HOMEPAGE (toggle Monthly): "PRO" — "$30" "/month" — "For builders working with Meridian Studio 53 every week." — "500 credits / month", "Voice Chat", "Learn Mode", "Auto Mode", "Full access to education platform"; tombol "GET PRO". "MAX" — "$100" "/month" — "Most popular" — "For builders who want Meridian Studio 53 doing the heavy lifting." — "2,000 credits / month", "Voice Chat", "Learn Mode", "Auto Mode", "Full access to education platform"; tombol "GET MAX". "7-day free trial with 100 credits".
- Harga /PRICING (berbeda — lihat §12): "FREE" — "$0" — "forever" — "100 credits"; "PRO" — "$20/mo billed annually" — "$240/year" — "500 credits / month"; "MAX" — "$67/mo billed annually" — "$804/year" — "2,000 credits / month" ("Most popular" ada di "MAX"). Tombol: "START FREE", "GET PRO", "GET MAX".
- Angka lain: "$1.5M ARR" (judul artikel blog, bukan harga).

## 7. DETAIL HOMEPAGE
- Cookie dialog: TIDAK ADA di homepage maupun sub-page; tidak ada teks cookie yang ditampilkan.
- Loader: TIDAK ADA; tidak ada teks loader atau pesan spinner di homepage.
- Video: TIDAK ADA; tidak ada video yang bermain dan tidak ada pesan error video. Visual hero adalah gambar MacBook.
- Header sticky; hero image panel berlabel.
- Reload: homepage di-reload 1x (tidak ada perubahan yang dicatat); homepage dikunjungi sekali lagi via URL langsung hanya untuk verifikasi wording hero.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | H1 terlihat di-render JS; tidak ada aturan transition/animation untuk H1 di CSS | tidak tercatat | terverifikasi |
| 2 | Hero rise (ht-hrise) | .25s–.62s | var(--r-rise) — nilai variabel tidak tercatat | tidak terverifikasi |
| 3 | Bob (ht-bob) | 2.4s / 4s | ease-in-out | tidak terverifikasi |
| 4 | Blink (ht-blink) | 1s | steps(1) | tidak terverifikasi |
| 5 | Dot (ht-dot) | 1.4s | ease-in-out | tidak terverifikasi |
| 6 | Gradien (gradient-x / gradient-rotate) | 6s / 3s | ease / linear | tidak terverifikasi |
| 7 | Transisi umum (all) | .12s / .18s / .42s | cubic-bezier(.32, .72, 0, 1) (.42s) | tidak terverifikasi |
| 8 | Header (sticky) | header sticky teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Cookie dialog | 12 "cookie" di HTML mentah (CookieYes consent; dialog tidak pernah tampil, terverifikasi observasi) | tidak tercatat | tidak terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tab "Use Meridian Studio 53 for" ("Building" selected) dan tab topik FAQ: presentasional (klik mengganti pilihan di replika).
- Tombol "Email me the Mac link" / "See how it works" / "Windows waitlist" / "GET PRO" / "GET MAX": presentasional.
- Toggle Monthly / Yearly: presentasional (harga homepage dibangun dengan toggle Monthly seperti teramati).

## 9. SUBPAGE
- /pricing — halaman nyata. Judul tab: "Meridian Studio 53 Pricing: Start Free, Your AI Technical Co-Founder". TIDAK ADA H1; TIDAK ADA H2. Teks atas: "Built for Builders" dan "Everything you need to build real apps with AI." Header berbeda (logo "Meridian Studio 53", link "Learn", tombol "SIGN IN" dan "START VIBING"). Teks: "Simple pricing.", "7-day free trial with 100 credits", toggle "Monthly" dan "Yearly SAVE UP TO 33%". Harga seperti §6 (tahunan). TIDAK ADA cookie dialog, loader, atau video.
- /about — 404. Judul tab: "Page Not Found | Meridian Studio 53". Teks persis: "404", "Page Not Found", "Sorry, we couldn't find the page you were looking for." Tombol: "Go Home" dan "Go Back" (terdaftar di page view, tidak jelas terlihat di screenshot). TIDAK ADA H1 atau H2, TIDAK ADA header atau footer.
- /blog — halaman nyata. Judul tab: "What's Vibing: The Blog for AI Builders | Meridian Studio 53". TIDAK ADA H1; TIDAK ADA H2. Teks atas: "What's Vibing", "The Blog for AI Builders", "Insights, tutorials, and stories for builders using AI to ship real products.", "Featured", "Latest". Header seperti /pricing. Delay: saat pertama dibuka (dan saat dibaca kedua), halaman blank putih tanpa teks, loader, atau pesan error; setelah ditunggu 10 detik halaman tampil dengan kartu artikel: "Meridian Studio 53 is now fully free to use", "How I Built and Launched My First App as a Non-Technical Founder in 3 Days", "How I Turned a Failed Startup Into a $1.5M ARR AI Agent Business (And Why 'Agents' Are the Real AI Revolution)", "How to Build Your First Agent App with Meridian Studio 53". Catatan footer: "© 2026 Meridian Studio 53. All rights reserved."
- /contact — 404, sama seperti /about.
- /careers — 404, sama seperti /about.

## 10. FOOTER
- Lihat §5. Link: Home, How it works, Pricing, FAQ, About, Learn, Help Center, Contact, Blog, Legal, Privacy, Terms, Community, Instagram, YouTube, X, TikTok, Discord. Bawah: "© 2025 Meridian Studio 53" (tahun apa adanya, meski observasi 2026). Footer blog: "© 2026 Meridian Studio 53. All rights reserved."

## 11. ALUR PENGGUNA
- Hero → Use Meridian Studio 53 for → Every app. One Meridian Studio 53. → Works on your whole computer. → Simple pricing. → FAQ → CTA penutup → Footer.
- "Pricing" → /pricing. /about, /contact, /careers → 404. /blog → halaman Blog (delay blank putih ~10 detik).

## 12. YANG BELUM PASTI
- TIDAK ADA literal "USD" di situs ini — harga hanya memakai simbol "$"; tidak ada literal mata uang untuk dicatat.
- HARGA BERBEDA antar halaman: homepage (toggle Monthly) PRO $30/month, MAX $100/month; /pricing PRO $20/mo billed annually ($240/year), MAX $67/mo billed annually ($804/year), FREE $0 — keduanya dibangun persis seperti masing-masing halaman menampilkannya; beda dicatat di sini.
- Footer "© 2025 Meridian Studio 53" (homepage) vs "© 2026 Meridian Studio 53. All rights reserved." (blog) — keduanya dibangun apa adanya.
- 12× "cookie" di HTML mentah: CookieYes consent (cdn-cookieyes.com; komentar kode: "the consent banner is part of the page") — dialog TIDAK pernah tampil di observasi browser; tidak dibangun.
- 0 <video> dan 0 "loader" di HTML mentah.
- H1 di HTML mentah tersembunyi secara visual (SEO h1, position absolute left -9999px); H1 yang terlihat di-render JS. Build memakai 1 H1 yang terlihat di homepage.
- Jawaban FAQ tidak tercatat di laporan — hanya pertanyaan yang dibangun, dengan catatan.
- Kalimat hero kedua terpotong di page view ("Say what you want and watch it b") — tidak dikutip lebih jauh.
- H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers — hanya homepage yang punya H1).
- §8A counts: 10 baris (2V/0B/8X); sel Durasi/Easing terisi: 16.
