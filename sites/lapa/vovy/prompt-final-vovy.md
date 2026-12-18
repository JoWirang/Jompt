# PROMPT FINAL — Meridian Studio 53 (#760, Lapa, batch 152)

Replika 1:1 situs Meridian Studio 53 (https://meridianstudio53.example) — homepage 7 section + footer + /pricing dan /blog nyata (tanpa H1) + 3 sub-halaman 404 identik. Tulis SEMUA copy dari spesifikasi `spesifikasi-vovy.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (sticky): logo "Meridian Studio 53" + nav "How it works", "Pricing", "FAQ"; tombol "Email me the Mac link".
- Hero: H1 "You talk. Meridian Studio 53 builds." "Meridian Studio 53 is a computer use agent that works like a technical co-founder." (Kalimat berikutnya terpotong di page view dan TIDAK dikutip lebih jauh.) Tombol: "Email me the Mac link", "See how it works", "Windows waitlist". Gambar hero sebagai panel berlabel: "A MacBook with Meridian Studio 53 in the notch."
- "Use Meridian Studio 53 for" (H3): tab "Building" (selected), "Work", "School", "Everyday".
- "Every app. One Meridian Studio 53.": grup "Building", "Work", "School", "Everyday"; "Build any app", "Manage your product", "Brainstorm ideas", "Ship". Link "View Example Tasks".
- "Works on your whole computer.": "Find my design in Figma, then use it to build my app", "Open my code editor and implement what I planned in Linear".
- "Simple pricing.": "7-day free trial with 100 credits"; toggle "Monthly" / "Yearly SAVE UP TO 33%". Harga HOMEPAGE: PRO "$30" "/month" — "For builders working with Meridian Studio 53 every week." — "500 credits / month", "Voice Chat", "Learn Mode", "Auto Mode", "Full access to education platform"; tombol "GET PRO". MAX "$100" "/month" — "Most popular" — "For builders who want Meridian Studio 53 doing the heavy lifting." — "2,000 credits / month", fitur sama; tombol "GET MAX".
- "Frequently asked questions.": "What to know about me, privacy, and getting started." Tab topik: "Getting started", "What it does", "Privacy & safety", "Plans & pricing". Pertanyaan: "What is Meridian Studio 53?", "Do I need to know how to code to use Meridian Studio 53?", "How do I start Meridian Studio 53?", "Does Meridian Studio 53 work on Windows?" (jawaban tidak tercatat — catat itu).
- CTA penutup: "Hold fn + Control. Say what you want." — "Meridian Studio 53 sees your screen and does it in your apps. Try it free for 7 days." Tombol "EMAIL ME THE MAC LINK". "Meridian Studio 53 is a Mac app (Apple Silicon). We'll send the link to open on your Mac."
- Footer: link Home, How it works, Pricing, FAQ, About, Learn, Help Center, Contact, Blog, Legal, Privacy, Terms, Community, Instagram, YouTube, X, TikTok, Discord. "Email me the Mac link" + catatan Mac app diulang. "© 2025 Meridian Studio 53" (tahun apa adanya).

## SUB-HALAMAN
- pricing.html: halaman nyata, TANPA H1 dan TANPA H2. Teks atas: "Built for Builders", "Everything you need to build real apps with AI." Header berbeda: logo "Meridian Studio 53", link "Learn", tombol "SIGN IN", "START VIBING". "Simple pricing.", "7-day free trial with 100 credits", toggle "Monthly" / "Yearly SAVE UP TO 33%". Harga TAHUNAN (berbeda dari homepage): FREE "$0" "forever" "100 credits"; PRO "$20/mo billed annually" "$240/year" "500 credits / month"; MAX "$67/mo billed annually" "$804/year" "2,000 credits / month" ("Most popular" di MAX). Tombol "START FREE", "GET PRO", "GET MAX".
- about.html, contact.html, careers.html: SEMUA 404 identik. TIDAK ADA H1/H2, TIDAK ADA header/footer. Teks persis: "404", "Page Not Found", "Sorry, we couldn't find the page you were looking for." Tombol "Go Home", "Go Back".
- blog.html: halaman nyata, TANPA H1 dan TANPA H2. Header seperti /pricing. Teks atas: "What's Vibing", "The Blog for AI Builders", "Insights, tutorials, and stories for builders using AI to ship real products.", "Featured", "Latest". Kartu artikel: "Meridian Studio 53 is now fully free to use", "How I Built and Launched My First App as a Non-Technical Founder in 3 Days", "How I Turned a Failed Startup Into a $1.5M ARR AI Agent Business (And Why 'Agents' Are the Real AI Revolution)", "How to Build Your First Agent App with Meridian Studio 53". Catatan: halaman sempat blank putih ~10 detik sebelum render. Footer: "© 2026 Meridian Studio 53. All rights reserved."

## ATURAN
- 0 video, 0 gambar, 0 inline script. 0 <video> di HTML mentah.
- JANGAN membangun H1 di /pricing, /about, /blog, /contact, /careers — hanya homepage yang punya H1.
- JANGAN mengarang jawaban FAQ — hanya pertanyaan yang tercatat, dengan catatan jawaban tidak tercatat.
- Harga homepage dan /pricing BERBEDA — bangun masing-masing persis seperti halamannya; jangan diseragamkan.
- Footer homepage "© 2025 Meridian Studio 53" dan footer blog "© 2026 Meridian Studio 53. All rights reserved." dibangun apa adanya.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio53.example — dicek terminal 28 Nov 2026, homepage 17.082 byte (React SPA shell), CSS 1 file, total 531.419 karakter.
- Font: -apple-system / "SF Pro Text" / "Inter", "CS-Mono".
- Warna token: #00A3FF (aksen), #0ea5e9, #0284c7, #e2e8f0 (border), #8e8e93, #0f172a (teks), #111827, #1d1d1f, #e5e7eb, #9ca3af, #e0f2fe.
- Durasi & easing: transition all .12s / .18s / .42s cubic-bezier(.32, .72, 0, 1); all .4s var(--ease); background .2s / .3s / .4s / .8s; opacity .25s / .35s; height .55s var(--ease); left/top .5s / 1.1s cubic-bezier(.65, 0, .35, 1); ht-hrise .25s–.62s var(--r-rise); ht-bob 2.4s / 4s ease-in-out infinite; ht-blink 1s steps(1) infinite; ht-dot 1.4s ease-in-out infinite; gradient-x 6s ease infinite; gradient-rotate 3s linear infinite; bounce 1s infinite; marquee-left / marquee-right. Easing tersering: ease (42×), cubic-bezier(.4, 0, .2, 1) (16×), ease-in-out (10×).
- Breakpoint: min-width 768px, 1024px, 640px, 1280px, 1536px; max-width 900px. Radius tersering 50% / 999px, lalu 16px, 18px, 14px, 22px. prefers-reduced-motion: 2 aturan.
- H1 di HTML mentah: 1 tag H1 "You talk. Meridian Studio 53 builds." tersembunyi visual (position absolute, left -9999px, SEO h1); H1 terlihat di-render JS.
- 0 <video> dan 0 "loader" di HTML mentah; 12 "cookie" di HTML mentah (CookieYes consent, cdn-cookieyes.com — dialog tidak pernah tampil di browser).
- Meta description: "Get help right where you're stuck. Meridian Studio 53 sees your screen when you ask, explains what you're looking at, and takes action in apps on your Mac."
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.
