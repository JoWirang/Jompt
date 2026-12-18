# SPESIFIKASI REPLIKA — Meridian Studio 79 (#763, Lapa, batch 153)

## 1. IDENTITAS
- Situs: Meridian Studio 79 — https://meridianstudio79.example (redirect ke https://meridianstudio79.example)
- Nomor: #763 (fase 2 Lapa)
- Folder: `lapa/Meridian Studio 79/`
- Judul tab homepage: "Interactive Money Museum in Dallas | Meridian Studio 79"

## 2. RINGKASAN
Meridian Studio 79 adalah museum uang interaktif di Dallas (Dealey Plaza, 501 Elm Street). Homepage: hero "Welcome reel" + H1 "Meridian Studio 79, THE MUSEUM OF MONEY IN DALLAS:"; press quotes; intro; 3 exhibit (The Money Wall, The Cash Shower, The Bank); review 4.6 (480+ Google reviews); visit (peta blank); FAQ "IS IT FOR ME?"; info praktis; CTA "Tickets from $16."; plan a visit dengan harga tiket. /pricing dan /careers 404 ("WRONG VAULT."); /blog redirect ke homepage; /about dan /contact live. TIDAK ADA cookie dialog.

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK): logo kuning "Meridian Studio 79" + "MUSEUM OF MONEY", nav "EXHIBITS", "VISIT", "EVENTS", "ABOUT", "CONTACT", tombol pink "TICKETS". Link "Skip to main content" ada di page content.
- www → non-www redirect saat load homepage.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #fafafa (bg), #171717 (teks), #e40014 (merah), #fff5dd, #f2d8e1, #262626, #0a0a0a.
- Font (terminal): Archivo Black (display), Manrope (body), JetBrains Mono, Permanent Marker.
- Ukuran teks tersering (terminal): 10px, 15px, 17px, 22px, 28px, 32px, 42px, 44px, 64px, 72px. Radius: .25rem, 4px. Breakpoint: Tailwind 40/48/64/80/96rem; 640px / 768px. prefers-reduced-motion: 4 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero "Welcome reel": H1 + "DALLAS'S INTERACTIVE MONEY MUSEUM" (body text) + teks intro + tombol "GET TICKETS" / "SEE WHAT'S INSIDE".
2. Press — "WHY TAKE OUR WORD FOR IT?" — "As seen in" + 5 quote pers.
3. Intro — "A HANDS-ON MUSEUM ABOUT MONEY—NO BORING LECTURES." + tombol "PLAN YOUR VISIT" / "EXPLORE THE EXHIBITS".
4. Exhibits — "THE GOOD STUFF INSIDE" / "3 ROOMS OF PURE MO-MONEY MAYHEM" — 3 kartu + "SEE ALL EXHIBITS".
5. Reviews — "WHAT PEOPLE ARE SAYING" — 4.6, 480+ Google reviews, 4 testimoni + "READ ALL REVIEWS".
6. Visit — "WHERE TO FIND US" — badge OPEN 6 DAYS / FREE PARKING / ADA ACCESSIBLE + peta blank + "GET DIRECTIONS" / "SEE FULL HOURS".
7. Questions — "IS IT FOR ME?" — 6 pertanyaan.
8. Practical — "GOOD TO KNOW BEFORE YOU GO".
9. CTA — "SOUNDS LIKE YOUR KIND OF PLACE?" — "Tickets from $16." + "GET TICKETS" / "PLAN A VISIT".
10. Plan a visit — "YOUR VISIT, SORTED." — harga tiket + jam + "GET TICKETS" / "PLAN YOUR VISIT".

## 6. HARGA & STATISTIK
- Ticket $16.00; Members $0.00; Group (4+) $12.00; Kids under 5 $0.00. "Tickets from $16." Mata uang hanya simbol "$"; TIDAK ADA kode mata uang.
- Jam: MON–THU 10AM–6PM; FRI–SAT 10AM–8PM; SUN 10AM–6PM.
- Rating GANDA: 4.6 dengan 480+ Google reviews (section review) vs 4.8 ★★★★★ ON GOOGLE (footer) — keduanya dibangun persis apa adanya.
- Kunjungan: 60–90 menit; museum buka 6 hari seminggu; "Free cancellation up to 24h before".

