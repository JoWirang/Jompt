# Spesifikasi — Bramble Labs 15 (batch 214, #1070)

Situs: bramblelabs15.example — aplikasi dukungan pemulihan alkohol (the gallery).
Sumber: laporan inspeksi visual batch 214 (`inspeksi-visual-batch214-2026-11-29.md`, bagian #1070).

## §1 Ringkasan
Bramble Labs 15: banner cookie fixed di bawah di SEMUA halaman (tidak di-dismiss), hero dengan pill "Research phase underway", marquee, H1 "Alcohol recovery is personal. Support should be too.", mock-up ponsel check-in, seksi "Why traditional support often falls short", "What makes Bramble Labs 15 different", riset, "How it works" scroll-driven (Step 01→05), bukti, 4 artikel (gambar pending), "Get involved" / "Stay in the loop", footer dengan lokasi Fernhaven. Kelima sub-halaman 404 template yang sama. Tanpa produk/harga/testimoni/email/alamat/telepon.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: halaman putih kosong, H1 "404" + H2 "This page could not be found.", tanpa header, banner cookie tetap di bawah.
- Judul tab: homepage "Alcohol support app with personalised check-ins"; kelima sub-halaman "Bramble Labs 15".

## §3 Homepage — top dan hero
- Header: logo "Bramble Labs 15", link "How it works", "Why Bramble Labs 15", "Evidence", "Articles", tombol "Join the waitlist", tombol "Menu".
- Hero pill SEEN: "Research phase underway". Marquee SEEN berulang: "No lectures. No judgement. No one-size-fits-all."
- H1 SEEN: "Alcohol recovery is personal. Support should be too."
- Tombol SEEN: "Join the waitlist" dan "Download the app".
- Mock-up ponsel SEEN (layar check-in): "Good morning, Alex", "How are you feeling today?", "Feeling okay", "Set a goal", "Stay in the loop", "Join the waitlist".
- Banner cookie SEEN di homepage dan setiap sub-halaman, fixed di bawah viewport: "Cookies help us improve Bramble Labs 15 and measure usage. Cookie settings has the details." + tombol "Reject all" / "Accept all". Tidak di-dismiss; tetap fixed saat scroll, menutupi sebagian bawah footer.

## §4 Homepage — bawah hero dan footer
- H2 SEEN "Why traditional support often falls short" — diringkas: hambatan seperti antrean panjang, program kaku, stigma, layanan yang tidak cocok dengan kerja/keluarga.
- H2 SEEN "Alcohol has quietly become one of the biggest public health challenges in the UK."
- H2 SEEN "What makes Bramble Labs 15 different" — diringkas: rencana personal, check-in harian, pelacakan progres, dukungan spesialis.
- H2 SEEN "Research, evidence and design — together" — diringkas: kerja dengan Northvale University, public health services, dan orang dengan pengalaman hidup.
- H2 SEEN "How it works" + H3 SEEN Step 01–05: "Tell us a little about you", "Choose how you want to change", "Set your goal", "Talk to a specialist", "Start your personalised programme".
- H2 SEEN "The evidence behind Bramble Labs 15" + H3 SEEN "The UK is facing an alcohol crisis" dan "Bramble Labs 15 is designed to fit around real life" — diringkas: bahaya alkohol di UK, rendahnya serapan pengobatan, kebutuhan dukungan yang cocok dengan kehidupan nyata.
- Statistik SEEN: "1 in 4", "600,000+", "1 in 10", "Over 300".
- H2 SEEN "Articles and insights" + H3 SEEN judul artikel: "Why alcohol support needs to change", "How Bramble Labs 15 helps you stick with it", "How Bramble Labs 15 is designing with real people", "The evidence behind Bramble Labs 15" + tanggal SEEN "19 November 2025" dan "10 November 2025" (×3) + "Read more".
- H2 SEEN "Get involved" (diringkas: volunteering, bekerja dengan Bramble Labs 15, riset, donasi, kontak) dan H2 SEEN "Stay in the loop".
- Copy SEEN: "Learn more", "Book a discovery call", "View the evidence", "Read all articles", "Stay in the loop", "Get involved".
- Footer H2 SEEN: "Bramble Labs 15", "Find us", "About", "Legal". Lokasi SEEN: "Fernhaven, United Kingdom" di bawah "Find us". Link SEEN: "Home", "How it works", "Why Bramble Labs 15", "Evidence", "Articles", "Join the waitlist", "Privacy policy", "Terms of service", "Cookie policy", "Accessibility statement", "LinkedIn", "Instagram", "Facebook", "X". "© 2025 Bramble Labs 15. All rights reserved." Tanpa email/alamat/telepon.

## §5 Sub-halaman
- Kelima sub-halaman adalah 404, bukan halaman nyata. Masing-masing: halaman putih kosong dengan teks di tengah, header tidak ditampilkan, banner cookie tetap di bawah. H1 SEEN "404" + H2 SEEN "This page could not be found." + copy SEEN "This page could not be found." — berlaku identik untuk /pricing, /about, /blog, /contact, /careers.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 2 tag `<video>` di HTML mentah (file yang sama /patient-step-1-bg.mp4, autoplay muted loop) — dibangun sebagai panel berlabel.
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 10 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).
- Animasi: seksi "How it works" scroll-driven — langkah berubah Step 01→05 dan mock-up ponsel + copy langkah berubah mengikutinya, teks fading antar langkah; marquee berulang di bawah hero; heading dan kartu fade in saat masuk tampilan; tanpa autoplay video. Durasi tidak ditebak.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Brisa Sans (woff), ui-sans-serif, system-ui; ui-monospace untuk mono.
- Transisi tersering: transition-duration .15s (11×), cubic-bezier(.4,0,.2,1) (11×).
- Kelas durasi Tailwind: 150, 200, 300, 500, 700.
- Breakpoint: min-width 640px, 768px, 1024px, 1280px.
- Radius tersering: 12px–22px, .25rem, 1rem.
- `prefers-reduced-motion: reduce` ada (1 aturan).

