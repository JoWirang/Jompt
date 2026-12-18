# Prompt Final — Bramble Labs 741 (batch 219, #1092)

Replika website https://bramblelabs741.example (Bramble Labs 741 — horror RPG). Semua copy ditulis dari laporan inspeksi visual batch 219 bagian #1092; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header + hero H1 "TURN OFF THE LIGHT" + tim + waitlist + footer.
- `blog.html` — halaman blog "Logs" (real): H1 "Logs" + entri H6 + Patch Notes listing-only.
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 (H1 "404" + "The document you're looking for is not disclosed yet." + "Go Home"; di /about SEEN "Go Home →").

## Struktur homepage
- Header: logo merah "Bramble Labs 741" + "Logs →" kanan atas.
- Baris listing-only "Are you scared to turn off the lights?" (teks biasa + catatan); H1 "TURN OFF THE LIGHT" SEEN; panel adegan horor gelap "Unicorn Studio Scene".
- "Why are we making this? Because the Horror RPG genre is missing something vital:"; "A true Horror RPG experience; not another dark fantasy."
- H2 "The Bramble Labs 741 Team"; H3 Max / Danial / Parsa / Ali / Shideh / Deniz + peran "Max Director", "Danial UE5 programmer", "Parsa Music & Sound Design", "Ali 3D Artist", "Shideh UI/UX Designer", "Deniz Narrative Designer"; "Read the team story" listing-only (teks biasa + catatan).
- H2 "Join the Waitlist"; paragraf waitlist DIRINGKAS (perjalanan panjang tim + update bulanan + behind-the-scenes; terpotong di "…the gam" — lanjutan tidak dikarang); form "Name" / "Email" / "Submit" (lokal); grafik light-switch (panel).
- Footer: "I CAN'T TURN OFF THE LIGHT" + "Bramble Labs 741" (teks biasa, bukan heading); "/HOME", "/LOGS", "/STORIES"; "© 2026 Xebra Lab. All rights reserved. Bramble Labs 741™ is a trademark of Xebra Lab."; "/Terms of Service", "/Privacy Policy".

## Struktur blog
- H1 "Logs"; H6 "The Copycat" (Nov 4, 2026, Lore, Demon), "The Imp" (Oct 26, 2026, Lore, Demon), "Harriet" (Oct 19, 2026, Lore), "Steven Ash Carter" (Oct 2, 2026, Characters, Lore), "The Calamity" (Sep 28, 2026, Lore, Exhibit), "Emily Murphy" (Sep 9, 2026, Lore, Characters), "Jonathan Palmer's Recordings - Part 2" (Sep 3, 2026, Lore, Exhibit), "Jonathan Palmer's Recordings - Part 1" (Sep 3, 2026, Lore, Exhibit), "The Self Annihilation Act" (Mar 27, 2026, Exhibit, Lore), "Current situation - March 14th, 2026" (Mar 14, 2026, Dev Log, sebagian terlihat); H6 listing-only "The story behind the team, and the idea" (Mar 13, 2026, Dev Log) + "Patch Notes" + "Patch Note: 0.0.7 internal 7/16/26" sebagai teks biasa + catatan; thumbnail 6 entri pertama sebagai panel placeholder abu-abu bergaris.

## Gaya
- Hero terang (krem); teks gelap; aksen merah; footer gelap.
- Font: Fira Mono, Gloock, Inter, Special Elite.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b219-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs741.example — dicek terminal 29 Nov 2026, homepage 220.681 byte, CSS inline Framer 118.295 karakter (tanpa CSS eksternal).
- Font: Fira Mono, Gloock, Inter, Special Elite.
- Durasi & easing: tanpa @bramblelabs741; tanpa animation shorthand; transisi color .15s (1×); input transition var(--framer-input-focused-transition) (nilai tidak terurai di HTML); framer-appear 1× (JS-driven).
- Layout & mobile: `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi reload-kembali-ke-posisi-scroll; durasi gerakan grafik light-switch; posisi header.
- Raw: H1 ×4 (2 unik ×2 duplikat: "Are you scared to turn off the lights?" dan "TURN OFF THE LIGHT"); H2 ×4 (2 unik ×2: "The Bramble Labs 741 Team", "Join the Waitlist"); H3 ×12 (6 unik ×2: nama tim); H6 ×0 di homepage; 0 tag `<video>`; 0 `<iframe>`; 17 `<img>`; placeholder form mentah "Jane Smith" / "jane@bramblelabs741.com" (tidak dibangun — tidak ada di observasi visual). Build mengikuti browser (H1 SEEN "TURN OFF THE LIGHT" sebagai H1).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi color | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Framer JS-driven (framer-appear 1×) | tidak tercatat (Framer JS-driven) | tidak tercatat (Framer JS-driven) | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | Tanpa @bramblelabs741 di CSS | tidak ada @bramblelabs741 di CSS | tidak ada @bramblelabs741 di CSS | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | Reload kembali ke posisi scroll (teramati di browser) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Grafik light-switch (tanpa gerakan teramati) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | 17 `<img>` di HTML mentah (jumlah, bukan timing) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | H1 mentah duplikat ×2 (Framer, bukan timing) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Posisi header (tidak terukur di CSS) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=5, B=5, X=0. Filled: 10/20.
