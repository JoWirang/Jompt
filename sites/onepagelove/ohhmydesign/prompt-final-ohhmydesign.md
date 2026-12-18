# Prompt Final — Type & Grid East (Batch 200)

## Informasi situs
- Nomor: #997
- Situs: Type & Grid East — typegrideast.example
- Sumber: OnePageLove
- Judul tab: homepage "Type & Grid East | Design & Development Studio for Brands That Convert"; /pricing, /about, /careers "Page Not Found | Type & Grid East"; /blog "Blog | Type & Grid East"; /contact "Contact | Type & Grid East".
- Lingkungan observasi: Environment 1.
- Redirect: semua URL ke bentuk www (typegrideast.example → typegrideast.example).

## Struktur halaman
- index.html: homepage langit biru pucat (top bar + H1; marquee; statistik; kerja; "What's up"; panel horizontal "What we make"; testimoni nama saja; harga; FAQ; CTA; footer).
- pricing.html / about.html / careers.html: 404 gaya Figma yang sama (H1 "This frame doesn't exist.").
- blog.html: LIVE (H1 "Honest takes, no fluff.", 2 kartu artikel).
- contact.html: LIVE (H1 "Let's make yours impossible to ignore.", form dari listing).
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Atas: langit biru pucat + awan + swirl partikel + penggaris di tepi atas. Top bar: "Type & Grid East", pill "available for projects", jam live "LIVE ·", nav "Home"/"About"/"Process"/"Services"/"Work"/"Pricing"/"Contact" (Contact pill hitam), "hello@typegrideast.example" kanan atas.
- H1 "Let's design something your customers can't ignore."
- Tombol/link: "Get an estimate", "See the work", "Scroll", "Watch showreel ▶ 2 min", "Start a project", "Book a discovery call", "Start with a call", "Have a project in mind? Let's build.", "Back to top".
- Statistik: "350+ projects delivered", "40+ happy clients", "2x average ROI", "3 days to first design".
- Marquee: "STOP LOOKING AVERAGE —" (durasi TIDAK diukur di browser).
- H2 (urutan lengkap): "Brands that decided to stop looking average.", "Some work, no small talk.", "What's up, Type & Grid East?", "What we make", "Same brief, completely different result.", "They said it, we didn't", "Ideas don't sleep", "Pick your plan", "Frequently asked questions", "HAVE AN IDEA WORTH BUILDING?".
- H3 "What we make": "Brand Design", "Web Design", "Motion & 3D", "Design+Dev" (panel horizontal scroll-driven, durasi TIDAK diukur).
- H3 di atas "They said it, we didn't" (dari listing): "The plan", "The work", "The people".
- Kerja fitur TANPA harga: "Kaelio", "VAYU", "The Linen Co." ("Work 2024 – 2026").
- Harga: DESIGN "$1,499 /month" (coret "$1,699"), DESIGN+DEV "$1,999 /month" ("MOST PICKED"). Kartu ketiga HANYA sebagian terlihat — harganya TIDAK terlihat, TIDAK diklaim.
- Copy panjang DIRINGKAS: studio desain dan development untuk merek, desain khas berfokus konversi, desain pertama cepat, unlimited request/revisi di paket, tanpa formulir panjang dan meeting tanpa akhir.
- Testimoni NAMA saja: Kate, Mike, Rayees R. (video, "PLAY"/"VERIFIED"); Dipak Vadera, Atul Guleria, Mrinalini Agarwal, Liz Adkins (tertulis) + panel "quote text not verified".
- FAQ: H3 "What does the process look like?", "How fast will I see the first design?", "Do you work with startups or only big brands?", "What if I don't like the design?" — jawaban TIDAK dibuka, dibangun sebagai panel "Answer not recorded".
- Indikator progres scroll 5% → 100% (teramati, durasi TIDAK diukur).
- Footer: email "hello@typegrideast.example" (2×), heading "STUDIO"/"COMPANY"/"CONNECT", link "About"/"Services"/"Work"/"Blog"/"Pricing"/"FAQ"/"Contact"/"Privacy"/"Terms"/"Instagram"/"LinkedIn"/"Behance"/"Email", copyright HANYA dari listing "© 2026 · made by Type & Grid East, not framer". TANPA alamat/telepon.
- Video: 6 elemen video di listing (3 kartu layanan + 3 testimoni; layanan "Unable to play media." HANYA dari listing) — dibangun sebagai panel video berlabel. 0 iframe.
- TANPA cookie banner.

## Isi sub-halaman
- /pricing, /about, /careers: 404 gaya Figma yang sama — "404" besar ("0" tengah oranye), "ERROR 404 · FRAME NOT FOUND", H1 "This frame doesn't exist.", tombol "Undo, take me home ⌘ Z" + "See the work", panel "pages.fig" (Home / Work / Services / Pricing / Contact).
- /blog LIVE: H1 "Honest takes, no fluff."; 2 kartu artikel ("Why most websites feel forgettable (and how to fix yours)" — "10 min read", "Oct 21, 2026", "Design"; "Your website is not a brochure. It's a salesperson." — "7 min read", "Oct 20, 2026", "Design").
- /contact LIVE: H1 "Let's make yours impossible to ignore."; kartu "hello@typegrideast.example" + "Book a discovery call"; form HANYA dari listing ("WHO ARE YOU?", "WHAT DO YOU NEED?", "BUDGET?", "HOW CAN WE HELP YOU?" + tombol "Send it, let's talk →") — form terlihat blur di screenshot.

