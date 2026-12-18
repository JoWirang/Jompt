# SPESIFIKASI REPLIKA — Northbound 91 (#710, Lapa, batch 142)

## 1. IDENTITAS
- Situs: Northbound 91 — https://northbound91.example
- Nomor: #710 (fase 2 Lapa)
- Folder: `lapa/Northbound 91/`
- Judul tab homepage: "AI Code Review | Northbound 91 | Catch More Bugs"
- Meta description (terminal): "Northbound 91 is an AI code review tool that reviews your code like a senior engineer. Catch bugs, security issues, and performance problems before they ship — powered by deep codebase context."

## 2. RINGKASAN
Northbound 91 adalah AI code reviewer: meninjau setiap pull request dan menangkap bug, masalah keamanan, dan regresi sebelum production; digambarkan sebagai AI code reviewer pertama yang memahami seluruh codebase. Header sticky dengan link EXAMPLES / PRICING / FEATURES / ENTERPRISE / BLOG / RESOURCES / "Contact sales" / "Sign up". H1 browser: "Stop shipping bugs with AI code review". Banyak area gambar tampak kosong/pending di screenshot (logo "Trusted by", ilustrasi "How it works", ilustrasi "Custom rules"/"Learning", gambar kartu PR contoh, potret testimonial, gambar CTA akhir). /pricing live (Free $0 / Pro $49 per developer per bulan / Enterprise Custom + $1/credit pay-as-you-go); /about 404; /blog live (H1 "The Northbound 91 Blog"); /contact live (form demo); /careers live (H1 "Work at Northbound 91"). Tanpa cookie dialog, tanpa loader, tanpa video player di halaman mana pun.

