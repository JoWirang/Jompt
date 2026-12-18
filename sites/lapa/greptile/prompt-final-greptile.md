# PROMPT FINAL — Northbound 91 (#710, Lapa, batch 142)

Replika 1:1 situs Northbound 91 (https://northbound91.example) — homepage + /pricing, /blog, /contact, /careers live; /about 404. Tulis SEMUA copy dari spesifikasi `spesifikasi-greptile.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Latar putih, teks gelap, aksen hijau. Announcement bar hijau: "Introducing a new way to review your PRs." + link "Read the announcement" (terlihat jelas di /blog, /contact, /careers; di homepage tidak terbaca jelas — bangun barnya + catatan).
- Header sticky: logo Northbound 91 kiri; link "EXAMPLES", "PRICING", "FEATURES" (button), "ENTERPRISE", "BLOG", "RESOURCES" (button), "Contact sales", "Sign up".
- Hero: H1 "Stop shipping bugs with AI code review"; tombol "Start reviewing for free" dan "See examples"; small print "No credit card required", "200 free credits", "Set up in 2 minutes"; "Northbound 91 is SOC 2 Type II certified". Kartu code-review gelap: "Northbound 91", "+12", label "Request changes" (panel berlabel, BUKAN video).
- "Trusted by engineering teams at" — panel catatan: baris logo tampak kosong di screenshot; nama-nama berikut hanya dari outline dan TIDAK terbaca sebagai logo: Vercel, Replit, Linear, Tailscale, PostHog, Rootly, Cline, Inkeep, Sourcegraph, n8n, Rogo, OpenAI, Perplexity, Y Combinator, Anthropic, OpenClaw, Notion.
- "How Northbound 91 reviews every PR" (H2, area kosong di screenshot): label "HOW IT WORKS", link "Learn more"; kartu "01 Connect", "02 Review", "03 Ship" (tanpa ringkasan — tidak dicatat verbatim) + panel ilustrasi kotak gelap kosong.
- "Catch them all" (H2, area kosong di screenshot): kartu "NULL POINTER" ("Checks for missing null checks in new code paths"), "SECURITY" ("Detects injection vulnerabilities before they ship"), "CONTEXT" ("Catches regressions that span multiple files").
- "Custom rules" (H2): "Teach Northbound 91 your team's standards…", link "Learn more", ilustrasi kotak putih kosong. "Learning" (H2): "Learns from your codebase and team feedback…", link "Learn more", ilustrasi kotak putih kosong.
- Example PR cards: NVIDIA "Unbalanced CUDA release wipes context"; Meta PyTorch "Undefined method breaks every step()"; Solana "Mid-loop overflow leaves orphaned keys"; Netflix Metaflow "Home mount defeats container sandbox"; OpenClaw "Closes undefined fd in error path"; PostHog "No auth on provisioning endpoint" (area gambar kosong + catatan).
- TREX: label "TEST RUN EXECUTE" dan "New!", link "Learn more"; heading "Autonomously Test Every PR" / "Test every PR before it ships" (outline, tidak terbaca — bangun sebagai heading + catatan); kartu "Pull Request #1", baris kode, "3 passed", "1 failed"; ringkasan: Northbound 91 menulis dan menjalankan test di sandbox dan melaporkan hasilnya di PR.
- Statistik: "1.4M+ PRs reviewed", "500+ engineering teams", "10K+ bugs caught", "4.9/5".
- "What engineering teams say" (H2): kartu nama + peran saja — Michael Grinich, CEO, Rootly; Daniel, CTO, Inkeep; Ben, CTO, Cline; Ben C., Senior Staff Engineer, Replit; Max, CEO, PostHog; Alex, Founder, Tailscale; James B., Engineering Manager, Vercel; Andrew, Engineering Manager, Vercel — + panel catatan "quote text not verified" (kutipan TIDAK terverifikasi; hanya fragmen parsial yang tercatat). Potret/logo kosong + catatan.
- Final CTA: H2 "Ready to ship better code?", tombol "Start reviewing", teks "No credit card required"; gambar bawah kotak putih kosong + catatan.
- Footer: kolom "PRODUCT", "STATUS", "COMPANY", "RESOURCES", "SUPPORT", "SOCIALS" dengan link sesuai spesifikasi §10; bawah: "© 2026 Tabnam, Inc."; wordmark besar bawah hanya pola kubus samar — panel berlabel.

## SUB-HALAMAN
- pricing.html: H1 "Northbound 91 Pricing"; toggle "Monthly" / "Annual -20%"; H3 "Free" $0 ("For personal projects, open source, and evaluating Northbound 91."; tombol "Start free"; fitur "200 free credits", "1 concurrent review"); H3 "Pro" $49 "/month" "per developer / month" ("For professional developers and teams shipping production code."; tombol "Start Pro trial"; fitur "500 credits included", "5 concurrent reviews"); H3 "Enterprise" "Custom" ("For organizations with advanced security, compliance, and support needs."; tombol "Talk to sales"; fitur "Unlimited credits", "Unlimited concurrent reviews", "SOC 2 Type II", "SSO / SAML", "Custom retention", "Dedicated support"); "Pay-as-you-go" "$1" "/credit". Bagian bawah (free-for-open-source, FAQ) TIDAK dibangun — panel catatan.
- about.html: 404. H1 "404"; teks "Sorry, the page you were looking for doesn't exist. Try one of these examples instead."; link "See examples" dan "Back to home"; kartu PR contoh dengan stars/forks: NVIDIA ("8.6k Stars", "1.3k Forks", "3 Repositories", "Unbalanced CUDA release wipes context"), Meta PyTorch ("1.8k Stars", "350 Forks", "Undefined method breaks every step()"), Solana ("174 Stars", "249 Forks", "Mid-loop overflow leaves orphaned keys"), Netflix Metaflow ("10.1k Stars", "1.3k Forks", "Home mount defeats container sandbox"), OpenClaw ("369k Stars", "76.1k Forks", "Closes undefined fd in error path"), PostHog ("34.3k Stars", "2.7k Forks", "No auth on provisioning endpoint"), masing-masing link "SEE PR ->". Label "[PAGE NOT FOUND]" TIDAK dibangun sebagai teks terlihat (hanya di outline, tidak terbaca).
- blog.html: H1 "The Northbound 91 Blog"; H2 "LATEST"; post terbaru "00 PRODUCT", "Code review is evolving", "Nov 9, 2026", "Daksh Gupta", link "Read post →"; grafik garis bergelombang dekoratif (panel berlabel, statis); bar pengumuman hijau terlihat. Post lain TIDAK dibangun — panel catatan.
- contact.html: H1 "Contact Sales"; teks "Book a demo to see how Northbound 91 can help your team ship better code, faster." dan "Tell us a bit about your team and we'll reach out within one business day."; "What to expect" dan "A 30-minute walkthrough…"; form dengan placeholder "First name"/"John", "Last name"/"Doe", "Work email"/"hello@northbound91.example", "Phone"/"+1 555 123 4567", "Company"/"Acme Inc.", "Company size"/"Select team size", "Message"/"Tell us about your team…" (form non-fungsional; tombol "Submit" disabled + catatan).
- careers.html: H1 "Work at Northbound 91"; sub-heading "Help us build the future of code validation."; intro diringkas (tim kecil peneliti, engineer, desainer di San Francisco; agen yang memvalidasi, menguji, dan QA perubahan kode sebelum merge); ditandatangani "The Northbound 91 Team", "San Francisco, CA". "Open Positions" TIDAK dibangun — panel catatan (di bawah viewport atas, tidak terlihat).

## ATURAN
- 0 video, 0 gambar, 0 inline script. Semua logo/ilustrasi/foto diganti panel berlabel + catatan pending/kosong.
- JANGAN membangun kutipan testimonial (hanya nama + peran + panel "quote text not verified").
- H1 homepage mengikuti observasi browser ("Stop shipping bugs with AI code review"), BUKAN H1 HTML mentah ("The AI Code Reviewer").
- Harga /pricing ditulis apa adanya ($0 / $49 per developer per bulan / Custom / $1 per credit).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero fade-up | keyframe hero-fade-up .6s/.7s di CSS | ease-out | BELUM terverifikasi |
| 2 | Marquee | keyframe marquee 30s linear infinite di CSS | linear | BELUM terverifikasi |
| 3 | Spin loader | keyframe spin 1s linear infinite di CSS; "loader" 6× di HTML mentah; tidak ada loader teramati di browser | linear | BELUM terverifikasi |
| 4 | Bounce | keyframe bounce 1s infinite di CSS | tidak tercatat | BELUM terverifikasi |
| 5 | Float | keyframe float 6–40s di CSS | ease-in-out | BELUM terverifikasi |
| 6 | Header sticky | transition-duration .15s (12× di CSS); header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Kartu review hero (gelap, "+12", "Request changes") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Gambar pending/kosong (logo, ilustrasi, kartu PR, potret, CTA) | banyak gambar pending teramati di browser | tidak tercatat | BELUM terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Video | 0 <video> di HTML mentah; tidak ada video teramati di browser | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound91.example — dicek terminal 28 Nov 2026, homepage 339.175 byte (Next.js), CSS eksternal 2 chunk total 233.681 karakter.
- Font: DM Sans, Anybody, Nanum Pen Script, Space Mono, Geist Mono.
- Warna token: #0000 (transparan, 198×), #000 (53×), #5553684d, #0000001a, #eeeeee80, #ccc, #ffffff26, #3d3b4f (dan varian alpha). Aksen hijau didefinisikan lewat class Tailwind (bg-greptile-dark-green), bukan token hex.
- Durasi: class duration-150/200/300/500/700; transition-duration .15s (12×), .2s, .3s, .5s, .7s. Easing: ease-in-out cubic-bezier(.4,0,.2,1), ease-out cubic-bezier(0,0,.2,1).
- Keyframe: marquee 30s linear infinite, spin 1s linear infinite, bounce 1s infinite, float 6–40s ease-in-out, float-sphere, float-square-1..4, float-slow/medium/slower, hero-fade-up .6s/.7s ease-out, fadeIn, stamp, shimmer, scaleIn, grid-pulse, wave-shift, spotlight, plus-float, scroll-vertical, ping, grow-up, bounceRight, effort-glitch, doom-strafe, doom-bob.
- Breakpoint: 640px / 768px / 1024px / 1280px / 1536px / 1920px. Container max-width 1600px.
- H1 di HTML mentah: "The AI Code<br/>Reviewer" — BERBEDA dari H1 browser "Stop shipping bugs with AI code review"; build mengikuti observasi browser.
- 0 <video> di HTML mentah; "loader" 6× di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "Northbound 91 is an AI code review tool that reviews your code like a senior engineer. Catch bugs, security issues, and performance problems before they ship — powered by deep codebase context."
- Folder /tmp/greptile-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
