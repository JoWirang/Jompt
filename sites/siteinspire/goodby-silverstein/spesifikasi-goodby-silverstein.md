# Spesifikasi — Vespera 68 (#897, SiteInspire, batch 180)

Replika 1:1 homepage Vespera 68 & Partners (https://vespera68.example) + 5 sub-halaman, dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Vespera 68 & Partners (GS&P) — agensi. Judul tab homepage: "Vespera 68 & Partners".
- Homepage: header hanya logo "GS&P" + tombol "Menu"; hero carousel 10 slide (slide 1 Smithsonian / Unhidden Heroines, tetap di slide 1); 9 proyek dengan H2 tagline + panel video; footer putih dengan kontak SF + NY.
- Sub-halaman: /pricing, /blog, /contact 404 (hanya "404" putih besar di latar gelap); /about live (H1 "ABOUT" + H2 "WE CREATE MASS INTIMACY" + video "Mass Intimacy"); /careers live (H1 "CAREERS").
- Cookie banner (teks persis + 3 tombol) terlihat di /about, /blog, /contact, /careers — TIDAK di homepage maupun /pricing. Tidak pernah didismiss.
- TIDAK ADA harga. TIDAK ADA testimoni. H2 "LOADING" adalah indikator loading, BUKAN konten.

## §2 Navigasi
- Header: logo "GS&P" (kiri atas) + tombol "Menu" (kanan atas). Tautan menu di struktur (tidak terlihat karena menu tidak dibuka): About, Work, Communities, Design, Labs, Elevel, Brand Camp, News, Careers, Academy.
- Footer: wordmark "Vespera 68 & PARTNERS"; SF, NY; NEW BUSINESS, PUBLIC RELATIONS, SOCIAL, JOBS; tautan "Cookie Policy"; sosial Facebook, Instagram, Twitter.

## §3 Homepage
- H1: "Vespera 68 & Partners" — HANYA struktur (tidak terlihat; header terlihat hanya logo "GS&P"). Dibangun sebagai H1 structure-only + catatan di §12.
- Hero carousel 10 slide; slide 1: figur raksasa animasi "POLLY COOPER" di samping Washington Monument, caption "Smithsonian" / "Unhidden Heroines". Kontrol: "1 / 10" sampai "10 / 10", "Go to slide 1" sampai "Go to slide 10", "Arrow Down". Slide ke-10 tanpa label — jangan invent label.
- Overlay "LOADING" samar di atas hero saat pertama load, lalu memudar — indikator loading, bukan konten.
- 9 proyek (tanpa tahun/kategori; tiap entri hanya nama + tagline H2):
  1. Xfinity — "Jurassic Park" — H2 "JURASSIC PARK WORKS THANKS TO XFINITY" — frame: man in a hat
  2. Smithsonian — "Unhidden Heroines" — H2 "SMITHSONIAN REVEAL HISTORY’S UNHIDDEN HEROINES" — frame: five animated women on purple
  3. Comcast Business — "Comcast Business Sportsverse" — H2 "LIEV SCHREIBER TAKES THE HELM FOR COMCAST BUSINESS" — frame: Liev Schreiber, man in a stadium
  4. Doritos — "Telethon for Hawkins" — H2 "DORITOS HOSTS 80S TELETHON FOR STRANGER THINGS RESIDENTS" — frame: red room
  5. Xfinity — "Frankenstein" — H2 "DR. FRANKENSTEIN'S MONSTER FINDS HIS SPARK WITH XFINITY." — frame: the monster
  6. Cheetos — "Cheetos x Thing" — H2 "INSTEAD OF A SPOKESPERSON, CHEETOS HIRED A SPOKESHAND" — frame: Times Square billboard
  7. The Dalí Museum — "Giraffes on Horseback Salad" — H2 "A SURREALIST FILM, 100% AI-GENERATED, BRINGING DALÍ’S UNMADE VISION TO LIFE." — frame: surreal mirrored faces and giraffes
  8. Mountain Dew — "Kiss from a Lime" — H2 "MTN DEW, BECKY G, AND SEAL LIKE YOU’VE NEVER SEEN HIM." — frame: Seal as a seal on a rock
  9. Cheetos — "Other Hand" — H2 "99% OF PEOPLE EAT CHEETOS WITH THEIR DOMINANT HAND." — frame: hands eating Cheetos
- Video: 9 tombol Play; 6 dengan kontrol video lengkap (Play/Pause, Volume, Fullscreen, 00:00 / 00:00); 3 sisanya (Comcast Business, Cheetos x Thing, Cheetos Other Hand) hanya tautan dengan Play Button. Semua menunjukkan 00:00 / 00:00 — tidak ada yang diputar. 0 iframe.
- Area video hitam sementara (belum render) bersifat transient — frame muncul kemudian.

## §4 /pricing — 404
- H1 "404" terlihat (putih besar di latar gelap) + H1 structure-only "Vespera 68 & Partners". TIDAK ADA H2, TIDAK ADA copy intro. Logo "GS&P" + tombol Menu di atas; footer biasa di struktur bawah. Cookie banner TIDAK terlihat di screenshot /pricing saat disampling.

## §5 /about — LIVE
- H1 terlihat "ABOUT" (raksasa, latar gelap) + H1 struktur "About - Vespera 68 & Partners". TIDAK ADA paragraf intro di atas — hanya kata "ABOUT" raksasa, panah bawah, dan cookie banner.
- Di bawah hero: H2 "WE CREATE MASS INTIMACY" + video berlabel "Mass Intimacy" (1 video player, kontrol lengkap, tidak diputar).
- Struktur di bawah top mencantumkan seksi "LEADERSHIP" dan "OUR CLIENTS" — di bawah top, tidak dibaca sebagai bagian cek top-only; dicatat saja.

## §6 /blog — 404
- H1 "404" terlihat + H1 structure-only "Vespera 68 & Partners". TIDAK ADA H2/copy intro. Sepertiga atas viewport berupa pita putih kosong di atas blok "404" gelap, dan teks "LOADING" abu-abu menimpa "404" di screenshot — transient loading state, bukan gambar hilang. Cookie banner terlihat.

## §7 /contact — 404
- H1 "404" terlihat + H1 structure-only "Vespera 68 & Partners". TIDAK ADA H2/copy intro. "404" dan cookie banner render penuh.

## §8 /careers — LIVE
- H1 terlihat "CAREERS" + H1 struktur "Careers - Vespera 68 & Partners". TIDAK ADA H2/copy intro di atas — hanya kata "CAREERS" raksasa, panah bawah, dan cookie banner. 0 video, 0 iframe di atas.

## §9 Animasi & timing
- fade-out 1s ease-out; first-span/second-span .25s cubic-bezier(0.5,0,0.2,1) alternate; rotation 1s linear infinite; scrollDown 1s ease-in-out 0.2s alternate backwards (semua dari CSS).
- Keyframes blink, pulse, spin terdefinisi di CSS tapi TIDAK ADA pemakaian animation-nya — tidak dipakai.
- Transisi: .25s cubic-bezier(0.5,0,0.2,1) tersering (×59), .5s, .7s, 1s; 200ms transform/left/right/top; 300ms opacity.
- Carousel: TIDAK ganti slide selama observasi (tetap slide 1, termasuk setelah reload). Heading dan seksi video ter-reveal saat di-scroll. "LOADING" memudar saat hero render. Tidak ada auto-advance, animated headline, atau gerakan lain yang teramati. Durasi tidak diukur di browser.

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | Fade-out | 1s (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 2 | First-span / second-span | .25s (terukur di CSS) | cubic-bezier(0.5,0,0.2,1) (terukur di CSS) | Terverifikasi |
| 3 | Rotation | 1s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 4 | ScrollDown | 1s, delay 0.2s (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 5 | Transisi umum | .25s (terukur di CSS) | cubic-bezier(0.5,0,0.2,1) (terukur di CSS) | Terverifikasi |
| 6 | Transisi transform/opacity | .5s / .7s / 1s (terukur di CSS) | cubic-bezier(0.5,0,0.2,1) (terukur di CSS) | Terverifikasi |
| 7 | Hero carousel (10 slide) | carousel, interval tidak diketahui — tetap di slide 1 selama observasi (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 8 | Reveal heading/video saat scroll | reveal saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 9 | 18 <video> di HTML mentah | 18 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 29 <img> di HTML mentah | 29 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: homepage 9 tombol Play (6 kontrol lengkap, 3 tautan Play Button); /about 1 video "Mass Intimacy"; 404 dan /careers 0 video. Semua sebagai panel berlabel; tidak ada yang diputar.
- Iframe: 0 di semua halaman yang disampling (browser). 1 &lt;iframe&gt; di HTML mentah homepage = GTM noscript saja (lihat §12).
- Gambar: hero sempat tertutup overlay "LOADING" lalu render penuh; area video hitam transient sebelum frame muncul.

## §11 Form & kontak
- Tidak ada form di halaman yang diobservasi.
- Kontak: hello@vespera68.example (New Business — Cory Berger, Chief Growth Officer), hello@vespera68.example (Public Relations — Meredith Vellines, Head of Communications), hello@vespera68.example (Jobs). TIDAK ADA email kontak umum.
- Alamat: SF 45 Fremont Street, San Francisco, CA 94105, Tel (415) 392-0669; NY 622 Third Ave, Floor 19, Manhattan, NY 10017 (TIDAK ADA telp NY).

## §12 Catatan & temuan
- RAW vs BROWSER (menunggu Moy): (1) 18 &lt;video&gt; di HTML mentah (file Vimeo mp4) vs 9 tombol Play + 1 video /about di browser (hitungan browser berbasis kontrol, bukan tag); (2) 1 &lt;iframe&gt; di HTML mentah = GTM noscript (display:none) vs 0 iframe di browser; (3) 29 &lt;img&gt; mentah; (4) 1 &lt;h1&gt; mentah vs H1 struktur + H1 "404"/"ABOUT"/"CAREERS" per halaman di browser.
- H1 "Vespera 68 & Partners" structure-only — dibangun sebagai H1 tersembunyi (sr-only) + catatan.
- H2 "LOADING" adalah indikator loading, BUKAN konten — tidak dibangun sebagai heading konten.
- Cookie banner teks persis: "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." Tombol: "Cookies Settings", "Reject All", "Accept All Cookies". Banner pil gelap dengan ikon cookie, melintang di atas halaman. Tidak pernah didismiss.
- TIDAK ADA mata uang "USD" di situs ini (0 di HTML mentah).
- H1 per halaman: index 1, pricing 2, about 2, blog 2, contact 2, careers 2.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13.