## 3. STRUKTUR NAVIGASI
- Announcement bar (di outline semua halaman): "Introducing a new way to review your PRs." + link "Read the announcement". Terlihat jelas sebagai bar hijau di /blog, /contact, /careers; di homepage tidak terbaca jelas di screenshot.
- Header sticky: tetap terlihat di atas sepanjang scroll homepage. Link/tombol: "EXAMPLES", "PRICING", "FEATURES" (button), "ENTERPRISE", "BLOG", "RESOURCES" (button), "Contact sales", "Sign up". Logo Northbound 91 di kiri header.
- Header yang sama di semua sub-page.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js — dominan hitam/transparan + abu): #0000 (transparan, 198×), #000 (53×), #5553684d, #0000001a, #eeeeee80, #ccc, #ffffff26, #3d3b4f (dan varian alpha). Aksen hijau (bar pengumuman, logo) didefinisikan lewat class Tailwind (bg-greptile-dark-green), bukan token hex di CSS.
- Font (terminal): DM Sans, Anybody, Nanum Pen Script, Space Mono, Geist Mono.
- Container max-width 1600px; breakpoint 640/768/1024/1280/1536/1920px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Stop shipping bugs with AI code review". Ringkasan hero (BUKAN verbatim): Northbound 91 meninjau setiap pull request dan menangkap bug, masalah keamanan, dan regresi sebelum production; AI code reviewer pertama yang memahami seluruh codebase. Tombol: "Start reviewing for free" dan "See examples". Small print: "No credit card required", "200 free credits", "Set up in 2 minutes". Juga terlihat: "Northbound 91 is SOC 2 Type II certified". Visual hero: kartu code-review gelap berisi review pull request, dengan "Northbound 91" dan "+12" terlihat, dan label "Request changes". TIDAK ada video player.
2. "Trusted by engineering teams at" — baris logo tampak KOSONG di screenshot, tidak ada logo yang terbaca. Outline menamai Vercel, Replit, Linear, Tailscale, PostHog, Rootly, Cline, Inkeep, Sourcegraph, n8n, Rogo, OpenAI, Perplexity, Y Combinator, Anthropic, OpenClaw, dan Notion — tetapi nama-nama itu TIDAK terlihat sebagai logo. (Dibangun sebagai panel catatan, bukan sebagai logo.)
3. "How Northbound 91 reviews every PR" (H2 di outline; areanya tampak kosong di screenshot): label "HOW IT WORKS" dan link "Learn more" terlihat; tiga kartu langkah "01 Connect", "02 Review", "03 Ship" terlihat (masing-masing dengan ringkasan singkat yang TIDAK dicatat verbatim), area ilustrasinya tampak sebagai kotak gelap kosong.
4. "Catch them all" (H2 di outline; areanya tampak kosong di screenshot): tiga kartu bug — "NULL POINTER" ("Checks for missing null checks in new code paths"), "SECURITY" ("Detects injection vulnerabilities before they ship"), "CONTEXT" ("Catches regressions that span multiple files") — dengan ikon centang kecil yang tidak ter-render di screenshot.
5. "Custom rules" (H2, terbaca): ringkasan "Teach Northbound 91 your team's standards…", link "Learn more"; area ilustrasi kotak putih kosong.
6. "Learning" (H2, terbaca): ringkasan "Learns from your codebase and team feedback…", link "Learn more"; area ilustrasi kotak putih kosong.
7. Example PR cards (ringkasan): NVIDIA — "Unbalanced CUDA release wipes context"; Meta PyTorch — "Undefined method breaks every step()"; Solana — "Mid-loop overflow leaves orphaned keys"; Netflix Metaflow — "Home mount defeats container sandbox"; OpenClaw — "Closes undefined fd in error path"; PostHog — "No auth on provisioning endpoint". Area gambar tampak kosong.
8. TREX / test section: label "TEST RUN EXECUTE" dan "New!", link "Learn more"; heading "Autonomously Test Every PR" dan "Test every PR before it ships" ada di outline tetapi TIDAK terbaca di screenshot, sebagian besar area tampak kosong. Kartu berikutnya terlihat: "Pull Request #1", baris kode, "3 passed" dan "1 failed"; ringkasan: Northbound 91 menulis dan menjalankan test di sandbox dan melaporkan hasilnya di PR.
9. Statistik: "1.4M+ PRs reviewed", "500+ engineering teams", "10K+ bugs caught", "4.9/5".
10. "What engineering teams say" (H2, terbaca): nama/peran yang terlihat — Michael Grinich, CEO, Rootly; Daniel, CTO, Inkeep; Ben, CTO, Cline; Ben C., Senior Staff Engineer, Replit; Max, CEO, PostHog; Alex, Founder, Tailscale; James B., Engineering Manager, Vercel; Andrew, Engineering Manager, Vercel. Kutipan TIDAK terverifikasi (hanya fragmen parsial yang tercatat: "Northbound 91 catches things that…", "Northbound 91 caught a production bug…", "It's like having a senior engineer…", "Northbound 91 is the first AI reviewer…") — dibangun sebagai panel catatan "quote text not verified", BUKAN sebagai kutipan. Potret dan logo perusahaan di kartu tampak kosong.
11. Final CTA: H2 "Ready to ship better code?" (terbaca), tombol "Start reviewing", teks "No credit card required". Gambar di bawahnya tampak sebagai kotak putih kosong.

## 6. HARGA & STATISTIK
- Homepage: TIDAK ada harga (tidak ada nominal $); hanya "200 free credits" di small print hero.
- /pricing: Free — "$0"; Pro — "$49" "/month" dan "per developer / month"; Enterprise — "Custom". Juga: "Pay-as-you-go" "$1" "/credit". Toggle billing: "Monthly" dan "Annual -20%".
- Statistik homepage: "1.4M+ PRs reviewed", "500+ engineering teams", "10K+ bugs caught", "4.9/5".

## 7. DETAIL HOMEPAGE
- Gerakan: TIDAK ada gerakan yang terlihat antar screenshot diam — observasi TIDAK bisa memastikan animasi benar-benar bergerak.
- Yang gagal load / tidak ter-render: di seluruh homepage browser melaporkan banyak gambar pending saat tiap screenshot; di screenshot, logo "Trusted by", tiga ilustrasi "How it works", ilustrasi "Custom rules"/"Learning", gambar kartu PR contoh, sebagian besar section TREX, potret/logo testimonial, dan gambar CTA akhir tampak kosong. Teks di sekitarnya terlihat. Tidak bisa dipastikan dari screenshot diam apakah gambar-gambar itu akan load jika ditunggu lebih lama.
- Reload: setelah satu reload homepage kembali ke atas dengan judul dan URL yang sama, tanpa perubahan, loader, atau cookie dialog.
- Cookie dialog: TIDAK ADA. Video player: TIDAK ADA. Loader: TIDAK ADA.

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

