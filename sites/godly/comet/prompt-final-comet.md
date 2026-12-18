# PROMPT FINAL — Beacon Labs North (#689, Godly, batch 138)

Replika 1:1 situs Beacon Labs North (https://beaconlabsnorth.example) — homepage + 5 sub-halaman /Beacon Labs North/*. Tulis SEMUA copy dari spesifikasi `spesifikasi-comet.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header minimal MENGAMBANG: wordmark "Beacon Labs North" di kiri, tombol "Download" di kanan, ikon lingkaran kecil. Tidak ada tautan navigasi lain.
- Hero: eyebrow "A new browser from Beacon Labs North"; headline "The browser that works for you" — DIBANGUN SEBAGAI H2 (bukan H1) + panel anotasi soal ketiadaan H1 di tree; copy "Available for Mac, Windows, iOS, and Android"; tombol "Download Beacon Labs North for free" dan "Try Beacon Labs North"; panel berlabel mock-up jendela browser (prompt asisten yang berganti: "Find the most urgent emails in my inbox and draft replies", "Create a presentation about the history of the internet", "Put together a grocery list based on my dietary preferences", "Find me a flight from San Francisco to New York").
- "Do anything with Beacon Labs North" — lima kartu: "AI that understands what you're trying to do", "AI that builds for you", "AI that drafts and sends emails", "AI that creates and organizes your tabs", "AI that shops and checks out for you"; copy ringkasan spesifikasi §5.
- "A smarter way to research, shop, and get things done" — copy ringkasan spesifikasi §5 (terpotong di tampilan — jangan lengkapi).
- "Your day, on autopilot" — item "Morning Briefing", "Meetings", "Inbox"; copy ringkasan spesifikasi §5.
- "Browse smarter, not harder" — sub-heading "A faster, cleaner way to browse"; copy ringkasan spesifikasi §5.
- "Shop smarter, not harder" — sub-heading "Let Beacon Labs North find it for you"; copy ringkasan spesifikasi §5.
- "Book a stay without the tabs." — copy "It compares flights, hotels, and prices so you don't have to."
- Panel berlabel baris orbs/blobs gradien berwarna besar.
- FAQ — heading "Frequently asked questions"; 7 pertanyaan persis di spesifikasi §5; jawaban TIDAK dibangun (tidak terverifikasi — panel catatan).
- CTA penutup: "Browse with intelligence" + tombol "Download Beacon Labs North".
- Footer: 3 kolom (PRODUCTS/RESOURCES/COMPANY) + "FOLLOW Beacon Labs North" — "X", "Instagram", "LinkedIn", "YouTube" + "© 2026 Beacon Labs North".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: KELIMANYA halaman Framer 404 yang sama — heading "Page not found", teks "This page doesn't exist or has moved.", tombol "Back to home"; header minimal "Beacon Labs North" + "Download". TIDAK ada H1 di kelima halaman ini ("Page not found" dibangun sebagai H2).

## ATURAN
- 0 video, 0 gambar, 0 inline script. 4 <video> di HTML mentah TIDAK dibangun sebagai video — mock-up hero diganti panel berlabel.
- JANGAN PERNAH membangun <h1> di situs ini — homepage TIDAK punya H1 di accessible tree browser (headline adalah H2), dan kelima sub-page adalah Framer 404 tanpa H1.
- JANGAN mengarang jawaban FAQ — hanya pertanyaan yang dibangun.
- JANGAN membangun konten root /hub/blog atau /hub/careers sebagai sub-halaman — sub-halaman adalah /Beacon Labs North/* (Framer 404); fallback root hanya dicatat di spesifikasi §12.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabsnorth.example — dicek terminal 28 Nov 2026, homepage 415,056 byte, judul "Beacon Labs North Browser: a Personal AI Assistant". Situs Framer: TIDAK ADA file CSS eksternal; 4 blok <style> inline (157,040 karakter gabungan).
- Font: "GT Canon VF Variable L Black" (headline), "FK Display", "FK Grotesk Neue", "FK Grotesk", "Berkeley Mono", "GT Standard Mono"; woff2 Newsreader (Google Fonts).
- Warna token: #000, #09f, #fbfaf4, #21808d, #f6f5ee, #1fb8cd80, #091717 (teks hijau-gelap, rgb(20, 52, 59)), #60584d1a, #00000014.
- Headline (HTML mentah, inline style): "The browser that works for you" — font "GT Canon VF Variable L Black", 60px (varian 43px), berat 900, letter-spacing -1.6px, line-height 100%, alignment center, warna rgb(20, 52, 59). DI HTML MENTAH INI ADALAH TAG <h1> (2×) — tetapi di accessible tree browser tercatat H2 dan TIDAK ada H1; build mengikuti browser.
- Container: max-width 1200px / 1400px / 1440px (aturan CSS).
- Durasi: TIDAK ADA deklarasi transition/animation/@beaconlabsnorth di CSS — animasi berjalan lewat JS Framer (15× "framer-appear", 92× will-change). Tidak ada nilai durasi/easing yang bisa diukur dari CSS.
- Breakpoint: media query 1199.98px dan 809.98px. Radius tersering: 24px (8×), 16px (4×), 50px, 120px, 96px. Ukuran teks tersering: 16px, 12px.
- Elemen mentah: 4 <video> (satu file yang sama WWSEtVm3v0IJdNpE8ss9cqjlB6M.mp4, loop muted playsinline, radius 16px/8px), 0 <iframe>, 0 "loader/spinner" di CSS/HTML, 0 "cookie" di HTML; position:sticky 0×, position:fixed 1× di CSS.
- Yang BELUM TERAMATI: durasi semua animasi (Framer JS-driven, tidak ada di CSS); apakah visual hero adalah video/GIF/animasi scripted; jawaban FAQ; apakah /pricing root akhirnya memuat konten; harga di mana pun.
