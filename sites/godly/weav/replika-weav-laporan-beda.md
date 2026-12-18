# Laporan Beda — Ledgerly Craft

- **URL:** https://ledgerlycraft.example
- **JENIS SITUS:** Company profile / landing page (SaaS AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat.
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://ledgerlycraft.example) sebagai view utama: header biru terang (logo "Ledgerly Craft" + nav + "Sign in" + "Get started"), hero (heading + body + field email placeholder "Enter your business email" + "Get started free" + "No credit card required"), strip logo ("Trusted by teams at"), "Give every customer VIP service — at any scale.", 4 kartu fitur (AI Agents / Unifed Inbox / Chatbots / Knowledge Base), "How It Works" / "Meet your AI agent." (3 langkah + "Get started free" + "Talk to sales"), "Train your agent your way" (+ 4 bullet + "Discover training"), "One inbox, every channel" (+ 4 bullet + "Discover the unified inbox"), "Ask Ledgerly Craft" (+ "Discover Ask Ledgerly Craft"), "Start free in minutes" (+ "Get started free"), tabel "Ledgerly Craft vs. The rest of them" (7 baris Y/N), social proof ("4.8 out of 5" + kutipan Sofia Marques), teaser pricing (Lite $0 / Pro "From $49 / month" / Max $199 / month), CTA final, footer (4 kolom + "© 2026 ledgerlycraft.example, LLC"), dan widget chat kanan bawah.
- Build juga mereplika HALAMAN KEDUA "Pricing" (https://ledgerlycraft.example) sebagai view terpisah dalam satu file: pill "Ask Ledgerly Craft. How does pricing work?", heading + subheading, toggle billing ("Annual - 20% discount" terpilih / "Monthly"), kartu Lite ($0, 50 AI credits/mo) dan Pro ($79, 5,000 AI credits/mo), kartu ketiga bertanda BELUM TERAMATI, blok plan custom + "Talk to sales", testimoni Arthur Jessop, tabel perbandingan (baris AI credits: Plus 500 / Pro 5,000 / Max 20,000 per month), FAQ (4 pertanyaan; hanya jawaban pertama yang ditampilkan), dan blok final ("Explore the platform that resolves customer support" + "Help customers get answers before they need support").
- §8A spek ↔ prompt final: IDENTIK (2 Terverifikasi / 13 BELUM TERAMATI, 15 baris).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna deskriptif; font hanya sans-serif generik).
- Semua durasi "tidak tercatat".

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Typo "Unifed Inbox" | Heading kartu fitur dieja "Unifed Inbox" (huruf "i" hilang); tempat lain "Unified Inbox" | "Unifed Inbox" dipertahankan verbatim di kartu fitur; "Unified Inbox" / "Unified inbox" di tempat lain | Typo asli tidak diperbaiki. |
| 2 | Harga Pro | Homepage "From $49 / month"; halaman Pricing "$79 /month" (Annual, diskon 20%) | Kedua angka ditampilkan di tempatnya masing-masing | Tidak direkonsiliasi. |
| 3 | Penamaan plan | Tabel perbandingan "Plus / Pro / Max" (500 / 5,000 / 20,000 credit); kartu "Lite / Pro" (Lite "50 AI credits/mo") | Tabel menampilkan kolom "Plus / Pro / Max" dengan baris AI credits 500 / 5,000 / 20,000 per month; kartu menampilkan "Lite" dan "Pro" | Tidak direkonsiliasi; baris lain tabel BELUM TERAMATI. |
| 4 | Kartu pricing ketiga | Terpotong di bawah fold di tampilan pertama; harga dan isi kartu BELUM TERAMATI | Kartu ketiga ditampilkan dengan nama "Max" (seperti di teaser homepage) dan penanda "[kartu ketiga — BELUM TERAMATI, terpotong di bawah fold]"; tanpa harga dan tanpa daftar fitur | Tidak ada harga atau fitur yang dikarang. |
| 5 | FAQ Pricing | 4 pertanyaan; hanya jawaban pertama yang tercatat verbatim | Pertanyaan pertama ditampilkan dengan jawaban verbatim-nya; 3 pertanyaan lain ditampilkan tertutup tanpa jawaban | Tidak ada jawaban yang dikarang. |
| 6 | Testimoni Arthur Jessop | "customers questions" tanpa apostrof | Ditampilkan verbatim tanpa apostrof | Typo asli tidak diperbaiki. |
| 7 | Field email hero | Placeholder "Enter your business email", tidak diisi | Field ditampilkan dengan placeholder yang sama; tombol "Get started free" data-dead (tidak mengirim) | Tidak ada pengiriman form. |
| 8 | Widget chat | "Need a hand? 👋" dan "Questions about pricing? We’re here to help", kanan bawah, tidak diklik | Widget ditampilkan persis di kanan bawah pada kedua view; data-dead | Isi widget tidak dibuka. |
| 9 | Strip logo | Logo hanya gambar (Base Case terbaca sebagian) | Baris teks "Trusted by teams at" + panel deskriptif "[logo perusahaan — gambar, termasuk Base Case, terbaca sebagian]" | Tidak ada nama brand yang dikarang. |
| 10 | Menu "Product" / pill "Ask Ledgerly Craft" | Interaktif tapi tidak dibuka lebih dari navigasi; isinya BELUM TERAMATI | Menu "Product" menampilkan panah dropdown (tidak dibuka); pill "Ask Ledgerly Craft" data-dead | Tidak ada isi yang dikarang. |
| 11 | Toggle billing | "Annual - 20% discount" terpilih; efek ganti ke "Monthly" BELUM TERAMATI | Toggle menampilkan Annual terpilih dengan harga Annual; "Monthly" data-dead (tidak menampilkan harga bulanan) | Tidak ada harga bulanan yang dikarang. |
| 12 | Tombol dan link | "Get started", "Get started free", "Talk to sales", "Get Started", "Discover training", "Discover the unified inbox", "Discover Ask Ledgerly Craft", "Sign in", link footer — efek kliknya BELUM TERAMATI | Semua tombol/link tersebut data-dead, kecuali nav "Pricing" yang mengganti view (teramati) | Tidak ada alur yang dikarang. |
| 13 | Judul tab | Homepage "AI Customer Service Solutions \| Ledgerly Craft"; Pricing "AI Customer Support Pricing \| Ledgerly Craft" | Judul tab tidak masuk build (hanya heading view) | Sesuai instruksi. |
| 14 | Warna | Hero biru vivid terang, seksi putih dan sangat gelap, tombol pill putih, aksen oranye kecil di logo | Nama warna deskriptif saja (blue, white, black, orange, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 15 | Banner cookie | Tidak ada banner cookie di homepage maupun halaman Pricing | TIDAK ada banner cookie di build | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA jawaban FAQ 2–4 halaman Pricing — jawaban tertutup saat observasi.
- TIDAK ADA isi kartu pricing ketiga — terpotong di bawah fold.
- TIDAK ADA harga bulanan — hanya harga Annual yang tercatat.
- TIDAK ADA baris lain tabel perbandingan halaman Pricing selain baris AI credits.
- TIDAK ADA isi dropdown "Product" — tidak dibuka saat observasi.
- TIDAK ADA nama kompetitor pada tabel "Ledgerly Craft vs. The rest of them" — kolom kedua hanya mark generik.
- TIDAK ADA nama brand lengkap pada strip logo — hanya gambar.
- TIDAK ADA isi halaman lain yang disebut di nav/footer (Blog, Docs, About, Contact, dan seterusnya) — tidak dibuka saat observasi; link-nya data-dead.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
- TIDAK ADA banner cookie — tidak ada di situs asli.
