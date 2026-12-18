# Prompt Final — Cinder Works 80 (cinderworks80.example)

Replika 1:1 situs Cinder Works 80 (https://cinderworks80.example → https://cinderworks80.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke cinderworks80.example. Tab title: "Cinder Works 80".
- Announcement: "The Sale: 20% off, or 30% off 3+".
- H1: "Small Batch. Big Sale." — structure-only di screenshot atas (panel hero kiri lime-green tampak kosong; foto hero kanan terlihat).
- H2: "The Sale: 20% off, or 30% off 3+"; "Serving Friends"; "What's New"; "Meet the Makers"; "Discover Cinder Works 80"; "The Latest From Instagram"; "Follow us @cinderworks80" (structure-only / visually hidden); "Keep In Touch"; "Language" (structure-only / visually hidden); "Mmm, Cookies" (heading banner cookie).
- H3: "Serving Friends — It's Time to Dine"; "Hobknob Bottle Stopper" (dua kali, dua varian); "Wavy Serving Friends"; "Stacking Vessel"; "Dine Serving Spoon — Wood"; "Dine Serving Fork — Wood"; "Dine Serving Bowl — Terracotta"; "Dine Serving Platter — Terracotta"; "Dine Serving Spoon — Terracotta"; "Dine Serving Fork — Terracotta"; Jotblock "A5 Sketchbook —", "Large Sketchbook —", "Small Sketchbook —", "Pocket Sketchbook —", "Large Notepad —", "Small Notepad —", "Pocket Notepad —", "Large Sticky Notes —", "Small Sticky Notes —", "Pocket Sticky Notes —"; maker "Daniel Michalik", "Daniel Rozin", "Chen Chen & Kai Williams", "Harry Allen", "Karl Zahn", "Fort Standard".
- Copy pendek: "Sign up for our emails—we might say hi from time to time."; "Gifts"; "Bestsellers"; "New"; "Sale"; "20% OFF"; "Holiday Entertaining"; "Small Batch" / "Big Sale." (overlay script di gambar hadiah); "What can we help you with? We will be happy to help. We're available by chat and email 9 AM-5 PM ET Monday to Friday."
- Produk The Sale: "Serving Friends — It's Time to Dine" $36; "Hobknob Bottle Stopper" $18 (ditampilkan dengan $24); "Wavy Serving Friends" $30; "Stacking Vessel" $28.
- Produk Serving Friends: "Dine Serving Spoon — Wood" $20; "Dine Serving Fork — Wood" $20; "Dine Serving Bowl — Terracotta" $28; "Dine Serving Platter — Terracotta" $38; "Dine Serving Spoon — Terracotta" $18; "Dine Serving Fork — Terracotta" $18.
- Produk What's New (Jotblock): A5 Sketchbook $28; Large Sketchbook $32; Small Sketchbook $18; Pocket Sketchbook $12; Large Notepad $16; Small Notepad $12; Pocket Notepad $8; Large Sticky Notes $12; Small Sticky Notes $10; Pocket Sticky Notes $8.
- Meet the Makers: nama saja, tanpa harga. Intro Meet the Makers / Discover Cinder Works 80 DIRINGKAS.
- Pill mengambang "20% off, or 30% off 3+" menutupi baris gambar Instagram di satu tampilan.
- Cookie banner (biru, fixed di bawah): H2 "Mmm, Cookies"; teks persis seperti di spesifikasi; tombol "SOUNDS GOOD" dan "Close" (× di kanan atas banner). Banner menutupi sekitar seperlima bawah viewport saat load pertama dan scroll; tidak menghalangi scroll; setelah reload banner tidak lagi terlihat dan footer terlihat penuh.
- Footer: FAQ, Contact Us, About Us, Our Designers, Press, Blog, Terms of Service, Shipping Policy, Return Policy, "EU Right of Withdrawl" [sic], Privacy Policy, Instagram, TikTok; "© 2026, Cinder Works 80 Retail."; "Ecommerce Software by Shopify"; pemilih bahasa "English".
- Tidak ada alamat email, alamat jalan, atau nomor telepon di footer. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: template 404 yang SAMA. H1 "404 Page Not Found"; H2 "Keep In Touch", "Language", "Mmm, Cookies"; copy "The page you requested does not exist."; "CONTINUE SHOPPING"; footer yang sama dengan homepage. Banner cookie ada di daftar isi halaman tetapi tidak terlihat di screenshot.
- /contact: halaman error polos, berbeda dari empat lainnya: tanpa header, navigasi, footer, banner cookie, atau gambar. TANPA H1/H2; H3 "What happened?", H3 "What can I do?"; "Something went wrong."; "404 Not Found"; "Return to the previous page."
- Tidak ada konten pricing/about/blog/contact/careers yang sesungguhnya di URL mana pun.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b192-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks80.example — dicek terminal 28 Nov 2026, homepage 211.958 byte, CSS 4 file, total 72.719 karakter.
- Jumlah mentah: 0 `<video>`, 22 `<img>`, 4 `<h1>` (kosong/terkait keranjang), 0 `<iframe>`. Literal "USD" 6× hanya di konfigurasi JSON.
- Font: Graphik Web, MinionPro, swiss_721bold.
- Durasi & easing: splide-loading 1 detik linear infinite; keyframes bounce/ping/pulse/spin ada di CSS tanpa durasi yang dipasangkan; transition tersering opacity/transform 333ms cubic-bezier(.4,0,.22,1); color 0,12 detik ease-in-out; easing tersering ease (8×) lalu cubic-bezier(.4,0,.2,1) (6×).
- Layout & mobile: breakpoint min-width 640px / 768px / 1024px / 1280px; prefers-reduced-motion: reduce ada.
- §8A di bawah memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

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
