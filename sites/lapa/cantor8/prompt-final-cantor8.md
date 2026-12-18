# PROMPT FINAL — Meridian Studio 21 (#722, Lapa, batch 145)

Replika 1:1 situs Meridian Studio 21 (https://meridianstudio21.example) — homepage + 5 sub-halaman (/pricing, /about, /blog = 404; /contact live; /careers redirect ke /career). Tulis SEMUA copy dari spesifikasi `spesifikasi-cantor8.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header sticky: logotype "Meridian Studio 21" kiri; pil biru tengah "Home", "Products", "Partners", "News", "Blog"; pil biru kanan "Career", "Company", "Get in Touch" + tombol ikon panah.
- Hero: H1 "Enterprise-Grade Infrastructure on Canton"; teks bawah H1 sebagai deskripsi mengikuti ringkasan spesifikasi §7; tombol "Explore our products", "Get in Touch"; grafik lingkaran konsentris bertitik di kanan sebagai panel berlabel (label teknis kecil TIDAK dibangun — tidak semuanya terbaca).
- "A single, modular stack — built for institutions.": item "01 Institutional-Grade Wallet", "02 Unified Registry & Transfer Engine", "03 Purpose-Built for Markets"; link "Explore our products".
- "The architecture behind modern finance": langkah "01 Design", "02 Develop", "03 Deploy", "04 Manage".
- "One suite, purpose-built for the Canton Network": 7 kartu produk ("C8 Enterprise Wallet", "C8 Registry", "C8 Vault", "Private Transfer Infrastructure", "DAML Smart Contract Development", "Validator Nodes", "Swap & Exchange Modules") masing-masing tombol "Learn more"; label "CUSTODY", "ISSUANCE", "YIELD"; sub-teks kartu "The enterprise wallet for Canton", "The smart issuance layer for Canton", "Institutional yield on Canton".
- Section biru "At the cutting-edge of the Canton ecosystem": "01 A First for Canton", "02 $CC at the Core", "03 Private Transfers", "04 Trading & Settlement".
- "Newsroom": 4 kartu dengan judul + tanggal persis sesuai spesifikasi §7, masing-masing berlabel "Newsroom" dan link "Read more"; gambar kartu Newsroom pertama sebagai panel berlabel (gambar tidak terlihat saat observasi); link "View all news".
- "Let's work together": teks sebagai deskripsi mengikuti ringkasan spesifikasi §7; tombol "Get in Touch".
- Footer: teks form "Talk with" / "an expert at Meridian Studio 21", textbox "E-mail Address" (required), tombol "Subscribe" (tidak di-submit); kolom "Company" — "Home", "Products", "Partners", "Company", "Career", "Docs"; "Products" — 7 nama produk; "Media" — "Newsroom", "Official Blog"; "Social Media" — "LinkedIn, Meridian Studio 21", "X, Meridian Studio 21", "X, C8 Wallet"; bawah "©2026Cantor8" (tanpa spasi, apa adanya), "Privacy Policy", "Terms & Conditions", "Cookie Policy", "All Rights Reserved.", "Website by Artemii Lebedev", logotype "Meridian Studio 21".

## SUB-HALAMAN
- pricing.html, about.html, blog.html: 404 identik. Judul tab "404: This page could not be found." TIDAK ADA H1 dan H2. Teks persis: "404" dan "This page could not be found." Header seperti homepage + link "Back to home" (ke index.html). TIDAK ADA footer, harga, cookie dialog, loader, animasi, atau video.
- contact.html: LIVE. Judul tab "Contact • Meridian Studio 21". H1: "Let’s Connect". Label: "Get in Touch", "Purpose of Inquiry", "Contact Details", "General & Partnership". Link: "Book a Call". Email: "hello@meridianstudio21.example". Field form: "Full Name", "Work Email", "Company / Institution", "Message". Tombol: "Submit Inquiry". Header seperti homepage. Footer di bawah top TIDAK dibangun (tidak teramati).
- careers.html: hasil redirect /careers → /career. Judul tab "Careers • Meridian Studio 21". H1: "Starts with People. Ends with Infrastructure." H2: "We build with people who understand systems." Tombol: "See Opportunities". Foto kantor sebagai panel berlabel ("Open office space with multiple rows of desks where young people work on laptops."). Header seperti homepage. Tambah panel catatan: URL /careers redirect ke /career.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 0 <video> di HTML mentah.
- JANGAN membangun H1 di halaman 404 (tidak punya H1 live).
- JANGAN mengarang label grafik hero, teks form, atau testimoni. Panel catatan "quote text not verified" bila perlu.
- "©2026Cantor8" ditulis tanpa spasi, apa adanya.
- TIDAK ADA harga di situs ini — jangan tambah harga apa pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Tombol/hover | transition all .3s / .4s / .45s ada di CSS | tidak tercatat (tanpa easing di CSS) | terverifikasi |
| 4 | Spinner (Webflow) | keyframe spin .8s linear infinite ada di CSS; loader tidak terlihat di browser | linear | terverifikasi |
| 5 | Gambar Newsroom (pending) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Hero graphic (lingkaran bertitik) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Cookie | 1 "cookie" di HTML mentah (tautan Cookie Policy di footer); dialog cookie tidak terlihat di browser | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio21.example — dicek terminal 28 Nov 2026, homepage 131.186 byte, CSS 2 file, total 169.083 karakter (Webflow).
- Font: PP Neue Montreal (utama) + Fragment Mono.
- Warna token: #044ab3 (biru, var --blue), #051e43 (navy), #fafafa, #0082f3, #5d6c7b.
- Durasi & easing: transition all .3s / .4s / .45s (tanpa easing di CSS); background-color .1s, color .1s; keyframe spin .8s linear infinite (boilerplate Webflow).
- Easing: TIDAK ADA kata easing di CSS (default ease).
- Breakpoint: 479px, 767px, 991px (max-width); min-width 768px. H1 class `.h1` font-size 3.9em (base); 5.6em dan 8.4em di lebar lebih besar. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: "Enterprise-Grade Infrastructure on Canton" — SAMA dengan observasi browser.
- 0 <video> di HTML mentah; 0 "loader" di HTML mentah; 1 "cookie" di HTML mentah (tautan Cookie Policy di footer).
- Folder /tmp/cantor8-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
