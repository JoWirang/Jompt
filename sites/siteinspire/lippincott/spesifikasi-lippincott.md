# SPESIFIKASI REPLIKA — Lumen Craft 33 (#853, SiteInspire, batch 171)

## 1. IDENTITAS
- Situs: Lumen Craft 33 — https://lumencraft33.example (redirect ke https://lumencraft33.example + trailing slash)
- Nomor: #853 (fase 2 SiteInspire)
- Folder: `siteinspire/Lumen Craft 33/`
- Judul tab homepage: "Lumen Craft 33: A leading brand, experience, and marketing consultancy"

## 2. RINGKASAN
Lumen Craft 33 adalah konsultan brand, experience, dan marketing — homepage H1 "We help brands, businesses, and experiences" + "thrive and lead.", case studies (Korean Air, Bibigo, LendingTree, Humane, QNITY), "WHAT THEY SAY" (Coca-Cola, Walmart, H&R Block — nama saja), "WHAT WE DO" (brand, experience, marketing), "OUR PROCESS", "IDEAS" (3 artikel). Semua video Vimeo tampil persegi abu-abu/hitam di 0:00, beberapa "Please enable cookies to view this video". /pricing dan /blog 404 ("Sorry! We can't find that page."); /about H1 "About Us" (didirikan 1943); /contact H1 "Get in touch" (abu-abu sangat pucat); /careers H1 "Careers" + "Create here. Belong here. Grow here." TANPA harga di halaman mana pun. Cookie banner hadir di homepage (tidak terlihat setelah reload / di sub-halaman dalam screenshot langsung).

