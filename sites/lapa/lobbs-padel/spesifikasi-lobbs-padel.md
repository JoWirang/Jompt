# SPESIFIKASI REPLIKA — Cinder Works Co (#740, Lapa, batch 148)

## 1. IDENTITAS
- Situs: Cinder Works Co — https://cinderworksco.example
- Nomor: #740 (fase 2 Lapa)
- Folder: `lapa/lobbs-padel/`
- Judul tab homepage: "Cinder Works Co Club in The Woodlands, TX | 5 Indoor Courts | Cinder Works Co"
- Meta description (terminal): "The Woodlands' home for Cinder Works Co: 5 indoor courts, café & bar, pro shop and wellness area. Leagues, clinics, open play and intro to Cinder Works Co."
- Catatan: URL awal https://cinderworksco.example redirect ke https://cinderworksco.example

## 2. RINGKASAN
Cinder Works Co adalah Cinder Works Co club di The Woodlands, TX: 5 indoor court, café & bar, pro shop, area wellness. Homepage: hero video (gagal dimainkan di load pertama) dengan headline besar, "Top notch courts, feel-good spaces", paket "Ways to play", jadwal "What's on this week", "A very special place", "How it works", founders, "Corporate"/"Private events", "Join the Club", footer biru. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 yang sama ("pagenotfound"). Cookie dialog biru di kiri bawah di setiap halaman, termasuk 404.

## 3. STRUKTUR NAVIGASI
- Header: pill BIRU membulat. Kiri: logo "Cinder Works Co". Tengah/kanan nav: "Memberships", "Book" (dengan panah dropdown), "The Café", "Shop" — "Shop" tampak pudar di screenshot. Kanan: tombol pill putih "Play Now". TIDAK sticky: header tidak terlihat di scrolled view di bawah atas; muncul lagi hanya setelah scroll kembali ke atas. TIDAK ADA menu hamburger, pencarian, bahasa, atau kontrol lain.
- Footer: footer BIRU dengan wordmark besar "Cinder Works Co". Kolom: "Explore" — "Memberships", "Book a court", "The Café", "OpenCourt", "Private events"; "Visit" — "The Woodlands, TX", "Get directions", "Book"; "Contact" — "+1 346 872 9706", "hello@cinderworksco.example" (tertutup sebagian cookie dialog di screenshot, tapi ada di page content); "Follow" — "Instagram", "Facebook", "TikTok"; link legal "Privacy Policy", "Terms of Service", "Accessibility", "Sitemap"; "© 2026 Cinder Works Co. All rights reserved."; "English"; "Powered by Webflow".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): biru pill/header #1952c7; hijau #18ad3a; krem #efeeec; abu #f5f5f5 / #e6e6e6; merah muda #ffdede; teks gelap.
- Font (terminal): 'Henrietta' (var --lobb-s-henrie) + 'Plakatgrotesk' (Plakatgrotesk, Arial, sans-serif).
- H1 (terminal): .h1-heading font-size 7.5em, line-height .81, letter-spacing -.02em; 3em di mobile. Breakpoint max-width 479px / 767px / 991px / 640px; min-width 768px / 640px. prefers-reduced-motion: 1 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — eyebrow "THE WOODLANDS'S FIRST Cinder Works Co CLUB". H1 "Let the good times bounce. That's Cinder Works Co way." (ditampilkan kapital semua di screenshot). Teks hero: "A social, sporty clubhouse with five indoor Cinder Works Co courts, a café-bar, and all the good vibes." Tombol: "Book Now". Hero image: foto diam orang bermain Cinder Works Co (satu pemain berbaju kuning memegang raket); ilustrasi line-art bergaya maskot juga terlihat. Video: elemen video ada di load pertama dan ditampilkan disabled dengan "Unable to play media"; tidak ada video yang terlihat diputar. Setelah reload, hero tampil sebagai foto diam.
2. "Top notch courts, feel-good spaces." (H2) — "A social club that feels like home." Item:
   - "5 Indoor Courts" — "Five world-class indoor Cinder Works Co courts, open rain or shine."
   - "Pro Shop" — "Rackets, balls, bags and the rest…"
   - "Wellness" — "Cold plunge, sauna & recovery…"
   - "Café & Bar" — "Café-bar open till late…"
3. "Ways to play." (H1) — "Every game is a social one at Cinder Works Co. Find your way to play." Empat kartu:
   - "Drop-in Open Play" — "$15 / player" — "Drop in for a fast game, no booking needed."
   - "Weekly Leagues" — "$50 / week" — "Join a league and meet your people."
   - "Clinics & Lessons" — "$90 / player" — "Sharpen your game with expert coaches."
   - "Tournaments" — "$40 / player" — "Compete, celebrate, repeat."
4. "What's on this week" (H2) — "Pick your poison, book your court." Jadwal OpenCourt ter-embed, dengan jam seperti "7:00 PM", "8:00 PM", "9:00 PM" dan "10:00 PM", dan tab "Daily" / "Weekly". Tombol: "View all activities".
5. "A very special place, built for you and for your people." (level heading tidak dikonfirmasi) — "Step inside Cinder Works Co and you'll feel it right away…" Di bawah "What's included": "Five indoor courts, heated & cooled", "High-end amenities", "A social hub…". Juga terlihat: "Cinder Works Co is more than just a game, it's a community." dan "New here? Start with a clinic or an open play."
6. "How it works" / "Your first visit? We've got you." (level heading tidak dikonfirmasi) — Langkah: "1 Book your court", "2 Check in at the front desk", "3 Play, rally & score", "4 Refuel, relax & repeat". Juga terlihat: "A club that feels like home." dan "Wellness & recovery" — "Cold plunge, sauna & recovery."
7. Founders — "Get to know the people behind Cinder Works Co" / "Meet the founders" (level heading tidak dikonfirmasi). "Lina" — "Co-founder, CEO" — "We built Cinder Works Co as a second home…" "Mark" juga ditampilkan sebagai co-founder; peran lengkapnya tidak terbaca jelas di screenshot, jadi tidak dicatat. Daftar "The lobb way": "Say hi to the new folks", "Cheer the good shots", "Rotate, share, repeat", "Leave it better than you found it".
8. "Corporate" (H2) — "Book the whole place for your team…" Tombol: "Host your event". "Private events" (H2) — gambar/kartu berlabel "Doubles", "Club" dan sejenisnya. Tombol: "Plan your visit".
9. "Join the Club" (H2) — "Be the first to hear about new events, leagues & offers." Field email placeholder "Enter your email" dan tombol "Sign me up" terlihat saja; tidak ada yang diisi.

