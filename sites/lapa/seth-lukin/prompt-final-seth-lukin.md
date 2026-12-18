# PROMPT FINAL — Clearway 70 (#709, Lapa, batch 142)

Replika 1:1 situs Clearway 70 (https://clearway70.example) — homepage + lima halaman 404 bebek. Tulis SEMUA copy dari spesifikasi `spesifikasi-seth-lukin.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header sticky (top bar putih): H3 "hello@clearway70.example" (kiri) dan H3 "LINKEDIN.COM/IN/SETHLUKIN" (kanan). Tetap terlihat saat scroll.
- Hero latar hitam: teks sangat besar "Clearway 70" — BUKAN H1 (pakai <p>); karakter pixel-art di tengah (panel berlabel); speech bubble "HI THERE!"; unicorn pixel bertitik di kanan (panel berlabel).
- "A bit about me": H3 "DIGITAL PRODUCT DESIGNER BASED IN DENVER"; H3 "UX, WEB, INTERACTION, MOTION, VISUAL"; H3 "I'm a digital product designer with a focus on mobile & web. I also have a weird, obsessive love for motion, micro-interactions, and all things pixel."; portrait (panel berlabel); link "RESUME".
- "SELECTED WORKS" / "FEATURED WORK" (H3): filter tab "UX/UI" (terpilih, outline merah), "WEB", "VISUAL", "MOTION", "EXPERIMENTS"; proyek "TWINBY", "LUUNA", "ADC SPACE" (panel berlabel); link "VIEW ALL WORK".
- H2 "5 YEARS IN DESIGN"; daftar skill: "UX/UI", "MOBILE DESIGN", "WEB DESIGN", "VISUAL DESIGN", "MOTION DESIGN", "ART DIRECTION", "PRODUCT MINDSET", "DESIGN SYSTEMS", "USER RESEARCH"; stamp melingkar termasuk "THE NEW SCHOOL" (panel berlabel).
- H2 "I'D LOVE TO HEAR ABOUT YOUR PROJECT".
- Footer: H2 "LET'S BUILD TOGETHER"; tombol/link "START A PROJECT" dan "SAY HI"; "DENVER, CO"; "LAST UPDATED FEB 2026". TIDAK ada jam footer — hanya panel catatan: jam footer berubah-ubah saat observasi (11:53 PM / 11:54 PM / 11:35 PM) dan tidak bisa diandalkan.
- TIDAK ada harga, TIDAK ada video, TIDAK ada cookie dialog, TIDAK ada loader.

## SUB-HALAMAN (SEMUA 404 YANG SAMA)
- pricing.html, about.html, blog.html, contact.html, careers.html: latar hitam; TANPA header, TANPA footer. Dua H1: "404" dan "AT LEAST HERE'S A SPINNING DUCK". H3/link: "GO BACK TO HOMEPAGE". Panel bebek berlabel: bebek mallard bersandal jepit biru di tengah; tombol play putih persegi (▶) di bawahnya, berlabel "play audio" (tanpa fungsi audio + catatan: tidak diklik saat observasi).

## ATURAN
- JANGAN PERNAH membangun <h1> di homepage (TIDAK ADA H1 live).
- 0 video, 0 gambar, 0 inline script. Semua portrait/karakter/proyek/bebek diganti panel berlabel.
- JANGAN membangun jam footer.
- JANGAN mengklaim gerakan Lottie atau rotasi bebek (tidak terverifikasi sebagai gerakan kontinu).
- Judul tab halaman 404 tidak tercatat di laporan — dipakai "404 | Clearway 70".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Page load (tanpa loader) | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |
| 2 | Header sticky (top bar) | transition-duration .45s (1× di CSS, elemen tidak terikat); header sticky (terverifikasi observasi) | ease-out (14× di CSS) / cubic-bezier(.44,0,.56,1) (1×) | terverifikasi |
| 3 | Jam footer (tidak bisa diandalkan) | jam footer berubah-ubah (11:53 PM / 11:54 PM / 11:35 PM); tidak dibangun | tidak tercatat | BELUM terverifikasi |
| 4 | Elemen Lottie animation | elemen Lottie ada di struktur halaman (observasi browser); string "lottie" 0× di HTML mentah; gerakan tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | Bebek "spinning" (404) | orientasi bebek berbeda antar load; rotasi kontinu tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 6 | Hero (karakter pixel, "HI THERE!", unicorn) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Filter tab (UX/UI terpilih, outline merah) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Stamp melingkar ("THE NEW SCHOOL") | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Video | 0 <video> di HTML mentah; tidak ada video teramati di browser | tidak tercatat | BELUM terverifikasi |
| 11 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway70.example — dicek terminal 28 Nov 2026, homepage 576.980 byte (Next.js), CSS eksternal 3 chunk total 122.690 byte (12.772 + 61.267 + 48.651).
- Font: Manrope (19×), Inter (15×), "PP Neue Montreal Bold" (10×), Onest, Fragment Mono, var(--display), var(--pixel).
- Warna token: #000 (42×), #eee (10×), #fff (6×), #b2b2b2, #e2e2e2, #111, #000c, #cfcfcf, #c8a6ff, #666.
- Durasi: transition-duration .45s (1× di CSS). Easing: ease-out 14×, cubic-bezier(.44,0,.56,1) 1×. Transisi lain di CSS kebanyakan opacity fade (var(--video-fade), var(--caption-fade)) dan transform .2s cubic-bezier(.44,0,.56,1).
- Keyframe: 0 di CSS. Breakpoint: min-width 810px / 1200px; aturan max-width 362px. Border-radius 999px (2×). prefers-reduced-motion: 7 aturan.
- Ukuran teks tersering: 18px, 16px, clamp(34px,12.1vw,184px), 32px, 12px, clamp(44px,9.4vw,150px), clamp(26px,3.4vw,48px), 20px.
- H1: TIDAK ADA di HTML mentah (sesuai observasi browser). Inline <style>: 4 blok.
- 0 <video> di HTML mentah; 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah; string "lottie" 0× di HTML mentah.
- Folder /tmp/seth-lukin-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
