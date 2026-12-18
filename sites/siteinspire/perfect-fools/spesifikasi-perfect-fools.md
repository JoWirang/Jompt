# Spesifikasi — Halcyon Co 10 (#896, SiteInspire, batch 180)

Replika 1:1 homepage Halcyon Co 10 (https://halcyonco10.example) + 5 sub-halaman, dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Halcyon Co 10 — agensi kreatif (Stockholm + Madrid). Judul tab: "Halcyon Co 10 – Growing People and Brands".
- Homepage: hero H1 "The Halcyon Co 10 in the room", video hero (Swedish Football Association), intro "Born on April fool's day, 2001…", News feed (4 item), video + H1 "Less shit. More soul.", services ("Mix-and-match: a design system that does everything"), marquee "WorkWorkWork" + 4 kartu work (tidak render di browser), H1 "More Work", awards "Humble brag", "More News", H1 "Get in touch!" + kontak email.
- Sub-halaman: /about LIVE (judul tampil "About" level tidak pasti + H2 intro); /pricing, /blog, /contact, /careers semuanya 404 template sama ("404 - Not found", "This page could not be found.", "Continue to the Homepage") TANPA H1/H2.
- TIDAK ADA cookie banner. TIDAK ADA harga. TIDAK ADA testimoni. Footer: hello@halcyonco10.example + hello@halcyonco10.example, alamat Stockholm + Madrid, TIDAK ADA telp.

## §2 Navigasi
- Header: logo "Halcyon Co 10", tautan About, Work, Contact.
- Footer: "Born in Stockholm. Raised in Madrid." + alamat + dua email.

## §3 Homepage
- H1: "The Halcyon Co 10 in the room" — struktur memberi fragmen "TheFools" / "in theroom"; HTML mentah: "The Halcyon Co 10<br>in the&nbsp;room". Dibangun dari fragmen itu.
- Video hero: panel video (caption "Swedish Football Association"); pertama load area hero berupa persegi panjang abu-abu muda kosong tanpa frame video; setelah reload muncul frame video (pemain sepak bola berseragam Swedia). Tidak diputar.
- Overlay "THE ROOM" sebagian tertutup pada tampilan yang disampling.
- H3: "Born on April fool's day, 2001, in Stockholm. We are a bunch of dedicated, slightly insane and very talented people…" + H3 "(Imagine all of our brilliant and talented colleagues crammed into one giant group photo.)"
- Intro (diringkas): agensi membantu brand tumbuh lewat kreativitas, strategi, dan desain; kantor + orang di Stockholm dan Madrid.
- H1 "News feed" + 4 H2 berita: "Halcyon Co 10 Madrid is open!", "Elon Musk's Space X rocket ship blew up again in a huge fireball – but is that a bad thing?", "Innovation: the new fool's gold?", "A brand-new concept for a new brand". Tombol "Find out more", "See all our news".
- Satu gambar berita sempat pending di bagian bawah pada satu tampilan (hanya strip tipis terlihat, sisa area putih kosong); pending bersifat transient loading, bukan bukti gagal.
- Video panel sebelum "Less shit. More soul."; H1 "Less shit. More soul." (reveal-style, muncul saat scroll; durasi tidak diukur).
- Video panel sebelum seksi services; H2 "Mix-and-match: a design system that does everything".
- Marquee "WorkWorkWork"; 4 kartu work dari nama link struktur saja (Casino – Ha så kul!; Oddset – The Jinx; Polarbröd – Say hello to Norrlands-Leväjn; Oddset – Allt var inte bättre förr) + panel catatan (kartu tidak render di browser, area teal kosong, hanya "More Work" terlihat). H1 "More Work".
- H1 "Humble brag" (awards); H1 "More News".
- H1 "Get in touch!" + H2 "New biz enquires" (hello@halcyonco10.example) + H2 "General" (hello@halcyonco10.example).

## §4 /pricing — 404
- Teks tampil: "404 - Not found", "This page could not be found.", tautan "Continue to the Homepage". TIDAK ADA H1/H2 yang ter-tag. Dibangun sebagai display text.

## §5 /about — LIVE
- Judul tampil "About" level tidak pasti (bukan heading di struktur) — dibangun sebagai display text, BUKAN H1.
- H2 intro: "Born on April fool's day, 2001, in Stockholm, Sweden. We have become 70+ people who share one thing: We don't think you're ever done growing."
- Copy About (diringkas): pertumbuhan, orang, dan pekerjaan agensi. Tidak ada heading top lain yang disampling.

## §6 /blog — 404
- Sama seperti §4: "404 - Not found", "This page could not be found.", "Continue to the Homepage". TIDAK ADA H1/H2.

## §7 /contact — 404
- Sama seperti §4: "404 - Not found", "This page could not be found.", "Continue to the Homepage". TIDAK ADA H1/H2.

## §8 /careers — 404
- Sama seperti §4: "404 - Not found", "This page could not be found.", "Continue to the Homepage". TIDAK ADA H1/H2.

## §9 Animasi & timing
- Lightbox: zoom-in .4s, zoom-out .4s, show-content-image .4s, turn-on-visibility .25s/.35s/.4s forwards, turn-off-visibility .25s/.35s/.4s (semua dari CSS inline).
- Transisi opacity .2s ease (CSS inline).
- Marquee "WorkWorkWork" (Semplice): tidak ada durasi animasi di CSS (JS-driven) — durasi tidak diketahui.
- Reveal "Less shit. / More soul." saat scroll: durasi tidak diukur.
- 9 <video> di HTML mentah (loop autoplay muted); browser hanya menunjukkan 3 region "Video Player".

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | Lightbox zoom-in | .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 2 | Lightbox zoom-out | .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 3 | Show-content-image | .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 4 | Turn-on-visibility | .25s / .35s / .4s forwards (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 5 | Turn-off-visibility | .25s / .35s / .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 6 | Transisi opacity | .2s (terukur di CSS inline) | ease (terukur di CSS inline) | Terverifikasi |
| 7 | Marquee "WorkWorkWork" | marquee, durasi tidak diketahui (JS-driven Semplice, tidak ada durasi di CSS) (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 8 | Reveal "Less shit. / More soul." | reveal saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 9 | 9 <video> di HTML mentah | 9 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 11 <h1> di HTML mentah | 11 <h1> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: 3 region "Video Player" di browser (hero + sebelum "Less shit." + sebelum services); 9 <video> di HTML mentah. Semua sebagai panel berlabel; tidak ada yang diputar.
- Gambar: kartu work tidak render di browser (area teal kosong); gambar berita sempat pending (transient).
- Iframe: 0 di browser dan di HTML mentah.

## §11 Form & kontak
- Tidak ada form di halaman yang diobservasi.
- Kontak: hello@halcyonco10.example (new business), hello@halcyonco10.example (general). Alamat: Regeringsgatan 109 - 11139 Stockholm - Sweden; López de Hoyos 135 - 28002 Madrid - Spain. TIDAK ADA nomor telepon.

## §12 Catatan & temuan
- RAW vs BROWSER (menunggu Moy): (1) 9 <video> di HTML mentah vs 3 region "Video Player" di browser; (2) 11 <h1> di HTML mentah vs 7 H1 homepage di browser (duplikat mobile/desktop); (3) H1 mentah "Less shit, more results." vs H1 browser "Less shit. More soul." — build mengikuti browser, varian mentah dicatat di sini saja.
- /about judul "About" level tidak pasti — dibangun sebagai display text, bukan H1.
- Kartu work tidak render di browser — dibangun dari nama link struktur saja + panel catatan.
- TIDAK ADA mata uang "USD" di situs ini (0 di HTML mentah).
- H1 per halaman: index 7, pricing 0, about 0, blog 0, contact 0, careers 0.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8.
