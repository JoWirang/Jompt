# Laporan Beda — Maren Lind Lab (gabungan No. 414)

Perbandingan antara situs asli (laporan inspeksi batch 43 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo empat titik + "Maren Lind Lab", "Sweet dreams!", "Contact ↗", "Playground" | Sama, verbatim | Tidak |
| 2 | Homepage | Headline + pengantar | "Full-Stack Design Agency Studio." dengan "Agency" dicoret abu-abu; "Maren Lind Lab is a plug-and-play design team for ambitious companies. From early-stage startups to big corporations. Our design team works alongside yours." | Sama, verbatim; "Agency" dicoret abu-abu | Tidak |
| 3 | Homepage | Dot grid | Bidang titik membesar/menggelap dalam gelombang/lingkaran mengikuti posisi mouse; durasi tidak tercatat (canvas + GSAP, tidak ada durasi di CSS) | Bidang titik canvas/JS mengikuti mouse, membesar dan menggelap di sekitar kursor; kecepatan gerakan simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 4 | Homepage | Selected Work | Grid 18 proyek (Surge AI s.d. Stairwell); teks deskriptif di bawah tiap kartu tidak terbaca | Sama, 18 nama verbatim; kartu "amp" berlatar gelap biru; tanpa teks deskriptif di bawah kartu | Tidak — teks deskriptif tidak dikarang |
| 5 | Homepage | Our Awards | Skor besar "5.0" + baris bintang; angka "4.9" juga terlihat; daftar Awwwards / FWA / CSSDA / SiteInspire / Webflow | Sama, verbatim; "5.0" dan "4.9" keduanya tampil apa adanya | Tidak |
| 6 | Homepage | Our Clients | "Our Clients", "THE BEST IN THE BUSINESS"; nama logo berupa gambar, tidak terbaca | Judul sama verbatim; logo berupa blok placeholder netral tanpa nama | Tidak — nama logo tidak dikarang |
| 7 | Homepage | Our Services | 01 Brand s.d. 06 AI, lengkap verbatim | Sama, verbatim lengkap | Tidak |
| 8 | Homepage | Let’s Jam + formulir | "Let’s Jam.", "Get Started", "Send us a message", "Let’s get the party started."; kolom Name / Email / Tell us about your project / How did you find us? / What is your budget?; "Send Message" | Sama, verbatim; formulir non-fungsional | Tidak |
| 9 | Homepage | Footer | hello@marenlindlab.example, "Maren Lind Lab Studio — All rights reserved", "© 2025", Privacy Policy, Terms of Service, Instagram, X, LinkedIn, Dribbble, Behance, Blog, Careers, About, Contact, Playground, Hire us, daftar work berulang | Sama, verbatim | Tidak |
| 10 | Homepage | Hover Contact/Playground | Tidak ada perubahan terlihat (2×) | Tanpa perubahan hover yang terlihat | Tidak |
| 11 | Homepage | Menu | Kontrol "menu / close" + menu samping Surge AI ada di data halaman; pembukaan tidak diuji (tidak diklik) | TIDAK ada panel menu yang berfungsi | Tidak — pembukaan tidak diuji |
| 12 | Homepage | Baris keamanan Cloudflare | "Verifying you are human" / "Verification failed" hanya di data halaman, tidak terlihat jelas sebagai banner | TIDAK dibangun (hanya §12) | Tidak — hanya data halaman |
| 13 | Surge AI | Bar atas + headline + fakta | "surge AI", Intro / Branding / Web Design / Product Design / Design System, "Contact ↗"; "Designing for the World’s Leading LLM’s"; Website www.surgehq.ai, Industry "Artificial Inteligence, RLHF, NLP, LLM's" [sic], Work Branding / Website Design / Product Design / Design System | Sama, verbatim, termasuk ejaan "Artificial Inteligence" | Tidak |
| 14 | Surge AI | Bagian + kutipan + FAQs | Introduction, Branding, Web Design, Product Design, Design System, kutipan Edwin Chen, "Get Case Study Updates!", "Check out Vectornator — Design for 10 Million Designers", FAQs lengkap | Sama, verbatim | Tidak |
| 15 | Surge AI | Animasi | Pola titik membesar di sekitar mouse; teks bagian terungkap saat scroll; durasi tidak tercatat | Dot grid yang sama; reveal scroll memakai opacity 400ms + transform 300ms/600ms (generik) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Dot grid: animasi titik mengikuti mouse digerakkan canvas + GSAP; tidak ada durasi dot-grid di CSS situs (nilai `.38s` di CSS adalah backdrop header, BUKAN dot grid — jangan dikira durasi dot grid). Build memakai kecepatan gerakan simulasi; §8A #1 tetap "tidak tercatat".
- Scroll reveal: pola reveal Webflow `opacity .4s` + `transform .3s`/`.6s` adalah pemetaan generik situs, bukan per elemen; build memakai nilai generik itu. §8A #2 mencatat 400ms / 300ms / 600ms sebagai nilai generik.
- Teks deskriptif di bawah tiap kartu work tidak terbaca di tangkapan layar — tidak dikarang, tidak dibangun.
- Nama-nama logo klien berupa gambar dan tidak terbaca — tidak dikarang; build memakai blok placeholder netral tanpa nama.
- Pembukaan menu tidak diuji observasi — build tidak menyediakan panel menu yang berfungsi.
- Baris keamanan Cloudflare hanya ada di data halaman — tidak dibangun (hanya §12).
- Tiga gambar kecil di halaman Surge dilaporkan masih loading saat observasi — bukan homepage, dicatat di §12.
- "Artificial Inteligence" [sic] di halaman Surge ditulis persis seperti tampil.