## §8A — Durasi dan easing animasi (10 baris; filled 10/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 8 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (22 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Jam live "LIVE ·" | tidak tercatat (jam berubah antar view, interval tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Marquee "STOP LOOKING AVERAGE —" | 30 detik linear infinite (ticker, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | Animasi hero (CSS) | 0,7 detik / 0,85 detik (heroIn, terukur di CSS) | cubic-bezier(.2,.7,.2,1) (terukur di CSS) | Terverifikasi |
| 8 | Panel horizontal "What we make" | terikat posisi scroll (teramati); animasi scroll 26 detik linear infinite (terukur di CSS); indikator progres scroll 5% → 100% (teramati) | linear (terukur di CSS) | Terverifikasi |
| 9 | Animasi lain (CSS) | 1,05 detik steps(1) infinite (caretBlink) / 4,6 detik ease-in-out infinite (aaBreath) / 5,5 detik ease-in-out infinite (curFloat) (terukur di CSS) | steps(1) / ease-in-out (terukur di CSS) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 10/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 8 `<video>`, 22 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- H1 mentah "IMPOSSIBLE TO IGNORE." vs H1 browser "Let's design something your customers can't ignore." — teks H1 browser 0 kemunculan di HTML mentah; build mengikuti browser.
- Harga mentah punya tier ketiga: $2,499 — browser hanya melihat $1,499 dan $1,999 karena kartu ketiga terpotong; build mengikuti browser (kartu ketiga tanpa harga), tier $2,499 dicatat di sini.
- "STOP LOOKING AVERAGE" 0 kemunculan di HTML mentah (dirender JS) — dibangun dari observasi browser.
- Video mentah: 3 video layanan (data-src /assets/svc-brand, /assets/svc-uiux, /assets/svc-webdev, muted loop) + 3 video testimoni + 2 lagi — browser listing melaporkan 6 video.
- 3 gambar carousel + 1 gambar kecil layanan dilaporkan unavailable oleh browser tapi tidak kosong di screenshot — transien/tidak terkonfirmasi.
- Terminal: OK — homepage 343.008 byte; CSS hanya inline `<style>` 22 blok (190.062 karakter), tidak ada file CSS eksternal. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Reload mengembalikan posisi scroll ke footer, bukan ke atas.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 343.008 byte; CSS hanya inline `<style>` 22 blok (190.062 karakter), tidak ada file CSS eksternal.
- Jumlah mentah: 8 `<video>`, 22 `<img>`, 1 `<h1>`, 0 `<iframe>` (satu string `<iframe` di HTML mentah ada di dalam kode JS, bukan elemen). Literal "USD": 0 kali.
- Keyframes terukur (91 nama): ticker 30 detik linear infinite; scroll 26 detik linear infinite; heroIn 0,7 detik / 0,85 detik cubic-bezier(.2,.7,.2,1); caretBlink 1,05 detik steps(1) infinite; blink 1,2 detik / 1,9 detik; aaBreath 4,6 detik ease-in-out infinite; curFloat 5,5 detik ease-in-out infinite; barPulse 2,4 detik ease-in-out infinite; capyStep 0,4 detik ease-in-out infinite; cstmtRv 0,5–0,6 detik cubic-bezier(.2,.75,.3,1); diffFade 0,35–0,55 detik; popIn, floaty, drift, wave, slide, sparkPop (durasi di CSS, lihat file).
- Easing: tersering linear (77 kali), lalu ease (41), ease-in-out (36); cubic-bezier(.2,.8,.2,1) (14 kali), cubic-bezier(.2,.7,.2,1) (11 kali), cubic-bezier(.6,.1,.2,1) (9 kali).
- Transition terukur: 159 deklarasi transition di CSS; durasi tersering tidak dihitung di langkah ini.
- Font: Urbanist, Hanken Grotesk, Space Mono, Anton, Archivo, Fraunces (Google Fonts).
- Breakpoint: max-width 760px (12 aturan), 900px, 820px, 680px, 560px, 1080px; prefers-reduced-motion: reduce (22 aturan).
- Yang BELUM TERAMATI: durasi transition tersering (tidak dihitung); durasi carousel testimoni (tidak ada di CSS); durasi panel horizontal "What we make" selain scroll 26 detik; nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 8 `<video>`, 22 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- H1 mentah "IMPOSSIBLE TO IGNORE." vs H1 browser "Let's design something your customers can't ignore." — build mengikuti browser.
- Harga mentah punya tier ketiga $2,499 — browser hanya melihat $1,499 dan $1,999; build mengikuti browser.
- "STOP LOOKING AVERAGE" 0 kemunculan di HTML mentah (dirender JS).
- 3 gambar carousel + 1 gambar kecil layanan dilaporkan unavailable — transien/tidak terkonfirmasi.
- Reload mengembalikan posisi scroll ke footer, bukan ke atas.
