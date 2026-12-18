# Prompt Final — Meridian Studio East (batch 254, situs #1266, CSSDA)

Replika 1:1 situs https://meridianstudioeast.example (redirect ke https://meridianstudioeast.example) berdasarkan observasi visual langsung 30 Nov 2026 dan inspeksi terminal 30 Nov 2026. Semua copy di bawah ini diambil dari laporan inspeksi; jangan mengarang teks, harga, atau nama yang tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudioeast.example — dicek terminal 30 Nov 2026, homepage 534.322 byte, CSS 0 file eksternal, 6 blok `<style>` inline total 169.962 karakter.
- Font: "Inter Display" / "Inter" / "Inter Variable".
- Warna token: hitam #000, #121212, #0f0f0f; putih.
- Durasi & easing: TIDAK ADA yang terukur — 0 animation shorthand, 0 transition, 0 keyframes, 0 position:fixed di CSS (situs Framer; animasi digerakkan JS, tidak terukur dari CSS).
- Layout & mobile: tidak tercatat (tidak ada class layout terukur di CSS inline).
- Yang BELUM TERAMATI: semua durasi animasi (fade/blur-in headline, hitung-naik counter, strip logo, scroll reveal); aturan position header (tidak ada di CSS — fixed hanya teramati di browser).

## Struktur
- 6 halaman: index.html (beranda), pricing.html, about.html, blog.html, careers.html (keempatnya halaman 404 Framer identik), contact.html (nyata).
- Header TETAP fixed: logo "Collective", navigasi "Product Ecosystem", "About", "Spark Awards", "Blog", tombol "Join the collective".
- Footer beranda: H1 "#forceforgood", "203 Westgate, Bradford, BD1 3AD, UK.", tautan Home, Membership, Ecosystem, About, Spark Awards, Contact, Terms, Privacy, "All Rights Reserved 2026", "Made By V3 Digital Solutions".
- Footer /contact: "Meridian Studio East Collective Inc. (CoCo), under the auspices of Mercy Mission UK (MMUK), Registered Office: 203 Westgate, Bradford, BD1 3AD, United Kingdom."

## Beranda (urutan)
- Hero hitam: H1 "backing the next 1,000+ muslim-led startups", tombol "Join the collective", panel video berlabel ("Unable to play media."). Panel catatan: headline tidak terlihat saat load pertama, blur setelah Home, tajam setelah reload.
- H2 "who we are" + counter 250+ ventures supported, $7M+ deployed, 3000+ venture network (+ panel catatan counter mulai dari 0).
- H1 "our ecosystem", H2 "sub-brands powering our global mission", H4 membership, circuit, envoy, heroes, syndicate.
- H1 "spark awards", H2 "great ideas deserve a chance. we're here to make that happen", counter 2000+ submissions, 120+ countries, 8 finalists, H6 SUBMISSIONS, COUNTRIES, FINALISTS.
- H1 "our collaborators", H2 "our ecosystem is made possible by:", strip logo ("…AN", "Every Pregnancy", "Çınaraltı", "ESPER", "chefaa") + panel catatan.
- H2 "join us" + tombol "Join the collective".

## Sub-halaman
- /pricing, /about, /blog, /careers: H1 "Page not found", "This page doesn't exist or has moved. Please go back to the home page.", tombol "Back to home".
- /contact: H2 "contact us", H2 "reach out to the collective", panel foto (greyscale tangan di atas MacBook), formulir Full Name, Email, Reason to Contact ("invest with us", "Get Funded", "Become a Partner"), "Leave us a message…", "Submit"; email hello@meridianstudioeast.example.

## Aturan build
- Hitam dominan (#000/#0f0f0f), teks putih, font Inter. Header fixed. Tanpa gambar, tanpa video, tanpa inline script.
- Tidak ada harga, tidak ada testimoni. Video hanya sebagai panel berlabel.
- Panel catatan menjelaskan: headline hero, counter, strip logo, dan glitch tumpang-tindih header (pill "Join the collective" menumpuk "Spark Awards"; header menumpuk baris email di /contact).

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

## §12 Perbedaan dan catatan
- Raw vs browser H1: HTML mentah memuat 10 tag `<h1>` (duplikat: "our ecosystem" ×2, "spark awards" ×2, "our collaborators" ×2, "#forceforgood" ×3, "contact us" ×1); "backing the next 1,000+ muslim-led startups" ada sebagai teks di HTML mentah tetapi BUKAN sebagai `<h1>`. Build mengikuti listing browser (5 H1 beranda). Menunggu Moy.
- Raw vs browser video: 8 `<video>` di HTML mentah vs 1 di listing browser. Menunggu Moy.
- Raw vs browser iframe: 0 di keduanya.
