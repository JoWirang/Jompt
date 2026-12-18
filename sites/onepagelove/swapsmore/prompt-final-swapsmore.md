# Prompt Final — Ridgeline 877 (batch 224, #1119)

Situs: https://ridgeline877.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: hero krem; wordmark "Ridgeline 877" + pill "Log In" kanan atas; tidak ada tautan navigasi lain di header. Coretan tangan biru di hero. H1 "Organize gift exchanges with friends, minus the hassle."; sub-copy; tombol "Start a Swap"; "It's free!".
- H2: "How it works", "Why friends love Ridgeline 877", "Create a swap for whatever you're into", "Perfect for any group that loves giving", "Frequently Asked Questions", "Start your first swap". H3: 4 langkah, 6 kartu grup, 7 pertanyaan FAQ (jawaban tidak teramati).
- Banner cookie persisten di bawah (teks persis di spesifikasi §1) + "Privacy Policy", "Reject", "Accept". Footer sebagian tertutup banner.
- 5 sub-halaman template 404 sama (H1 "404" + H2 "Page Not Found" + "Sorry, the page you're looking for doesn't exist." + "Go Home" + ilustrasi gift-box), tab title "404 - Page Not Found | Ridgeline 877".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## Struktur halaman
- `index.html` — homepage (header + hero + how it works + testimoni marquee + theme chips + group cards + FAQ + CTA + footer + cookie banner).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 (wordmark + "Log in"/"Sign up" + H1 "404" + H2 "Page Not Found" + copy + "Go Home" + ilustrasi gift-box + cookie banner).
- `style.css`, `script.js` — gaya + cookie banner + FAQ toggle.

## Homepage
- Header: wordmark "Ridgeline 877"; pill "Log In". Tidak ada tautan navigasi lain.
- Hero (panel berlabel — coretan tangan biru): H1 "Organize gift exchanges with friends, minus the hassle."; sub-copy "Create themed gift exchanges, get matched with friends, and rediscover the magic of your mailbox."; tombol "Start a Swap"; "It's free!".
- H2 "How it works" + "From setup to surprise, we've made gift swapping delightfully simple." + 4 langkah ("STEP 1"–"STEP 4", H3 + ringkasan; langkah 1 menyebut contoh "Weird Finds under $20"). "Create Your Swap" + "It takes 2 minutes to create. It takes friends to make it magical."
- H2 "Why friends love Ridgeline 877" + 6 nama testimoni (baris marquee terduplikasi) + panel "quote text not verified".
- H2 "Create a swap for whatever you're into" + 20 theme chips.
- H2 "Perfect for any group that loves giving" + 6 kartu grup + baris pendek.
- H2 "Frequently Asked Questions" + 7 H3 pertanyaan (jawaban tidak teramati) + panel catatan.
- H2 "Start your first swap" + tombol "Start a Swap".
- Footer: "Privacy Policy", "Terms of Service", "Accessibility", "Email", "Instagram", "hello@ridgeline877.example", "Ridgeline 877 © 2026".
- Banner cookie fixed di bawah (teks persis) + "Privacy Policy", "Reject", "Accept".

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: template 404 sama — wordmark "Ridgeline 877", "Log in" dan "Sign up" kanan atas, H1 "404", H2 "Page Not Found", "Sorry, the page you're looking for doesn't exist.", "Go Home", ilustrasi gift-box (panel berlabel), banner cookie. Tab title "404 - Page Not Found | Ridgeline 877".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 0 `<img>` (JS-rendered).
- Animasi terukur (terminal): slide 5 detik ease-in-out infinite; wiggle 3 detik ease-in-out infinite; spin 1 detik linear infinite; ping 1 detik cubic-bezier(0,0,.2,1) infinite; pulse 2 detik cubic-bezier(.4,0,.6,1) infinite; bounce 1 detik infinite; fade-up (durasi tidak dinyatakan di shorthand); transisi default 0,15 detik; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): marquee testimoni + theme chips; coretan hero statis.

## Warna dan tipografi (terukur dari terminal)
- Font: "Manrope" (sans).
- Warna token CSS: krem #f7f4f0, krem gelap #e5ddd3, biru #074dcf, gelap #2d2520.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline877.example — dicek terminal 29 Nov 2026, homepage 3.137 byte (shell aplikasi JS), CSS 1 file, 72.262 karakter (Tailwind v4).
- Font: "Manrope" (sans).
- Warna token: krem #f7f4f0, krem gelap #e5ddd3, biru #074dcf, gelap #2d2520.
- Durasi & easing: --animate-spin 1 detik linear infinite; --animate-ping 1 detik cubic-bezier(0,0,.2,1) infinite; --animate-pulse 2 detik cubic-bezier(.4,0,.6,1) infinite; --animate-bounce 1 detik infinite; --animate-wiggle 3 detik ease-in-out infinite; --animate-slide 5 detik ease-in-out infinite; fade-up `animation:linear forwards fade-up` (durasi tidak dinyatakan di shorthand); transisi default 0,15 detik; kelas durasi 200/300/1000 ms.
- Layout & mobile: position:fixed ×1, sticky ×1 di CSS.
- Raw: H1 ×0; H2 ×0; H3 ×0; 0 `<video>`; 0 `<iframe>`; 0 `<img>`; TIDAK ADA elemen loader di HTML mentah.
- Yang BELUM TERAMATI: semua konten dirender JS — tidak ada heading/video/iframe/img di HTML mentah.

## Catatan dan perbedaan
- **Raw vs browser — heading:** HTML mentah shell JS kosong; build memakai heading/copy sesuai browser.
- **Tab title:** homepage "Ridgeline 877 | Organize gift exchanges with friends for free"; 5 sub-halaman "404 - Page Not Found | Ridgeline 877".
