# SPESIFIKASI REPLIKA — Bramble Labs 546 (#872, SiteInspire, batch 175)

## 1. IDENTITAS
- Situs: Bramble Labs 546 — https://bramblelabs546.example
- Nomor: #872 (fase 2 SiteInspire)
- Folder: `siteinspire/the-mill/`
- Judul tab homepage: "Creative craft, designed to scale. — Bramble Labs 546"

## 2. RINGKASAN
Bramble Labs 546 adalah studio kreatif global; homepage menampilkan 3 H1 di struktur (hanya yang pertama terlihat), hero + hampir semua area gambar featured-work/news kotak hitam solid sepanjang observasi (0 decoded, 2–7 pending), /pricing /about /blog /careers SEMUA 404 ("Page not found."), /contact tanpa H1 dengan 4 studio (Kingsport/Valcourt/Merville/Northbay) tanpa email/telepon. TANPA harga, TANPA testimoni, TANPA video/iframe. Cookie banner (ConsentKit) muncul HANYA setelah reload homepage + di /contact, TIDAK didismiss.

## 3. STRUKTUR NAVIGASI
- Header: logo "Bramble Labs 546" + nav Services / Work / News / About Us / Contact. Header nav internal yang tercatat: Services, Work, News, About Us, Contact; footer links: Work, News, About, Contact, Legal, Careers, Tax Rebate, Cookie settings, About Polyglot Group, Open Vision x Meshgrid.
- Footer: H2 "Your next project starts here." + link "Get in touch" + link footer + ikon sosial Facebook, Instagram, LinkedIn, X, YouTube + "Copyright © 2026 Polyglot Group".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): tidak tercatat token warna dominan; teks #111827, latar #fff, header/hero hitam.
- Font (terminal): Book Serif (serif, woff2 serif-book) + Plain Sans (sans, woff2 sans-regular); H1 class text-3xl leading-tight transition-opacity duration-300 (text-3xl = 1.875rem/2.25rem).
- Durasi/easing (terminal): .transition-opacity = duration .15s, overridden .3s oleh duration-300, timing cubic-bezier(.4,0,.2,1); keyframes heroFadeIn .55s ease-out forwards (blur 15px→0, opacity 0→1, scale 1.1→1), fade-in-up .5s ease-out both; inline styles: flex 700ms cubic-bezier(0.65,0,0.35,1) + opacity 200ms ease-in-out, transition-delay 250ms cubic-bezier(0.33,1,0.68,1); durasi .15s (6), .2s, .3s, .5s, .7s, .4s; duration classes 150/200/300/500/700; easing ease-out (7), cubic-bezier(.4,0,.2,1) (7); breakpoint 640/768/1024/1280/1536/1920/2560; radius .25/.3125/.375rem/1rem/9999px; font-size 2.25rem/1.875rem/2.875rem/5.5rem; grid-cols-1/2/3, lg:2, sm:3; max-w-3xl/5xl/xl; CSS 2 file, 45.687 karakter.
- H1 mentah: 3 H1 sesuai observasi browser; 19 &lt;video&gt; mentah vs 0 di observasi browser — dicatat §12, TIDAK dibangun sebagai video; 28 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header (logo + nav).
2. Hero hitam + H1 pertama "Creative craft, designed to scale." (+ 2 H1 struktur tak terlihat).
3. H2 intro panjang + paragraph (diringkas).
4. "Featured Work" + grid item (Maison Verre, The Tidal Princess, Grand Circuit, Lumea Valcourt, Sandsea: Part Two, Sandsea: Awakening, Starfold+, "Night Fangs").
5. H2 "What we do" + 9 layanan.
6. "Recent work" / "Showreel 2026" area (struktur saja, tanpa video).
7. H2 "The latest from Bramble Labs 546" + 5 item berita.
8. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing adalah 404 tanpa konten pricing.
- "more than 36 years of experience" (bukan harga).

