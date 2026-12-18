# SPESIFIKASI REPLIKA — Kestrel Works 15 (#765, Lapa, batch 153)

## 1. IDENTITAS
- Situs: Kestrel Works 15 — https://kestrelworks15.example
- Nomor: #765 (fase 2 Lapa)
- Folder: `lapa/Kestrel Works 15/`
- Judul tab homepage: "Kestrel Works 15 — design & build in one tool"

## 2. RINGKASAN
Kestrel Works 15 adalah design tool untuk codebase + coding agent dengan canvas (bekerja dengan Claude Code & Codex). Homepage: hero "Design & build in one tool."; "Canvas. Browser. Agent."; infinite canvas; preview & edit live app; one agent; roundtrip 16 langkah; testimoni (5, tanpa nama tercatat); pricing Free $0 / Pro $20; FAQ 8 pertanyaan (collapsed); closing CTA. /pricing redirect ke anchor /#pricing; /about, /contact, /careers 404 ("That page doesn't exist."); /blog live. TIDAK ADA cookie dialog, TIDAK ADA loader, TIDAK ADA video.

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK): logo "Kestrel Works 15" kiri; HANYA tombol "Log in" dan "Download" di header. TIDAK ADA link nav lain.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #ffffff, #171717, #0096ff (biru), #d4d4d4, #f0f0f0, #123b2a, #d80000, #005700, #1f4fd8.
- Font (terminal): Inter, Fragment Mono, OT Neue Montreal Semi Squeezed, PP Neue Montreal Mono, Work Sans.
- Ukuran teks tersering (terminal): 12px, 13px, 14px, 32px, 11px, 24px, 18px, 16px, 17px. Radius tersering: 6px, 9999px, 4px, 12px. Breakpoint: Tailwind 40/48/64/80/96rem; max-width 767px. prefers-reduced-motion: 2 aturan (+1 inline).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Design & build in one tool."; teks; tombol "Download for macOS" / "Open in web →"; "Works with Claude Code & Codex."; 3 screen visual miring.
2. "Canvas. Browser. Agent." — "Three tools you use to make software, now in one place." + "Download for macOS".
3. "Infinite canvas built for code." — 8 item + demo canvas.
4. "Preview & edit your live app." — 3 item + demo browser frame.
5. "One agent for design & code." — + "Your agent, in Kestrel Works 15." (daftar model Claude Code & Codex).
6. "Designing & building is a roundtrip." — 16 langkah.
7. "Made for builders like you." — 5 testimoni (tanpa nama).
8. "Pricing" — Free $0, Pro $20.
9. "FAQ." — 8 pertanyaan.
10. Closing CTA — "Design & build in Kestrel Works 15."
11. Footer.