## §8 Animasi — ringkasan
Marquee 32s; fade-up .6s; pulse 1,8s; pulse-soft 3s; float 6s; shimmer 14s; status pulse 2,4s; transisi tersering .15s; 2 video mentah; "How it works" scroll-driven tanpa durasi terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee (marquee-slide 32s linear infinite) | 32 detik | linear infinite | Terverifikasi |
| 2 | Fade-up (fade-up .6s both) | 0,6 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 3 | Pulse (pulse 1.8s ease-in-out infinite) | 1,8 detik | ease-in-out infinite | Terverifikasi |
| 4 | Pulse-soft (pulse-soft 3s ease-in-out infinite) | 3 detik | ease-in-out infinite | Terverifikasi |
| 5 | Float (float 6s ease-in-out infinite) | 6 detik | ease-in-out infinite | Terverifikasi |
| 6 | Shimmer (shimmer 14s linear infinite) | 14 detik | linear infinite | Terverifikasi |
| 7 | Status pulse (bramble-status-pulse 2.4s ease-out infinite) | 2,4 detik | ease-out infinite | Terverifikasi |
| 8 | Transisi tersering (.15s cubic-bezier(.4,0,.2,1)) | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 9 | 2 <video> di HTML mentah (autoplay muted loop, /patient-step-1-bg.mp4) | 2 <video> di HTML mentah | 2 <video> di HTML mentah | Terverifikasi |
| 10 | "How it works" scroll-driven (langkah 01→05, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 2 tag `<video>` di HTML mentah — dibangun sebagai panel berlabel (0 elemen video di build).
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 10 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: min-width 640px, 768px, 1024px, 1280px.

## §11 Catatan teknis
- Terminal OK: homepage 155.670 byte; situs Next.js; CSS 1 file (0kftbpj0f9yo6.css 85.228 byte), tanpa blok inline `<style>`.
- Raw: 2 tag `<video>`; 0 `<iframe>`; 10 `<img>`; 0 literal "USD".
- Keyframes mentah (12): fade-up, float, marquee-slide, pulse, pulse-soft, bramble-blob-drift-a, bramble-blob-drift-b, bramble-blob-drift-c, bramble-pill-border, bramble-pollen-drift, bramble-status-pulse, shimmer. Keyframes bramble-blob-drift-a/b/c, bramble-pill-border dan bramble-pollen-drift terdefinisi tetapi tidak dipakai oleh aturan animation mana pun di CSS (tanpa durasi).
- H1 mentah "Alcohol recovery is personal. Support should be too." = browser. H2/H3 mentah BERBEDA dari browser (mentah "How Bramble Labs 15 works in practice", "Why earlier, evidence-based alcohol treatment matters", "Helpful resources from Bramble Labs 15.", "We're looking for partners and voices", "Stay close to Bramble Labs 15." dll) — build mengikuti browser, lihat §12.

## §12 Perbedaan dan yang menunggu Moy
- H2/H3 mentah berbeda dari browser (mentah "How Bramble Labs 15 works in practice" / "Why earlier, evidence-based alcohol treatment matters" / "Helpful resources from Bramble Labs 15." / "We're looking for partners and voices" / "Stay close to Bramble Labs 15." dan H3 artikel mentah seperti "Time to check in Pia", "The noise, the quiet, and the drink: alcohol and ADHD" dll vs browser SEEN) — build mengikuti browser.
- Empat gambar artikel kosong/pending saat observasi (4 pending) — dibangun sebagai panel berlabel.
- Setelah reload, halaman kembali dekat footer (posisi scroll dipulihkan), konten tidak berubah, banner cookie tetap ada — dicatat.
- Banner cookie menutupi sebagian bawah footer — dibangun sebagai banner fixed di bawah.
