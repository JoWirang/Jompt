# Spesifikasi — Cinder Works 80 (cinderworks80.example)

- Situs: https://cinderworks80.example → https://cinderworks80.example
- Batch: 192 (#959)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: OK — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "Small Batch. Big Sale."
- pricing.html: 1 — "404 Page Not Found"
- about.html: 1 — "404 Page Not Found"
- blog.html: 1 — "404 Page Not Found"
- contact.html: 0 — halaman error polos; heading hanya H3 ("What happened?", "What can I do?")
- careers.html: 1 — "404 Page Not Found"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: 0 pending dan 0 tidak tersedia di setiap screenshot; jumlah decoded bervariasi karena lazy loading (1, lalu 6, 6, 3, 3, 2, 1, 5, 6, 6).
- /pricing, /about, /blog, /careers: 2 decoded, 0 pending, 0 tidak tersedia.
- /contact: 0 gambar.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://cinderworks80.example — dicek terminal 28 Nov 2026, homepage 211.958 byte, CSS 4 file (theme.min.css 64.129, font.css 1.406, custom.scss.css 3.569, attribute-pill.css 3.611), total 72.719 karakter.
- Jumlah mentah: 0 `<video>`, 22 `<img>`, 4 `<h1>` (kosong/terkait keranjang — BUKAN H1 browser "Small Batch. Big Sale."; build mengikuti browser), 0 `<iframe>`.
- Literal "USD" 6× HANYA di konfigurasi JSON (paymentSettings / currencyCode), bukan teks terlihat.
- Font: **Graphik Web** (body/heading), **MinionPro**, **swiss_721bold**.
- Durasi & easing (terukur di CSS): splide-loading 1 detik linear infinite; keyframes bounce / ping / pulse / spin ADA di CSS tetapi tanpa durasi yang dipasangkan di animation shorthand (nilai Tailwind default, tidak terukur di CSS situs); transition tersering opacity/transform 333ms cubic-bezier(.4,0,.22,1); color 0,12 detik ease-in-out; easing tersering ease (8×) lalu cubic-bezier(.4,0,.2,1) (6×).
- Layout & mobile: breakpoint min-width 640px / 768px / 1024px / 1280px; prefers-reduced-motion: reduce ada.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Redirect: cinderworks80.example → cinderworks80.example. Tab title: "Cinder Works 80".
- Announcement: "The Sale: 20% off, or 30% off 3+".
- H1: "Small Batch. Big Sale." — structure-only di screenshot atas (panel hero kiri lime-green tampak kosong, tanpa teks heading terlihat; foto hero kanan — Hobknob bottle stoppers — terlihat).
- H2: "The Sale: 20% off, or 30% off 3+"; "Serving Friends"; "What's New"; "Meet the Makers"; "Discover Cinder Works 80"; "The Latest From Instagram"; "Follow us @cinderworks80" (structure-only / visually hidden); "Keep In Touch"; "Language" (structure-only / visually hidden); "Mmm, Cookies" (heading banner cookie).
- H3: "Serving Friends — It's Time to Dine"; "Hobknob Bottle Stopper" (dua kali, dua varian); "Wavy Serving Friends"; "Stacking Vessel"; "Dine Serving Spoon — Wood"; "Dine Serving Fork — Wood"; "Dine Serving Bowl — Terracotta"; "Dine Serving Platter — Terracotta"; "Dine Serving Spoon — Terracotta"; "Dine Serving Fork — Terracotta"; Jotblock "A5 Sketchbook —", "Large Sketchbook —", "Small Sketchbook —", "Pocket Sketchbook —", "Large Notepad —", "Small Notepad —", "Pocket Notepad —", "Large Sticky Notes —", "Small Sticky Notes —", "Pocket Sticky Notes —"; maker "Daniel Michalik", "Daniel Rozin", "Chen Chen & Kai Williams", "Harry Allen", "Karl Zahn", "Fort Standard".
- Copy pendek: "Sign up for our emails—we might say hi from time to time."; "Gifts"; "Bestsellers"; "New"; "Sale"; "20% OFF"; "Holiday Entertaining"; "Small Batch" / "Big Sale." (overlay script di gambar hadiah); "What can we help you with? We will be happy to help. We're available by chat and email 9 AM-5 PM ET Monday to Friday."
- Produk The Sale: "Serving Friends — It's Time to Dine" $36; "Hobknob Bottle Stopper" $18 (ditampilkan dengan $24); "Wavy Serving Friends" $30; "Stacking Vessel" $28.
- Produk Serving Friends: "Dine Serving Spoon — Wood" $20; "Dine Serving Fork — Wood" $20; "Dine Serving Bowl — Terracotta" $28; "Dine Serving Platter — Terracotta" $38; "Dine Serving Spoon — Terracotta" $18; "Dine Serving Fork — Terracotta" $18.
- Produk What's New (Jotblock): A5 Sketchbook $28; Large Sketchbook $32; Small Sketchbook $18; Pocket Sketchbook $12; Large Notepad $16; Small Notepad $12; Pocket Notepad $8; Large Sticky Notes $12; Small Sticky Notes $10; Pocket Sticky Notes $8.
- Meet the Makers: nama saja, tanpa harga. Intro Meet the Makers / Discover Cinder Works 80 DIRINGKAS.
- Pill mengambang "20% off, or 30% off 3+" terlihat menutupi baris gambar Instagram di satu tampilan.
- Cookie banner (biru, fixed di bawah): H2 "Mmm, Cookies"; teks persis: "We use cookies to improve your experience and analyze website traffic. By clicking the button below, you agree to our website's cookie use as described in our Privacy Policy."; tombol "SOUNDS GOOD" dan "Close" (× di kanan atas banner). Banner menutupi sekitar seperlima bawah viewport saat load pertama dan scroll; tidak menghalangi scroll, tetapi selama banner ada, link footer bawah dan baris copyright hanya bisa dibaca dari daftar isi halaman. Setelah reload, banner tidak lagi terlihat dan footer terlihat penuh.
- Footer: FAQ, Contact Us, About Us, Our Designers, Press, Blog, Terms of Service, Shipping Policy, Return Policy, "EU Right of Withdrawl" [sic — dipertahankan persis], Privacy Policy, Instagram, TikTok; "© 2026, Cinder Works 80 Retail."; "Ecommerce Software by Shopify"; pemilih bahasa "English".
- Tidak ada alamat email, alamat jalan, atau nomor telepon di footer. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA. H1 "404 Page Not Found"; H2 "Keep In Touch", "Language", "Mmm, Cookies"; copy "The page you requested does not exist."; "CONTINUE SHOPPING"; footer yang sama dengan homepage. Banner cookie ada di daftar isi halaman tetapi tidak terlihat di screenshot.
- /contact: halaman error polos, berbeda dari empat lainnya: tanpa header, navigasi, footer, banner cookie, atau gambar. TANPA H1/H2; H3 "What happened?", H3 "What can I do?"; "Something went wrong."; "404 Not Found"; "Return to the previous page."
- Tidak ada konten pricing/about/blog/contact/careers yang sesungguhnya di URL mana pun.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (22 `<img>` di HTML mentah) | 22 `<img>` di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | H1 (4 `<h1>` di HTML mentah) | 4 `<h1>` di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 `<iframe>` di HTML mentah) | 0 `<iframe>` di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | Banner cookie "Mmm, Cookies" fixed di bawah | banner cookie fixed di bawah, menutupi seperlima bawah viewport (teramati) | tidak tercatat | Terverifikasi |
| 6 | Panel hero kiri kosong saat load pertama (H1 tidak terlihat) | panel hero kiri kosong saat load pertama (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi splide-loading (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Keyframes bounce/ping/pulse/spin di CSS tanpa durasi | ada @cinderworks80 di CSS, durasi tidak tercatat di animation (terukur di CSS) | tidak tercatat | Terverifikasi |
| 9 | Transition tersering (CSS) | 333ms (terukur di CSS, tersering) | cubic-bezier(.4,0,.22,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7/20.

## §12 Catatan lain
- Literal "USD" di situs: 6× HANYA di konfigurasi JSON (currencyCode), bukan teks terlihat — tidak dibangun di mana pun.
- Raw-vs-browser (menunggu Moy): 0 `<video>` mentah vs 0 browser; 22 `<img>` mentah vs 0 pending di semua screenshot browser; 4 `<h1>` mentah (kosong/terkait keranjang) vs 1 H1 browser ("Small Batch. Big Sale."); 0 `<iframe>` mentah vs 0 browser.
- H1 "Small Batch. Big Sale." structure-only di screenshot atas (panel hero kiri kosong) — dibangun sebagai H1 + panel catatan.
- H2 "Follow us @cinderworks80" dan "Language" structure-only / visually hidden — dibangun + panel catatan.
- Typo footer "EU Right of Withdrawl" [sic] dipertahankan persis seperti di situs.
- Banner cookie hilang setelah reload — footer terlihat penuh setelahnya.
