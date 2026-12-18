# SPESIFIKASI REPLIKA — SynthDrive 26 (#875, SiteInspire, batch 175)

## 1. IDENTITAS
- Situs: SynthDrive 26 — https://synthdrive26.example
- Nomor: #875 (fase 2 SiteInspire)
- Folder: `siteinspire/stink-studios/`
- Judul tab homepage: "SynthDrive 26 | SynthDrive 26"

## 2. RINGKASAN
SynthDrive 26 adalah studio kreatif global; homepage DUA varian visual (first load: wordmark SynthDrive 26 outline besar + H1 terlihat; setelah reload: grid ikon garis putih di hitam, H1 di struktur tapi tidak terlihat di top), H1 "We're a global creative studio. From the thinking to the making, it all happens in-house.", TANPA H2, /pricing dan /blog 404 (H1 "404: Page not found." hanya di struktur), /about TANPA H1, /contact TANPA H1 (4 kota + jam lokal live + email, TANPA telepon), /careers TANPA H1 ("We don't have any openings right now. Check back soon!" + peringatan penipuan lowongan). Highlight reel "Unable to play media." = panel. /about /contact /careers pertama "Loading website" layar abu-abu lalu termuat setelah 10 detik (slow load, bukan failure). 0 HTML image decoded di homepage. TANPA harga, TANPA testimoni, TANPA iframe. Cookie banner hitam kiri-bawah di semua halaman, TIDAK didismiss.

## 3. STRUKTUR NAVIGASI
- Header: brand "SynthDrive 26" + nav Work / About / News / Contact.
- Footer: link "2024 impact report", "Our values", "Code of conduct", "Privacy policy", "Careers", "Instagram", "LinkedIn", "Twitter" + newsletter signup. TANPA email/alamat/telepon di footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #fff, #000, #ffb4db, #fa0000, #f1f3f4.
- Font (terminal): Helvetica sans-serif; Courier New monospace; var(--sans-serif)/var(--serif).
- Durasi/easing (terminal): transisi background-color/color .4s linear, fill .4s linear, opacity .2s/.4s linear, transform .25s, transform .4s ease-in-out + opacity .4s ease-in-out; transisi 5000s adalah hack autofill, BUKAN animasi; keyframes Footer_spin 7s linear infinite (ikon "ding" footer berputar); easing ease-in-out (10), ease-out (3); GSAP ada (.gsap-animate-inner{visibility:hidden;opacity:0} — JS-driven, durasi di JS tidak terukur); breakpoint max-width 500px (88), 501–1023px (52), min-width 1024px (6); radius 5px (5), 15px, 10px; font-size 23px (10), 16px, 52px, 60px, 27px; H1 visually-hidden class; CSS 2 file, 67.152 karakter.
- H1 mentah: 1 H1 sesuai observasi browser; 0 &lt;video&gt;; 1 &lt;iframe&gt; vs 0 yang teramati — dicatat §12; 0 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header (brand + nav).
2. Hero varian A: wordmark SynthDrive 26 outline besar + H1 + filter ADVERTISING / DIGITAL / BRANDING / All Projects.
3. Highlight Reel panel ("Unable to play media.").
4. Proyek (H3): Airalo, Synthesia, LOEWE, Canva, Riot Games.
5. News Sept 2026 (H3, 3 item) + "More News".
6. "We're hiring, worldwide." + newsletter + wordmark SynthDrive 26.
7. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing adalah 404 tanpa konten pricing. Tidak ada angka/statistik harga.

