# SPESIFIKASI REPLIKA — Cinder Works 64 (#865, SiteInspire, batch 173)

## 1. IDENTITAS
- Situs: Cinder Works 64 — https://cinderworks64.example (tanpa redirect)
- Nomor: #865 (fase 2 SiteInspire)
- Folder: `siteinspire/Cinder Works 64/`
- Judul tab homepage: "Cinder Works 64"

## 2. RINGKASAN
Cinder Works 64 adalah global creative company: homepage TANPA H1 (hero text bukan heading), 19 work tile berupa video autoplay loop, tile Netflix gagal ("Unable to play media." / DEMUXER error), beberapa tile abu-abu kosong di first pass, footer hijau dengan jam kantor live, dan cookie banner kuning "Got it!" yang TIDAK didismiss. /pricing + /blog 404 (H1 "Not Found"); /about, /contact, /careers TANPA H1 dengan teks atas abu-abu sangat pucat (fade-in belum penuh). TANPA harga di halaman mana pun. TANPA testimoni.

## 3. STRUKTUR NAVIGASI
- Header: logo "Cinder Works 64" + navigasi (Work, About, Contact, Careers, Games, Goods) — link Games/Goods tidak tercatat targetnya.
- Footer (hijau homepage; kuning /pricing; biru /blog): H2 "Sign up for our newsletter — all fam, no spam."; kantor Los Angeles, New York, Sydney, Amsterdam, London, dengan alamat, email new-business dan nomor telepon — kecuali London, yang menunjukkan email tapi tanpa teks nomor telepon (link kosong di konten halaman). Alamat/email/telepon TIDAK tercatat nilainya di laporan, jadi tidak dibangun — ditandai "not recorded in the report".

## 4. WARNA & TIPOGRAFI
- Font (terminal): Mabry, system-ui, sans-serif; monospace SFMono-Regular/Menlo/Monaco/Consolas.
- Warna (terminal): #000000, #196EFA (biru), #E8F4F9, #fff, #F7FAFC, #EDF2F7, #E2E8F0, #CBD5E0, #A0AEC0; footer replika: hijau #55ff9e (homepage), kuning #ffd700 (/pricing), biru #196efa (/blog).
- Ukuran teks (terminal): 1.2em, 1.44em, 1.99em, 2.6em, 3.5vw, 20px.
- Durasi/easing (terminal): transisi all .2s ease-in-out (6), background-color 0.75s ease (2 — warna footer), left 0.3s ease-in-out 0.1s (2); animasi nprogress-spinner 400ms linear infinite; keyframes nprogress-spinner; easing paling umum ease-in-out (11).
- Breakpoint (terminal): min-width 40em (25), 52em (18), 68em (15), 80em (1); prefers-reduced-motion: 0 aturan.
- Radius (terminal): tidak tercatat di CSS inline.

## 5. URUTAN SECTION HOMEPAGE
1. Hero video player region (panel).
2. Hero text (BUKAN heading): "Cinder Works 64 is a global creative company. We bring brands, stories, and experiences to life through design, motion, and craft."
3. "Cinder Works 64 is a global creative company that brings brands, stories, and experiences to life."
4. "We help companies define who they are and show up in the world with purpose and joy."
5. 19 work tile + link "View all work".
6. Footer hijau: H2 newsletter + 5 kantor + jam live + "©2026 Cinder Works 64. All Rights Reserved."

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; tidak ada mata uang atau jumlah yang muncul.
- Stats: 19 work tile; jam kantor LA 5:33 AM, NY 8:33 AM, SYD 12:33 AM, AMS 2:33 PM, LDN 1:33 PM.

