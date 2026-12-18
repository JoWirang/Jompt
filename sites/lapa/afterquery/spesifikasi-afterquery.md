# SPESIFIKASI REPLIKA — Halcyon Co Co (#793, Lapa, batch 159)

## 1. IDENTITAS
- Situs: Halcyon Co Co — https://halcyoncoco.example
- Nomor: #793 (fase 2 Lapa)
- Folder: `lapa/Halcyon Co Co/`
- Judul tab homepage: "Expert Data for Frontier AI - Halcyon Co Co"

## 2. RINGKASAN
Halcyon Co Co menjual data ahli untuk frontier AI. Homepage: hero H1 "We teach machines how experts think." dengan subheading tentang training pada pemikiran yang lebih baik, tombol "Get data" dan "See how we work", strip logo pelanggan (Northwind AI, Lumen Labs, Vertex AI Labs, Orbit Social, Atlas Mind, Riverbend Retail, Watchtower Data, Flowdesk, Brickfield, Cohesio, Quandary, Waypoint Router, Harmonia, Cognate), bagian problem/solution, empat produk (Coherence, Deep Research Evals, Deep Research Agent, RL Environments), statistik 6×/4×/70%/300+/90%+/98th Percentile, tiga artikel riset, banner careers, footer "Halcyon Co Co © 2026". SATU harga: "$35+ / hr" ("Average expert rate") — ditulis deskriptif "US dollar" di build. /pricing dan /about keduanya 404; /blog redirect ke /research (8 gambar pending, thumbnail hitam); /contact berisi hello@halcyoncoco.example; /careers "40 jobs" dengan hitungan departemen. TIDAK ADA cookie dialog, TIDAK ADA video/iframe. Hero muncul bertahap (H1 lalu subheading mid-reveal).

## 3. STRUKTUR NAVIGASI
- TIDAK ADA label nav yang tercatat di laporan (homepage langsung menampilkan eyebrow dan H1).

## 4. WARNA & TIPOGRAFI
- Warna (terminal): latar putih; teks hitam; TIDAK ADA warna aksen yang tercatat.
- Font (terminal): generic sans (sans), Georgia fallback (serif, var(--ff-serif)), generic monospace (mono).
- Ukuran teks (terminal): H1 font-serif, text-2xl, max-w-[28ch]; breakpoint 810 / 1200 (plus 40rem / 80rem / 96rem). prefers-reduced-motion: 9 aturan.
- Easing khas (terminal): --ease-brand: cubic-bezier(.23, .98, .56, 1).

## 5. URUTAN SECTION HOMEPAGE
1. Eyebrow "Expert Data for Frontier AI"; H1 "We teach machines how experts think."; subheading "The future of AI won't be trained on more data, it will be trained on better thinking."; tombol "Get data", "See how we work".
2. "Trusted by the world's most ambitious teams" + logo: Northwind AI, Lumen Labs, Vertex AI Labs, Orbit Social, Atlas Mind, Riverbend Retail, Watchtower Data, Flowdesk, Brickfield, Cohesio, Quandary, Waypoint Router, Harmonia, Cognate.
3. Problem (ringkasan): crowdsourced annotators, synthetic data, dan in-house experts masing-masing punya masalah; solusi: mengubah pekerjaan nyata menjadi training data.
4. Produk: "Coherence", "Deep Research Evals", "Deep Research Agent", "RL Environments" (deskripsi ringkas dari laporan — lihat §7).
5. Statistik: "6×" Higher win rate than average applicants; "4×" Less time to achieve target accuracy; "70%" Lower costs than building expert data in-house; "300+" Experts across data, code, & science; "90%+" Retention rates; "98th Percentile" average expert credentials.
6. Riset (3 artikel): "How To Solve Your RL Data Quality Problem: A Detailed Framework"; "When Self-Improvement Fails: Why RL Needs Genuine Curiosity"; "Beyond Self-Play: Why Frontier Models Need Human Expert Data".
7. Banner careers: "Come build the future of intelligence.", "View careers".
8. Footer: "Halcyon Co Co © 2026"; grup H2 "Lab", "Company", "Social", "Terms & Policies".

## 6. HARGA & STATISTIK
- SATU harga: "$35+ / hr" ("Average expert rate") — di build ditulis "$35+ / hr (US dollar)" (situs tidak menampilkan literal "USD"; 0 "USD" di HTML mentah; harga ini JS-rendered, tidak ada di HTML mentah — lihat §12).
- Statistik: 6× / 4× / 70% / 300+ / 90%+ / 98th Percentile (lihat §5 butir 5).

