# PROMPT FINAL — Alder Systems 20 (#724, Lapa, batch 145)

Replika 1:1 situs Alder Systems 20 (https://aldersystems20.example) — homepage + 5 sub-halaman (/pricing, /about, /blog, /contact live; /careers 404). Tulis SEMUA copy dari spesifikasi `spesifikasi-steno.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (logo "aldersystems20.example", "Company", "Use Cases", "Start a Demo") di atas halaman; sticky TIDAK diklaim di homepage.
- Hero: H1 "Influence everywhere. All at once."; portrait besar (panel berlabel) + mock chat dengan "Emma" sebagai panel berlabel (teks chat TIDAK dibangun — tidak terverifikasi); tombol "Start a Demo", "Talk to our team", "Book a demo", "Create yours", "Learn more", "View all".
- H2 berurutan: "Your Twin, custom built"; "Infinitely scale your influence"; "Scale authentic connections"; "Your brand, infinitely scaled"; "Experts, Coaches, Influencers, Brands — The power of one, delivered at scale"; "Powering millions of conversations"; "Ask away"; "Unlock your next level of influence".
- Section Tony Hsieh: klaim "4,000+ meetings booked in 90 days"; nama "Tony Hsieh, Co-Founder of Zappos, Author of Delivering Happiness".
- Carousel Experts: "Alex Hormozi", "Dr. Jordan Peterson", "Richard Branson", "Chris Bumstead", "Jocko Willink", "Gary Vaynerchuk", "Steven Bartlett" (beberapa kartu terpotong di tepi kanan — bangun apa adanya).
- "Powering millions of conversations": stat besar "3M+" saja (angka lain tidak terbaca — jangan tambah).
- Testimoni: kutipan "Best example of useful AI I have ever seen so far." + panel catatan "attribution not verified" (atribusi tidak tercatat saat observasi).
- FAQ "Ask away": 5 pertanyaan persis sesuai spesifikasi §7 — jawaban TIDAK dibangun.
- CTA akhir: "Unlock your next level of influence" + "Ready to scale your influence?".
- Footer: textbox "Signup for updates" + tombol "Sign up"; kolom "Experts", "Coaches", "Influencers", "Brands"; "About", "Team", "Contact"; "Resources", "Blog", "Partners", "Help Center"; "©2026STENOAI INC."; "PRIVACY", "TERMS", "AI FACT SHEET", "FAQ"; "INSTAGRAM", "LINKEDIN", "X".

## SUB-HALAMAN
- pricing.html: LIVE. H1: "Pricing that scales with your influence". H2: "Choose the plan that fits your audience"; "Compare features". Toggle "Monthly" / "Yearly". Paket: "Starter" — "$500/mo"; "Growth" — "$1,000/mo", label "Most Popular"; "Scale" — "$2,000/mo"; "Enterprise" — "Custom". "Save up to 15% with yearly". Credits: "16,500", "40,000", "100,000", "200,000+". Platform fee: "9%", "8%", "7%", "6%". Tombol: "Start a Demo", "Get started", "Talk to our team". Header seperti homepage.
- about.html: LIVE. Halaman gelap, header putih, foto pantai/pegunungan miring di atas (panel berlabel). DUA H1: "The future" / "is personal." Teks pengantar sebagai deskripsi mengikuti ringkasan spesifikasi §9. TIDAK ADA harga, cookie dialog, loader, atau video.
- blog.html: LIVE. H1: "Blog". H2: "The latest insights from the world of AI twins". "Featured article"; judul featured "How to Market your AI Clone" + panel catatan judul terpotong sebagian saat observasi; gambar featured sebagai panel berlabel (wanita dengan figur ganda motion-blur).
- contact.html: LIVE. Halaman gelap, header putih, foto miring wanita tersenyum di atas (panel berlabel). H1: "Contact". H2: "General", "Customer Support", "Sales". Email: "hello@aldersystems20.example" (General inquiries), "hello@aldersystems20.example" (Technical support), "hello@aldersystems20.example" (Partnerships and sales). TIDAK ADA form kontak di atas — hanya tiga link email.
- careers.html: 404 bermerek (TIDAK redirect). Teks "404"; H1: "Limitless versions, infinite possibilities—but zero versions of this page". Tombol/link: "Back to Home" (ke index.html). Header seperti homepage.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 31 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 selain yang teramati (homepage 1; /about DUA H1; /careers H1 404).
- JANGAN mengarang teks chat Emma, jawaban FAQ, atau testimoni lain. Panel catatan "quote text not verified" / "attribution not verified" bila perlu.
- Harga /pricing ditulis apa adanya ("$500/mo" dst.); TIDAK ADA literal "USD" di situs ini.
- Hero blank krem saat load pertama dicatat di laporan-beda; build menampilkan hero normal.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Testimonial marquee | animation testimonial-marquee 50s linear infinite ada di CSS | linear | terverifikasi |
| 3 | Experts carousel | tidak tercatat (gerakan scroll-driven teramati; autoplay tidak terverifikasi) | tidak tercatat | BELUM terverifikasi |
| 4 | Tombol/hover | transition .2s / .3s / .35s cubic-bezier(.4,0,.2,1) ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 5 | Video | 31 <video> di HTML mentah (29 autoplay, muted, loop); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 6 | Loader | 0 "loader" di HTML mentah; 0 elemen loader di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Spinner/preloader | keyframe spin .8s linear infinite; swiper-preloader-spin 1s linear infinite ada di CSS | linear | terverifikasi |
| 8 | FAQ accordion | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Header (sticky) | tidak tercatat (header tidak terlihat sticky di observasi) | tidak tercatat | BELUM terverifikasi |
| 10 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems20.example — dicek terminal 28 Nov 2026, homepage 552.239 byte, CSS 1 file + inline, total 215.342 karakter (Astro).
- Font: PP Mori (utama) + PP Writer (heading).
- Warna token: #00b2ff (biru aksen), #282724 (tinta), #fffdf1 / #f0edda (krem), #caff75 (lime), #fafafa.
- Durasi & easing: testimonial-marquee 50s linear infinite; plyr-fade-in .3s; plyr-popup .2s; plyr-progress 1s linear infinite; spin .8s linear infinite; splide-loading 1s linear infinite; swiper-preloader-spin 1s linear infinite; transition .1s/.2s/.3s/.35s cubic-bezier(.4,0,.2,1)/.4s/.5s, opacity .4s ease-in-out.
- Easing tersering: ease-in-out (5×), ease-out (3×), cubic-bezier(.4,0,.2,1) (2×), cubic-bezier(.625,.05,0,1) (1×).
- Breakpoint: 479px, 767px, 991px, 1024px. H1 class `heading-style-h1`, PP Writer, 4.8rem (base), 4.4rem / 2.6rem / 2.5rem di breakpoint lebih kecil. Radius tersering: .5rem (37×), 50%, 1rem. Ukuran teks tersering: 1rem, .875rem, .75rem, 1.25rem, 1.5rem, 2.5rem, 2rem. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: "Influence everywhere. All at once." — SAMA dengan observasi browser.
- 31 elemen <video> di HTML mentah (29 autoplay, muted, loop) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "Create an AI Twin that chats in your voice, builds genuine relationships, and drives revenue at scale. Endorsed by Tony Robbins. Trusted by coaches and brands."
- Folder /tmp/steno-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
