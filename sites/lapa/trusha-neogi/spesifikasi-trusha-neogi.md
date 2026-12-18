# SPESIFIKASI REPLIKA — Velora 53 (#824, Lapa, batch 165)

## 1. IDENTITAS
- Situs: Velora 53 — https://velora53.example
- Nomor: #824 (fase 2 Lapa)
- Folder: `lapa/trusha-neogi/`
- Judul tab homepage: "Velora 53"

## 2. RINGKASAN
Velora 53 adalah product designer (B2B/fintech/AI) — portfolio Framer. Homepage: hero copy BUKAN H1/H2 ("Complex systems, made obvious" / "Designing until it clicks."); 4 kartu proyek masing-masing H1 ("AI Low-Code Platform", "DotSpot", "Flex'd", "Chase"); stats 5+ / 40+ / 10+ / 250+ Mn; logo strip "Trusted by product teams at"; section About me.; testimoni 5 nama (carousel 5 halaman); footer dengan jam lokal live + wordmark "Velora 53.". /about live dengan 9 H1 (catatan kolase); /pricing, /blog, /contact, /careers 404 Framer identik "Page not found". TIDAK ADA harga, cookie banner, video, atau iframe di halaman mana pun. 0 &lt;video&gt; di HTML mentah; TIDAK ADA CSS eksternal (Framer, 13 blok &lt;style&gt; inline).

## 3. STRUKTUR NAVIGASI
- Header: logo "Velora 53"; link "Work", "About", "Resume"; tombol "Let's Connect"; tombol "Menu".
- Footer: "Let's connect and create something people remember.", "Let's talk", email "hello@velora53.example", link "LinkedIn", "X", "Instagram", "Read.cv", "Home", "Work", "About", "Resume", jam lokal live, giant wordmark "Velora 53.", gambar kecil "THANK YOU VERY MUCH!" (panel berlabel).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): putih; teks gelap; aksen tidak tercatat spesifik.
- Font (terminal): "Inter", "Inter Display", "DM Sans", "Figtree", "Instrument Serif" (varian "Placeholder" Framer).
- Ukuran teks (terminal): 14px, 16px, 18px, 20px, 12px, 64px, 48px, 32px, 24px, 100px, 13px, 10px. Breakpoint Framer: 809/810/1199/1439/1440. Radius: 24px, 20px. prefers-reduced-motion: 0 aturan.
- Durasi/easing (terminal): TIDAK ADA — 0 keyframes, 0 animation, 0 transition, 0 "duration" di CSS inline (269.103 karakter).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: display text "Complex systems, made obvious" dan "Designing until it clicks." (BUKAN H1/H2) — dengan kontrol toggle di samping baris kedua. Intro diringkas: Velora 53 adalah product designer yang mengubah sistem B2B dan fintech yang kompleks menjadi pengalaman yang jelas dan usable.
2. Stats: "5+ yrs experience", "40+ projects shipped", "10+ teams collaborated with", "250+ Mn users reached".
3. Logo strip (heading "Trusted by product teams at"): "TikTok", "Ciklum", "UMD", "Pine Labs", "CubikTech", "Searce".
4. Latest work (H2 "Latest work."): label section "Why this portfolio?"; 4 kartu proyek, masing-masing H1 + label + tombol "View case study": "AI Low-Code Platform" — "Enterprise AI • B2B SaaS"; "DotSpot" — "AI Tool • Chrome Extension"; "Flex'd" — "Fintech • Mobile App"; "Chase" — "Fintech • Desktop Experience".
5. About me. (H2 "About me."): ringkasan — Velora 53 memulai dari computer science, pindah ke UX/HCI, bekerja di fintech, AI, dan produk B2B; kolase foto menyertainya. H2: "Product Designer who contributed to products used by 250+ million people".
6. Testimonials (H2 "What others said."): 5 nama + afiliasi — "Shengfan He" (TikTok), "Rishi Nayak" (Ciklum), "Prathmesh Singh" (Ciklum), "Saket Kumar" (Pine Labs), "Nilesh Aggarwal" (CubikTech) — nama saja + panel "quote text not verified". Carousel 5 halaman dengan tombol arrow prev/next.
7. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.
- Stats: 5+ yrs experience; 40+ projects shipped; 10+ teams collaborated with; 250+ Mn users reached.

