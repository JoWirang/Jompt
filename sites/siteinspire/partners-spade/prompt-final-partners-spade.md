# PROMPT FINAL — partners-spade (#903, SiteInspire, batch 181)

Replika 1:1 homepage Partners & Beacon Labs 88 (https://beaconlabs88.example) + 5 sub-halaman (semuanya 404 Apache polos yang identik), dari laporan inspeksi visual batch 181 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni. PENTING: homepage TIDAK ADA heading sama sekali (tanpa H1/H2/H3) — "Partners & Beacon Labs 88" + "Brand [kata berputar]" adalah elemen generik, bangun sebagai display text BUKAN heading. Kelima sub-page adalah 404 Apache polos — bangun apa adanya, JANGAN invent 404 bermerek.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs88.example — dicek terminal 28 Nov 2026, homepage 2.200 byte (HTTP 200), 1 file CSS eksternal (app.3b3f7aa5.css, 94.026 byte), tanpa blok &lt;style&gt; inline. Homepage adalah aplikasi Vue: #app kosong di HTML mentah, semua konten di-render JS.
- Font: stack Tachyons (avenir next/avenir/helvetica...), Haas Grot Disp R 65, Bodoni MT, Calisto MT; file woff2 bernama hash (061ef84a.woff2, 6417ca33.woff2).
- Warna token: tidak tercatat (tidak ada token warna bernama di CSS yang dicek).
- Durasi & easing: TIDAK ADA @beaconlabs88; TIDAK ADA animation shorthand. Transisi: opacity .15s ease-in (×8), color .15s ease-in, opacity .15s ease-out, transform .25s ease-out / ease-in-out, all .5s cubic-bezier(.165,.84,.44,1), opacity .5s cubic-bezier(.165,.84,.44,1), background-color .15s ease-in-out.
- Layout & mobile: breakpoint 30em, 60em, 992px.
- H1 mentah: 0; 0 &lt;video&gt;; 0 &lt;iframe&gt;; 0 &lt;img&gt; di HTML mentah; 0 USD.
- Yang BELUM TERAMATI: durasi rotasi kata "Brand [kata]" (JS-driven, tidak ada di CSS); token warna bernama.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih, teks gelap #111, font avenir next/avenir/helvetica; teks besar 64px; halaman 404 memakai serif Georgia default Apache di atas putih.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Partners & Beacon Labs 88 homepage (beaconlabs88.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy.

HOMEPAGE (index.html, title "Partners & Beacon Labs 88"):
- Header: wordmark "Partners & Beacon Labs 88" (paragraph, top left) + link "Contact" (top right, points to contact.html).
- Large display text (paragraphs, NOT headings): "Partners & Beacon Labs 88" then "Brand Identity." + note panel (the large visible text is held in generic elements, not headings: the page structure exposed no H1, H2 or H3 elements at all; the second word after "Brand" rotates — terms seen were "Identity.", "Books & Films.", "Culture.", "Retreats." and "Environments."; the full cycle was not exhaustively captured, so other terms may exist; no durations were measured).
- Labelled photo panel — portrait photograph (alt text "Andy Beacon Labs 88"): a man in a dark suit against a reddish-brown background; on first load it was pending and the area was blank white, from the next view onwards it was decoded and rendered.
- Note panel (the homepage is exactly one viewport high: six 0.7-screen scroll attempts left the view unchanged, with no scrollbar visible and no further sections or footer appearing; there is no visible navigation menu, search, or footer; no paragraphs, introductions, or body copy were observed).
- NO footer, NO contact details, NO cookie banner anywhere.

404 PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — all identical, title "404 Not Found"):
- Plain unbranded Apache error page (white background, default serif text): H1 "Not Found" + "The requested URL was not found on this server." + "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443" + note panel (this is the plain, unbranded Apache error page returned for this address — not a site-designed 404 page; no other headings, copy, links, images, or navigation were present, and there is no live content at this address).

H1 counts: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity | .15s (terukur di CSS) | ease-in (terukur di CSS) | Terverifikasi |
| 2 | Transisi color | .15s (terukur di CSS) | ease-in (terukur di CSS) | Terverifikasi |
| 3 | Transisi transform | .25s (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 4 | Transisi all | .5s (terukur di CSS) | cubic-bezier(.165,.84,.44,1) (terukur di CSS) | Terverifikasi |
| 5 | Kata berputar "Brand [kata]" | tidak tercatat (JS-driven Vue, tidak ada durasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Tidak ada @beaconlabs88 di CSS | tidak ada @beaconlabs88 di CSS (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 7 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 8 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 9 | 0 &lt;img&gt; di HTML mentah | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 0 &lt;h1&gt; di HTML mentah | 0 &lt;h1&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
