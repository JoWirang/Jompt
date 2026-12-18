# SPESIFIKASI REPLIKA — Alder Systems 38 (#743, Lapa, batch 149)

## 1. IDENTITAS
- Situs: Alder Systems 38 — https://aldersystems38.example
- Nomor: #743 (fase 2 Lapa)
- Folder: `lapa/<slug>/`
- Judul tab homepage: "Alder Systems 38 | How to Design Brands That Move Culture"
- Meta description (terminal): "A branding and professional development book for designers, creatives and marketers. Alder Systems 38 reveals a proven framework to create culturally relevant brands in music, tech and entertainment."

## 2. RINGKASAN
Alder Systems 38 adalah buku Elias Varne, "How to Design Brands That Move Culture". Homepage: hero (foto tanah merah-coklat + sampul buku, TANPA H1 hero), "AS SEEN ON", "Culture rewards meaning, not noise.", "Contributors", "Who Should Read This?", "Why This Book Matters", "More Praise" (5 kutipan pujian sebagai H1 + 5 atribusi sebagai H1), "About the Author", "Stockists" (11 toko). Cookie dialog ada di kanan bawah. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 hitam yang identik. Harga TIDAK dibangun — blok "Get the Book" hanya terlihat sebelum reload dan tidak terverifikasi setelah reload (lihat §12).

## 3. STRUKTUR NAVIGASI
- Header: fixed/sticky di atas sepanjang scroll. Kiri: logo "Alder Systems 38". Tengah: "How to Design Brands That Move Culture". Kanan: nav "The Book", "The Author", tombol "Order Now". Latar header transparan: konten halaman terlihat bergulir di bawahnya dan kadang menumpuk teks header (mis. baris stockist dan teks testimoni).
- 404: TIDAK ADA header, footer, atau cookie dialog.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #f9652f (oranye-merah aksen), #121212 (teks), #090909 (hitam), #ededed, #e14e1a, #c63e10, #2a2a2a, #2b2b2b, #767676, #ababab, #e5e5e5, #f8f8f8 (latar).
- Font (terminal): "Display Sans Bold" + "Display Sans Medium" + "UI Sans".
- Breakpoint (terminal): min-width 1600px, 1400–1599.98px, 1200–1399.98px, 1024–1199.98px, 810–1023.98px, max-width 809.98px. Radius tersering: 10px. Ukuran teks: H1 55px, H2 40px, H3 26px (nilai CSS yang tercatat).

## 5. URUTAN SECTION HOMEPAGE
1. Hero/intro — TANPA H1 hero; kata besar "Alder Systems 38" adalah teks gambar/logo, bukan heading level-1. Badge kiri bawah: "Lantern Books' Best Seller". Foto hero: tanah merah-coklat dengan sampul buku (teks sampul diawali "HOW TO DESIGN BRANDS THAT …"). H2: "A book for those ready to stop shouting and start resonating." Intro: "Elias Varne's first book, Alder Systems 38, shows how brands move beyond noise …" dan "A brand is not a logo. It's a signal sent into the world — and what returns shapes its meaning."
2. "AS SEEN ON" — Mark Review, Swift Ventures, Maker Quarterly, Lorgnette, The Mark Journal, Rather Lovely, Formzine, Ink Monthly.
3. H2 "Culture rewards meaning, not noise." — copy section (ringkasan laporan): merek yang diingat bukan yang paling keras — mereka yang paling mendengarkan, menjadi bagian budaya dengan hadir sebagai kehadiran yang konsisten dan bermakna; itulah yang dibahas Alder Systems 38.
4. H2 "Contributors" — Mattis Lindqvar, Lina Sörberg, Johan Nyfors, Jonas Alvström, Maria Bergvik, Sofia Nyhage.
5. H2 "Who Should Read This?" — "For founders, brand leaders, designers and strategists — anyone building a brand meant to be felt, not just seen."
6. H2 "Why This Book Matters" — "In a world of noise, brands that listen — and respond with meaning — are the ones that last." Sub-point: "01 Signal", "02 Resonance" ("A brand's power grows when people use it to say something about themselves."), "03 Alder Systems 38" ("What returns is never the same as what was sent.").
7. H2 "More Praise" — 5 kutipan pujian sebagai H1 (lihat §12: teks kutipan TIDAK dibangun verbatim; hanya atribusi yang dibangun sebagai H1) + panel catatan "quote text not verified": "— Sofia Nyhage, Quietbee"; "— Dalen Creatives" (2×); "— Pavan Mehrotra, Form Weekly"; "— Mattis Lindqvar".
8. H1 "About the Author" — bio (ringkasan laporan): Elias Varne adalah brand strategist, creative director, dan founder Studio Varne; 20 tahun membantu merek menemukan suara dan tempatnya dalam budaya; Alder Systems 38 adalah buku pertamanya, distilasi dua dekade praktik menjadi satu panduan esensial. Link: "Read his full bio", "Read More".
9. H1 "Stockists" — 11 baris dengan link "Visit": Wordhouse Books — Stockholm / London; Bookroom Online — London / Global; Lesestube Nord — Munich / Germany; Libreria Lucerna — Milan / Italy; Pagina Prima — Madrid / Spain; Paperleaf — Stockholm / Sweden; Paper Lynx — Toronto / Canada; Margins — Melbourne / Australia; Quill and Company — Paris / France; Shoreline Book Store — New York / USA; Riverstones — London / UK.
- Footer: "Alder Systems 38" raksasa; "© STUDIO VARNE 2026"; link "Media Kit", "Contact", "Imprint & Data Privacy", "STUDIO VARNE", "Newsletter", "Photos", "Network". Tidak ada copy footer lain yang terlihat.

