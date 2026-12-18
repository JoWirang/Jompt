# SPESIFIKASI REPLIKA — Ridgeline 22 (#800, Lapa, batch 160)

## 1. IDENTITAS
- Situs: Ridgeline 22 — https://ridgeline22.example
- Nomor: #800 (fase 2 Lapa)
- Folder: `lapa/Ridgeline 22/`
- Judul tab homepage: "Ridgeline 22"

## 2. RINGKASAN
Ridgeline 22 adalah agensi musik artist-run: H1 "Human. Relevant. Unexpected", marquee "Check out our new site" + strip logo klien, layanan Original Music / Library Licensing / Music Supervision / Creative Services, akses library via akun DISCO gratis, footer "Good Sound". /pricing, /blog, /careers 404 polos a JS framework (H1 "404"); /about dan /contact TIDAK ADA H1, dengan blank area dan gambar pending. TIDAK ADA harga, cookie, video, atau iframe di halaman mana pun.

## 3. STRUKTUR NAVIGASI
- Header: "Work", "About", "Journal", "Good Space", "Shop", "Contact", "Cart (0)".
- Footer: "Ridgeline 22 is a full service music agency providing music services to brands, production companies, and anyone looking for Good Sound."; "We are made of musicians and producers working with artists and composers from around the world, hand-picking songs for your project's every need."; "Sign Up For Our Email List", field placeholder "hello@ridgeline22.example", tombol "Submit"; "© 2025 Ridgeline 22 Music. All rights reserved."; "By Fernhill and Cole Mercer". Display text besar "Good Sound" di atas dan di footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #fff, #9ca3af (abu); sebagian besar ukuran/warna memakai CSS variable. Latar cream/putih (blank area cream/putih teramati).
- Font (terminal): "Grotesk Regular (stand-in)", "Grotesk Mono (stand-in)", "Wavy Display Bold (stand-in)".
- Durasi & easing terukur (terminal, CSS a JS framework): keyframe marquee — `marquee 125s linear infinite` dan `marquee 2000s linear infinite`; keyframe pulse `pulse 2s cubic-bezier(.4,0,.6,1) infinite`; keyframe enter/exit; transisi dominan cubic-bezier(.4,0,.2,1) (11×); durasi lain 15s (4×), 1s, 3s, 7s.
- Ukuran teks (terminal, CSS variable): --font-size-base, --font-size-lg, --font-size-xl, --font-size-2xl, --font-size-4xl, 3.75rem.
- Breakpoint (terminal, Tailwind): 640px, 768px, 1024px, 1280px, 1536px.
- Border-radius: tidak ada nilai border-radius di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Banner marquee: "Check out our new site" (berulang).
2. Hero: H1 "Human. Relevant. Unexpected"; display text "Good Sound"; H2 "We represent rare, and genre-bending contemporary music made by real artists and producers from around the world for commercials, television, films and more. As an artist-run creative music agency, we focus on upholding human creativity and raising the importance of music in culture."
3. Products: heading "PRODUCTS"; "What We Offer"; 4 layanan: "Original Music" — bespoke music created with independent artists and composers; "Library Licensing" — "All Genres. All Good Sound.", "10k+ library of one-stop and easy to clear music from around the world, past and present."; "Music Supervision" — "Want something un-earthed? We can search, negotiate and clear any song in the world, budget permitting."; "Creative Services" — "Brand activations, short-video campaigns, in-store playlisting, Mnemonics, Sonic Brand development, and Bulk Licensing Retainers to fit your ongoing creative needs."
4. Library: H2 "We have curated an exclusive searchable library of music, so you can find the most artistically expressive songs for your project."; "Library Access" — akses via akun DISCO gratis untuk request akses lagu hi-res yang bisa diunduh.
5. Partnership: heading "PARTNERSHIP"; "Who We Work With"; strip logo klien (marquee): "Louvain Voss", "Nixa", "Paragon Pictures", "HBX", "Coinpath", "Toyoda Motors", "Amazen", "Appleby", "Tarvo", "lulu", "Adivo".
6. Footer: display text "Good Sound" (wavy/distorted) + blok footer (§3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun, dalam mata uang apa pun.
- Statistik: "10k+ library of one-stop and easy to clear music from around the world, past and present."
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Human. Relevant. Unexpected" (1 h1 di HTML mentah).
- H2: dua paragraf panjang di §5 butir 2 dan 4.
- Cookie: TIDAK ADA. 0 "cookie" di HTML mentah; tidak ada teks/tombol cookie di halaman mana pun.
- Video/iframe: TIDAK ADA. 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah; tidak ada video yang diputar.
- Loading: first load 8 gambar decoded + 1 pending; tidak ada yang unavailable. Saat scroll berikutnya 0–8 decoded, 0 pending.
- Reload: setelah 1× reload, URL dan judul "Ridgeline 22" sama, posisi scroll kembali di footer.
- Animasi/layout: marquee strips berulang ("Check out our new site" + strip logo klien). Selama scroll, teks dari section berbeda bertumpuk di viewport — mis. teks intro footer muncul di atas area header dan panel "What We Offer" terpotong/bertumpuk di posisi scroll menengah — dan grafik "Good Sound" besar di footer punya treatment wavy/distorted. Overlap ini terlihat di screenshot diam; TIDAK ADA animasi timed terpisah yang terukur.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Marquee banner | marquee 125s linear infinite (terukur di CSS) | linear | terverifikasi |
| 2 | Marquee logo klien | marquee 2000s linear infinite (terukur di CSS) | linear | terverifikasi |
| 3 | Pulse | pulse 2s infinite (terukur di CSS; elemen tidak teridentifikasi) | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 4 | Transisi enter/exit | keyframe enter/exit (terukur di CSS) | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 5 | Teks bertumpuk | teks bertumpuk/terpotong di posisi scroll menengah (terverifikasi observasi); tidak ada animasi timed yang terukur | tidak tercatat | terverifikasi |
| 6 | Gambar homepage | 8 gambar decoded + 1 pending saat first load; 0–8 decoded, 0 pending setelahnya (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Gambar /about | 1 decoded + 5 pending; sebagian besar top view blank krem/putih; hanya 1 foto artist terlihat jelas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Gambar /contact | 0 decoded + 5 pending; area 5 track/album images blank putih (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Video | 0 <video> di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 10 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Dua marquee strip (animasi CSS terukur 125s dan 2000s).
- Form email list (placeholder "hello@ridgeline22.example", tombol "Submit").
- Cart "Cart (0)".
- TIDAK ADA video, cookie, atau iframe.

## 9. SUBPAGE
- /pricing — 404 polos a JS framework. Judul tab: "404: This page could not be found." H1: "404". H2: "This page could not be found." TIDAK ADA copy, navigasi, footer, harga, atau tombol lain. 0 gambar decoded/pending/unavailable. TIDAK ADA redirect.
- /about — Judul tab: "About - Ridgeline 22". H1: none shown. H2: "Curation From Our Team", "Our Team". H3: "What We Provide". Copy: "Featured Artists include:"; "We provide free searches and license proposals for your use based on your budget, timeline, and project type." Tim: "Alex", "Creative Sync + Creative Director"; "Ben", "A&R Manager"; "Sarah", "Marketing Manager"; "Crystal", "Hospitality @ Good Space". Nama artist di bawah foto hanya sebagian terlihat — TIDAK dikutip. Loading: 1 decoded + 5 pending; sebagian besar top view blank krem/putih; hanya 1 foto artist terlihat jelas; gambar kedua hanya sliver atas dalam frame dashed; frame ketiga di kanan tampak blank. Teks header/footer juga bertumpuk di atas view. Harga: none. Cookie: none. Video/iframe: none.
- /blog — 404 polos a JS framework, sama seperti /pricing. Judul tab: "404: This page could not be found." H1: "404". H2: "This page could not be found."
- /contact — Judul tab: "Contact - Ridgeline 22". H1: none shown. H2: "Contact". Copy: "For general information:", "hello@ridgeline22.example", "For licensing inquiries:", email yang sama, "Follow Along:", "@ridgeline22.music", "@ridgeline22.goodspace", dan catatan submissions (menerima submissions musik unsolicited hanya dari referral artist roster, record labels, dan artist dari latar belakang beragam). Alamat: "1227 SE Starling St, Riverton, 00000". Loading: 0 decoded + 5 pending; area di bawah teks kontak (5 track/album images) tampak blank putih. Harga: none. Cookie: none. Video/iframe: none.
- /careers — 404 polos a JS framework, sama seperti /pricing dan /blog. Judul tab: "404: This page could not be found." H1: "404". H2: "This page could not be found."

## 10. FOOTER
- Display text "Good Sound" (wavy/distorted); "Ridgeline 22 is a full service music agency providing music services to brands, production companies, and anyone looking for Good Sound."; "We are made of musicians and producers working with artists and composers from around the world, hand-picking songs for your project's every need."; "Sign Up For Our Email List", placeholder "hello@ridgeline22.example", tombol "Submit"; "© 2025 Ridgeline 22 Music. All rights reserved."; "By Fernhill and Cole Mercer". Footer ada di homepage, /about, dan /contact; TIDAK ADA di halaman 404 (laporan: tidak ada navigasi/footer di 404).

## 11. ALUR PENGGUNA
- Banner → hero → products → library → partnership → footer. /about, /contact halaman kerja; /pricing, /blog, /careers → 404 polos a JS framework.

## 12. YANG BELUM PASTI
- H1 counts: 1/1/0/1/0/1 (index/pricing/about/blog/contact/careers).
- Pemetaan durasi marquee: CSS berisi dua animasi marquee (125s dan 2000s) dengan class animate-marquee dan animate-marquee-fast; pemetaan 125s→banner dan 2000s→logo strip mengikuti nama class (fast = 125s) dan BELUM terverifikasi per strip.
- "Ridgeline 22": 0 hit di HTML mentah (wordmark kemungkinan SVG) — header dibangun dengan teks "Ridgeline 22" sebagai display text (nama situs dari judul tab).
- Header/footer di /contact tidak dicatat terpisah di laporan, tetapi merupakan chrome situs yang sama (terbukti ada di /about) — dibangun sama seperti homepage.
- Nama artist di /about hanya sebagian terlihat — TIDAK dikutip.
- §8A No. 5 (overlap): TIDAK terisi — quirk layout statis, bukan animasi; tidak menjawab pertanyaan timing.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13.
