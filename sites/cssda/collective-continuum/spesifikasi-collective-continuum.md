# Spesifikasi — Meridian Studio East (batch 254, situs #1266, CSSDA)

- URL: https://meridianstudioeast.example (redirect ke https://meridianstudioeast.example)
- Judul tab: beranda "Meridian Studio East"; /pricing, /about, /blog, /careers "Page Not Found | Framer" (404); /contact "Meridian Studio East | Funding Muslim-Led Startups" (nyata).
- Sumber: laporan inspeksi visual batch 254 (observasi browser 30 Nov 2026) + inspeksi terminal 30 Nov 2026.

## §1 Struktur halaman
- `index.html` — beranda (hero + who we are + our ecosystem + spark awards + our collaborators + join us + footer).
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 Framer identik (H1 "Page not found").
- `contact.html` — halaman kontak nyata (formulir + email + footer kantor terdaftar).

## §2 Header & footer
- Header TETAP fixed di beranda dan /contact (teramati di browser). Navigasi: "Collective" (logo), "Product Ecosystem", "About", "Spark Awards", "Blog", tombol "Join the collective".
- Anomali: pill "Join the collective" menumpuk tautan header "Spark Awards" di tengah scroll beranda; di /contact header fixed menumpuk baris email saat di-scroll.
- Footer beranda: "203 Westgate, Bradford, BD1 3AD, UK.", "All Rights Reserved 2026", "Made By V3 Digital Solutions"; tautan Home, Membership, Ecosystem, About, Spark Awards, Contact, Terms, Privacy; H1 "#forceforgood".
- Footer /contact: "Meridian Studio East Collective Inc. (CoCo), under the auspices of Mercy Mission UK (MMUK), Registered Office: 203 Westgate, Bradford, BD1 3AD, United Kingdom." Tidak ada telepon di mana pun.

## §3 Hero & bagian beranda
- Hero: area hitam besar (efek grid/tunnel beranimasi, durasi tidak tercatat); H1 "backing the next 1,000+ muslim-led startups"; tombol "Join the collective". Headline TIDAK terlihat saat load pertama (hero hitam, hanya tombol terlihat); setelah Home muncul blur; setelah reload tajam dan putih — dibangun sebagai headline lengkap + panel catatan fade/blur-in.
- "who we are" (H2) + counter: 250+ ventures supported, $7M+ deployed, 3000+ venture network.
- "our ecosystem" (H1) + H2 "sub-brands powering our global mission" + H4 sub-brand: membership, circuit, envoy, heroes, syndicate.
- "spark awards" (H1) + H2 "great ideas deserve a chance. we're here to make that happen" + counter: 2000+ submissions, 120+ countries, 8 finalists + H6 SUBMISSIONS, COUNTRIES, FINALISTS.
- "our collaborators" (H1) + H2 "our ecosystem is made possible by:" + strip logo (sebagian terlihat: "…AN", "Every Pregnancy", "Çınaraltı", "ESPER", "chefaa").
- "join us" (H2) + tombol "Join the collective".

## §4 Heading (urutan halaman, semua SEEN)
- H1 "backing the next 1,000+ muslim-led startups"; H2 "who we are"; H1 "our ecosystem"; H2 "sub-brands powering our global mission"; H4 "membership", "circuit", "envoy", "heroes", "syndicate"; H1 "spark awards"; H2 "great ideas deserve a chance. we're here to make that happen"; H6 "SUBMISSIONS", "COUNTRIES", "FINALISTS"; H1 "our collaborators"; H2 "our ecosystem is made possible by:"; H2 "join us"; H1 "#forceforgood" (footer).
- Tidak ada heading listing-only.

## §5 Formulir
- /contact: Full Name, Email, Reason to Contact (opsi: "invest with us", "Get Funded", "Become a Partner"), "Leave us a message…", "Submit". Formulir tidak dikirim. Email: hello@meridianstudioeast.example.

## §6 Harga
- Tidak ada harga di mana pun. /pricing adalah 404.

## §7 Testimoni
- Tidak ada testimoni di halaman mana pun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Headline hero fade/blur-in (tidak terlihat saat load pertama, blur setelah Home, tajam setelah reload; durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Counter "who we are" (250+ ventures supported, $7M+ deployed, 3000+ venture network; terlihat di 0 lalu nilai akhir, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Counter Spark Awards (2000+ submissions, 120+ countries, 8 finalists; terlihat di 0 lalu nilai akhir, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Strip logo collaborators (baris logo horizontal; gerakan tidak terkonfirmasi) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Scroll-triggered reveal (bagian muncul saat di-scroll; durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Header fixed (teramati di browser; tidak ada aturan position di CSS — Framer JS-driven) | tidak tercatat (tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 7 | 8 `<video>` di HTML mentah (1 di listing browser; "Unable to play media.", disabled, terverifikasi di browser) | tidak berlaku (video tidak dapat diputar — "Unable to play media.", terverifikasi di browser) | tidak berlaku (tidak ada gerakan video) | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan di inline style, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 1 di listing browser ("Unable to play media.", disabled); 8 `<video>` di HTML mentah. Iframe: 0 di listing dan di HTML mentah. Gambar: 115 `<img>` di HTML mentah (tidak dibangun sebagai gambar; logo collaborators masih memuat di screenshot).
- Video dibangun sebagai panel berlabel (bukan pemutar video).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di mana pun (beranda splash + 404 pricing).
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser H1: HTML mentah memuat 10 tag `<h1>` (duplikat: "our ecosystem" ×2, "spark awards" ×2, "our collaborators" ×2, "#forceforgood" ×3, "contact us" ×1); "backing the next 1,000+ muslim-led startups" ada sebagai teks di HTML mentah tetapi BUKAN sebagai `<h1>`. Build mengikuti listing browser (5 H1 beranda). Menunggu Moy.
- Raw vs browser video: 8 `<video>` di HTML mentah vs 1 di listing browser. Menunggu Moy.
- Raw vs browser iframe: 0 di keduanya.
- Terminal: tidak ada file CSS eksternal — situs Framer; 6 blok `<style>` inline total 169.962 karakter; 0 animation shorthand, 0 transition, 0 keyframes, 0 position:fixed (animasi Framer JS-driven, tidak terukur dari CSS).
- Font: "Inter Display" / "Inter" / "Inter Variable". Warna: hitam #000, #121212, #0f0f0f; putih.
- Tidak ada banner cookie, widget chat, atau badge fixed.