## 7. DETAIL HOMEPAGE
- H1: "We teach machines how experts think." (1 H1; di HTML mentah: font-serif text-2xl max-w-[28ch] — konsisten dengan browser; hero memakai inline style --stagger-i untuk reveal bertahap).
- H2: "AI researchers and enterprises are hitting walls with suboptimal data solutions.", "We turn real-world work into training data.", "Trusted by the world's most ambitious teams", "Lab", "Company", "Social", "Terms & Policies" (grup footer). Judul section produk/riset tampil sebagai teks display (level heading tidak dilabeli di page views laporan — ditulis sebagai H2 di build mengikuti urutan visual).
- Produk (deskripsi ringkas dari laporan): Coherence — produk data ahli; Deep Research Evals — evaluasi deep research; Deep Research Agent — agen deep research; RL Environments — lingkungan RL.
- Loading: hero muncul bertahap (blank → H1 → subheading mid-reveal). TIDAK ADA gambar pending/gagal yang dilaporkan di homepage. TIDAK ADA cookie dialog, TIDAK ADA video/iframe.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero reveal | hero muncul bertahap teramati di browser (H1 lalu subheading mid-reveal); animation aq-fade-up .45s var(--ease-brand) ada di CSS | --ease-brand: cubic-bezier(.23, .98, .56, 1) | terverifikasi |
| 2 | Marquee | keyframe aq-marquee ada di CSS (32s / 64s linear infinite); 0 pemakaian class aq-marquee di HTML mentah | linear | terverifikasi |
| 3 | Caret blink | animation aq-caret 1.15s step-end infinite ada di CSS | step-end | terverifikasi |
| 4 | Grow | animation aq-grow 6s linear forwards ada di CSS | linear | terverifikasi |
| 5 | Modal | aq-modal-backdrop .24s / aq-modal-pop .24s var(--ease-brand) ada di CSS | cubic-bezier(.23, .98, .56, 1) | terverifikasi |
| 6 | Transitions | transition opacity .3s–2s var(--ease-brand) ada di CSS | cubic-bezier(.23, .98, .56, 1) | terverifikasi |
| 7 | Video | 0 &lt;video&gt; di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 8 | Loader | 0 elemen loader di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 9 | Gambar pending (/research) | 8 gambar pending teramati di browser (/research, thumbnail/avatar hitam); tidak ada gambar gagal | tidak tercatat | terverifikasi |
| 10 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Get data", "See how we work", "View careers".
- Kartu produk (4) dan kartu artikel riset (3) sebagai panel berlabel.
- Statistik sebagai angka + label.
- TIDAK ADA form di homepage; TIDAK ADA cookie dialog; TIDAK ADA video/iframe.

## 9. SUBPAGE
- /pricing — 404. H1: "The page you are looking for can not be found". Teks: "This page has not been created yet, or the URL was typed incorrectly. Click here to return to the homepage." Tombol: "Return to homepage", "Get data". TIDAK ADA harga/produk/copy pricing.
- /about — 404, identik dengan /pricing (H1, teks, tombol sama). TIDAK ADA copy about.
- /blog — redirect ke /research. H1: "Data quality makes all the difference." Subheading: "Insights from building frontier data." Filter: All, Machine Learning, AI Safety, RL Environments, Expert Data, Post-Training, Agentic AI, Safety. Artikel: "How To Solve Your RL Data Quality Problem: A Detailed Framework" (4 min read, Nov 18, 2026); "Beyond Self-Play: Why Frontier Models Need Human Expert Data" (4 min read, Nov 5, 2026). 8 gambar pending; thumbnail dan avatar tampil hitam pekat; TIDAK ADA gambar gagal.
- /contact — H1: "Contact us". Teks: "We'd love to hear from you about how we can help with your AI data needs." "Email us at" hello@halcyoncoco.example; "Visit us at" Bayport, CA. Form: label Name, Company, Work email, Use case, Message; tombol "Send Message".
- /careers — H1: "Shape how AI learns." Teks: "Behind our exceptional training data is an equally exceptional team." Nama founding-team: Granite Partners, Meridian Advisory, Lane Street, Watchtower Data, VOLTAIC, Searchly, and top startups. "Search jobs", "All Jobs", "40 jobs". Job pertama: "Software Engineer - Applied AI", Bayport, Full-time, "Apply now". Departemen: Engineering (8), Growth (3), Internal Ops (6), Operations (12), Research (5), Revenue (5), Marketing (1). Benefit: Health insurance, 401(k), Daily meals, Commute covered, Wellness stipend.

## 10. FOOTER
- "Halcyon Co Co © 2026"; grup H2 "Lab", "Company", "Social", "Terms & Policies".

## 11. ALUR PENGGUNA
- Hero → logo pelanggan → problem/solution → produk → statistik → riset → banner careers → footer. /pricing dan /about → 404; /blog → /research; /contact → form; /careers → 40 jobs.

## 12. YANG BELUM PASTI
- Harga "$35+ / hr" TIDAK ADA di HTML mentah ("$35" dan "Average expert rate" 0×) — harga JS-rendered; build memakai nilai yang teramati di browser, ditulis deskriptif "US dollar".
- Class aq-marquee / aq-fade-up / aq-caret TIDAK ADA di HTML mentah (0×) — keyframe ada di CSS tapi class tidak dipakai di homepage HTML; dicatat di sini, bukan sebagai klaim pemakaian.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16.
- Koreksi Agot saat verifikasi (28 Nov 2026): dua H2 homepage ("AI researchers and enterprises are hitting walls with suboptimal data solutions." dan "We turn real-world work into training data.") dikembalikan ke build dari laporan inspeksi + raw HTML — draf awal sempat memakai H2 "The problem with today's training data" dan kalimat "Halcyon Co Co turns real-world work into training data — expert thinking, captured where it happens." yang TIDAK ada di laporan maupun raw HTML; keduanya sudah dihapus. Kalimat founding-team diperbaiki: "Searchly, and top startups" (dengan "and", sesuai laporan + raw HTML).
- TIDAK ADA cookie dialog, TIDAK ADA video/iframe di situs ini.
