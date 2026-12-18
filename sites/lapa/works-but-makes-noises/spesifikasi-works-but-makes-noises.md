# SPESIFIKASI REPLIKA — Ridgeline 84 (#792, Lapa, batch 159)

## 1. IDENTITAS
- Situs: Ridgeline 84 — https://ridgeline84.example (redirect ke www.)
- Nomor: #792 (fase 2 Lapa)
- Folder: `lapa/works-but-makes-noises/`
- Judul tab homepage: "Ridgeline 84 Podcast"

## 2. RINGKASAN
Ridgeline 84 adalah podcast oleh Tomas Reyes-Hollis dan Iker Lindqvist. Homepage: logo melingkar, intro "A podcast about design, creativity, and the beautiful chaos in between.", satu Streamcast embed episode terbaru (dibangun sebagai labelled panel, BUKAN iframe), daftar 9 episode, biografi dua host, lalu area putih kosong — TIDAK ADA footer teramati. TIDAK ADA H1 di homepage mana pun. Kelima sub-halaman adalah 404 Hostline identik (request ID per kunjungan TIDAK dibangun). TIDAK ADA cookie dialog, TIDAK ADA video, TIDAK ADA animasi (CSS tanpa aturan transition/animation/keyframe).

## 3. STRUKTUR NAVIGASI
- TIDAK ADA header/nav teramati di laporan (homepage langsung menampilkan logo dan judul podcast).

## 4. WARNA & TIPOGRAFI
- Warna: latar putih, teks hitam; TIDAK ADA warna aksen yang tercatat.
- Font (terminal): Arial, system-ui stack. Ukuran font berbasis vw (2vw, 2.5vw, 5vw). Breakpoint: 991 / 767 / 479 (gaya Webflow).
- CSS (terminal): styles.css 5.932 karakter; TIDAK ADA aturan transition/animation/keyframe/easing di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Logo melingkar "Ridgeline 84".
2. Intro: "A podcast about design, creativity, and the beautiful chaos in between."
3. Link: "Listen on Orchard Podcasts", "Listen on Streamcast". Kredit: "Music by Tidal Static", "Artwork by Odile Marsh".
4. "The Latest Episode" (H2) — episode "Over-optimizing the creative process and designing your way out of the Valley of Sh*t" (Feb 24, 2026, durasi 59:27).
5. Streamcast embed episode terbaru (labelled panel, BUKAN iframe): play control, "0:00 / 59:27", URL embed https://ridgeline84.example
6. Daftar episode (9):
   - "Founder mode? No. Founder feelings." — Feb 18, 2026 — 58:40
   - "In which designers talk about design systems" — Feb 10, 2026 — 55:33
   - "On the myth of a design career path" — Feb 3, 2026 — 53:24
   - "What is design?" — Jan 27, 2026 — 57:49
   - "Tidal Static: The music behind the noise" — Jan 20, 2026 — 42:39
   - "Odile Marsh: The artwork behind the noise" — Jan 13, 2026 — 43:28
   - "Design is a contact sport" — Jan 6, 2026 — 46:24
   - "Welcome to Ridgeline 84" — Dec 30, 2025 — 13:13
7. "Your Hosts" (H2): "Tomas Reyes-Hollis" — designer and entrepreneur ("Hushpaint", "Moxel", "Lumetta"); "Iker Lindqvist" — design director at "Framewright", "15+ years".
8. Area putih kosong sekitar setengah viewport setelah biografi host — TIDAK ADA footer teramati.

## 6. HARGA & STATISTIK
- TIDAK ADA harga. Durasi episode tercatat di §5 butir 6.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA (headline podcast adalah teks biasa).
- H2: "The Latest Episode", "Over-optimizing the creative process and designing your way out of the Valley of Sh*t", "Your Hosts", "Tomas Reyes-Hollis", "Iker Lindqvist".
- Loading: di load pertama, 3 gambar sempat tidak tersedia (1 gambar 576 × 576 di (664, 77), 2 gambar 77 × 77) lalu ter-decode di observasi berikutnya; 0 pending/gagal setelahnya. Scroll tidak lagi menampilkan gambar yang tidak tersedia.
- Animasi: TIDAK ADA animasi teramati; CSS tanpa aturan transition/animation/keyframe.
- Cookie dialog: TIDAK ADA. Video: TIDAK ADA. Footer: TIDAK ADA.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero / logo statis | tidak ada animasi teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Streamcast player | player tetap 0:00 di semua screenshot; tidak diputar | tidak tercatat | terverifikasi |
| 3 | Loader | 0 elemen loader di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 4 | Video | 0 &lt;video&gt; di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 5 | Iframe (Streamcast embed) | 1 iframe Streamcast embed teramati di browser (0:00 / 59:27); 0 &lt;iframe&gt; di HTML mentah (JS-rendered) | tidak tercatat | terverifikasi |
| 6 | Gambar gagal (transien) | 3 gambar gagal teramati di load pertama (576×576 + 2× 77×77), lalu ter-decode di observasi berikutnya | tidak tercatat | terverifikasi |
| 7 | Gambar pending | 0 pending setelah load pertama (5/4/2 decoded di tampilan scroll) | tidak tercatat | terverifikasi |
| 8 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 9 | Scroll | scroll biasa tanpa animasi teramati (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | CSS | tanpa aturan transition/animation/keyframe di CSS (styles.css 5.932 karakter) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Streamcast embed sebagai labelled panel (bukan iframe).
- Daftar episode sebagai teks (judul + tanggal + durasi).
- TIDAK ADA form, TIDAK ADA cookie dialog, TIDAK ADA footer.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUA 404 Hostline identik. H1: "This page doesn't exist". Teks: "It may have been moved, removed, or never existed." Tombol: "Go back", "VIEW DOCUMENTATION", "COPY DEBUG PROMPT". Keterangan "404 NOT_FOUND". Request ID per kunjungan (mis. iad1::…) TIDAK DIBANGUN (preseden b150 Foundation Labs/Rig). TIDAK ADA navigasi situs, TIDAK ADA footer.

## 10. FOOTER
- TIDAK ADA footer teramati (area putih kosong setelah biografi host).

## 11. ALUR PENGGUNA
- Homepage: intro → episode terbaru (Streamcast panel) → daftar 9 episode → dua host → area putih kosong. Semua sub-halaman → 404 Hostline.

## 12. YANG BELUM PASTI
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
- Streamcast iframe ada di browser tapi TIDAK ADA di HTML mentah (JS-rendered embed) — dicatat di sini; dibangun sebagai labelled panel.
- Judul episode terbaru memakai kata "Sh*t" persis seperti di laporan.
- TIDAK ADA harga, TIDAK ADA footer, TIDAK ADA cookie dialog di situs ini.
