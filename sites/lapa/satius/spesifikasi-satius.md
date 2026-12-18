# SPESIFIKASI REPLIKA — Vespera 56 (#802, Lapa, batch 161)

## 1. IDENTITAS
- Situs: Vespera 56 — https://vespera56.example
- Nomor: #802 (fase 2 Lapa)
- Folder: `lapa/Vespera 56/`
- Judul tab homepage: "Vespera 56 – The Renaissance of Community"

## 2. RINGKASAN
Vespera 56 adalah private member's club ("THE PRIVATE MEMBER'S CLUB OF THE DIGITAL AGE") dengan delapan realm pengalaman dan empat tier membership Poem 03/02/01/00. Homepage: hero H1 "the RENAISSANCE of community" dengan loader lambat (~15 detik) dan hero pinned parallax; enam member story (nama diulang ×5 di page text — dibangun SEKALI saja); FAQ 6 item; daftar kota terpotong di "M…". /pricing live TANPA H1; /blog live TANPA H1 (7 artikel); /about, /contact, /careers 404 "Page Not Found" (H3). Cookie banner hijau pucat/krem di homepage, /pricing, /blog (tidak ada di halaman 404). TIDAK ADA video teramati di browser — 1 &lt;video&gt; ada di HTML mentah (tidak dibangun sebagai video). Widget Cloudflare hanya di page data — TIDAK dibangun.

