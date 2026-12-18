# SPESIFIKASI REPLIKA — Beacon Labs Two (#741, Lapa, batch 149)

## 1. IDENTITAS
- Situs: Beacon Labs Two — https://beaconlabstwo.example
- Nomor: #741 (fase 2 Lapa)
- Folder: `lapa/Beacon Labs Two/`
- Judul tab homepage: "Beacon Labs Two | AI Hearing Eyewear Made for Conversation"
- Meta description (terminal): "Beacon Labs Two is building AI-powered hearing eyewear designed to help people stay engaged in conversation, even in noisy environments. Join the waitlist."

## 2. RINGKASAN
Beacon Labs Two adalah AI hearing eyewear ("Made for conversation."): kacamata dengan AI hearing enhancement di dalam frame premium. Homepage 7 seksi: hero, "Hearing that keeps up with life", "A new way to listen", "For the places your hearing aid is not made for", "Real time AI audio in seconds", "Meticulous design", waitlist. TIDAK ADA harga, cookie dialog, loader, atau video yang terlihat di browser. /about adalah halaman nyata (tanpa H1); /pricing, /blog, /contact, /careers semuanya 404 site-builder yang identik.

## 3. STRUKTUR NAVIGASI
- Header homepage: logo Beacon Labs Two di tengah + satu pill button/link "About" di kanan atas. TIDAK ADA nav link atau tombol header lain. Header TIDAK sticky/fixed: setelah scroll ke bawah, tidak ada header bar yang terlihat di view mana pun.
- Header /about: logo Beacon Labs Two di tengah saja; tidak ada nav link atau tombol lain di atas.
- 404: TIDAK ADA header, footer, harga, cookie dialog, loader, atau video.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #322813 (coklat gelap, teks utama), #faf5f0 / #F9F5F0 (krem latar), #e2e1dc (garis), #e9d3c3 (peach), #695732 (coklat muda).
- Font (terminal): "Display Serif Italic" (H1), "Display Serif Regular", "Geometric Sans 400", "UI Sans", "Text Serif".
- H1 di HTML mentah: 110px (desktop) / 72px / 44px (tiga tag H1 duplikat responsif untuk breakpoint berbeda — lihat §12).
- Breakpoint (terminal): min-width 1440px (desktop), 1024–1439.98px, 810–1023.98px, max-width 809.98px (HP). Container max-width 1440px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Made for conversation."; "AI hearing enhancement inside the world's finest frames. Pre-production devices now in active testing. Join the waitlist to be first."; tombol "Join the Waitlist" (tengah bawah), link "Scroll to explore" (kiri bawah), tombol "Next section" (kanan bawah); foto still orang bercakap-cakap.
2. "Hearing that keeps up with life" — eyebrow "The Beacon Labs Two Difference". "Beacon Labs Two looks like the world's finest frames — but it listens like nothing else." / "Only Beacon Labs Two combines open-ear sound with real-time AI in premium eyewear." Kartu: "Open-ear sound", "Real-time AI", "All-day comfort", "Invisible tech". Tombol "Learn more".
3. "A new way to listen" — "Your personal sound studio, on the go". "An intelligent hearing engine that tunes in real time, so conversations stay clear wherever you are." Mode: "Live conversation", "Focus mode", "Crowd mode", "Live translation", "Audio companion", "Noise cancelling", "Personalized EQ" (huruf besar di screenshot). Kutipan: "Hear one voice clearly, even in a crowded room."; "Follow every word, no matter the language."; "Listen to music and calls, privately."; "Your hearing, tuned to you." H3: "Your voice. Their voice. Every word."
4. "For the places your hearing aid is not made for" — "In the café, in the boardroom, at a dinner party. No more nodding along and guessing. No more asking people to repeat themselves." Skenario: "Restaurant" — "Dinner with friends, without the strain."; "Airport" — "Cut through the chaos at the gate."; "Work" — "Meetings, without missing a word." (masing-masing dengan foto still).
5. "Real time AI audio in seconds" — H3 "How it works". "Beacon Labs Two hears the world the way you do, instantly." Langkah: "I Speak freely — Beacon Labs Two hears every voice around you."; "II AI listens — On-device AI separates speech from noise, in real time."; "III You hear — Clear, natural sound reaches your ears in milliseconds." Tombol: "Join Waitlist", "Open Ear Sound", "Real-Time AI Audio", "Noise Cancellation".
6. "Meticulous design" — H3 "The frames". "Premium frames, invisible technology". "Designed to be worn, not noticed." / "Designed by eyewear experts, with sound engineers and audiologists." Fitur: "Hand-finished acetate frames", "Invisible tech", "All-day comfort", "All-day battery", "Open ear, no seal".
7. Waitlist — "Hearing that keeps up with life" / "Join the waitlist". "Be first to experience Beacon Labs Two. We're shipping to waitlist members first." Field email placeholder "Email address", tombol "Join the waitlist", catatan "Join 5,000+ people on the waitlist".
- Footer: logo besar "Beacon Labs Two"; "MENU" — "Home", "About"; "SOCIALS" — "Instagram", "X", "LinkedIn"; "CONTACT US AT" — "hello@beaconlabstwo.example"; "FOR MEDIA INQUIRES [sic]" — "hello@beaconlabstwo.example"; "Terms of Service · Privacy Notice · Consumer Health Notice"; field email + tombol "Join the waitlist" kedua; foto kacamata besar di bawah link footer; tombol panah ke atas. TIDAK ADA copyright line.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage maupun di atas /about. Tidak ada angka harga dan tidak ada mata uang.
- Satu-satunya angka: "Join 5,000+ people on the waitlist".

