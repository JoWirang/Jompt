# PROMPT FINAL — Velora 51 (#721, Lapa, batch 145)

Replika 1:1 situs Velora 51 (https://velora51.example) — homepage (layout setelah reload, 5 seksi) + 5 sub-halaman (semuanya 404 Framer identik). Tulis SEMUA copy dari spesifikasi `spesifikasi-garriock.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Top bar: "Design leadership and trusted talent, on demand.", "Get in touch", "Introduction", "How do we do this →", "Read more on how we work", "Book a call". Sticky TIDAK diklaim penuh (hanya terlihat di load dan scroll pertama).
- Hero: wordmark besar "Velora 51&Co." sebagai teks biasa — BUKAN heading. TIDAK ADA H1 dan TIDAK ADA H2 di homepage.
- "01/ What we do": "Ambitious teams need speed." dan "Clarity, speed, and senior design talent for teams that move fast."
- "02/ Work": panel berlabel video player (BUKAN <video>): overlay "Play", tooltip "Expand", kontrol teks "pause"; frame yang terlihat: still gelap; laptop/tablet "Built for trust. Backed by precision." + daftar layanan; tangan di keyboard laptop.
- "03/ How we work": paragraf pembuka sebagai teks deskriptif mengikuti ringkasan spesifikasi §7; 6 layanan sesuai spesifikasi ("Brand & Identity" — "Strategy, Story Telling, Visual Systems & Campaigns"; "Product & Experience" — "UX/UI, Design Systems & Prototyping"; "Motion & Visual" — "Animation, 3D & Brand films"; "Technology" — "Design-to-code, Framer, Webflow & React"; "Research & Strategy" — "Discovery, Testing & Validation"; "Leadership" — "Fractional Leadership, Team Building & Mentorship").
- "04/ The Partners": "Glenn Velora 51", "Mike Sullivan" (paragraf ringkasan sesuai spesifikasi); daftar klien H3 persis: "Apple • Microsoft • Toyota • Vodafone • GV • AI71 • Kaia Health • Materia • Carter • HighGround • TUI • Dazed + Confused • Levi Strauss + Co • Chanel • Oscar • Nike • Cutler & Gross • Channel 4 • Adobe • Sony • Subway • BBC • Perrier-Jouët • Le Coq Sportif".
- "05/ Q&A": heading "Questions we get a lot." + 4 pertanyaan persis ("How fast can you move?", "Who does the work?", "How do you choose who you work with?", "Are you an agency?"); jawaban sebagai teks deskriptif mengikuti ringkasan spesifikasi §7, BUKAN kutipan verbatim.
- Footer: "Ready to move fast?" dengan "→" dan "Book a call"; 4 jam zona waktu sebagai nilai snapshot (PST 17:58, EST 20:58, GMT 01:58, CET 02:58) + panel catatan jam live tidak diverifikasi bergerak per detik; wordmark besar "Velora 51&Co."; "Made by Folk", "hello@velora51.example", "Impressum / Privacy Policy", "© 2025 Velora 51 & Co.".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 Framer identik. Latar hitam, teks putih di tengah. H1: "Page not found". Teks persis: "This page doesn’t exist or has moved." Link: "Back to home" (ke index.html). TIDAK ADA H2, header, footer, harga, cookie dialog, video, atau loader.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 1 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 di homepage (tidak punya H1 live). Wordmark adalah teks biasa.
- JANGAN mengarang testimoni, jawaban Q&A verbatim, atau teks apa pun. Panel catatan bila perlu.
- Layout load pertama yang BERBEDA (lebih panjang, "Selected work"/"Featured case studies", Google/OpenAI/Coinbase, "hello@velora51.example") TIDAK dibangun — build mengikuti layout setelah reload; perbedaan dicatat di laporan-beda.
- Jam footer adalah snapshot observasi, bukan jam live.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero wordmark (tanpa H1) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Video player (Work) | 1 <video> di HTML mentah (loop, muted, playsinline, preload none); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Scroll-reveal (How we work / Partners / Q&A) | tidak tercatat (tidak ada @velora51 di CSS; gerakan teramati di browser) | tidak tercatat | BELUM terverifikasi |
| 4 | Jam footer (4 zona waktu) | tidak tercatat (jam maju 17:56→17:58 teramati; interval tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 5 | Header/top bar | tidak tercatat (sticky tidak terverifikasi penuh) | tidak tercatat | BELUM terverifikasi |
| 6 | Tombol/hover | transition transform 0.3s ease ada di CSS | ease | terverifikasi |
| 7 | Loader | 0 "loader" di HTML mentah; "media loading" tidak ada di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Layout load pertama | tidak tercatat (layout pertama tidak dapat direproduksi) | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora51.example — dicek terminal 28 Nov 2026, homepage 352.165 byte, CSS inline 6 style block, total 184.992 karakter (Framer, tanpa file CSS eksternal).
- Font: "ES Allianz Medium" + "ES Allianz Regular" + "Inter" + "Serrif Condensed Light".
- Warna token: #edece8 (krem/beige latar).
- Durasi & easing: transition transform 0.3s ease (2×, satu-satunya transition di CSS); TIDAK ADA @velora51; TIDAK ADA animation shorthand.
- Breakpoint: max-width 739px (HP), 740–1439.98px (tablet), min-width 1440px (desktop); container max-width 1440px. Radius tersering: 5px. Ukuran teks tersering: 19px, 17px, 20px, 16px, 12px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: TIDAK ADA (0 <h1>) — cocok dengan observasi browser.
- 1 elemen <video> di HTML mentah (loop, muted, playsInline, preload none, poster image) TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah ("media loading" hanya ada di page text, bukan HTML mentah).
- Meta description: "Fast, focused brand and product design with senior talent you can trust. Led by Glenn Velora 51 & Mike Sullivan."
- Folder /tmp/garriock-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
