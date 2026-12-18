# SPESIFIKASI REPLIKA — Beacon Labs North (#689, Godly, batch 138)

## 1. IDENTITAS
- Situs: Beacon Labs North (Beacon Labs North) — https://beaconlabsnorth.example (trailing slash dihapus; tanpa redirect lain)
- Nomor: #689 (fase 2 Godly)
- Folder: `godly/Beacon Labs North/`
- Judul tab homepage: "Beacon Labs North Browser: a Personal AI Assistant"

## 2. RINGKASAN
Beacon Labs North adalah browser baru dari Beacon Labs North dengan asisten AI personal. Homepage menampilkan headline "The browser that works for you" (di accessible tree tercatat H2 — TIDAK ada H1), mock-up jendela browser dengan prompt asisten yang berganti, section "Do anything with Beacon Labs North", section research/belanja/hari, FAQ, dan CTA penutup "Browse with intelligence". Header minimal mengambang (wordmark "Beacon Labs North" + tombol "Download"). Kelima sub-path /Beacon Labs North/* semuanya Framer 404. Tidak ada harga di mana pun.

## 3. STRUKTUR NAVIGASI
- Announcement bar: TIDAK ADA di homepage maupun sub-halaman.
- Header homepage: minimal, mengambang — wordmark/logo "Beacon Labs North" di kiri, tombol "Download" di kanan, plus ikon lingkaran kecil. Tidak ada tautan navigasi lain di header. Tetap terlihat di atas di setiap tampilan saat scroll (tampak sticky/floating).
- Header sub-page Framer 404: header minimal yang sama ("Beacon Labs North" dan "Download").
- Header halaman root Beacon Labs North (/hub/blog, /hub/careers, /hub/about, /contact): header Beacon Labs North lengkap — "Products", "Business", "Customers", "Resources", "Pricing", tombol "See a demo" dan "Try Beacon Labs North". Perilaku sticky di halaman root tidak diuji.
- Footer: CTA "Browse with intelligence" + tombol "Download Beacon Labs North"; kolom PRODUCTS: "Beacon Labs North", "Beacon Labs North", "API", "Enterprise"; RESOURCES: "Blog", "Guides", "Help Center", "Research", "Security", "Trust Center", "Press"; COMPANY: "Careers", "Brand", "Legal", "Privacy", "Terms"; "FOLLOW Beacon Labs North" — "X", "Instagram", "LinkedIn", "YouTube"; baris bawah "© 2026 Beacon Labs North".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #000 (37×), #09f (11×), #fbfaf4 (krem, 5×), #21808d (teal, 5×), #f6f5ee, #1fb8cd80, #091717 (teks hijau-gelap, rgb(20, 52, 59)), #60584d1a, #00000014.
- Font (terminal): "GT Canon VF Variable L Black" (headline), "FK Display", "FK Grotesk Neue", "FK Grotesk", "Berkeley Mono", "GT Standard Mono"; woff2 Newsreader (Google Fonts).
- Headline (terminal, inline style di HTML mentah): font "GT Canon VF Variable L Black", 60px (varian 43px), berat 900, letter-spacing -1.6px, line-height 100%, alignment center, warna rgb(20, 52, 59). PENTING: di HTML mentah headline ini adalah tag <h1> (2×), tetapi di accessible tree browser tercatat sebagai H2 dan TIDAK ada H1 di homepage — build mengikuti observasi browser (TIDAK ada H1), dicatat di §12.
- Radius tersering (terminal): 24px (8×), 16px (4×), 50px, 120px, 96px. Breakpoint: media query 1199.98px dan 809.98px; max-width 1200px / 1400px / 1440px.
- TIDAK ADA deklarasi transition/animation/@beaconlabsnorth di CSS — animasi berjalan lewat JS Framer (15× "framer-appear", 92× will-change). Tidak ada nilai durasi yang bisa diukur dari CSS.
- Elemen mentah: 4 <video> (file yang sama, loop muted playsinline, radius 16px/8px — lihat §12), 0 <iframe>, 0 "loader/spinner" di CSS/HTML, 0 "cookie" di HTML; position:sticky 0×, position:fixed 1× di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — eyebrow "A new browser from Beacon Labs North"; headline "The browser that works for you"; copy "Available for Mac, Windows, iOS, and Android"; tombol "Download Beacon Labs North for free" dan "Try Beacon Labs North" (header juga menampilkan "Download"; "Download Beacon Labs North for free" kedua muncul di teks halaman); mock-up jendela browser besar menampilkan prompt asisten dan daftar tugas (prompt berganti antar tampilan).
2. "Do anything with Beacon Labs North" — lima kartu: "AI that understands what you're trying to do", "AI that builds for you", "AI that drafts and sends emails", "AI that creates and organizes your tabs" (ejaan halaman, "organizes"), "AI that shops and checks out for you". Copy (ringkasan): tiap kartu menjelaskan Beacon Labs North bertindak atas nama pengguna — memahami maksud, membangun slide/website, menulis dan mengirim email, mengorganisasi tab ke workspace, berbelanja/checkout.
3. "A smarter way to research, shop, and get things done" — copy (ringkasan, terpotong di tampilan): "Tell Beacon Labs North what you want, and it will find the best deals, the best [options]".
4. "Your day, on autopilot" — item "Morning Briefing", "Meetings", "Inbox". Copy (ringkasan): morning briefing berisi cuaca, meeting, dan headline; meeting dirangkum otomatis; email ditulis dengan suara pengguna.
5. "Browse smarter, not harder" — sub-heading "A faster, cleaner way to browse". Copy (ringkasan): Beacon Labs North bisa riset, membandingkan, dan merangkum, menangani bagian yang membosankan.
6. "Shop smarter, not harder" — sub-heading "Let Beacon Labs North find it for you". Copy (ringkasan): mencari, membandingkan harga dan ulasan, lalu checkout untuk pengguna.
7. "Book a stay without the tabs." — copy: "It compares flights, hotels, and prices so you don't have to."
8. Baris orbs/blobs gradien berwarna besar — terlihat di antara section utama dan FAQ.
9. FAQ — heading "Frequently asked questions". Pertanyaan: "Is Beacon Labs North free to download?", "What platforms does Beacon Labs North support?", "Can Beacon Labs North do my shopping for me?", "What is Beacon Labs North?", "How does Beacon Labs North help with my work?", "How does Beacon Labs North protect my privacy?", "How is Beacon Labs North different from Chrome?". Jawaban TIDAK diperluas (tidak ada yang diklik) sehingga teksnya tidak terverifikasi.
10. CTA penutup — "Browse with intelligence" + tombol "Download Beacon Labs North", diikuti footer.

## 6. HARGA
- TIDAK ada harga persis di mana pun di homepage. Tidak ada mata uang, jumlah, atau harga paket di hero, section, atau teks footer yang teramati.
- TIDAK ada harga di atas sub-halaman mana pun yang teramati, termasuk halaman pricing.

## 7. PER SECTION
- Hero: eyebrow "A new browser from Beacon Labs North"; headline "The browser that works for you"; copy "Available for Mac, Windows, iOS, and Android"; tombol "Download Beacon Labs North for free" dan "Try Beacon Labs North". Mock-up jendela browser menampilkan prompt asisten dan daftar tugas; teks prompt berganti antar tampilan — contoh yang terlihat: "Find the most urgent emails in my inbox and draft replies", "Create a presentation about the history of the internet", "Put together a grocery list based on my dietary preferences", "Find me a flight from San Francisco to New York".
- Footer: lihat §3.
- Loader/spinner: TIDAK terlihat di titik mana pun, termasuk load awal dan setelah reload sekali. Saat load pertama, pengecekan gambar browser mencatat beberapa gambar masih pending, tetapi tidak ada spinner atau teks loading di screenshot.
- Cookie dialog/pop-up: TIDAK ADA di homepage maupun sub-halaman. Tidak ada teks persetujuan atau tombol, dan tidak ada yang ditutup.
- Video: TIDAK ada video player dengan kontrol terlihat (play/pause, progress, volume, mute, loop) di homepage atau atas sub-halaman. Mock-up hero di jendela browser berperilaku seperti visual animasi/looping, tetapi tidak ada chrome player yang terlihat, sehingga autoplay, muted, dan loop tidak bisa diverifikasi dari yang terlihat.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Headline hero | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Prompt hero berganti (carousel) | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 3 | Konten mock-up hero berganti | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 4 | Section reveal saat scroll | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 5 | Header (fixed) | position:fixed 1× di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 6 | Orbs gradien | tidak terlihat bergerak antar screenshot (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Video (4 <video> raw HTML) | 4 <video> di HTML mentah (file sama, loop muted playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Loader/spinner | 0 elemen loader/spinner di HTML mentah dan CSS | tidak tercatat | terverifikasi |
| 9 | Chevron FAQ | tidak terlihat bergerak antar screenshot (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Prompt mock-up hero berganti antar tampilan berturut-turut (emails → presentasi → grocery → penerbangan), seolah demo video atau carousel prompt berputar/looping.
- Konten sekitar mock-up hero berubah mengikuti prompt (tab/tugas berbeda di jendela browser).
- Section muncul/terungkap saat halaman di-scroll (konten masuk ke tampilan bertahap).
- Header tetap di atas viewport saat scroll, bukan ikut bergulir.
- Di halaman blog root, gambar artikel masih berupa placeholder abu-abu saat capture; di halaman careers, foto hero tampak blur saat loading. Apakah keduanya menajam setelahnya tidak teramati.
- Tidak ada gerakan lain yang jelas terlihat: orbs berwarna, chevron FAQ, dan elemen dekoratif lain tidak tampak bergerak antar screenshot diam, dan tidak ada durasi yang diukur untuk animasi apa pun.

## 9. SUBPAGE
- /Beacon Labs North/pricing, /Beacon Labs North/about, /Beacon Labs North/blog, /Beacon Labs North/contact, /Beacon Labs North/careers → KELIMANYA Framer 404 yang sama: heading "Page not found", teks "This page doesn't exist or has moved.", tombol "Back to home". Header: "Beacon Labs North" dan "Download" saja. Tidak ada H1, copy, atau harga. Judul tab: "Page Not Found | Framer".
- Fallback root (DICATAT, bukan sub-halaman /Beacon Labs North/): /pricing root → https://beaconlabsnorth.example memuat halaman putih kosong (judul "Beacon Labs North"), tanpa teks, heading, navigasi, tombol, atau harga; tetap kosong saat diamati lagi sesaat setelahnya. /about root → redirect ke /hub/about, judul "Page Not Found | Beacon Labs North", H1 "We couldn't find this page.", copy "This page might have been moved, renamed or deleted. Check the link and try again.", tombol "Back to home" dan "Contact support", teks kecil "ERROR 404". /blog root → redirect ke /hub/blog, judul "Beacon Labs North Blog", H1 (tree) "The Beacon Labs North Blog", copy atas "Research, products, and ideas.", "Featured Stories" dan "Latest Stories"; headline featured "Introducing Beacon Labs North Frontier Research"; headline lain di atas: "New: Voice and Video in Beacon Labs North Chat", "Meet Beacon Labs North Computer", "Beacon Labs North, Now on WhatsApp", "Beacon Labs North is now available in South Africa on the Vodacom network". Header navigasi Beacon Labs North dengan "See a demo" dan "Try Beacon Labs North" + kolom pencarian. /contact root → https://beaconlabsnorth.example (tanpa redirect), judul "Beacon Labs North", teks "Page not found" dan "Error 404. Check the address and try again.", tombol "Return home", tanpa H1 atau detail kontak. /careers root → redirect ke /hub/careers, judul "Beacon Labs North Careers", eyebrow "Beacon Labs North Careers", H1 "CURIOSITY WANTED", tombol "Open Roles", H2 berikutnya "Beacon Labs North is AI for people who expect more.", baris ringkasan "More accuracy. More agency. More signal, less noise.", foto kantor blur di bawah H1.

## 10. FOOTER
- Lihat §3 (kolom PRODUCTS/RESOURCES/COMPANY, "FOLLOW Beacon Labs North" — X, Instagram, LinkedIn, YouTube, "© 2026 Beacon Labs North").

## 11. ALUR PENGGUNA
- Homepage → hero ("Download Beacon Labs North for free" / "Try Beacon Labs North") → section fitur → FAQ → CTA "Browse with intelligence" ("Download Beacon Labs North").
- /Beacon Labs North/* → Framer 404 → "Back to home".
- Root /blog dan /careers ada (via redirect /hub/); /about dan /contact root adalah 404; /pricing root blank saat observasi.

## 12. YANG BELUM PASTI
- Headline utama: di accessible tree browser tercatat H2 dan TIDAK ada H1 di homepage — build TIDAK memakai H1 (headline dibangun sebagai H2 + panel anotasi). Di HTML mentah, headline yang sama ada sebagai tag <h1> (2×, 60px dan 43px) — perbedaan ini dicatat di sini, bukan diselesaikan sepihak.
- 4 elemen <video> di HTML mentah (satu file yang sama, loop muted playsinline, radius 16px/8px) TIDAK terlihat sebagai player di browser. TIDAK dibangun sebagai video; hanya dicatat di sini dan dibangun sebagai panel berlabel.
- Apakah visual hero adalah video, GIF, atau animasi scripted; serta autoplay, muted, loop, durasi, atau suara — tidak ada player/atribut yang terlihat.
- Wording penuh beberapa paragraf panjang dan deskripsi kartu, di mana tampilan terpotong; hanya string pendek yang dikutip yang persis.
- Jawaban FAQ — tidak diperluas karena klik tidak diizinkan.
- Apakah halaman /pricing root akhirnya memuat konten jika dibiarkan lebih lama atau di-reload — kosong di dua observasi dan tidak di-reload.
- Apakah header root sticky di /hub/blog dan /hub/careers — hanya atasnya yang teramati, tanpa scroll.
- Apakah ada harga di tempat lain di situs — tidak ada halaman pricing dengan harga yang ditemukan di lima path yang dicek; tautan "Pricing" di footer tidak diikuti.
- Perilaku scroll persis yang membuat mock-up hero tampak berulang saat scroll 0,7 layar — section dan footer semuanya tercapai, tetapi screenshot antara tidak membentuk urutan atas-ke-bawah yang sederhana, sehingga tidak ada mekanisme yang diklaim.
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers — homepage TIDAK punya H1 di tree browser; kelima sub-page /Beacon Labs North/* adalah Framer 404 tanpa H1).
- §8A counts: 10 baris (2V/7B/1X); sel Durasi/Easing terisi: 8.
