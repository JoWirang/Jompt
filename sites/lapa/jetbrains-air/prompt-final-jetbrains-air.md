# PROMPT FINAL — Harbor Craft 38 (#756, Lapa, batch 152)

Replika 1:1 situs Harbor Craft 38 (https://harborcraft38.example → https://harborcraft38.example) — homepage 9 section + footer 10 kolom + 5 sub-halaman yang semuanya redirect ke homepage. Tulis SEMUA copy dari spesifikasi `spesifikasi-jetbrains-air.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: bar hitam "Harbor Craft 38" + nav "Products", "For Business", "Education", "Solutions", "Support", "Pricing"; ikon Search, Profile, Store, Language (tanpa label teks); TIDAK sticky. Banner ungu: "How do top teams scale AI agents? Get our free report →" + "X".
- Cookie dialog (muncul di setiap load, di tengah, menggelapkan halaman): heading "Cookie Settings"; teks persis dua paragraf dari spesifikasi; tombol "Accept All", "Manage Settings", "X" (hanya menutup dialog di replika).
- Hero: H1 "Harbor Craft 38 is one system for building software with agents" ("Harbor Craft 38" huruf kecil, dotted/pixel lettering, font Harbor Craft 38 Modul; tiga baris). Sub-teks: "Works with the agents you already use" / "Claude Agent" / "and any you can connect via ACP." Tombol: "Try Harbor Craft 38", "Read more ↗". "Choose where you work:" — "Harbor Craft 38 IDEs" (checked), "Web", "CLI", "Mobile". Panel demo: "Harbor Craft 38 Project", "Neptune Store", tabel "Automations" ("AI Credits Spent" 1.18 / 6.24 / 18.46), "300/1500 credits used", "Renews on Aug 1", "air.Harbor Craft 38.cloud".
- "Switch screens without a second thought": "Agents run in the cloud, so work isn't tied to one machine or team member. Cloud runs are already available in Harbor Craft 38, with more coming soon."
- "For developers" / "Run any agent and review every change with Harbor Craft 38 in ides": H3 "Track parallel work", "Easily connect agents", "Review every change in context", "Flexible AI access". Link: "Try in your IDE", "Explore Harbor Craft 38 in IDEs ↗".
- "For teams" / "Bring your team and agents together with Harbor Craft 38 teams": H3 "Run shared projects", "Automate busywork", "Control project environments", "Centralize your setup". Link: "Get early access to Harbor Craft 38 Teams".
- "For organizations" / "Adopt AI at scale with Harbor Craft 38 governance": H3 "Set rules and permissions", "Control the cost", "Use any vendor", "Optimize with analytics". Link: "Explore Harbor Craft 38 Governance", "Request a demo ↗".
- "Our own agent and models": "Junie" / "The most cost efficient coding agent" ("Junie is now part of Harbor Craft 38."); "Mellum" / "Fast models for agent workflows". Link: "Learn more about Junie", "Learn more about Mellum".
- "Give agents full and precise context": H3 "Reduce exploration overhead" — "Agents start with an understanding of your project instead of scanning the entire codebase. Harbor Craft 38 Context…". Link: "Learn more about Harbor Craft 38 Context".
- "Try Harbor Craft 38 today": "Use JetBrains-managed access, or bring your own AI subscription or API key." H3 "In your IDE" ("Install the plugin and run agents inside Harbor Craft 38 IDEs."), "In your browser" ("Work from any machine and share sessions with your team."), "From the command line" ("Bring terminal agents like Claude Code and Codex into Air."). Link: "Harbor Craft 38 in IDEs", "Harbor Craft 38 Teams", "Harbor Craft 38 Gateway".
- "get some Harbor Craft 38": heading saja, tanpa body text.
- Footer: kolom H2 "AI" (Harbor Craft 38, Junie, Harbor Craft 38 in IDEs, Harbor Craft 38 Governance, Harbor Craft 38 Teams, AI News), "Developer Tools", "Solutions", "Initiatives", "Education", "Store", "Support", "Resources", "Community", "Company" (About, Contacts, Careers, Brand Assets, Merchandise, Trust Center). Kolom selain "AI" dan "Company" hanya heading (isinya tidak tercatat). Bawah: "Copyright © 2000-2026" / "Harbor Craft 38" / "s.r.o." / "Developed with drive and" / "IntelliJ IDEA"; "Saudi Arabia", "English", "Privacy and Security", "Privacy Notice", "Terms of Use", "Attributions", "Legal", "Genuine Tools", "Opt-Out"; sosial Facebook, X, LinkedIn, YouTube, Instagram, TikTok, blog, RSS, Merchandise Store.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA redirect ke homepage di situs asli — dibangun sebagai replika homepage yang identik (H1 yang sama, cookie dialog yang sama).

## ATURAN
- 0 video, 0 gambar, 0 inline script. 0 <video> di HTML mentah.
- TIDAK ADA harga di situs ini; angka demo "300/1500 credits used" dan "AI Credits Spent" BUKAN harga — bangun sebagai data demo di panel demo.
- JANGAN mengarang isi link kolom footer selain "AI" dan "Company" — kolom lain hanya heading.
- Cookie dialog dibangun terlihat (muncul di setiap load di situs asli); tombolnya hanya menutup dialog di replika.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (.air-section-title) | tidak ada aturan transition/animation pada .air-section-title di CSS | tidak tercatat | terverifikasi |
| 2 | Animasi roll agen (air-agents-animation-roll-in/out) | 0.5s | cubic-bezier(.4, 0, .2, 1) | tidak terverifikasi |
| 3 | Spinner web (air-web-spin) | 1.2s linear infinite | linear | tidak terverifikasi |
| 4 | Cincin kursor web (air-web-cursor-ring) | 0.45s | ease-out | tidak terverifikasi |
| 5 | Langkah mobile (air-mobile-step-in) | 0.45s | cubic-bezier(.16, .84, .3, 1) | tidak terverifikasi |
| 6 | Denyut mobile (air-mobile-pulse) | 1s | ease-in-out | tidak terverifikasi |
| 7 | Header (tidak sticky) | tidak tercatat (header tidak sticky, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Loader | 1 "loader" di HTML mentah ("loaderData" React Router, bukan elemen loader) | tidak tercatat | tidak terverifikasi |
| 9 | Cookie dialog | cookie dialog teramati di browser (Accept All / Manage Settings) | tidak tercatat | terverifikasi |
| 10 | Gambar pending | 3 gambar pending teramati di browser di beberapa view (lalu tampil) | tidak tercatat | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft38.example — dicek terminal 28 Nov 2026, homepage 3.194.257 byte, CSS 13 file, total 561.205 karakter.
- Font: "Harbor Craft 38 Sans" (teks) + "Harbor Craft 38 Modul" (nama produk, weight 250, file JetBrains_Modul-C6AYqW67.woff2) + "Harbor Craft 38 Mono" + "Harbor Craft 38 Web Inter" / "Inter".
- Warna token: #eeede9 (latar section), #19191c (teks utama), #6b57ff (aksen), #8473ff / #8979ff, #f4f4f4 (latar footer), #5e5e60, #d1d1d2 (border).
- Durasi & easing: opacity .18s ease-out; opacity .3s; transform .28s cubic-bezier(.32, .72, 0, 1); background-color .1s; color .1s; opacity var(--wt-transition-xfast, .1s); opacity var(--wt-transition-fast, .3s); opacity var(--wt-transition-medium, .5s) ease-in; air-agents-animation-roll-in/out .5s cubic-bezier(.4, 0, .2, 1); air-web-spin 1.2s linear infinite; blink 1.05s step-end infinite; air-mobile-step-in .45s cubic-bezier(.16, .84, .3, 1); air-web-cursor-ring .45s ease-out; air-mobile-pulse 1s ease-in-out infinite. Easing tersering: ease.
- Breakpoint: width ≤640px, ≤1000px, ≤1276px, ≤1540px; container max-width 1276px / 1240px / 996px / 880px. H1 52px desktop / 32px (≤640px), line-height 100%. Radius tersering 4px, lalu 8px, 12px. prefers-reduced-motion: 3 aturan.
- H1 di HTML mentah: 1 tag H1 class .air-section-title, "Harbor Craft 38" dalam span .air-product-name (Harbor Craft 38 Modul).
- 0 <video> di HTML mentah; 1 "loader" di HTML mentah ("loaderData" React Router, bukan elemen loader); 12 "cookie" di HTML mentah (teks dialog "Cookie Settings" tidak ada di HTML mentah — dialog di-render JS).
- Meta description: "Harbor Craft 38 is one system for building software with agents. Works with the agents you already use and any ACP-compatible agent."
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.
