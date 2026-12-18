# SPESIFIKASI REPLIKA — Halcyon Co 68 (#861, SiteInspire, batch 173)

## 1. IDENTITAS
- Situs: Halcyon Co 68 — https://halcyonco68.example (redirect ke https://halcyonco68.example)
- Nomor: #861 (fase 2 SiteInspire)
- Folder: `siteinspire/wieden-kennedy/`
- Judul tab homepage: "An independent creative network | Halcyon Co 68"

## 2. RINGKASAN
Halcyon Co 68 adalah independent creative network — homepage dengan H1 link logo kosong (tanpa teks terlihat), 9 work tile, H2 "Offices" + 10 kota kantor, footer black band dengan animasi typing, privacy notice bawah. /pricing, /blog, /careers semuanya 404 template sama; /about H1 link logo kosong; /contact H1 "Now we’re talking". TANPA harga di halaman mana pun. TANPA cookie banner (hanya privacy notice). 8 video homepage semuanya "Unable to play media".

## 3. STRUKTUR NAVIGASI
- Header: logo "Halcyon Co 68" (link, H1 kosong tanpa teks); label navigasi tidak tercatat di laporan — navigasi replika (Home, About, Contact) + panel catatan.
- Footer: "© Halcyon Co 68 2026", "Legal Stuff", Instagram; typing band hitam di atas footer; privacy notice "You can see our updated Privacy Policy here." + tombol "X" (tidak didismiss).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #fff, #000, #6c757d, #adb5bd, #dee2e6, #212529.
- Font (terminal): Univers LT Std (body), SFMono-Regular, Menlo, Monaco, Consolas, monospace.
- Ukuran teks (terminal): font-size tersering 1rem, 18px, 32px, 24px, 20px, 68px; radius 50% (4 aturan), .25rem (3); breakpoint max-width 991.98px (74), 575.98px (44), min-width 992px (29), 1168px (21), 1400px (16); prefers-reduced-motion: tidak ada (0 aturan).
- Durasi/easing (terminal): video-react bezel fadeout .5s linear; spinner spin 1.1s cubic-bezier(.6,.2,0,.8) infinite; transisi tersering .75s (10 aturan), .25s (5), .15s (4); easing tersering cubic-bezier(.645,.045,.355,1) (26), cubic-bezier(.55,.055,.675,.19) (21), cubic-bezier(.215,.61,.355,1) (21); keyframes fade-in/out, fadeDown, fadeUp, fadeUpBig, swipe-in/out, slideFromLeft/Right, modal-in/out. Animasi typing JS-driven — durasi tidak ada di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Header (logo link H1 kosong + nav replika).
2. Hero video panel (Nike) — "Unable to play media".
3. Work: 9 tile (Nike, LEGO, McDonald's, Google, Nike, Absolut, Ford, Travel Oregon, DoorDash).
4. H2 "Offices" + 10 kota.
5. Typing band hitam.
6. Footer + privacy notice.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — link logo kosong, tanpa teks terlihat (class "brand", berisi SVG logo saja di HTML mentah).
- H2: "Offices" saja.
- Work tiles (H3): Nike — "The Story of the 2026 FIFA World Cup Kit"; LEGO — "Bricks in the Sky"; McDonald's — "The Big Mac is Back"; Google — "Google Pixel: The Interview"; Nike — "Winning Isn't for Everyone"; Absolut — "Absolut Warhol"; Ford — "The Next 100 Years"; Travel Oregon — "The Very Very Beautiful Road"; DoorDash — "Your Door to More".
- Footer offices (H3): Portland, Amsterdam, New York, Tokyo, London, Shanghai, Toronto, São Paulo, Mexico, Sydney.
- Testimonials: tidak ada di halaman mana pun.
- Loading/blank: load pertama tampil sebagai halaman putih kosong seluruhnya, padahal konten halaman ada. Tile McDonald's pertama tampil sebagai persegi hitam, lalu termuat di scroll berikutnya. Di setiap capture browser melaporkan 0 HTML images decoded, 0 pending, 0 unavailable. Footer black band di satu capture hanya menunjukkan kursor "|" — teks sedang transisi.
- Animasi/gerakan: animasi typing di black footer band mengulang frasa, terlihat sebagai "Don't act big |", "Walk in stupid!", "No sharp stuff!" dan "|" saja di antara frasa. Work tiles termuat progresif saat halaman di-scroll. Tidak ada gerakan lain yang teramati.
- Reload: setelah satu reload homepage kembali ke atas dengan URL dan title sama; hero lalu menunjukkan still image kerumunan di Times Square. Privacy notice tetap ada.
- Cookie banner: tidak ada dedicated cookie consent banner, accept/reject control, atau teks cookie di halaman mana pun. Privacy notice bawah ada di setiap halaman, tidak didismiss: "You can see our updated Privacy Policy here." + tombol "X".
- Video/iframe: 8 elemen &lt;video&gt; di halaman, termasuk hero Nike video. Di browser view setiap video dilaporkan "Unable to play media" / disabled; hanya still frame yang terlihat, tanpa playback dan tanpa iframe.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Typing animation footer band | tidak tercatat (JS-driven, durasi tidak ada di CSS) | tidak tercatat | terverifikasi |
| 2 | First load blank white | halaman putih kosong saat load pertama (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | McDonald's tile black then loaded | tile tampil persegi hitam lalu termuat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Work tiles load progressively on scroll | tile termuat progresif saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | video-react bezel fadeout | .5s (terukur di CSS) | linear | terverifikasi |
| 6 | video-react spinner spin | 1.1s (terukur di CSS) | cubic-bezier(.6,.2,0,.8) infinite | terverifikasi |
| 7 | Keyframes fadeUp / fadeUpBig | keyframes ada di CSS, durasi pasangan tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Transisi all (tersering) | .75s (terukur di CSS) | cubic-bezier(.55,.055,.675,.19) | terverifikasi |
| 9 | Transisi clip-path | .25s (terukur di CSS) | cubic-bezier(.455,.03,.515,.955) | terverifikasi |
| 10 | Transisi color | .25s (terukur di CSS) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Typing band: replika script mengganti frasa tiap 2,5 detik — nilai script replika, BUKAN nilai terukur situs (durasi typing situs tidak ada di CSS).
- Semua video sebagai panel berlabel (bukan &lt;video&gt;); semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;).
- Privacy notice: tombol "X" menutup notice di replika (di situs live tidak didismiss saat observasi).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "404 - Page not found | Halcyon Co 68". H1 "The page you're looking for does not exist. But don't worry, you still do." H2: tidak ada di atas. TANPA harga (halaman pricing tidak ada). TANPA video/iframe. Area putih besar, sekitar setengah viewport, di atas H1.
- /about — redirect ke https://halcyonco68.example Title "About WK | Halcyon Co 68". H1: link logo kosong (tanpa teks terlihat). H3 atas: paragraf intro panjang, dirangkum — independent creative network didirikan 1982 di Portland, Oregon, kini berkantor di seluruh dunia, kerja yang digambarkan sebagai walking in stupid, failing harder dan ide terkait. H2 "Offices" terlihat di bawah top view. TANPA harga, video/iframe di atas. Hero hitam besar dengan teks putih di tengah — tampak disengaja, bukan loading failure.
- /blog — 404, tanpa redirect. Title "404 - Page not found | Halcyon Co 68". H1 sama seperti /pricing. TANPA harga, video/iframe. Area putih besar di atas H1, seperti 404 lainnya.
- /contact — redirect ke https://halcyonco68.example Title "Now we’re talking | Halcyon Co 68". H1 "Now we’re talking". Intro dirangkum: undangan menghubungi soal proyek, new business, press, atau enquiry lain, dengan detail kontak kantor di bawah. H2 "Job Opportunities" (di halaman, di bawah top view). TANPA harga, video/iframe di atas. Area putih besar di atas H1; teks intro tampil abu-abu sangat pucat di atas putih, kontras rendah di screenshot.
- /careers — 404, tanpa redirect. Title "404 - Page not found | Halcyon Co 68". H1 sama seperti /pricing. TANPA harga, video/iframe. Capture pertama halaman 404 ini seluruhnya putih kosong, padahal kontennya ada di halaman; saat dibaca ulang beberapa detik kemudian tampil sama seperti 404 /pricing dan /blog, dengan H1 dan privacy notice terlihat.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live; /about dan /contact redirect ke versi www trailing-slash; /pricing, /blog, /careers 404 tanpa redirect.

## 12. YANG BELUM PASTI
- Judul work tile dan frasa typing TIDAK ada di HTML mentah (JS-rendered, Gatsby) — build mengikuti observasi browser.
- H1 mentah: `<h1 class="brand ">` berisi link logo SVG saja, tanpa teks — cocok dengan observasi browser.
- Detail kontak per kantor di /contact tidak tercatat di laporan — tidak dibangun (hanya daftar kota kantor).
- 10 &lt;video&gt; di HTML mentah; 0 &lt;img&gt;; 1 iframe; 0 "USD".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