## 6. HARGA & STATISTIK
- TIDAK ADA harga yang dibangun. Blok "Get the Book" ("Alder Systems 38 Hardcover" + harga + link retailer Big River, Barrow & Noble, Riverstones, Talia Books, Bookroom Online) hanya terlihat SEBELUM reload; setelah reload blok itu tidak ada di daftar heading/konten halaman dan tidak terlihat saat scroll kembali ke hero. Harga TIDAK dapat diverifikasi sebagai harga homepage saat ini — TIDAK dibangun.
- Tidak ada statistik numerik lain.

## 7. DETAIL HOMEPAGE
- Hero: saat load pertama area hero hampir seluruhnya hitam; gambar hero besar (1904 × 998) dilaporkan "loading was incomplete when sampled" / pending. Tidak ada loader/spinner. TIDAK ADA video. Setelah scroll dan waktu, gambar hero decode: foto tanah merah-coklat dengan sampul buku.
- Gambar gagal/decode: di satu langkah scroll browser melaporkan 3 gambar unavailable — logo (190 × 43), gambar hero (1904 × 998), gambar buku (559 × 671). Langkah scroll berikutnya melaporkan gambar decode (mis. 2–3 decode, 0 pending, 0 unavailable); gambar hero/buku terlihat render kemudian.
- Cookie dialog: terlihat di homepage, kanan bawah, sepanjang scroll, tidak ditutup. Teks: "Cookie Settings" / "We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our Cookie Policy." Tombol: [Reject] [Accept].
- Loader: TIDAK ADA — tidak ada spinner atau teks loader yang teramati.
- Reload: URL dan judul tidak berubah; browser mempertahankan posisi scroll footer (tidak kembali ke atas); cookie dialog tetap ada; tidak ada loader.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Gambar hero (pending/decode) | gambar pending teramati di browser (hero 1904 × 998 px, logo 190 × 43 px, gambar buku 559 × 671 px; ketiganya decode kemudian) | tidak tercatat | terverifikasi |
| 2 | Header (fixed, transparan) | tidak tercatat (header fixed/sticky, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Cookie dialog | cookie dialog teramati di browser (Reject / Accept) | tidak tercatat | terverifikasi |
| 4 | Section reveal | tidak tercatat (tidak ada @keyframes di CSS) | tidak tercatat | BELUM terverifikasi |
| 5 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 6 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Tombol/hover | tidak ada aturan transition di CSS/HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Hero (tanpa H1) | tidak tercatat (tidak ada H1 hero; "Alder Systems 38" adalah teks gambar/logo, terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Order Now" di header (3× di HTML mentah).
- Cookie dialog kanan bawah: tombol [Reject] [Accept] (presentasional di replika — menutup dialog).
- Link "Visit" per baris stockist; link "Read his full bio" / "Read More" di About the Author.
- Semua foto diganti panel berlabel (bukan gambar asli).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 identik, tanpa redirect. Judul tab: "Alder Systems 38 | How to Design Brands That Move Culture". Halaman hitam, TIDAK ADA header, footer, atau cookie dialog. H1: "404" dan "Page Not Found". Teks: "The page you're looking for doesn't exist." Link: "Back Home" (ke index.html).

## 10. FOOTER
- Lihat §5. "Alder Systems 38" raksasa; "© STUDIO VARNE 2026"; "Media Kit", "Contact", "Imprint & Data Privacy", "STUDIO VARNE", "Newsletter", "Photos", "Network".

## 11. ALUR PENGGUNA
- Hero → AS SEEN ON → Culture rewards meaning → Contributors → Who Should Read This? → Why This Book Matters → More Praise → About the Author → Stockists → Footer.
- Semua sub-halaman → 404 hitam yang sama; "Back Home" kembali ke homepage.

## 12. YANG BELUM PASTI
- Harga TIDAK dibangun: blok "Get the Book" hanya terlihat sebelum reload dan tidak terverifikasi setelah reload; 0× "Get the Book" dan 0× "Hardcover" di HTML mentah.
- Kutipan pujian H1: 12 H1 teramati di browser (5 kutipan pujian + 5 atribusi + "About the Author" + "Stockists"); 5 teks kutipan TIDAK dibangun verbatim (disiplin hak cipta) — hanya 5 atribusi yang dibangun sebagai H1 + panel catatan "quote text not verified". Build homepage: 7 H1.
- HTML mentah memuat 6 tag H1 yang BERBEDA dari daftar browser: 2 kutipan pujian lain ("A thoughtful labour of love that reflects an optimism for designing steadfastly and desig…" dan "Creatives, this book in your bag. Non-negotiable. Read it. Apply it. Pass it on.") + "About the Author" ×2 + "Stockists" ×2. Kutipan-kutipan itu TIDAK dibangun (tidak teramati di browser); dicatat di sini menunggu verifikasi Moy.
- 2× "cookie" di HTML mentah; 0 "loader" di HTML mentah; 0 <video> di HTML mentah.
- TIDAK ADA aturan transition, @keyframes, atau animation shorthand di CSS/HTML mentah.
- H1 counts (build): 7/2/2/2/2/2 (index/pricing/about/blog/contact/careers — homepage 7 H1 build dari 12 H1 teramati; 404 punya H1 "404" + "Page Not Found").
- §8A counts: 8 baris (4V/1B/3X); sel Durasi/Easing terisi: 8.