## 7. DETAIL HOMEPAGE
- H1: tidak ada yang teramati. Hero text BUKAN heading — dibangun sebagai teks ber-style.
- H2 (footer): "Sign up for our newsletter — all fam, no spam."
- H3: heading jam kantor, mis. "LA→ 5:33 AM", "NY→ 8:33 AM", "SYD→ 12:33 AM", "AMS→ 2:33 PM", "LDN→ 1:33 PM".
- Work tiles (berurutan): Kia, J.P. Morgan, Dunkin', Oura, Instrumentl, Residence, Riot Games, Airbnb, Netflix, Samsung, B Corp, Beats Pills, Notion, FedEx, HoYoverse, Notion Faces, Cash App, Spider-Man, StreetEasy; plus link "View all work".
- Video: banyak work tile adalah elemen &lt;video&gt; (autoplay, loop, muted, playsinline); hero juga region video player. TANPA iframe yang teramati. Video dibangun sebagai panel berlabel.
- Kegagalan paling jelas: tile Netflix menampilkan "Unable to play media." / "Source Not Supported" / "PipelineStatus::DEMUXER_ERROR_COULD_NOT_PARSE".
- Loading/blank: di first pass beberapa tile besar hanya render sebagai persegi abu-abu datar — terutama Kia, Dunkin', Airbnb dan, saat centred, Riot Games, FedEx, HoYoverse, Cash App. Beberapa terisi saat scroll lebih lanjut (Riot Games, FedEx, HoYoverse, Cash App termuat kemudian); Kia, Dunkin' dan Airbnb masih abu-abu di view saat mereka centred. Sampled image check melaporkan gambar unavailable di sebagian besar langkah scroll (mis. 2 di J.P. Morgan/Kia, 3 di Instrumentl/Residence, 1 pending di atas pada first load, 1 pending untuk Airbnb), dan 1 unavailable lagi setelah reload, saat tile Kia kembali abu-abu.
- Jam kantor live: berdetak dari 5:32 ke 5:33 AM (LA) antar view footer — dibangun sebagai waktu statis teramati + catatan live; replika berdetak tiap 60 detik dari nilai teramati (perilaku replika, bukan nilai terukur situs).
- Setelah satu reload halaman kembali ke atas, cookie banner masih ada, tile Kia kembali abu-abu kosong.
- Testimonials: tidak ada di halaman mana pun.
- Cookie banner: bottom bar di semua halaman, "This website uses cookies to anonymously track usage. No personally identifiable information is stored or shared." dengan tombol kuning "Got it!"; di footer homepage banner sebagian menutupi baris "©2026 Cinder Works 64. All Rights Reserved.". TIDAK didismiss.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Work tiles autoplay loop | video autoplay, loop, muted, playsinline saat termuat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Netflix tile video error | "Unable to play media." / "Source Not Supported" / DEMUXER_ERROR_COULD_NOT_PARSE (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Grey empty tiles first pass | Kia, Dunkin', Airbnb abu-abu saat centred (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Tiles loaded later on scroll | Riot Games, FedEx, HoYoverse, Cash App termuat kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Office clocks live | jam LA berdetak 5:32 → 5:33 AM antar view footer (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Fade-in belum penuh (pale grey) | teks atas /about + /contact + /careers abu-abu sangat pucat, fade-in belum penuh, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Footer background-color transition | 0.75s ease | ease | terverifikasi |
| 8 | Transisi all .2s ease-in-out | .2s | ease-in-out | terverifikasi |
| 9 | nprogress-spinner | 400ms linear infinite | linear | terverifikasi |
| 10 | left 0.3s ease-in-out 0.1s | 0.3s ease-in-out, delay 0.1s | ease-in-out | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Jam footer replika berdetak tiap 60 detik dari nilai teramati (LA 5:33 AM dst.).
- Tombol "Got it!" menutup cookie bar di replika (di live TIDAK didismiss).
- Footer band berubah warna per halaman (hijau homepage, kuning /pricing, biru /blog) dengan transisi background-color 0.75s ease.

## 9. SUBPAGE
- /pricing dan /blog — 404, title "Not Found | Cinder Works 64": H1 "Not Found", teks "The page you're looking for doesn't seem to exist.", footer H2 "Sign up for our newsletter — all fam, no spam." TANPA harga, TANPA video/iframe. Band footer kuning di /pricing (hijau homepage) dan biru di /blog.
- /about (title "About | Cinder Works 64"): TANPA H1 atau H2 di atas; footer H2 seperti di atas. Intro (ringkasan): talent-driven global creative company, founded in 2004, home to dreamers, makers and doers dalam budaya kolaboratif tanpa ego; menjelaskan orang, craft, studio global. Di bawah fold: carousel gambar ("Carousel 1/6", dst.) dan detail kantor. Atas halaman sebagian besar putih kosong, teks intro abu-abu sangat pucat di atas putih, nyaris tak terbaca — konsisten dengan fade-in yang belum mencapai opacity penuh saat capture. TANPA harga, TANPA video/iframe di atas, TANPA 404.
- /contact (title "Contact | Cinder Works 64"): TANPA H1 di atas, TANPA form kontak terlihat di atas; konten atas adalah daftar kantor itu sendiri, dengan abu-abu sangat pucat di atas putih yang sama seperti /about. Footer H2 seperti di atas; H3 adalah heading jam kantor. TANPA harga, TANPA video/iframe di atas, TANPA 404.
- /careers (title "Careers | Cinder Works 64"): TANPA elemen heading H1; "Careers" muncul sebagai teks artikel biasa. Intro (ringkasan): selalu mencari artis yang dinamis, passionate, berbakat; lowongan saat ini tercantum di bawah, link email untuk lamaran spekulatif, profil staff "Day in the Life". Satu lowongan di konten halaman di bawah H3 "New York": "2D Animation Apprentice | After Effects/Cavalry (NY) ↗" — tidak terlihat di screenshot atas (di bawah teks intro); dibangun + catatan. Abu-abu pucat yang sama di atas putih. Footer H2 seperti di atas. TANPA harga, TANPA video/iframe di atas, TANPA 404.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage → work tiles → footer. /pricing + /blog → 404. Reload kembali ke atas, tile Kia kembali abu-abu.

## 12. YANG BELUM PASTI
- Nilai terminal: homepage mentah 737.052 byte; CSS eksternal 1 file (2.080 karakter) + 67 blok &lt;style&gt; inline (40.348 karakter, Chakra UI). 0 &lt;video&gt; di HTML mentah (tile video JS-rendered); 1 &lt;img&gt;; 0 iframe; 0 "USD".
- H1 counts: 0/1/0/1/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12.
