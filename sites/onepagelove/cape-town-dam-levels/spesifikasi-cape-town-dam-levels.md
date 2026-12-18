# Spesifikasi — Solstice Works 85 Today (batch 214, #1069)

Situs: solsticeworks85.example — pelacak level dam Solstice Works 85 (OnePageLove).
Sumber: laporan inspeksi visual batch 214 (`inspeksi-visual-batch214-2026-11-29.md`, bagian #1069).

## §1 Ringkasan
Situs informasi level dam: hero "67%" / "TOTAL DAM Solstice Works 85" dengan snapshot data live 27 Nov 2026, kartu enam dam, perbandingan, penjelasan, slider satelit "2017 / 2025", panel newsletter persisten kanan-bawah, footer dengan email. /about dan /contact REAL (dengan trailing slash); /pricing, /blog, /careers StaticGen 404. Tanpa produk/harga/testimoni/alamat/telepon.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `blog.html`, `careers.html` — StaticGen 404 yang sama: latar hitam, logo "A" putih-pink, H1 "404: Not found", "Path: /x", tanpa header/nav.
- `about.html` — halaman nyata (trailing slash di URL asli).
- `contact.html` — halaman nyata (trailing slash di URL asli).
- Judul tab: homepage "Solstice Works 85 Today — 67.4% (27 November 2026)"; /pricing, /blog, /careers "404: Not Found"; /about "About Solstice Works 85"; /contact "Contact Solstice Works 85".

## §3 Homepage — hero (DATA LIVE, snapshot 27 Nov 2026)
- Header: logo "Solstice Works 85 Today", nav "Home", "Dams", "About", "Contact".
- Hero SEEN: besar "67%", label "TOTAL DAM Solstice Works 85", "Today is Friday, 27 November 2026", "Last updated: 27 November 2026", "The city's six major dams are 67.4% full, holding 605,760 ML of water.", "Down 0.4 pts this week", "Down 2.1 pts this month", "Down 13.7 pts vs last year", tombol "See all six dams" dan "Read the latest news".
- SEEN: "How much water is that?" + "About 242,304 Olympic swimming pools".
- H1 listing-only (teks biasa + catatan, BUKAN H1): "Solstice Works 85 — Kestrelkloof, Swiftvlei, Granite River, Wrenhoek and Stoneford combined storage at 67.4%".
- H2 listing-only (kemunculan pertama, teks biasa + catatan, BUKAN H2): "Solstice Works 85 Today".

## §4 Homepage — seksi
- H2 SEEN "The dams at a glance" + H3 SEEN: "Kestrelkloof", "Swiftvlei", "Granite River", "Wrenhoek", "Stoneford Upper", "Stoneford Lower".
- H2 listing-only "What the numbers mean" + H3 listing-only "Where do these numbers come from?", "How often are they updated?", "Why does the total sometimes not add up?", "Can I use this for official planning?" — teks biasa + catatan, BUKAN heading.
- H2 SEEN "How does this compare?" + H3 SEEN "vs last week" / "vs last month" / "vs last year" / "vs this time in 2025" + angka SEEN: "67.9% last week", "69.5% last month", "81.1% last year", "71.5% in 2025".
- H2 SEEN "Why the Solstice Works 85 look low" + H3 SEEN "Summer demand", "Winter rainfall", "A growing city" (diringkas: permintaan musiman, hujan musim dingin, pertumbuhan kota).
- H2 SEEN "Why dams sit so low" + H3 SEEN "Evaporation", "Sediment", "Demand".
- H2 SEEN "What moves the needle" + H3 SEEN "Inflow", "Evaporation", "Usage".
- H2 SEEN "Your water, your savings" (diringkas: cek pemakaian, hemat air, panduan/berita).
- H2 SEEN "Solstice Works 85's dams, up close" + H3 SEEN "Kestrelkloof Dam", "Swiftvlei Dam", "Granite River Dam", "Wrenhoek Dam", "Stoneford Upper Dam", "Stoneford Lower Dam".
- H2 SEEN "The big picture" — slider perbandingan satelit "2017 / 2025" SEEN, statis di screenshot, tidak digeser — panel berlabel.
- H2 SEEN "Explore other city resources"; H2 SEEN "Questions, answered"; H2 SEEN "Not sure where to start?"; H2 SEEN "Stay ahead of the water".
- Footer H2 SEEN "Solstice Works 85 Today".
- Panel newsletter persisten kanan-bawah (tidak memblokir tengah): SEEN "Want updates?" / "Get a short weekly note on Solstice Works 85's dam Solstice Works 85, rainfall and water news — no spam." / tombol "Subscribe" / "Or browse the latest updates below" / "Dismiss".
- Footer: email SEEN "hello@solsticeworks85.example"; "Independent, unofficial and not affiliated with the City of Solstice Works 85."; "Made with care in Solstice Works 85"; link "Home", "Dams", "About", "Contact", "Privacy", "Terms"; "© 2026 Solstice Works 85 Today". Tanpa alamat/telepon.

## §5 Sub-halaman
- /pricing — 404. H1 SEEN "404: Not found". Copy SEEN "Path: /pricing". StaticGen 404 hitam polos dengan logo "A" putih-pink; tanpa header/nav/copy lain.
- /about — nyata (trailing slash). H1 SEEN "A clearer view of Solstice Works 85's water." Eyebrow SEEN "ABOUT THIS SITE · A PERSONAL PROJECT". Copy SEEN: "This is a personal project, built to make it easier to understand how much water Solstice Works 85 has — and how quickly that picture changes." dan "Every Monday the City of Solstice Works 85 publishes its dam level report, and I turn it into charts, comparisons and short updates." Tanpa H2 SEEN di atas. Gambar satelit besar di bawah intro tampak sebagai area gelap/kosong + 1 gambar pending (§12).
- /blog — 404. H1 SEEN "404: Not found". Copy SEEN "Path: /blog". Layout sama seperti /pricing.
- /contact — nyata (trailing slash). H1 SEEN "Say hello." Eyebrow SEEN "CONTACT". Copy SEEN: "Questions, corrections or ideas for the site? I'd love to hear them." dan "Replies usually within a day or two." Email SEEN "hello@solsticeworks85.example". Tanpa H2 SEEN di atas.
- /careers — 404. H1 SEEN "404: Not found". Copy SEEN "Path: /careers". Layout sama seperti /pricing.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing; 0 tag `<video>` di HTML mentah.
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 2 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).
- Animasi: tidak ada autoplay video, gerakan carousel atau gerakan lain yang teramati antar screenshot, selain scroll normal dan panel header/newsletter yang persisten. Slider satelit "2017 / 2025" statis, tidak digeser. Durasi tidak ditebak.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Clean Sans, system-ui, sans-serif; Plex-style Mono, monospace; Display Serif, Georgia, serif.
- Transisi tersering di CSS: .18s ease; opacity .45s/.5s/.55s/.6s ease; stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1) .15s.
- Breakpoint: min-width 640px, 768px, 1024px, 1280px, 1536px; max-width 880px, 720px, 600px, 480px.
- `prefers-reduced-motion: reduce` ada (5 kemunculan).

