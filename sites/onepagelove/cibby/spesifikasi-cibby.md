# Spesifikasi — Harbor Craft 28 (batch 205, #1021)

Situs: https://harborcraft28.example — aplikasi iOS untuk mengoleksi game fisik, rak 3D interaktif, katalog game, Harbor Craft 28 Pro.
Sumber: laporan inspeksi visual batch 205 (`inspeksi-visual-batch205-2026-11-28.md`, bagian #1021).
Build mengikuti **Versi A** homepage (versi yang di-scroll penuh sampai footer). Varian B dicatat di §12.

## §1 Ringkasan
Homepage gelap (hitam/biru gelap) dengan aksen pink dan hijau. H1 "Your game collection, beautifully organised." Hero berisi rak 3D interaktif (iframe) yang kosong saat capture — hanya grid gelap. Statistik katalog terbaca "0" di semua slot. Tidak ada harga di mana pun. Semua sub-halaman (pricing, about, blog, contact, careers) adalah halaman 404 yang sama ("Nothing on this shelf.").

## §2 Struktur halaman
- `index.html` — homepage lengkap (Versi A).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama, H1 "Nothing on this shelf.", tombol "Back to Harbor Craft 28", footer Versi A.
- Header: logo "Harbor Craft 28", link "Guides &amp; support", tombol "Download on the App Store".
- Footer: H3 "Made with care in Scotland", "© 2026 Harbor Craft 28 Ltd. All rights reserved.", kolom Product / Learn / Legal, tombol "Download Harbor Craft 28", link "Games", "Support", "Privacy", "Terms", "Download the app", "Get started".

## §3 Homepage — hero
- H1: "Your game collection, beautifully organised."
- Sub: "Scan, import and collect your physical games in one place. Build a 3D shelf of every edition you own."
- Tombol: "Download on the App Store", "Browse the Catalogue". Teks "DRAG A BOX TO ROTATE".
- Panel iframe berlabel: rak 3D interaktif; tidak ada kotak game yang terlihat saat capture, hanya grid gelap.

## §4 Homepage — katalog dan organisasi
- H2: "A catalogue you can count on."
- Statistik (terbaca "0" di setiap slot, angka 0 putih bergaris miring): "0" games in the Catalogue, "0" supported platforms, "0" regions and languages, "0" community collectors.
- H2: "Your games, organised your way." Paragraf diringkas: lacak edisi, nilai, kondisi, dan progres setiap game yang dimiliki.
- H3: "Scan your box", "Not just physical games", "Your collection, always with you", "Know what your collection's worth".
- H2: "Browse every game in the Catalogue."
- H2: "Every platform. One home." — tile platform berupa persegi gelap kosong, masing-masing hanya menampilkan nama platform; nama platform tidak tercatat di laporan sehingga tidak dicantumkan.

## §5 Homepage — kolektor, Club, statistik, Pro
- H2: "Built for collectors, by collectors." Paragraf diringkas: tanpa akun, tanpa iklan, tanpa langganan, offline by design.
- H3: "Made by someone who collects too", "No accounts. No ads. No subscriptions.", "Offline by design", "Designed for your shelves".
- H2: "Harbor Craft 28 Club" + tombol "Browse the Club".
- H2: "Your games, your stats." H3: "At a glance", "Collection value", "Most valuable game", "Latest additions".
- H2: "Harbor Craft 28 Pro". Tier hanya nama: Monthly, Yearly, Lifetime. **Tidak ada angka harga di mana pun.** Tombol "Download Harbor Craft 28 Pro".
- H2: "Your games, your rules."
- H2: "Still deciding? Here's what collectors ask us." — 8 pertanyaan FAQ dibangun sebagai pertanyaan saja; jawaban tidak dibaca saat observasi dan ditandai "Answer not recorded".
- H2 penutup: "Your collection deserves a beautiful home." + tombol "Download on the App Store".

## §6 Sub-halaman (semua 404)
- H1: "Nothing on this shelf."
- Tombol: "Back to Harbor Craft 28".
- Footer Versi A (sama dengan homepage).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar #08090d / #111319; teks #f4f6fb; teks redup #9ca6b9 / #c3cad9; aksen pink #f26ba6; hijau #61c995.
- Font: "Instrument Serif" (Google Fonts) + "Turbeau" (custom) + system-ui fallback.
- H1: clamp(52px, 17vw, 77px).
- Breakpoint: max-width 1100px / 900px / 640px.
- prefers-reduced-motion: 2 aturan.

## §8 Animasi — ringkasan
Animasi rainbow pada tombol App Store (garis warna berputar), kartu fitur muncul saat scroll, ikon platform muncul, Club bernapas, FAQ mengembang. Tile drift katalog hanya keyframe tanpa deklarasi animation. Shelf 3D hero adalah iframe; durasinya tidak diukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | App Store button rainbow outline | 12 detik (rainbow-rim-rotate); 7,2 detik (rainbow-flare-travel); 8,8 detik (rainbow-glow-travel) | linear infinite | Terverifikasi |
| 2 | Store badge shine wipe | 820 ms | cubic-bezier(0.18, 0.72, 0.25, 1) | Terverifikasi |
| 3 | Feature card spawn | 560 ms | cubic-bezier(0.18, 0.82, 0.24, 1) | Terverifikasi |
| 4 | Platform icon arrive | 680 ms | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 5 | Club breathe | 7 detik | ease-in-out infinite | Terverifikasi |
| 6 | Rainbow glow breathe | 6,4 detik | ease-in-out infinite | Terverifikasi |
| 7 | FAQ expand (max-height) | 340 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Terverifikasi |
| 8 | Transisi default (tombol/link) | 180–200 ms | ease | Terverifikasi |
| 9 | Catalogue tile drift | tidak tercatat (keyframe catalogue-tile-drift ada di CSS, tetapi tidak ada deklarasi animation yang menggunakannya) | tidak tercatat | Terverifikasi |
| 10 | Hero 3D shelf (iframe) | tidak tercatat (durasi tidak diukur; iframe tidak dimainkan) | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing Versi A (panel video tidak dibangun di homepage Versi A).
- Iframe: 1 di listing — rak 3D interaktif hero (panel berlabel).
- Gambar: tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint max-width 1100px / 900px / 640px (terukur dari CSS). Statistik 4 kolom menjadi 2 lalu 1 kolom; kartu 2 kolom menjadi 1 kolom; footer 3 kolom menjadi 1 kolom.

## §11 Catatan teknis
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Marker `b205-base` tepat 1× di style.css.
- node --check lolos untuk script.js.
- Tidak ada token USD standalone di build.
- Kalimat no-preview tepat 1× di laporan-beda.

## §12 Perbedaan dan hal yang menunggu Moy
- **Versi B homepage (return/reload):** H1 "Your collection deserves better."; sub "Harbor Craft 28 is the easiest way to manage your game collection."; tombol "Download Harbor Craft 28 on the App Store" + "Play the Harbor Craft 28 launch video"; H2 "Harbor Craft 28 in 46 seconds."; H3 "Build your collection", "View your game", "Share with collectors"; H2 "Scan the cover. Add the game.", "Know what you've got.", "Your shelf, your way.", "Share your finds.", "Browse by your collection."; H3 "Free. Forever.", "Not a game store", "Your collection, always with you", "Your collection, your community"; H2 "What collectors are saying." + nama testimoni (tanpa kutipan) Jacob F., Priya S., Ethan W.; H2 "Frequently asked questions."; H3 "What is the Harbor Craft 28 app?"; footer H3 "Product", "Resources", "Connect", "Company"; link "Features", "Catalogue", "Club", "Pro", "Support", "Contact", "Privacy", "Terms", "Blog", "About", "Careers", "Harbor Craft 28 on the App Store"; H3 "Harbor Craft 28 is for everyone."; 3 H2 listing-only dari listing observasi: "Collecting, finally organised.", "The fastest way to catalogue your collection.", "Search for your game and let Harbor Craft 28 do the rest."; deskripsi "Harbor Craft 28 helps you search, organise and display your physical game collection."; teks "Download on the App Store" + "Browse the Catalogue"; H2 "Browse the catalogue by platform.", "Your collection in your pocket.", "Your library, on your terms."; deskripsi "Start your collection today."; footer "Your shelf. Your collection. Your Harbor Craft 28." + "Get started". Build mengikuti Versi A; varian B menunggu keputusan Moy.
- **Raw HTML (terminal):** H1 raw adalah Versi B ("Your collection deserves better."); 1 `<video>` (trailer-video, video peluncuran) vs 0 di listing Versi A; 1 `<iframe>` (hero-scene, "Interactive shelves of physical game boxes"); 48 `<img>`; literal "USD" 1× (JSON-LD Offer price "0" priceCurrency "USD").
- Statistik katalog "0" di semua slot — dibangun apa adanya dengan panel catatan.
- FAQ: jawaban tidak dibaca saat observasi; hanya pertanyaan yang dibangun.
- Nama platform di seksi "Every platform. One home." tidak tercatat di laporan; tidak dibangun.
- §8A counts: V=9, B=1, X=0. Filled: 16/20.
