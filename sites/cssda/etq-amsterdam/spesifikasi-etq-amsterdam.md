# Spesifikasi — Cinder Works Two (batch 231, #1152)

Situs: https://cinderworkstwo.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (Cloudflare).

## §1 Ringkasan
- Homepage: bar pengumuman hitam "Last chance." + hitung mundur, "30% off sitewide.", "Shop now". Header putih: "ETQ." kiri, nav "Black Friday" (merah), "Footwear", "Menswear", "Accessories"; kanan "Search", "Service", "My account", keranjang "0".
- Hero: bidang merah gelap polos — "THE FINAL DAYS", "BLACK FRIDAY", label hitam miring "30% OFF EVERYTHING", "Up to 70% on selected items.", hitung mundur 4 kotak gelap ("01", "14", "52", "06"), tombol putih "Shop Black Friday".
- TANPA H1 di homepage — tidak ada yang SEEN dan tidak ada di listing halaman.
- PageDown TIDAK menggerakkan viewport (4 kali tekan tetap di hero atas); Home juga TIDAK kembali ke atas. Pengguliran dengan aksi scroll bekerja, halaman penuh teramati.
- 7 H2 semua SEEN: "Made by specialists.", "Discover our styles.", "Looks right. Feels good.", "One pair. At least 25 people.", "Everyday essentials.", "Something not right? Tell us.", "Not sure yet?".
- 8 item "Discover our styles." TANPA harga; 4 item "Everyday essentials." harga asli lalu sale (€129→€89, €89→€59, €149→€99, €119→€69).
- Strip footer: "Easy exchanges", "Free delivery to the Netherlands", "Footwear handmade in Portugal", "Customers rate us 4.6 out of 5" (rating tanpa nama, BUKAN testimoni).
- TANPA nama testimoni. Footer lengkap: email hello@cinderworkstwo.example, telepon 085 4013 553, "WhatsApp: +31 85 401 3553", alamat Duinkerkenstraat 40, 9723 BT Groningen, The Netherlands.
- 0 video, 1 iframe "Support chat" (listing). Hanya hitung mundur yang berdetak (1 detik per tick, teramati browser). Hero bidang merah statis.
- /pricing /about /blog 404 bermerek ETQ; /contact 404 BERBEDA polos tanpa merek (TANPA H1); /careers → /pages/careers REAL.

## §2 Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero merah + 7 H2 + 8 item gaya + 4 item Black Friday + newsletter + strip footer + footer + panel support chat; TANPA H1).
- `pricing.html` — 404 bermerek ETQ (H1 "Page not found" + "Continue shopping" + baris "Discover something new").
- `about.html` — 404 bermerek ETQ yang sama.
- `blog.html` — 404 bermerek ETQ yang sama.
- `contact.html` — 404 polos/tanpa merek (TANPA H1; H3 "Something went wrong." / "What happened?" / "What can I do?"; "404 Not Found"; "Return to the previous page.").
- `careers.html` — REAL top (H1 "Careers at ETQ" + panel catatan redirect ke /pages/careers + 3 listing pekerjaan).
- `style.css` — gaya (putih, bar pengumuman hitam, hero merah gelap).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar pengumuman: "Last chance." + hitung mundur + "30% off sitewide." + "Shop now".
- Header: "ETQ."; nav "Black Friday" (merah), "Footwear", "Menswear", "Accessories"; "Search", "Service", "My account", keranjang "0".
- Hero: panel bidang merah gelap; "THE FINAL DAYS"; "BLACK FRIDAY"; label "30% OFF EVERYTHING"; "Up to 70% on selected items."; hitung mundur 4 kotak; tombol "Shop Black Friday".
- TANPA H1 (panel catatan).
- H2 "Made by specialists." SEEN + ringkasan (dirancang di Belanda sejak 2010, dibuat di Portugal utara di atelier milik keluarga).
- H2 "Discover our styles." SEEN + 8 item tanpa harga (LT 01 Court Lite, TP 01 Essence 3.0, LT 03, TS 01 Heavyweight, CB 01 Rugged, JC 01 Trenchcoat, LS 01, TP 05 Pleated Wide + tagline masing-masing).
- H2 "Looks right. Feels good." SEEN + ringkasan (material dan potongan; kolaborasi Daniel Dalen dan LENSE, The Chesterfield Brand).
- H2 "One pair. At least 25 people." SEEN + ringkasan (enam tahap atelier; ~19 orang di tahap lasting, 8 menyiapkan potongan).
- H2 "Everyday essentials." SEEN + 4 item Black Friday (harga asli lalu sale).
- H2 "Something not right? Tell us." SEEN + ringkasan (bantuan masalah, ukuran, foto, penukaran).
- H2 "Not sure yet?" SEEN + newsletter "New pieces and early access, first in your inbox".
- Strip footer: "Easy exchanges", "Free delivery to the Netherlands", "Footwear handmade in Portugal", "Customers rate us 4.6 out of 5".
- Footer: email, telepon, WhatsApp, alamat; "About ETQ.", "Help", "Follow us" (Instagram, TikTok); negara Netherlands, bahasa English; "Terms & conditions", "Privacy statement".
- Panel support chat (tombol bundar kecil kanan bawah).

