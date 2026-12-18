# SPESIFIKASI REPLIKA — Velora 51 (#721, Lapa, batch 145)

## 1. IDENTITAS
- Situs: Velora 51 — https://velora51.example
- Nomor: #721 (fase 2 Lapa)
- Folder: `lapa/Velora 51/`
- Judul tab homepage: "Velora 51 & Co."
- Meta description (terminal): "Fast, focused brand and product design with senior talent you can trust. Led by Glenn Velora 51 & Mike Sullivan."

## 2. RINGKASAN
Velora 51 & Co. adalah firma design leadership / design partner: tim desain senior on demand untuk tim yang bergerak cepat. Homepage (layout setelah reload, 5 seksi): hero wordmark besar "Velora 51&Co." (BUKAN heading), "01/ What we do", "02/ Work" (video player), "03/ How we work" (6 layanan), "04/ The Partners" (Glenn Velora 51 + Mike Sullivan + daftar klien), "05/ Q&A", footer dengan jam 4 zona waktu. TIDAK ADA H1 atau H2 di homepage. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 Framer yang identik.

## 3. STRUKTUR NAVIGASI
- Top bar: "Design leadership and trusted talent, on demand.", "Get in touch", "Introduction", "How do we do this →", "Read more on how we work", "Book a call".
- Top bar terlihat di atas saat load dan scroll pertama, tapi TIDAK terlihat di screenshot scroll selanjutnya; sticky TIDAK terverifikasi penuh.
- 404: TIDAK ada header, navigasi, footer, cookie dialog, atau video player.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #edece8 (krem/beige latar, 3× di CSS).
- Font (terminal): "ES Allianz Medium" + "ES Allianz Regular" + "Inter" + "Serrif Condensed Light".
- Ukuran teks tersering (terminal): 19px, 17px, 20px, 16px, 12px. Radius tersering: 5px. Breakpoint: max-width 739px (HP), 740–1439.98px (tablet), min-width 1440px (desktop); container max-width 1440px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: wordmark besar "Velora 51&Co." (bukan heading); top bar di atas.
2. "01/ What we do" — "Ambitious teams need speed." dan "Clarity, speed, and senior design talent for teams that move fast."
3. "02/ Work" — video player (tanpa judul proyek/teks).
4. "03/ How we work" — 6 layanan.
5. "04/ The Partners" — Glenn Velora 51, Mike Sullivan, daftar klien (H3).
6. "05/ Q&A" — "Questions we get a lot." + 4 pertanyaan.
7. Footer — "Ready to move fast?" + "Book a call"; jam 4 zona waktu; wordmark besar; "Made by Folk", "hello@velora51.example", "Impressum / Privacy Policy", "© 2025 Velora 51 & Co."

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage.
- TIDAK ADA statistik numerik; satu-satunya angka adalah jam 4 zona waktu di footer (snapshot PST 17:58, EST 20:58, GMT 01:58, CET 02:58 di akhir observasi; 17:56 / 20:56 / 01:56 / 02:56 sebelumnya).

