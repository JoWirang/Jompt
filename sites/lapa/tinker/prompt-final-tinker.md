# PROMPT FINAL — Clearway 260 (#734, Lapa, batch 147)

Replika 1:1 situs Clearway 260 (https://clearway260.example) — homepage + 5 sub-halaman (semuanya 404 dengan template yang sama). Tulis SEMUA copy dari spesifikasi `spesifikasi-tinker.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: sticky; saat scroll tampil sebagai centred white pill. Logo wordmark "Clearway 260" + starburst, link "Clearway 260 home". TIDAK ADA nav link. Tombol "Get the app" (pill lime/kuning-hijau). Link "Skip to content" ada di struktur.
- Hero: H1 sr-only "Follow your spark". Teks hero: "Everyone can play with AI on Clearway 260. All the tools to get creative. Yours for free." Tombol: "Download on the App Store" dan "Get it on Google Play" (store badges). Panel gambar: phone mock-up besar di latar abu-abu muda dengan floating pill labels (Product Generator, AI Photoshoot, Logo Studio, Sticker Studio).
- "Tools or toys? Both.": "A whole studio in your pocket. Explore the tools" + "Free for everyone. No card required. Just download Clearway 260 and start creating." 14 tool card sesuai spesifikasi §5 (nama + teks pendek persis).
- "Clearway 260 in the wild": "Our community takes an idea and makes it real. Scroll to see how far it can go." 4 kartu kreator: "Dana K." — "Dana K. and her new collection of shoes with a twist"; "Lena Jiao" dan "Olive B." (kreator di kolase); "Clearway 260 Product Generator" — "Made with Clearway 260 Product Generator". Panel video berlabel "Unable to play media." (BUKAN video).
- "Play to learn": "Get the most out of your ideas with tips and tricks from our team." Panel merah koral full-width dengan tombol "Play video" (BUKAN video).
- "Frequently asked questions": "Everything you need to know about Clearway 260". 6 pertanyaan: "What is Clearway 260?", "Is Clearway 260 free?", "What devices does Clearway 260 work on?", "Can I use Clearway 260 for my business?", "How does Clearway 260 work?", "Does Clearway 260 work offline?" Hanya jawaban "Is Clearway 260 free?" yang dibangun (ringkasan sesuai spesifikasi §5); jawaban lain: "Answer not recorded during observation."
- "Start tinkering": "See where it takes you." + tombol "Get the app" + panel QR-code + wordmark "Clearway 260" besar samar.
- Footer: "© 2026 Clearway 260", "Terms of Service", "Privacy Policy", "by Shopify", "Region Navigation. Current: USA | English".
- TIDAK ADA cookie dialog. TIDAK ADA loader. TIDAK ADA harga.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html — SEMUA template 404 yang sama: judul tab "Page not found — Clearway 260", teks besar "oops!", "Page not found", "Error404", link "Back to home", TIDAK ADA H1, H2 "Start tinkering" + "See where it takes you." + tombol "Get the app". Header dan footer sama seperti homepage.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Elemen video "Clearway 260 in the wild" dan tombol "Play video" TIDAK dibangun sebagai video.
- JANGAN mengarang jawaban FAQ — hanya jawaban "Is Clearway 260 free?" yang dibangun (ringkasan).
- JANGAN mengarang caption kreator selain yang tercatat di spesifikasi §5.
- TIDAK ADA harga di situs ini.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero (pinned / fade-in setelah reload) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (pill saat scroll) | transition .3s ease ada di CSS | ease | terverifikasi |
| 3 | Marquee | animation marquee-ltr/rtl 60s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Floating (elemen mengambang) | animation floating 4s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 5 | Video "Clearway 260 in the wild" | 1 <video> di HTML mentah (playsinline preload none muted loop); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 6 | Cookie dialog | tidak ada elemen cookie dialog di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Loader | "hasLoader": true 7× di HTML mentah hanya sebagai flag JSON (tidak ada elemen loader) | tidak tercatat | tidak terverifikasi |
| 8 | Hover tombol/link | transition-duration .3s 8×, .2s 6×, .5s 4×, .15s 3× ada di CSS | ease | terverifikasi |
| 9 | Transisi grid/height | transition grid-template-rows .3s ease-out, height .4s cubic-bezier(.4,0,.2,1) ada di CSS | ease-out | terverifikasi |
| 10 | FAQ accordion | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway260.example — dicek terminal 28 Nov 2026, homepage 192.351 byte, CSS 2 file (291 + 287.158 karakter) + inline style blocks, total 287.451 karakter (Shopify).
- Font: "Shopify-Inter" (Helvetica, Arial, sans-serif).
- Warna token: #f4f4f5 (19×, latar), #d4d4d8, #a1a1aa, #71717a, #fafafa, #3f3f46, #e4e4e7, #18181b, #02090a, #008060 (hijau Shopify).
- H1 di HTML mentah: 1 <h1>, class sr-only "Follow your spark" (visually hidden; teks hero yang terlihat adalah gambar).
- Durasi & easing: duration classes 150/200/300/500; transition grid-template-rows .3s ease-out; height .4s cubic-bezier(.4,0,.2,1), opacity .4s; opacity .12s, transform .3s cubic-bezier(.66,0,.34,1); transition-duration .3s 8×, .2s 6×, .5s 4×, .15s 3×. Animasi: floating 4s ease-in-out infinite (juga 4s ease-in-out 2s infinite); marquee-ltr/rtl 60s linear infinite. Easing tersering: ease 52×, ease-out 38×, ease-in 32×, ease-in-out 6×. Keyframes: floating, marquee-ltr, marquee-rtl.
- Breakpoint: 900px (20×), 1200px (19×), 640px (9×), 1600px, 768px, 340px. Radius tersering: .5rem. Ukuran teks tersering: 1.6rem, 1.4rem, 1.2rem, 1rem, 2rem, 2.4rem, 3rem, 4rem. prefers-reduced-motion: 17 aturan. Container: max-w-[1260px]. Grid: 1 kolom / md:2 / md:8.
- 1 <video> di HTML mentah (playsinline preload none muted loop). "Loader" 7× di HTML mentah hanya sebagai flag JSON "hasLoader": true (tidak ada elemen loader). "Cookie" 0× di HTML mentah.
- Meta description: tidak tercatat (tidak ditemukan di HTML mentah).
- Folder /tmp/tinker-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
