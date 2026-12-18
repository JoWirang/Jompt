# SPESIFIKASI REPLIKA — Clearway 84 (#829, Lapa, batch 166)

## 1. IDENTITAS
- Situs: Clearway 84 — https://clearway84.example
- Nomor: #829 (fase 2 Lapa)
- Folder: `lapa/Clearway 84/`
- Judul tab homepage: "Clearway 84 – The Rewards Platform Powering the $125 Billion Gaming Economy"

## 2. RINGKASAN
Clearway 84 adalah platform rewards untuk gaming economy. Homepage: loader hijau fullscreen "Clearway 84" ~5 dtk; H1 "Spend where you love. Get rewarded in the games you love."; wordmark "Clearway 84®"; 4 langkah (Connect, Activate, Spend, Reward); H2 market-size "$125B"; section merchant (kartu hijau + "Activate"), game studio (kartu kuning: Rift Royale, Atlas Terra, Sugar Smash), gamer (kartu pink: R-Coins, Gold Bars, Pocketcoin); strip nama depan testimonial; waitlist; newsletter; footer hitam. /about hidup (H1 "For brands, studios, and gamers.", kata berputar Brands/studios/gamers). /pricing, /blog, /contact, /careers 404 (H1 "404 page not found", tuas "PULL", 0 oktagon oranye). TIDAK ADA harga. TIDAK ADA cookie banner. TIDAK ADA video/iframe. 2 &lt;video&gt; di HTML mentah.

## 3. STRUKTUR NAVIGASI
- Header: logo "Clearway 84®"; "MERCHANTS", "GAME STUDIOS", "GAMERS", "JOIN THE WAITLIST".
- Footer (hitam): "MERCHANTS", "GAME STUDIOS", "GAMERS", "ABOUT", "FAQS"; newsletter field; social icons; "SOC 2 TYPE II"; "CREDITS", "TERMS", "PRIVACY", "TRUST CENTER"; "©2026 Clearway 84 XP, INC."; giant cropped "Clearway 84®".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): krem latar #fafafa; teks #131313; merah #ea384c; biru #3898ec / #0082f3; abu #5d6c7b / #aaadb0. Kartu hijau/kuning/pink (token swatch, nilai hex tidak diekstrak spesifik).
- Font (terminal): Display Grotesk A (primer) + Text Sans B (sekunder).
- Ukuran teks (terminal): 14px (6×), 18px (4×), 12px, 24px, 32px, 38px, 40px, 5rem. Breakpoint: max-width 479 / 767 / 991; min-width 768. Radius: 3px, 4px, .25rem, .5rem, 1rem, 50%, 100%. prefers-reduced-motion: 2 aturan.
- Easing tersering (terminal): ease (24×); cubic-bezier(.625,.05,0,1) 1×; ease-in-out 1×.

## 5. URUTAN SECTION HOMEPAGE
1. Loader hijau fullscreen "Clearway 84" (~5 dtk, konten sudah ada di belakangnya).
2. Hero: H1 "Spend where you love. Get rewarded in the games you love."; foto gamer tersenyum memakai headphone memegang ponsel (cahaya pink/biru) + "Clearway 84®" besar; 4 langkah: Connect, Activate, Spend, Reward. Foto hero mengecil/morph jadi oktagon saat scroll; teks hero bergeser pergi.
3. Market: H2 "THE $125B GAMING ECONOMY RUNS ON Clearway 84."; H2 "Earn rewards on everyday spending. Redeem them in the games you love."
4. Merchant: foto terminal pembayaran + kartu hijau animasi dengan langkah bernomor + tombol "Activate".
5. Game studio: kartu kuning dengan tile game "Rift Royale", "Atlas Terra", "Sugar Smash" + foto orang di depan monitor.
6. Gamer: kartu pink "R-Coins", "Gold Bars", "Pocketcoin" + foto wanita ber-headphone memegang controller.
7. Testimonial: strip nama depan saja (52 nama, tanpa nama belakang).
8. Waitlist (H2 "Ready to level up your spend?"); newsletter (H2 "Stay in the game."); footer hitam.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun. "$125B" adalah klaim ukuran pasar di judul/H2, BUKAN harga. "$1,000+" hanya muncul dalam klaim ringkasan tentang penghasilan tahunan gamer.
- TIDAK ADA statistik angka lain yang dicatat.

