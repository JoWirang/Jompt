# SPESIFIKASI REPLIKA — Solstice Works 35 (#748, Lapa, batch 150)

## 1. IDENTITAS
- Situs: Solstice Works 35 — https://solsticeworks35.example
- Nomor: #748 (fase 2 Lapa)
- Folder: `lapa/Solstice Works 35/`
- Judul tab: "Solstice Works 35 — Hybrid Production Frankfurt"
- Meta description (terminal): tidak tercatat di HTML mentah (tidak ada meta description di homepage).

## 2. RINGKASAN
solsticeworks35.example adalah hybrid production company dari Frankfurt — memadukan high-end commercial work dengan eksplorasi unconventional. Homepage hitam dengan grid halus, ASCII-art besar "Solstice Works 35" di tengah, H1 kalimat panjang di kanan bawah, hero "FILM PRODUCTION. / REIMAGINED." di kiri bawah. /about live (H1 varian "BASED IN FRANKFURT..."). /pricing, /blog, /contact, /careers semuanya 404 biru gaya terminal — TANPA H1/H2. TIDAK ADA harga, cookie dialog, atau video yang terlihat bermain.

## 3. STRUKTUR NAVIGASI
- Header: logo "Solstice Works 35" (link "Home") kiri atas; nav WORKS, ABOUT, INSTAGRAM, hello@solsticeworks35.example; kanan atas "PRODUCTION STUDIO" / "FRANKFURT, GERMANY". TIDAK ADA tombol header.
- Sticky/fixed header TIDAK terverifikasi — header terlihat di atas homepage dan /about, tetapi screenshot scroll homepage tidak tersedia sehingga tidak bisa dipastikan visual.
- Footer: "solsticeworks35.example GMBH", "VILBELER LANDSTRASSE 36", "60386 FRANKFURT", "GET IN TOUCH", "hello@solsticeworks35.example", "LEGALS", "WEBSITE BY" "T. MONAVON" "&" "G. LALLÉ", ":/ BACK TO TOP".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): latar hitam #000; teks putih (tidak ada token warna teks yang terisolasi di CSS); abu #292929, #858585; biru 404 `--color-blue:#00f`.
- Font (terminal): "DrukWide" Bold (heading) + "TronicaMono" Regular (mono/body). File: DrukWide-Bold-C5cdApem.woff2, TronicaMono-Regular-DP9p8G8u.woff2.
- Breakpoint (terminal): min-width 40rem/48rem/64rem/80rem/96rem (640/768/1024/1280/1536px); min-width 1600px; hover:hover.
- Ukuran teks (terminal, CSS): 6rem, 11rem, 12vw, 12.3vw, 16rem, 1.1rem, 1.2rem.
- Radius (terminal): TANPA border-radius di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — "FILM PRODUCTION." / "REIMAGINED." (kiri bawah); ASCII-art besar "Solstice Works 35" di tengah dengan latar hitam bergrid halus; H1 kanan bawah: "solsticeworks35.example IS A HYBRID PRODUCTION COMPANY FUSING HIGH-END COMMERCIAL WORK WITH A DRIVE TO EXPLORE THE UNCONVENTIONAL." (ekstrak mentah berakhir "...EXPLORE " — kalimat lengkap visual).
2. "01" / "SELECTED WORKS" / "/ 05" — "FUTURE STARS", "CLIENTS" / "EA X FC BAYERN", "TYPE" / "COMMERCIAL", "DATE" / "2026". Link: "Future Stars", "SEE ALL WORKS".
3. "OUR IDENTITY" / "02" / "CAMERA OR CODE?" — "A HYBRID FILM" / "PRODUCTION" / "VISUAL ENGINEERING" / "EXPERTISE".
4. "03" / "FROM VISION TO SCREEN" — H2: "WE SHOOT. WE PRODUCE. WE FINISH. COMMERCIALS MADE FROM PASSION."
   - "CREATIVE DIRECTION" "(01)" — "CONCEPT DEVELOPMENT", "CREATIVE CONSULTING & OVERSIGHT", "TALENT CURATION", "VISUAL DIRECTION".
   - "PRODUCTION" "(02)" — "INTERNATIONAL PRODUCTION NETWORK", "CROSS-BORDER PRODUCTIONS", "SCALABLE PRODUCTION FRAMEWORKS", "RISK & LEGAL OVERSIGHT" (item terakhir terpotong di teks ekstrak).
   - "POST" "(03)" — "EDITORIAL & OFFLINE", "COLOR & ONLINE", "VFX & COMPOSITING", "AI-ENHANCED POST WORKFLOWS", "MASTERING & DELIVERY".
   - "HYBRID APPROACH" "(04)" — "FULL AI & HYBRID PRODUCTION MODELS", "CONTINUOUS AI WORKFLOW OPTIMIZATION", "AI INTEGRATION STRATEGY".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun; tidak ada mata uang atau angka harga.
- Angka: "01"–"04", "/ 05", "2026".