## §8 Animasi — ringkasan
Bathtub fill 2s; blink 2s; scroll bounce 2,4s; tipjar burst .6s; weather drop 1,6s; sun pulse 4s; transisi tersering .18s; stroke-dashoffset 1,2s; 0 video; slider satelit statis.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Bathtub fill (bathtub-fill 2s cubic-bezier(.22,1,.36,1) .25s both) | 2 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 2 | Blink (blink 2s ease-in-out infinite) | 2 detik | ease-in-out infinite | Terverifikasi |
| 3 | Scroll bounce (scroll-bounce 2.4s ease-in-out infinite) | 2,4 detik | ease-in-out infinite | Terverifikasi |
| 4 | Tipjar burst (tipjar-burst .6s ease-out) | 0,6 detik | ease-out | Terverifikasi |
| 5 | Weather drop fall (wx-drop-fall 1.6s ease-in infinite) | 1,6 detik | ease-in infinite | Terverifikasi |
| 6 | Sun pulse (wx-sun-pulse 4s ease-in-out infinite) | 4 detik | ease-in-out infinite | Terverifikasi |
| 7 | Transisi tersering (.18s ease) | 0,18 detik | ease | Terverifikasi |
| 8 | Stroke-dashoffset (1.2s cubic-bezier(.22,1,.36,1) .15s) | 1,2 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Slider satelit "2017 / 2025" statis (tidak digeser, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 tag `<video>` di HTML mentah — tidak ada panel video.
- Iframe: 0 di listing; 0 di HTML mentah.
- Gambar: 2 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build); slider satelit dibangun sebagai panel berlabel.

## §10 Responsif
Breakpoint CSS: min-width 640px, 768px, 1024px, 1280px, 1536px; max-width 880px, 720px, 600px, 480px.

## §11 Catatan teknis
- Terminal OK: homepage 149.204 byte; situs StaticGen v4.16.19; CSS 3 file (about.d-UYA1oI.css 27.338 byte + granite-river-dam.Bw98aNHV.css 11.145 byte + index.DiKzNTlj.css 26.612 byte, total 65.095 karakter) + inline `<style>` 183 karakter.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 2 `<img>`; 0 literal "USD".
- Keyframes mentah (10): bathtub-fill, blink, scroll-bounce, tipjar-burst, tipjar-dot-1, tipjar-dot-2, tipjar-dot-3, tipjar-dot-4, wx-drop-fall, wx-sun-pulse.
- H1 mentah BERBEDA dari browser: mentah "Solstice Works 85 — Kestrelkloof, Swiftvlei, Granite River, Wrenhoek and Stoneford combined storage is 67% as of 27 November 2026." vs browser listing-only "…combined storage at 67.4%" — build mengikuti browser, lihat §12.

## §12 Perbedaan dan yang menunggu Moy
- **DATA LIVE (snapshot observasi 27 Nov 2026):** semua angka dam (67%, 67.4%, 605.760 ML, -0,4/-2,1/-13,7 pts, 67.9%/69.5%/81.1%/71.5%) adalah snapshot tanggal 27 Nov 2026 — angka akan berubah pada kunjungan berikutnya.
- H1 mentah berbeda dari browser (mentah "…is 67% as of 27 November 2026" vs browser listing-only "…at 67.4%") — build mengikuti browser (teks biasa + catatan, BUKAN H1).
- /about dan /contact hanya ada dengan trailing slash; /pricing, /blog, /careers StaticGen 404.
- Gambar satelit besar di bawah intro /about tampak sebagai area gelap/kosong + 1 gambar pending — dicatat; dibangun sebagai panel berlabel.
- Slider satelit "2017 / 2025" statis (tidak digeser) — dibangun sebagai panel, bukan slider interaktif.