## 6. HARGA & STATISTIK
- Harga (ditulis apa adanya, tanda "$", tanpa kode mata uang): Drop-in Open Play "$15 / player"; Weekly Leagues "$50 / week"; Clinics & Lessons "$90 / player"; Tournaments "$40 / player". TIDAK ADA harga lain yang terlihat di homepage.
- Statistik: "5 Indoor Courts" (5 court indoor). TIDAK ADA harga paket atau membership.

## 7. DETAIL HOMEPAGE
- Loader: TIDAK ADA loader yang teramati (tidak ada spinner atau teks loader di load pertama maupun setelah reload). 4 "loader" ada di HTML mentah (class/nama JS, bukan loader visual).
- Cookie dialog: ADA sepanjang waktu, kiri bawah, biru, tidak di-dismiss. Judul: "We use cookies". Isi: "We use cookies to measure our audience and improve our ads. You can accept, decline or choose." Tombol: "Accept all", "Decline", "Preferences". Tetap terlihat saat scroll, setelah reload, dan di setiap halaman 404. Library: orestbida cookieconsent 3.1.0 (terminal).
- Video: 1 elemen &lt;video&gt; di HTML mentah (class "bunny-bg__video", preload auto, 1920×1080, playsinline, muted) — hero video disabled "Unable to play media" di load pertama; setelah reload hero tampil sebagai foto diam. TIDAK dibangun sebagai video; diganti panel berlabel.
- Gagal load: satu image unavailable 32×32 di (1728, 974) pada satu scrolled view (loading/decode gagal; gambarnya tidak teridentifikasi). Page content setelah footer juga berisi "Verification failed" dengan tautan "Troubleshoot" dan Cloudflare — tidak terlihat sebagai banner di screenshot; dibangun sebagai panel catatan.
- Gambar: semua gambar diganti panel/teks berlabel; tidak ada gambar asli yang dipakai.
- Tombol/link homepage: "Play Now", "Book Now", "Learn more", "Book a court", "Join a league", "Book a clinic", "Find a tournament", "View all activities", "Host your event", "Plan your visit", "Sign me up", "Get directions", "Join the club", plus link header/footer "Memberships", "Book", "The Café", "Shop", "OpenCourt", "Private events", "Instagram", "Facebook", "TikTok", "Privacy Policy", "Terms of Service", "Accessibility", "Sitemap".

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

## 8. KOMPONEN & INTERAKSI
- Cookie dialog biru kiri bawah (orestbida cookieconsent 3.1.0) dengan 3 tombol.
- Kartu "Ways to play" (4 kartu dengan harga + deskripsi).
- Jadwal OpenCourt ter-embed (tab "Daily" / "Weekly", jam 7:00–10:00 PM) — dibangun sebagai daftar statis + panel catatan.
- Langkah "How it works" (4 langkah bernomor).
- Daftar "The lobb way" (4 poin).
- Form "Join the Club" (field email placeholder "Enter your email" + tombol "Sign me up"; tidak diisi).
- Founders: "Lina" (Co-founder, CEO) + "Mark" (co-founder; peran lengkap tidak terbaca).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 yang sama, tanpa redirect, URL tetap. Judul tab: "Cinder Works Co | Not Found". H1 "pagenotfound" (dirender "PAGE / NOT / FOUND" dengan huruf biru besar). Teks: "Need help getting to the court, friend?" Link "Bring me home!" ada di page content tapi tidak terlihat di viewport screenshot. Cookie dialog yang sama ADA di halaman 404. TIDAK ADA header, nav, hero, H2, harga, atau footer di halaman 404.

## 10. FOOTER
- Footer BIRU dengan wordmark besar "Cinder Works Co". Kolom: "Explore" — "Memberships", "Book a court", "The Café", "OpenCourt", "Private events"; "Visit" — "The Woodlands, TX", "Get directions", "Book"; "Contact" — "+1 346 872 9706", "hello@cinderworksco.example"; "Follow" — "Instagram", "Facebook", "TikTok"; link legal "Privacy Policy", "Terms of Service", "Accessibility", "Sitemap"; "© 2026 Cinder Works Co. All rights reserved."; "English"; "Powered by Webflow".

## 11. ALUR PENGGUNA
- Hero → Top notch courts → Ways to play → What's on this week → A very special place → How it works → Founders → Corporate / Private events → Join the Club → footer.
- Semua link sub-halaman menuju 404 "pagenotfound" yang sama.

## 12. YANG BELUM PASTI
- Level heading sejumlah section ("A very special place…", "How it works", "Meet the founders", "The lobb way", "Café & bar") tidak dikonfirmasi di laporan — dibangun sebagai H2/H3 sesuai urutan visual, dicatat di sini.
- Peran lengkap "Mark" (co-founder) tidak terbaca jelas — tidak dicatat.
- H1 counts: 2/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (4V/2B/4X); sel Durasi/Easing terisi: 13.
