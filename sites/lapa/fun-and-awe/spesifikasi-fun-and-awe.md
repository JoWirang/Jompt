# SPESIFIKASI REPLIKA — Vespera 74 (#795, Lapa, batch 159)

## 1. IDENTITAS
- Situs: Vespera 74 — https://vespera74.example
- Nomor: #795 (fase 2 Lapa)
- Folder: `lapa/fun-and-awe/`
- Judul tab homepage: "Vespera 74"

## 2. RINGKASAN
Vespera 74 adalah studio kreatif untuk realitas imersif di persimpangan seni, permainan, dan storytelling. Homepage: TIDAK ADA H1 dan TIDAK ADA H2; headline berupa teks biasa "A creative studio crafting immersive realities at the intersection of art, play, and storytelling."; tiga proyek (Spectrum, OPERATOR, Sensing Interfaces); bagian studio "A studio for the new senses" dengan empat kategori bernomor; "Latest News"; "Get in Touch"; footer "©2026 Vespera 74", hello@vespera74.example. Kelima sub-halaman 404 identik (H1 "Page not found"). TIDAK ADA harga, TIDAK ADA cookie dialog, TIDAK ADA video/iframe teramati (9 &lt;video&gt; ada di HTML mentah), TIDAK ADA animasi teramati.

## 3. STRUKTUR NAVIGASI
- Nav/teks tombol: "Work", "Studio", "Collaborate", "Explore Spectrum →", "Explore OPERATOR →", "Explore Sensing Interfaces →", "View all projects →", "Meet The Studio →", "Get In Touch →", "Back To Top ↑".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): latar putih; TIDAK ADA warna aksen yang tercatat.
- Font (terminal): Portonovo Book, Portonovo Book Italic. Breakpoint: 991 / 767 / 479 + min-width 1280 / 1440 / 1920.
- Transisi (terminal): all .3s; background-color .1s; color .1s. Easing: linear saja (6×). Animasi: spin .8s linear infinite (satu-satunya keyframe).

## 5. URUTAN SECTION HOMEPAGE
1. Headline (teks biasa, BUKAN H1/H2): "A creative studio crafting immersive realities at the intersection of art, play, and storytelling."
2. Proyek: "Spectrum" (playable art installation of floating spheres); "OPERATOR" (spatial music production tool, first app for Apple Vision Pro); "Sensing Interfaces" (connecting through touch with something not present in the physical world). Tombol: "Explore Spectrum →", "Explore OPERATOR →", "Explore Sensing Interfaces →", "View all projects →".
3. Studio: "A studio for the new senses" dengan kategori: "Immersive experiences (2)", "Interactive art (3)", "Interactive sound (4)", "Spatial apps (5)". Tombol "Meet The Studio →".
4. "Latest News" + intro ke "Studio Vespera 74".
5. "Get in Touch" — "Let's build something wonderful together".
6. Footer: "Vespera 74", "hello@vespera74.example", "X", "INSTAGRAM", "LINKEDIN", "©2026 Vespera 74".

## 6. HARGA & STATISTIK
- TIDAK ADA harga. Angka dalam tanda kurung pada kategori studio: (2), (3), (4), (5).

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA. H2: TIDAK ADA. Headline adalah teks biasa.
- Loading: 0 decoded / 0 pending / 0 unavailable di semua tampilan meskipun gambar terlihat ter-render (bukan gambar HTML biasa).
- Animasi: TIDAK ADA animasi teramati; section muncul saat scroll tapi durasinya tidak tercatat.
- Cookie dialog: TIDAK ADA. Video/iframe teramati: TIDAK ADA (9 &lt;video&gt; di HTML mentah — lihat §12).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video | 9 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, poster); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 2 | Spin | animation .8s linear infinite spin ada di CSS (keyframe spin) | linear | terverifikasi |
| 3 | Transitions | transition all .3s ada di CSS; background-color/color .1s | tidak tercatat | terverifikasi |
| 4 | Loader | 0 elemen loader di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 5 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 6 | Gambar | 0 decoded / 0 pending / 0 unavailable di semua tampilan (gambar ter-render tapi bukan &lt;img&gt; HTML); tidak ada gambar gagal | tidak tercatat | terverifikasi |
| 7 | Scroll reveal | tidak tercatat (section muncul saat scroll teramati di browser; durasi tidak tercatat di CSS) | tidak tercatat | belum terverifikasi |
| 8 | Hero | tidak ada animasi teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Halaman 404 | 5 sub-halaman 404 identik; tidak ada animasi teramati di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Reload | reload mengembalikan homepage yang sama di posisi footer (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Kartu proyek (3) sebagai panel berlabel.
- Kategori studio bernomor (2)–(5).
- Tombol "View all projects →", "Meet The Studio →", "Get In Touch →", "Back To Top ↑".
- TIDAK ADA form; TIDAK ADA cookie dialog; TIDAK ADA video/iframe teramati.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUA 404 identik. H1: "Page not found". Teks: "The page you are looking for doesn't exist or has been moved." Angka "404". Tombol "Go Home". Latar putih polos; TIDAK ADA nav/footer.

## 10. FOOTER
- "Vespera 74", "hello@vespera74.example", "X", "INSTAGRAM", "LINKEDIN", "©2026 Vespera 74".

## 11. ALUR PENGGUNA
- Headline → proyek → studio → Latest News → Get in Touch → footer. Semua sub-halaman → 404 identik.

## 12. YANG BELUM PASTI
- 9 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, poster) — TIDAK ADA video teramati di browser (browser melihat gambar proyek yang masih); TIDAK dibangun sebagai video; dicatat di sini.
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 10.
- TIDAK ADA harga, TIDAK ADA cookie dialog di situs ini.
