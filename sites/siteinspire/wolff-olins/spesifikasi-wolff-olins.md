# SPESIFIKASI REPLIKA — Ridgeline 742 (#850, SiteInspire, batch 170)

## 1. IDENTITAS
- Situs: Ridgeline 742 — https://ridgeline742.example
- Nomor: #850 (fase 2 SiteInspire)
- Folder: `siteinspire/wolff-olins/`
- Judul tab homepage: "Global Brand Consultancy — Ridgeline 742"

## 2. RINGKASAN
Ridgeline 742 adalah konsultan brand global — homepage dengan hero slider auto-advance (12 slide), "Our Ambition", iframe showreel 2025, Selected Work, Featured News; H1 hanya di footer ("2026Wolff Ridgeline 742"). /pricing, /blog, /careers tampil kosong lalu kembali ke homepage setelah jeda (bukan 404); /about live (didirikan 1965, 4 kantor); /contact live (H1 satu per kota). TANPA harga di halaman mana pun. TANPA 404. Cookie banner di homepage + /contact. Banyak gambar/media tidak tampil (blank/abu-abu) saat observasi.

## 3. STRUKTUR NAVIGASI
- Header: logo "Ridgeline 742"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer (kuning): "Talk to us or ask us anything"; "Contact Us", "Cookie Policy", "Privacy Notice", LinkedIn, X, Instagram, YouTube, "Archive", "Back to top"; H1 "2026Wolff Ridgeline 742".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #ffffff, #000000, #fff84b (kuning footer), #00ff47, #616161, #818181, #8a8a8a, #bfbfbf, #111111, #007aff.
- Font (terminal): Monument-Grotesk, Untitled-Serif, WO.
- Ukuran teks (terminal): font-size tersering 1.25rem, 1.875rem, 2.1875rem, 2.8125rem, 3.4375rem; radius tersering 9999px, 50%, .25rem, 1.75rem, .5rem; breakpoint 375 / 400 / 640 / 768 / 1024 / 1280 / 1536 px; prefers-reduced-motion ada (1 aturan).
- Durasi/easing (terminal): duration class 200 / 300 / 500 / 700 / 1000 ms; transisi .15s (9×), .5s, 1s, .2s, .3s, .7s, 1.2s, .65s; bounce .5s ease-out infinite alternate; fadeIn .5s / .8s ease-out both; marquee / marquee2 15s linear infinite; pulse 1.5s ease infinite alternate; swiper-preloader-spin 1s linear infinite; easing tersering cubic-bezier(.4,0,.2,1) 12×, ease-out 12×.

## 5. URUTAN SECTION HOMEPAGE
1. Hero slider (12 slide, "Previous"/"Next"): slide pertama teramati "Sandals & Beaches Resorts" (02/12); slide lain: Blank Street, Benefit, Ubisoft Anno, Lloyds, Decathlon, Bite Back, Patreon, LG Electronics, New York Botanical Garden, Bergdorf Goodman, The Met.
2. "Our Ambition": menciptakan transformative brands yang menggerakkan bisnis, orang, dan dunia.
3. Iframe "Ridgeline 742 Showreel 2025" (play pause) — tampil sebagai pita putih kosong.
4. "Selected Work": Sandals & Beaches Resorts, Lloyds, Decathlon, Benefit, Blank Street.
5. "Featured News": "Cannes Lions announces 2026 Shortlisting Jury line-up", "Meet Apple's New Brand Mascot, 'Lil Finder Guy'", "Unafraid to flip the script", "Why brands are re-embracing the power of the tagline", "Why Japan and Korea are outsmarting Western brands with mascots", "By leaning into change, luxury is learning to thrive", "The people behind the pivot: Engagement within brand transformation", "Dear 1965, thanks for the blueprint."
6. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: didirikan 1965; 12 slide hero; 4 kantor.

