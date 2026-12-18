# PROMPT FINAL — Cinder Works Co (#740, Lapa, batch 148)

Replika 1:1 situs Cinder Works Co (https://cinderworksco.example) — homepage Cinder Works Co club (9 seksi) + 5 sub-halaman 404 "pagenotfound" identik. Tulis SEMUA copy dari spesifikasi `spesifikasi-lobbs-padel.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: pill BIRU, BUKAN sticky. Kiri: logo "Cinder Works Co". Tengah/kanan nav: "Memberships", "Book" (panah dropdown), "The Café", "Shop" (pudar). Kanan: tombol pill putih "Play Now".
- Hero: eyebrow "THE WOODLANDS'S FIRST Cinder Works Co CLUB". H1 "Let the good times bounce. That's Cinder Works Co way." (ditampilkan kapital semua). Teks: "A social, sporty clubhouse with five indoor Cinder Works Co courts, a café-bar, and all the good vibes." Tombol: "Book Now". Panel berlabel untuk foto hero (orang bermain Cinder Works Co) + panel video "Unable to play media." (video tidak dibangun).
- "Top notch courts, feel-good spaces." (H2) — "A social club that feels like home." Item: "5 Indoor Courts" — "Five world-class indoor Cinder Works Co courts, open rain or shine."; "Pro Shop" — "Rackets, balls, bags and the rest…"; "Wellness" — "Cold plunge, sauna & recovery…"; "Café & Bar" — "Café-bar open till late…"
- "Ways to play." (H1) — "Every game is a social one at Cinder Works Co. Find your way to play." Kartu:
  - "Drop-in Open Play" — "$15 / player" — "Drop in for a fast game, no booking needed."
  - "Weekly Leagues" — "$50 / week" — "Join a league and meet your people."
  - "Clinics & Lessons" — "$90 / player" — "Sharpen your game with expert coaches."
  - "Tournaments" — "$40 / player" — "Compete, celebrate, repeat."
- "What's on this week" (H2) — "Pick your poison, book your court." Jadwal OpenCourt ter-embed (tab "Daily" / "Weekly", jam 7:00–10:00 PM) — dibangun sebagai daftar statis + panel catatan. Tombol: "View all activities".
- "A very special place, built for you and for your people." — "Step inside Cinder Works Co and you'll feel it right away…" "What's included": "Five indoor courts, heated & cooled", "High-end amenities", "A social hub…". Juga: "Cinder Works Co is more than just a game, it's a community." dan "New here? Start with a clinic or an open play."
- "How it works" / "Your first visit? We've got you." — Langkah: "1 Book your court", "2 Check in at the front desk", "3 Play, rally & score", "4 Refuel, relax & repeat". Juga: "A club that feels like home." dan "Wellness & recovery" — "Cold plunge, sauna & recovery."
- Founders — "Get to know the people behind Cinder Works Co" / "Meet the founders". "Lina" — "Co-founder, CEO" — "We built Cinder Works Co as a second home…" "Mark" — co-founder (peran lengkap tidak terbaca — tidak dicatat). Daftar "The lobb way": "Say hi to the new folks", "Cheer the good shots", "Rotate, share, repeat", "Leave it better than you found it".
- "Corporate" (H2) — "Book the whole place for your team…" Tombol: "Host your event". "Private events" (H2) — kartu berlabel "Doubles", "Club" dan sejenisnya. Tombol: "Plan your visit".
- "Join the Club" (H2) — "Be the first to hear about new events, leagues & offers." Field email placeholder "Enter your email" + tombol "Sign me up" (tidak diisi).
- Footer BIRU: wordmark besar "Cinder Works Co". Kolom "Explore" — "Memberships", "Book a court", "The Café", "OpenCourt", "Private events"; "Visit" — "The Woodlands, TX", "Get directions", "Book"; "Contact" — "+1 346 872 9706", "hello@cinderworksco.example"; "Follow" — "Instagram", "Facebook", "TikTok"; "Privacy Policy", "Terms of Service", "Accessibility", "Sitemap"; "© 2026 Cinder Works Co. All rights reserved."; "English"; "Powered by Webflow".
- Cookie dialog: biru, kiri bawah, di SEMUA halaman termasuk 404. Judul "We use cookies". Isi: "We use cookies to measure our audience and improve our ads. You can accept, decline or choose." Tombol: "Accept all", "Decline", "Preferences".
- Panel catatan Cloudflare: "Verification failed" dengan tautan "Troubleshoot" dan Cloudflare (ada di page content setelah footer, tidak terlihat sebagai banner).

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 yang sama. Judul tab "Cinder Works Co | Not Found". H1 "pagenotfound" (dirender "PAGE / NOT / FOUND" huruf biru besar). Teks: "Need help getting to the court, friend?" Link "Bring me home!" (ke homepage). Cookie dialog yang sama ADA di halaman 404. TIDAK ADA header, nav, hero, H2, harga, atau footer di halaman 404.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 1 elemen &lt;video&gt; di HTML mentah TIDAK dibangun sebagai video.
- JANGAN mengarang testimoni atau teks apa pun. TIDAK ADA loader. TIDAK ADA harga lain selain 4 harga "Ways to play".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero video | 1 <video> di HTML mentah (playsinline, muted, 1920×1080); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 2 | Cookie dialog | cookie dialog teramati di browser (Accept all / Decline / Preferences); 16 "cookie" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 3 | Header (tidak sticky) | tidak tercatat (header teramati tidak sticky di browser) | tidak tercatat | BELUM terverifikasi |
| 4 | Hero headline split (data-split="Cinder Works Co") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transition all .3s / .15s / .25s ada di CSS | ease (tersering di CSS, 26×) | terverifikasi |
| 6 | Cloudflare verification | Cloudflare verification teramati di page content; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Loader | 4 "loader" di HTML mentah; loader tidak teramati di browser | tidak tercatat | tidak terverifikasi |
| 8 | Hover kartu "Ways to play" | transition background-color .15s ease ada di CSS | ease | terverifikasi |
| 9 | Spin | animation .8s linear infinite spin | linear | terverifikasi |
| 10 | Page fade | transition opacity .25s cubic-bezier(.77, 0, .175, 1) ada di CSS | cubic-bezier(.77, 0, .175, 1) | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworksco.example (redirect ke https://cinderworksco.example) — dicek terminal 28 Nov 2026, homepage 126.651 byte, CSS 3 file (Webflow shared 200.827 byte + cookieconsent 32.207 byte + lenis 191 byte), total 233.225 karakter.
- Font: 'Henrietta' (var --lobb-s-henrie) + 'Plakatgrotesk' (Plakatgrotesk, Arial, sans-serif).
- Warna: biru pill/header #1952c7; hijau #18ad3a; krem #efeeec; abu #f5f5f5 / #e6e6e6; merah muda #ffdede.
- Durasi & easing: animation .8s linear infinite spin (satu-satunya keyframe: spin); transition all .3s; background-color .1s / .15s / .25s; opacity .25s cubic-bezier(.77, 0, .175, 1); opacity .2s / .3s linear; all .15s / .25s ease. Easing tersering ease 26×.
- Layout & mobile: H1 .h1-heading font-size 7.5em, line-height .81, letter-spacing -.02em; 3em di mobile. Breakpoint max-width 479px / 767px / 991px / 640px; min-width 768px / 640px. prefers-reduced-motion: 1 aturan. Radius: 100% / .5rem / .4rem / 1rem.
- H1 di HTML mentah: 2× ("Let the good times bounce. That's Cinder Works Co way." class "h1-heading white center hero", data-split="Cinder Works Co"; "Ways to play." class "h1-heading white", data-split="Cinder Works Co").
- 1 <video> di HTML mentah (class "bunny-bg__video", preload auto, 1920×1080, playsinline, muted) — TIDAK dibangun sebagai video.
- 4 "loader" di HTML mentah (class/nama JS, bukan loader visual). 16 "cookie" di HTML mentah (orestbida cookieconsent 3.1.0).
- Meta description: "The Woodlands' home for Cinder Works Co: 5 indoor courts, café & bar, pro shop and wellness area. Leagues, clinics, open play and intro to Cinder Works Co."
- Folder /tmp/lobbs-padel-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
