# Spesifikasi — bramblelabs79.example (#1009, batch 202)

## §1 Identitas
- Nama: bramblelabs79.example
- URL: https://bramblelabs79.example (homepage redirect ke https://bramblelabs79.example)
- Sumber: OnePageLove
- Nomor: #1009
- Batch: 202
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
bramblelabs79.example adalah mini website untuk kreator: satu tempat untuk berbagi link, menjual produk digital, dan menumbuhkan audiens, tanpa kode dan tanpa biaya transaksi. Halaman utama berlatar putih, teks hitam, nav tipis. Empat sub-halaman (/pricing, /blog, /contact, /careers) adalah halaman "Site not found."; /about redirect ke alur claim /onboarding/claim. Panel cookie kanan bawah tidak memblokir scroll. Tanpa testimoni, tanpa harga plan langganan di homepage, tanpa video/iframe.

## §3 Struktur halaman
- index.html — hero + deretan logo (tidak terbaca) + tools carousel + "More than link-in-bio" + "Earn your first $dollar…" + "See what sells" + Top sellers + "Grow" + FAQ (pertanyaan saja) + CTA akhir + footer + panel cookie.
- pricing.html — "Site not found." (note page).
- about.html — halaman claim /onboarding/claim (bukan About) + panel catatan redirect.
- blog.html — "Site not found." (note page).
- contact.html — "Site not found." (note page).
- careers.html — "Site not found." (note page).

## §4 Warna & tipografi
- Latar putih; teks hitam #111111; teks redup #5a5a5a; garis #e5e5e5.
- Font (terukur di CSS mentah): a geometric sans, a neutral sans, Arial, Helvetica, sans-serif; a handwritten script (cursive, satu pemakaian).
- H1 52px, H2 34px, H3 22px (ukuran di build).
- Border-radius di CSS: 20/24/32/48/64px (masing-masing 1×); font-size tersering 16px (3×).

## §5 Komponen
- Nav tipis: logo "Bramble Labs 79" + "Features"/"Pricing"/"Templates"/"FAQs"/"Login"/"Create Bramble Labs 79 — for free"/"Start".
- Hero kiri (H1 + sub-copy + tombol "Build your site"/"Explore templates" + "No credit card needed"/"Free forever plan") + preview mini-site kanan.
- Carousel/strip tools: "Link-in-bio", "Online store", "Digital products", "Blogs", "Custom pages", "Portfolios" + panah kiri/kanan (tanpa autoplay teramati).
- Grid "Top sellers" 10 produk dengan harga (tabel).
- FAQ: 6 pertanyaan saja (jawaban tidak terlihat) + panel "Answer not recorded".
- Panel cookie kanan bawah: heading "We use cookies" + tombol "I accept"/"I reject"/"Customize" (teks body DIRINGKAS).
- Footer: email hello@bramblelabs79.example + "© 2026 Bramble Labs 79" + "Bramble Labs 79 Ltd" + link Overview/Pricing/Compare Bramble Labs 79 vs LinkHub/Terms/Privacy/AUP/Cookie settings/Bramble Labs 79 on X.

## §6 Konten & copy
- H1: "A mini website for all your creators."
- H2 (urutan halaman): "The tools you need to start selling", "More than link-in-bio. One site for everything you create", "Earn your first $dollar selling digital products", "See what sells — no spreadsheets needed", "Grow — with no extra apps", "Frequently asked questions", "Ready to turn your audience into a business?"
- H3: "Showcase your world in one place", "Build with no code", "Take payments in minutes", "Share with one link", "Sell your product", "Sell in 30+ currencies, $0 fees", "Let your audience discover you where they already are", "See what sells — no spreadsheets needed", "Grow — with no extra apps".
- H2 "Earn your first $dollar selling digital products" — teks "$dollar" seperti yang ditampilkan di listing dan di HTML mentah (kemungkinan artefak render "$"); dibangun apa adanya + panel catatan.
- Copy panjang DIRINGKAS (mini-site no-code, pembayaran, analitik tanpa spreadsheet, growth tools).
- FAQ (pertanyaan saja): "How much does Bramble Labs 79 cost?", "What is Bramble Labs 79?", "What is the difference between Bramble Labs 79 and other link in bio tools like LinkHub?", "Can I use Bramble Labs 79 as a website instead of a link in bio?", "Can I sell digital products on Bramble Labs 79?", "Do you offer a free plan?"
- Produk "Top sellers": "Gym program" $99, "Photo presets" $39+, "Habit Tracker" $25+, "New Fonts" Free, "Kid eBooks" $105, "Swift Shader" $499, "Sketch Brush" $21, "Recipes for dog lover" $0+, "Movie Sound Pack" $105, "Nomad Travel guide" Free.
- TANPA harga plan langganan di homepage. TANPA testimoni.
- Halaman claim: "Claim your site address first. Free forever." + field "bramblelabs79.example" + "yourname" + aturan "SITE ADDRESS IS AVAILABLE TO CLAIM"/"CONTAIN LETTERS AND NUMBERS ONLY"/"MUST BE BETWEEN 5 AND 20 CHARACTERS LONG"/"MUST NOT BE A RESERVED ROUTE NAME" + "Already have an account? Login".
- Footer TANPA alamat/telepon.