## 8. KOMPONEN & INTERAKSI
- Header sticky + announcement bar hijau.
- Kartu code-review hero gelap ("Northbound 91", "+12", "Request changes").
- Kartu langkah "01 Connect" / "02 Review" / "03 Ship" (ilustrasi kotak gelap kosong + catatan).
- Kartu bug NULL POINTER / SECURITY / CONTEXT.
- Kartu PR contoh (area gambar kosong + catatan).
- Kartu test TREX ("Pull Request #1", "3 passed", "1 failed").
- Kartu testimonial: nama + peran saja + panel catatan "quote text not verified".
- Toggle billing Monthly / Annual -20% di /pricing.
- Form kontak di /contact (placeholder saja, tombol Submit disabled di outline — dibangun sebagai form non-fungsional + catatan).

## 9. SUBPAGE
- /pricing: judul tab "Northbound 91 Pricing - Free, Pro, and Enterprise Plans". H1 "Northbound 91 Pricing". TIDAK ada H2 di viewport atas; nama paket adalah H3: "Free", "Pro", "Enterprise". Toggle "Monthly" / "Annual -20%". Harga: Free "$0"; Pro "$49" "/month" "per developer / month"; Enterprise "Custom"; "Pay-as-you-go" "$1" "/credit". Ringkasan paket: Free — "For personal projects, open source, and evaluating Northbound 91."; Pro — "For professional developers and teams shipping production code."; Enterprise — "For organizations with advanced security, compliance, and support needs." Tombol: "Start free", "Start Pro trial", "Talk to sales", plus header "Contact sales" dan "Sign up". Fitur di bawah tiap paket: "200 free credits", "1 concurrent review", "500 credits included", "5 concurrent reviews", "Unlimited credits", "Unlimited concurrent reviews", "SOC 2 Type II", "SSO / SAML", "Custom retention", "Dedicated support". H2 bagian bawah (free-for-open-source dan "Frequently Asked Questions") ada di outline tetapi di bawah viewport atas dan TIDAK dibaca — TIDAK dibangun.
- /about: 404. URL tetap https://northbound91.example tidak ada redirect. Judul tab tetap judul homepage ("AI Code Review | Northbound 91 | Catch More Bugs"). H1 "404". Teks persis: "Sorry, the page you were looking for doesn't exist. Try one of these examples instead." Label "[PAGE NOT FOUND]" ada di outline tetapi tidak terbaca jelas di screenshot (tidak dibangun sebagai teks terlihat — dicatat di laporan-beda). Link: "See examples" dan "Back to home" (di bawah fold, di outline). Kartu PR contoh di bawah pesan 404: NVIDIA ("8.6k Stars", "1.3k Forks", "3 Repositories", "Unbalanced CUDA release wipes context"), Meta PyTorch ("1.8k Stars", "350 Forks", "Undefined method breaks every step()"), Solana ("174 Stars", "249 Forks", "Mid-loop overflow leaves orphaned keys"), Netflix Metaflow ("10.1k Stars", "1.3k Forks", "Home mount defeats container sandbox"), OpenClaw ("369k Stars", "76.1k Forks", "Closes undefined fd in error path"), PostHog ("34.3k Stars", "2.7k Forks", "No auth on provisioning endpoint"), masing-masing link "SEE PR ->". Ikon kecil tidak ter-render. TIDAK ada konten About, info tim, harga, cookie dialog, loader, atau video.
- /blog: judul tab "Northbound 91 Blog - Insights on AI Programming and Code Review". H1 "The Northbound 91 Blog". H2 "LATEST" (terbaca di viewport atas). Post terbaru: "00 PRODUCT", "Code review is evolving", "Nov 9, 2026", "Daksh Gupta", link "Read post →". Grafik garis bergelombang dekoratif di atas/bawah heading; tidak ada gerakan di gambar diam. Bar pengumuman hijau terlihat jelas. Header sama dengan homepage. TIDAK ada harga, cookie dialog, loader, atau video. Judul post lain di bawah viewport atas dan TIDAK dibaca — TIDAK dibangun.
- /contact: judul tab "Contact Sales | Northbound 91 - Book a Demo of AI Code Review". H1 "Contact Sales". TIDAK ada H2 di viewport atas. Teks: "Book a demo to see how Northbound 91 can help your team ship better code, faster." dan "Tell us a bit about your team and we'll reach out within one business day." Juga terlihat: "What to expect" dan "A 30-minute walkthrough…". Field form (placeholder saja — tidak ada yang diisi): "First name" / "John", "Last name" / "Doe", "Work email" / "hello@northbound91.example", "Phone" / "+1 555 123 4567", "Company" / "Acme Inc.", "Company size" / "Select team size", "Message" / "Tell us about your team…". Tombol "Submit" ada di outline di bawah viewport atas dan ditampilkan disabled di sana; tidak terlihat di screenshot atas. Header sama dengan homepage. TIDAK ada harga, cookie dialog, loader, atau video.
- /careers: judul tab "Careers | Northbound 91". H1 "Work at Northbound 91". Sub-heading: "Help us build the future of code validation." Teks intro (ringkasan): seiring kode makin mudah ditulis dan masyarakat makin bergantung pada software, dibutuhkan alat yang lebih baik untuk quality-control kode; Northbound 91 membangun agen yang secara otonom memvalidasi, menguji, dan QA perubahan kode sebelum merge; tim kecil peneliti, engineer, dan desainer di San Francisco. Ditandatangani "The Northbound 91 Team", "San Francisco, CA". H2 "Open Positions" ada di outline tetapi di bawah viewport atas dan TIDAK terlihat — TIDAK dibangun (hanya panel catatan). Bar pengumuman hijau terlihat jelas. TIDAK ada harga, cookie dialog, loader, atau video. Catatan: image check browser melaporkan logo header tidak tersedia di halaman ini, meskipun logo tampak di screenshot — TIDAK diperlakukan sebagai kegagalan terkonfirmasi.

