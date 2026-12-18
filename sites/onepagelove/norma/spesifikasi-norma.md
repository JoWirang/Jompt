# Spesifikasi — Vespera 46 (batch 223, #1115)

Situs: https://vespera46.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: banner hitam "Order by Dec 7 to get it before Christmas · Base $22 instead of $27"; header "Vespera 46" + navigasi "How it works", "FAQ", "Mac", "Journal" + "EN" + tombol "Order"; foto hero (panel berlabel — tangan memegang iPhone "Block" di samping disc Vespera 46); pill "Free worldwide shipping on 2+ Units"; H1 "Cut your screen time. In one scan."; copy pendek; tombol "Quick buy" + "What are the features"; "New batch in stock"; "Used by people at these companies." + logo OpenAI, Mercury, Framer, Disneyland Paris, Walmart, Amazon, LoveFrom (listing); H2 "Blocking that lives outside your phone."; H2 "How it works." + 3 H3; H2 "What the app does." + H3 + daftar fitur + video panel (labelled); H2 "A day on a phone, in numbers." (nilai "0" di listing); H2 "How Vespera 46 compares." + tabel perbandingan (baris Price: Vespera 46 "$99, once", Screen Time "Free", focus apps "$4–$20/mo", "The alternatives" "$69–$77"); H2 "What buyers say." + 3 nama testimoni saja + "5.0 out of 5 stars, 32 ratings"; H2 "A preset for each part of your day."; H2 "Order your Vespera 46." + tautan "Order" + video panel "Order your Vespera 46."; H2 "Your Mac, blocked by the same scan."; H2 "Questions." + 12 H3 FAQ; H2 "Journal." + 5 H3 artikel; H2 "One payment. No subscription."; panel email "Get 10% off your Vespera 46." (muncul saat scroll, tidak ditutup); pill mengambang "Get 10% off" kiri bawah; footer dengan 4 kolom + "© 2026 Vespera 46. All rights reserved." + "Privacy" + "Shipping & Refund".
- /pricing, /about, /contact, /careers: semuanya halaman 404 identik — H1 "Page not found." + "The page you requested doesn't exist or has moved." + field "Search products" + tombol "Back to homepage"; header/footer seperti homepage; tab title "Page not found · Vespera 46".
- /blog: BENERAN — H1 "The Vespera 46 journal." + intro + field "Search articles" + artikel unggulan + 4 kartu artikel; tab title "Journal: focus, attention & screen time · Vespera 46".
- Video: 2 di listing; 6 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (banner + header + hero + sections + panel diskon + pill + footer).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 ("Page not found." + "Search products" + "Back to homepage").
- `blog.html` — halaman blog ("The Vespera 46 journal." + artikel unggulan + 4 kartu).
- `style.css`, `script.js` — gaya + form tidak dikirim.

