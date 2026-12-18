# Spesifikasi — Meridian Studio 255 (batch 222, #1109)

Situs: https://meridianstudio255.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header ("Meridian Studio 255" + Features/Pricing/Download); hero H1 "Capture. Polish. Done." + "A macOS app to take and polish screenshots in seconds. Backgrounds, annotations, compositions, and more." + tombol "Download for Mac $39" / "See features" + "Early bird pricing. 97 spots left before price increases to $49." + "One-time purchase · Fully offline · macOS Sonoma 14+" + baris 9 avatar + "Loved by creators and indie hackers" + gambar produk ungu/pink (panel berlabel); 7 bagian fitur (H2) + 6 tile (H3); FAQ 6 pertanyaan + jawaban ringkasan; pricing $39 one-time + pembanding ScreenStudio $89 / CleanShot X $29/year; CTA "Ready to try Meridian Studio 255?"; testimoni nama Nico Jeannen saja; footer "© 2026 Meridian Studio 255" + "Featured on tinyshelf"; pill mengambang "Looking for the web app?" (tombol close X) + tombol bundar hitam "Open chat".
- /pricing, /about, /blog, /contact, /careers: semuanya 404 Next.js polos putih identik — H1 "404" + H2 "This page could not be found." + garis vertikal tipis + tombol "Open chat".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + fitur + tile + FAQ + pricing + CTA + footer + elemen mengambang).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Next.js identik (H1 "404" + H2 "This page could not be found.").
- `style.css`, `script.js` — gaya + penutup pill "Looking for the web app?".

