# Spesifikasi — Harbor Craft 74 (batch 217, #1084)

Situs: https://harborcraft74.example — "Harbor Craft 74 | Net Worth Tracker & Financial Independence Dashboard". Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header fixed ("Harbor Craft 74", "How it works", "Calculator", "Features", "FAQ", "Sign in", "Start free"); eyebrow "Find your financial independence date —"; H1 "When will you reach financial independence?"; kalkulator (DATA DEMO, bukan harga): net worth $500,000, savings $8,000/bulan, return 7%, withdrawal 4%, FI target $2,400,000, Harbor Craft 74 Date Oct 2047, "You’re 21 years away"; grafik "Projected assets over time" (panel hero gelap sebagian besar kosong → panel + catatan); 6 pertanyaan FAQ (jawaban "Answer not recorded"); footer "Made with ♥ in Canada", "© 2025 Harbor Craft 74 Financial Technologies Inc. All rights reserved."; TANPA email/alamat/telepon.
- /pricing, /contact, /careers Netlify 404: H1 "Page not found". /about REAL: H1 "Built by Canadians, for Canadians." /blog REAL: H1 "Harbor Craft 74 Blog" + 4 judul artikel.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 2 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `contact.html`, `careers.html` — halaman Netlify 404 yang sama; `about.html` — halaman about asli; `blog.html` — halaman blog asli.
- `style.css`, `script.js` — gaya + toggle jawaban FAQ.

## §3 Homepage
- Nav (fixed): "Harbor Craft 74" / "How it works" / "Calculator" / "Features" / "FAQ" / "Sign in" / "Start free".
- Eyebrow: "Find your financial independence date —".
- H1 "When will you reach financial independence?"; "A transparent FI date based on the assumptions you choose. Adjust your inputs, compare scenarios, and see how each choice shapes your path."; tombol "Start free", "See how it works", "Try the calculator", "Create your account".
- H2 "How it works"; H3 "Connect your accounts" ("Securely link your bank, investment, and pension accounts — or enter balances manually."), "Tell Harbor Craft 74 what matters" ("Set your retirement age, spending, and assumptions."), "See your Harbor Craft 74 Date" ("Get one clear date — and a plan to reach it sooner.").
- H2 "Run the numbers before you commit"; kalkulator (demo): "Current net worth" "$500,000"; "Monthly savings" "$8,000"; "Annual return" "7%"; "Safe withdrawal rate" "4%"; "Your FI target" "$2,400,000"; "Estimated Harbor Craft 74 Date" "Oct 2047"; "You’re 21 years away"; grafik "Projected assets over time" (panel gelap sebagian besar kosong → panel + catatan).
- H2 "Go beyond the spreadsheet"; H3 "A clear number, not a vague feeling" ("See one clear FI number you can work toward."), "A plan that keeps up with life" ("Update your numbers anytime and see your date move."), "Built for real Canadian finances" ("RRSPs, TFSAs, CPP, and OAS — built in.").
- H2 "Retire by"; H3 "65", "Retire by 60", "Retire by 55", "Retire by 50".
- H2 "Frequently asked questions"; 6 pertanyaan H3 (jawaban "Answer not recorded"): "Is my financial data safe?", "Do I need to link my bank accounts?", "How is the Harbor Craft 74 Date calculated?", "Can I change my assumptions later?", "Is Harbor Craft 74 only for Canadians?", "How much does Harbor Craft 74 cost?".
- H2 "Know your Harbor Craft 74 Date."; "Join Harbor Craft 74 free today and see your path to financial independence — no credit card required."
- Footer: "Harbor Craft 74 helps Canadians track net worth, understand their FI number, and build a clear plan for financial independence."; grup link Product ("How it works", "Calculator", "Features", "Pricing", "FAQ"), Company ("About", "Blog", "Careers", "Contact", "Press"), Legal ("Privacy Policy", "Terms of Service", "Security", "Cookie Policy"); "© 2025 Harbor Craft 74 Financial Technologies Inc. All rights reserved."; "Made with ♥ in Canada" (dibangun `&hearts;`); "English". TANPA email/alamat/telepon.
- TIDAK ADA gerakan/animasi yang teramati di screenshot statis; slider/input kalkulator adalah kontrol dan tidak digerakkan.

