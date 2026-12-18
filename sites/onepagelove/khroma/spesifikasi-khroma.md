# Spesifikasi — Halcyon Co 738 (batch 221, #1103)

Situs: https://halcyonco738.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header (wordmark "Halcyon Co 738" saja, tanpa nav); hero H1 "Design with colors you love." + H4 "Halcyon Co 738 uses AI to learn which colors you like and creates limitless palettes for you to discover, search, and save." + tombol "Generate" (2×: hero + CTA) + hero image "Unicorn Studio Scene" (panel berlabel); fitur 4 (H3 "A personalized algorithm", "Creates infinite combos", "Which you can search", "And save to your collection" — paragraf diringkas); tengah H2 "@halcyonco738" + H4 "Check out the Halcyon Co 738 instagram for inspiration curated by and featuring the work of Lucie Bajgart." + H2 "Make colors work for you."; CTA H4 "You're just a few minutes away from an endless color combination generator designed by you." + tombol "Generate"; footer "© 2026", "Halcyon Co 738", "Made with ☕ by" + link "George Hastings".
- /pricing, /about, /blog, /contact, /careers: semuanya 404 Vercel identik (H1 "This page doesn't exist" + "It may have been moved, removed, or never existed." + "404 NOT_FOUND" + link "VIEW DOCUMENTATION" + tombol "COPY DEBUG PROMPT"); ID permintaan per halaman (iad1::…) adalah browser-internal dan TIDAK dibangun.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + fitur + tengah + CTA + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel identik (H1 "This page doesn't exist").
- `style.css`, `script.js` — gaya (keyframes loadin/fadein/shimmy/whip-out, nilai terukur) + tombol copy.

## §3 Homepage
- Header: wordmark "Halcyon Co 738" saja; tidak ada nav, search box, atau kontrol sign-in di atas.
- Hero: H1 "Design with colors you love." ("colors you love." italic); H4 "Halcyon Co 738 uses AI to learn which colors you like and creates limitless palettes for you to discover, search, and save."; tombol "Generate" (biru); hero image "Unicorn Studio Scene" (panel berlabel).
- Fitur: H3 "A personalized algorithm" + ringkasan (AI mempelajari warna yang disukai pengguna, membuat palet tanpa batas); H3 "Creates infinite combos" + ringkasan (palet yang sama menghasilkan kombinasi baru tanpa henti); H3 "Which you can search" + ringkasan (cari palet berdasarkan warna, nama, atau hex); H3 "And save to your collection" + ringkasan (simpan warna/palet ke koleksi untuk referensi nanti).
- Tengah: H2 "@halcyonco738"; H4 "Check out the Halcyon Co 738 instagram for inspiration curated by and featuring the work of Lucie Bajgart."; H2 "Make colors work for you.".
- CTA: H4 "You're just a few minutes away from an endless color combination generator designed by you."; tombol "Generate".
- Footer: "© 2026"; "Halcyon Co 738"; "Made with ☕ by" + link "George Hastings".

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 Vercel identik — H1 "This page doesn't exist"; "It may have been moved, removed, or never existed."; "404 NOT_FOUND"; link "VIEW DOCUMENTATION"; tombol "COPY DEBUG PROMPT"; TANPA ID permintaan (browser-internal).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 2 `<img>`; listing browser: 2 gambar.
- Animasi terukur (terminal): keyframes (4) — fadein 0.3s ease delay 1s (SVG); loadin 0.75s cubic-bezier(0.74, 0.24, 0.21, 0.77) (H1 spans, subhead, button group); shimmy 8s ease infinite (gradient :before); whip-out 1s cubic-bezier(1, 0, 0, 1) delay 0.8s (.wrapper:after). TIDAK ADA aturan transition di CSS. TIDAK ADA loader di HTML mentah.
- Diskrepansi image-check browser (sebagian gambar dilaporkan unavailable padahal terlihat) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Graphik" (sans); "Instrument Serif" (serif, subheading/CTA).
- Warna: latar hitam; teks terang; tombol "Generate" biru.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes (4): fadein (0.3s ease, delay 1s, SVG); loadin (0.75s cubic-bezier(0.74, 0.24, 0.21, 0.77), H1 spans/subhead/button group); shimmy (8s ease infinite, gradient :before); whip-out (1s cubic-bezier(1, 0, 0, 1), delay 0.8s, .wrapper:after).
- Transisi: TIDAK ADA aturan transition di CSS.
- Loader: TIDAK ADA di HTML mentah.
- Pilihan replika (dicatat, bukan nilai situs): keyframes loadin/fadein/shimmy/whip-out dipakai ulang di style.css dengan nilai terukur yang sama; tidak ada durasi karangan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | loadin (H1 spans, subhead, button group) | 0,75 detik | cubic-bezier(0.74, 0.24, 0.21, 0.77) | Terverifikasi |
| 2 | fadein (SVG) | 0,3 detik | ease | Terverifikasi |
| 3 | shimmy (gradient :before) | 8 detik | ease | Terverifikasi |
| 4 | whip-out (.wrapper:after) | 1 detik | cubic-bezier(1, 0, 0, 1) | Terverifikasi |
| 5 | Tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | tidak ada aturan transition di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 2 `<img>`.

## §10 Testimoni
- Tidak ada testimoni. Tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di situs.

## §12 Catatan dan perbedaan
- **Raw heading sama dengan browser:** H1 ×1, H2 ×2, H3 ×4, H4 ×3 (10 heading) — cocok dengan listing browser.
- **ID permintaan Vercel tidak dibangun:** ID per halaman (iad1::…) adalah browser-internal — dicatat di sini saja.
- **Ejaan di halaman:** paragraf fitur kedua mengeja "accross" — paragraf diringkas di build, ejaan tidak direproduksi.
- **Diskrepansi image-check:** sebagian gambar dilaporkan unavailable padahal terlihat — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×2; H3 ×4; H4 ×3; 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; CSS eksternal 1 file (10.066 karakter); homepage 6.712 byte.
- **Tab title:** homepage "Halcyon Co 738 - AI Color Tool for Designers | Discover and Save Color Palettes"; 5 sub-halaman "404: NOT_FOUND".
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
- **Perbaikan Agot (verifikasi):** draft pertama koordinator membangun nav ("Try It Now", "Save Color" / "Save Palette", "Log In", "Sign Up"), tombol "TRY IT NOW" / "SIGN UP", strip palet, blok gradien, dan teks alt "Create a palette by selecting 50 colors you like." — semuanya TIDAK ada di laporan observasi (laporan: tidak ada nav/sign-in di atas; satu-satunya CTA adalah "Generate" 2×; latar homepage hitam). Agot menghapus semua konten karangan itu dari index.html + style.css + spesifikasi + prompt-final, membangun tombol "Generate" (2×), membalik skema warna ke latar hitam + teks terang sesuai observasi, memperbaiki urutan tengah (@halcyonco738 → H4 Instagram → "Make colors work for you."), dan memperbaiki tab title homepage + 5 sub-halaman ke nilai laporan. 0 jejak konten karangan tersisa (grep).
