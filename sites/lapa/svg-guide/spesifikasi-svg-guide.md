# SPESIFIKASI REPLIKA — harborcraft58.example (#810, Batch 162)

- **Situs asli:** https://harborcraft58.example
- **Sumber:** Lapa
- **Tanggal observasi:** 28 Nov 2026
- **Metode:** observasi visual live (browser) + inspeksi terminal (curl homepage + CSS, 28 Nov 2026)

## §1 RINGKASAN

harborcraft58.example adalah kursus online animasi SVG interaktif (scroll-driven), oleh Cassie Evans — 3 jam, 17 video lesson, 5 proyek, $199. Homepage live; kelima sub-page 404 polos. **Tidak ada footer sama sekali** — halaman berakhir di FAQ + strip SVG dekoratif.

## §2 H1 PER HALAMAN

| Halaman | H1 |
|---|---|
| index | "Interactive SVG Animations" (1) |
| pricing | "404" (1) |
| about | "404" (1) |
| blog | "404" (1) |
| contact | "404" (1) |
| careers | "404" (1) |

Total H1: 1/1/1/1/1/1.

## §3 STRUKTUR HALAMAN (HOMEPAGE)

1. **Header:** link "Curriculum", "Teacher", "Testimonials", "FAQ", "Join the course ($199)".
2. **Hero:** H1 "Interactive SVG Animations". H2: "Build scroll animations in SVG". Penawaran: "Join the course ($199)", "Watch the trailer" (link, tidak diklik — tidak ada player terkonfirmasi). Hero = ilustrasi SVG besar (panel berlabel).
3. **Ringkasan kursus (diringkas):** kursus animasi SVG scroll-driven untuk pemula dan desainer/developer yang ingin pembelajaran praktis berbasis proyek.
4. **H2s (non-testimoni):** "Build scroll animations in SVG", "The SVG animation course that doesn't suck", "What you'll learn", "Your future SVG projects", "How it works", "What students say", "Meet your teacher", "Frequently asked questions", "Who's your teacher?", "Learn SVG animation from the best in the game."
5. **Fakta kursus:** "3 hours", "17 video lessons", "5 projects". Kurikulum 4 modul: "Getting started" (2 pelajaran), "Animation basics" (3), "Scroll animations" (6), "Advanced techniques" (4). Contoh proyek: hero animation, loading animation, infographic, scroll-triggered illustration.
6. **Guru:** Cassie Evans — "SVG & animation expert" (bio diringkas, tidak dikutip panjang).
7. **Testimoni:** nama saja (8): Chris Coyier, Dave Rupert, Daniel Eden, Chris Ferdinandi, Sarah Drasner, Rachel Andrew, David Darnes, Cassie Evans + panel "quote text not verified". H2 testimoni berupa heading kutipan besar — teks TIDAK dikutip.
8. **Harga:** "$199" (termasuk "Join the course ($199)" dan kotak enrolment), coret "$249", "Save $50". Kotak enrolment: "Lifetime access", "17 video lessons", "5 projects", "Downloadable source files", garansi uang kembali 30 hari.
9. **FAQ (5 pertanyaan; jawaban diringkas):** "Who is this course for?", "What will I learn?", "How long do I have access to the course?", "What if I'm not happy with the course?", "Do I need any prior knowledge?" — jawaban: ramah pemula, akses seumur hidup, garansi refund.
10. **Akhir halaman:** TIDAK ADA footer — setelah FAQ ada strip SVG dekoratif besar berwarna pucat tanpa teks; tidak ada link footer, copyright, kontak, atau sosial. Reload mengembalikan posisi scroll ke area FAQ.

## §4 SUB-PAGES

/pricing, /about, /blog, /contact, /careers — semuanya 404 polos, tanpa redirect: judul "404: This page could not be found", H1 "404", H2 "This page could not be found.", halaman putih kosong dengan teks terpusat. Tanpa cookie banner, gambar, video, iframe, atau konten lain.

## §5 YANG TIDAK TERAMATI / TIDAK DIBANGUN

- Tanpa cookie banner (tidak teramati di mana pun).
- Tanpa video / iframe ("Watch the trailer" tidak diklik; tidak ada player terkonfirmasi).
- Tanpa footer (tidak ada di situs asli).
- Gerakan tidak terverifikasi dari stills.
- Jawaban FAQ dikutip panjang (diringkas saja).
- Bio guru dikutip panjang (diringkas saja).

