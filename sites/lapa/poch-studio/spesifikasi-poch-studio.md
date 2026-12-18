# SPESIFIKASI REPLIKA — Camber Design Two (#762, Lapa, batch 153)

## 1. IDENTITAS
- Situs: Camber Design Two — https://camberdesigntwo.example
- Nomor: #762 (fase 2 Lapa)
- Folder: `lapa/poch-studio/`
- Judul tab homepage: "Camber Design Two"

## 2. RINGKASAN
Camber Design Two adalah studio desain kecil ("a design studio of few friends"). Homepage: H1 hero "We are Camber Design Two, a design studio of few friends with endless () skills and ideas."; hero visual hitam dengan loading ring; 5 proyek; services (Branding, Digital); 4 paket pricing; FAQ (hanya jawaban pertama terlihat); form kontak; footer dengan 3 link sosial sebagai H1. TIDAK ADA header atas — navigasi berupa pill mengambang di BAWAH (fixed bottom). Kelima sub-halaman semuanya Framer 404 yang sama. TIDAK ADA cookie dialog.

## 3. STRUKTUR NAVIGASI
- TIDAK ADA header konvensional di atas. Pill navigasi mengambang di bawah tengah, fixed/sticky di bawah selama scroll: logo "Camber Design Two", link "Work", "Services", "Pricing", tombol "GET STARTED".
- Nav "Pricing" adalah anchor on-page, bukan URL /pricing.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #ffa5c6 (pink), #fff6c6 (kuning pucat), #416afc (biru), #ececeb, #83fb89 (hijau).
- Font (terminal): Inter, Lacquer, Season Mix Regular, Season Sans SemiBold, Fontdiner Swanky.
- Ukuran teks tersering (terminal): 15px, 17px, 50px, 25px, 35px, 40px, 32px. Radius tersering: 20px, 15px, 10px, 100%. Breakpoint (Framer): 810px / 818px / 1200px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 + hero visual hitam dengan loading ring.
2. "projects" — 5 proyek.
3. "services" — H1 "We do everything you need to make your brand bloom."; Branding; Digital; "Too many options?" / "No idea what to pick?" + "Book an Intro Call".
4. "pricing" — 4 paket (Sprint, Start-Up, The Identity, Bombastic).
5. "FAQ" — 5 pertanyaan, hanya jawaban pertama terlihat; di bawahnya "Alina", "Online", "Still not sure? Book a free intro call— let's get to know each other."
6. Contact / closing — H1 "So, let's make some gooooood stuff together. Because why not?" + form.
7. Footer — "connect with us:", 3 link sosial (H1), wordmark "Camber Design Two" raksasa, "Camber Design Two © 2026".