## 3. STRUKTUR NAVIGASI
- Header: logo "Vespera 56"; link "ABOUT", "MEMBERSHIP", "FAQ", "BLOG", "EN / ES", "Join the Waitlist".
- Footer: "Join the RENAISSANCE", field "Email address", tombol "Join Waitlist" (ditampilkan disabled), "hello@vespera56.example", "© 2025 Vespera 56", "Privacy & Cookie Policy", "Terms of Service".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow + slick): oranye #f13f07, #ef9688, #e9a09f; krem #ebefdd, #e3ddca, #f6f0e0; coklat gelap (latar halaman, nilai pasti tidak tercatat di CSS — latar gelap teramati di browser).
- Font (terminal): "Kalice", "SF Pro Display".
- Ukuran teks tersering (terminal): 1rem, .75rem, 1.25rem, 1.5rem. Breakpoint Webflow: 991/767/479. Container max-width 1365px. Radius tersering 50%, 2rem, 4rem.
- Easing tersering (terminal): ease-out (28×), ease (26×), ease-in-out (8×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero (pinned, parallax): H1 "the RENAISSANCE of community"; tagline "THE PRIVATE MEMBER'S CLUB OF THE DIGITAL AGE"; panel berlabel collage foto tepi (bangunan dengan awning, dessert, beach lounger, tennis court, laut); tombol "Join the Waitlist".
2. Intro: H2 "In a world where digital connections have replaced meaningful encounters, Vespera 56 is rekindling the art of authentic community."; copy ringkasan: "We're creating spaces where genuine relationships flourish, conversations flow naturally, and lasting connections are forged through shared experiences."; "Vespera 56 is built for those who value depth over display."; "Vespera 56 isn't about finding a place — it's about knowing where to be."; "Our platform hosts eight realms of experience."; "These aren't events. They're chapters in your story."
3. Realms: H2 "Explore venues that DEFINE CULTURE" — hanya realm "Art 01" yang bernama ("Intimate viewings and artist-led encounters"); 7 realm lain TIDAK bernama — tidak dibangun.
4. H2 "Find the ones WHO MOVE YOU" + H2 "Encounters that BUILD LEGACY".
5. Membership: H2 "Select your MEMBERSHIP" — "Poem 03" €88 ("Your entry into a more intentional way of living."); "Poem 02" €128 ("A refined balance of access and intention."); "Poem 01" €188 ("For those who move at the highest frequency."); "Poem 00" €888 ("Your world, reimagined through intention and alignment."). Link "Compare all memberships".
6. Member stories: H2 "Member STORIES" — 6 nama SEKALI: "MATTEO S." — "Poem 03 Member" — "Rome, Italy"; "ADRI M." — "Poem 03 Member" — "Mallorca, Spain"; "NOELIA O." — "Poem 03 Member" — "Barcelona, Spain"; "FAHAD I." — "Poem 01 Member" — "Riyadh, Saudi Arabia"; "NATALIA H." — "Poem 03 Member" — "Maastricht, Netherlands"; "RAPHAEL S." — "Poem 01 Member" — "St. Tropez, Fance" [dieja "Fance" seperti tampil].
7. FAQ: H2 "Common QUESTIONS" — 01 "What is Vespera 56?", 02 "How does Vespera 56 work?", 03 "Who is Vespera 56 for?", 04 "What cities is Vespera 56 available in?", 05 "Can I use Vespera 56 while traveling?", 06 "Will Vespera 56 expand to more cities?"; "See all questions". (Jawaban tidak tercatat di laporan.)
8. Kota: "Amsterdam, Andorra, Barcelona, Cannes, Copenhagen, Florence, Formentera, Ibiza, Lake Como, London, M…" — terpotong, TIDAK dilengkapi.
9. Footer: H2 "Join the RENAISSANCE".

## 6. HARGA & STATISTIK
- Homepage: "88€", "128€", "188€", "888€" (Poem 03/02/01/00; tanpa "/MO").
- /pricing: Monthly "€88 /MO", "€128 /MO", "€188 /MO", "€888 /MO"; Annually "€78 /MO", "€118 /MO", "€178 /MO", "€808 /MO". Tulis apa adanya (€).
- TIDAK ADA statistik numerik lain.

## 7. DETAIL HOMEPAGE
- H1: "the RENAISSANCE of community" (di raw HTML terpecah dalam 3 span: "the" / "RENAISSANCE" / "of community").
- H2: "In a world where digital connections have replaced meaningful encounters, Vespera 56 is rekindling the art of authentic community."; "Find the ones WHO MOVE YOU"; "Explore venues that DEFINE CULTURE"; "Encounters that BUILD LEGACY"; "Select your MEMBERSHIP"; "Member STORIES"; "Common QUESTIONS"; "Join the RENAISSANCE".
- Loading: load pertama dan setelah reload, screenshot atas berupa area kosong gelap maroon/hitam hampir seluruhnya (0 gambar decoded, 0 pending, 0 unavailable; setelah reload hanya dua titik oranye kecil). Setelah menunggu 15 detik di tab homepage baru, hero render penuh (10 gambar decoded). Setelah 5 scroll 0,7 layar hero tetap tampil, pinned, foto tepi bergeser (scroll-driven / parallax). Setelah beberapa scroll, tab berhenti mengembalikan tampilan ("browser_error" / scroll deadline) di 4 tab homepage berturut-turut; pulih dengan membuka tab baru. Page text mengulang dua baris gambar (7 gambar ×5, 8 gambar ×11) dan enam member story ×5 — konsisten dengan looping marquee/carousel, gerakan tidak terkonfirmasi dari still.
- Cookie banner: teks "By clicking "Accept All Cookies", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information."; tombol "Preferences", "Deny", "Accept", tombol tutup "×". Banner hijau pucat/krem di bawah layar. Tidak ada di page text saat load pertama; muncul setelah scroll/menunggu. Tidak ditutup saat observasi.
- Cloudflare widget di page data ("Verification failed" / "Troubleshoot", "Verifying…" / "Stuck?") — TIDAK dibangun (hanya di page data, tidak tampil sebagai overlay di screenshot).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero loader (~15 detik) | hero render setelah ~15 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Hero pinned parallax | foto tepi bergeser saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Text fade (textFade) | animation textFade 2s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 4 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Transitions | transition all .2s/.3s/.4s ease-out ada di CSS; ease-out tersering (28×) | ease-out | terverifikasi |
| 6 | Loader /blog | render setelah ~10 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Loader /pricing | layar oranye lalu render setelah jeda singkat; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Video | 1 <video> di HTML mentah (autoplay, loop, muted, playsinline); tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 9 | Gambar | 1 gambar pending di /blog lalu 0; homepage 0 pending, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Baris gambar/member story berulang | pengulangan baris konsisten dengan marquee; gerakan tidak terkonfirmasi dari still | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Toggle MONTHLY/ANNUALLY di /pricing (MONTHLY terpilih, oranye).
- FAQ: 6 tombol pertanyaan; jawaban tidak tercatat — tombol menampilkan panel catatan.
- Cookie banner: tombol "Accept"/"Deny"/"Preferences"/"×" menutup banner (interaksi replika).
- Tombol "Join Waitlist" di footer ditampilkan disabled (seperti observasi).
- Hero pinned: bagian hero tetap di tempat saat scroll (CSS position sticky) dengan foto tepi bergeser.
- Semua foto sebagai panel berlabel; video sebagai panel berlabel.

## 9. SUBPAGE
- /pricing — TIDAK ADA H1. H2 "Membership TIERS", "Join the RENAISSANCE". H3 "POEM 03", "POEM 02", "POEM 01", "POEM 00". Toggle "MONTHLY" (terpilih, oranye) / "ANNUALLY". Baris tabel: "Venue access", "Encounters", "Concierge services", "Social features", "Influencer lists", "Priority access", "Exclusive events", "Upgrade perks". Nilai ringkasan: "Category 03", "Category 03 & 02", "Category 03, 02 & 01", "All categories"; "No experiences", "2-4 per year", "All 8 experiences", "All experiences & exclusive curated experiences"; "12/7 chat based concierge", "Private concierge services"; "Follow 5 collections per month" / "DM 5 members per month" naik hingga unlimited di tier atas. Harga: Monthly "€88 /MO", "€128 /MO", "€188 /MO", "€888 /MO"; Annually "€78 /MO", "€118 /MO", "€178 /MO", "€808 /MO". Loading: screenshot pertama layar oranye solid dengan logo "S" hitam kecil di tengah; setelah jeda singkat render penuh di latar coklat gelap, "Membership TIERS" oranye dan empat harga putih. Cookie banner sama seperti homepage.
- /about — 404. TIDAK ADA H1/H2. Heading level 3 "Page Not Found"; teks "The page you are looking for doesn't exist or has been moved"; tombol "Go Home". Screenshot: sebagian besar kosong coklat gelap, ikon file/"!" abu-abu, teks "Page Not Found" oranye dan tombol "Go Home" oranye di tengah; tidak ada navigasi, cookie banner, video/iframe.
- /blog — TIDAK ADA H1. H2 "The Vespera 56 JOURNAL". H3 (artikel): "What is Vespera 56?" — "April 29, 2025"; "Why we built Vespera 56?" — "April 29, 2025"; "How we curate at Vespera 56" — "April 29, 2025"; "Why networking feels broken" — "May 19, 2025"; "Living offline in a hyperconnected world" — "May 20, 2025"; "What really matters in a connected world" — "May 20, 2025"; "The philosophy behind Vespera 56 membership" — "May 20, 2025". Filter: "ALL" (terpilih, oranye), "HIGHLIGHTED", "VENUES", "ENCOUNTERS", "COMMUNITY", "INSIDE Vespera 56". TIDAK ADA harga. Loading: screenshot pertama layar oranye solid; 3 gambar decoded, 1 pending di (19, 623), ukuran 446 × 533 piksel sumber. Setelah menunggu 10 detik render penuh: latar coklat gelap, "The Vespera 56 JOURNAL" oranye, filter, dan empat foto artikel terlihat di bawah (laut/batu, sosok di tepi kolam, wanita di jendela, dinding batu); 4 gambar decoded, 0 pending. Cookie banner sama seperti homepage.
- /contact — 404, sama seperti /about.
- /careers — 404, sama seperti /about.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Hero → intro → realms → membership → member stories → FAQ → kota → footer. /pricing dan /blog live; /about, /contact, /careers 404.

## 12. YANG BELUM PASTI
- Hanya realm "Art 01" yang bernama; 7 realm lain tidak bernama — tidak dibangun.
- Daftar kota terpotong di "M…" — tidak dilengkapi.
- 1 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, Webflow, dengan poster) — tidak teramati di browser, tidak dibangun sebagai video. 1 iframe = googletagmanager ns.html (tersembunyi, 0×0) — tidak dibangun. 12 "cookie"; 0 "loader"; 0 "USD".
- H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 10.