## 7. DETAIL HOMEPAGE
- Hero: H1 "Made for conversation." (satu H1 di observasi browser). Visual: foto still (orang bercakap-cakap, kacamata, restoran, bandara, kerja). TIDAK ADA video yang terlihat di browser — lihat §12 untuk temuan <video> di HTML mentah.
- Header TIDAK sticky; logo Beacon Labs Two di tengah (gambar, 138 × 48 px, sempat pending di load pertama lalu tampil).
- Loading: dua gambar sempat pending di load pertama (logo atas-tengah dan ikon 16 × 16 di bawah); keduanya tampil kemudian. Di satu view scroll, image check melaporkan dua gambar HTML unavailable termasuk satu gambar full-width di atas viewport, sementara screenshot tetap menampilkan foto restoran dan tidak ada ikon broken-image — TIDAK dibangun sebagai gambar rusak.
- Cookie dialog: TIDAK ADA di titik mana pun (load pertama, scroll, setelah reload). Loader: TIDAK ADA.
- Reload: URL dan judul tidak berubah; halaman kembali di posisi footer. Tidak ada redirect, cookie dialog, loader, atau error saat reload.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (kata demi kata) | transition opacity 0.3s ease-out (inline style, HTML mentah) | ease-out | terverifikasi |
| 2 | Video hero/media | 6 <video> di HTML mentah (autoplay, muted, loop, playsinline, preload auto); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Header (tidak sticky) | tidak tercatat (header tidak sticky, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Tombol "Join the Waitlist" (hero) | transition width 0.45s (inline style, HTML mentah) | cubic-bezier(0.16, 1, 0.3, 1) | terverifikasi |
| 5 | Tombol pill ("About", "Learn more") | transition background/color/border-color 220ms (inline style, HTML mentah) | ease | terverifikasi |
| 6 | Panel melayang/tooltip | transition opacity 0.2s, transform 0.25s (inline style, HTML mentah) | ease | terverifikasi |
| 7 | Section reveal | tidak tercatat (tidak ada @beaconlabstwo di CSS) | tidak tercatat | BELUM terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Cookie dialog | 8 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending (logo, ikon) | gambar pending teramati di browser (logo 138 × 48 px, ikon 16 × 16 px; keduanya tampil kemudian) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Join the Waitlist" (hero): pill gelap yang melebar saat hover (width 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.08s di HTML mentah).
- Form waitlist (homepage + footer): field email + tombol "Join the waitlist"; form tidak disubmit di replika (presentasional saja).
- Link "Scroll to explore" / "Next section": scroll ke section berikutnya.
- Foto-foto still dibangun sebagai panel berlabel (bukan gambar asli).

## 9. SUBPAGE
- /pricing, /blog, /contact, /careers — SEMUANYA 404 site-builder identik, tanpa redirect. Judul tab: "Page Not Found | site-builder". H1: "Page not found". Teks persis: "This page doesn’t exist or has moved." Link: "Back to home" (ke index.html). Halaman putih polos dengan logo kecil site-builder. TIDAK ADA header, footer, harga, cookie dialog, loader, atau video.
- /about — halaman nyata (bukan 404). Judul tab: "About Beacon Labs Two | AI Hearing Eyewear Made for Conversation". Header: logo Beacon Labs Two di tengah saja. TIDAK ADA H1 — teks display besar di atas adalah "Style removes stigma." (dibangun sebagai teks biasa, BUKAN heading). Sub-heading: "We bring hearing, sight, and style together in one pair of glasses." Paragraf: "Beacon Labs Two was founded on a simple belief: hearing should be effortless, stylish, and available to everyone." Tombol di atas: "Join the Waitlist". H2 pertama setelah hero: "Our Design Philosophy". Hanya bagian atas yang dibaca saat observasi — build hanya memuat konten atas. TIDAK ADA harga, cookie dialog, loader, atau video di atas.

## 10. FOOTER
- Lihat §5. Logo besar "Beacon Labs Two"; MENU, SOCIALS, CONTACT US AT, FOR MEDIA INQUIRES [sic]; "Terms of Service · Privacy Notice · Consumer Health Notice"; field email + tombol waitlist kedua; foto kacamata besar di bawah link footer; tombol panah ke atas. TIDAK ADA copyright line.

## 11. ALUR PENGGUNA
- Hero → Difference → A new way to listen → Scenarios → Real time AI → Meticulous design → Waitlist → Footer.
- "About" → halaman /about. /pricing, /blog, /contact, /careers → 404 site-builder; "Back to home" kembali ke homepage.

## 12. YANG BELUM PASTI
- TIDAK ADA harga di mana pun — tidak ada mata uang yang ditampilkan; tidak ada literal mata uang untuk dicatat.
- 6 elemen <video> di HTML mentah (clip1/2/3.mp4, masing-masing 2×; autoplay, muted, loop, playsinline, preload auto, transform scale(1.02)) TIDAK terlihat sebagai video di observasi browser — browser hanya melihat foto still. Video TIDAK dibangun sebagai video; temuan ini dicatat di sini menunggu verifikasi the reviewer.
- 3 tag H1 "Made for conversation." di HTML mentah (110px / 72px / 44px — duplikat responsif per breakpoint); observasi browser mencatat 1 H1. Build memakai 1 H1 per halaman.
- 8× "cookie" di HTML mentah, tetapi TIDAK ADA dialog cookie yang terlihat di browser.
- Penempatan persis H3 "Your voice. Their voice. Every word.", "How it works", dan "The frames" di dalam section masing-masing tidak dinyatakan eksplisit di laporan — ditempatkan di section yang paling sesuai (modes / langkah / desain) dan dicatat di laporan-beda.
- Footer /about tidak teramati (hanya bagian atas yang dibaca) — tidak dibangun.
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers — /about tanpa H1, 404 punya H1 "Page not found").
- §8A counts: 10 baris (6V/1B/3X); sel Durasi/Easing terisi: 14.
