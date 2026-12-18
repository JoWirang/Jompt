# SPESIFIKASI REPLIKA — Clearway 66 (#833, Lapa, batch 167)

## 1. IDENTITAS
- Situs: Clearway 66 — https://clearway66.example
- Nomor: #833 (fase 2 Lapa)
- Folder: `lapa/Clearway 66/`
- Judul tab homepage: "Clearway 66"

## 2. RINGKASAN
Clearway 66 (Framer) adalah "operating system" untuk manufaktur/AI fisik. Homepage: H1 "Intelligence that Runs Manufacturing Operations" + H1 "Clearway 66 does." (didahului H4 "Your ERP doesn’t think,"); kotak chat Hugo AI ("Thinking...", "Hugo AI: We have 3 late items" dll); section ABOUT (ERP mainframe 1970-an, Clearway 66 = agent-based intelligence + optimasi matematis); section blueprint biru "01" dengan ASCII-art mesin/mobil/turbin; strip logo TUM, MIT, NVIDIA, amazon, PORSCHE; section hiring "We are Hiring"; compliance ISO 27001:2022, GDPR. Homepage H1 BERUBAH antar load (load pertama "The Operating System for Physical AI"). /blog hidup (H1 "BLOG", pengumuman putaran $5M General Catalyst, 11 Nov 2025, Anna-Julia Storch); /pricing, /about, /contact, /careers SEMUA 404 Framer. Cookie banner "Cookie Settings" kanan bawah di semua halaman. TANPA harga produk; TANPA video/iframe.

## 3. STRUKTUR NAVIGASI
- Header: logo "Clearway 66", "MANIFESTO", "TEAM", "BLOG", "CAREERS".
- Footer: H5 "Find Us", "Navigate"; link "MANIFESTO", "TEAM", "BLOG", "CAREERS", "LINKEDIN", "X", "Imprint", "Privacy Policy", "Terms & Conditions/AGB"; tombol "Cookie Settings"; "Made with" / "in San Francisco".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, inline CSS Framer): hitam #000; biru #264aff; biru muda #7b90fd; kertas #fdfcfc; abu #ccc8c4; abu hangat #9e978e; off-white #fbfaf9.
- Font (terminal): "Alpha Lyrae Medium", "Inter", "Manrope", "Fragment Mono", "Geist Mono", "IBM Plex Mono".
- Ukuran teks (terminal): 16px, 12px (hanya yang terekstrak dari inline CSS; ukuran display diatur Framer via JS). Breakpoint Framer: max-width 809.98; 810–1199.98; 1200–1919.98; min-width 1920. Radius: 8px, 12px. prefers-reduced-motion: 0 aturan.
- Easing (terminal): linear (2×), ease (1×) — tidak ada keyframes/animation/transition di CSS (Framer JS-driven).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: pengumuman "Announcing our $5M round led by General Catalyst, ..."; H1 "Intelligence that Runs Manufacturing Operations"; tombol/link "WATCH VIDEO" (tidak diklik); kotak chat Hugo AI ("Hugo AI: We have 3 late items", "Thinking...", "Hugo AI: Follow up with suppliers", "Hugo AI: Increase safety stock by 5"); panel ASCII-art.
2. ABOUT (H4 "ABOUT"): H4 "Your ERP doesn’t think," + H1 "Clearway 66 does."; "Every few decades, technology rewrites the rules."; "Clearway 66 is changing that."; ringkasan ABOUT (ERP mainframe 1970-an; interaksi tidak dibayangkan ulang selama setengah abad; Clearway 66 menggabungkan agent-based intelligence dengan optimasi matematis). Teks ABOUT fade-in saat scroll, sebagian low-contrast biru muda di atas biru saat animasi.
3. Blueprint: section biru besar bertanda "01"; gambar ASCII-art mesin, mobil, turbin (panel berlabel); logo strip dan gambar blueprint fade-in saat scroll.
4. Logo strip: TUM, MIT, NVIDIA, amazon, PORSCHE.
5. JOIN THE TEAM (H4 "JOIN THE TEAM"): H2 "We are Hiring"; hiring merekrut sedikit orang, tim seluruhnya teknis (diringkas); tombol "GET IN TOUCH".
6. Compliance: "ISO 27001:2022", "CERTIFIED", "GDPR", "COMPLIANT", "TRUST CENTER".
7. Footer (lihat §3).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA harga produk di halaman mana pun. Satu-satunya angka moneter: putaran pendanaan "$5M" dipimpin General Catalyst — bukan harga produk.
- Tidak ada nama testimonial.

