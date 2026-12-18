# PROMPT FINAL — Bramble Labs 93 (#750, Lapa, batch 150)

Replika situs Bramble Labs 93 (https://bramblelabs93.example) — sonic branding, music & Bramble Labs 93 design studio, London dan New York. Biru dominan #0047FF, teks #0D0D0F, latar #F1F0EC. Font-family tidak tercatat di HTML/CSS (system stack). H1: "A sonic branding, music and Bramble Labs 93 design studio based in London and New York." Hero: banner biru besar "Bramble Labs 93"; video hero TERLIHAT BERMAIN muted (panel berlabel — aturan 0 <video>); baris berputar "We create anthems for football." / "We make brands Bramble Labs 93 unmistakable." / "We write songs for the world's biggest stages." / "We turn ideas into Bramble Labs 93 people remember."; intro "From first sketch to final mix, we write the music, design the Bramble Labs 93 and build the sonic identity, all in-house at our studio in Shoreditch."; link "Watch the showreel", "Explore the work", "Scroll to explore", tombol "Bramble Labs 93 on". Header hide-on-scroll-down / show-on-scroll-up: logo "Bramble Labs 93", nav Work/Services/Studio/Insights/Originals/Contact, tombol "Bramble Labs 93 off" + "Let's talk". Section: "Trusted by" (Nike, FIFA, NBA, UEFA, NFL, BBC, Sky Sports, Virgin, Google, Amazon, Mercedes-Benz, Pepsi), "Selected work" (8 kartu), "Hear the work" ("Play a sonic logo to hear what makes it work." — 8 kartu + tombol Play; durasi contoh 0:04/0:07/0:03, penugasan per kartu tidak tercatat), "What we do" (6 layanan), "How we work" (01 Discover, 02 Design, 03 Produce, 04 Deliver), "Inside the studio" / "Who we are", "Insights" (3 artikel), "Bramble Labs 93 Originals" (4 kartu), footer CTA "Let's make something worth hearing." + "Start a project". Dialog cookie kiri bawah (Accept All / Reject All / Customise) — dialog "Cookie choices" KEDUA TIDAK dibangun. Footer biru radius 22px: Sitemap, Socials, Let's talk, alamat London/New York, "+44 203 034 0109", jam lokal statis observasi pertama (London 03:04, New York 22:04), "© 2026 Bramble Labs 93", "Made with ♥ in London & New York". TIDAK ADA harga. /pricing dan /careers 404 polos (H1 "This page has moved or no longer exists.", "404" di atasnya). /about, /blog, /contact live dengan H1 masing-masing.

## STRUKTUR HOMEPAGE
1. Header (logo "Bramble Labs 93" + nav pill + "Bramble Labs 93 off" / "Let's talk") — hide saat scroll ke bawah.
2. Hero — banner biru "Bramble Labs 93", panel video berlabel, H1, baris berputar, intro, tombol.
3. "Trusted by" — 12 klien.
4. "Selected work" — 8 kartu + "See all work".
5. "Hear the work" — 8 kartu sonic logo + "Listen to every sonic logo".
6. "What we do" — 6 layanan + "Explore services".
7. "How we work" — 4 langkah + "How we work".
8. "Inside the studio" / "Who we are" — "Meet the team", "More about the studio".
9. "Insights" — 3 artikel + "Read all insights".
10. "Bramble Labs 93 Originals" — 4 kartu + "Explore Originals".
11. Footer biru + dialog cookie kiri bawah.

## SUB-HALAMAN
- /pricing, /careers: 404 putih polos — "404", H1 "This page has moved or no longer exists.", "Try the work, the insights or the home page." Tanpa header/footer/cookie dialog.
- /about: eyebrow "Studio", H1 "An independent, in-house team of composers and Bramble Labs 93 designers.", intro Shoreditch, tanpa H2 di atas.
- /blog: H1 "Notes on sonic branding, music and Bramble Labs 93.", filter "All 23 / Sonic Branding 6 / Sports 4 / Music 7 / Bramble Labs 93 Design 3 / Studio 4", H2 "Sonic Branding for Sports Brands".
- /contact: eyebrow "Contact", H1 "Tell us what you're making.", "Send the brief, the timings and anything we should hear.", hello@bramblelabs93.example, "Book a call", "Copy address", alamat London/New York, "+44 203 034 0109", hello@bramblelabs93.example, jam lokal London 03:07 / New York 22:07.

## ATURAN
- Tulis semua copy dari teks laporan inspeksi; yang tidak tercatat, tulis "tidak tercatat" / panel catatan — jangan karang.
- Jangan pernah invent kata-kata testimoni/quote.
- Jangan membangun <h1> di halaman yang tidak punya H1 live (semua 6 halaman Bramble Labs 93 punya H1 — masing-masing 1).
- 0 tag <video>, 0 tag <img>, 0 inline <script>; video = panel berlabel; jangan ada literal \uXXXX atau backslash nyasar.
- Jangan generate gambar preview.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero reel video | 6 <video> di HTML mentah (hero reel autoplay muted loop playsinline); video terlihat bermain (muted) di browser | tidak tercatat | terverifikasi |
| 2 | Reel scroll zoom (msReel) | scroll-driven (view-timeline, animation-range contain 0%–60%); tanpa durasi tetap | linear | terverifikasi |
| 3 | Split columns hover | 1100ms (transition:flex 1100ms cubic-bezier(.16,1,.3,1), filter 700ms) | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 4 | Card hover (.mocov) | 900ms (transition:transform 900ms cubic-bezier(.16,1,.3,1)) | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 5 | Header hide/show | header sembunyi saat scroll ke bawah, muncul lagi saat scroll ke atas (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | terverifikasi |
| 6 | Cookie dialog | dialog cookie kiri bawah teramati di browser (Accept All / Reject All / Customise); 7 "cookie" di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati | tidak tercatat | tidak terverifikasi |
| 8 | H1 stagger (--d) | 620ms/700ms/900ms/1000ms (--d inline di HTML, stagger reveal) | tidak tercatat | terverifikasi |
| 9 | Progress bar (abBar) | 3600ms (animation:abBarA/abBarB 3600ms linear both) | linear | terverifikasi |
| 10 | Nav menu dropdown | 220ms/300ms (transition:opacity 220ms, transform 300ms di CSS) | tidak tercatat | terverifikasi |

- §8A counts: 10 baris (9V/0B/1X); sel Durasi/Easing terisi: 14.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs93.example — dicek terminal 28 Nov 2026, homepage 98.501 byte, CSS 1 file brand.css 1.721 karakter + 4 blok <style> inline 8.352 karakter.
- Font: font-family TIDAK ditemukan di HTML/CSS (tidak tercatat).
- Warna token: biru #0047FF (dominan, footer/curtain), teks #0D0D0F, abu #66666B/#6E6E73, latar #F1F0EC/#EEEDE9/#DFDDD7, #006BFF, #06A07A, #0BBF8A, #f5b402.
- Durasi & easing: .mocov transform 900ms cubic-bezier(.16,1,.3,1); .split .col flex 1100ms cubic-bezier(.16,1,.3,1), filter 700ms; .split video transform 1600ms cubic-bezier(.16,1,.3,1); copy opacity 500ms 200ms, transform 800ms 200ms cubic-bezier(.16,1,.3,1); nav menu opacity 220ms, transform 300ms; .ag-n color 300ms; .hpz background/color 250ms; abBarA/abBarB 3600ms linear both; msReel scroll-driven (view-timeline, animation-range contain 0%–60%, tanpa durasi tetap); stagger --d 620ms/700ms/900ms/1000ms inline di HTML. Easing tersering: cubic-bezier(.16,1,.3,1).
- Layout & mobile: breakpoint max-width 700px, 760px; max-aspect-ratio 4/5; footer margin clamp(80px,12vh,160px), radius 22px (16px di ≤700px); H1 mobile clamp(30px,8.6vw,36px); heading clamp(30px,3.4vw,58px) s.d. clamp(40px,5vw,88px).
- H1 ada di HTML mentah (`<h1 class="lab hm1" style="margin:0;font-weight:400">`). 6 <video> (autoplay muted loop playsinline), 28 <img>, 0 "loader", 7 "cookie" di HTML mentah.
- Folder /tmp/molecular-sound-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
