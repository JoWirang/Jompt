# Spesifikasi — Cinder Works 14 (batch 222, #1107)

Situs: https://cinderworks14.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero ungu; nav pill putih (wordmark merah "Cinder Works 14" + "How it works" / "Why Cinder Works 14" / "Pricing" / "Testimonials" + tombol hitam "Hire Cinder Works 14 Today"); H1 "The way you make ads is about to change forever" + kursor typewriter "_" + "Scroll down ↓" + ilustrasi komputer retro (panel berlabel); bagian pembuka (membuat iklan mudah, tahu iklan apa yang dibuat itu sulit); Step 1 - Research / Step 2 - Chat / Step 3 - Grow; "Cinder Works 14 works in the background and comes to you with ideas"; "There's a smarter way"; "What makes Cinder Works 14 different?"; "Built by people who actually make ads"; paket Starter $299/mo / Growth $499/mo / Scale $699/mo (listing-only); "Agency or Enterprise?"; testimoni (nama saja); "Ready to make better ads?"; footer newsletter + "© 2026 Cinder Works 14, All rights reserved" + "Site by Ashwin".
- /pricing, /about, /blog, /contact: semuanya Framer 404 identik — H1 "Page not found" + "This page doesn’t exist or has moved." + "Back to home".
- /careers: BENERAN — latar krem, nav sama, H1 "Join Cinder Works 14!" + ringkasan + H3 "Apply to join us" + "We're lookin for exceptional engineers to work with us" (sic) + H2 "The opportunity".
- Video: 0 di listing; 3 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (nav pill + hero ungu + pembuka + 3 langkah + background + pembeda + paket + testimoni + CTA + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html` — halaman 404 Framer identik (H1 "Page not found").
- `careers.html` — halaman careers (H1 "Join Cinder Works 14!").
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## §3 Homepage
- Nav pill putih: wordmark merah "Cinder Works 14"; "How it works", "Why Cinder Works 14", "Pricing", "Testimonials"; tombol hitam "Hire Cinder Works 14 Today".
- Hero ungu: H1 "The way you make ads is about to change forever" + kursor "_" (bukan bagian teks heading — animasi blink 1s step-end infinite, terukur inline di HTML mentah); "Scroll down ↓"; ilustrasi komputer retro (panel berlabel).
- Pembuka: H2 "Making ads is easy."; H2 "Knowing what ads" + H2 "to make is hard." (dua elemen H2); ringkasan (membuat iklan mudah, tahu iklan apa yang dibuat sulit, ide bagus dari mempelajari kompetitor — creative strategy — memakan waktu lama); "Good ideas don't appear out of thin air."; "They come from"; "studying competitors"; "That's called creative strategy."; "And it takes forever."; H2 "Let me show you how".
- Langkah: H2 "Step 1 - Research" + ringkasan (riset sosial/komunitas/kompetitor/ulasan/performa iklan, diorganisasi di satu tempat) + "First, Cinder Works 14 does the research." + "TikTok." / "Reddit." / "Competitors." / "Reviews." / "Your ad performance." + "All watched." / "All organized." / "All in one place."; H2 "Step 2 - Chat" + ringkasan (tanya Cinder Works 14, jawaban berbasis framework strategist top) + "Ask questions." / "Get expert answers."; H2 "Step 3 - Grow" + ringkasan (creative pemenang: hooks, scripts, angles, briefs; dari riset, sesuai brand, siap produksi) + "Get winning creative to grow your business." + "Hooks." / "Scripts." / "Angles." / "Briefs." + "Built from your research." / "Tailored to your brand." / "Ready to shoot.".
- Background: H2 "Cinder Works 14 works in the background and comes to you with ideas" + ringkasan (cara lama vs cara baru; riset sepanjang waktu dari TikTok, komentar iklan, TikTok organik, pustaka iklan kompetitor, Reddit, ulasan pelanggan); "The old way" / "The new way"; "TikTok Trends" / "Ad comments" / "Organic TikTok" / "Competitor ad libraries" / "Customer reviews"; H2 "There's a smarter way"; teks "Cinder Works 14 tells you what ads to make" (SEEN di screenshot, TIDAK ADA di listing — dibangun sebagai teks biasa, BUKAN heading).
- Pembeda: H2 "What makes" + H2 "Cinder Works 14 different?" (satu heading dua baris); H2 "Built by people who actually make ads" (tercatat 2× di listing — dibangun 1×) + ringkasan (tim berpengalaman periklanan); "Years of pattern recognition." / "Thousands of ads analyzed." / "Hundreds of context docs." / "Intuition you can't teach." / "Now you have it too.".
- Paket: H2 "Plans built for" + H2 "brands and agencies."; "Every plan includes the full Cinder Works 14 experience. Pick the tier that matches your ad spend."; H2 "What's Included" + 10 item (Unlimited team members; Full Meta ad account analysis; Upload and chat with all your reviews and ad comments; Track any ad account (competitors, inspo brands, etc.); Surface TikTok trends in your niche; Creative research on autopilot; Brand profile + personas built for you; Performance dashboard + custom reports; Idea bank to save your best concepts; Dedicated Slack channel); Starter $299/mo (H3 "For brands spending up to $100K/mo on Meta ads", "Get Starter"), Growth $499/mo (H3 "For brands spending up to $500K/mo on Meta ads", "Get Growth"), Scale $699/mo (H3 "For brands spending up to $2M/mo on Meta ads", "Get Scale") — semua harga/tier listing-only; H2 "Agency or Enterprise?"; "Let's talk through pricing that fits your needs."; "Book a Discovery Call".
- Testimoni: H2 "Don't take our" + H2 "word for it."; "The best brands and agencies" / "already use Cinder Works 14." / "Here's what they say."; NAMA SAJA (SEEN: Noah Fichtner, Dick Johnson, Anna Schodield, Lisa Dyble; listing-only: Kat Spargalo, Chip Neff, Gabe Hutcheon, Ross Goodhart, Matt Epstein, Devin Wells, Kristin Gritt, Katie Goulet, Alex Afterman, Nathan May, Sanmarie, Caleb T, Rich Muskett, Kristi, Maggie, Adrienne Dyer, Alex, Brennan Zielinski, Tyler Johnson, Ovadia Labaton, Diana Kefover, Alex Greifeld, Katherine Wistner) + panel "quote text not verified".
- CTA: H2 "Ready to make" + H2 "better ads?" (band hijau).
- Footer (hitam): H3 "Join our newsletter."; "Enter your mail"; "Subscribe"; "Home", "How it works", "Cinder Works 14 MCP", "Why Cinder Works 14", "Pricing", "Testimonials", "Connect", "Linkedin", "X (Twitter)"; "© 2026 Cinder Works 14, All rights reserved"; "Site by Ashwin"; "Terms of Service", "Privacy Policy", "Data Deletion Request"; wordmark merah besar "Cinder Works 14".
- Tidak ada email/alamat/telepon. Scroll lambat tidak rata (44 PageDown, tampilan berulang). Gambar "Sequence" 4× di listing (animasi scroll, durasi tidak tercatat).

## §4 Sub-halaman
- /pricing, /about, /blog, /contact: Framer 404 identik — H1 "Page not found"; "This page doesn’t exist or has moved."; "Back to home"; halaman putih kosong + tanda Framer kecil; tab title "Page Not Found | Framer".
- /careers: latar krem, nav sama; H1 "Join Cinder Works 14!"; ringkasan (otak pemasaran untuk setiap bisnis, diluncurkan Februari dan viral, memberi saran untuk lebih dari $1 miliar belanja iklan tahunan di ratusan brand); H3 "Apply to join us"; "We're lookin for exceptional engineers to work with us" (ejaan apa adanya); H2 "The opportunity"; di bawah tampilan atas (listing-only): H2 "The work", H2 "Our Team", H2 "You!", H3 "Join our newsletter.".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 3 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 59 `<img>`.
- Animasi terukur (terminal): keyframes `blink` (opacity 1 pada 0–49%, 0 pada 50–100%); kursor typewriter inline `animation:blink 1s step-end infinite`; transisi `all .2s cubic-bezier(.16,1,.3,1)`; transisi `color .15s`; position:sticky 11× + position:fixed 1× di CSS; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): perubahan tampilan antar screenshot hanya karena scroll; 4 gambar berlabel "Sequence" di listing.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: H1 "Source Serif Pro Regular" (serif), 114px inline di HTML mentah; body "Inter"; "Radio Canada" (variabel).
- Warna: hero ungu; wordmark merah; tombol hitam; band CTA hijau; footer hitam.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: `blink` (kursor typewriter).
- Kursor typewriter: 1 detik, step-end, infinite (inline di HTML mentah).
- Transisi: all 0,2 detik cubic-bezier(.16,1,.3,1); color 0,15 detik.
- Loader: TIDAK ADA di HTML mentah.
- Gambar "Sequence": animasi scroll, durasi tidak tercatat.
- Pilihan replika (dicatat, bukan nilai situs): kursor "_" di-render sebagai span dengan animasi blink CSS 1s step-end infinite sesuai nilai terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kursor typewriter blink | 1 detik | step-end | Terverifikasi |
| 2 | Transisi all | 0,2 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Transisi color | 0,15 detik | tidak dinyatakan | Terverifikasi |
| 4 | position:sticky terverifikasi di CSS (11×) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 3 `<video>` di HTML mentah | 3 `<video>` di HTML mentah | 3 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | Gambar "Sequence" (animasi scroll, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 59 `<img>` di HTML mentah | 59 `<img>` di HTML mentah | 59 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 15/20.

## §9 Media
- Video: 3 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 59 `<img>`.

## §10 Testimoni
- Nama saja (27 nama, §3); teks kutipan TIDAK dibangun — panel "quote text not verified".

## §11 Harga
- Paket layanan (listing-only): Starter $299/mo, Growth $499/mo, Scale $699/mo. Tidak ada produk toko.

## §12 Catatan dan perbedaan
- **Raw heading vs browser:** H1 ×2 di HTML mentah (satu tersembunyi + satu terlihat — teks sama "The way you make ads is about to change forever_"); H2 ×43; H3 ×10; 3 `<video>` mentah vs 0 listing; 59 `<img>` mentah.
- **Kursor typewriter:** "_" di akhir H1 adalah kursor animasi (blink 1s step-end infinite, terukur inline) — BUKAN bagian teks heading.
- **"Cinder Works 14 tells you what ads to make":** SEEN di screenshot, TIDAK ADA di listing — dibangun sebagai teks biasa, BUKAN heading.
- **"Built by people who actually make ads":** tercatat 2× di listing — dibangun 1×.
- **Varian homepage:** after-Home nav pill hanya "Cinder Works 14" + "Hire Cinder Works 14 Today" (tanpa ilustrasi komputer); reload TIDAK kembali ke atas — tetap di footer; build mengikuti first load.
- **Diskrepansi image-check:** gambar dilaporkan unavailable secara intermiten (wordmark header, gambar testimoni) padahal terlihat di screenshot lain — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×2 (teks sama); H2 ×43; H3 ×10; 3 tag `<video>`; 0 `<iframe>`; 59 `<img>`; CSS inline Framer 214.047 karakter + lenis.css 381 karakter; homepage 873.811 byte.
- **Tab title:** homepage + /careers "Cinder Works 14"; /pricing /about /blog /contact "Page Not Found | Framer".
- **§8A counts:** V=9, B=1, X=0. Filled: 15/20.
