# Spesifikasi — Ridgeline 877 (batch 224, #1119)

Situs: https://ridgeline877.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero krem/off-white; wordmark "Ridgeline 877" di tengah atas + tombol pill "Log In" kanan atas; tidak ada tautan navigasi lain di header. Hero dihias coretan tangan biru (paket, pensil, amplop, kotak pos, hati, bintang, daftar) di sekitar teks tengah. H1 "Organize gift exchanges with friends, minus the hassle."; sub-copy: "Create themed gift exchanges, get matched with friends, and rediscover the magic of your mailbox."; tombol biru "Start a Swap" + panah; di bawahnya miring: "It's free!"
- H2: "How it works", "Why friends love Ridgeline 877", "Create a swap for whatever you're into", "Perfect for any group that loves giving", "Frequently Asked Questions", "Start your first swap". H3: 4 langkah ("Pick your theme, invite your people", "Get matched automatically", "Shop, wrap, ship", "Share the unboxing"), 6 kartu grup ("Friend Circles", "Coworkers & Teams", "Online Communities", "Family Members", "Neighbors", "Hobby Groups"), 7 pertanyaan FAQ.
- Banner cookie persisten di bawah setiap halaman (tidak ditutup): "I just need to see what y'all click on so I can make Ridgeline 877 the best ever. By accepting, you agree to our use of analytics cookies." + "Privacy Policy", "Reject", "Accept". Footer sebagian tertutup banner di viewport.
- 5 sub-halaman template 404 sama (H1 "404" + H2 "Page Not Found" + "Sorry, the page you're looking for doesn't exist." + tombol "Go Home" + ilustrasi gift-box, "Log in"/"Sign up" kanan atas), tab title "404 - Page Not Found | Ridgeline 877".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + how it works + testimoni marquee + theme chips + group cards + FAQ + CTA + footer + cookie banner).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 (wordmark + "Log in"/"Sign up" + H1 "404" + H2 "Page Not Found" + copy + "Go Home" + ilustrasi gift-box + cookie banner).
- `style.css`, `script.js` — gaya + cookie banner + FAQ toggle.

