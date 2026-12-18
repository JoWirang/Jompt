# SPESIFIKASI REPLIKA — Beacon Labs 50 (#761, Lapa, batch 153)

## 1. IDENTITAS
- Situs: Beacon Labs 50 — https://beaconlabs50.example
- Nomor: #761 (fase 2 Lapa)
- Folder: `lapa/Beacon Labs 50/`
- Judul tab homepage: "Beacon Labs 50: AI for Mental Wellbeing | 24/7 support for your mind"

## 2. RINGKASAN
Beacon Labs 50 adalah AI untuk kesehatan mental (24/7 support for the mind), dibuat oleh klinisi ternama. Homepage: hero dengan teks visual kiri "Your mind is always on." dan H1 kanan "Your support should be, too."; section "24/7 support for your mind" (4 poin); tim klinis (Ripal Shah, Tom Insel, Wendy Mendes, "Verified by Beacon Labs 50's Clinical Team"); perbandingan "From the past" / "To the future"; testimoni (6 nama); FAQ 5 pertanyaan; footer + disclaimer krisis. Cookie dialog muncul setelah reload. TIDAK ADA harga di mana pun. Empat sub-halaman 404 identik; /blog live ("The Beacon Labs 50 Journal").

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK): logo Beacon Labs 50 + link "Blog" / "How it works" tetap terlihat saat scroll. TIDAK ADA tombol/CTA di header.
- Halaman 404: header tetap ada; footer gelap tetap ada.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #ff9c31 (oranye, 10×), #face9f, #fbf3eb (krem), #fff8e0, #501d08 (cokelat gelap), #ffcb31, #fdbc59.
- Font (terminal): Figtree (body, --font-figtree) + Source Serif 4 (display). File woff2: 68d403cf9f2c68c5-s.p.012bmydply3go.woff2 (preload).
- Ukuran teks tersering (terminal): 1rem; heading memakai token --breakpoint--typography--size--heading--h1..h6. Radius tersering: 100rem / 999rem (pill), 1rem, 9999px, 50%. Breakpoint: max-width 479px / 767px / 991px; min-width 1296px. Container max-width 80rem.
- prefers-reduced-motion: 2 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: teks visual "Your mind is always on." (kiri); H1 "Your support should be, too." (kanan); paragraf deskriptif; tombol "Get the app" dan "How it works".
2. "24/7 support for your mind" — 4 poin.
3. Experts / clinical team — Ripal Shah, Tom Insel, Wendy Mendes.
4. "From the past" / "To the future" — perbandingan.
5. Testimonials — 6 nama (panel catatan, teks quote TIDAK dibangun).
6. FAQ — "Here are a few things you might be wondering." — 5 pertanyaan; tombol "Get the app" di bawahnya.
7. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun. /pricing 404.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1: "Your support should be, too." (level 1, dengan &lt;br&gt; setelah "support"). Teks kiri hero "Your mind is always on." adalah teks visual, BUKAN H1.
- H2 (persis): "24/7 support for your mind"; "From the past"; "To the future"; "Here are a few things you might be wondering."
- H3: 4 poin section ("You deserve better than waiting for the next appointment."; "You're not one-size-fits-all. Neither is Beacon Labs 50."; "Private by design"; "Real growth, over time").
- Tombol/link (teks persis): "Get the app"; "How it works"; "Blog".
- Paragraf panjang hanya diringkas di laporan — dibangun sebagai teks deskriptif mengikuti ringkasan itu, BUKAN sebagai kutipan.
- Testimoni: 6 nama — Sam G.; M.C.; Vatsal G. Thakkar; Tom Insel; Wendy Mendes; Ripal Shah. Teks quote TIDAK dibangun (panel "quote text not verified").
- Cookie dialog (teks persis, muncul setelah reload dan di sub-halaman, TIDAK ditutup): "We use cookies to optimize your browsing experience for the purpose of personalizing and measuring the effectiveness of ads. By clicking "OK," You confirm your consent to use cookies. Privacy Notice" — tombol "Manage Cookies", "Decline", "Allow All", "Dismiss Banner" (X).
- Loader: TIDAK ADA loader yang terlihat. Beberapa gambar homepage sempat "pending" lalu ter-decode setelah reload.
- Video: TIDAK ADA video yang terlihat di browser. 2 elemen &lt;video&gt; ada di HTML mentah (loop, muted, playsInline, poster /videos/dawn-cards_smaller_poster.0000000.jpg) — TIDAK dibangun sebagai video, hanya panel berlabel + dicatat di §12.
- Header sticky: ya.
- Footer: "Beacon Labs 50 home", "hello@beaconlabs50.example", "TikTok", "Facebook", "Instagram", "©2026 Sword Health, Inc. All rights reserved.", "Terms and Conditions", "Privacy Notice", "Cookie Preferences", "Consumer Health Notice". Disclaimer: "Beacon Labs 50 is not therapy, medical diagnosis, or crisis support. If you are in crisis, call or text 988, call 911, or seek professional care."
- Reload: di-reload 1×; cookie dialog terlihat jelas setelah reload.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Cookie dialog | animation .2s dialog-modal-in / .3s dialog-panel-in ada di CSS | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | transition .15s / .2s / .3s ada di CSS | tidak tercatat | terverifikasi |
| 5 | FAQ accordion | transition max-height .3s ease-in-out, margin-top .3s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 6 | Spinner | animation .8s linear infinite loading__spinner-spin ada di CSS | linear | terverifikasi |
| 7 | Menu slide | animation .25s forwards menuSlideDown / menuSlideUp ada di CSS | tidak tercatat | terverifikasi |
| 8 | Video | 2 <video> di HTML mentah (loop, muted, playsInline) | tidak tercatat | tidak terverifikasi |
| 9 | Gambar pending | gambar pending saat load pertama, ter-decode setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie dialog fixed di bawah (teks persis di atas) — tombol tidak diklik saat observasi; di build tombol menutup dialog.
- FAQ: 5 pertanyaan sebagai &lt;details&gt;; jawaban dibangun deskriptif mengikuti ringkasan laporan, BUKAN kutipan verbatim.
- Video hero cards: TIDAK dibangun sebagai video (hanya panel berlabel).

