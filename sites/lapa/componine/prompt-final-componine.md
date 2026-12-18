# PROMPT FINAL — Vespera 60 (#701, Lapa, batch 141)

Replika 1:1 situs Vespera 60 (https://vespera60.example) — homepage + 5 sub-halaman (semuanya 404 identik). Tulis SEMUA copy dari spesifikasi `spesifikasi-componine.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Loader reload: layar hitam + "29%" kanan bawah (teks besar bertumpuk tidak terbaca — jangan dibangun).
- Header sticky: logo "Vespera 60®"; nav "Work", "Services", "Pricing", "About", "FAQ"; tombol "Book For Q4 2026". Indikator pil vertikal hitam di tepi kanan.
- Hero: label "Creative Partner" + "We do more, so you can do less."; H1 "WE THINK. WE DESIGN. WE LAUNCH YOUR PRODUCT" (tampil kapital); tombol "Book For Q4 2026" dan "Book a Free Call"; "Scroll Down".
- Hero copy: ringkasan laporan (bukan verbatim) — studio dipercaya 20+ founders; membuat produk, website, dan brand untuk early-stage startup dan perusahaan B2B; studio all-in-one untuk desain, development, dan motion — cepat, end to end, no drama.
- Strip logo klien (marquee): "HUB", "Baxso", "neo garden", "ARIA", "Leapbox", "Side.xyz", "nexalab", "MOLLY", "TIP TAP", "Agent Mirai", "ARIO".
- Featured Works: heading "Featured Works", label "Featured Works", kontrol "View All Work"; 3 kartu Hub.xyz / Vespera 60 / Baxso sesuai spesifikasi (termasuk teks billboard "TRAIN HUB AI ON X / EARN IQ POINTS" dan "WE THINK. WE DESIGN. WE LAUNCH YOUR PRODUCT." sebagai panel berlabel di kartu).
- "God Of Works": heading "God Of Works"; "Dhimas Putra", "Founder, Vespera 60"; kontrol "Meet Our Founder". Statement besar TIDAK dibangun verbatim (terpotong di observasi) — ganti panel catatan "statement text not verified".
- Services: label "One Studio To Solve Everything"; "Book a Free Call", "Explore All Services"; 7 layanan 01–07 sesuai spesifikasi.
- Pricing: label "God Of Plan"; heading "Good Design Shouldn't Cost a Kidney"; "Book a Free Call", "Book For Q4 2026"; "Extended Team" — "$4,999 US dollar" — "Per Month" + "Try a Week for $1,299"; "Project Based" — "$3,999 US dollar" — "Onwards"; daftar fitur sesuai ringkasan spesifikasi §6.
- Contact: heading (terpotong, bangun apa adanya): "Tell us what's broken. We'll listen, we'll think, and we'll come back with something that actually w..."; "1 Spot Available. Book Your Seat Now!"; "Let's get started!"; tombol "Schedule a Free Call" dan "Ask Our Founder"; "Based in Bali, Indonesia"; jam "Saturday Morning, 08:26:09 AM (GMT+8)" (snapshot observasi).
- Footer (dari page text): nav "Work", "Services", "Pricing", "About", "FAQ"; tombol "Book For Q4 2026"; sosial "X Studio", "Instagram", "Linkedin"; "Vespera 60 Creative ©2026". Tambah panel catatan: footer tidak terverifikasi secara visual.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 identik. TANPA header/navigasi. Panel berlabel foto portrait ("YOUR PROBLEM" / "OUR SOLUTION"). Heading level 3: "404 — YOU BROKE IT." Copy persis: "Congrats. This page doesn't exist, never existed, and honestly may have been a fever dream. Try going home before you break something else." Tombol "Take Me Home" (ke index.html). TIDAK ada H1 di halaman-halaman ini.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 2 <video> di HTML mentah TIDAK dibangun sebagai video.
- Mata uang: literal "USD" di situs ditulis deskriptif "US dollar" di build; "$1,299" apa adanya.
- JANGAN membangun H1 di halaman 404 (tidak punya H1 live).
- JANGAN mengarang testimoni atau statement. Panel catatan "quote text not verified" bila perlu.
- H1 mobile di HTML mentah berbeda ("Think. design. and launch your better product") — build mengikuti observasi browser desktop.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Loader (reload, hitam + "29%") | 0 "loader" di HTML mentah; "29%" tertangkap di screenshot reload; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Strip logo klien (marquee) | tidak tercatat (tidak ada keyframe marquee di CSS; gerakan teramati di browser) | tidak tercatat | BELUM terverifikasi |
| 4 | Works (scroll-pinned, skala gambar) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol/hover | transition all .3s cubic-bezier(.4,0,.2,1) ada di CSS; .25s; .4s; .5s | cubic-bezier(.4,0,.2,1) (26× di CSS) | terverifikasi |
| 7 | Video (raw HTML) | 2 <video> di HTML mentah (autoPlay, muted, loop, playsInline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Gradient/pulse/rotate | gradient-shift 10s infinite; pulse 2s ease-in-out infinite; dot-blink 1.4s infinite; rotate 150s linear infinite ada di CSS | ease-in-out; linear | terverifikasi |
| 9 | Cookie/modal | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 11 | Jam live (kontak) | tidak tercatat (detik tidak terverifikasi bergerak) | tidak tercatat | BELUM terverifikasi |
| 12 | Indikator section (pil tepi kanan) | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera60.example — dicek terminal 28 Nov 2026, homepage 218.811 byte, CSS 2 file, total 128.469 karakter.
- Font: Space Grotesk (sans, variabel) + Playfair Display (serif, woff2 playfair_display_normal-s.p.3e75bef2.woff2 dan italic).
- Warna token: #0c0806, #f0efea, #fefdf8, #443824, #40b462, #ff8505, #00df94.
- Durasi & easing: transition all .25s / .3s cubic-bezier(.4,0,.2,1) / .4s / .5s / 1s; transition-duration .15s (1×); keyframe ai 5.5s cubic-bezier(.45,-.35,.16,1.5) infinite, dot-blink 1.4s infinite, gradient-shift 10s infinite, move-circle-left/right 8s cubic-bezier(.55,-.01,.29,1.01) infinite (hover 1s forwards), pulse 2s ease-in-out infinite, pulse-shadow 2s ease-in-out infinite, ring var(--duration) ease-in-out infinite, rotate 150s linear infinite.
- Easing tersering: cubic-bezier(.4,0,.2,1) (26×), ease-out (6×), cubic-bezier(.77,0,.18,1) (5×).
- Breakpoint: max-width 1024px (26×), 520px (25×), 1280px (14×); min-width 40/48/64/80/96rem. Radius tersering: 999px (21×), 12px (14×). Ukuran teks tersering: 28px, 20px, 16px, 14px, 24px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: desktop "We Think. We Design. <br/>We Launch Your Product" (class text-h1 hero-title hero-title--desktop); mobile "Think. design. and launch your better product" (hero-title--mobile) — BERBEDA; build mengikuti observasi browser desktop.
- 2 elemen <video> di HTML mentah (autoPlay, muted, loop, playsInline — Cloudinary .webm) TIDAK terlihat di browser; TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah (loader hitam + "29%" hanya tertangkap di screenshot reload browser).
- Meta description: "We make a diabolical website, product, and branding, that makes your competitors questioning their life choices."
- Folder /tmp/componine-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
