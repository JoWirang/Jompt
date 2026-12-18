# SPESIFIKASI REPLIKA — Northbound 266 (#870, SiteInspire, batch 174)

## 1. IDENTITAS
- Situs: Northbound 266 — https://northbound266.example
- Nomor: #870 (fase 2 SiteInspire)
- Folder: `siteinspire/Northbound 266/`
- Judul tab homepage: "Northbound 266"

## 2. RINGKASAN
Northbound 266 adalah studio desain dengan work grid 36 proyek — homepage H1 panjang yang tidak terlihat di screenshot awal (hero hitam) lalu fade-in setelah scroll, 12 iframe "Pixel Streaming" berupa persegi putih kosong, greeting footer berotasi, jam lokal footer berdetak (Toronto 8:51→8:53AM, São Paulo 10:51→10:53AM). /pricing, /about, /blog SEMUA redirect ke homepage; /contact tanpa H1; /careers H1 "Careers" + 3 posisi. TANPA cookie banner, TANPA harga, TANPA testimoni, TANPA &lt;video&gt;.

## 3. STRUKTUR NAVIGASI
- Header: brand "Northbound 266" + nav Work / Studio / Contact / Careers. Navigasi situs menyebut section ini "Studio", bukan "About".
- Footer: H2 greeting + H2 "Creative strength through diversity"; Toronto + São Paulo; newsletter "Sign up to our newsletter" + "Thank you for subscribing!"; "© 2026 Northbound 266"; "Northbound 266 is a Forever Company"; logo "Certified Social Enterprise"; link Vimeo, LinkedIn, Instagram, Behance.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #000 (21), #fff (16).
- Font (terminal): grotesk sans (stand-in); h1 32px, line-height 42px, letter-spacing -.02em.
- Durasi/easing (terminal): transisi tersering color .4s ease-out (5), opacity .4s ease-out (2), width .4s ease-out (2), opacity .6s ease-out (2), top 1s cubic-bezier(.65,0,.35,1) (2); opacity .6s cubic-bezier(.65,0,.35,1) .3s; path/opacity 1s cubic-bezier(.65,0,.35,1) .3s; easing tersering ease-out (27), cubic-bezier(.65,0,.35,1) (27); keyframes slideDown (1s) + team (translateX 0 → -50%); animation: 1s slideDown.
- Layout (terminal): breakpoint max-width 767px (5), max-width 1439px (2), min-width 768px (2); prefers-reduced-motion 0; radius 50% (2), 0px (1); font-size 32px (2), 20px, 24px, 14px, 48px, 28px, 68px, 25px, 13px; inline &lt;style&gt; 135 karakter; CSS Northbound 266.css 59.128 karakter.
- H1 mentah cocok dengan observasi browser. 2 &lt;video&gt; mentah (muted, muted playsinline — browser tidak mencatat video di struktur, dicatat §12, TIDAK dibangun sebagai video); 12 iframe (cocok dengan browser); 18 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header.
2. Hero hitam + H1 (fade-in setelah scroll).
3. Work grid 36 proyek.
4. Footer (greeting + "Creative strength through diversity" + alamat + newsletter + link sosial).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; tidak ada halaman pricing terpisah, tidak ada harga, mata uang, atau plan di mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Most innovation goes unseen. Not because it isn't remarkable, but because it lives somewhere the eye can't reach. We make it impossible to miss." — ada di struktur sejak load, tapi tidak terlihat di screenshot awal (hero hitam seluruhnya kecuali logo); terlihat setelah scroll, fade-in di atas background pucat.
- H2s: "Kon'nichiwa! Bonjour! Hello! Hola! Aloha! Shalom!" (footer); "Creative strength through diversity" (footer). Tidak ada H2 lain di homepage. Judul work adalah plain link text, bukan heading.
- Work grid 36 proyek, masing-masing dengan client dan tipe proyek, termasuk: "Northbound 266: AI Film" (Brand Identity), "Lumora: Skyline Worlds" (Brand), "Corelane: CoreONE" (Product Film), "Courtside on Channel 9" (Brand Identity), "Vantage TV: Outer Colony" (Title Sequence), "Arena Sports: College Football" (Brand), "Maison Ardent: Ardent Holiday 2024" (Campaign), "Valcourt Paris: VP Diamonds" (Film), "Horlogerie Brant: Spirit of Big Bloom" (Product Film), "Horlogerie Brant: Droplet Edition" (Product Film), "Horlogerie Brant: MX-10 Tourbillon" (Product Film), "Kindred Card: All Roads Lead to You" (Brand Film), "Tally Pay: The Receipt" (Product Film), "Ember Games: Worlds 2022" (Esports), "Horlogerie Brant: Theo Lark" (Product Film), "Northbound 266: Brand Refresh" (Brand Identity), "Ardo" (Brand Film), "Stackwell: Router" (Product Film), "Nimbus Systems: Avatars" (Film), plus entri Horlogerie Brant, Apex Racing, Resona, Cadence Fit, Starbright Studios, Northshelf, Lumora, dan lainnya dalam grid yang sama (17 tile tersisa tidak dinamai satu per satu di laporan — dibangun sebagai tile tanpa nama + panel catatan).
- Video/iframe: tidak ada elemen &lt;video&gt; di struktur halaman mana pun. Homepage: 12 iframe, semuanya berlabel "Pixel Streaming", tertanam di work tile. Di semua screenshot tampil sebagai persegi putih kosong, tanpa konten, kontrol, atau gerakan — playback tidak bisa diverifikasi visual. Tile work lainnya masih gambar; beberapa termuat terlihat (Courtside on Channel 9, Outer Colony, Maison Ardent, Arena Sports, Valcourt Paris, Horlogerie Brant, Kindred Card, Tally Pay, Ardo, Stackwell, Nimbus Systems: Avatars).
- Loading: hero homepage hitam seluruhnya di tiga view pertama, hanya logo, H1 ada di struktur tapi tidak terlihat; fade-in hanya setelah scroll. Banyak tile blank putih saat pertama di-scroll ke view, browser melaporkan pending image di beberapa posisi (mis. sekitar baris Lumora, Corelane, Horlogerie Brant). Sebagian termuat saat re-observasi; tile iframe tetap blank putih sepanjang waktu. Tidak ada error page, ikon broken-image, atau pesan failed-load.
- Animasi/gerakan: fade-in saat load dan scroll teramati berulang — teks hero dan gambar berubah dari pucat/near-white ke opacity dan warna penuh (hero, tile Kindred Card/Tally Pay dan Ardo, seluruh halaman careers). Greeting footer berotasi: hanya satu greeting terlihat dalam satu waktu ("Hola!" yang terlihat di screenshot footer) dan urutan greeting di struktur berbeda antar kunjungan (homepage "Kon'nichiwa! Bonjour! Hello! Hola! Aloha! Shalom!"; contact "Shalom! Kon'nichiwa! Aloha! Bonjour! Hello! Hola!"; careers "Hello! Bonjour! Shalom! Hola! Kon'nichiwa! Aloha!"). Jam lokal footer berdetak: Toronto "8:51AM" ke "8:53AM", São Paulo "10:51AM" ke "10:53AM". Tidak ada gerakan yang terlihat di still image antar screenshot berurutan; tidak ada autoplay, kontrol play, atau video bergerak yang teramati.
- Cookie banner: tidak ada banner cookie/privacy, consent notice, atau dialog di homepage (load awal maupun setelah reload), maupun di /pricing, /about, /blog, /contact, /careers. Tidak ada yang didismiss karena tidak ada yang ditampilkan.
- Testimoni: tidak ada prose testimoni maupun nama testimoni di halaman mana pun.
- Reload: homepage di-reload sekali; kembali sebagai homepage yang sama, title "Northbound 266", di posisi scroll dekat footer yang dipulihkan, tanpa banner dan tanpa perubahan URL.
- Homepage di-scroll ~31 langkah 0.7 layar ke footer.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero hitam, H1 fade-in setelah scroll | hero hitam seluruhnya di 3 view pertama, H1 fade-in setelah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Fade-in saat load dan scroll | tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Greeting footer berotasi | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Jam lokal footer berdetak | tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Transisi color tersering | .4s (terukur di CSS) | ease-out | terverifikasi |
| 6 | Transisi opacity .6s | .6s (terukur di CSS) | cubic-bezier(.65,0,.35,1) .3s | terverifikasi |
| 7 | Transisi top | 1s (terukur di CSS) | cubic-bezier(.65,0,.35,1) | terverifikasi |
| 8 | Keyframes slideDown | 1s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Tile work blank putih / pending image | tile blank putih saat pertama di-scroll ke view, pending image di baris Lumora/Corelane/Horlogerie Brant (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | /careers top blank putih lalu fade-in | top area blank putih di awal, teks fade-in dari near-white ke hitam (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- 12 iframe "Pixel Streaming" = panel berlabel (bukan iframe sungguhan); tile lainnya panel/teks berlabel; tidak ada video.
- Fade-in = CSS-only. Greeting berotasi + jam footer = state statis teramati + catatan (interval tidak tercatat).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — redirect ke https://northbound266.example (homepage); tidak ada halaman pricing terpisah. pricing.html mereplikasi homepage + panel catatan. Heading = heading homepage.
- /about — redirect ke https://northbound266.example (homepage); tidak ada halaman about terpisah. about.html mereplikasi homepage + panel catatan. Navigasi situs menyebut section ini "Studio", bukan "About".
- /blog — redirect ke https://northbound266.example (homepage); tidak ada halaman blog terpisah. blog.html mereplikasi homepage + panel catatan.
- /contact — final URL https://northbound266.example (trailing slash ditambah). Title "Contact | Northbound 266". TANPA H1 di struktur halaman. H2s: "New Business", "Offices", "Representation", "Careers", "Shalom! Kon'nichiwa! Aloha! Bonjour! Hello! Hola!", "Creative strength through diversity". H3s: "Northbound 266 Toronto", "Northbound 266 São Paulo". Semua H2 terlihat di atas / area footer. Isi: email new-business hello@northbound266.example; kantor Toronto dan São Paulo (alamat di footer); representasi US "Open Roster", kontak hello@northbound266.example, "+1 555 010 2252"; paragraf careers singkat mengarahkan pelamar ke hello@northbound266.example. Separuh kanan atas halaman area putih kosong besar, tanpa elemen media di struktur — tampak layout, bukan failed load. Tanpa video/iframe; satu gambar decoded adalah logo footer "Certified Social Enterprise".
- /careers — final URL https://northbound266.example (trailing slash ditambah). Title "Careers | Northbound 266". H1 "Careers". H2 "Available Positions". H2 "Hello! Bonjour! Shalom! Hola! Kon'nichiwa! Aloha!". H2 "Creative strength through diversity". H1 dan "Available Positions" ada di struktur sejak load tapi awalnya hampir tak terlihat — abu-abu sangat pucat di atas putih selama fade-in — dan terlihat penuh beberapa detik kemudian saat re-observasi. Paragraf intro singkat mengundang lamaran dan lamaran freelance via link "here."; tiga posisi: "Director" (Hybrid Toronto, Canada or Remote), "Sr. Artist", "Art Director". Tanpa video/iframe; satu gambar decoded adalah logo footer "Certified Social Enterprise".

## 10. FOOTER
- Homepage, contact, careers: "Toronto" — "21 Example St, Toronto, Ontario, M0M 0A0, Canada", telepon "555.010.1873"; "São Paulo" — "Rua Exemplo 100, São Paulo, SP, 00000-000, Brazil", dengan nomor telepon Toronto yang sama ditampilkan untuk São Paulo; newsletter "Sign up to our newsletter" + teks konfirmasi "Thank you for subscribing!"; "© 2026 Northbound 266"; "Northbound 266 is a Forever Company"; gambar "Certified Social Enterprise"; link "Vimeo", "LinkedIn", "Instagram", "Behance".

## 11. ALUR PENGGUNA
- Tidak ada halaman 404 di titik mana pun. /pricing, /about, /blog redirect ke homepage tanpa pesan 404. /contact dan /careers resolve dengan trailing slash.

## 12. YANG BELUM PASTI
- 2 &lt;video&gt; di HTML mentah vs 0 di observasi browser — dicatat di sini, TIDAK dibangun sebagai video, menunggu verifikasi Moy.
- 18 &lt;img&gt; di HTML mentah; 12 iframe cocok dengan browser; 0 USD.
- 17 tile work tersisa tidak dinamai satu per satu di laporan — dibangun sebagai tile tanpa nama + panel catatan; posisi 12 panel iframe di grid tidak tercatat.
- H1 counts: 1/1/1/1/0/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
