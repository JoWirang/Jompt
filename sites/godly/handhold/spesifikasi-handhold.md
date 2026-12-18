# SPESIFIKASI REPLIKA — KinetixOps Lab

- URL: https://kinetixopslab.example (tidak ada redirect yang teramati)
- JENIS SITUS: B2B SaaS — AI demo agent & onboarding agent; homepage hanya hero yang terverifikasi + blog asli + careers asli + tiga sub-page 404
- Tanggal observasi: 27 Nov 2026 (18:28–18:29 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: KinetixOps Lab
- URL: https://kinetixopslab.example (tidak ada redirect)
- Judul tab homepage: "AI Demo Agent and Onboarding Agent for B2B SaaS | KinetixOps Lab"
- Bahasa: Inggris.
- Jenis: B2B SaaS; homepage hanya header + hero + logo strip sebagian yang terverifikasi (cookie dialog dibiarkan terbuka dan halaman redup, scroll tidak bisa diverifikasi).

## §2. PETA SITUS

- / (homepage) — LOADED, hanya terverifikasi: Header / Hero / Logo strip (sebagian tertutup dialog). Section di bawah hero TIDAK PERNAH legibly visible.
- /pricing — 404 (H1 "404", "Page not found.", copy "The link that lead you here might be broken or the page may have been removed." [sic]). BUKAN halaman pricing.
- /about — 404, template IDENTIK dengan /pricing.
- /blog — LOADED, halaman asli (H1 "Writing" + filter + artikel unggulan).
- /contact — 404, template IDENTIK dengan /pricing.
- /careers — LOADED, halaman asli (H1 "Join KinetixOps Lab" + copy + foto panel).

## §3. PALET WARNA

- Header/hero: putih (#FFFFFF perkiraan) dengan teks hitam; tombol hero hitam (pill) dan pucat.
- Ribbon dekoratif: biru dan emas bergelombang.
- Dialog cookie: putih dengan teks hitam, di tengah bawah viewport.
- Halaman 404: putih dengan teks hitam.
- Foto /careers: dinding hijau (panel berlabel di replika).

## §4. HEADER

- Kiri: wordmark "KinetixOps Lab" dengan mark titik/grid kecil.
- Kanan: "Product" (dengan chevron dropdown), "Resources" (dengan chevron dropdown), "Sign in", tombol pill hitam "Try for free".
- Menu Product dan Resources tidak dibuka — isinya tidak terverifikasi.
- Header halaman 404 (/pricing, /about, /contact): TIDAK ADA header/navigasi yang terlihat.
- Header /blog dan /careers: sama dengan homepage.

## §5. URUTAN SECTION HOMEPAGE

1. Header.
2. Hero — H1 "Treat every account like your biggest" + copy + dua tombol + ribbon bergelombang biru-emas.
3. Logo strip — sebagian terlihat di tepi bawah viewport dan sebagian tertutup dialog cookie ("aikido", "Bolt", "rcelTracker" sebagian, "ZUUVI").
4. TIDAK ADA section lain yang legibly visible. Tidak ada features, produk, pricing, testimoni, FAQ, atau footer section yang terverifikasi.
5. Cookie dialog — statis di tengah bawah semua halaman.

## §6. HARGA & STATISTIK

- TIDAK ADA harga di situs ini: tidak ada harga, mata uang, nama plan, atau durasi trial yang legibly visible di homepage maupun sub-page.
- Statistik yang ada: artikel blog "How Parim cut bad-fit demos by 60% with an AI demo agent" (angka 60% dari judul artikel, bukan harga) — dibangun apa adanya.

## §7. DETAIL HOMEPAGE

- Hero H1 (dua baris): "Treat every account like your biggest".
- Hero copy: "An AI demo agent that qualifies, demos and onboards every buyer the moment they’re ready, at any hour."
- Tombol hero: pill hitam "See it in action" (dengan mark kecil di kiri) dan pill pucat "Start free trial". Keduanya tidak diklik.
- Di bawah tombol: ribbon dekoratif bergelombang biru-emas di seluruh lebar halaman. Tidak ada hero image, product screenshot, atau video yang legibly visible di hero.
- Logo strip (sebagian terlihat di tepi bawah viewport, sebagian tertutup dialog cookie): "aikido" dan "Bolt" legible di kiri; "rcelTracker" sebagian legible di kanan (huruf awal tersembunyi di balik dialog); "ZUUVI" legible di ujung kanan. Logo lain tersembunyi di balik dialog atau tidak legibly visible → TIDAK dibangun. Tidak ada heading atau copy untuk strip ini yang legibly visible.
- Cookie dialog (statis, tengah bawah, di semua halaman): heading "Do you accept optional cookies?"; body "These help us understand how visitors use our site, improve our product, and reach relevant audiences. We won’t use them unless you’d like us to."; link "Read our cookie policy"; tombol "Decline" dan "Accept". Selama dialog ada, sisa halaman redup/abu-abu di belakangnya.
- Scroll: scroll berulang ~0,7 layar, Page Down, dan scroll setelah reload tidak menghasilkan gerakan — viewport tetap di hero. Scroll melewati hero TIDAK BISA diverifikasi secara visual di sesi ini karena dialog tidak di-dismiss.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Cookie dialog muncul di semua halaman dan tidak hilang sendiri | Load | Dialog "Do you accept optional cookies?" hadir di setiap halaman yang dikunjungi dan tidak di-dismiss | Dialog cookie diinjeksikan JS; elemen tidak ada di HTML mentah; tanpa aturan transition di CSS | Terverifikasi |
| 2 | Halaman redup/dimmed di belakang cookie dialog | Load | Selama dialog ada, sisa halaman tampak redup/abu-abu di belakangnya; dialog menutupi sebagian logo strip | Lapisan dim diinjeksikan JS bersama dialog; elemen tidak ada di HTML mentah; tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Scroll tidak menggerakkan viewport selama dialog terbuka | Scroll | Scroll berulang ~0,7 layar, Page Down, dan scroll setelah reload tidak menghasilkan gerakan — viewport tetap di hero | Scroll diblokir JS saat dialog terbuka; tanpa aturan di HTML mentah/CSS | Terverifikasi |
| 4 | Dialog cookie muncul kembali dengan wording sama setelah reload | Load | Setelah reload, dialog yang sama muncul kembali dengan wording dan dimming yang sama | Dialog muncul kembali setelah reload digerakkan JS (consent state); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Konten /blog muncul setelah 5 detik dari blank putih | Load | Saat pertama mendarat di /blog, area di bawah header blank putih; heading "Writing", filter, dan artikel baru legibly visible setelah menunggu 5 detik | Konten fade-in marketingFadeIn 0,4 detik cubic-bezier(.23,1,.32,1); jeda 5 detik adalah loading data JS, bukan durasi CSS | Terverifikasi |
| 6 | Dropdown "Product" / "Resources" | Klik | Menu tidak dibuka — isinya tidak terverifikasi | Dropdown nav navPanelIn 0,16 detik / navContentFromStart 0,3 detik cubic-bezier(.23,1,.32,1) di CSS; class diterapkan JS saat dibuka (0 pemakaian di HTML mentah) | BELUM terverifikasi |
| 7 | Tombol "Sign in" / "Try for free" / "See it in action" / "Start free trial" | Klik | Tidak satu pun tombol diklik — tujuan dan perilakunya tidak terverifikasi | Tombol utama transition-all 150ms; 'Sign in' transition-all 100ms + active:scale-95 | BELUM terverifikasi |
| 8 | Tombol cookie dialog ("Accept" / "Decline" / "Read our cookie policy") | Klik | Tidak diklik — efeknya tidak terverifikasi | Tombol dialog diinjeksikan JS; tanpa aturan transition di CSS yang diunduh | BELUM terverifikasi |
| 9 | Filter blog ("All", "Customer Stories", "Comparisons", "Build in public", "Growth") | Klik | Tidak satu pun filter diklik — perilakunya tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 10 | Tombol samar di halaman 404 | Load | Tombol berbentuk samar di bawah copy 404 tidak legible — labelnya tidak terverifikasi dan tidak dibangun | tidak tercatat | BELUM terverifikasi |
| 11 | Loader / spinner dengan wording | Load | Tidak ada loader, spinner, atau pesan loading yang terlihat | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Announcement bar | Load | Tidak ada announcement bar, banner, atau promotional strip yang legibly visible | 0 elemen announcement bar di HTML mentah (announcementEnter 0,35 detik hanya definisi di CSS) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Dropdown "Product" / "Resources": statis, tidak dibuka.
- Tombol "Sign in", "Try for free", "See it in action", "Start free trial": statis, tidak diklik.
- Tombol dialog cookie ("Accept", "Decline", "Read our cookie policy"): statis, tidak diklik.
- Filter blog dan artikel: statis, tidak diklik.
- Tombol samar di halaman 404: tidak dibangun (label tidak legible).

## §9. SUBPAGE

- /pricing, /about, /contact: halaman 404 — H1 "404" besar, diikuti "Page not found."; copy "The link that lead you here might be broken or the page may have been removed." [sic — "lead", bukan "led"]. Tidak ada header/navigasi yang terlihat; tombol berbentuk samar di bawah copy tidak legible → TIDAK dibangun. Cookie dialog hadir seperti di homepage. Tidak ada harga/konten pricing/about/contact.
- /blog: H1 "Writing"; tidak ada paragraf intro di bawah H1; header sama dengan homepage; filter di bawah H1: "All", "Customer Stories", "Comparisons", "Build in public", "Growth". Artikel unggulan di atas (terlihat setelah 5 detik): "How Parim cut bad-fit demos by 60% with an AI demo agent", label "Customer Stories", tanggal "1 July 2026", ringkasan "Parim’s sales reps were spending hours on demos with prospects who were never a fit, and inbound arriving after hours never reached them. Here’s how an AI demo agent changed that." Saat pertama mendarat, area di bawah header blank putih; konten baru legibly visible setelah menunggu 5 detik (bukan measured load time).
- /careers: H1 "Join KinetixOps Lab"; copy "We’re building agents that live inside products, explaining, demoing, and onboarding so complex software can sell itself."; header sama dengan homepage; tidak ada CTA lain yang legibly visible di top viewport. Di bawah copy: foto tiga orang dan seekor anjing putih kecil di depan dinding hijau → panel berlabel. Heading lanjutan hanya terlihat sebagian "What w…" di tepi bawah viewport, terpotong dialog cookie → TIDAK dibangun.

## §10. FOOTER

- TIDAK ADA footer yang legibly visible di homepage (konten di bawah hero tidak pernah masuk viewport).
- Tidak ada footer yang dilaporkan di sub-page.

## §11. ALUR (FLOW)

- Homepage: load → hero + dialog cookie muncul → scroll tidak menggerakkan viewport → reload → URL/judul/H1/copy/tombol/ribbon/dialog sama persis → scroll setelah reload tetap tidak bergerak.
- Sub-page: navigasi langsung via URL; /pricing, /about, /contact → 404; /blog dan /careers → halaman asli.

## §12. YANG BELUM PASTI

- Semua section homepage di bawah hero (features, produk, pricing, testimoni, FAQ, footer) tidak pernah legibly visible — TIDAK dibangun.
- Isi dropdown "Product" / "Resources" tidak terverifikasi (tidak dibuka).
- Logo strip selain "aikido", "Bolt", "rcelTracker" (sebagian), "ZUUVI" tersembunyi di balik dialog atau tidak legibly visible → TIDAK dibangun.
- Label tombol samar di halaman 404 tidak legible → TIDAK dibangun.
- Heading di bawah foto /careers hanya terlihat "What w…" dan terpotong dialog → TIDAK dibangun.
- Gambar artikel blog individual tidak diverifikasi satu per satu sebagai legible.
- State loading ribbon bergelombang tidak diverifikasi secara terpisah.
- Satu-satunya timing yang dicatat adalah 5 detik tunggu hingga konten /blog terlihat — itu bukan measured load time; tidak ada durasi load/animasi lain yang diklaim.
- H1 counts: 1/1/1/1/1/1. §8A: 5V / 5B / 2X.
