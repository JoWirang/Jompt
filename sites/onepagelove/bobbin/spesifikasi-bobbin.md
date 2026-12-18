# Spesifikasi — Velora 89 (batch 211, #1053)

Situs: https://velora89.example — AI lesson planning untuk tutor (OnePageLove).
Sumber: laporan inspeksi visual batch 211 (`inspeksi-visual-batch211-2026-11-29.md`, bagian #1053).

## §1 Ringkasan
Landing SaaS: bar pengumuman kuning, header (logo "Velora 89" + "By TutorCruncher", nav Product/Testimonials/Pricing/Blog/Log in/Start free trial), hero dengan foto tutor-siswa + kartu transkripsi, H1 berputar "Better testing / Better planning — Built with Velora 89.". Dialog cookie-consent "We use cookies" memblokir semua scroll homepage — footer tidak pernah terlihat; semua konten bawah hero listing-only. /pricing, /blog, /contact halaman nyata; /about dan /careers 404 situs ("We've lost the thread"). Tanpa harga dalam dolar; harga dalam pound (£79/£189/£289).

## §2 Struktur halaman
- `index.html` — homepage lengkap (hero + seksi listing-only + footer listing-only + dialog cookie).
- `pricing.html` — halaman nyata: H1 "Explore our pricing" + 4 paket.
- `about.html`, `careers.html` — 404 situs: H1 "We've lost the thread" + artwork "404" + tautan "Back to home" / "Visit the help center".
- `blog.html` — halaman nyata: H1 "Blog" + artikel pertama.
- `contact.html` — halaman nyata: H1 "Get in touch" + email hello@velora89.example + "Our locations" (London, Chicago listing-only).
- Judul tab: index "Velora 89 - AI lesson planning for tutors | TutorCruncher"; pricing "Pricing | Velora 89"; about "Page not found | Velora 89"; blog "Blog | Velora 89"; contact "Contact us | Velora 89"; careers "Page not found | Velora 89" — semua SEEN.

## §3 Homepage — atas
- Bar pengumuman kuning — SEEN: "Velora 89 has now launched to tutoring companies. Start your 20-lesson free trial today."
- Logo "Velora 89" + "By TutorCruncher" — SEEN. Nav: "Product", "Testimonials", "Pricing", "Blog", "Log in", "Start free trial" — SEEN.
- Hero: foto besar tutor dan siswa di laptop — SEEN (foto background/CSS image; 0 decoded HTML image) — dibangun sebagai panel berlabel.
- Kartu transkripsi di kanan hero, label "Transcribing in progress" — SEEN, sebagian tertutup dialog.
- H1 berputar — SEEN sebagian: "Better testing" di screenshot awal, "Better planning" di screenshot berikutnya; "Built with Velora 89." sebagian tertutup dialog di tiap screenshot. Aturan mentah: H1 adalah "Better testing" + span cursor-blink; "Built with Velora 89." adalah `<p>`, BUKAN bagian H1 — dibangun demikian.
- Sub-copy hero, sebagian tertutup: "The AI-powered lesson delivery plat…" — SEEN sebagian; teks lengkap listing-only: "The AI-powered lesson delivery platform for tutoring".
- Tombol: "Start a 20-lesson free trial" dan "Learn more" — SEEN.
- Dialog cookie — SEEN di semua halaman: judul "We use cookies", body "We use cookies to improve your experience, analyze traffic and show relevant content. Choose whether to allow analytics cookies below. Read our Privacy Policy.", tombol "Cookie settings" dan "Accept cookies". Dialog memblokir semua scroll homepage (3 percobaan scroll 0.7-screen, 2 sebelum reload + 1 sesudah reload, viewport tetap di atas).

## §4 Homepage — seksi bawah (listing-only)
- H2 "Why tutoring companies love Velora 89." + H3 "AI lesson planning", "Progress tracking", "Lesson delivery", "AI lesson reports", "Safeguarding", "AI parent reports" — semua listing-only.
- H2 "Your personal learning platform, designed for education." + H3 "What Velora 89 does, in a sentence." — listing-only.
- H2 "Plan, teach and report — all in one place." + H3 "Plan with Velora 89", "Teach with Velora 89", "Report with Velora 89" — listing-only.
- H2 "Built for education" — listing-only.
- H2 "What tutors say" — listing-only. Nama testimoni SAJA (teks kutipan tidak pernah dikutip): Sally Hinchliffe; Meg Murray, PhD; Sarah Logan; Jenny Camp; Sam Rees; Susy Cabrales; Muhammed Abdulbasit. Satu testimoni lagi hanya memberi peran "CEO, Elevate Guidance" tanpa nama — tidak diberi nama.
- H2 "Pricing made simple" + H3 "Starter", "Plus", "Pro", "Custom" — listing-only di homepage.
- H2 "Get started today" — listing-only.
- Footer H3 "PRODUCT", "RESOURCES", "COMPANY", "LEGAL" — listing-only. Tagline footer listing-only: "AI lesson planning, live notes and parent reports for tutors." Sosial listing-only: "LinkedIn", "Instagram", "YouTube". "TutorCruncher © All rights reserved 2026" — listing-only. Footer tidak SEEN (hanya tepi bawahnya di screenshot 404).
- Email hello@velora89.example SEEN hanya di /contact, bukan di footer homepage.
- Paragraf marketing panjang (penjelasan fitur, langkah plan/teach/report, klaim pendidikan, testimoni, deskripsi paket, undangan free trial) DIRINGKAS, tidak dikutip — body copy tidak SEEN karena scroll diblokir.

## §5 Sub-halaman
- /pricing — SEEN: H1 "Explore our pricing"; "See how our plans are structured to support every stage of your tutoring company."; paket SEEN di balik dialog: Starter £79/mo, Plus £189/mo, Pro £289/mo, Custom (tanpa harga, 500+ hours).
- /about dan /careers — 404 situs, SEEN: H1 "We've lost the thread"; "The page you're after has moved or never existed. Bob's keeping an eye out for it."; artwork "404" besar; tautan "Back to home" dan "Visit the help center".
- /blog — SEEN: H1 "Blog"; "News, insights and ideas from the Velora 89 team."; artikel pertama "The US Department of Education's Guidance on AI: An Overview" — SEEN sebagian, listing mengonfirmasi judul lengkap. 1 decoded HTML image di /blog.
- /contact — SEEN: H1 "Get in touch"; "We'd love to hear from you. Our team is ready to help with any questions or just to say hi."; email hello@velora89.example — SEEN; heading "Our locations" SEEN di tepi bawah, lokasi London dan Chicago listing-only.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 SEEN; 1 di HTML mentah (hero-1.mp4, autoplay muted playsInline, transition-opacity duration-700) — dibangun sebagai panel berlabel.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 25 `<img>` di HTML mentah; 0 decoded HTML image di homepage (hero adalah background/CSS image); 1 decoded HTML image di /blog.
- Animasi: kata pertama H1 berputar ("Better testing" → "Better planning") antar screenshot, tanpa durasi.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: GT Alpina / GT Standard.
- H1: `--text-h2` 40px mobile / 60px desktop.
- Transisi: 0.15s / 0.2s / 0.3s / 0.4s / 0.5s / 0.7s; tersering 0.16s (10×).
- Breakpoint: 40rem / 48rem / 64rem / 80rem, 768px, 860px.

## §8 Animasi — ringkasan
Kata H1 berputar tanpa interval terukur; cookie-pop 0.32s; cta-fade-up 0.4s; cta-unlock-in 0.5s; cursor-blink 1s step-end infinite; ebook-promo-in 0.42s; mega-menu in 0.26s / out 0.16s; border-rotate 4s linear infinite; video hero autoplay muted.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kata pertama H1 berputar ("Better testing" → "Better planning") antar screenshot, interval tidak terukur | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Cookie dialog pop (cookie-pop 0.32s cubic-bezier(.22,1,.36,1) both) | 0,32 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 3 | CTA fade up (cta-fade-up 0.4s cubic-bezier(.4,0,.2,1) both) | 0,4 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | CTA unlock in (cta-unlock-in 0.5s cubic-bezier(.22,1,.36,1) both) | 0,5 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 5 | Cursor blink (cursor-blink 1s step-end infinite) | 1 detik | step-end infinite | Terverifikasi |
| 6 | Ebook promo in (ebook-promo-in 0.42s cubic-bezier(.22,1,.36,1) both) | 0,42 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | Mega menu in (mega-menu-in 0.26s cubic-bezier(.22,1,.36,1) both) | 0,26 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 8 | Mega menu out (mega-menu-out 0.16s cubic-bezier(.4,0,1,1) both) | 0,16 detik | cubic-bezier(.4,0,1,1) | Terverifikasi |
| 9 | Border rotate (border-rotate 4s linear infinite) | 4 detik | linear infinite | Terverifikasi |
| 10 | 1 <video> di HTML mentah (hero-1.mp4 autoplay muted playsInline, transition-opacity duration-700) | 1 <video> di HTML mentah | 1 <video> di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 1 di HTML mentah (hero-1.mp4 autoplay muted playsInline).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 25 `<img>` di HTML mentah; 0 decoded HTML image di homepage; 1 decoded HTML image di /blog.

## §10 Responsif
Breakpoint CSS: 40rem / 48rem / 64rem / 80rem, 768px, 860px. Replica memakai 768px.

## §11 Catatan teknis
- Terminal OK: homepage 331.318 byte; 1 file CSS 103.891 karakter; 0 blok inline `<style>`.
- Raw: 1 `<video>` (hero-1.mp4 autoplay muted playsInline); 25 `<img>`; 0 `<iframe>`; 15 literal "USD" (tombol toggle mata uang "USD" + harga JSON Starter $109 / Plus $259 / Pro $389 + jam tambahan $1.40/$1.30/$1.25 per jam — varian US dollar dari harga pound, §12 saja, TIDAK dibangun).
- H1 mentah: "Better testing" + span cursor-blink; "Built with Velora 89." adalah `<p>`, bukan bagian H1.
- Keyframes mentah: border-rotate 4s linear infinite, cookie-pop .32s cubic-bezier(.22,1,.36,1) both, cta-fade-up .4s cubic-bezier(.4,0,.2,1) both, cta-unlock-in .5s cubic-bezier(.22,1,.36,1) both, cursor-blink 1s step-end infinite, ebook-promo-in .42s cubic-bezier(.22,1,.36,1) both, mega-menu-in .26s / mega-menu-out .16s cubic-bezier(.22,1,.36,1)/(.4,0,1,1) both, ping, pulse.

## §12 Perbedaan dan yang menunggu Moy
- Harga dalam US dollar (Starter $109 / Plus $259 / Pro $389 + jam tambahan $1.40/$1.30/$1.25 per jam) hanya ada di HTML mentah sebagai varian dari harga pound — TIDAK dibangun; harga yang dibangun adalah pound (£79/£189/£289).
- Diskrepansi listing testimoni: gambar pertama berlabel "Meg Murray" tapi teksnya bernama Sally Hinchliffe; gambar kedua berlabel "Reshmi Patel" tapi teksnya Meg Murray.
- Teks kutipan testimoni tidak terverifikasi — hanya nama yang dibangun + panel catatan.
- Keyframe border-rotate 4s linear infinite terukur di CSS, tetapi elemen targetnya tidak teridentifikasi secara visual — tidak diterapkan ke elemen tebakan.
- Sub-copy hero sebagian tertutup dialog — akhirannya listing-only.
- Footer homepage tidak pernah terlihat — semua konten footer listing-only.