## 7. DETAIL HOMEPAGE
- Hero: TIDAK ADA H1 dan TIDAK ADA H2 di struktur halaman yang bisa dibaca. Wordmark visual "Velora 51&Co." dibangun sebagai teks biasa (bukan heading).
- "01/ What we do": "Ambitious teams need speed."; "Clarity, speed, and senior design talent for teams that move fast."
- "02/ Work": TIDAK ADA judul proyek atau teks. Video player: region berlabel "video player", kontrol "pause" di page text, overlay "Play" dan tooltip "Expand" terlihat di screenshot. Frame yang terlihat: still gelap; laptop/tablet menampilkan "Built for trust. Backed by precision." dengan daftar layanan; tangan di keyboard laptop. Frame berubah antar screenshot (playback terindikasi). Suara dan kontrol lanjutan TIDAK diuji (tidak diklik).
- "03/ How we work": paragraf pembuka (ringkasan laporan, BUKAN verbatim): kerja dibangun di sekitar proyek, bukan ketersediaan; tim kreatif terbaik dirakit per proyek. Layanan: "Brand & Identity" — "Strategy, Story Telling, Visual Systems & Campaigns"; "Product & Experience" — "UX/UI, Design Systems & Prototyping"; "Motion & Visual" — "Animation, 3D & Brand films"; "Technology" — "Design-to-code, Framer, Webflow & React"; "Research & Strategy" — "Discovery, Testing & Validation"; "Leadership" — "Fractional Leadership, Team Building & Mentorship".
- "04/ The Partners": "Glenn Velora 51" dan "Mike Sullivan" (paragraf ringkasan: pengalaman mendalam di product dan brand design). Daftar klien (H3, persis): "Apple • Microsoft • Toyota • Vodafone • GV • AI71 • Kaia Health • Materia • Carter • HighGround • TUI • Dazed + Confused • Levi Strauss + Co • Chanel • Oscar • Nike • Cutler & Gross • Channel 4 • Adobe • Sony • Subway • BBC • Perrier-Jouët • Le Coq Sportif".
- "05/ Q&A": heading "Questions we get a lot." Pertanyaan: "How fast can you move?", "Who does the work?", "How do you choose who you work with?", "Are you an agency?" Jawaban di laporan hanya ringkasan (engagement biasanya mulai dalam hitungan hari; Glenn dan Mike memimpin setiap engagement dengan tim spesialis pilihan; kolaborator tepercaya dan terverifikasi personal; bekerja sebagai design partner, bukan agency tradisional) — dibangun sebagai teks deskriptif mengikuti ringkasan itu, BUKAN sebagai kutipan verbatim.
- Footer: "Ready to move fast?" dengan "→" dan "Book a call"; empat jam analog dengan waktu digital PST 17:58, EST 20:58, GMT 01:58, CET 02:58 (snapshot akhir observasi); wordmark besar "Velora 51&Co."; baris bawah "Made by Folk", "hello@velora51.example", "Impressum / Privacy Policy", "© 2025 Velora 51 & Co.". Teks "Email copied." ada di page text tapi toast copy TIDAK terlihat di screenshot — tidak dibangun sebagai toast.
- Loader: TIDAK ADA full-page loader. Teks "media loading" muncul 2× di dalam region video player di page text (bukan di HTML mentah).
- Animasi teramati: frame video berubah antar screenshot; jam footer maju (PST 17:56 → 17:58); scroll-reveal — teks "How we work", Partners, dan Q&A ada di page text tapi tampil sebagai ruang kosong putih/beige di screenshot tepat setelah scroll masuk, baru terlihat di view berikutnya.
- Cookie dialog: TIDAK ADA di titik mana pun, homepage maupun sub-page.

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

## 8. KOMPONEN & INTERAKSI
- Video player Work: panel berlabel (bukan <video>); overlay "Play", tooltip "Expand", kontrol "pause" sebagai teks.
- Scroll-reveal: section muncul setelah scroll (teks kosong sesaat lalu terlihat).
- Jam footer 4 zona waktu: dibangun sebagai nilai snapshot observasi (PST 17:58, EST 20:58, GMT 01:58, CET 02:58) + panel catatan bahwa jam live tidak diverifikasi bergerak per detik.
- H3 "Read more on how we work →" (link, tujuan tidak diuji).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 identik, tanpa redirect. Judul tab: "Page Not Found | Framer". H1: "Page not found". Teks persis: "This page doesn’t exist or has moved." Satu-satunya link: "Back to home" (tujuan tidak diverifikasi, tidak diklik). Latar hitam, teks putih di tengah, halaman pendek. TIDAK ADA H2, harga, cookie dialog, header, footer, video, atau loader.

## 10. FOOTER
- Lihat §7. "Ready to move fast?" + "→" + "Book a call"; jam 4 zona waktu; wordmark "Velora 51&Co."; "Made by Folk", "hello@velora51.example", "Impressum / Privacy Policy", "© 2025 Velora 51 & Co."

## 11. ALUR PENGGUNA
- Hero → What we do → Work (video) → How we work → Partners → Q&A → Footer.
- Semua tautan sub-halaman menuju 404 Framer yang sama; "Back to home" kembali ke homepage.

## 12. YANG BELUM PASTI
- TIDAK ADA H1/H2 di homepage — wordmark dibangun sebagai teks biasa, BUKAN heading.
- Layout load pertama BERBEDA (lebih panjang: heading "Selected work" dan "Featured case studies", nama klien Google, OpenAI, Coinbase, footer "hello@velora51.example" dan San Francisco / New York / London) dan TIDAK dapat direproduksi setelah reload; build mengikuti layout SETELAH reload yang konsisten, perbedaan dicatat di laporan-beda.
- Suara video, kontrol video lanjutan, dan tujuan link "Back to home" tidak diuji (tidak diklik).
- Apakah top bar sticky secara teknis — hanya terlihat di load dan scroll pertama.
- Apakah "media loading" adalah loader video — teks itu hanya ada di page text, tidak ada di HTML mentah.
- 1 elemen <video> di HTML mentah (loop, muted, playsInline, preload none) TIDAK dibangun sebagai video; hanya dicatat di sini.
- Apakah cookie dialog / pop-up muncul setelah menunggu lebih lama atau setelah interaksi — tidak terlihat, tidak bisa dibuktikan dari observasi saja.
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers — homepage tanpa H1, sub-page 404 punya H1 "Page not found").
- §8A counts: 8 baris (1V/5B/2X); sel Durasi/Easing terisi: 5.