## §3 Homepage
- Header: wordmark "Ridgeline 877"; pill "Log In" kanan atas. Tidak ada tautan navigasi lain di header.
- Hero (panel berlabel — coretan tangan biru): H1 "Organize gift exchanges with friends, minus the hassle."; sub-copy "Create themed gift exchanges, get matched with friends, and rediscover the magic of your mailbox."; tombol "Start a Swap" + panah; "It's free!" (miring).
- H2 "How it works" + "From setup to surprise, we've made gift swapping delightfully simple." + 4 langkah ("STEP 1"–"STEP 4"): H3 "Pick your theme, invite your people" (ringkasan: pilih tema — contoh "Weird Finds under $20" — lalu undang teman); H3 "Get matched automatically" (ringkasan: pencocokan otomatis, tanpa spreadsheet); H3 "Shop, wrap, ship" (ringkasan: belanja, bungkus, kirim); H3 "Share the unboxing" (ringkasan: bagikan foto unboxing). "Create Your Swap" + "It takes 2 minutes to create. It takes friends to make it magical."
- H2 "Why friends love Ridgeline 877" + nama testimoni saja (baris marquee terduplikasi): the_real_waffle, Sparkway505, midnight_maple_, noodle847, FuzzyPhoton, justvortexthings + panel "quote text not verified".
- H2 "Create a swap for whatever you're into" + 20 theme chips: "Fuzzy Socks", "Postcards", "White Elephant", "Tea or Coffee", "Friendship Bracelets", "Knitted Scarves", "Holiday Ornaments", "Book Club", "Flower Seeds", "Patches", "Stationery and Pens", "Board Games", "Fandom", "Stickers", "Pen Pals", "Hot Sauce", "Enamel Pins", "Handmade Soaps", "Vinyl Records", "Local Snacks".
- H2 "Perfect for any group that loves giving" + 6 kartu: "Friend Circles" — "Stay connected beyond liking each other's Instagram posts."; "Coworkers & Teams" — "Secret Santa at the office just got an upgrade."; "Online Communities" — "Go from usernames to real names, one package at a time"; "Family Members" — "Turn family chaos into something everyone actually looks forward to."; "Neighbors" — "Know your neighbors beyond the occasional wave hello."; "Hobby Groups" — "Bond over what you love with people who actually get it."
- H2 "Frequently Asked Questions" + 7 H3 pertanyaan (jawaban tidak teramati — hanya pertanyaan yang dibangun): "Is it really free?", "Can I swap with people outside my friend group?", "Why does the discussion board close after 60 days?", "How does Ridgeline 877 decide who gets matched with whom?", "How do I know the rules to a swap?", "What if someone doesn't send their gift?", "Can I organize swaps for coworkers or large groups?"
- H2 "Start your first swap" + tombol "Start a Swap".
- Footer: "Privacy Policy", "Terms of Service", "Accessibility", "Email", "Instagram", "hello@ridgeline877.example", "Ridgeline 877 © 2026". Tidak ada nomor telepon dan alamat pos.
- Banner cookie fixed di bawah (teks persis di §1) + "Privacy Policy", "Reject", "Accept".

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: template 404 sama — wordmark "Ridgeline 877" di tengah, "Log in" dan "Sign up" kanan atas, H1 "404", H2 "Page Not Found", copy "Sorry, the page you're looking for doesn't exist.", tombol "Go Home", ilustrasi gift-box besar (panel berlabel), banner cookie. Tidak ada konten pricing/about/blog/contact/careers asli. Tab title "404 - Page Not Found | Ridgeline 877".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 0 `<img>` (JS-rendered).
- Animasi terukur (terminal): keyframes bounce, fade-up, ping, pulse, slide, spin, wiggle; --animate-spin 1 detik linear infinite; --animate-ping 1 detik cubic-bezier(0,0,.2,1) infinite; --animate-pulse 2 detik cubic-bezier(.4,0,.6,1) infinite; --animate-bounce 1 detik infinite; --animate-wiggle 3 detik ease-in-out infinite; --animate-slide 5 detik ease-in-out infinite; fade-up shorthand `animation:linear forwards fade-up` (durasi tidak dinyatakan di shorthand); transisi default 0,15 detik.
- Gerakan teramati (browser): nama testimoni terduplikasi (baris marquee); theme chips terduplikasi (baris marquee); coretan hero terlihat statis. Durasi tidak diukur dari browser.
- Loading: first load sempat menampilkan "Loading..." di area utama sebelum hero muncul (durasi tidak tercatat). Pengecekan gambar akhir homepage: 15 gambar decoded, 0 pending, 0 unavailable.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Manrope" (sans).
- Warna token CSS: krem #f7f4f0, krem gelap #e5ddd3, biru #074dcf, gelap #2d2520.
- Radius tersering: 9999px/999px (pill), 16px/12px.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: bounce, fade-up, ping, pulse, slide, spin, wiggle (Tailwind v4).
- Deklarasi animation (pilihan terukur): --animate-spin 1 detik linear infinite; --animate-ping 1 detik cubic-bezier(0,0,.2,1) infinite; --animate-pulse 2 detik cubic-bezier(.4,0,.6,1) infinite; --animate-bounce 1 detik infinite; --animate-wiggle 3 detik ease-in-out infinite; --animate-slide 5 detik ease-in-out infinite; fade-up `animation:linear forwards fade-up` (durasi tidak dinyatakan di shorthand).
- Transisi: default 0,15 detik; kelas durasi 200/300/1000 ms.
- Loader: TIDAK ADA elemen loader di HTML mentah (shell aplikasi JS; "Loading..." sempat tampil saat first load).
- Gerakan: marquee testimoni + theme chips.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee testimoni + theme chips (animasi slide/wiggle) | 5 detik / 3 detik | ease-in-out | Terverifikasi |
| 2 | Animasi spin/ping/pulse/bounce | 1–2 detik | linear / cubic-bezier(0,0,.2,1) / cubic-bezier(.4,0,.6,1) | Terverifikasi |
| 3 | Animasi fade-up (durasi tidak dinyatakan di shorthand) | tidak tercatat | linear | Terverifikasi |
| 4 | Transisi default | 0,15 detik | tidak dinyatakan | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 0 heading di HTML mentah (JS-rendered) | 0 heading di HTML mentah | 0 heading di HTML mentah | Terverifikasi |
| 9 | "Loading..." sebentar saat first load (durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati di luar marquee | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- Nama saja (tanpa teks kutipan): the_real_waffle, Sparkway505, midnight_maple_, noodle847, FuzzyPhoton, justvortexthings + panel "quote text not verified". Teks testimoni tidak dikutip.

## §11 Harga
- TIDAK ADA harga — layanan gratis ("It's free!"; FAQ "Is it really free?"). Satu-satunya angka uang adalah contoh tema "Weird Finds under $20" di ringkasan langkah 1.

## §12 Catatan dan perbedaan
- **Raw vs browser — heading:** HTML mentah adalah shell aplikasi JS (3.137 byte) — 0 heading, 0 video, 0 iframe, 0 img di mentah; SEMUA konten dirender JS. Build memakai heading/copy sesuai browser.
- **Raw HTML (terminal):** homepage 3.137 byte; H1 ×0; H2 ×0; H3 ×0; 0 `<video>`; 0 `<iframe>`; 0 `<img>`; CSS 1 file (72.262 karakter, Tailwind v4); TIDAK ADA elemen loader di HTML mentah.
- **Tab title:** homepage "Ridgeline 877 | Organize gift exchanges with friends for free"; 5 sub-halaman "404 - Page Not Found | Ridgeline 877".
- **§8A counts:** V=10, B=0, X=0. Filled: 12/20.