## 7. DETAIL HOMEPAGE
- H1: 4 — satu per kartu proyek: "AI Low-Code Platform", "DotSpot", "Flex'd", "Chase". Hero copy BUKAN H1/H2.
- H2: "Latest work."; "Product Designer who contributed to products used by 250+ million people"; "What others said."
- Loading/blank: satu langkah scroll awal menunjukkan area putih dotted yang sebagian besar kosong di bawah hero/logo sebelum konten muncul saat scroll lanjut; di kartu "Flex'd", persegi ungu di kiri mock-up ponsel kosong saat gambar dilaporkan pending (220 × 475 px). Sampling gambar saat scroll melaporkan, di momen berbeda: 1 pending (705 × 409 px); 1 pending (220 × 475 px); dan di satu tampilan, 4 unavailable (tiga di atas viewport di area kolase about dan satu 50 × 50 px). Setelah reload, di footer, sampling melaporkan 1 pending dan 1 unavailable (1.324 × 353 px). TIDAK ADA ikon broken-image yang jelas terlihat; ini laporan sampling transient, sebagian besar gambar terlihat decoded.
- Animasi/gerakan: hero toggle line; kartu proyek sticky/stacking yang tumpang tindih saat scroll; carousel testimoni 5 halaman. Jam footer berubah antar tampilan.
- Reload: satu reload dilakukan; footer menunjukkan jam "1:21:44 PM" saat reload.
- Cookie banner: TIDAK ADA di halaman mana pun.
- Video/iframe: TIDAK ADA video atau iframe di halaman mana pun. 0 &lt;video&gt; di HTML mentah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero toggle line | toggle line di hero (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Sticky/stacking project cards | kartu proyek sticky/stacking, tumpang tindih saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Testimonial carousel (5 pages) | carousel 5 halaman dengan arrow prev/next (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Footer clock | jam footer berubah antar tampilan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Blank white dotted area | area putih dotted kosong di bawah hero/logo pada langkah scroll awal, konten muncul kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Flex'd pending image | gambar pending 220×475 di kartu Flex'd, persegi ungu kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Image sampling transient | sampling melaporkan 1 pending (705×409), 4 unavailable (kolase about), 1 pending + 1 unavailable (1.324×353) di footer; sebagian besar gambar decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | /about collage loading | 8 decoded, 16 pending (entri duplikat) di /about; gambar kolase tetap terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | No CSS durations | tidak ada CSS eksternal; 13 blok <style> inline Framer (269.103 karakter); 0 keyframes, 0 animation, 0 transition, 0 "duration" di CSS | tidak tercatat | terverifikasi |
| 10 | H1 raw repeats | 12 <h1> di HTML mentah (4 judul proyek × 3 ulangan markup Framer); browser 4 unik | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Toggle hero (statis — kontrol toggle di samping baris kedua).
- Carousel testimoni: tombol arrow prev/next (statis; 5 halaman).
- Kartu proyek sticky/stacking: dibangun sebagai kartu statis berurutan (tumpang tindih scroll tidak dibangun sebagai animasi — durasi tidak tercatat).
- Jam footer: nilai statis "1:21:44 PM" (observasi pertama) + panel catatan live.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404 Framer. Title "Page Not Found | Framer". H1 "Page not found"; tanpa H2. Copy/tombol: "This page doesn’t exist or has moved." dan "Back to home". TIDAK ADA harga, cookie banner, video/iframe, gambar.
- /about — live. Title "Velora 53". H1 (9, masing-masing berulang di markup kolase draggable; teks unik dicatat sekali): "Design philosophy I live by;"; "I sketch when I need to slow down."; "I have a bucket list of places I wanna travel to."; "To reset creatively, I experiment in the kitchen too often."; "Outside work, I enjoy puzzles, painting, working out, and socializing."; "I was always creative, but chose Computer Science early on."; "In college, I realized I loved solving problems visually. That’s when I discovered UX and never looked back."; "Hi, I'm Velora 53, a product designer from Goa, India, now based in the USA."; "I started in Computer Science and later pursued a master's in Human–Computer Interaction at UMD." Tanpa H2 di atas halaman. Konten atas: kolase foto/catatan tersebar dengan prompt "Scroll/Drag to Explore", header "Work", "About", "Resume", tombol "Let's Connect". Loading: saat sampling, 8 gambar decoded dan 16 pending (entri duplikat untuk gambar kolase), 0 unavailable; gambar kolase tetap terlihat di screenshot. TIDAK ADA harga, cookie banner, video/iframe.
- /blog — 404 Framer, identik dengan /pricing.
- /contact — 404 Framer, identik dengan /pricing.
- /careers — 404 Framer, identik dengan /pricing.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage dan /about live; /pricing, /blog, /contact, /careers 404 Framer identik; tanpa redirect.

## 12. YANG BELUM PASTI
- 12 &lt;h1&gt; di HTML mentah (4 judul proyek × 3 ulangan markup Framer) — browser 4 unik; build memakai 4 H1 unik di homepage.
- Jam footer live ("1:21:44 PM" saat reload) — build memakai nilai statis + panel catatan.
- 43 &lt;img&gt; di HTML mentah; 0 &lt;video&gt;; 0 iframe; 0 "cookie"; 0 "loader"; 0 "USD".
- H1 counts: 4/1/9/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (6V/4B/0X); sel Durasi/Easing terisi: 5.
