# PROMPT FINAL — Alder Systems 98 (#842, Lapa, batch 169)

Replika 1:1 homepage Alder Systems 98 (https://aldersystems98.example) + 5 sub-halaman (/pricing, /about, /blog, /contact live; /careers 404 "We couldn't find that page."), dari laporan inspeksi visual batch 169 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. H1 browser "Turn your talk into text." — H1 di HTML mentah "Think out loud." dicatat di §12, build mengikuti browser. JANGAN membangun &lt;video&gt; (video hero "Unable to play media."). JANGAN menulis ulang teks testimoni (nama saja).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems98.example — dicek terminal 28 Nov 2026, homepage 362.957 byte, CSS 3 file, total 297.932 karakter.
- Font: Alder Systems 98 Serif Book (display), Geist Mono (mono); file woff2 monologue_serif_book / geist_mono.
- Warna token: background #282828; foreground #f2f0ed; card #313131; emerald #00bb7f; aksen #c5f8ff.
- Durasi & easing: default transition 150ms; duration classes 75/150/200/300/500/700ms; dictation-caret-blink 1.05s step-end infinite; dictation-testimonial-scroll 70s linear infinite; dictation-wave-flow 1.25s ease-in-out infinite alternate; dictation-listening-glow 1.4s ease-in-out infinite alternate; dictation-processing-spin 0.6s linear infinite; footer-dvd-core 0.56s ease-out; footer-dvd-hit-x/y 0.82s cubic-bezier(.16,1,.3,1); footer-dvd-caption 1.86s steps(2,end) 40ms; feature-app-orbit-clockwise 16s linear infinite paused; feature-language-scroll 32s linear infinite; feature-mode-preview-enter 0.32s cubic-bezier(.23,1,.32,1); easing tersering ease, ease-out, cubic-bezier(.23,1,.32,1).
- Layout & mobile: type-title 80px desktop / 52px; container max-w 1000px; grid 2/3/4 kolom; breakpoint max-width 760/960/640; radius tersering 8px; prefers-reduced-motion 18 aturan.
- H1 di HTML mentah: 1 ("Think out loud.") — BERBEDA dengan H1 browser. 1 &lt;video&gt;; 177 &lt;img&gt;; 0 iframe; 10 "USD" (semua di JSON-LD); 0 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar terang #f2f0ed, teks gelap #282828, kartu putih, aksen teal/emerald. Font Alder Systems 98 Serif Book untuk display, sistem sans untuk teks.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Alder Systems 98 homepage (aldersystems98.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Alder Systems 98"; links "Dictation", "Notes", "Pricing", "About us", "Contact". Black Friday banner: "Alder Systems 98 Pro yearly: $144 $100 for your first year — Offer ends Tuesday, December 1 at 11:59 pm PT" + countdown "3d 20h 55m" + note panel "Note: countdown value as observed at sampling; it ticked down during the observation (interval not recorded)."
- Hero: H1 "Turn your talk into text."; summary "A Mac/iOS dictation and notes app, positioned as bot-free, with a menu-bar app, real-time transcription, speaker labels, voice memos, and meeting notes without a bot joining." Video panel: labelled panel "Video panel (video not built)" with text "Unable to play media." + note panel about the first-load blank preview and the post-reload disabled control.
- Sections in order with their H2s: "No notes app required."; "Dictation is for writers."; "Notes, cleaned up."; "Voice memos that think."; "A dictation app that gets out of your way."; "Alder Systems 98 lives in the menu bar, so it’s there before you even think to look."; "What Alder Systems 98 does best."; "Real time"; "Speaker labels"; "No bots, no transcripts you didn’t ask for."; "For work" (use cases: coding, team chat, messages, email and notes + note panel about the pinned scroll-driven cycling); "Alder Systems 98 works everywhere you do."; "Works in every app" (labelled panel noting 23 pending images / empty white rounded squares at sampling); "100+ languages"; "Works on every Apple device." (labelled panel noting the large black blank area while the 1198 × 622 image was pending).
- Testimonials: 21 cards with names only — Michael Grinich, Max L., Kellen, John P., Shubham Sharma, Shlomo Klapper, Mandy H., Tyler W., James, Aryan K., Josh H., Miko H., Adam L., Jason K., Nathan E., Nuno M., Daniel P., Alex M., Daniel C., David C., Yishai S. — each with a note panel "quote text not verified".
- Pricing (H2 "Pricing"): Free "$0"; Pro "$100" for the first year, "$144/year" on renewal, "$12/month, billed annually"; Monthly "$15/month".
- "The full picture"; "Frequently asked questions" (labelled panel noting FAQ / "Built by Every" images were pending at sampling).
- "Alder Systems 98 in numbers": "4.9" App Store; "2M+" downloads; "200M+" words transcribed; "100+" languages; "4.7" Mac App Store.
- "Built by Every"; "Say it. Done."
- Footer: H2s "PRODUCT" (Dictation, Notes, MCP & API, Use cases, Gift Alder Systems 98, Compare), "RESOURCES" (Docs, Guides, Changelog, Blog), "COMPANY" (Pricing, About us, Contact), "POLICIES" (Terms, Privacy, Data privacy); "X", "LinkedIn"; "© 2026 Alder Systems 98 All Rights Reserved."
- Screensaver region below the footer: "M" logo + note panel "Note: region labelled 'Alder Systems 98 logo bouncing around a nostalgic screensaver' below the footer; the 'M' logo was seen moving at the lower left after reload."

SUB-PAGES:
- pricing.html — Title "Pricing — Monthly and Annual Billing | Alder Systems 98". H1 "Alder Systems 98 pricing". Text: "Pro monthly is $15/month." Cards: "Free trial" "$0"; "Pro" "$100" first year, "$144/year" renewal, "$12/month, billed annually"; "Plus" "$25/user/month", "Billed monthly". H2s "Frequently asked questions", "Questions" + note panel "Note: FAQ answers were not recorded in the report."
- about.html — Title "About Alder Systems 98". H1 "We build tools for people who think out loud." H2 "We exist to help people think out loud." Text: "Alder Systems 98 is built by Every." H2s "Our team", "Advisors", "Values" each + note panel that names/text were not recorded in the report.
- blog.html — Title "Blog". H1 "Blog". H2 "All posts". Five posts: "The meeting after the meeting", "Alder Systems 98 1.5: voice memos that think", "Alder Systems 98 1.4", "Alder Systems 98 1.3: better conversations, cleaner notes", "Alder Systems 98 1.1: the first thing we ever shipped" (dated 28 Oct 2026 to 4 Nov 2026). "Authors including Vivek Nair, Jacky Zhao and Dan B." + note panel that individual post dates were not recorded per post.
- contact.html — Title "Contact Alder Systems 98". H1 "Contact Alder Systems 98". H2 "Product and account support" — "hello@aldersystems98.example"; H2 "Privacy and security" — "hello@aldersystems98.example"; H2 "Developers and business inquiries" — "hello@aldersystems98.example", "hello@aldersystems98.example"; H2 "Company" — "Alder Systems 98 Inc. 920 Broadway Floor 15 New York NY 10010 USA".
- careers.html — 404. Title "Alder Systems 98 — Dictation, voice notes, and bot-free meeting notes" (reuses the homepage title; URL did not redirect). H1 "We couldn't find that page." H2 "Useful places to continue". Text: "The address may have changed, or the page may no longer exist." Links: Alder Systems 98 homepage, Pricing, Documentation, Agent discovery index, Contact support. Note panel: "Note: the 404 page reuses the homepage title; the URL did not redirect. The footer on this page lists no Careers link under Company (only About us and Contact)."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b169-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Black Friday countdown | countdown berdetak turun (terverifikasi observasi); interval tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Use-case pinned scroll | pinned scroll-driven, Coding → Team chat → Messages → Email → Notes (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Hero video | video hero "Unable to play media." setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Footer DVD screensaver | 0.56s / 0.82s / 1.86s (terukur di CSS: footer-dvd-core, hit-x/hit-y, caption) | ease-out / cubic-bezier(.16,1,.3,1) / steps(2,end) | terverifikasi |
| 5 | Dictation caret blink | 1.05s (terukur di CSS) | step-end infinite | terverifikasi |
| 6 | Testimonial scroll | 70s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Wave flow / listening glow | 1.25s / 1.4s (terukur di CSS) | ease-in-out infinite alternate | terverifikasi |
| 8 | Default transition | 150ms (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Duration classes Tailwind | 75 / 150 / 200 / 300 / 500 / 700ms (terukur di CSS) | tidak tercatat | terverifikasi |
| 10 | Pending images transient | gambar pending transient, 23 pending di "Works in every app" (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