## 6. HARGA & STATISTIK
- Free (H3): $0 / month — "One project", "Unlimited viewers & editors", "Use your Claude / Codex subscription", "Limited AI credits". Tombol "Download for macOS".
- Pro (H3): $20 / editor / month — "Unlimited projects", "Unlimited viewers & editors", "Use your Claude / Codex subscription", "6x AI credits", "Multiple themes per project". Tombol "Upgrade to Pro".
- Catatan: "AI credits are consumed only in the web version or when used instead of your Claude / Codex subscrip…" (terpotong di tampilan). Link "Learn more about AI credits".
- Mata uang hanya simbol "$"; TIDAK ADA kode mata uang.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1: "Design & build in one tool." (level 1; 2× di HTML mentah — varian duplikat; observasi browser 1 H1).
- H2 (persis, berurutan): "Canvas. Browser. Agent."; "Infinite canvas built for code."; "Preview & edit your live app."; "One agent for design & code."; "Designing & building is a roundtrip."; "Made for builders like you."; "Pricing"; "FAQ."
- H3: "Your agent, in Kestrel Works 15."; Free; Pro; 8 pertanyaan FAQ (H3, collapsed).
- Hero screens: 3 visual miring — mula-mula placeholder abu-abu polos (pending), setelah scroll/reload ter-decode dan menampilkan product screen termasuk "#designspotting / What caught your eye?" dan "Plan photo geotagging".
- Canvas demo: sebagian besar kosong/putih, frame ber-outline, di satu tampilan "localhost:3000".
- Preview demo: browser frame dengan "Detected servers", "localhost:3000" dan "52274", dan tampilan toko "Fieldnotes".
- Agent: "Work with Claude Code and Codex directly in Kestrel Works 15." Item: "Builds in your codebase.", "Designs on your canvas.", "The agent that sees what you see." Daftar: Claude Code — "Fable 5.2", "Opus 5.5", "Sonnet 5.5", "Haiku 5.5"; Codex — "GPT-6.2 Sol", "GPT-6.2 Astra", "GPT-5.6 Terra". "Or use the Kestrel Works 15 MCP to bring design context to your external agents."
- Roundtrip (16 langkah, berurutan): "Connect.", "Open codebase.", "Preview existing app.", "Plan with the agent.", "Explore.", "Design from scratch.", "Capture from browser.", "Generate new flows.", "Build.", "Paste any design.", "Inspect and tweak.", "Implement in code.", "Ship.", "Manage git branches.", "Share prototypes.", "Make pull requests."
- Testimoni: 5 quote TANPA nama yang tercatat — "I don’t have to jump between 6 different apps to make the thing that I have in my head real."; "I have control over the source of truth. That’s mindblowing."; "The first real Cursor for designers."; "You guys are the only ones that actually fixed the designer development gap."; "It’s solving for problems I hadn’t really thought of yet... in a good way." — teks quote TIDAK dibangun; dibangun sebagai 5 panel catatan "Quote text not verified — no name recorded in the observation report."
- FAQ (8 pertanyaan, semua collapsed): "What is Kestrel Works 15?", "What can I build with Kestrel Works 15?", "Does Kestrel Works 15 replace Figma / my design tool?", "Does it replace Cursor or coding agent desktop apps?", "Which coding agents are supported in Kestrel Works 15?", "Does my code leave my machine?", "Can I use my existing components and design system?", "Does it work with my stack?" — jawaban TIDAK tercatat (dibangun sebagai catatan).
- Cookie dialog: TIDAK ADA.
- Loader: TIDAK ADA loader/spinner. Gambar hero mula-mula placeholder abu-abu (pending), lalu ter-decode. Selama scroll, 2 gambar kecil 15×15 di section agent dilaporkan tidak tersedia/gagal load di 2 tampilan.
- Video: TIDAK ADA video / elemen video / pesan error video.
- Footer: logo "Kestrel Works 15"; kolom "Downloads", "Pricing", "Log in"; Resources — "Motion library", "Inspiration", "Docs", "Blog", "Slack Community", "Built with Kestrel Works 15", "Real Design Benchmark", "Changelog"; Social — "X", "LinkedIn", "YouTube", "GitHub"; "Tools for builders."; Legal "Privacy", "Terms"; "Designed & developed in San Francisco, CA"; "©2026".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Cursor blink | animation cursor-blink 1.06s step-end infinite ada di CSS | step-end | terverifikasi |
| 4 | Infinite slider | animation infiniteSlider 40s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Mixer LED shimmer | animation mixer-led-shimmer 3.6s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 6 | Pulse slow | animation pulse-slow 4s cubic-bezier(.4,0,.6,1) infinite ada di CSS | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 7 | Inspiration preview | animation inspiration-preview-in .25s var(--ease-web-out) both ada di CSS | tidak tercatat (var(--ease-web-out), nilai tidak tercatat) | terverifikasi |
| 8 | Tombol/hover | duration-150/200/300 ada di CSS | tidak tercatat | terverifikasi |
| 9 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending | gambar hero placeholder abu-abu saat load pertama, ter-decode kemudian; 2 gambar 15×15 gagal load (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky dengan tombol "Log in" / "Download".
- Hero screens: 3 panel berlabel (bukan gambar).
- Canvas/preview demo: panel berlabel.
- Testimoni: 5 panel catatan (tanpa nama, tanpa teks quote).
- FAQ: &lt;details&gt; dengan catatan jawaban tidak tercatat.

## 9. SUBPAGE
- /pricing — REDIRECT ke https://kestrelworks15.example (anchor homepage). BUKAN halaman terpisah. pricing.html mereplikasi homepage (dengan section Pricing sebagai target anchor).
- /about — 404. H1: "That page doesn't exist." Teks: "That link may have been moved, renamed, or never existed." Tombol: "Back to home", "Get help on Slack". TIDAK ADA H2.
- /blog — live. H1: "Blog". Sub-teks: "Latest posts on design & code from Kestrel Works 15." 3 post oleh Irvin Zhan: "Kestrel Works 15's 2024 in review" (2024-10-28), "Our design system's first month in public" (2024-10-15), "The future of front end: Introducing Kestrel Works 15" (2024-10-14). TIDAK ADA H2 di atas. Header di sini hanya menampilkan "Log in".
- /contact — 404, identik dengan /about.
- /careers — 404, identik dengan /about.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → Canvas. Browser. Agent. → Infinite canvas → Preview & edit → One agent → Roundtrip → Builders → Pricing → FAQ → Closing → Footer.
- /pricing → anchor homepage; /about, /contact, /careers → 404; /blog → blog live.

## 12. YANG BELUM PASTI
- 0 &lt;video&gt; di HTML mentah; 0 "loader"; 0 "cookie" — konsisten dengan observasi browser.
- 2 H1 di HTML mentah (keduanya "Design & build in one tool." — duplikat varian); observasi browser 1 H1; build memakai 1 H1.
- 5 testimoni TANPA nama tercatat — dibangun sebagai panel catatan tanpa nama dan tanpa teks quote.
- 8 jawaban FAQ TIDAK tercatat (collapsed) — dibangun sebagai catatan.
- Satu langkah scroll melaporkan "outcome unknown (deadline)" tapi screenshot menunjukkan halaman sudah pindah ke section roundtrip — dicatat sebagai gangguan capture, bukan kegagalan.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — pricing = homepage).
- §8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 14.