## 3. STRUKTUR NAVIGASI
- Header: logo "Lumen Craft 33"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: "Get in touch with us", "Join our community", "We’re the brand, experience, and marketing experts.", link Careers, News, Our Work, Solutions, Offices, Our People, "©Lumen Craft 33 2026".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #191919 (lippincott-black), #ba9cff, #00b2ff, #707070, #6537ce, #adadad, #4a5464, #252525, #ff684a, #8f8f8f, #728197, #f9ffdb.
- Font (terminal): "Victor Serif", Roobert, Helvetica Neue Light, Helvetica Neue, Helvetica, Arial.
- Ukuran teks (terminal): font-size tersering 1rem, 1.375rem, .875rem, 1.875rem, 1.5rem, .75rem, 2.5rem, 2.1875rem, 1.25rem, 13px, 5rem, 3.125rem; .h1 font-size 12.5rem / 15vw, .h2 8.75rem / 10vw; radius 100px, 100%, 2.5px, 8px, .5rem, 2px, 5px, 1px; breakpoint max-width 600 / 767.98 / 888 / 999.98 / 1100 / 1175 / 1279.98 px.
- Durasi/easing (terminal): fade-in-card .3s ease-in delay .3s/.6s/.9s forwards; lippincott-fadein .3s ease-in delay 0s/.3s/.6s/.9s forwards, .7s ease-in-out 0s forwards, 1s; l1 1s steps(4) infinite; l2 2s linear infinite; transisi color .3s, text-decoration-color .3s, box-shadow .3s ease, width .3s, color .5s ease, all .2s ease, width .2s ease, opacity .3s ease-in-out; easing tersering ease, ease-in, ease-in-out, cubic-bezier(.55,.055,.675,.19), cubic-bezier(.215,.61,.355,1).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "We help brands, businesses, and experiences" + "thrive and lead." + panel video hero (spinner, scrubber 0).
2. "BRAND".
3. "OUR WORK": Korean Air, Bibigo, LendingTree, Humane, QNITY + panel video case-study.
4. "WHAT THEY SAY": Coca-Cola, Walmart, H&R Block (nama saja).
5. "WHAT WE DO": Brand, Experience, Marketing.
6. "OUR PROCESS" + panel video proses (buffering, scrubber 0).
7. "IDEAS": 3 artikel.
8. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "We help brands, businesses, and experiences" (diikuti baris "thrive and lead.").
- H2: "BRAND", "OUR WORK", "WHAT THEY SAY", "WHAT WE DO", "OUR PROCESS", "IDEAS".
- Loading/blank: hero dan sebagian besar video case-study tampil persegi abu-abu/hitam polos, tanpa poster; hero: loading spinner + scrubber 0. Video proses: persegi hitam + spinner tengah + "buffering", scrubber 0. Tiga embed: "Please enable cookies to view this video". Satu gambar HTML pending saat scroll (498×498) lalu muncul. Satu gambar "IDEAS" unavailable (595×595) + area putih kosong di dua view; di view footer kemudian gambar sudah termuat dan 0 unavailable.
- Animasi/gerakan: scrubber video Humane maju 0→2→8 antar view, frame tetap hitam. Video lain tetap 0. Tidak ada gerakan lain yang terkonfirmasi dari screenshot statis.
- Reload: homepage reload ke URL dan title sama, kembali ke atas, H1 sama, tidak ada cookie banner di screenshot langsung.
- Cookie banner: hadir di load pertama homepage dan sepanjang scroll ke footer, tidak di-dismiss. Teks + "Cookie Notice", "Manage Cookies", "Accept". Tidak ada di screenshot segera setelah reload homepage dan di screenshot atas /pricing, /about, /blog, /contact, /careers — kemunculan tertunda tidak bisa dikesampingkan.
- Video/iframe: ada di seluruh halaman. Banyak iframe Vimeo "Player for" (hero, Korean Air, Bibigo, LendingTree, Humane, QNITY, video proses).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video hero (spinner + scrubber 0) | hero tampil persegi abu-abu/hitam, loading spinner + scrubber di 0 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Scrubber video Humane 0→2→8 | scrubber Humane maju 0 ke 2 ke 8 antar view, frame tetap hitam (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Video proses buffering | video proses tampil persegi hitam + spinner "buffering", scrubber 0 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Embed "Please enable cookies" | 3 embed tampil "Please enable cookies to view this video" (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Gambar "IDEAS" unavailable lalu termuat | 1 gambar (595×595) unavailable + area putih kosong di dua view, lalu termuat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | lippincott-fadein | .3s (terukur di CSS) | ease-in, delay .3s/.6s/.9s, forwards | terverifikasi |
| 7 | fade-in-card | .3s (terukur di CSS) | ease-in, delay .3s/.6s/.9s, forwards | terverifikasi |
| 8 | l1 / l2 loaders | 1s / 2s (terukur di CSS) | steps(4) infinite / linear infinite | terverifikasi |
| 9 | lippincott-fadein .7s | .7s (terukur di CSS) | ease-in-out | terverifikasi |
| 10 | Transisi color / box-shadow / width | .3s (terukur di CSS) | ease | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Semua iframe video sebagai panel berlabel (bukan player).
- Cookie banner: tombol tidak berfungsi (banner tidak di-dismiss saat observasi).
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404. Final URL https://lumencraft33.example Title "404". H1 "Sorry! We can't find that page." Tanpa H2 di atas; tanpa harga. Search box + kartu "What’s New" di bawah. Satu iframe ("Player for", "Hear our story") di bawah, persegi hitam. Dua gambar di tepi bawah pending (420×420) saat sampling. Tanpa cookie banner terlihat.
- /about — live. Title "About Lumen Craft 33 | A leading brand, experience, and marketing consultancy". H1 "About Us"; intro dirangkum: didirikan 1943, membangun merek yang mendefinisikan pasar. H2 pertama di bawah video atas: "How we're raising the bar". Satu iframe "Player for" di bawah heading, persegi hitam. Tanpa harga, tanpa cookie banner terlihat, 0 pending/unavailable di atas.
- /blog — 404. Sama bentuknya dengan /pricing 404: search box, kartu "What’s New", iframe hitam "Hear our story" di bawah, dua gambar tepi bawah pending (420×420). Tanpa H2 di atas, tanpa harga, tanpa cookie banner terlihat.
- /contact — live. Title "Get in Touch | Lumen Craft 33, a leading brand, marketing and experience consultancy". H1 "Get in touch" (abu-abu sangat pucat di atas putih). H2 pertama di bawah video atas: "Let’s talk. What can we help you solve?" Satu iframe "Player for" di bawah heading, persegi hitam. Tanpa harga, tanpa cookie banner terlihat, 0 pending/unavailable di atas. Form kontak di bawah viewport atas dan tidak di-scroll — tidak dibangun.
- /careers — live. Title "Careers | Lumen Craft 33, a leading brand, experience, and marketing consultancy". H1 "Careers" + baris "Create here. Belong here. Grow here." H2 pertama di bawah video atas diawali "At Lumen Craft 33, we bring acumen and empathy to every challenge, within a connected, collaborative cul…" (terpotong di view). Satu iframe "Player for" di bawah heading, persegi hitam, "buffering", kontrol play dan un-mute, scrubber 0:00. Tanpa harga, tanpa cookie banner terlihat, 0 pending/unavailable di atas. Nama testimoni di bawah: Tamar Sidi (New York, NY). Nama kantor tampil dua kali berurutan (New York, London, Dubai, Singapore, Shanghai, Sydney, Seoul, Hong Kong, San Francisco) — konsisten dengan marquee loop, gerakan tidak terkonfirmasi.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Semua halaman redirect ke www + trailing slash; /pricing dan /blog 404; /about, /contact, /careers live.

## 12. YANG BELUM PASTI
- Judul ketiga artikel "IDEAS" tidak tercatat di laporan — hanya jumlahnya yang dibangun.
- Kelanjutan H2 /careers terpotong di view — tidak dilengkapi.
- Isi kutipan testimoni tidak tercatat — hanya nama + panel "quote text not verified" (Coca-Cola, Walmart, H&R Block, Tamar Sidi).
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- H1 mentah homepage: "We’re the brand, experience, and marketing experts." (heading footer di HTML mentah) — build mengikuti observasi browser; varian mentah dicatat di sini menunggu verifikasi Moy.
- 0 &lt;video&gt; di HTML mentah; 17 &lt;img&gt;; 1 iframe (Vimeo "Player for"); 0 "USD".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
