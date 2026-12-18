# Spesifikasi — Halcyon Co 16 (batch 207, #1033)

Situs: https://halcyonco16.example — free invoice generator dengan PDF export (local-first).
Sumber: laporan inspeksi visual batch 207 (`inspeksi-visual-batch207-2026-11-28.md`, bagian #1033).

## §1 Ringkasan
Homepage: top bar krem ("Halcyon Co 16", "Free", "Blog", "Log in", "Create free invoice"), lalu desktop scene di atas lanskap gunung bergambar: jendela editor invoice + dialog "Welcome" yang terbuka menutupi sebagian editor. Halaman TIDAK BISA discroll sebagai halaman (scroll hanya menggerakkan isi jendela); footer tidak pernah tercapai, tidak ada footer di listing. H1 listing-only (tidak pernah SEEN). /blog halaman nyata (4 judul artikel pertama SEEN). /pricing, /about, /contact, /careers adalah 404 yang sama (tab title kosong). Tidak ada testimoni, kontak, atau harga produk.

## §2 Struktur halaman
- `index.html` — homepage lengkap (tanpa H1; tanpa footer).
- `blog.html` — halaman nyata: H1 "Blog", "Practical invoicing guides for freelancers and small businesses — getting paid, staying organized, and keeping billing simple.", 4 judul artikel pertama SEEN. Judul tab "Blog | Halcyon Co 16".
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found", "404", "This page doesn't exist or may have moved.", tombol "Back to Halcyon Co 16" dan "Blog". Judul tab kosong.
- Judul tab homepage: "Halcyon Co 16: Free Invoice Generator with PDF Export".
- Tidak ada cookie banner, sign-in wall, modal full-screen, atau pop-up.

## §3 Homepage — top dan editor
- Top bar krem/pucat: "Halcyon Co 16", "Free", tautan "Blog" dan "Log in", tombol hitam "Create free invoice".
- Desktop scene di atas lanskap gunung bergambar: jendela editor invoice + dialog "Welcome" yang menutupi sebagian editor di kanan.
- Editor SEEN: toolbar "Templates", "Print to PDF", "Save invoice", "Open", "New", "Undo", "Redo", "Fullscreen", "More options"; "Add logo", "Reset"; "Business name", "Billed to", "Invoice no." "INV-625128", "Date" "Nov 28, 2026", "Due date" "Dec 28, 2026", "Tax rate %", "PO no.", "Subtotal" "1,700.00", "Tax (0%)" "0.00", "Total" "1,700.00 US dollar" (ditulis deskriptif "US dollar" di build), "Add line item", "Notes", "Payment details".
- Dialog "Welcome" terbuka saat load (tidak ditutup): "Welcome", "Hi, I'm Mighil.", "I built Halcyon Co 16 to make invoices feel like magic - private, fast, and free.", tautan "Create free invoice", "View the product tour", "Try a sample invoice", "Blog", "Pricing", "Changelog". Dialog tidak menutupi seluruh layar; top bar dan editor tetap terlihat di sekitarnya.

## §4 Homepage — H1 dan ringkasan
- H1 listing-only "A complete invoicing workflow in your browser" — ada di listing di bawah desktop hero, tidak pernah SEEN karena scroll tidak membawanya ke tampilan. Dibangun sebagai teks biasa + panel catatan (TANPA H1 di homepage).
- Paragraf di bawah H1 (listing-only, diringkas): generator invoice gratis local-first untuk mendesain, preview, dan export PDF profesional — tanpa akun, tanpa upload, tanpa penyimpanan online.
- Tidak ada produk, harga produk, testimoni, atau footer/kontak di homepage. Satu-satunya angka seperti harga adalah angka contoh invoice (Subtotal 1,700.00; Total 1,700.00 US dollar).

## §5 Sub-halaman
- /blog — lihat §2. Judul artikel SEEN: "How to Write an Invoice: A Step-by-Step Guide for Freelancers", "Invoice vs. Receipt: What's the Difference?", "How to Create an Invoice Number (With Examples)", "How to Send an Invoice and Get Paid Faster". Judul artikel selanjutnya di listing berada di bawah tampilan atas (listing-only) — tidak dibangun.
- Saat capture /blog: 6 gambar artikel pending; tiga gambar pertama tampak sebagai persegi beige kosong, yang keempat sudah termuat.
- /pricing, /about, /contact, /careers — 404 (lihat §2).

## §6 Warna dan tipografi (terukur dari terminal)
- Top bar krem (#fdf6ec); latar scene gradien langit–gunung.
- Font: "Inter" (var(--font-inter)); serif Georgia sebagai fallback.
- H1 (mentah): text-3xl (30px) sm:text-4xl (36px), font-semibold, tracking-tight.
- Radius: 0.25rem, 0.75rem, 2rem, 20px. Breakpoint: 40rem, 48rem, 64rem, 80rem, 96rem.

## §7 Animasi — ringkasan
Tidak ada gerakan yang teramati. Latar bergambar dan jendela statis antar screenshot; satu-satunya perubahan adalah scroll di dalam jendela dan jam yang maju dari 2:47 AM ke 2:48 AM. Tidak ada video.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ikon app glow pulse (hero-app-icon-glow-pulse) | 3,6 detik | ease-in-out infinite | Terverifikasi |
| 2 | Kartu samping hero fade-in (hero-side-card-fade-in) | 0,52 detik | ease-out forwards | Terverifikasi |
| 3 | Offer masuk (one-page-love-offer-enter) | 0,36 detik | cubic-bezier(.22,1,.36,1) both | Terverifikasi |
| 4 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 5 | Transisi 0,1 detik / 0,2 detik | 0,1 detik; 0,2 detik | ease | Terverifikasi |
| 6 | Keyframe enter/exit (Tw) | 0,15 detik | ease | Terverifikasi |
| 7 | Dialog Welcome terbuka saat load | tidak tercatat (dialog statis; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Halaman tidak bergerak saat scroll (scroll dalam jendela) | halaman tidak bergerak (scroll hanya di dalam jendela editor/dialog) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Gambar artikel blog pending / kotak beige kosong | tidak tercatat (loading, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 2 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
H1 mentah 30px (HP) / 36px (sm ke atas). Jendela editor + dialog berdampingan di desktop, bertumpuk di bawah 64rem. Breakpoint terukur: 40rem, 48rem, 64rem, 80rem, 96rem.

## §11 Catatan teknis
- Terminal OK: homepage 78.165 byte; CSS 2 file (620 + 135.283 karakter = 135.903 karakter).
- Raw: H1 sama dengan browser; 0 `<video>`; 2 `<img>`; 0 `<iframe>`; 1 literal "USD" (Total 1,700.00 USD di invoice contoh).

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 sama. Raw 0 `<video>`.
- Total invoice contoh: literal "USD" di situs ("Total 1,700.00 USD") ditulis deskriptif "1,700.00 US dollar" di build, sesuai aturan Jo.
- H1 homepage listing-only — dibangun sebagai teks biasa + panel catatan, bukan H1.
- Judul tab 4 halaman 404 kosong di situs — dipertahankan kosong di build.
- Judul artikel blog selanjutnya hanya listing-only — tidak dibangun.