## 7. DETAIL HOMEPAGE
- H1: 1 — "We're a global creative studio. From the thinking to the making, it all happens in-house." — terlihat di varian A; di varian B ada di struktur tapi tidak terlihat di top viewport.
- H2: TIDAK ADA di struktur halaman mana pun.
- Varian A (first load): wordmark SynthDrive 26 outline sangat besar di atas, lalu H1, lalu label filter "ADVERTISING", "DIGITAL", "BRANDING", "All Projects".
- Varian B (setelah reload): top menampilkan grid ikon garis putih di hitam — spider's web, mooncake, CD, flower, target, playing cards, cloud, stars, hands holding a box, pin, poo emoji-style icon, crystal ball, globe, shoe, pencil, football, starburst. URL, title, H1, dan struktur lain sama.
- Proyek (H3 + deskripsi): "Airalo" ("A website that helps you stay connected wherever you go"), "Synthesia" ("Not all clones are created evil"), "LOEWE" ("Craft, care and the spirit of LOEWE"), "Canva" ("Brand consistency for the world's most creative teams"), "Riot Games" ("Designing the world of Arcane, beyond the screen").
- News (H3): "Not all clones are created evil" (Synthesia, Sept 2026), "Making the first video people actually want to watch" (Synthesia, Sept 2026), "What we learned creating the world's first connected fragrance" (Sept 2026), + link "More News".
- Dekat footer: "We're hiring, worldwide.", newsletter "Get the SynthDrive 26 newsletter. It’s the good stuff." + field email + tombol "SUBMIT" (tidak dipakai), wordmark SynthDrive 26 outline besar.
- Video/iframe: tidak ada elemen iframe yang teridentifikasi di view yang dibaca. Highlight Reel homepage ditampilkan sebagai "Unable to play media." (disabled). Area proyek Airalo, Synthesia, LOEWE, Riot Games hitam kosong dengan judul + deskripsi, tanpa gambar/ video; area Canva persegi maroon/brown solid tanpa detail foto.
- Loading: browser image check homepage 0 decoded, 0 pending, 0 unavailable sepanjang observasi.
- Animasi/gerakan: tidak ada gerakan atau animasi yang jelas teramati di still view saat scroll/membaca; satu-satunya perubahan seiring waktu adalah loading screen yang memberi jalan ke konten di /about /contact /careers dan hero homepage yang berubah antar load.
- Cookie banner: hitam kiri-bawah di semua halaman termasuk 404, masih terlihat di footer dan setelah reload, TIDAK didismiss, tidak ada tombol yang ditekan. Heading "This website uses cookies"; body "We use cookies to improve your viewing experience, to personalise content and ads, to provide social media features and to analyse our traffic. What? Why? Here's our Cookie Policy." ("Cookie Policy" adalah link); tombol "DENY", "ALLOW", "SHOW DETAILS".
- Testimoni: tidak ada di halaman mana pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Homepage highlight reel "Unable to play media." | reel gagal play, "Unable to play media." (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Area proyek hitam/maroon | Airalo/Synthesia/LOEWE/Riot Games hitam kosong, Canva persegi maroon (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | 0 HTML image decoded di homepage | 0 decoded, 0 pending, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | /about /contact /careers "Loading website" lalu termuat | layar abu-abu "Loading website" lalu termuat setelah 10 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Hero homepage berubah antar load | varian A wordmark → varian B grid ikon setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Transisi background-color/color | .4s (terukur di CSS) | linear | terverifikasi |
| 7 | Transisi fill | .4s (terukur di CSS) | linear | terverifikasi |
| 8 | Transisi opacity | .2s/.4s (terukur di CSS) | linear | terverifikasi |
| 9 | Transisi transform | .25s/.4s (terukur di CSS) | ease-in-out | terverifikasi |
| 10 | Footer_spin | 7s (terukur di CSS) | linear infinite | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner = panel + tombol (tidak didismiss); tombol tidak menjalankan aksi di replika.
- Highlight Reel + Showreel 2024 /about = panel berlabel (tidak dimainkan).
- Field email newsletter + tombol SUBMIT (tidak dipakai) — dibangun disabled.
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://synthdrive26.example title "404 Not Found | SynthDrive 26". 404: H1 "404: Page not found." HANYA di struktur, tidak terlihat di top viewport. TANPA H2. Top viewport hanya menampilkan wordmark besar "SynthDrive 26" di hitam, navigasi (Work, About, News, Contact), dan di tepi bawah mulai terlihat daftar news footer. H1 404 berada di bawah area terlihat. Tidak ada konten pricing.
- /about — final URL https://synthdrive26.example title "About | SynthDrive 26". TANPA H1. H2 terlihat di top: "We believe that creativity and execution go hand in hand. Our team are craftspeople. It’s why we call ourselves a studio, not an agency." H2 lain hanya di struktur di bawah top: "OUR STUDIOS", "IN 2024, WE DONATED 1% OF ALL REVENUE TO CHARITY.", "IMPACT REPORT 2024", "SynthDrive 26 GROUP". Teks (diringkas): studio menyebut dirinya independen dan global, dengan studio di London, New York, Shanghai, Buenos Aires, bekerja di branding, digital, advertising, dan disiplin terkait; section lanjutan merangkum pemberian amal 2024 dan impact report. Gambar yang render di top: foto blur kiri bawah, grafis kanan berjudul "GREETINGS", foto hitam-putih tangan memegang gold record. Region "The SynthDrive 26 Showreel 2024" ada di struktur di bawah top (panel, tidak playing). Pertama "Loading website" layar abu-abu, termuat setelah 10 detik.
- /blog — final URL https://synthdrive26.example title "404 Not Found | SynthDrive 26". 404, top viewport sama dengan /pricing: H1 "404: Page not found." hanya di struktur, tidak terlihat di top; TANPA H2; tidak ada listing blog yang terlihat.
- /contact — final URL https://synthdrive26.example title "SynthDrive 26 - Contact | SynthDrive 26". TANPA H1. H2: "Shanghai" (terlihat di top), "London", "New York", "Buenos Aires" (di struktur, di bawah top). Intro terlihat: "We’re a proudly independent global creative network." Detail: Shanghai — SynthDrive 26 PVG, 22:09 GMT+8; "Room 203, No.1003, Wuding Road, Jingan District, Shanghai"; Managing Director Jax Ostle-Evans; New Business Enquiries: hello@synthdrive26.example. London — SynthDrive 26 LDN, 14:09 GMT+0; "64-66 Redchurch Street, E2 7DP"; hello@synthdrive26.example (juga kontak bisnis umum). New York — SynthDrive 26 NY, 09:09 GMT-5; Managing Director Mark Pytlik; hello@synthdrive26.example; tidak ada alamat jalan. Buenos Aires — SynthDrive 26 BAI, 11:09 GMT-3; Managing Director Nacho Montivero; kontak bisnis umum hello@synthdrive26.example; tidak ada email/alamat jalan terpisah. Jam lokal di atas adalah waktu statis teramati — di situs asli jam itu live. TANPA nomor telepon. Pertama "Loading website" layar abu-abu, termuat setelah 10 detik.
- /careers — final URL https://synthdrive26.example title "Careers | SynthDrive 26". TANPA H1. H2 terlihat di top: "At SynthDrive 26, you’ll make world-class work with a friendly, talented team." H2 lain hanya di struktur di bawah top: "Openings", "We aim to be a more equitable workplace that works towards a more equitable world." Teks: "We don't have any openings right now. Check back soon!" + peringatan (diringkas) tentang orang yang mengklaim palsu mewakili SynthDrive 26 dan mempromosikan peran, dengan link ke pernyataan lengkap, + undangan untuk pelamar spekulatif. Paragraf equal-opportunities (diringkas): menyambut lamaran dari semua lapisan masyarakat dan berkomitmen pada equal employment opportunity. Dua foto render (dua orang berbaju biru di depan dinding; seseorang di sofa, sebagian tertutup cookie banner); persegi dusty-pink solid di kanan tanpa detail foto. Pertama "Loading website" layar abu-abu, termuat setelah 10 detik.

## 10. FOOTER
- Semua halaman: link "2024 impact report", "Our values", "Code of conduct", "Privacy policy", "Careers", "Instagram", "LinkedIn", "Twitter" + newsletter signup. TANPA email/alamat/telepon di footer. Satu-satunya email dan alamat jalan ada di /contact.

## 11. ALUR PENGGUNA
- Redirect: https://synthdrive26.example → https://synthdrive26.example (www ditambah, trailing slash). Tidak ada redirect lain.
- 404: /pricing dan /blog.

## 12. YANG BELUM PASTI
- 1 &lt;iframe&gt; di HTML mentah vs 0 yang teramati — dicatat di sini, TIDAK dibangun sebagai iframe, menunggu verifikasi Moy.
- 0 &lt;video&gt; mentah; 0 &lt;img&gt;; 0 USD.
- H1 counts: 1/1/0/1/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
- Animasi replika memakai durasi terukur dari CSS situs; tidak ada nilai animasi karangan. Transisi 5000s di CSS situs adalah hack autofill, bukan animasi — tidak dipakai.