## 7. DETAIL HOMEPAGE
- H1: "Intelligence that Runs Manufacturing Operations" dan "Clearway 66 does." (didahului H4 "Your ERP doesn’t think,"). H2: "We are Hiring", "Cookie Settings" (banner). H4: "ABOUT", "JOIN THE TEAM". H5: "Find Us", "Navigate".
- INKONSISTENSI H1: load pertama headline besar "The Operating System for Physical AI"; load berikutnya "Intelligence that Runs Manufacturing Operations". Varian pertama TIDAK ada di HTML mentah; build memakai headline terakhir + panel catatan.
- Testimonial: tidak ada.
- Loading/blank: load pertama 3 gambar pending, lalu decoded (gambar blueprint); di satu posisi scroll dekat footer 5 gambar unavailable, tetapi tampilan berikutnya 5 decoded dan screenshot menunjukkan footer, ASCII art, dan gambar ada — transient, bukan kegagalan persisten.
- Animasi/gerakan: kotak chat Hugo AI dengan "Thinking..."; teks ABOUT fade-in saat scroll; strip logo dan gambar blueprint fade-in saat scroll.
- Reload: satu reload; halaman kembali ke posisi footer (bukan atas).
- Cookie banner: ada di homepage dan setiap sub-page, kanan bawah, judul "Cookie Settings", teks "We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our Privacy Policy.", tombol "REJECT" dan "ACCEPT". Tidak ditutup.
- Video/iframe: tidak ada video/iframe yang terlihat atau terdaftar. Ada link "WATCH VIDEO" di hero; tidak diklik.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero headline changed | headline hero berubah antar load ("The Operating System for Physical AI" lalu "Intelligence that Runs Manufacturing Operations") (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Hugo AI chat box | kotak chat Hugo AI dengan "Thinking..." (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | ABOUT fade-in | teks ABOUT fade-in saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Logo strip + blueprint fade-in | strip logo dan gambar blueprint fade-in saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Framer JS-driven | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 6 | Blog pending images | gambar 460×345 tampil persegi biru solid + area avatar penulis kosong saat capture (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Footer images transient | 5 gambar unavailable di satu posisi scroll, lalu 5 decoded di tampilan berikutnya (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Cookie banner | banner "Cookie Settings" ada di semua halaman (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | 404 Framer pages | 4 subpage 404 Framer (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Video/iframe di HTML mentah | 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah; 7 &lt;h1&gt; mentah (3× "Intelligence that Runs Manufacturing Operations" + 4× "Clearway 66 does." — duplikat breakpoint) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol/link "WATCH VIDEO", "GET IN TOUCH", "REJECT", "ACCEPT", "Cookie Settings" (statis).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Page Not Found | Framer". H1 "Page not found". Teks "This page doesn’t exist or has moved." Tanpa harga.
- /about — 404, tanpa redirect. Title "Page Not Found | Framer". H1 "Page not found". Identik dengan /pricing.
- /blog — hidup. Title "Clearway 66". H1 "BLOG". H3 "Read more about us here". H2 "Introducing Clearway 66 and announcing our $5M round led by General Catalyst". Tanggal "Nov 11, 2025". Penulis Anna-Julia Storch, CEO & Co-founder. Saat capture 2 gambar pending: gambar 460×345 persegi biru solid + area avatar penulis kosong. Cookie banner ada.
- /contact — 404, tanpa redirect. Title "Page Not Found | Framer". H1 "Page not found". Identik dengan /pricing.
- /careers — 404, tanpa redirect. Title "Page Not Found | Framer". H1 "Page not found". Identik dengan /pricing.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage dan /blog hidup; /pricing, /about, /contact, /careers 404 Framer; tanpa redirect.

## 12. YANG BELUM PASTI
- Varian H1 load pertama "The Operating System for Physical AI" tidak ada di HTML mentah maupun di CSS — build memakai "Intelligence that Runs Manufacturing Operations" + panel catatan.
- 7 &lt;h1&gt; di HTML mentah (3× "Intelligence that Runs Manufacturing Operations" + 4× "Clearway 66 does.") — duplikat antar breakpoint Framer; browser mengekspos 2 H1; build memakai 2 H1.
- 0 &lt;video&gt;, 0 &lt;iframe&gt;, 0 "USD" di HTML mentah. CSS inline 5 blok &lt;style&gt; (222.153 karakter total); tidak ada file CSS eksternal.
- H1 counts: 2/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 4.