## §3 Homepage
- Banner hitam: "Order by Dec 7 to get it before Christmas · Base $22 instead of $27".
- Header: "Vespera 46"; "How it works", "FAQ", "Mac", "Journal"; "EN"; tombol "Order".
- Hero: foto panel berlabel (tangan memegang iPhone "Block" di samping disc Vespera 46); pill "Free worldwide shipping on 2+ Units"; H1 "Cut your screen time. In one scan."; "A stainless steel disc. Scan it with your iPhone and the apps you choose disappear until you scan again."; tombol "Quick buy" dan "What are the features"; "New batch in stock"; "Used by people at these companies." + logo OpenAI, Mercury, Framer, Disneyland Paris, Walmart, Amazon, LoveFrom (listing).
- H2 "Blocking that lives outside your phone." + ringkasan (app blocker biasa bisa dimatikan dari ponsel yang sama; kontrol Vespera 46 adalah disc baja fisik); "Pick the apps to block, once."; "Hold your iPhone to the disc."; "Gone until you scan again."
- H2 "How it works."; H3 "Build a preset"; H3 "Scan your Vespera 46"; H3 "They disappear"; ringkasan (alur preset/scan/disappear; Siri, Action Button, Widget sebagai cara alternatif memulai scan).
- H2 "What the app does."; H3 "Scan once to turn off the apps you chose."; ringkasan fitur (Blocking, Presets, Hold to block, Timer, Hard lock, Wind-down, Websites, Insights, Leaderboard, Achievements, fitur berbasis lokasi yang akan datang); video panel berlabel (app-features video).
- H2 "A day on a phone, in numbers." + ringkasan (jumlah pengecekan ponsel, unlock, waktu refocus, screen time harian — semua "0" di page listing, tidak terlihat berubah).
- H2 "How Vespera 46 compares." + tabel (Vespera 46 vs Screen Time vs focus apps vs "The alternatives"; kriteria: physical scan object, bypass, hard lock, location start, Mac blocking, leaderboard, streaks, subscription, material, price). Baris Price: Vespera 46 "$99, once"; Screen Time "Free"; focus apps "$4–$20/mo"; "The alternatives" "$69–$77". Nilai sel lain tidak tercatat di laporan.
- H2 "What buyers say." + "5.0 out of 5 stars, 32 ratings" + nama saja: laurens; Ritwik Pavan; Sunnie Kapar (ketiganya "5 out of 5 stars", dua "Verified buyer") + panel "quote text not verified".
- H2 "A preset for each part of your day." (isi tidak tercatat di laporan — hanya heading di listing).
- H2 "Order your Vespera 46." + tautan "Order" + video panel berlabel "Order your Vespera 46."
- H2 "Your Mac, blocked by the same scan." + ringkasan (sesi di ponsel juga memblokir situs yang dipilih di Mac).
- H2 "Questions." + 12 H3: "What does Vespera 46 do?"; "Does it work on Android?"; "Does it require a subscription or battery?"; "How does it connect to my phone?"; "Will it slow down my phone or drain the battery?"; "Can I customize which apps are blocked?"; "Can I block websites, not just apps?"; "What happens if I lose the disc?"; "When will my order arrive?"; "Will I pay customs or import fees?"; "Can I return my Vespera 46?"; "Is checkout secure?" + ringkasan jawaban (iPhone saja, tanpa subscription/baterai, NFC, tidak berjalan di background, aplikasi/website bisa dikustomisasi, emergency unblock, pengiriman 24–48 jam, kemungkinan bea cukai di luar EU, retur 14 hari, checkout Shopify). Pertanyaan/jawaban tidak dikutip verbatim.
- H2 "Journal."; H3 "How to block apps on iPhone: every method"; H3 "Phone addiction: the signs, and what helps"; H3 "How to stop doomscrolling when willpower fails"; H3 "How to stop using your phone before bed"; H3 "The steel disc: why focus works as an object".
- H2 "One payment. No subscription."
- Panel email (muncul saat scroll, tidak ditutup): foto panel berlabel (mug, laptop, steel disc, candlestick); "Get 10% off your Vespera 46." (judul panel, bukan heading section); "Drop your email and your 10% code appears right here. Copy it and use it at checkout."; field "hello@vespera46.example"; tombol "Get my 10% code"; "Your code appears instantly. No spam."; tombol tutup × (tidak berfungsi di replika).
- Pill mengambang "Get 10% off" kiri bawah (tetap di semua tampilan).
- Footer: logo "Vespera 46"; "A steel disc that blocks the apps you choose."; field email "hello@vespera46.example" + tombol "Get 10% off"; "EN"; kolom "Explore" (How it works, Features, Shop, FAQ), "Product" (Vespera 46 for Mac, Download app, For teams, Vespera 46 vs Brick), "Company" (Our story, Affiliates, Student 20% off), "Contact" (Support, Email, Instagram, X — label tautan saja, tanpa alamat); "© 2026 Vespera 46. All rights reserved."; "Privacy"; "Shipping & Refund". Tidak ada alamat pos, telepon, atau email di footer.

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: halaman 404 identik — H1 "Page not found."; "The page you requested doesn't exist or has moved."; field "Search products"; tombol "Back to homepage"; header/footer seperti homepage + pill "Get 10% off"; tab title "Page not found · Vespera 46". Tidak ada konten pricing/about/contact/careers.
- /blog: H1 "The Vespera 46 journal."; "Fresh research, practical guides and stories about focus, attention and screen time — from the team behind Vespera 46."; field "Search articles"; artikel unggulan "How to turn off the iPhone's camera and stop the dopamine loop" (Focus, 8 min read — level heading tidak terverifikasi, dibangun sebagai teks biasa); kartu: "Phone addiction: the signs, and what helps", "How to stop doomscrolling when willpower fails", "How to stop using your phone before bed", "The steel disc: why focus works as an object". Tab title "Journal: focus, attention & screen time · Vespera 46".

