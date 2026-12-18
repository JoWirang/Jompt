# Spesifikasi — Bramble Labs 741 (batch 219, #1092)

Situs: https://bramblelabs741.example (tanpa redirect). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero terang dengan logo merah "Bramble Labs 741" di tengah atas, "Logs →" kanan atas, H1 "TURN OFF THE LIGHT" di atas gambar adegan horor gelap ("Unicorn Studio Scene"); H2 "The Bramble Labs 741 Team" (6 anggota + peran); H2 "Join the Waitlist" (form Name/Email/Submit + grafik light-switch); footer "/HOME", "/LOGS", "/STORIES", "© 2026 Xebra Lab. All rights reserved. Bramble Labs 741™ is a trademark of Xebra Lab.", "/Terms of Service", "/Privacy Policy"; teks dekoratif footer "I CAN'T TURN OFF THE LIGHT" + "Bramble Labs 741". TANPA harga, TANPA testimoni, TANPA email/alamat/telepon.
- H1 "Are you scared to turn off the lights?" LISTING-ONLY → teks biasa + catatan.
- /blog REAL: H1 "Logs" + entri H6 dengan tanggal/tag (10 entri SEEN + 1 H6 listing-only + H3 "Patch Notes" listing-only); thumbnail 6 entri pertama placeholder abu-abu bergaris.
- /pricing, /about, /contact, /careers 404: H1 "404" + "The document you're looking for is not disclosed yet." + "Go Home" (di /about SEEN "Go Home →").
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 17 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage.
- `blog.html` — halaman blog "Logs" (real).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404.
- `style.css`, `script.js` — gaya + form waitlist lokal (tidak dikirim).

## §3 Homepage
- Header: logo merah "Bramble Labs 741" di tengah atas; "Logs →" kanan atas.
- Baris listing-only "Are you scared to turn off the lights?" — teks biasa + panel catatan (tidak terbaca jelas sebagai teks layar di screenshot; hanya fragmen "the lights?" sempat terlihat di tepi bawah).
- H1 "TURN OFF THE LIGHT" (SEEN); gambar adegan horor gelap di bawahnya (panel berlabel "Unicorn Studio Scene").
- "Why are we making this? Because the Horror RPG genre is missing something vital:"; "A true Horror RPG experience; not another dark fantasy."
- H2 "The Bramble Labs 741 Team" (SEEN); H3 nama + peran: "Max Director", "Danial UE5 programmer", "Parsa Music & Sound Design", "Ali 3D Artist", "Shideh UI/UX Designer", "Deniz Narrative Designer".
- "Read the team story" listing-only — teks biasa + catatan.
- H2 "Join the Waitlist" (SEEN); paragraf waitlist DIRINGKAS: proyek adalah perjalanan panjang bagi tim, mereka akan mengirim update bulanan dan materi behind-the-scenes (listing terpotong di "…the gam" — lanjutan tidak dikarang); form "Name" / "Email" / "Submit" (lokal); grafik light-switch di bawahnya (panel, tanpa gerakan teramati).
- Footer: "/HOME", "/LOGS", "/STORIES"; "© 2026 Xebra Lab. All rights reserved. Bramble Labs 741™ is a trademark of Xebra Lab."; "/Terms of Service", "/Privacy Policy"; teks dekoratif "I CAN'T TURN OFF THE LIGHT" + "Bramble Labs 741" (teks biasa, bukan heading); ikon sosial tanpa nama (tidak dibangun).
- Setelah satu reload, browser mengembalikan posisi scroll tengah halaman (di "Join the Waitlist") — dicatat, bukan timing.

## §4 Sub-halaman
- /blog REAL (title "Blog - Bramble Labs 741"): H1 "Logs" (SEEN, merah besar); entri H6 SEEN: "The Copycat" (Nov 4, 2026, Lore, Demon), "The Imp" (Oct 26, 2026, Lore, Demon), "Harriet" (Oct 19, 2026, Lore), "Steven Ash Carter" (Oct 2, 2026, Characters, Lore), "The Calamity" (Sep 28, 2026, Lore, Exhibit), "Emily Murphy" (Sep 9, 2026, Lore, Characters), "Jonathan Palmer's Recordings - Part 2" (Sep 3, 2026, Lore, Exhibit), "Jonathan Palmer's Recordings - Part 1" (Sep 3, 2026, Lore, Exhibit), "The Self Annihilation Act" (Mar 27, 2026, Exhibit, Lore), "Current situation - March 14th, 2026" (Mar 14, 2026, Dev Log, sebagian terlihat); H6 listing-only "The story behind the team, and the idea" (Mar 13, 2026, Dev Log) + H3 listing-only "Patch Notes" + "Patch Note: 0.0.7 internal 7/16/26" (teks biasa + catatan); thumbnail 6 entri pertama placeholder abu-abu bergaris (5 gambar dilaporkan unavailable — dibangun sebagai panel placeholder).
- /pricing, /contact, /careers 404 listing-only (tanpa screenshot): H1 "404" + "The document you're looking for is not disclosed yet." + "Go Home"; template identik dengan /about 404 yang terkonfirmasi visual.
- /about 404 SEEN: H1 "404" besar merah + logo di atas + "Logs →" kanan atas + copy SEEN + "Go Home →" SEEN; 1 gambar unavailable di posisi tengah atas (74 × 50 px, area logo).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 17 `<img>`.
- Tanpa @bramblelabs741 di CSS; tanpa animation shorthand; transisi color .15s; framer-appear 1× (JS-driven); tanpa elemen loader di HTML mentah.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Fira Mono, Gloock, Inter, Special Elite.
- Warna: hero terang (krem), teks gelap, aksen merah (logo/H1 "404"), footer gelap.
- `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: 0 (tidak ada @bramblelabs741 di CSS inline Framer).
- Transisi: color .15s (1×); input: transition var(--framer-input-focused-transition) (nilai tidak terurai di HTML).
- framer-appear 1× — kemunculan elemen JS-driven (durasi tidak tercatat di CSS).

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

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 17 `<img>` (dibangun sebagai panel berlabel/placeholder).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; tidak ada produk/toko.

## §12 Catatan dan perbedaan
- **H1 listing-only "Are you scared to turn off the lights?"** — dibangun sebagai teks biasa + catatan; H1 SEEN "TURN OFF THE LIGHT" dipakai sebagai H1 (index H1 count 1).
- **404 listing-only (/pricing, /contact, /careers):** H1 "404" dibangun karena template identik dengan /about 404 yang terkonfirmasi visual (H1 "404" besar merah SEEN).
- **Paragraf waitlist diringkas** (bukan dikutip): perjalanan panjang tim + update bulanan + behind-the-scenes; listing terpotong di "…the gam" — lanjutan tidak dikarang.
- **Raw HTML (terminal):** H1 ×4 (2 unik ×2 duplikat: "Are you scared to turn off the lights?" dan "TURN OFF THE LIGHT"); H2 ×4 (2 unik ×2: "The Bramble Labs 741 Team", "Join the Waitlist"); H3 ×12 (6 unik ×2: nama tim); H6 ×0 di homepage; 0 tag `<video>`; 0 `<iframe>`; 17 `<img>`; placeholder form mentah "Jane Smith" / "jane@bramblelabs741.com" (tidak dibangun — tidak ada di observasi visual).
- **Tab title:** homepage + 4 halaman 404 "Bramble Labs 741"; /blog "Blog - Bramble Labs 741".
- **§8A counts:** V=5, B=5, X=0. Filled: 10/20.
