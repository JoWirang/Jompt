# SPESIFIKASI REPLIKA — Kestrel Works West (#822, Lapa, batch 165)

## 1. IDENTITAS
- Situs: Kestrel Works West — https://kestrelworkswest.example
- Nomor: #822 (fase 2 Lapa)
- Folder: `lapa/Kestrel Works West/`
- Judul tab homepage: "Kestrel Works West"

## 2. RINGKASAN
Kestrel Works West adalah early-stage European deep-tech investor yang mendukung founder ilmuwan, peneliti, dan engineer, termasuk spinout. Homepage: latar hitam dengan particle/dot field biru bergerak; H1 "We are Kestrel Works West"; headline "Into the Unknown"; section What we do (01 Deeptech, 02 Early, 03 Conviction), Portfolio (20 nama), The numbers (30+ / 10 / 2000 / 2013 — TANPA label terbaca), Founders say it best (6 kartu nama depan saja), How we do this, Stories, Contact. Kelima sub-path 404 dengan template yang sama (H1 "404", H2 "Contact"). Cookie banner "We value your privacy" di semua halaman. TIDAK ADA harga di mana pun. 7 &lt;video&gt; di HTML mentah (tidak teramati di browser — tidak dibangun sebagai video).

## 3. STRUKTUR NAVIGASI
- Header: logo "Kestrel Works West"; link "HOME", "APPROACH", "TEAM", "PORTFOLIO", "STORIES", "JOBS" (ke kestrelworkswest.example), "THE EUROPEAN SPINOUT REPORT" (ke dealroom.co).
- Footer: "LET'S TALK", "Contact", "REACH OUT TO THE TEAM", "FOLLOW US", "LinkedIn", "ADDRESS", "Rosenthaler Str. 13, 10119 Berlin, Germany", "©2026 Kestrel Works West", "LP LOGIN", "IMPRINT", "SFDR", "PRIVACY".
- Catatan: navigasi situs TIDAK menautkan /about, /pricing, /blog, /contact, /careers; link "JOBS" mengarah eksternal ke kestrelworkswest.example

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js): latar hitam; particle/dot biru; teks putih. Token hex tidak diekstrak spesifik (CSS 77.291 byte, warna tersebar di utility).
- Font (terminal): "Monument", Monument Fallback, sans-serif (display); "Mono", Mono Fallback, monospace.
- Ukuran teks (terminal): 1.6rem, 1.2rem, 5.4rem, 6.4rem, 9.6rem, 1.4rem, 4rem, 1rem, 2.4rem, 2.8rem, 2rem. Breakpoint: min-width 48rem, 64rem, 80rem, 96rem. Radius: .3125rem, .375rem, .4rem, .8rem, 1.6rem, 2.4rem, 4.0798rem. prefers-reduced-motion: 2 aturan.
- Easing tersering (terminal): ease (19×), ease-out (4×); --ease-snappy cubic-bezier(.19,1,.22,1); cubic-bezier(.16,1,.3,1) (1×); cubic-bezier(.4,0,.2,1) (1×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "We are Kestrel Works West"; headline besar "Into the Unknown"; latar particle/dot biru di atas hitam. Panel berlabel: "Moving blue particle/dot field on black."
2. What we do (H2 "What we do"): "01Deeptech", "02Early", "03Conviction"; "We back it before the market does."; "We meet it early."; "We commit early and then we commit hard."; label "SPINOUTS", "FIRST CHECKS", "EUROPEAN DEEPTECH".
3. Belief (H2): "We believe the defining companies of the next era will be founded by the scientists, researchers and engineers who have spent their careers pursuing the unknown."
4. Portfolio (H2 "Portfolio"): "Inait", "Isar Aerospace", "IQM", "Helsing", "ElevenLabs", "Lilium", "N8n", "GetYourGuide", "Apex", "Infineon", "Celonis", "Twaice", "Neura Robotics", "Volocopter", "Quantum Systems", "Kraken", "DeepL", "N26", "Revolut", "OpenAI".
5. The numbers (H2 "The numbers"): angka "30+", "10", "2000", "2013" — TANPA label (tidak ada label yang terbaca jelas; JANGAN invent label).
6. Founders say it best (H2 "Founders say it best"): 6 kartu — nama depan saja: "Jonas", "Michael", "Niklas", "Daniel", "Julian", "Andreas" — masing-masing + panel "quote text not verified". Carousel dots.
7. How we do this (H2 "How we do this").
8. Stories (H2 "Stories"): "Kestrel Works West FOUNDERS PODCAST"; "ISAR AEROSPACE RAISES €150M"; "Kestrel Works West LABS X DEEP TECH"; "EUROPE'S €1.9B BET ON SOVEREIGNTY" (dua terakhir angka funding/laporan di link story, bukan harga).
9. Contact (H2 "Contact") + footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.
- Angka "The numbers": 30+, 10, 2000, 2013 (tanpa label).

## 7. DETAIL HOMEPAGE
- H1: "We are Kestrel Works West" (di atas dan setelah reload). Catatan inkonsistensi: di posisi scroll footer, heading level-1 yang terbaca adalah "Until everything unknown becomes inevitable" — TIDAK ada di HTML mentah; dicatat di §12, build memakai "We are Kestrel Works West".
- H2: "What we do"; kalimat belief panjang; "Portfolio"; "The numbers"; "Founders say it best"; "How we do this"; "Stories"; "Contact".
- Loading: saat load pertama hero sebagian besar hitam, hanya header terlihat. Di section testimoni, 3 gambar pending dan tampak sebagai persegi potret abu-abu gelap kosong; di tampilan berikutnya 2 kotak kosong masih terlihat di atas section. 0 gambar unavailable. Logo portfolio kemudian 6 decoded; section Stories 3 decoded. Ada pita hitam kosong besar di atas footer saat scroll.
- Animasi/gerakan: headline hero dan particle field biru berubah saat load dan scroll; teks hero besar tidak terbaca saat load pertama dan menjadi terbaca setelah scroll ("Into the Unknown"); heading "Contact" tampak blur saat bertransisi masuk saat scroll; area testimoni punya carousel dots.
- Reload: satu reload dilakukan; halaman tetap di posisi scroll footer, bukan kembali ke atas; H1 kembali "We are Kestrel Works West"; cookie banner tetap ada.
- Cookie banner: kanan bawah di homepage dan setiap halaman; TIDAK ditutup. Heading "We value your privacy". Teks: "This site uses cookies to improve your browsing experience, analyze site traffic, and show personalized content." Tombol "REJECT ALL" dan "ACCEPT ALL".
- Video/iframe: TIDAK ADA video atau iframe yang teramati di konten halaman. Latar di seluruh halaman adalah moving blue particle/dot field di atas hitam. 7 &lt;video&gt; di HTML mentah (6 loop portfolio muted/loop/playsinline opacity-0 + 1 hero /videos/blue-fractal-atlantic.mp4 autoplay muted loop playsinline) — tidak dibangun sebagai video; dicatat di §12.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Page transition in/out | animation css-page-in/out calc(var(--duration)*2)=0.8s cubic-bezier(.19,1,.22,1) both ada di CSS (--duration:0.4 inline di &lt;html&gt;) | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 2 | Marquee | animation marquee 30s linear infinite ada di CSS; class tidak dipakai di homepage (0 "marquee" di HTML mentah) | linear | terverifikasi |
| 3 | Blur-fade keyframes | @kestrelworkswest blur-fade-left/right ada di CSS; tidak dipakai di homepage (0 "blur-fade" di HTML mentah) | tidak tercatat | terverifikasi |
| 4 | Hero headline + particle field | berubah saat load/scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Hero black on first load | hero hitam pekat saat load pertama, hanya header terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | "Contact" heading blur transition | blur saat transisi masuk (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Testimonial carousel | carousel dots teramati (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Testimonial images pending | 3 gambar pending, kotak abu-abu gelap kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Video di HTML mentah | 7 <video> di HTML mentah (6 portfolio loop + 1 hero blue-fractal autoplay muted loop); tidak teramati di browser | tidak tercatat | terverifikasi |
| 10 | H1 footer-position variant | "Until everything unknown becomes inevitable" terbaca di posisi footer, "We are Kestrel Works West" di atas dan setelah reload; tidak ada di HTML mentah (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Carousel testimoni: dots (statis).
- Cookie banner: tombol "REJECT ALL"/"ACCEPT ALL" menutup banner (interaksi replika).
- Particle field biru: latar dot statis (CSS radial-gradient) + panel catatan — TIDAK dibangun sebagai video.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — semua 404 dengan template yang sama, tanpa redirect (URL yang diminta tetap di address bar). Title "Page not found". H1 "404". H2 "Contact". Teks "Page not found", tombol "BACK TO HOMEPAGE". Header, particle background biru, section footer "Contact", dan cookie banner yang sama ("We value your privacy", "REJECT ALL", "ACCEPT ALL"). TIDAK ADA harga, video, atau iframe di halaman mana pun.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live; kelima sub-path 404 template yang sama; "JOBS" mengarah eksternal ke kestrelworkswest.example

## 12. YANG BELUM PASTI
- "Until everything unknown becomes inevitable" terbaca sebagai H1 di posisi footer, tetapi TIDAK ada di HTML mentah (kemungkinan JS/scroll-state) — build memakai "We are Kestrel Works West" (H1 atas + setelah reload).
- 7 &lt;video&gt; di HTML mentah (6 portfolio loop opacity-0 + 1 hero blue-fractal autoplay muted loop playsinline) — tidak teramati di browser; tidak dibangun sebagai video; particle field dibangun sebagai latar dot statis + panel catatan.
- Angka "The numbers" (30+, 10, 2000, 2013) tanpa label terbaca — dibangun tanpa label.
- 47 &lt;img&gt; di HTML mentah; 0 iframe; 1 "cookie"; 0 "loader"; 0 "USD".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 8.