## 6. HARGA & STATISTIK
- Kartu pricing: Sprint $1500; Start-Up $3000; The Identity $3000; Bombastic $6000+.
- Dropdown form Package: Sprint / $999; Start-Up / $2000; The Identity / $3000; Bombastic / $6000+; "I need something else".
- DISKREPANSI: Sprint dan Start-Up berbeda antara kartu pricing dan dropdown form — keduanya dicatat persis apa adanya (lihat §12). Mata uang hanya "$"; TIDAK ADA kode mata uang.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1 (12, persis): "We are Camber Design Two, a design studio of few friends with endless () skills and ideas."; "We do everything you need to make your brand bloom."; "Branding"; "Digital"; "$1500"; "$3000" (Start-Up); "$3000" (The Identity); "$6000+"; "So, let's make some gooooood stuff together. Because why not?"; "Behance ↗"; "Instagram ↗"; "LinkedIn ↗".
- H2: TIDAK ADA. Heading yang teramati hanya level 1, 3, 4, 5.
- H3 proyek: "Avant-Garde Territory: visual language for telling the story of Ural's Avant-garde architecture in a…"; "Open Office: a friendly identity for the platform where businesses meet, share, and grow together"; "Trapeze: bold illustrative identity celebrating freedom and diversity at the party for all disco kin…"; "Crystal Car: record-breaking visuals for a car dealership — powered by VFX and a hint of magic"; "Modern Mayr Dilijan: website for Armenia's first Modern Mayr Medicine center, built entirely without…". Deskripsi proyek terpotong di tampilan — dibangun apa adanya (termasuk "…"), TIDAK dilengkapi.
- Services: Branding — "Logos are just the tip of the iceberg." — "We do:" ➊ Brand Identity, ➋ Logo Design, ➌ Brand Book, ➍ 2D/3D Illustration, ➎ Packaging, ➏ Naming & Copy. Digital — "Clear structure, strong visuals, no fluff." — "We do:" ➊ Web Design, ➋ Landing Pages, ➌ No-Code Dev, ➍ 3D & VFX, ➎ Motion, ➏ Social Media Content.
- Pricing: Sprint — "When your ass is on fire!" — "Base Identity", "Logo, Typography, Color Palette, Graphic Elements", "One Revision". Start-Up — "Start smart — go far." — "Base Identity", "Landing Page", "No-Code Development", "Individually priced:" "+ Social Media Content", "+ 3D Visuals". The Identity — "All you (actually) need." — "Full Brand Identity", "Base Identity + Extra Mockups, Advanced Guidelines", "Individually priced:" "+ Landing Page", "+ No-Code Development", "+ Social Media Content", "+ 3D Visuals", "+ Motion Design". Bombastic — "Get it all!" — "Full Brand Identity", "Base Identity + Extra Mockups", "Full Brandbook", "Multipage Website", "Custom Development", "Social Media Content", "Motion Design", "3D Visuals". Masing-masing dengan link "Get This Package".
- FAQ: "How do we get started?" (jawaban terlihat: "Pick a package — and we'll send you a quick form to fill out. It helps us build a clear brief. Then we'll reach out with a tailored plan, the full scope, and payment terms."); "I'm not sure what I need. Can we chat first?"; "What are your payment terms?"; "What about revisions?"; "Can I upgrade my package later?" — 4 jawaban terakhir collapsed, TIDAK terlihat (dibangun sebagai catatan "Answer not recorded").
- Form kontak: field "Name", "Email", "Package" (dropdown "Select…"), "Messenger contact", tombol "Submit".
- Cookie dialog: TIDAK ADA.
- Loader: terlihat. Screenshot pertama solid hitam; lalu hero hitam dengan circular loading ring di tengah hero visual; TIDAK ADA teks loader. Setelah reload, halaman kembali ke posisi scroll dekat FAQ/kontak dan tidak ada teks loader di sana.
- Video: TIDAK ADA video yang terlihat diputar; TIDAK ADA pesan error video. Hero visual adalah iframe key visual yang tetap hitam dengan loading ring. 23 elemen &lt;video&gt; ada di HTML mentah (loop, muted, playsInline; 1 autoplay) — TIDAK dibangun sebagai video, hanya panel berlabel + dicatat di §12.
- Footer: "connect with us:", "Behance ↗", "Instagram ↗", "LinkedIn ↗" (H1), wordmark "Camber Design Two" raksasa, "Camber Design Two © 2026". Pill nav tetap terlihat di atas area footer.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Nav pill (fixed bottom) | nav pill fixed di bawah (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Tombol/hover | transition all .3s cubic-bezier(.44,0,.56,1) 0s ada di CSS | cubic-bezier(.44,0,.56,1) | terverifikasi |
| 4 | Hover warna | transition color .15s ada di CSS | tidak tercatat | terverifikasi |
| 5 | Loader | 0 @camberdesigntwo di CSS; loader (lingkaran) terlihat di browser, durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Video | 23 <video> di HTML mentah (loop, muted, playsInline; 1 autoplay) | tidak tercatat | tidak terverifikasi |
| 7 | FAQ accordion | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Form input | transition var(--framer-input-focused-transition) ada di CSS | tidak tercatat | terverifikasi |
| 9 | Hero visual | hero visual hitam dengan loading ring, tidak ada gambar/video yang ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Pill nav fixed di bawah (logo "Camber Design Two", Work, Services, Pricing, GET STARTED).
- Hero visual: panel hitam + loading ring (CSS, tanpa klaim durasi) + panel catatan.
- FAQ: &lt;details&gt;; hanya jawaban pertama yang terisi (verbatim dari laporan); 4 lainnya catatan "Answer not recorded".
- Form kontak: TIDAK di-submit (tidak ada aksi); dropdown Package menampilkan kedua set harga persis seperti di laporan.
- Video proyek: TIDAK dibangun sebagai video (hanya panel berlabel).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA Framer 404 identik, tanpa redirect. Title: "Page Not Found | Framer". Heading: "Page not found". Teks: "This page doesn’t exist or has moved." Link: "Back to Home". H1 "Page not found" mengikuti template Framer 404 (sama seperti Altina batch 149); level heading TIDAK dinyatakan di laporan observasi.

## 10. FOOTER
- Lihat §7: "connect with us:", 3 link sosial (H1), wordmark "Camber Design Two", "Camber Design Two © 2026".

## 11. ALUR PENGGUNA
- Hero → projects → services → pricing → FAQ → form kontak → footer.
- Nav pill (Work/Services/Pricing) adalah anchor on-page; URL /pricing dkk → Framer 404.

## 12. YANG BELUM PASTI
- DISKREPANSI HARGA: kartu pricing Sprint $1500 / Start-Up $3000 vs dropdown form Sprint $999 / Start-Up $2000 — keduanya dibangun persis apa adanya; TIDAK dipilih salah satu sebagai "benar".
- 23 elemen &lt;video&gt; di HTML mentah (loop, muted, playsInline; 1 autoplay) TIDAK terlihat diputar di browser; TIDAK dibangun sebagai video.
- 28 &lt;h1&gt; di HTML mentah vs 12 H1 yang teramati di browser — HTML mentah memuat varian responsif tersembunyi; build mengikuti observasi browser (12 H1).
- Level heading "Page not found" di halaman 404 TIDAK dinyatakan di laporan; dibangun sebagai H1 mengikuti template Framer 404 (Altina batch 149).
- Deskripsi proyek terpotong di tampilan ("…") — dibangun apa adanya, TIDAK dilengkapi.
- 4 jawaban FAQ collapsed TIDAK terlihat — dibangun sebagai catatan.
- H1 counts: 12/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (5V/4B/1X); sel Durasi/Easing terisi: 8.