## 7. DETAIL HOMEPAGE
- H1: 3 di struktur — yang pertama terlihat "Creative craft, designed to scale."; dua lainnya "World-class campaigns" dan "Storytelling beyond the screen" TIDAK pernah terlihat di screenshot mana pun.
- H2: "Bramble Labs 546 is a global creative studio with more than 36 years of experience designed for a world where craft must scale." (terlihat saat scroll, H2 pertama di bawah hero); "What we do"; "The latest from Bramble Labs 546"; H2 footer "Your next project starts here.".
- Teks (diringkas): Bramble Labs 546 adalah studio kreatif global dengan lebih dari 36 tahun pengalaman, bekerja di advertising, film, game, dan media lain.
- Layanan ("What we do"): "Creative", "Production", "VFX & Computer Graphics", "AI & Emerging Technologies", "Colour", "Finishing", "Experiences & Realtime", "Design & Motion", "Sound".
- Featured work: "Maison Verre", "The Tidal Princess", "Grand Circuit", "Lumea Valcourt", "Sandsea: Part Two", "Sandsea: Awakening", "Starfold+", "Night Fangs".
- News: showreel 2026 Bramble Labs 546; kemenangan Riviera Lions Silver; penghargaan di Eastport Commercial Awards dan 1.4 Awards; pembukaan studio Northbay; "The Craft" — "The Pride King at the Canyon Bowl".
- Video/iframe: tidak ada elemen video atau iframe di struktur halaman mana pun; tidak ada yang playing; tidak ada kontrol video.
- Loading: hero + hampir semua area gambar featured-work/news kotak hitam solid sepanjang observasi — 0 decoded HTML images; 2–7 pending di view berturut-turut. Hanya teks label item yang bisa dibaca. Di /contact top blank putih dengan 1 pending image besar (952×998), foto interior studio render setelah delay.
- Animasi/gerakan: tidak ada gerakan atau animasi yang terlihat di still view.
- Cookie banner: ConsentKit "We value your privacy" — teks: "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies." Tombol: "Customise", "Reject All", "Accept All"; footer banner "Powered by ConsentKit" + link "Visit ConsentKit website". TIDAK terlihat saat first load homepage dan first scroll footer; muncul SETELAH reload homepage dan di /contact; TIDAK didismiss; TIDAK ada di 4 halaman 404.
- Testimoni: tidak ada di halaman mana pun.
- Reload: homepage di-reload sekali; konten sama, urutan sama; cookie banner baru muncul setelah reload.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero + featured-work/news hitam persisten | hero dan hampir semua area gambar featured-work/news kotak hitam solid, 0 decoded, 2–7 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | /contact top blank putih lalu render | top blank putih, 1 pending image (952×998), foto interior studio render setelah delay (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | H1 crossfade | .3s (terukur di CSS, transition-opacity duration-300 pada class H1) | cubic-bezier(.4,0,.2,1) (terukur di CSS, .transition-opacity) | terverifikasi |
| 4 | heroFadeIn | .55s (terukur di CSS) | ease-out forwards | terverifikasi |
| 5 | fade-in-up | .5s (terukur di CSS) | ease-out both | terverifikasi |
| 6 | Transisi flex inline | 700ms (terukur di HTML mentah, inline style) | cubic-bezier(0.65,0,0.35,1) | terverifikasi |
| 7 | Transisi opacity + delay inline | 200ms, delay 250ms (terukur di HTML mentah, inline style) | ease-in-out; cubic-bezier(0.33,1,0.68,1) | terverifikasi |
| 8 | Duration classes 150/200/300/500/700 | .15s/.2s/.3s/.5s/.7s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | H1 kedua/ketiga tidak pernah terlihat | tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner = panel + tombol (tidak didismiss); tombol tidak menjalankan aksi di replika.
- Animasi hero replika memakai heroFadeIn .55s ease-out forwards + H1 crossfade .3s cubic-bezier(.4,0,.2,1) (terukur di CSS situs); tile memakai fade-in-up .5s ease-out both.
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://bramblelabs546.example title "Page not found — Bramble Labs 546". 404: TANPA H1; H2 terlihat "Page not found." + tombol "Go to Home" + footer. Tidak ada cookie banner, tidak ada video/iframe.
- /about — final URL https://bramblelabs546.example title "Page not found — Bramble Labs 546". 404, sama bentuknya dengan /pricing. TANPA H1; H2 terlihat "Page not found." + tombol "Go to Home" + footer. Tidak ada cookie banner, tidak ada video/iframe. Catatan: nav header sendiri menautkan ke "About Us" tapi URL langsung /about mengembalikan 404.
- /blog — final URL https://bramblelabs546.example title "Page not found — Bramble Labs 546". 404, sama bentuknya dengan /pricing. TANPA H1; H2 terlihat "Page not found." + tombol "Go to Home" + footer. Tidak ada cookie banner, tidak ada video/iframe.
- /contact — final URL https://bramblelabs546.example title "Contact | Bramble Labs 546 — Bramble Labs 546" (dua kali nama "Bramble Labs 546" di title, termasuk separator " — "). TANPA H1. H2 "Our studios around the world." hanya di struktur, tidak terlihat di top screenshot (top blank putih). Teks: link "Contact" dan "Get in touch". Studio: Kingsport — "1st Floor, 33 Gatewell Street, Kingsport KP1 1AA", "Owen Hartley, Vice President, Kingsport Studio"; Valcourt — "10bis Rue des Lanternes, 00012 Valcourt", "Julien Marchand, Managing Director, Valcourt Studio", "Clara Devos, Head of Film & Series"; Merville — "Rue du Moulin 36, 0020 Merville, Belmark", "Clara Devos, Head of Film & Series"; Northbay — "5th Floor, Explorer Building, Tech Park, Eastfield, Northbay - 00000", "Arjun Mehta, Head of Studio, Northbay". TANPA email/telepon di studio mana pun. Cookie banner ada di halaman ini, TIDAK didismiss.
- /careers — final URL https://bramblelabs546.example title "Page not found — Bramble Labs 546". 404, sama bentuknya dengan /pricing. TANPA H1; H2 terlihat "Page not found." + tombol "Go to Home" + footer. Tidak ada cookie banner, tidak ada video/iframe. Catatan: footer sendiri menautkan ke "Careers" tapi URL langsung /careers mengembalikan 404.

## 10. FOOTER
- Semua halaman: H2 "Your next project starts here." + link "Get in touch" + link "Work", "News", "About", "Contact", "Legal", "Careers", "Tax Rebate", "Cookie settings", "About Polyglot Group", "Open Vision x Meshgrid" + ikon sosial "Facebook", "Instagram", "LinkedIn", "X", "YouTube" + "Copyright © 2026 Polyglot Group". TANPA email/alamat/telepon di footer.

## 11. ALUR PENGGUNA
- Redirect: http→https di semua halaman; tidak ada redirect lain.
- 404: /pricing, /about, /blog, /careers.

## 12. YANG BELUM PASTI
- 19 &lt;video&gt; di HTML mentah vs 0 di observasi browser — dicatat di sini, TIDAK dibangun sebagai video, menunggu verifikasi Moy.
- 28 &lt;img&gt; di HTML mentah; 0 USD.
- H1 counts: 3/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
- Animasi replika memakai durasi terukur dari CSS situs; tidak ada nilai animasi karangan.