## 7. DETAIL HOMEPAGE
- H1: "Spend where you love. Get rewarded in the games you love."
- H2 (tepat): "THE $125B GAMING ECONOMY RUNS ON Clearway 84."; "Earn rewards on everyday spending. Redeem them in the games you love."; "For the Game Studio"; "For the Gamer"; "Ready to level up your spend?"; "Stay in the game."
- Loading/animation: loader hijau fullscreen ~5 dtk; foto hero morph jadi oktagon saat scroll; section reveal saat scroll dengan kartu merchant/studio/gamer animasi; foto oktagon game-studio sempat menutupi navigasi atas dan link "MERCHANTS" di satu posisi scroll; kartu merchant menunjukkan placeholder persegi kosong samar di atas/bawah "Activate" (state mock-up animasi); gap krem kosong besar antar section di beberapa posisi scroll (terutama sebelum "For the Game Studio" dan "For the Gamer") — konsisten dengan spacing animasi scroll, bukan konten hilang.
- Images: di setiap cek, 0 pending, 0 unavailable; tidak ada ikon gambar rusak.
- Reload: satu reload dari footer; halaman kembali di footer (bukan atas), konten sama, tanpa error.
- Cookie banner: TIDAK ADA di halaman mana pun.
- Video/iframe: TIDAK ADA yang terdeteksi; visual berupa foto diam, kartu berwarna, dan mock-up UI animasi. 2 &lt;video&gt; di HTML mentah.
- Testimonial: strip nama depan saja (52 nama); prose tidak dikutip.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader hijau fullscreen | loader hijau fullscreen ~5 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Foto hero morph jadi oktagon saat scroll | morph saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Section reveal + kartu animasi saat scroll | reveal saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | GradientAnimation 10s (CSS) | animation GradientAnimation 10s ease infinite ada di CSS | ease | terverifikasi |
| 5 | GradientAnimation 5s (CSS) | animation GradientAnimation 5s ease infinite ada di CSS | ease | terverifikasi |
| 6 | Spin (CSS) | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 7 | Transition (CSS) | transition-duration .2s (10×), .3s (4×) ada di CSS | ease (24×, tersering) | terverifikasi |
| 8 | Video di HTML mentah | 2 <video> di HTML mentah; tidak ada video yang terlihat di browser | tidak tercatat | terverifikasi |
| 9 | Kata berputar "Brands"/studios/gamers (/about) | kata berputar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | prefers-reduced-motion (CSS) | prefers-reduced-motion: reduce ada (2 aturan) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader hijau hilang setelah ~5 dtk (interaksi replika — JS).
- Kata berputar "Brands"/"Studios"/"Gamers" di /about (interaksi replika — JS).
- Foto hero berubah radius saat scroll (interaksi replika — JS).
- Tombol "Activate", "JOIN THE WAITLIST" (statis).
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404. Title "Clearway 84 | Page Not Found"; H1 "404 page not found"; teks "The page you’re looking for could not be found." + tuas "PULL". Tanpa redirect; URL tetap di /pricing. TIDAK ADA harga.
- /about — hidup. Title "About Clearway 84 – Partner Platform for Brands, Studios & Gamers". H1 "For brands, studios, and gamers." H2: "The team behind Clearway 84."; "Built to move money. Built for the game."; "What we believe."; "Where we’re headed." Visual atas: foto full-bleed orang membayar dengan kartu di terminal sambil memegang kotak pizza; pill kecil "FOR" + kata sangat besar "Brands" dalam outline oval oranye-kuning (kata berputar lewat brands/studios/gamers). Label: "Play to Earn.", "Game On.", "Own the Game." 1 gambar decoded, 0 pending, 0 unavailable. TIDAK ADA cookie banner, video, atau harga di atas.
- /blog — 404, sama persis dengan /pricing.
- /contact — 404, sama persis dengan /pricing.
- /careers — 404, sama persis dengan /pricing. Visual 404: "404" sangat besar dengan oktagon oranye sebagai "0" di latar krem.

## 10. FOOTER
- Lihat §3. Footer hitam; "SOC 2 TYPE II"; "©2026 Clearway 84 XP, INC."; giant cropped "Clearway 84®".

## 11. ALUR PENGGUNA
- / → homepage. /about → halaman about. /pricing, /blog, /contact, /careers → template 404 yang sama.

## 12. YANG BELUM PASTI
- H1 di HTML mentah: "The rewards platform built for the $125+ Billion gaming economy." — BERBEDA dengan H1 browser "Spend where you love. Get rewarded in the games you love." Build mengikuti H1 browser; varian mentah dicatat di sini.
- 2 &lt;video&gt; di HTML mentah; 4 &lt;img&gt;; 0 iframe; 0 "USD"; 0 "loader"; 0 "cookie".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 12.