## §7 Media
- 0 video, 0 iframe. Preview mini-site dan poster dibangun sebagai panel placeholder berlabel, bukan gambar.
- Deretan logo abu-abu samar di bawah hero tidak terbaca — nama logo TIDAK dibangun.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Tidak ada gerakan terukur; durasi tidak diklaim dari browser. Tools strip adalah carousel dengan panah, tanpa autoplay teramati di stills.
- Spinner loading titik-titik kecil di tengah halaman "Site not found." sebelum teks muncul — durasi tidak terukur.
- 16 keyframes di CSS mentah (lihat prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Product marquee (svelte-zrvzml-product-marquee) | 50 detik | linear | Terverifikasi |
| 2 | Slide up/down (slideDown, slideUp) | 6 detik | linear | Terverifikasi |
| 3 | Name enter/leave (svelte-qwcqnt-name-enter/leave) | 0,56 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | Tick fade-in (tick-fade-in) | 0,3 detik | ease-in-out | Terverifikasi |
| 5 | Setting page in (animate-setting-page-in) | 0,6 detik | cubic-bezier(.19,1,.22,1) | Terverifikasi |
| 6 | Chart cell load (chart-category-cell-load) | 1,2 detik (stagger var(--i) × 0,12 detik) | cubic-bezier(.6,.6,0,1) | Terverifikasi |
| 7 | Digit pop-in (t-digit-pop-in) | 0,5 detik (var --digit-dur) | cubic-bezier(.34,1.45,.64,1) | Terverifikasi |
| 8 | Feature play (svelte-12potxc-feature-play) | 5 detik (var --play-duration: 5000ms) | linear | Terverifikasi |
| 9 | Default transition | 0,15 detik | ease | Terverifikasi |
| 10 | Loading spinner (dotted spinner, sub-halaman "Site not found.") | tidak tercatat | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: min-width 500/700/720/800/900/1000/1100px; max-width 999px; prefers-reduced-motion 6 aturan.
- Build memakai grid responsif (hero 2 kolom → 1 kolom di bawah 720px).

## §10 Aksesibilitas / SEO
- Judul tab homepage: "Bramble Labs 79 | The best store & link in bio tool for Creators, Designers and Businesses". Sub-halaman memakai judul meta-description yang sama.
- Panel cookie memakai role="note" dan tombol yang menutup panel.
- Halaman "Site not found." tanpa heading (sesuai observasi) — teks dibangun sebagai paragraf + panel catatan.
- 0 video/iframe di build.

## §11 Catatan build
- Marker `b202-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=9, B=1, X=0; filled 18/20.
- Homepage redirect bramblelabs79.example → bramblelabs79.example.
- H2 "$dollar": teks literal "$dollar" terkonfirmasi di HTML mentah (span "$dollar") — dibangun apa adanya + panel catatan.
- /pricing /blog /contact /careers: halaman "Site not found." yang sama (awalnya putih kosong + spinner loading titik-titik, lalu teks kecil tengah "Site not found."; TANPA heading/nav/footer).
- /about redirect ke /onboarding/claim (bukan halaman About) — dibangun sebagai halaman claim + panel catatan redirect. Tidak ada yang diketik/dikirim.
- FAQ: hanya pertanyaan; jawaban TIDAK terlihat (panel "Answer not recorded").
- Deretan logo di bawah hero tidak terbaca — nama logo tidak dibangun.
- Panel cookie: teks body panjang DIRINGKAS di build, bukan dikutip penuh.
- Raw vs browser (menunggu Moy): H1 mentah "Showcase, Sell & grow your digital business." vs browser "A mini website for all your creators." (build mengikuti browser); 0 `<video>`, 58 `<img>`, 1 `<h1>`, 0 `<iframe>`, literal "USD" 0× di HTML mentah.
- Setelah reload, scroll position kembali ke seksi "Grow", bukan ke atas.