## §6 WARNA, FONT, LAYOUT (TERUKUR — INSPEKSI TERMINAL)

- Font: variabel Next.js __sans_3973d8 / __mono_35f10b / __title_ba0593 (@harborcraft58-face woff2; **nama family sebenarnya tidak tercatat dari CSS** — dicatat di §12).
- H1: class font-title, text-6xl (60px) mobile / md:text-[110px] / xl:text-[130px], leading 0.98, tracking-tight, mx-auto.
- Breakpoints: 640 / 768 / 1024 / 1280 / 1536 px.
- Warna: #fafafa, #141414, #000, #9ca3af, #fff, #444, #e8e8e8, #202020.
- Radius: .25rem, 9999px, .5rem, .375rem.
- Font size lain: 110px, 3.75rem, 3.5rem.
- prefers-reduced-motion: 0 aturan.
- Homepage: 768,327 byte (Next.js); 1 file CSS, 31,327 karakter.
- 0 `<video>`, 0 iframe, 0 loader, 0 cookie di HTML mentah.
- H1 mentah = H1 browser.

## §7 GAMBAR / MEDIA

Semua gambar dibangun sebagai panel berlabel (bukan `<img>`). Loading: first load 1 pending (24×24) lalu 0 pending, 0 unavailable; portrait testimoni 6 decoded.

## §8 ANIMASI / GERAKAN

Lihat §8A. Tidak ada gerakan terverifikasi dari stills; keyframes glitch-one/glitch-two ada di CSS tapi pemakaiannya tidak tercatat.

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Transisi | transition .15s cubic-bezier(.4,0,.2,1) (3×) ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 2 | Keyframes glitch | keyframes glitch-one, glitch-two ada di CSS; pemakaian tidak tercatat (tidak di CSS maupun HTML) | tidak tercatat | terverifikasi |
| 3 | Ilustrasi SVG hero | gerakan tidak terverifikasi dari stills | tidak tercatat | terverifikasi |
| 4 | Portrait testimoni | 6 portrait testimoni decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Gambar first load | first load 1 pending (24×24) lalu 0 pending, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Animasi scroll-driven | halaman tentang animasi SVG scroll-driven; gerakan tidak terverifikasi dari stills | tidak tercatat | terverifikasi |
| 7 | FAQ + strip dekoratif | statis; strip SVG dekoratif pucat tanpa teks | tidak tercatat | terverifikasi |
| 8 | Halaman 404 | polos, tanpa animasi teramati | tidak tercatat | terverifikasi |
| 9 | "Watch the trailer" | link tidak diklik; video tidak terkonfirmasi | tidak tercatat | terverifikasi |
| 10 | Posisi scroll setelah reload | reload mengembalikan posisi scroll ke area FAQ (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A: 10 baris — 10V / 0B / 0X. Filled: 5/20.

## §9 NAVIGASI

Header: Curriculum, Teacher, Testimonials, FAQ, Join the course ($199). Tidak ada footer.

## §10 FORM

Tidak ada form teramati.

## §11 COOKIE

Tidak ada cookie banner di mana pun. 0 "cookie" di HTML mentah.

## §12 CATATAN & KONFLIK

- **Tanpa footer:** situs asli tidak punya footer — build juga tanpa elemen footer (halaman berakhir di FAQ + strip dekoratif).
- **Nama font tidak tercatat:** family font hanya berupa variabel Next.js (__sans_3973d8, __mono_35f10b, __title_ba0593) — nama sebenarnya tidak terpecahkan dari CSS; build memakai sans/monospace sistem.
- **Mata uang:** harga "$199" / "$249" / "Save $50" ditulis apa adanya; token "USD" tidak muncul di situs ini.
- **Testimoni:** hanya nama (8); teks kutipan H2 testimoni tidak pernah ditulis ulang.
- **Inspeksi terminal:** homepage + 1 file CSS berhasil diunduh (28 Nov 2026), tidak ada yang diblokir.
- **H1 counts:** 1/1/1/1/1/1. **§8A:** 10V/0B/0X, filled 5/20.