## 9. SUBPAGE
- /pricing, /about, /contact, /careers — SEMUANYA 404 identik, tanpa redirect. H1: "404. Sorry, page not found." Teks: "The page you're looking for doesn't exist or has been moved." Tombol: "Back to home". Latar krem; header + footer gelap tetap ada. Pada pengamatan pertama halaman tampak blank putih (rendering delay), lalu tampil dengan latar krem.
- /blog — live. H1: "The Beacon Labs 50 Journal". Subtitle: "Science-backed insights and tools to quiet the noise and get back to living." Pills kategori: All, Sleep, Anxiety, Stress, Depression, Intrusive Thoughts, Overthinking, Breathwork, Meditation, Mindfulness, Relaxation, Science, Technology, Products, News, Events, Careers, Company. 12 judul artikel sebagai H2 + tombol "Read article" dan "Load more". Heading "Beacon Labs 50's Content Standards" juga tampil.

## 10. FOOTER
- Lihat §7: link + disclaimer krisis (teks persis).

## 11. ALUR PENGGUNA
- Hero → 24/7 support → Experts → From the past / To the future → Testimonials → FAQ → Footer.
- /pricing, /about, /contact, /careers → 404 yang sama ("Back to home" kembali ke homepage); /blog → jurnal artikel.

## 12. YANG BELUM PASTI
- 2 elemen &lt;video&gt; di HTML mentah (loop, muted, playsInline, poster /videos/dawn-cards_smaller_poster.0000000.jpg) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video, hanya panel berlabel + dicatat di sini.
- Cookie dialog TIDAK ada teks "We use cookies" di HTML mentah (0 "We use cookies"; 5× "cookie" saja) — dialog di-render JS, terlihat di browser; dibangun sesuai observasi.
- H1 di HTML mentah: "Your support should be, too." (dengan &lt;br&gt;) — SAMA dengan observasi browser.
- Apakah ada animasi lain di hero — tidak terverifikasi dari screenshot diam.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 10.
