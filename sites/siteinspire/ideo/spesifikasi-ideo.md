# SPESIFIKASI REPLIKA — Velora 568 (#848, SiteInspire, batch 170)

## 1. IDENTITAS
- Situs: Velora 568 — https://velora568.example (redirect ke https://velora568.example)
- Nomor: #848 (fase 2 SiteInspire)
- Folder: `siteinspire/Velora 568/`
- Judul tab homepage: "Velora 568 : Human-centered design"

## 2. RINGKASAN
Velora 568 adalah konsultan desain human-centered — homepage dengan H1 kata berputar ("Human-centered" + design/breakthroughs/futures/growth/intelligence), Latest (Velora 568 IQ 2026), Featured Work carousel, More about Velora 568, testimonial carousel (Kira Ealing, Corvin), FAQ, Subscribe. /pricing 404 ("That's odd..."); /about H1 panjang terkonfirmasi; /blog redirect ke /thinking (H1 "Our thinking"); /contact H1 "We'd love to hear from you" (5 kantor); /careers H1 "Join our team of future-makers" (tanpa peran terbuka di atas). TANPA harga di halaman mana pun. Cookie banner putih di semua halaman, menutupi konten bawah. Iframe keynote talk di /about. Banyak gambar blank/hitam saat observasi.

## 3. STRUKTUR NAVIGASI
- Header: logo "Velora 568"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman. Header blur/translucent setelah di-scroll.
- Footer: "© 2026 Velora 568"; Contact, Our leaders, DEIB, Manage preferences, CA user rights.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #151f27 (ink), #000000, #ffffff, #d9ff00 (lime), #76879d, #a6b1bf, #cccccc, #3898ec, #fafafa, #536575.
- Font (terminal): Harbor Display, Harbor Serif Display, Linden Sans, Orbit Sans, Neutral Grotesk.
- Ukuran teks (terminal): font-size tersering 1.25rem, 2.5rem, 1.5625rem, 3.75rem, 1.5rem; radius 50%, 2px, 3px, 4px, 8px; breakpoint max-width 991 / 767 / 479 px, min-width 1280 / 1440 / 1920 px.
- Durasi/easing (terminal): transisi all .2s / .25s / .3s / .35s; opacity .2s / .3s; transform .2s; color .2s / .3s; background-color .1s; border .2s ease-in-out; spin .8s linear infinite; carousel-preloader-spin 1s linear infinite.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (area gelap, teks saja): H1 "Human-centered" + kata berputar.
2. "Latest": "Velora 568 IQ 2026", "Embodied intelligence".
3. "Featured Work" carousel: "Designing a new standard for financial security", "Can design be more honest?".
4. "More about Velora 568".
5. Testimonial carousel: Kira Ealing, Corvin (nama saja).
6. "Frequently asked questions".
7. "Subscribe".
8. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Human-centered" + kata berputar ("design", "breakthroughs", "futures", "growth", "intelligence"; "intelligence" terlihat setelah scroll pertama). H1 mentah terkonfirmasi di HTML: "Human-centered" + design/breakthroughs/futures.
- H2: "Latest", "Featured Work", "More about Velora 568", "Frequently asked questions", "Subscribe".
- H3: "Velora 568 IQ 2026", "Embodied intelligence", "Designing a new standard for financial security", "Can design be more honest?".
- Loading/blank: load pertama 5 decoded, 1 pending. Latest: 7 decoded, 2 pending — dua gambar kartu Latest gelap/blank. Featured Work: 6 decoded, 7 pending, lalu 5 decoded, 6 pending — area gambar kartu carousel tetap hitam/blank di dua screenshot berurutan. More about Velora 568: 5 decoded, 3 pending. Testimonials: 8 decoded, 1 pending — potret testimoni lalu termuat. FAQ, Subscribe, footer: 0 pending. Setelah reload, di footer: 0 pending. 0 unavailable di semua halaman.
- Animasi/gerakan: kata berputar H1 berubah antar view (ke "intelligence" setelah scroll pertama). Bar horizontal lebar lime-green blur muncul sebagai elemen transisi section saat scroll. Header blur/translucent setelah di-scroll. Tidak ada video yang diputar, tidak ada perubahan carousel auto-play, tidak ada gerakan lain yang teramati.
- Reload: satu reload; footer 0 pending setelah reload.
- Cookie banner: banner putih bawah "Manage your consent preferences" + "Accept all", "Accept only strictly necessary", "Customise", link Privacy Policy, "×". Hadir di semua halaman, sepanjang scroll homepage dan setelah reload, tidak di-dismiss. Menutupi sekitar seperlima sampai seperempat viewport bawah setiap saat — menutupi konten bawah homepage, sebagian footer, dan sebagian form contact/careers.
- Video/iframe: homepage tidak ada video/iframe di atas; hero area gelap dengan teks saja. /about satu iframe di bawah atas: "Tobin Reyes urges designers to think big" (keynote talk embed). /pricing, /thinking, /contact, /careers tidak ada video/iframe di atas.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Kata berputar H1 | tidak tercatat (interval rotasi tidak tercatat) | tidak tercatat | terverifikasi |
| 2 | Bar lime-green blur (transisi section) | tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Header blur/translucent saat scroll | header blurred/translucent saat di-scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | spin | .8s (terukur di CSS) | linear infinite | terverifikasi |
| 5 | carousel-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 6 | Transisi all / opacity / transform / color | .2s / .25s / .3s / .35s (terukur di CSS) | ease-in-out (terukur di CSS, sebagian transisi) | terverifikasi |
| 7 | Area gambar carousel Featured Work hitam/blank | area gambar carousel hitam/blank di dua screenshot berurutan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Gambar featured /thinking blank | gambar besar (1.558 × 400) blank gelap di bawah H1 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar /careers blank | gambar besar (1.600 × 800) blank gelap di bawah intro (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Cookie banner menutupi konten | tidak tercatat | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Kata berputar H1: statis (state pertama "design" dibangun; interval tidak tercatat).
- Panel iframe keynote talk: bukan player.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Not Found". H1 "That's odd...". H2 "We'd love to hear from you". H3 "Frequently asked questions". Tanpa konten harga, harga, atau produk; form kontak dan FAQ tampil di bawah pesan 404.
- /about — live. Title "Velora 568 : About us". H1 "We envision new businesses and brands, and we design the experiences and capabilities that bring them to life." (dikonfirmasi dari HTML mentah /about via curl terminal 28 Nov 2026). H2: "A history of making the future", "What is human-centered design?", "More about Velora 568", "Frequently asked questions", "Want more Velora 568 in your life? Sign up for our newsletter." H3 di atas: "One liner". Iframe keynote talk di bawah atas. 0 pending di atas.
- /blog → /thinking — redirect. Title "Thinking". H1 "Our thinking". H2 di atas: "It's time to tame the monsters of healthcare", "The AI dividend", "Opportunities in the hidden costs of caregiving". Gambar featured besar (1.558 × 400) blank gelap di bawah H1 (5 decoded, 1 pending).
- /contact — live. Title "Velora 568 : Contact". H1 "We'd love to hear from you". H2 "If you’d rather just chat than scroll through our site, we’d love to hear from you." H3 "We have five physical locations around the world." Lokasi: Cambridge, Chicago, London, San Francisco, Shanghai. 0 pending di atas.
- /careers — live. Title "Velora 568: Careers". H1 "Join our team of future-makers". H2: "Our commitment to DEIB", "Want more Velora 568 in your life? Sign up for our newsletter." H3: "Open positions", "Subscribe". Tidak ada peran terbuka di top view; hanya filter Departments yang terlihat. Gambar besar (1.600 × 800) di bawah intro blank gelap (5 decoded, 1 pending).

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /thinking, /contact, /careers live; /pricing 404; redirect velora568.example → velora568.example; /blog → /thinking.

## 12. YANG BELUM PASTI
- Nama lengkap testimoni kedua ("Corvin", surname terpotong di view) tidak tercatat — tidak dibangun.
- Isi kutipan testimoni tidak tercatat — hanya nama + panel "quote text not verified".
- Alamat email/telepon /contact tidak tercatat di laporan — tidak dibangun.
- Peran terbuka /careers tidak tercatat di atas — tidak dibangun.
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- 0 &lt;video&gt; di HTML mentah; 29 &lt;img&gt;; 1 iframe; 0 "USD"; 0 "cookie".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