## §4 Sub-halaman
- /pricing: 404 bermerek ETQ — H1 "Page not found"; teks "The link may be incorrect, or the page has been removed."; tombol "Continue shopping"; baris produk "Discover something new". Tab title "404 Not Found - Cinder Works Two".
- /about: 404 bermerek ETQ yang sama. Tab title "404 Not Found - Cinder Works Two".
- /blog: 404 bermerek ETQ yang sama. Tab title "404 Not Found - Cinder Works Two".
- /contact: 404 polos/tanpa merek — TANPA H1; H3 "Something went wrong.", "What happened?", "What can I do?"; teks "404 Not Found"; tautan "Return to the previous page."; tanpa header/footer ETQ. Tab title "404 Not Found".
- /careers: redirect ke /pages/careers — H1 "Careers at ETQ" SEEN; ringkasan (tim di balik produk, ETQ mencari orang untuk bergabung); telepon "085 40 13 553"; email hello@cinderworkstwo.example; 3 listing pekerjaan tertutup ("E-commerce Operations" Full-time 32–40 jam Groningen; "Customer Care" Full-time 32–40 jam Groningen; "Customer Care" Part-time 16–24 jam Groningen). Tab title "Careers at ETQ. | Join the ETQ Team - Cinder Works Two".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI (terminal diblokir). Iframe: 1 di listing ("Support chat"); mentah BELUM TERAMATI.
- Animasi teramati browser: hanya hitung mundur yang berdetak detik demi detik (1d 14:57:12 → 1d 14:52:06). Tidak ada gerakan lain; hero bidang merah statis. Durasi lain tidak tercatat.
- Loader: tidak teramati di browser; mentah BELUM TERAMATI (terminal diblokir).
- PageDown/Home tidak menggerakkan viewport (browser ini); scroll aksi bekerja.

## §6 Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR (Cloudflare) — font dan warna token BELUM TERAMATI. Warna observasi browser: bar pengumuman hitam, header putih, hero merah gelap.
- `prefers-reduced-motion`: BELUM TERAMATI (terminal diblokir).

## §7 Animasi — ringkasan
- Keyframes: BELUM TERAMATI (terminal diblokir).
- Durasi terukur: hitung mundur 1 detik per tick (teramati browser).
- Transisi: BELUM TERAMATI (terminal diblokir).
- Loader: BELUM TERAMATI (terminal diblokir).
- Header: posisi BELUM TERAMATI (terminal diblokir).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hitung mundur hero | 1 detik per tick (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Hero bidang merah statis | tidak ada gerakan teramati | tidak ada gerakan teramati | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 1 `<iframe>` di listing browser (Support chat) | 1 `<iframe>` di listing browser | 1 `<iframe>` di listing browser | Terverifikasi |
| 5 | TANPA H1 di homepage | TANPA H1 di homepage | TANPA H1 di homepage | Terverifikasi |
| 6 | PageDown/Home tidak menggerakkan viewport | tidak tercatat (anomali scroll, tanpa durasi) | tidak tercatat (anomali scroll, tanpa durasi) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | `prefers-reduced-motion` di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 3/20.

## §9 Media
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 1 di listing ("Support chat"); mentah BELUM TERAMATI. Gambar mentah: BELUM TERAMATI.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni. Rating "Customers rate us 4.6 out of 5" tanpa nama — bukan testimoni.

## §11 Harga
- "Everyday essentials.": TP 01 Essence 3.0 Blueberry €129 → €89; TS 01 Essence Regular Heavyweight Black 2.0 €89 → €59; JD 01 Straight Daylight Blue €149 → €99; SW 01 Marked Black 2.0 €119 → €69. "Discover our styles." 8 item TANPA harga.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** TERMINAL DIBLOKIR — homepage mentah adalah halaman tantangan Cloudflare ("Verifying your connection...", H1 "Your connection needs to be verified before you can proceed"). BUKAN konten situs. Nilai CSS, H1 mentah, video/iframe mentah BELUM TERAMATI; jangan dipakai.
- **Raw vs browser — video/iframe:** tidak dapat dibandingkan (terminal diblokir).
- **Tab title:** homepage "Cinder Works Two | Men's sneakers, shoes and clothing"; /pricing, /about, /blog "404 Not Found - Cinder Works Two"; /contact "404 Not Found"; /careers "Careers at ETQ. | Join the ETQ Team - Cinder Works Two".
- **Redirect:** /careers → /pages/careers.
- **§8A counts:** V=6, B=4, X=0. Filled: 3/20.
