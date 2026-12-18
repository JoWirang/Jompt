# SPESIFIKASI REPLIKA — Beacon Labs 40 (#892, SiteInspire, batch 179)

## 1. IDENTITAS
- Situs: Beacon Labs 40 — https://beaconlabs40.example
- Nomor: #892 (fase 2 SiteInspire)
- Folder: `siteinspire/Beacon Labs 40/`
- Judul tab: homepage "Beacon Labs 40 - Stop talking about it. Start making it."; /pricing "Page not found - Beacon Labs 40" (404); /about "About - Beacon Labs 40"; /blog → /thinking "Thinking - Beacon Labs 40"; /contact "Contact - Beacon Labs 40"; /careers → /about "About - Beacon Labs 40".

## 2. RINGKASAN
Homepage H1 1 terlihat: "Stop talking about it. Start making it." — huruf beranimasi saat load (offset/staggered sebelum menetap). /pricing 404 H1 "Oh no, this page is missing." /blog redirect ke /thinking (H1 "Thinking"); /careers redirect ke /about (H1 "19 years in the making"). /contact H1 "Talk to us". Cookie banner ADA, teks persis + tombol DECLINE/ACCEPT, tidak pernah ditutup. Homepage 1 video "Unable to play media." Footer TIDAK ADA email/alamat/telp (kontak hanya di struktur /contact: hello@beaconlabs40.example, Unit 1A, 10 Example Road, London EC0 0AA). 5 nama testimoni SAJA, tanpa teks kutipan. Banyak image pending saat sampling (lazy loading, bukan gagal permanen).

## 3. STRUKTUR NAVIGASI
- Header: logo "Beacon Labs 40" + nav "CLIENTS", "WHAT WE DO", "THINKING", "EVENTS", "ABOUT", "CONTACT". Pill "ABOUT" tampil terisi/terpilih di view homepage.
- Footer: form newsletter + "FOLLOW US" (LinkedIn, Instagram) + "ED&I POLICY", "PRIVACY POLICY", tombol "COOKIE SETTINGS", badge "Secure Basics certified", "©2026 BEACON LABS 40 HOLDINGS LTD." + "ALL RIGHTS RESERVED".

## 4. WARNA & TIPOGRAFI
- Warna: putih dominan + section hitam ("MAKE SOMETHING PEOPLE WANT." dan events); nilai token warna tidak tercatat di CSS yang diambil.
- Font (terminal): Grotesk Sans, Grotesk Mono, Display Serif.
- Durasi/easing (terminal): --duration-fast .12s, --duration-base .2s, --duration-slow .32s, --duration-reveal .56s (desktop) / .8s (mobile ≤47.99rem), --duration-spring-snap .317s; --ease-out cubic-bezier(.2,0,0,1), --ease-in cubic-bezier(.4,0,1,1), --ease-in-out cubic-bezier(.45,0,.15,1), --ease-reveal cubic-bezier(.16,1,.3,1), --ease-spring-snap linear(...); --motion-build 1.2s cubic-bezier(.22,.6,.36,1); --motion-hero-word .9s; --motion-quote-dwell 8s (motion-countdown linear); motion-unhold 1ms 3s forwards; keyframes motion-* (35 nama: motion-word-hero, motion-countdown, motion-marquee, motion-fade, motion-rise, motion-drift, motion-wipe, motion-spotlight, motion-opening, motion-build, motion-build-lift, motion-build-media, motion-build-rise-out, motion-busy, motion-busy-pulse, motion-draw, motion-fan-deal, motion-fan-spread, motion-fan-tilt, motion-ink, motion-lift, motion-media-settle, motion-quote-fade-out, motion-quote-out, motion-roll, motion-slide, motion-turn, motion-unhold, motion-vt-blur, motion-vt-out, motion-vt-rise, motion-arrive-in, motion-arrive-settle, motion-arrive-turn); breakpoint 40rem/48rem/64rem/80rem; prefers-reduced-motion: reduce (×2).
- H1 mentah: 1; 1 &lt;video&gt;; 0 &lt;iframe&gt;; 13 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header + cookie banner (fixed bawah).
2. Hero: H1 "Stop talking about it. Start making it." + intro + video hero (disabled).
3. "WHAT WE DO" + 4 item level-3.
4. "MAKE SOMETHING PEOPLE WANT." (latar hitam).
5. "HERE'S SOME WE MADE EARLIER": 6 proyek.
6. "THESE ARE THE PEOPLE": statistik 130 / 110+ / 15.
7. "WHAT DO YOU THINK OF WHAT WE DO?": 5 testimoni (nama saja).
8. "WHAT'S COMING UP": events Maverick Talks + AI in Focus.
9. "LET'S START MAKING" + "GET IN TOUCH".
10. "JOIN OUR NEWSLETTER" + form.
11. "FOLLOW US" + footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun. /pricing adalah 404.
- Statistik: "130 global organisations", "110+ products taken to market", "15 industries".

