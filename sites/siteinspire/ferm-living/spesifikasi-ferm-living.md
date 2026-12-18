# Spesifikasi — Vespera 730 (vespera730.example)

- Situs: https://vespera730.example (tanpa redirect)
- Batch: 193 (#962)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 0 — homepage TANPA H1 (heading teratas: H2 banner cookie + H2 "#livingwithvespera")
- pricing.html: 1 — "Life’s not perfect..."
- about.html: 1 — "Life’s not perfect..."
- blog.html: 1 — "Life’s not perfect..."
- contact.html: 0 — halaman error polos; heading hanya H3 ("What happened?", "What can I do?")
- careers.html: 1 — "Life’s not perfect..."

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: saat load pertama 1 gambar decoded + 5 pending di bawah hero; saat scroll 3 gambar berulang pending dan tile produknya tampak persegi kosong krem/abu-abu (terutama sekitar Vala Beanbag / Bubbles Candle Holder); baris Kitchen Essentials juga menunjukkan persegi gambar produk abu-abu kosong di satu tampilan; carousel "#livingwithvespera" menunjukkan strip abu-abu kosong dengan 6 gambar pending. Setelah reload, tampilan yang dipulihkan menunjukkan 7 decoded, 0 pending. Tidak ada gambar yang dilaporkan tidak tersedia (0 di setiap cek).
- /pricing: 0 gambar decoded di cek atas. /about, /blog, /careers: 1 gambar decoded di cek atas. /contact: 0 gambar.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://vespera730.example — dicek terminal 28 Nov 2026, homepage 522.964 byte, CSS 3 file (app.css 188.670, fonts.css 1.578, accelerated-checkout-backwards-compat.css 13.812), total 204.060 karakter.
- Jumlah mentah: 0 `<video>`, 122 `<img>`, 0 `<h1>`, 0 `<iframe>`.
- Literal "USD" 3× di HTML mentah: "English / US dollar" (pilihan, 2×) dan "United States / US dollar" (tautan, 1×) — di build ditulis deskriptif "US dollar"; lihat §12.
- Font: a display serif (generic fallbacks sans-serif / serif).
- Durasi & easing (terukur di CSS): fade-down 0,2 detik ease-out forwards; fade-out 0,5 detik ease-in-out forwards; fade-up 0,2 detik ease-out forwards; fadeIn 0,1 detik ease-in-out (delay 0,1 detik) dan 0,3 detik ease-in-out (delay 0,1 detik) / ease-out; fadeOut 0,2 detik ease-out forwards; pulse 2 detik cubic-bezier(.4,0,.6,1) infinite; slide-left / slide-right 0,3 detik ease-out forwards; slideIn 0,5 detik ease-in-out (delay 0,25 detik); slideInFade 0,3 detik ease-out forwards; slideOut 0,35 detik ease-in-out; slideOutFade 0,2 detik ease-out forwards; spin 1 detik linear infinite; platform-dash 1,4 detik ease-in-out infinite; platform-rotator 1,4 detik linear infinite; duration classes 150 / 200 / 300 ms; transition-duration tersering 0,3 detik (12×), lalu 0,15 detik (9×) dan 0,2 detik (6×); easing tersering cubic-bezier(.4,0,.2,1) (25×), lalu ease-in-out (17×).
- Layout & mobile: breakpoint min-width 768px / 1024px / 992px / 1440px / 600px / 1920px; prefers-reduced-motion ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Tab title: "Vespera 730 | Danish design | Vespera 730".
- Announcement: "Due to busyness, you may expect longer delivery times" (ditampilkan "1/ 4" — pengumuman berputar, tetapi tidak ada perubahan antar pengumuman yang teramati; timing rotasi tidak dibangun).
- Hero: "Black Friday", "Up to 40% Off*", "Celebrate Black Friday with up to 40% off selected designs.", "Shop Black Friday".
- Judul bagian (teks biasa/tautan, BUKAN heading — dibangun sebagai teks biasa): "Black Friday - the classics" ("These are the pieces we reach for again and again."); "The Holiday Collection" ("Ornaments, candle holders, and everything for a home filled with wonder."); "Kitchen Essentials" ("Everyday essentials, made to be gathered around."); "Gift Guide" ("Gifts for hosts, homebodies and everyone in between."); "Rooms" ("Browse our world of rooms, from cosy nooks to sunlit kitchens.").
- H2: "This website uses cookies" (heading banner cookie), "#livingwithvespera" ("Follow us and share your home with #livingwithvespera"). H3: "Are you in the right place?" (heading panel country-selector). Tidak ada heading kosong/structure-only.
- Produk Black Friday (harga jual, harga lama, hemat) — 14 produk: Vala Beanbag - Natural EUR 599 / EUR 749 / Save 20%; Ribbon Glass - Mist Green / Smoked Grey / Clear EUR 34.95 / EUR 49.95 / Save 30%; Bubbles Candle Holder - Amber EUR 27.96 / EUR 34.95 / Save 20%; Hanging Ornament - Small Ribbon - Brass / Small Star - Brass EUR 10.96 / EUR 13.95 / Save 21%; Bova Bowl - Ø15 - Off-White EUR 13.96 / EUR 17.95 / Save 22%; Bova Pitcher - Off-White EUR 30.36 / EUR 38.95 / Save 22%; Bova Plate - Ø24 - Off-White EUR 13.96 / EUR 17.95 / Save 22%; Bova Cup - Ø8.5 - Off-White EUR 11.16 / EUR 13.95 / Save 20%; Ribbed Glass Candle Holder - Large - Smoked Grey EUR 41.96 / EUR 52.95 / Save 21%; Desert Chair - Bouclé - Natural EUR 2,699 / EUR 3,395 / Save 20%; Owl Wall Hook - Natural EUR 43.96 / EUR 54.95 / Save 20%.
- Lainnya: "Free EU delivery on orders over EUR 150"; penawaran newsletter "Sign up and take 10% off" / "10% off your first order" (nilai free styling-session terpotong di daftar isi, jadi tidak dikutip).
- Cookie banner: H2 "This website uses cookies"; body persis seperti di build; "Show details >"; "Consent manager by Example"; tombol "Allow all cookies", "Customize >", "Use necessary cookies only", Close "X". Banner bertahan di strip bawah.
- Panel country-selector: H3 "Are you in the right place?"; "You are currently visiting vespera730.example"; "For delivery to United States, visit vespera730us.example"; tombol "Visit vespera730us.example" / "Stay on vespera730.example". Panel muncul saat scroll dan bertahan sampai bawah; meredupkan halaman dan menutupi bagian tengah setiap tampilan di bawah Holiday Collection; tidak pernah ditutup. Footer bawah (tautan footer, "Vespera 730 ApS CVR No. 00000000", logo pembayaran) dan beberapa nama/harga produk di tengah hanya bisa dibaca dari daftar isi halaman, bukan terlihat secara visual. Setelah reload, posisi scroll dipulihkan dekat "#livingwithvespera", panel country sudah hilang, banner cookie tetap ada.
- Footer: "Free shipping on EU orders above €150*", "Sign up and get 10% off of your first purchase", "We would love to help you", "Call us at +45 0000 0000"; "Vespera 730 ApS CVR No. 00000000"; pembayaran/pengiriman: Visa, Mastercard, MobilePay, PayPal, Klarna, GLS. Tidak ada alamat email dan alamat pos di footer.
- Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 bermerek yang SAMA. H1 "Life’s not perfect..." saja (tanpa H2/H3); copy "We're sorry, this page no longer exits. Try using our search bar to find what you are looking for." (typo "exits" dipertahankan persis); tautan ruangan: The Kids' Room, The Vespera 730 Room, The Kitchen, The Hallway, The Bedroom, The Office, The Dining Room, The Bathroom, The Green Space, Vespera 730 Classics, The Holiday Collection; area putih kosong besar di viewport atas dan gambar ruangan tidak terlihat. Tidak ada banner cookie di atas. Tautan footer dieja "Career", bukan "Careers".
- /contact: halaman error polos tanpa merek (tanpa header/footer/branding Vespera 730). TANPA H1/H2; H3 "What happened?", H3 "What can I do?"; "Something went wrong.", "404 Not Found", tautan "Return to the previous page.".

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (122 `<img>` di HTML mentah) | 122 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (0 `<h1>` di HTML mentah) | 0 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 `<iframe>` di HTML mentah) | 0 `<iframe>` di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Panel country-selector, halaman redup | panel country-selector muncul dan bertahan sampai bawah, halaman redup, tampilan tengah tertutup (teramati) | tidak tercatat | Terverifikasi |
| 6 | Gambar pending lalu decoded | 3 gambar pending berulang, lalu decoded setelah reload (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi fadeIn (CSS) | 0,1 detik / 0,3 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 8 | Animasi slideIn (CSS) | 0,5 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 0,3 detik (terukur di CSS, transition-duration tersering) | cubic-bezier(.4,0,.2,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9/20.

## §12 Catatan lain
- Literal "USD" di situs: "English / US dollar" (pilihan di pemilih bahasa/mata uang, 2× di HTML mentah) dan "United States / US dollar" (tautan, 1× di HTML mentah) — di build ditulis deskriptif "US dollar"; literal dicatat di sini.
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 browser; 122 `<img>` mentah vs 1 decoded + 5 pending saat load pertama di browser; 0 `<h1>` mentah vs 0 browser (cocok); 0 `<iframe>` mentah vs 0 browser. Teks banner cookie "This website uses cookies" 0× di HTML mentah (banner consent manager disuntik JS) — heading H2 di build mengikuti observasi browser. "Are you in the right place?" 1× di HTML mentah.
- Panel country-selector + banner cookie tidak pernah ditutup — footer bawah dan beberapa nama/harga produk tengah hanya dibaca dari daftar isi halaman (page listing), dicatat sebagai batasan observasi.
- Nilai free styling-session terpotong di daftar isi, jadi tidak dikutip di build.
