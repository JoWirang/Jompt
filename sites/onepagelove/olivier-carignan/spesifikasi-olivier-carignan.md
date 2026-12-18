# Spesifikasi — Beacon Labs 766 (batch 221, #1104)

Situs: https://beaconlabs766.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: H1 "Beacon Labs 766" + H2 "Designer, Engineer & Founder" (tengah atas) + dua paragraf intro (diringkas) + "Currently at" "Shopify" + "Co-Founder of" "Brunch"; gambar proyek besar (Selene Dreams — tempat tidur putih di bukit hijau — kiri; kolase RTINGS kanan, terpotong di tepi kanan; teks di gambar RTINGS "No Ads. Only Real Tests." / "4,289 Bought & Tested"); label proyek listing-only "RTINGS", "Colophon", "Rattle", "ARC Health", "NOT AN AD" (teks biasa + catatan); H3 "Selene Dreams" (SEEN) + "SeleneDreams" + "BrandIdentity" + "March 2026"; H4 "Metamorphosis" + "Morphing animation library for words, glyphs and icons"; H4 "Vitrine" + "Opinionated gallery slider with lightbox, video support and alternate layouts."; H4 "Friction as Material"; H3 "Selected Clients" + daftar klien; H3 "Connect" + tombol "Email" (tanpa alamat tampil) + link "Github", "Are.na", "LinkedIn" + area putih kosong besar di bawahnya (hanya simbol © kecil di tengah bawah, tanpa tahun/nama terbaca).
- /pricing, /about, /blog, /contact, /careers: semuanya tampilan fallback yang SAMA (H1 "Beacon Labs 766" + H2 "Designer, Engineer & Founder" + link "Back home", selebihnya putih kosong) — BUKAN 404, tanpa kata "404".
- Video: 0 di listing; 1 `<video>` di HTML mentah (Selene reel mp4, muted loop, preload none — vs 0 di listing browser). Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (hero + proyek + klien + Connect + area kosong).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — tampilan fallback identik (H1 + H2 + "Back home", putih kosong).
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## §3 Homepage
- Hero: H1 "Beacon Labs 766"; H2 "Designer, Engineer & Founder"; ringkasan paragraf 1 (bekerja di antara interface dan brand, menciptakan sistem/pengalaman holistik yang menjadi perpanjangan diri; percaya ide di atas opini; menjelajahi seratus ide untuk menemukan yang tepat); ringkasan paragraf 2 (digerakkan rasa ingin tahu, mengupayakan craftsmanship tinggi); "Currently at" "Shopify"; "Co-Founder of" "Brunch".
- Proyek: panel gambar "Selene Dreams" (tempat tidur putih di bukit hijau); panel kolase RTINGS ("No Ads. Only Real Tests." / "4,289 Bought & Tested"); label listing-only "RTINGS", "Colophon", "Rattle", "ARC Health", "NOT AN AD" (teks biasa + catatan); H3 "Selene Dreams"; "SeleneDreams"; "BrandIdentity"; "March 2026"; H4 "Metamorphosis" + "Morphing animation library for words, glyphs and icons"; H4 "Vitrine" + "Opinionated gallery slider with lightbox, video support and alternate layouts."; H4 "Friction as Material".
- Klien: H3 "Selected Clients"; "Apple, Shopify, WØRKS Studio, Evenko, RTINGS.com, REF Digital, ARC Health, LG2, Webisoft".
- Connect: H3 "Connect"; tombol "Email" (tanpa alamat tampil); link "Github", "Are.na", "LinkedIn"; area putih kosong besar di bawahnya + simbol © kecil di tengah bawah (tanpa tahun/nama terbaca) + catatan panel.
- Tidak ada email/alamat/telepon; tidak ada harga; tidak ada testimoni.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: tampilan fallback identik — H1 "Beacon Labs 766"; H2 "Designer, Engineer & Founder"; link "Back home" saja; selebihnya putih kosong; TANPA kata "404"; TANPA heading/copy/gambar/link lain.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 `<video>` di HTML mentah (Selene reel mp4, muted loop, preload none — dicatat di §12, menunggu verifikasi Moy). Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 8 `<img>` (listing browser 34 referensi: heading, link, tombol, gambar, teks).
- Animasi terukur (terminal): keyframes enter-text (durasi var(--enter-duration)=1s, var(--ease-out)=cubic-bezier(.23, 1, .32, 1), stagger --enter-step 80ms; --enter-start .32s/.56s, --enter-step 60ms di .slider/.thoughts), enter-media (sama), enter-fade (0.2s backwards); transisi all 0.3s ease-in-out; background 0.2s; margin-left/opacity 0.3s cubic-bezier(0, .55, .45, 1); opacity 0.3s/0.4s var(--ease-out); transform 0.35s cubic-bezier(.34, 1.56, .64, 1) + opacity 0.25s; translate/scale/filter 0.35s cubic-bezier(.2, 0, 0, 1); `prefers-reduced-motion: reduce` ADA di CSS.
- Tidak ada video/autoplay/animasi jelas yang teramati di browser; konten hanya bergerak saat scroll.
- Image-check transien (2 unavailable di load pertama padahal gambar terlihat; 2 decoded / 0 unavailable setelah reload) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: font sistem Next.js (tidak ada font eksternal terukur di CSS yang dicatat).
- Warna: latar putih; teks gelap.
- `prefers-reduced-motion: reduce` ADA di CSS (enter-fade fallback).

