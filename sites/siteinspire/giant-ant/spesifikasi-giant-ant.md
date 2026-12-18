# SPESIFIKASI REPLIKA — Kestrel Works 377 (#866, SiteInspire, batch 174)

## 1. IDENTITAS
- Situs: Kestrel Works 377 — https://kestrelworks377.example (redirect ke https://kestrelworks377.example)
- Nomor: #866 (fase 2 SiteInspire)
- Folder: `siteinspire/giant-ant/`
- Judul tab homepage: "Kestrel Works 377"

## 2. RINGKASAN
Kestrel Works 377 adalah studio animasi Vancouver — homepage dengan H1 panjang, 5 panel proyek besar, section "Who we are", favourites, testimonials (4 nama) dan studio history, TAPI homepage tidak stabil antar load (varian B muncul saat re-opening dengan daftar proyek berbeda dan tanpa section-section itu). /pricing dan /blog 404 tanpa H1/H2; /about H1 "Hello, we’re Kestrel Works 377."; /contact redirect ke /about; /careers 2 H1 tanpa judul lowongan terlihat. TANPA harga, TANPA cookie banner, TANPA video/iframe di halaman mana pun.

## 3. STRUKTUR NAVIGASI
- Header: roundel "GA" + "Work", "Play", "About", "Careers" + ikon Instagram.
- Footer: "New Business:", hello@kestrelworks377.example, 961 E Hastings Street, Vancouver, BC, Canada, V6A 0H1, "Map it", "Kestrel Works 377 is in Residence", "© 2026 Kestrel Works 377".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS Squarespace): platform CSS — warna dominan di font-size/radius; panel datar di observasi: dark grey, muted green, green.
- Font (terminal): "DM Sans", "Poppins", Clarkson / "Helvetica Neue", Helvetica, Arial.
- Ukuran teks (terminal): font-size tersering 12px (30), 1rem (27), 14px (25), 16px (16); radius 50% (39), 100% (18), 300px (13), .4rem (11); breakpoint max-width 767px (162+83+50), min-width 768px (162+41+41), max-width 575px (31); prefers-reduced-motion: 13 aturan.
- Durasi/easing (terminal): image-fade-in 600ms cubic-bezier(.4,0,.2,1) forwards; gallery-image-enter/exit .5s ease-in-out both; transisi tersering opacity/transform 800ms cubic-bezier(.4,0,.2,1) (32 aturan), transform .6s cubic-bezier(.19,1,.22,1) (15), opacity 1s ease + transform 1s ease (11), opacity .2s ease-in (11); easing tersering cubic-bezier(.4,0,.2,1) (119), ease (104), ease-in-out (56); cart-loader-spin 1s linear infinite; custom.css: image-card-wrapper transition-duration .5s.
- H1 mentah: `<h1 style="white-space:pre-wrap;">Kestrel Works 377 is a creative studio. Art, design, animation &amp; ideas.</h1>` — BERBEDA dari H1 observasi browser; build mengikuti observasi browser. Ukuran H1 tidak tercatat (Squarespace fluid calc, nilai variabel tidak ada di HTML mentah).