## 7. DETAIL HOMEPAGE
- H1: "Meridian Studio 79, THE MUSEUM OF MONEY IN DALLAS:" (level 1). Baris di bawahnya "DALLAS'S INTERACTIVE MONEY MUSEUM" adalah body text, BUKAN heading.
- H2 (persis, berurutan): "WHY TAKE OUR WORD FOR IT?"; "A HANDS-ON MUSEUM ABOUT MONEY—NO BORING LECTURES."; "THE GOOD STUFF INSIDE"; "3 ROOMS OF PURE MO-MONEY MAYHEM"; "WHAT PEOPLE ARE SAYING"; "WHERE TO FIND US"; "IS IT FOR ME?"; "GOOD TO KNOW BEFORE YOU GO"; "SOUNDS LIKE YOUR KIND OF PLACE?"; "YOUR VISIT, SORTED."
- Press quotes (pendek, persis): "MONEY, UP CLOSE AND PERSONAL" (Fort Worth Star-Telegram); "A HIDDEN GEM IN THE HEART OF DEALEY PLAZA" (Dallas Morning News); "WE NEED MORE PLACES LIKE THIS" (Texas Monthly); "OUR KIDS TALKED ABOUT IT FOR WEEKS" (CultureMap Dallas); "BOLD, BRIGHT, AND BRILLIANTLY FUN" (Dallas Observer).
- Exhibit: The Money Wall — "A towering wall of giant bills — climb, touch, and spot the fakes."; The Cash Shower — "Jump in the shower and grab the cash while it flies — then learn where it all goes."; The Bank — "Spin the vault dial, stack the coins, and crack the code to open the vault."
- Testimoni: 4 nama — A. Rodriguez; J. Carter; S. Patel; M. Thompson. Teks quote TIDAK dibangun (panel "quote text not verified").
- Peta: area peta tampil sebagai kotak abu-abu kosong, tanpa tile/teks — dibangun sebagai panel berlabel.
- Cookie dialog: TIDAK ADA.
- Loader: TIDAK ADA loader/spinner. Hero awalnya hitam/blank; kartu exhibit mula-mula tampil sebagai blok warna solid (hijau, oranye, ungu) sebelum gambar muncul.
- Video: TIDAK ADA video player / tombol play / kontrol yang terlihat; TIDAK ADA video yang terlihat diputar. Hero region berlabel "Welcome reel": saat load pertama hitam/blank; setelah kembali dari /blog tampil still image interior museum dengan speech bubble "FREE DOM", "POWER!", "OPPORTUNITY". 1 elemen &lt;video&gt; ada di HTML mentah (hero-video, autoplay, muted, loop, playsInline, poster /images/home/hero/portrait.webp) — TIDAK dibangun sebagai video, hanya panel berlabel + dicatat di §12.
- Footer: tagline "The first interactive money museum in Dallas, Texas. Learn how money really works — through play, not lectures."; kolom EXPLORE (Exhibits, Visit, Events, About, Contact), TICKETS (Buy Tickets, Group Visits, Gift Cards, Membership), HOURS (jam + "All hours"), FIND US (501 Elm Street, Suite 100 Dealey Plaza · Dallas, TX 75202; Get Directions), FOLLOW (Instagram, TikTok, YouTube, Facebook); bawah "©2026 Meridian Studio 79 · 4.8 ★★★★★ ON GOOGLE" + "Legal", "Privacy".
- Reload: di-reload 1×; posisi scroll tetap di footer.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Marquee | animation 60s linear infinite marquee ada di CSS | linear | terverifikasi |
| 4 | Tombol/hover | transition transform .3s cubic-bezier(.4,0,.2,1) ada di CSS; duration-100/200/300 ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 5 | Pulse | animation 2s ease-in-out infinite pulse ada di CSS | ease-in-out | terverifikasi |
| 6 | Survey ticket glide | animation 2.8s cubic-bezier(.45,.05,.35,1) infinite survey-ticket-glide ada di CSS | cubic-bezier(.45,.05,.35,1) | terverifikasi |
| 7 | Video hero | 1 <video> di HTML mentah (autoplay, muted, loop, playsInline, poster) | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | hero hitam/blank saat load pertama; kartu exhibit tampil sebagai blok warna sebelum gambar muncul (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Mobile menu hours pulse | animation 1.6s ease-in-out infinite mobile-menu-hours-pulse ada di CSS | ease-in-out | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky dengan tombol pink "TICKETS".
- Hero "Welcome reel": panel berlabel (bukan video).
- Peta: panel berlabel kotak abu-abu kosong.
- Testimoni: panel nama saja ("quote text not verified").
- Rating ganda dicatat di footer build sebagai panel catatan.

## 9. SUBPAGE
- /pricing — 404. H1: "WRONG VAULT." Teks: "That page doesn't exist, or it walked off. Try one of these instead." Link: "BACK TO HOME →", "BUY TICKETS", "PLAN A VISIT". TIDAK ADA harga, TIDAK ADA H2.
- /about — live. H1: "MONEY SHOULD NOT FEEL LIKE HOMEWORK." Intro: "Why we built Meridian Studio 79 — and why it had to be a museum, not a lecture. A place where people can play with money and actually understand it." Teks atas: "Money runs everything in modern life, and most people are taught about it badly or not at all. Schools skip it. Others complicate it. We thought a museum could do better. So we built one." Tombol: "GET TICKETS", "EXPLORE THE EXHIBITS". H2 "WHAT WE BELIEVE" + "Learning by doing", "Honest, not preachy", "For everyone".
- /blog — REDIRECT ke homepage (URL akhir https://meridianstudio79.example judul homepage). blog.html mereplikasi homepage.
- /contact — live. H1: "GOT A QUESTION." Teks: "For anything that isn't in the FAQs below, reach out — a real human will get back to you as soon as we can." H2 "Direct contact information": Email hello@meridianstudio79.example, Phone (214) 555-0110, Address 501 Elm Street, Suite 100 Dealey Plaza, Dallas, TX 75202. Tombol "CONTACT US VIA EMAIL". Heading berikutnya "LOOKING FOR THIS?".
- /careers — 404, identik dengan /pricing (H1 "WRONG VAULT.", teks dan tombol sama).

## 10. FOOTER
- Lihat §7: tagline + 5 kolom + bawah "©2026 Meridian Studio 79 · 4.8 ★★★★★ ON GOOGLE".

## 11. ALUR PENGGUNA
- Hero → Press → Intro → Exhibits → Reviews → Visit → Questions → Practical → CTA → Plan a visit → Footer.
- /pricing, /careers → 404 "WRONG VAULT."; /blog → homepage; /about, /contact → halaman live.

## 12. YANG BELUM PASTI
- 1 elemen &lt;video&gt; di HTML mentah (hero-video, autoplay, muted, loop, playsInline, poster /images/home/hero/portrait.webp) TIDAK terlihat diputar di browser; TIDAK dibangun sebagai video.
- H1 di HTML mentah: "Meridian Studio 79, the Museum of Money in Dallas: Dallas's interactive money museum." — build mengikuti observasi browser (H1 "Meridian Studio 79, THE MUSEUM OF MONEY IN DALLAS:" + baris kedua sebagai body text).
- Rating ganda 4.6 vs 4.8 — keduanya dibangun persis apa adanya; TIDAK dipilih salah satu.
- 0 "cookie" di HTML mentah; TIDAK ADA cookie dialog di browser.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — blog = homepage).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 13.