## §7 Animasi — ringkasan
- Keyframes (3): enter-text (1s cubic-bezier(.23, 1, .32, 1), stagger 80ms/60ms); enter-media (sama); enter-fade (0.2s backwards).
- Transisi: all 0.3s ease-in-out; background 0.2s; margin-left/opacity 0.3s cubic-bezier(0, .55, .45, 1); opacity 0.3s/0.4s var(--ease-out); transform 0.35s cubic-bezier(.34, 1.56, .64, 1), opacity 0.25s; translate/scale/filter 0.35s cubic-bezier(.2, 0, 0, 1).
- Loader: ada "loader" di HTML mentah (tercatat; tidak teramati di browser — tidak dibangun sebagai elemen loader visual).
- Pilihan replika (dicatat, bukan nilai situs): tidak ada durasi karangan; halaman dibangun statis.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | enter-text | 1 detik | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 2 | enter-media | 1 detik | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 3 | enter-fade | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 4 | enter stagger (--enter-step) | 80 ms per langkah | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 5 | Transisi all | 0,3 detik | ease-in-out | Terverifikasi |
| 6 | Transisi transform | 0,35 detik | cubic-bezier(.34, 1.56, .64, 1) | Terverifikasi |
| 7 | Transisi translate/scale/filter | 0,35 detik | cubic-bezier(.2, 0, 0, 1) | Terverifikasi |
| 8 | Transisi margin-left/opacity | 0,3 detik | cubic-bezier(0, .55, .45, 1) | Terverifikasi |
| 9 | Transisi background | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 10 | 1 `<video>` di HTML mentah (Selene reel, muted loop) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 1 `<video>` di HTML mentah (Selene reel mp4, muted loop, preload none); 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 8 `<img>`.

## §10 Testimoni
- Tidak ada testimoni. Tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di situs (portofolio, bukan toko).

## §12 Catatan dan perbedaan
- **Raw video berbeda dari browser:** 1 `<video>` di HTML mentah (Selene reel mp4, muted loop, preload none) vs 0 video di listing browser — build mengikuti browser (panel berlabel, tanpa video); dicatat di sini, menunggu verifikasi Moy.
- **Raw heading sama dengan browser:** H1 ×1, H2 ×1, H3 ×3, H4 ×3 — cocok dengan listing browser.
- **Sub-halaman fallback:** kelima sub-halaman adalah tampilan fallback yang sama (bukan 404) — tanpa kata "404" di build mana pun.
- **Image-check transien:** 2 unavailable di load pertama, 2 decoded / 0 unavailable setelah reload — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×1; H3 ×3; H4 ×3; 1 tag `<video>`; 0 `<iframe>`; 8 `<img>`; CSS eksternal 1 file (18.497 karakter); homepage 45.486 byte.
- **Tab title:** keenam halaman "Beacon Labs 766".
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