## 5. URUTAN SECTION HOMEPAGE (VARIAN A)
1. Header (roundel GA + nav).
2. Hero H1.
3. Work: 5 panel proyek (Optimizely, Duolingo, Koho, Microsoft Copilot, Rover H3) + H2 "Butt sniffs and slobbery kisses."
4. H2 "Who we are." + H2 "A team of artists, animators, directors and designers telling stories that connect people with brands."
5. H2 "Some of our favorite things."
6. H2 "What people are saying." + 4 nama testimoni.
7. H2 "In 2006, two best friends came together to build a small studio with big ambitions."
8. H2 "Let’s make something great."
9. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Kestrel Works 377 is a creative studio telling stories that make people feel something. Check out our work."
- H2 (varian A, urut): "Optimizely"; "Duolingo"; "Koho"; "Microsoft Copilot"; "Butt sniffs and slobbery kisses."; "Who we are."; "A team of artists, animators, directors and designers telling stories that connect people with brands."; "Some of our favorite things."; "What people are saying."; "In 2006, two best friends came together to build a small studio with big ambitions."; "Let’s make something great."
- "Rover" adalah H3 (bukan H2), begitu juga sub-line proyek seperti "A new look for a new era."
- Panel proyek: 5 panel besar; panel Koho menunjukkan photographic card image; panel lain tampil sebagai blok warna datar dengan teks judul di tengah — "OpenTable" dark grey, "Duolingo" muted green, "Microsoft Copilot" dark grey, "Rover" green. Image check melaporkan 0 unavailable images, jadi ini dicatat sebagai panel berpenampilan datar, bukan confirmed failure.
- Testimonials: 4 nama — Bobby, Kate, Rachael, Chris. Prose dirangkum, tidak dikutip: semuanya memuji talenta dan partnership Kestrel Works 377, satu menyebut Kestrel Works 377 sebagai favourite partner, satu lagi memuji kerja yang dilakukan bersama. Nama saja + panel "quote text not verified".
- Varian B (re-opening belakangan + reload): H1 sama, URL dan title sama, tapi daftar proyek berbeda dan TANPA H2 "Who we are", favourites, testimonials, atau studio history; footer langsung mengikuti panel Rover. H2 varian B: "Meet Mark Eting."; "OpenTable."; "Genshin Impact."; "Duolingo."; "Starface."; "The Last White Rhino."; "Tennessee Valley Federal Credit Union."; "Strengthen your wallet with Koho."; "Hey Copilot…"; "Butt sniffs and more for Rover."
- Reload: homepage kembali ke atas dengan URL, title, dan konten varian A yang sama, dan mengembalikan posisi scroll dekat footer.
- Cookie banner: tidak ada di halaman mana pun.
- Video/iframe: tidak ada elemen video atau iframe di konten halaman mana pun; tidak ada kontrol play; tidak ada yang terlihat memutar.
- Animasi/gerakan: tidak ada gerakan yang teramati di still screenshot, selain konten yang terungkap saat scrolling. Ini tidak membuktikan tidak ada animasi halus.
- Image check: 0 pending dan 0 unavailable di setiap langkah: homepage 2–3 decoded, /pricing dan /blog 2 decoded, /about dan /careers 1 decoded.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Homepage berubah varian antar load | tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Panel proyek blok warna datar | tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot, selain konten terungkap saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | image-fade-in | 600ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) forwards | terverifikasi |
| 5 | Gallery image enter/exit | .5s (terukur di CSS) | ease-in-out both | terverifikasi |
| 6 | Transisi opacity/transform tersering | 800ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 7 | Transisi transform | .6s (terukur di CSS) | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 8 | Transisi opacity 1s ease | 1s (terukur di CSS) | ease | terverifikasi |
| 9 | Cart loader spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 10 | Image-card-wrapper (custom.css) | transition-duration .5s (terukur di custom.css) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;); tidak ada video/iframe.
- Tidak ada interaksi yang tercatat di laporan — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Kestrel Works 377". TANPA H1, TANPA H2. Teks "We couldn't find the page you were looking for." + ringkasan (halaman tidak ditemukan, entah karena error alamat atau link berubah). TANPA harga, cookie banner, video/iframe.
- /about — tanpa redirect. Title "About — Kestrel Works 377". H1 "Hello, we’re Kestrel Works 377." H2 "Kestrel Works 377 is -" — ada di struktur halaman, tapi tidak pernah terlihat di top view; hanya H1, paragraf intro (studio animasi dan desain Vancouver, dirangkum) dan awal section tim yang terlihat di atas. Kontak di struktur: hello@kestrelworks377.example, hello@kestrelworks377.example, hello@kestrelworks377.example + alamat Vancouver di footer. TANPA harga, cookie banner, video/iframe di atas.
- /blog — 404, tanpa redirect. Title "Kestrel Works 377". Template dan wording sama seperti /pricing. TANPA H1, TANPA H2, TANPA harga, cookie banner, video/iframe.
- /contact — redirect ke https://kestrelworks377.example (title "About — Kestrel Works 377"). Tidak ada halaman kontak terpisah; H1 dan H2 adalah milik /about. Kontak lewat email dan alamat di /about dan footer. Tidak ada form kontak terpisah yang terlihat di atas landing page.
- /careers — tanpa redirect. Title "Careers — Kestrel Works 377". H1 "Work with us." dan "Don't see a role that fits?" H2: tidak ada. Teks dirangkum: daftar lowongan di bawah, diminta cek kembali kalau tidak ada yang cocok, studio tidak bisa membalas setiap lamaran satu per satu; undangan perkenalan spekulatif lewat form; lamaran memakai link ke posting spesifik di atas atau form kontak, bukan email langsung. TIDAK ada judul atau entri lowongan yang terlihat di top view maupun konten halaman; gap kosong besar antara intro lowongan dan "Don't see a role that fits?" tempat daftar seharusnya berada. Link "Get In Touch" ada di struktur. TANPA harga, cookie banner, video/iframe.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live (2 varian); /about live; /contact redirect ke /about; /pricing dan /blog 404; /careers live tanpa lowongan terlihat.

## 12. YANG BELUM PASTI
- H1 mentah BERBEDA dari H1 observasi browser ("Kestrel Works 377 is a creative studio. Art, design, animation &amp; ideas.") — build mengikuti observasi browser; varian mentah menunggu verifikasi Moy.
- H2 mentah = daftar varian B (Meet Mark Eting., OpenTable., Genshin Impact., dst.) — snapshot curl menangkap varian B; build mengikuti varian A observasi browser + panel catatan varian B.
- 3 "USD" di HTML mentah HANYA di JSON config commerce Squarespace (currenciesSupported, defaultCurrency "USD") — bukan copy terlihat, tidak dibangun.
- 13 &lt;img&gt; di HTML mentah; 0 &lt;video&gt;; 0 iframe; 0 "USD" di copy terlihat.
- CSS yang didownload: site.css (1.287.340 byte), static.css (489.094 byte), custom.css (990 byte) + 47 blok &lt;style&gt; inline (28.999 karakter). 4 file CSS komponen Squarespace tidak didownload (file library platform).
- H1 counts: 1/0/1/0/1/2 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