## 10. FOOTER
- Kolom: "PRODUCT", "STATUS", "COMPANY", "RESOURCES", "SUPPORT", "SOCIALS". Link termasuk "ENTERPRISE", "PRICING", "DOCS", "ZAPIER", "VIEW STATUS", "EXAMPLES", "CAREERS", "BLOG", "CHANGELOG", "CASE STUDIES", "BRAND", "GREPOSITORY", "CONTENT LIBRARY", "WHAT IS AI CODE REVIEW?", "CODE REVIEW CHECKLIST", "BENCHMARKS", "REPORTS", "Northbound 91 VS CODERABBIT", "Northbound 91 VS BUGBOT", "Northbound 91 VS CLAUDE CODE & CODEX", "FOR YC COMPANIES", "CONTACT US", "SECURITY", "PRIVACY POLICY", "DPA", "TERMS OF SERVICE", "REPORT BUGS", "GitHub", "X", "LinkedIn", "Discord". Baris bawah: "© 2026 Tabnam, Inc." Wordmark Northbound 91 besar di paling bawah hanya tampak sebagai pola kubus samar di screenshot, bukan teks yang terbaca — dibangun sebagai panel berlabel.

## 11. ALUR PENGGUNA
- Hero → Trusted by → How it works → Catch them all → Custom rules / Learning → Example PRs → TREX → Stats → Testimonials → CTA → footer.
- "See examples" → contoh PR; /pricing → paket; /about → 404 dengan contoh PR; /blog → post terbaru; /contact → form demo; /careers → halaman kerja.

## 12. YANG BELUM PASTI
- H1 di HTML mentah adalah "The AI Code<br/>Reviewer" — BERBEDA dari H1 browser "Stop shipping bugs with AI code review". Build mengikuti observasi browser.
- Gerakan animasi TIDAK bisa dipastikan dari screenshot diam — §8A hanya berisi nilai CSS terukur + observasi; status gerak tetap BELUM terverifikasi kecuali header sticky.
- Nama logo "Trusted by" hanya dari outline, TIDAK terbaca sebagai logo — dibangun sebagai panel catatan, bukan logo.
- Ringkasan singkat kartu langkah "01 Connect" / "02 Review" / "03 Ship" TIDAK dicatat verbatim — kartu dibangun tanpa ringkasan + catatan.
- Kutipan testimonial TIDAK terverifikasi (hanya fragmen parsial) — dibangun panel catatan "quote text not verified".
- Bagian bawah /pricing (free-for-open-source, FAQ), post blog lain, dan "Open Positions" di /careers TIDAK dibaca (di bawah viewport atas) — TIDAK dibangun.
- Label "[PAGE NOT FOUND]" di /about ada di outline tetapi tidak terbaca jelas — tidak dibangun sebagai teks terlihat.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 11 baris (1V/10B/0X); sel Durasi/Easing terisi: 13.
