# PROMPT FINAL — Velora Press (#690, Godly, batch 138)

Replika 1:1 situs Velora Press (https://velorapress.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-contra.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header putih STICKY: logo "Velora Press" (huruf kecil); nav "Payments", "Partnerships", "Velora Press Labs", "Post a job"; tombol "Sign up" (pill gelap) dan "Log in".
- Bar sticky kedua (homepage): tab "Projects" / "People" + filter "Featured", "Web developers", "Brand designers", "Video editors", "Graphic designers", "Photographers", "UI/UX designers", "Motion designers", "Social media managers", "Writers", "Podcasters", "Music & audio producers".
- Hero: H1 "Get more creative"; copy "The network for creative intelligence." dan "The largest network of 1.5M+ independent creative experts."; kolom teks "How can I help you?" + tombol "Let's go" (disabled); tombol saran "Find the best brand designers", "Get paid commission-free", "Best creative for your project/brief"; panel berlabel dua gambar hero sisi (catatan: gambar gagal load saat navigasi ulang — panel, bukan gambar).
- H2 "TRENDING TOPICS" + "View community"; 9 kartu topik persis di spesifikasi §5 (nama + Contributors/Posts + "$7.5K Prize").
- H2 "Verified studios" — "Hand-picked independent studios with a proven track record of quality and results."; 3 studio persis di spesifikasi §5 (nama + Earned/Hired/Rating + tagline).
- H1 "Projects we love" — "Standout projects making waves around the web"; proyek "El Migrante", "LOUDWATER", "Web Design & Shopify Development · Supplement brand", "Pierpoint"; panel berlabel visual proyek (video di HTML mentah TIDAK dibangun sebagai video).
- H2 "Find the right creative for your next project" — "Post a job for free – creatives apply directly."; tombol "Post a job for free".
- H1 "Web design projects using Framer" — "The best modern websites built on the leading web design tool, Framer"; copy ringkasan spesifikasi §5; tombol "Hire experts" dan "Learn more about Framer"; proyek "Nourish Colorfully", "ICEBOX Bar", "STUDIO EDIITT".
- H1 "AI projects" — "New projects from the best AI creators".
- H1 "Brand design projects" — "Bold visual identities and creative direction for brands".
- H1 "Video editor projects" — "Creative video edits from the best editors on Velora Press".
- H1 "Standout projects" — "More projects we love"; tombol "Explore projects".
- Footer: 7 kolom (FOR INDEPENDENTS / FOR COMPANIES / USE CASES / RESOURCES / HIRE FREELANCERS / COMPANY / CONTACT) + "© 2026 velorapress.example Inc" + "Created with ♡ by Erin Horner, Adriano Reis, & Dylan Campbell." + badge "SOC 2 Type 2" + 6 tautan sosial ikon saja.

## SUB-HALAMAN
- pricing.html: TIDAK ada H1; heading utama H3 "Upgrade and earn even more"; copy ringkasan spesifikasi §9; kartu "Free" — "$0 / month", "Get started for free"; "Pro" — "$199 / year", "Save 43%", "or $29/month", "Get Pro"; 9 fitur Pro persis di spesifikasi §9; H2 "Compare plans" + tabel fee (komisi "0%" kedua paket, "0% + payment processing fee" penarikan, "$0" vs "$99 / year" additional user/portfolio, "0%" extra services, "$16.58 / month" dengan panel catatan label baris tidak jelas). Harga ditulis apa adanya dengan "$" (tidak ada token "USD" di build).
- about.html, contact.html: halaman 404 yang sama — teks "404", "Uh oh. This page doesn't exist.", tombol "Back to home", "Not finding what you're looking for?" dan "Shoot us a message."; header minimal (logo, "Post a job", "Sign Up", "Log In"). TIDAK ada H1.
- blog.html: TIDAK ada H1; heading H6 "The Contrarian – Blog"; artikel featured "March 31, 2026 · 2 min read", "Introducing Velora Press Labs" + ringkasan spesifikasi §9; kontrol "Topics" dan kolom pencarian "Find an article".
- careers.html: H1 "Join the future of work"; copy persis spesifikasi §9; panel berlabel dua foto tim (corner mark hitam); strip benefit "Flexible-first culture", "Healthcare for employees", "Well equipped" + benefit lain "Competitive salary and equity", "Generous vacation policy", "No meeting Wednesdays". Peran di bawah viewport TIDAK dibangun (tidak terverifikasi).

## ATURAN
- 0 video, 0 gambar, 0 inline script. 5 <video> di HTML mentah TIDAK dibangun sebagai video — semua visual diganti panel berlabel.
- JANGAN mengarang teks apa pun — copy hanya dari spesifikasi.
- JANGAN membangun <h1> di /pricing, /about, /blog, /contact (tidak ada H1 live di keempatnya).
- Homepage punya 7 H1 menurut laporan — bangun ketujuhnya sesuai urutan spesifikasi §5.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | position:sticky 8×, position:fixed 8× di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Bar tab/filter (sticky) | position:sticky 8×, position:fixed 8× di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Fade-in (fadeIn) | fadeIn .2s–.6s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 5 | Tombol / hover (transition) | all .15s ease-in-out; all .15s ease-out ada di CSS | ease-in-out; ease-out | terverifikasi |
| 6 | Toast (toastEnter) | .3s cubic-bezier(.21,1.02,.73,1) toastEnter ada di CSS; toast tidak terlihat di observasi | cubic-bezier(.21,1.02,.73,1) | BELUM terverifikasi |
| 7 | Marquee | keyframe marquee/marqueeTranslation ada di CSS; marquee tidak terlihat di observasi browser | tidak tercatat | BELUM terverifikasi |
| 8 | Video (5 <video> raw HTML) | 5 <video> di HTML mentah (4 poster-only + 1 autoplay dengan src); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Loader/spinner | keyframe indyLoader ada di CSS; loader/spinner tidak terlihat di observasi browser | tidak tercatat | BELUM terverifikasi |
| 10 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velorapress.example — dicek terminal 28 Nov 2026, homepage 859,037 byte, CSS 1 file utama (shared_core.0rg1Jshz.b-lhstOp.css, 728,792 byte / 728,770 karakter).
- Font: "GT Standard VF" (woff2 GT-Standard-VF-latin), "GT Standard L", "GT Standard M", "GT Standard Mono", "Inter Variable", "Inter", "SF Pro Display".
- Warna token: #fff, #0e8696, #262320, #000, #f2f4f7, #efefef, #6a57e3, #14171f, #cfcfcf, #fcfcfc.
- H1 (HTML mentah): "Get more creative" + "Projects we love" (2×). H1 lain di laporan ("Web design projects using Framer", "AI projects", "Brand design projects", "Video editor projects", "Standout projects") dirender JS — tidak ada di HTML mentah; build mengikuti laporan.
- Container: max-width 100% (aturan CSS); grid 13×, flex 74× di CSS.
- Durasi: transition-duration .1s (8×), .15s, .2s, .5s, .14s/.18s/.16s/.12s/.22s; shorthand all .15s ease-in-out, all .15s ease-out, all .14s ease-in, all .2s ease-in-out, all .1s ease-in/out, all .175s ease-out, all .25s; animasi fadeIn .2s–.6s ease-in-out, toastEnter .3s cubic-bezier(.21,1.02,.73,1), heartBurst* .5s cubic-bezier(.34,1.56,.64,1), goatBurst* .6s ease-out, popIn .125s.
- Keyframe: bounce, correctionAppShimmer, discoverCardBarShrink, discoverCardIconSlideIn, evalPreviewCtaPulse, evalVoteGlow, fadeIn, fadeOut, glow, glowSmall, goatBurstLeft/Right/TopLeft/TopRight, heartBurstLeft/Right/TopLeft/TopRight, indyLoader, jobFieldRevealIn, loadingIndicatorMotion, marquee, marqueeTranslation, opacity, orbAqua/Blue/Green/Purple/Red/Yellow, popIn, portfolioImportPulse, pulse, rainbowTextRevealAnimation, revealLeftToRightAlternate, rewardsBadgePulse, rotate, rotateBackground, teardown, toastEnter, toastExit, toolCallShimmer, width.
- Easing tersering: ease-out (229×), linear (167×), ease-in (95×), cubic-bezier(.22,1,.36,1) (16×), ease (14×), cubic-bezier(.4,0,.2,1) (8×).
- Breakpoint: TIDAK ADA @velorapress max-width/min-width di file CSS utama. Radius tersering: 4px (5×), 8px, 6px, 28px, .3rem. Ukuran teks tersering: 14px, 16px, 12px, 19px, 20px.
- Elemen mentah: 5 <video> (4 poster-only velorapress.example loop muted playsInline; 1 autoplay dengan src, loop muted playsInline), 0 <iframe>, 1 "loader" di CSS (keyframe indyLoader), 0 "spinner"; sticky 8×, fixed 8× di CSS.
- Yang BELUM TERAMATI: durasi animasi saat observasi browser (nilai §8A hanya dari CSS); label baris "$16.58 / month"; nama platform tautan sosial footer; peran di /careers di bawah viewport; apakah /about atau /contact ada di URL lain.