## §5 Media dan animasi — ringkasan
- Video: 2 di listing (video app-features + video "Order your Vespera 46."); 6 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 36 `<img>`.
- Animasi terukur (terminal): 18 keyframes (bounce, dot-progress, fade-soft, float-soft, ic-spin, ic-spring, photo-swap, pill-pop, ping, qb-fade, qb-pop, review-in, scan-ripple, slide-in, stock-ping, stock-rise, tier-reveal, unit-pop); easing `--ease-norma: cubic-bezier(.22, 1, .36, 1)`; durasi terukur: float-soft 6s/7s infinite, scan-ripple .9s, stock-ping 2.2s infinite, fade-soft .6s, review-in .6s, slide-in .5s, unit-pop .55s, qb-fade .2s, qb-pop .32s, tier-reveal .32s, photo-swap .3s, pill-pop .3s, ic-spin .6s, ic-spring .4s, stock-rise .6s (delay .9s); kelas durasi duration-150/200/300/500/700; transisi default .15s; position:fixed 1× + position:sticky 1× di CSS (class utilitas); `prefers-reduced-motion: reduce` ADA di CSS; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan yang jelas di screenshot diam; nilai "day on a phone, in numbers" tercatat "0" dan tidak terlihat berubah.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "suisse" (sans); fallback ui-sans-serif/system-ui; mono fallback ui-monospace.
- Warna: latar putih; banner hitam; teks gelap.
- `prefers-reduced-motion: reduce` ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: bounce, dot-progress, fade-soft, float-soft, ic-spin, ic-spring, photo-swap, pill-pop, ping, qb-fade, qb-pop, review-in, scan-ripple, slide-in, stock-ping, stock-rise, tier-reveal, unit-pop (18 total).
- Durasi terukur: float-soft 6s/7s infinite; scan-ripple .9s; stock-ping 2.2s infinite; fade-soft .6s; review-in .6s; slide-in .5s; unit-pop .55s; qb-fade .2s; qb-pop .32s; tier-reveal .32s; photo-swap .3s; pill-pop .3s; ic-spin .6s; ic-spring .4s; stock-rise .6s (delay .9s). Easing: `--ease-norma: cubic-bezier(.22, 1, .36, 1)`.
- Transisi default: .15s; kelas duration-150/200/300/500/700.
- Loader: TIDAK ADA di HTML mentah.
- Gerakan: TIDAK ADA gerakan yang jelas teramati di browser.
- Pilihan replika (dicatat, bukan nilai situs): panel diskon dan pill mengambang ditampilkan statis (tidak ditutup); video dibangun sebagai panel berlabel.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | float-soft | 6 detik / 7 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 2 | scan-ripple | 0,9 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 3 | stock-ping | 2,2 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | fade-soft / review-in | 0,6 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 5 | slide-in / unit-pop | 0,5 detik / 0,55 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 6 | qb-fade / qb-pop / tier-reveal | 0,2 detik / 0,32 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | Kelas durasi duration-150 / 200 / 300 / 500 / 700 | 0,15 detik / 0,2 detik / 0,3 detik / 0,5 detik / 0,7 detik | tidak dinyatakan | Terverifikasi |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | 6 `<video>` di HTML mentah | 6 `<video>` di HTML mentah | 6 `<video>` di HTML mentah | Terverifikasi |
| 10 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.

## §9 Media
- Video: 6 di HTML mentah; 2 di listing (app-features + "Order your Vespera 46."). Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 36 `<img>`.

## §10 Testimoni
- Nama saja + panel "quote text not verified": laurens; Ritwik Pavan; Sunnie Kapar. Ketiganya "5 out of 5 stars", dua "Verified buyer"; keseluruhan "5.0 out of 5 stars, 32 ratings". Teks testimoni tidak dikutip.

## §11 Harga
- Banner: "Base $22 instead of $27". Tabel perbandingan (baris Price): Vespera 46 "$99, once"; Screen Time "Free"; focus apps "$4–$20/mo"; "The alternatives" "$69–$77". Kedua pernyataan harga ada di listing dan dibangun apa adanya tanpa direkonsiliasi (§12). Ditulis apa adanya dengan simbol "$".

## §12 Catatan dan perbedaan
- **Dua pernyataan harga tanpa rekonsiliasi:** banner "Base $22 instead of $27" dan tabel perbandingan Vespera 46 "$99, once" — keduanya ada di listing dan dibangun apa adanya; laporan tidak merekonsiliasi keduanya, begitu pula build ini.
- **Raw vs browser — video:** listing browser mencatat 2 video; HTML mentah mencatat 6 `<video>`. Build memakai 2 panel video berlabel (app-features + "Order your Vespera 46."); menunggu verifikasi Moy.
- **Video tidak bisa diputar:** satu video di listing dilaporkan "Unable to play media." dan disabled — dicatat di panel video app-features.
- **Panel diskon mem-blur halaman:** panel "Get 10% off your Vespera 46." muncul saat scroll pertama dan mem-blur halaman sampai footer; karena itu semua heading setelah H1 hanya listing-only di laporan. Panel dibangun sebagai panel (tidak ditutup).
- **Raw HTML (terminal):** homepage 282.093 byte; H1 ×1; H2 ×12; H3 ×21; 6 tag `<video>`; 0 `<iframe>`; 36 `<img>`; CSS 1 file Next.js (108.847 karakter); TIDAK ADA elemen loader di HTML mentah.
- **Tab title:** homepage "Vespera 46: Block distracting apps by scanning a steel disc"; 4 halaman 404 "Page not found · Vespera 46"; /blog "Journal: focus, attention & screen time · Vespera 46".
- **§8A counts:** V=10, B=0, X=0. Filled: 17/20.