## 7. DETAIL HOMEPAGE
- H1: 1, terlihat: "Stop talking about it. Start making it." Saat load pertama headline mid-animation — "Stop talking" besar dan terlihat, huruf offset/merakit dan "about it." di bawahnya — wording lengkap dikonfirmasi dari struktur halaman dan kata yang terlihat. Satu H1.
- H2 (persis, urutan halaman): "WHAT WE DO", "MAKE SOMETHING PEOPLE WANT.", "HERE'S SOME WE MADE EARLIER", "THESE ARE THE PEOPLE", "WHAT DO YOU THINK OF WHAT WE DO?", "WHAT'S COMING UP", "LET'S START MAKING", "JOIN OUR NEWSLETTER", "FOLLOW US". Empat item di bawah "WHAT WE DO" level 3: "RESEARCH & STRATEGY", "EXPERIENCE DESIGN", "TECHNOLOGY & AI", "DELIVERY & LAUNCH".
- Copy (diringkas): intro — Beacon Labs 40 adalah konsultan produk digital berisi strategist, designer dan engineer yang mengubah ide ambisius menjadi produk nyata yang dicintai orang. "WHAT WE DO" — untuk ide samar, ambisi berani atau masalah yang tak bisa didefinisikan, bawa ke mereka; mereka mewujudkannya lalu membuatnya bekerja, dengan tim kecil fokus dan fokus tanpa henti pada value. Deskripsi level-3 (diringkas): strategi dari live test bukan slide deck, dibuktikan dengan orang dan data nyata; desain untuk produk yang bekerja untuk orang, intuitif, aksesibel dan benar-benar berguna; AI sebagai anggota terbaru tim delivery, dipasangkan dengan judgement manusia; desain, produk dan engineering disatukan untuk membangun cepat dan terus belajar/iterasi setelah launch. Events "WHAT'S COMING UP" — entri "Maverick Talks" dan "AI in Focus", event 2026/2027 termasuk event London dan New York (deskripsi diringkas, tidak dikutip penuh karena beberapa baris). Newsletter string persis: "Keep up to date with our latest work, talks and thinking", "Your email address", "Join the newsletter", "By signing up you agree to our privacy policy. Unsubscribe any time." Footer persis: "©2026 BEACON LABS 40 HOLDINGS LTD." dan "ALL RIGHTS RESERVED".
- Work (nama, tahun, tagline persis; tanpa label kategori terpisah): GEF — Global Economic Forum — "Polyverse" — 2025 — "A skills-based model for AI-driven education."; Riviera Lions — 2025 — "Designing a new festival and ticketing platform"; Grocera — "Zoomcart" — 2024 — "Rapid grocery delivery in 20 minutes or less."; Skyfinder — 2022 — "Saving travellers hours of search."; Pollo's — 2023 — "A new digital home for the world’s most loved chicken."; Albion Airways — 2025 — "A new generation of online check-in."
- Testimoni: nama saja — Jon Mareda, Wil Hatton, Lora Jennings, Marc Reeve, Dan Waller. 5 artikel testimoni di section "WHAT DO YOU THINK OF WHAT WE DO?". Teks TIDAK dikutip.
- Video/iframe: homepage 1 video di struktur atas, disabled dengan teks "Unable to play media." Tidak ada video yang dimainkan, tidak ada yang terlihat bermain di view scroll mana pun. 0 iframe di view homepage mana pun. /pricing 0, 0; /about 0, 0; /thinking 0, 0; /contact 0, 0; /careers (redirect /about) 0, 0.
- Loading: HTML-image counts per view (decoded / pending / unavailable): homepage top awal 1 / 0 / 0; langkah 2: 1 / 0 / 0; langkah 3 ("WHAT WE DO") 0 / 2 / 0; langkah 4 (GEF/Riviera Lions) 1 / 4 / 0 — gambar GEF dan Riviera Lions di bawah heading tampil sebagai persegi blank abu-abu/hitam saat sampling; langkah 5 (Grocera/Skyfinder) 0 / 5 / 0, dengan area hitam blank besar di bawah item work; langkah 6: 0 / 4 / 0; langkah 7 (Pollo's/Albion Airways) 0 / 2 / 0 — kedua gambar proyek tampil sebagai persegi blank abu-abu pucat; langkah 8 (testimoni) 0 / 1 / 0; langkah 9 (events) 0 / 1 / 0 — area gambar events persegi blank hitam besar; langkah 10 ("LET'S START MAKING"/newsletter) 1 / 1 / 0; footer dan setelah reload 1 / 0 / 0 di tiap view. Reload mempertahankan posisi scroll di footer. Tidak ada image "unavailable" (0 di semua view homepage). /pricing 404: 1 / 0 / 0 — ilustrasi 404 render. /about kunjungan pertama 0 / 12 / 0 — strip foto hampir seluruhnya persegi blank gelap; kunjungan kedua via /careers 12 / 0 / 0 — semua 12 foto terlihat. /thinking 2 / 0 / 0. /contact 1 / 3 / 0 — tiga portrait tampil sebagai persegi blank pucat di atas. Tidak ada halaman yang gagal render; area blank adalah persegi pending-image dan area latar hitam yang memang bagian desain di section "MAKE SOMETHING PEOPLE WANT." dan events.
- Animasi/gerakan: saat load pertama, huruf H1 beranimasi/merakit ke tempatnya, huruf terlihat offset dan staggered sebelum menetap. Saat scroll, section dan gambar work berturut-turut ter-reveal; gambar yang tadinya persegi blank abu-abu/hitam di satu view tampil di view berikutnya — konsisten dengan lazy loading saat scroll, bukan carousel atau gerakan kontinu. Strip foto About adalah strip lebar yang overflow horizontal; di kunjungan kedua statis dan termuat penuh, tanpa gerakan di atas. Tidak ada video autoplay, carousel, rotating banner atau gerakan kontinu lain yang terlihat bermain di homepage atau atas sub-halaman. Cookie banner tetap statis di bawah viewport.
- Scrolling: bekerja; reload mempertahankan posisi scroll di footer.
- Cookie banner: ADA, tidak pernah ditutup. Teks persis: "We use analytics and session recording to see what people read here and where the site gets in the way. Nothing that follows you elsewhere. Cookie & privacy policy." Tombol "DECLINE" dan "ACCEPT". Hadir di bawah homepage sepanjang scroll dan setelah reload, dan di bawah top About, Thinking, Contact dan Careers/About yang di-redirect. TIDAK terlihat di top view /pricing 404. Di homepage menutupi baris footer paling bawah di view scroll akhir. Struktur halaman memotong kalimat yang sama, tapi wording screenshot di atas adalah teks lengkap yang terlihat.
- Testimoni: 5 nama; teks tidak dikutip.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Huruf H1 merakit (motion-word-hero) | .9s (terukur di CSS, --motion-hero-word) | cubic-bezier(.16,1,.3,1) (terukur di CSS, --ease-reveal) | terverifikasi |
| 2 | Motion build (motion-build) | 1.2s (terukur di CSS, --motion-build) | cubic-bezier(.22,.6,.36,1) (terukur di CSS, --motion-build-ease) | terverifikasi |
| 3 | Testimoni carousel dwell (motion-quote-dwell) | 8s (terukur di CSS, --motion-quote-dwell) | linear (terukur di CSS, motion-countdown) | terverifikasi |
| 4 | Transisi cepat | .12s (terukur di CSS, --duration-fast) | cubic-bezier(.2,0,0,1) (terukur di CSS, --ease-out) | terverifikasi |
| 5 | Transisi dasar | .2s (terukur di CSS, --duration-base) | cubic-bezier(.2,0,0,1) (terukur di CSS, --ease-out) | terverifikasi |
| 6 | Transisi lambat | .32s (terukur di CSS, --duration-slow) | cubic-bezier(.2,0,0,1) (terukur di CSS, --ease-out) | terverifikasi |
| 7 | Reveal | .56s desktop / .8s mobile (terukur di CSS, --duration-reveal) | cubic-bezier(.16,1,.3,1) (terukur di CSS, --ease-reveal) | terverifikasi |
| 8 | Spring snap | .317s (terukur di CSS, --duration-spring-snap) | linear(...) (terukur di CSS, --ease-spring-snap) | terverifikasi |
| 9 | 1 &lt;video&gt; di HTML mentah | 1 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 13 &lt;img&gt; di HTML mentah | 13 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner fixed di bawah di homepage + sub-halaman (kecuali top /pricing 404), tidak pernah ditutup.
- Video hero dibangun sebagai panel berlabel "Unable to play media."
- Gambar proyek/events/testimoni yang pending dibangun sebagai panel blank berlabel (lazy loading).
- Testimoni 5 nama + panel "quote text not verified".
- /blog redirect ke /thinking; /careers redirect ke /about — dibangun dengan konten target + panel catatan redirect.
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://beaconlabs40.example 404. Top menampilkan header, lalu H1 besar "Oh no, this page is missing." + copy "It looks like you've taken a wrong turn. Don't worry, it happens to the best of us." + tautan "BACK TO HOME". Ilustrasi 404 — bar-chart biru dengan potongan jatuh dan figur kecil — terlihat di kiri bawah, sebagian terpotong viewport. Tidak ada cookie banner di top view ini.
- /about — final URL https://beaconlabs40.example Ada. Top menampilkan H1 "19 years in the making" + intro "We set Beacon Labs 40 up in 2007 to prove a simple idea: making beats talking endlessly about strategy." Di bawahnya strip foto studio/event dua baris. Kunjungan pertama sebagian besar foto blank/pending; di kunjungan berikutnya via /careers semuanya terlihat.
- /blog — diminta https://beaconlabs40.example redirect ke final URL https://beaconlabs40.example Ada. Top menampilkan H1 "Thinking" + intro "Essays, opinions and updates from Beacon Labs 40. On strategy, design, technology and AI — and the craft of making things." Artikel featured di atas: "How 'vibe coding' and AI make it faster to prototype and test new product ideas", oleh Jamie Brasher, 26 Nov 2026, tag "AI".
- /contact — final URL https://beaconlabs40.example Ada. Top menampilkan H1 "Talk to us", diikuti baris 4 foto portrait; 1 decoded dan 3 blank/pending di top view, yang keempat sebagian terpotong di tepi kanan. Alamat London dan email di struktur di bawah top view, tidak terlihat di screenshot atas.
- /careers — diminta https://beaconlabs40.example redirect ke final URL https://beaconlabs40.example Top identik dengan top About — H1 "19 years in the making" dan intro 2007 yang sama — dengan strip foto termuat penuh (12 decoded, 0 pending di kunjungan itu). Tidak ada heading, copy atau daftar jobs khusus careers di atas.

## 10. FOOTER
- Homepage footer: form newsletter + "FOLLOW US" (LinkedIn, Instagram) + "ED&I POLICY", "PRIVACY POLICY", tombol "COOKIE SETTINGS", badge "Secure Basics certified", "©2026 BEACON LABS 40 HOLDINGS LTD. ALL RIGHTS RESERVED". Email: TIDAK ADA. Alamat: TIDAK ADA. Telepon: TIDAK ADA. Kontak hanya di struktur /contact: hello@beaconlabs40.example, Unit 1A, 10 Example Road, London EC0 0AA (kantor London); itu konten halaman kontak, bukan footer, dan tidak ada nomor telepon di sana.

## 11. CATATAN TERMINAL
- Homepage 177.060 byte (curl 28 Nov 2026, HTTP 200). CSS: 2 file eksternal (/_next/static/immutable/chunks/10oskwd-t0g2z.css 1.699 byte + 3i47p9rs5ef29.css 141.264 byte), total 142.957 karakter.
- 1 &lt;video&gt;, 0 &lt;iframe&gt;, 13 &lt;img&gt;, 1 &lt;h1&gt;, 0 USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 12. PERBEDAAN & BATASAN
- /blog redirect ke /thinking; /careers redirect ke /about — dibangun dengan konten target + catatan redirect.
- Banyak gambar pending saat sampling — dibangun sebagai panel blank berlabel (lazy loading, bukan gagal permanen; yang pending di kunjungan pertama ter-decode di kunjungan berikutnya).
- Video hero "Unable to play media." — dibangun sebagai panel video berlabel, bukan &lt;video&gt;.
- Footer TIDAK ADA kontak — email/alamat hanya di struktur /contact, dicatat sebagai catatan di halaman kontak.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 17.