## §4 Sub-halaman
- /pricing, /contact, /careers — 404, bukan asli. H1 "Page not found"; "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."; link ke panduan support Netlify "page not found".
- /about — asli. H1 "Built by Canadians, for Canadians."; "Harbor Craft 74 was created to give Canadians one clear view of their money — and one date to work toward."; "Harbor Craft 74 is a Canadian net worth tracker and financial independence dashboard."; H2 "What is Harbor Craft 74?", "What Harbor Craft 74 does", "Built for clarity", "Important disclaimer" (sebagian terlihat di tepi bawah).
- /blog — asli (trailing slash). H1 "Harbor Craft 74 Blog"; "Guides for tracking net worth, choosing assumptions, understanding your FI number, and turning scattered financial data into one clear roadmap."; 4 judul artikel: "How to Calculate Your FI Number (and Why It Matters)", "The 4% Rule, Explained for Canadians", "Net Worth vs. Income: What Actually Matters for Retirement?", "TFSA vs. RRSP: Which Should You Max Out First?".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 2 `<img>` (grafik "Projected assets over time" dibangun sebagai panel).
- Panel chart hero gelap sebagian besar kosong di screenshot — hanya "Projected assets over time" yang terbaca jelas, tanpa garis grafik atau data yang terlihat.
- Elemen hero memakai fadeUp (0.8s/0.9s, delay 0.1/0.25/0.4/0.55s, forwards) di CSS.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Inter", "Playfair Display", ui-monospace / "SF Mono" / Menlo.
- Warna: --navy #0D1B2E; --navy-mid #152436; --navy-light #1E3250; --white #FFFFFF; --off-white #F4F6F8; aksen #5264c8; hijau #139c70; #55a88a.
- Breakpoint: max-width 1024px / 900px / 640px / 480px / 375px. `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes (1): fadeUp (dipakai 0.8s 0.1s forwards; 0.9s 0.25s / 0.4s / 0.55s forwards).
- Transisi tersering: color 0.2s (6×); opacity/transform 0.2s (2×); background/border-color 0.4s; width 80ms linear; width 280ms ease; opacity/transform 0.7s ease; transform/opacity 0.3s.
- Nav position:fixed (terverifikasi di CSS: nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 24px 56px; transition: background 0.4s, border-color 0.4s; }).
- Easing tersering: linear (12×), ease (3×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | fadeUp 0.8s 0.1s forwards | 0,8 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | fadeUp 0.9s (delay 0.25/0.4/0.55s) forwards | 0,9 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 3 | Transisi tersering color 0.2s | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 4 | Transisi width 80ms linear / 280ms ease | 0,08–0,28 detik | linear / ease | Terverifikasi |
| 5 | Transisi opacity/transform 0.7s ease | 0,7 detik | ease | Terverifikasi |
| 6 | Transisi transform/opacity 0.3s | 0,3 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | nav position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Panel chart hero gelap sebagian besar kosong (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Slider/input kalkulator (tidak digerakkan, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 2 `<img>` (dibangun sebagai panel).

## §10 Testimoni
- TANPA testimoni: tidak ada seksi testimoni atau nama testimoni; tidak ada teks kutipan.

## §11 Harga
- TANPA harga: tidak ada produk atau harga. Angka kalkulator adalah input/hasil default (demo), bukan harga.

## §12 Catatan dan perbedaan
- **H1 mentah vs browser:** H1 di HTML mentah adalah "Find your financial independence date." — BERBEDA dari H1 browser "When will you reach financial independence?". Build mengikuti browser; menunggu verifikasi Moy.
- **H2/H3 mentah vs browser:** H2 mentah (6): "Three inputs.One clear plan.", "Enter your details.Receive your date.", "Go beyondyour FI date.", "The numbers that matter to people who've earned them", "Clear answers before you model your date.", "Replace uncertaintywith a date."; H3 mentah (8): "Set your starting point.", "Choose your assumptions.", "See your next move.", "Test the choices in front of you.", "See your progress take shape.", "Model retirement beyond day one.", "Include the full retirement picture.", "Turn a target date into a saving plan." — semuanya berbeda dari heading browser. Build mengikuti browser; menunggu verifikasi Moy.
- **Raw HTML (terminal):** 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; 0 literal "USD".
- **Tab title:** homepage "Harbor Craft 74 | Net Worth Tracker & Financial Independence Dashboard"; /pricing /contact /careers "Page not found"; /about "About Harbor Craft 74 | Canadian Personal-Finance Software"; /blog "Harbor Craft 74 Blog | Financial Independence Guides".
- **§8A counts:** V=8, B=2, X=0. Filled: 16/20.