## 7. DETAIL HOMEPAGE
- H1: 1 — hanya footer "2026Wolff Ridgeline 742" (render "2026 Ridgeline 742"). Tidak ada H1 di hero atau konten utama. H1 mentah terkonfirmasi: 1 ("2026 Ridgeline 742").
- H2: "Our Ambition", "Selected Work", "Featured News", case-study H2 "Sandals & Beaches Resorts", "Lloyds", "Decathlon", "Benefit", "Blank Street", news H2 (8 judul, lihat §5).
- H3: nama-nama slide hero (12, lihat §5).
- Loading/blank: load pertama viewport putih kosong (hanya navigasi, tanpa hero image/logo); hero image muncul belakangan. Area iframe showreel pita putih kosong besar, tanpa video terlihat diputar. Selected Work: tile "Sandals & Beaches Resorts" dan tile besar "Decathlon" persegi abu-abu solid tanpa gambar; tile "Benefit" teks dengan area gambar putih kosong. Semua thumbnail Featured News blank (putih/abu-abu muda, tanpa gambar) di kedua baris. Gambar Lloyds (hijau) dan Blank Street (foto) tampil. Image check browser: 0–1 decoded di sebagian besar view, 0 pending, 0 unavailable — kegagalan rendering/loading di live view, bukan file hilang.
- Animasi/gerakan: hero slider auto-advance — slide berubah antar view (Sandals 02/12, lalu Ubisoft Anno, lalu Blank Street), dengan kontrol "Previous" dan "Next". Tidak ada gerakan lain yang teramati.
- Reload: satu reload; halaman tetap di footer (posisi scroll dipulihkan), title dan URL tidak berubah, cookie banner lalu tampil.
- Cookie banner: hadir sejak load pertama, tampil di bawah sejak reload dan masih tampil di akhir: "By clicking 'Accept All Cookies', you agree to the storing of cookies on your device…" + "Cookies Settings", "Reject All", "Accept All Cookies", "X". Tidak di-dismiss.
- Video/iframe: hanya iframe showreel homepage; tampil sebagai pita putih kosong tanpa video terlihat diputar.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero slider auto-advance | tidak tercatat (interval auto-advance tidak tercatat) | tidak tercatat | terverifikasi |
| 2 | fadeIn | .5s / .8s (terukur di CSS) | ease-out | terverifikasi |
| 3 | marquee / marquee2 | 15s (terukur di CSS) | linear infinite | terverifikasi |
| 4 | bounce | .5s (terukur di CSS) | ease-out infinite alternate | terverifikasi |
| 5 | pulse | 1.5s (terukur di CSS) | ease infinite alternate | terverifikasi |
| 6 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Transisi opacity / background-color / color / max-height | .2s / .5s / 1s (terukur di CSS) | ease-out | terverifikasi |
| 8 | Transisi .15s (tersering) | .15s (terukur di CSS, 9×) | tidak tercatat | terverifikasi |
| 9 | Load pertama blank putih | viewport putih kosong saat load pertama, hero image muncul belakangan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Halaman kosong lalu kembali ke homepage | tidak tercatat | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero slider: statis (slide pertama "Sandals & Beaches Resorts" 02/12 dibangun; interval auto-advance tidak tercatat).
- Panel iframe showreel: bukan player.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — tampil kosong lalu kembali ke homepage. Title "Ridgeline 742". URL saat tiba https://ridgeline742.example tanpa redirect dulu; setelah jeda singkat tab kembali ke https://ridgeline742.example H1 hanya footer "2026Wolff Ridgeline 742". Tanpa H2 dan heading lain; area utama kosong total — header dan footer kuning saja, tanpa konten harga dan tanpa harga. Tanpa pesan 404. Tanpa cookie banner.
- /about — live. Title "What We Do – NY / LDN / LA / SF — Ridgeline 742". Tanpa redirect. H1 hanya footer. H2: "Our Approach", "Brand", "Culture", "Experience", "Team". Intro: konsultan brand global, didirikan 1965, kantor New York, London, Los Angeles, San Francisco, bekerja di persimpangan brand, culture, dan experience. Tanpa harga dan tanpa testimoni bernama di atas. Tanpa cookie banner di top view. Area besar di bawah intro tampil putih kosong di screenshot.
- /blog — tampil kosong lalu kembali ke homepage. Title "Ridgeline 742". URL saat tiba https://ridgeline742.example Area utama kosong total (putih kosong, header saja, footer di bawah fold). Tanpa heading selain footer H1, tanpa post, tanpa harga, tanpa pesan 404. Saat re-observasi tab kembali ke https://ridgeline742.example
- /contact — live. Title "Contact — Ridgeline 742". Tanpa redirect. H1 satu per kota: "London", "New York", "San Francisco", "Los Angeles". H2 (berulang per kota): "Find us", "Recruitment", "Media & PR", "New business" (London/San Francisco) / "New Business" (New York/Los Angeles). Intro: undangan memulai percakapan, tim ingin mendengar dari pengunjung. Tanpa harga. Cookie banner terlihat sebagai strip di bawah halaman. Area hitam besar di bawah intro, dengan kontrol "Previous" dan "Next", tampil kosong — tanpa gambar kota atau peta.
- /careers — tampil kosong lalu kembali ke homepage. Title "Ridgeline 742". URL saat tiba https://ridgeline742.example Area utama kosong total (putih kosong, header saja, footer di bawah fold). Tanpa heading selain footer H1, tanpa lowongan, tanpa harga, tanpa pesan 404. Saat re-observasi tab kembali ke https://ridgeline742.example

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /contact live; /pricing, /blog, /careers tampil kosong lalu kembali ke homepage setelah jeda singkat (delayed client-side return, bukan redirect langsung atau 404); tidak ada 404 di halaman mana pun.

## 12. YANG BELUM PASTI
- Laporan mencatat 4 H1 kota untuk /contact dan tidak mencatat H1 footer di halaman itu secara terpisah; footer yang sama membawa H1 "2026Wolff Ridgeline 742" di lima halaman lain, jadi dibangun di /contact juga.
- Alamat email/telepon/alamat jalan /contact tidak tercatat di laporan — tidak dibangun.
- Lowongan /careers dan post /blog tidak tercatat — tidak dibangun (halaman tampil kosong).
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- 5 &lt;video&gt; di HTML mentah; 21 &lt;img&gt;; 0 iframe; 0 "USD"; 8 "cookie".
- H1 counts: 1/1/1/1/5/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
