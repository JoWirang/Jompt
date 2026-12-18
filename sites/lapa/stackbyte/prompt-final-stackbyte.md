# PROMPT FINAL — Beacon Labs 62 (#737, Lapa, batch 148)

Replika 1:1 situs Beacon Labs 62 (https://beaconlabs62.example) — homepage gelap (11 seksi) + 5 sub-halaman 404 identik dengan loader. Tulis SEMUA copy dari spesifikasi `spesifikasi-stackbyte.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header sticky: logo Beacon Labs 62 (mark berlian berlapis biru + "Beacon Labs 62 .dev") kiri; nav "Home", "My Story", "My Works", "Tech", "My Posts", "AI Log", "FAQ"; tombol merah "Let's Talk" dan tombol ikon "Cycle accent color" kanan.
- Hero / ticker: "CODE / CREATE / CONQUER" (berulang). Eyebrow "FABRIZIO LA ROSA". H1 "Crafting efficient, scalable solutions in software & web." ("software & web." teks gradient animasi). Paragraf hero: "I'm Fabrizio La Rosa — full-stack engineer, code artisan, digital problem solver. Turning complex problems into elegant, user-centric digital experiences." Tombol: "Let's Talk" (merah), "Check My Works" (outline gelap). Kartu terminal: "$ whoami", "Fabrizio La Rosa", "Software Engineer & Architect", "Full-Stack Developer", "Italy • Working worldwide", "Available for new projects", link "View Projects" dan "Download CV". Statistik: "15+ Years of Experience", "50+ Projects Completed", "30+ Happy Clients", "15+ Technologies Mastered".
- "My Story": lead "Every great developer begins with an even better story." Timeline: "2010 The Beginning", "2014 Freelance Beginnings", "2016 Into the Web", "2018 Professional Growth", "2021 Web3 & AI", "2024 AI & Prompt Engineering", "2025 And Beyond". Kutipan: "The best code is the code you don't have to write twice."
- "How I Build": "STEP 01 Discovery" ("Understanding your vision, goals, and technical requirements."), "STEP 02 Design", "STEP 03 Development", "STEP 04 Launch".
- "Tech That Works": tab "FRONTEND", "BACKEND", "WEB3", "AI", "DEVOPS". Teknologi: TypeScript, React, Next.js, Vue.js, Tailwind CSS, HTML5, CSS3, Node.js, Python, Express, NestJS, GraphQL, PostgreSQL, MongoDB, MySQL, Solidity, Ethereum, Web3.js, Ethers.js, Smart Contracts, IPFS, OpenAI API, LangChain, Hugging Face, Prompt Engineering, TensorFlow, Docker, Kubernetes, AWS, Terraform, CI/CD, Linux.
- "My Expertise": "FRONTEND" — "Interfaces that feel alive" ("Modern, accessible, responsive interfaces that feel alive — designed for humans, not just screens."); "BACKEND" — "APIs that don't break at scale"; "WEB3" — "Decentralized systems, done right"; "AI" — "Intelligent solutions, real results"; "DEVOPS" — "Ship fast, sleep well".
- "Terminale": jendela terminal "$ whoami", "fabrizio@beaconlabs62: ~$", "$ sudo apt install Beacon Labs 62", "Beacon Labs 62 — full-stack development toolkit", "✓ Installation complete.", "The quick brown fox jumps over the lazy dog". Kontrol: "Try It", "Run", "Clear".
- "AI Log": "Prompting Isn't Typing. It's Thinking." ("Sep 25, 2025 · 6 min read"), "MCP Is the New API" ("Sep 22, 2025 · 6 min read"), "ChatGPT-5: The End of Prompts" ("Sep 17, 2025 · 8 min read"). Link: "Read all in AI Log".
- "CODE" / "CREATE" / "CONQUER": "Ideas become architecture. I design before I code."; "Every line of code shapes the product."; "Ship it. Measure it. Improve it. Repeat."
- "My Posts" / "Latest from the blog": tombol "All Blog Posts". Post: "Next.js 15: The Good, The Bad, and The App Router" ("Oct 10, 2025 · 5 min read"), "Prompting Isn't Typing. It's Thinking." ("Sep 25, 2025 · 6 min read"), "The Dark Side of Prompting" ("Sep 25, 2025 · 5 min read").
- "Let's build something great together.": form "Name", "Email", "Message", "What are you interested in?", "Project Budget", tombol "Send Message" (disabled). Detail: "Email me" — "hello@beaconlabs62.example"; "Based in" — "Palermo, Italy"; "Response time" — "Within 24 hours". Panel catatan widget Cloudflare: "Verification failed" + link "Troubleshoot". Kontrol "Back to top".
- Footer: "Ready to build something amazing together?", "hello@beaconlabs62.example"; "Explore": "Home", "My Story", "My Works", "Tech", "My Posts", "AI Log", "Lab", "Privacy Policy"; "Connect": "GitHub", "LinkedIn", "Instagram", "Email"; "©2026 Fabrizio La Rosa. All Rights Reserved.", "Open Source", "100% Prompt Engineered".
- Cookie dialog (iubenda) fixed di bawah setiap halaman: heading "Notice", body "We and selected third parties use cookies or similar technologies for technical purposes and, with your consent, for other purposes as specified in the cookie policy. Use the “Accept” button or close this notice to consent." Tombol "Learn more", "Accept", close "×". Badge "Created with iubenda".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 identik. Mula-mula panel loader full-screen (logo Beacon Labs 62, teks "INITIALIZING SYSTEM..._", progress bar biru), lalu halaman 404: TIDAK ADA H1 (satu-satunya H2 adalah "Notice" milik cookie dialog). Teks persis: "PAGE NOT FOUND 404_". Tombol: "Back to home" (ke index.html), 4 ikon link di bawahnya (GitHub, LinkedIn, buku, email). Cookie notice ada di setiap halaman.

## ATURAN
- 0 video, 0 gambar, 0 inline script. TIDAK ADA harga di mana pun.
- JANGAN membangun seksi "My Works" dan JANGAN membangun seksi FAQ — keduanya tidak terlihat di homepage meskipun ada link nav-nya.
- JANGAN membangun H1 di sub-page 404 (tidak punya H1 live).
- JANGAN mengarang testimoni atau teks apa pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | H1 mid-animation (fragmen saat load) | tidak tercatat (H1 tampil per-fragmen saat load; durasi animasi H1 tidak tercatat di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Code ticker "CODE / CREATE / CONQUER" | code-rain linear infinite; durasi tidak tercatat | linear | terverifikasi |
| 3 | Teks gradient animasi H1 | gradient 8s linear infinite | linear | terverifikasi |
| 4 | Spin | 7s linear infinite | linear | terverifikasi |
| 5 | Loader sub-page | loader teramati di browser (logo Beacon Labs 62, "INITIALIZING SYSTEM..._", progress bar biru); 0 "INITIALIZING" di HTML mentah; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Header sticky | position sticky terverifikasi di HTML (1× "sticky") | tidak tercatat | terverifikasi |
| 7 | Tombol/hover | transition-duration .15s (default) / .3s / .5s / .7s ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 8 | Cookie dialog (iubenda) | cookie dialog teramati di browser (Notice / Learn more / Accept / ×); 0 "cookie" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Animasi terminal "Terminale" | tidak tercatat (animasi terminal tidak terukur; keyframe code-rain ada di CSS) | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs62.example — dicek terminal 28 Nov 2026, homepage 159.072 byte, CSS 1 file (/_next/static/chunks/9fb71920e238bac4.css), total 99.810 karakter.
- Font: Geist (sans) + Geist Mono (mono).
- Warna token: #0d1117 (latar gelap), #D97757 (aksen), #f3f4f6, #161b22, token Dracula #ffb86c, #f1fa8c, #50fa7b, #8be9fd, #bd93f9.
- Durasi & easing: default transition .15s; duration-300 / duration-500 / duration-700; spin 7s linear infinite; gradient 8s linear infinite; code-rain linear infinite (durasi tidak tercatat di shorthand); ping / pulse (var --animate-ping / --animate-pulse). Easing tersering: ease (9×), ease-in-out (4×), cubic-bezier(.4,0,.2,1) (2×).
- Keyframes: code-rain, gradient, ping, pulse, spin.
- Layout & mobile: H1 text-4xl (36px HP) / sm:text-5xl (48px) / md:text-6xl (60px) / 2xl:text-8xl (96px), font-black, tracking-tight, leading 1.05. Container max-w-7xl (1280px). Breakpoint min-width 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px). prefers-reduced-motion: 3 aturan.
- "sticky" 1× di HTML; "fixed" 5× di HTML. 0 "INITIALIZING" di HTML mentah. 0 "PAGE NOT FOUND" di HTML mentah. 0 "cookie" di HTML mentah. 0 "loader" di HTML mentah. 0 <video> di HTML mentah.
- Meta description: "Fabrizio La Rosa is a Full Stack Engineer and Software Architect with 15+ years of experience in crafting efficient, scalable digital solutions."
- Folder /tmp/stackbyte-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