## 7. DETAIL HOMEPAGE
- Video: TIDAK terlihat bermain — tidak ada elemen video, kontrol play, atau pesan video di observasi browser. NAMUN 6 <video> ada di HTML mentah (kartu work, data-src lazy, mis. "P0073_EA_DC_12s_07_4x3.mp4") — dibangun sebagai panel berlabel, bukan video.
- Cookie dialog: TIDAK ADA — 0 "cookie" di HTML mentah.
- Loader: TIDAK terlihat di screenshot browser — NAMUN div loader ada di HTML mentah: `<div class="loader fixed top-0 left-0 w-screen h-screen bg-black pointer-events-none z-loader">` (z-index-loader 120). Dibangun dengan fade-out cepat; dicatat di sini bahwa loader tidak terlihat di screenshot (kemungkinan sudah hilang saat capture).
- Gambar: "0 decoded" HTML images di homepage saat observasi; 1 <img> di HTML mentah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (div.loader) | loader ada di HTML mentah (div.loader fixed full-screen bg-black, z-loader 120); tidak terlihat di screenshot browser | tidak tercatat | terverifikasi |
| 2 | Blink (kursor terminal) | 1s (animation:1s step-end infinite blink di CSS) | step-end | terverifikasi |
| 3 | Header (sticky) | header terlihat di atas; sticky tidak terverifikasi visual (screenshot scroll tidak tersedia) | tidak tercatat | BELUM terverifikasi |
| 4 | H1 (hero) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Transisi hover | 500ms (transition:color/opacity/background-color .5s var(--ease-out) di CSS) | cubic-bezier(.23,1,.32,1) (--ease-out) | terverifikasi |
| 6 | Transisi .15s | 150ms (transition-duration .15s di CSS) | tidak tercatat | terverifikasi |
| 7 | Video work-card | 6 <video> di HTML mentah (data-src lazy); tidak ada video teramati bermain di browser | tidak tercatat | tidak terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 9 | Halaman 404 biru | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | ASCII-art hero | tidak tercatat | tidak tercatat | BELUM terverifikasi |

- §8A counts: 10 baris (4V/3B/3X); sel Durasi/Easing terisi: 8.

## 8. KOMPONEN & INTERAKSI
- Transisi hover: color/opacity/background-color .5s var(--ease-out); --ease-out: cubic-bezier(.23,1,.32,1).
- Keyframe lain di CSS (Tailwind default): bounce, ping, pulse, spin — tanpa durasi pasangan yang tercatat di §8A.
- 404: tekan [Enter] kembali ke homepage (sesuai teks error); link "GO HOME" dibangun sebagai tombol.

## 9. SUBPAGE
- /about — live (redirect /about → /about/). Judul: "About — Hybrid Film Production from Frankfurt | Solstice Works 35". Header sama, "ABOUT" highlighted. ASCII-art tengah, H1 kiri bawah: "BASED IN FRANKFURT, solsticeworks35.example IS A HYBRID PRODUCTION COMPANY FUSING HIGH-END COMMERCIAL WORK WITH A DRIVE TO EXPLORE THE UNCONVENTIONAL." (ekstrak mentah berakhir "...WITH" — kalimat lengkap visual). Kanan bawah teks besar "Solstice Works 35 .MOV". TIDAK ADA H2 di atas.
- /pricing, /blog, /contact, /careers — SEMUANYA 404 biru gaya terminal yang sama: judul "Page not found — Solstice Works 35", TANPA H1/H2. Teks persis: "SYSTEM: solsticeworks35.example_404_HANDLER", "RUNNING ERROR ROUTINE...", ">>> PAGE NOT FOUND_EXCEPTION", "404 ERROR : PAGE NOT FOUND", ">> PAGE NOT FOUND.", "THE REQUESTED PATH DOES NOT EXIST ON THIS SERVER.", "THIS IS NOT A DEAD END. IT IS A RESTART.", "CHECK THE ADDRESS, GO BACK, OR PRESS [ENTER] TO RETURN TO THE LAST KNOWN GOOD STATE.", ">> RETURNING TO HOME WILL RESET YOUR NAVIGATION.", "HOLD [ENTER] TO NAVIGATE BACK", ">> END OF ERROR ROUTINE. THE SYSTEM IS STABLE. PRESS [ENTER] TO RETURN TO SAFETY." Footer sama seperti homepage. Halaman 404 lebih lebar dari viewport, teks kanan terpotong di screenshot.

## 10. FOOTER
- "solsticeworks35.example GMBH", "VILBELER LANDSTRASSE 36", "60386 FRANKFURT", "GET IN TOUCH", "hello@solsticeworks35.example", "LEGALS", "WEBSITE BY T. MONAVON & G. LALLÉ", ":/ BACK TO TOP". Footer 404 sama.

## 11. ALUR PENGGUNA
- Homepage → scroll (Selected Works → Our Identity → From Vision to Screen) → footer. Nav ABOUT → /about/; WORKS/INSTAGRAM tidak teramati tujuannya.

## 12. YANG BELUM PASTI
- Section homepage di bawah hero dilaporkan dari struktur halaman, BUKAN dari screenshot (screenshot scroll pertama, reload, dan /pricing tidak terlampir di observasi) — dicatat di build.
- Sticky header tidak terverifikasi visual karena alasan yang sama.
- Loader: ada di HTML mentah, tidak terlihat di screenshot — dibangun dengan fade-out cepat.
- Warna teks putih tidak terisolasi sebagai token di CSS (hanya #292929, #858585 dan --color-blue:#00f yang tercatat).
- Item "RISK & LEGAL OVERSIGHT" terpotong di teks ekstrak laporan; dibangun lengkap seperti tertulis.
- Meta description tidak ada di HTML mentah.