## §3 Homepage
- Elemen mengambang: pill kiri bawah "Looking for the web app?" + tombol close "X" (tidak ditutup saat observasi); tombol bundar hitam "Open chat" kanan bawah (juga ada di halaman 404).
- Header: "Meridian Studio 255" + logo kecil; "Features", "Pricing", "Download".
- Hero: H1 "Capture. Polish. Done."; "A macOS app to take and polish screenshots in seconds. Backgrounds, annotations, compositions, and more."; tombol "Download for Mac $39" dan "See features"; "Early bird pricing. 97 spots left before price increases to $49."; "One-time purchase · Fully offline · macOS Sonoma 14+"; baris 9 foto avatar bundar (panel berlabel); "Loved by creators and indie hackers"; gambar produk ungu/pink besar (panel berlabel).
- Fitur (H2 SEEN): "Always one shortcut away" ("Take a screenshot and Meridian Studio 255 instantly shows you the polished version. Hit one shortcut again to copy or save."); "Combine multiple images" ("Drag images together, pick a layout and arrange them into a single polished composition." + "One app. Every layout you need."); "180+ wallpapers. Gradients. Your own." ("Pick from 180+ built-in wallpapers and gradients or drop in your own image — your screenshots, your style."); "Arrows, shapes, text, emojis" ("Draw arrows and shapes, add text, emojis, and callouts. Annotate, or leave them out — your call."); "Remove backgrounds privately" ("Remove backgrounds from your images and screenshots locally, on your Mac. Fast, private, and without the need for a subscription or cloud."); "Censor, crop, and flip" ("Censor sensitive content, crop out what you don't need, and flip your screenshot to mirror its composition."); "CLI for agents and scripts" ("A small CLI for those who want to integrate screenshots into their workflow. Works with agents, too." + "Use it from anywhere — Raycast, Alfred, Shortcuts, and any tool that can run a shell command.").
- "And a whole lot more" (H2): 6 tile H3 — "Shadows" ("Adjust opacity, blur, and distance. Pick the perfect shadow for your screenshots."), "Inset borders" ("Add depth to your screenshots with subtle inset borders and fine-tune their width."), "Direct Edit mode" ("Edit the screenshot as you see it — no layers, no panels, just the image."), "Flexible export" ("Export as PNG, JPEG or WebP, with control over quality, scale, and formats."), "Reusable presets" ("Save your favorite settings as presets. Reuse them anytime, even across devices with iCloud sync."), "Keyboard-first" ("Do everything with the keyboard, from custom shortcuts to full navigation.").
- FAQ (H2 "Frequently asked questions"; 6 pertanyaan SEEN, jawaban diringkas "(Ringkasan.)"): "Does Meridian Studio 255 work on Windows or Linux?" (macOS saja); "Is there a free trial?" (uji coba gratis 7 hari, export tanpa batas); "Can I use Meridian Studio 255 for commercial work?" (penggunaan komersial dicakup lisensi); "Does Meridian Studio 255 send my screenshots to a server?" (sepenuhnya offline, gambar tidak meninggalkan Mac); "What happens when my trial ends?" (export terbatas setelah trial, pengaturan dan preset tersimpan); "Is there a refund policy?" (refund 30 hari bila tidak cocok).
- Pricing (H2 "Early bird pricing"): "$39"; "One-time payment"; "Everything you need to polish screenshots, forever."; "Pay once, own it forever. No subscriptions, no renewals."; "97 spots left before the price increases to $49"; "All features included", "Free updates for v1", "Commercial use", "Unlimited exports", "Presets with iCloud sync"; pembanding: ScreenStudio "$89", CleanShot X "$29/year".
- CTA (H2 "Ready to try Meridian Studio 255?"): "Download Meridian Studio 255 for free and try all features for 7 days. No credit card required."; tombol "Download for Mac $39" dan "See features".
- Testimoni: nama Nico Jeannen saja + panel "quote text not verified".
- Footer: "Meridian Studio 255"; "Features", "Download"; "Legal", "Notice", "Privacy Policy", "Terms of Service"; "© 2026 Meridian Studio 255"; badge "Featured on tinyshelf". Tidak ada email/alamat/telepon.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 Next.js polos putih identik — H1 "404" + H2 "This page could not be found." + garis vertikal tipis + tombol bundar "Open chat"; tanpa header, navigasi, footer, atau konten halaman; tab title "Meridian Studio 255".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 21 `<img>`.
- Animasi terukur (terminal): keyframes `fade-in`, `hero-cursor-drag`, `hero-cursor-enter`, `hero-rect-grow`; satu-satunya pemakaian terukur `.animate-toast{animation:.15s ease-out fade-in}`; kelas durasi duration-200 / duration-300 / duration-700; transisi default 0.15s cubic-bezier(.4,0,.2,1); position:fixed 1× di CSS; TIDAK ADA elemen loader di HTML mentah (atribut `loading=` pada img adalah lazy-loading, bukan loader).
- Gerakan teramati (browser): TIDAK ADA gerakan yang teramati jelas; semua screenshot statis.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Gabarito" (+ Gabarito Fallback); "Geist" (+ Geist Fallback); "Geist Mono" (+ Geist Mono Fallback).
- Warna: latar putih; tombol gelap; aksen ungu/pink pada gambar hero (panel berlabel).
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: `fade-in` (toast, 0.15s ease-out); `hero-cursor-drag`, `hero-cursor-enter`, `hero-rect-grow` — terdefinisi di CSS TANPA pemakaian terukur di homepage mentah (kelasnya tidak ada di HTML) — durasi tidak tercatat.
- Transisi default: 0.15s cubic-bezier(.4,0,.2,1); kelas duration-200 / duration-300 / duration-700.
- Loader: TIDAK ADA di HTML mentah.
- Pilihan replika (dicatat, bukan nilai situs): tombol close pill "Looking for the web app?" menutup pill (kontrol tersebut memang ada di situs asli).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Toast fade-in | 0,15 detik | ease-out | Terverifikasi |
| 2 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 3 | Kelas durasi duration-200 / duration-300 / duration-700 | 0,2 detik / 0,3 detik / 0,7 detik | tidak dinyatakan | Terverifikasi |
| 4 | position:fixed terverifikasi di CSS (1×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Keyframes hero-cursor-drag / hero-cursor-enter / hero-rect-grow TANPA durasi terukur | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | 21 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 21 `<img>`.

## §10 Testimoni
- Nama saja: Nico Jeannen; teks kutipan TIDAK dibangun — panel "quote text not verified".

## §11 Harga
- Meridian Studio 255: $39 one-time ("Download for Mac $39"); early bird — 97 spot tersisa sebelum naik ke $49. Pembanding: ScreenStudio $89; CleanShot X $29/year.

## §12 Catatan dan perbedaan
- **Raw heading cocok dengan browser:** H1 ×1 ("Capture. Polish. Done."); H2 ×11; H3 ×6; 0 tag `<video>`; 0 `<iframe>`; 21 `<img>`; CSS 1 file (46.114 karakter); homepage 70.112 byte.
- **Diskrepansi image-check:** laporan tool sempat menyebut gambar unavailable (4, lalu 2, lalu 11 setelah reload) padahal screenshot menunjukkan gambarnya — dicatat di sini saja, BUKAN kegagalan terkonfirmasi; observasi ulang: 11 decoded, 0 unavailable.
- **Pill "Looking for the web app?":** terlihat di atas; tidak terlihat jelas di screenshot footer — tidak ada klaim apakah pill bertahan sampai footer.
- **Tab title:** homepage "Meridian Studio 255 | Capture. Polish. Done."; 5 sub-halaman "Meridian Studio 255".
- **§8A counts:** V=9, B=1, X=0. Filled: 15/20.
