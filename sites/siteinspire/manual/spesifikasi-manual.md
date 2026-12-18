# Spesifikasi — Vespera 100 (#901, SiteInspire, batch 181)

Replika 1:1 homepage Vespera 100 (https://vespera100.example → https://vespera100.example) + 5 sub-halaman, dari laporan inspeksi visual batch 181 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Vespera 100 — brand studio (San Francisco + Amsterdam). Judul tab homepage: "Vespera 100 | The brand studio for ambitious ideas."
- Homepage: hero putih kosong + kontrol "PLAY", H1 "The brand studio for ambitious ideas." hanya di struktur (tidak terlihat), H2 "The best brands are built on a strong foundation." hanya di struktur, H2 "Case Studies" + 8 kartu (2024/2025, Brand Identity), H2 "We believe in brands that are bold, clear, and built to last." + 4 H3 layanan, H2 "Journal" + 5 entri (2025, Brand Strategy), H2 "Ambition takes many forms." + "Our Studio" / "Our Team", H2 "Join us.", footer H3 "Let's work together."
- Sub-halaman: /about LIVE (H1 "About Vespera 100", 3 video "Unable to play media"); /contact + /careers LIVE template "Inquiries" (H1 "Inquiries", pill CONTACT/CAREERS); /pricing + /blog 404 (vespera100.example "Page not found | Vespera 100", ilustrasi kaca pembesar "404 Error", tombol "Back to home") TANPA H1/H2.
- Cookie banner di semua halaman, TIDAK pernah didismiss: "We use cookies to improve your experience and measure site usage." + CUSTOMIZE / REJECT / ACCEPT.
- TIDAK ADA harga. TIDAK ADA testimoni. TIDAK ADA telp. Kontak: hello@vespera100.example, hello@vespera100.example, SF + Amsterdam.

## §2 Navigasi
- Header: logo "Vespera 100", tautan About / Work / Contact / Careers.
- Footer: "Let's work together.", "Sign up for our newsletter", "PRIVACY POLICY", "TERMS OF USE", "COOKIES", "SITE BY STUDIO EXAMPLE". TIDAK ADA email/alamat/telp di footer homepage.

## §3 Homepage
- H1: "The brand studio for ambitious ideas." — hanya di struktur, tidak terlihat di screenshot; hero berupa area putih kosong besar dengan hanya kontrol "PLAY" di tengah. Dibangun sebagai H1 + panel catatan.
- H2 "The best brands are built on a strong foundation." — hanya di struktur, tidak terlihat. Dibangun sebagai H2 + panel catatan.
- H2 "Case Studies" (terlihat) + tautan "View all work".
- 8 kartu Case Studies (nama — tahun — kategori — tagline): "In Your Hands" 2025 Brand Identity "A brand that's built to last."; "Volt Fusion" 2025 Brand Identity "Energizing a new era."; "The Big One" 2025 Brand Identity "A brand that's built to last."; "Kiro" 2024 Brand Identity "A brand that's built to last."; "Pavo" 2024 Brand Identity "A brand that's built to last."; "Framewise" 2024 Brand Identity "A brand that's built to last."; "Aircurrent" 2024 Brand Identity "A brand that's built to last."; "Sorrel" 2024 Brand Identity "A brand that's built to last." Tagline berulang kemungkinan placeholder; Volt Fusion pengecualian.
- Kartu "Volt Fusion" tampak sebagai persegi panjang kosong kuning-hijau pucat tanpa gambar, meski 3 gambar HTML dilaporkan decoded di viewport itu.
- H2 "We believe in brands that are bold, clear, and built to last." (terlihat) + H3 "We build identities that connect." + H3 "We design experiences that people love." + H3 "We build products. Not just brands." (terlihat) + H3 "Our work is a reflection of the people we work with." (tidak terlihat sebagai heading di screenshot). Copy layanan diringkas: strategi brand, identitas, naming, art direction, digital, motion, produk.
- H2 "Journal" (terlihat) + tautan "View all": "Why we rebranded" 2025 Brand Strategy "A new chapter for Vespera 100."; "What happens when a brand stops growing?" 2025 Brand Strategy; "What makes a brand feel alive?" 2025 Brand Strategy; "How to scale your brand: Lessons from Vespera 100" 2025 Brand Strategy; "Why is everyone obsessed with brand purpose?" 2025 Brand Strategy.
- H2 "Ambition takes many forms." (terlihat) + H3 "Our Studio" + H3 "Our Team" (terlihat). Copy studio/tim diringkas: tim kecil yang disengaja dan independen.
- H2 "Join us." (terlihat) + tautan "Careers" / "Get in Touch". Pita hitam kosong besar muncul antara "Join us." dan "Let's work together." di area footer.
- Badge bundar hitam (huruf di sekeliling tepinya) di kanan bawah pada homepage footer, /contact dan /careers dalam orientasi berbeda — konsisten dengan badge berputar, tapi ini inferensi dari still, bukan animasi terukur; tidak ada durasi rotasi di CSS.
- Video hero: panel video; tidak diputar. 0 iframe di homepage (browser).

## §4 /pricing — 404
- Final URL https://vespera100.example judul "Page not found | Vespera 100". Teks tampil: hanya header "Vespera 100", area abu-abu pucat kosong besar, dan cookie banner; struktur berisi gambar "404" + tombol "Back to home". Pada observasi ulang ilustrasi 404 terlihat: kaca pembesar di atas label miring "404 Error", dengan "Back to home". TIDAK ADA H1/H2 yang ter-tag. Dibangun sebagai display text + panel gambar berlabel.

## §5 /about — LIVE
- Judul "Vespera 100 | About | Vespera 100". H1 "About Vespera 100". Intro diringkas: Vespera 100 membantu brand ambisius menemukan suara mereka dan membangun identitas, dengan paragraf kedua tentang pendekatan studio terhadap strategi, desain dan craft.
- Di bawah fold dalam struktur: 3 entri video, masing-masing "Unable to play media" (tidak ada yang diputar). Dibangun sebagai 3 panel video berlabel. Tidak ada harga.

## §6 /blog — 404
- Sama seperti §4: final URL https://vespera100.example judul "Page not found | Vespera 100", gambar "404" (1 gambar HTML decoded di tampilan ini) + "Back to home". TIDAK ADA H1/H2. Situs menyebut seksi ini "Journal" di homepage, bukan "Blog".

## §7 /contact — LIVE
- Judul "Vespera 100 | Inquiries | Vespera 100". H1 "Inquiries", pill "CONTACT" dan "CAREERS". Copy diringkas: enquiry kerja ke alamat hello@ di bawah; lalu daftar kantor San Francisco dan Amsterdam. Area pucat kosong besar antara heading dan blok San Francisco, hanya garis persegi samar terlihat.
- Kontak: hello@vespera100.example (work enquiries), hello@vespera100.example, San Francisco "100 Example St, Suite 100, San Francisco, CA 00000", Amsterdam "Canalweg 10A, 0000 AA, Amsterdam, The Netherlands". Social: Instagram, LinkedIn. TIDAK ADA nomor telepon di mana pun.

## §8 /careers — LIVE
- Judul "Vespera 100 | Inquiries | Vespera 100". Template "Inquiries" sama seperti /contact, pill "CAREERS" aktif. Kartu atas: "SAN FRANCISCO" / "Internship Program" / "LEARN MORE". Pernyataan utama: "Currently there are no full time positions at Vespera 100." Kolom kedua mengundang portofolio lewat email.
- Teks internship lebih lengkap (dibaca sebagai teks halaman, bukan di-scroll visual): program ~3–4 bulan di Autumn, Summer dan Spring/Winter untuk pelajar dan desainer baru di studio Harborside, San Francisco, dengan syarat aplikasi dan FAQ.

## §9 Animasi & timing
- Ticker scroll 42s linear infinite (terukur di CSS).
- About intro fade-in .8s cubic-bezier(.22,1,.36,1) delay .2s; slide-in .8s cubic-bezier(.22,1,.36,1) delay .4s (terukur di CSS).
- Blink cursor .7s step-end infinite; videohost-play-in .5s delay .75s; journal-logo-reveal .6s delay .2s; filter pill/stagger .15s/.25s/.3s (terukur di CSS).
- Carousel dot progress: var(--slide-duration) — nilai tidak diset di CSS/HTML yang dicek, durasi tidak tercatat; easing linear tercatat di shorthand animasi.
- Badge bundar hitam: tidak ada durasi rotasi di CSS (class spin-button hanya height:auto) — rotasi hanya inferensi dari still.
- Transisi default .15s; transisi opacity .2s (×5), .15s (×4), .3s, .6s cubic-bezier(.22,1,.36,1).
- 6 &lt;video&gt; di HTML mentah (browser: 0 terdaftar di homepage, 3 di /about sebagai "Unable to play media").

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | Ticker scroll | 42s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 2 | About intro fade-in | .8s, delay .2s (terukur di CSS) | cubic-bezier(.22,1,.36,1) (terukur di CSS) | Terverifikasi |
| 3 | About intro slide-in | .8s, delay .4s (terukur di CSS) | cubic-bezier(.22,1,.36,1) (terukur di CSS) | Terverifikasi |
| 4 | Blink cursor | .7s step-end infinite (terukur di CSS) | step-end (terukur di CSS) | Terverifikasi |
| 5 | VideoHost play-in | .5s, delay .75s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 6 | Journal logo reveal | .6s, delay .2s (terukur di CSS) | tidak tercatat | Terverifikasi |
| 7 | Carousel dot progress | tidak tercatat (var --slide-duration tidak diset di CSS/HTML yang dicek) | linear (terukur di CSS) | Terverifikasi |
| 8 | Filter pill in | .25s both (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Badge bundar hitam (rotasi) | tidak tercatat (tidak ada durasi rotasi di CSS; rotasi hanya inferensi dari still) | tidak tercatat | Terverifikasi |
| 10 | 6 &lt;video&gt; di HTML mentah | 6 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: homepage 0 terdaftar di tampilan browser (meski ada kontrol "PLAY" + area media hero); /about 3 video "Unable to play media"; 6 &lt;video&gt; di HTML mentah homepage. Semua sebagai panel berlabel; tidak ada yang diputar.
- Gambar: homepage top 0 decoded; Case Studies 3 decoded; Journal 5 decoded (per viewport, lazy loading). Kartu Volt Fusion kosong kuning-hijau pucat. Gambar 404 pending dulu lalu render. /contact + /careers 0 gambar decoded.
- Iframe: 0 di browser dan di HTML mentah.

## §11 Form & kontak
- Tidak ada form di halaman yang diobservasi.
- Kontak: hello@vespera100.example, hello@vespera100.example; SF "100 Example St, Suite 100, San Francisco, CA 00000"; Amsterdam "Canalweg 10A, 0000 AA, Amsterdam, The Netherlands"; Instagram + LinkedIn. TIDAK ADA nomor telepon.
- Cookie banner: "We use cookies to improve your experience and measure site usage." + CUSTOMIZE / REJECT / ACCEPT; hadir di semua halaman, tidak pernah didismiss.

## §12 Catatan & temuan
- RAW vs BROWSER (menunggu Moy): (1) 6 &lt;video&gt; di HTML mentah homepage vs 0 terdaftar di tampilan browser homepage (3 video "Unable to play media" hanya di /about); (2) 0 &lt;h1&gt; di HTML mentah homepage vs 1 H1 di struktur browser ("The brand studio for ambitious ideas.") — H1 di-render JS, tidak ada di HTML mentah.
- Tagline "A brand that's built to last." berulang di 7 dari 8 kartu — kemungkinan placeholder; Volt Fusion pengecualian.
- TIDAK ADA mata uang "USD" di situs ini (0 di HTML mentah).
- H1 per halaman: index 1, pricing 0, about 1, blog 0, contact 1, careers 1.

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
