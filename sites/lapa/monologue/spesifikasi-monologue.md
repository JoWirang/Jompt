# SPESIFIKASI REPLIKA — Alder Systems 98 (#842, Lapa, batch 169)

## 1. IDENTITAS
- Situs: Alder Systems 98 — https://aldersystems98.example
- Nomor: #842 (fase 2 Lapa)
- Folder: `lapa/Alder Systems 98/`
- Judul tab homepage: "Alder Systems 98 — Dictation, voice notes, and bot-free meeting notes"

## 2. RINGKASAN
Alder Systems 98 adalah aplikasi dikte dan catatan Mac/iOS, diposisikan bot-free: menu-bar app, transkripsi real-time, speaker labels, voice memo, meeting notes tanpa bot yang ikut. Use case: coding, team chat, messages, email, notes. Angka: 4.9 (App Store), 2M+ downloads, 200M+ words transcribed, 100+ languages, 4.7 (Mac App Store). Harga: banner Black Friday Pro yearly $144 → $100 tahun pertama (berakhir Selasa 1 Des 11:59 pm PT, countdown ~3d 20h 55m saat sampling); Free $0; Pro $100 tahun pertama, $144/tahun renewal, $12/bulan ditagih tahunan; bulanan $15/bulan; Plus $25/user/month (di /pricing). Video hero "Unable to play media." setelah reload. Logo "M" memantul (screensaver) di bawah footer. TIDAK ADA cookie banner di halaman mana pun. 1 &lt;video&gt;, 177 &lt;img&gt; di HTML mentah; 10 token "USD" — semuanya di JSON-LD (priceCurrency), bukan harga yang terlihat.

## 3. STRUKTUR NAVIGASI
- Header: logo "Alder Systems 98"; link Dictation, Notes, Pricing, About us, Contact.
- Footer: H2 "PRODUCT" (Dictation, Notes, MCP & API, Use cases, Gift Alder Systems 98, Compare), "RESOURCES" (Docs, Guides, Changelog, Blog), "COMPANY" (Pricing, About us, Contact), "POLICIES" (Terms, Privacy, Data privacy); X, LinkedIn; "© 2026 Alder Systems 98 All Rights Reserved."

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): background #282828; foreground #f2f0ed; card #313131; emerald #00bb7f; aksen #c5f8ff.
- Font (terminal): Alder Systems 98 Serif Book (display), Geist Mono (mono); file woff2 monologue_serif_book / geist_mono.
- Ukuran teks (terminal): type-title 80px desktop / 52px (mobile); font-size tersering 13px, 12px, 14px; radius tersering 8px, lalu 4px, 12px, 16px. Breakpoint: max-width 760/960/640; prefers-reduced-motion 18 aturan.
- Durasi/easing (terminal): default transition 150ms; duration classes 75/150/200/300/500/700ms; keyframes dictation-caret-blink 1.05s step-end infinite, dictation-testimonial-scroll 70s linear infinite, dictation-wave-flow 1.25s ease-in-out infinite alternate, dictation-listening-glow 1.4s ease-in-out infinite alternate, dictation-processing-spin 0.6s linear infinite, footer-dvd-core 0.56s ease-out, footer-dvd-hit-x/y 0.82s cubic-bezier(.16,1,.3,1), feature-app-orbit-clockwise 16s linear infinite paused, feature-language-scroll 32s linear infinite; easing tersering ease, ease-out, cubic-bezier(.23,1,.32,1).

## 5. URUTAN SECTION HOMEPAGE
1. Black Friday banner: "Alder Systems 98 Pro yearly: $144 $100 for your first year", "Offer ends Tuesday, December 1 at 11:59 pm PT", countdown ~3d 20h 55m.
2. Hero: H1 "Turn your talk into text."; ringkasan dikte bot-free; panel video hero ("Unable to play media." setelah reload).
3. "No notes app required."; "Dictation is for writers."; "Notes, cleaned up."; "Voice memos that think."; "A dictation app that gets out of your way."; "Alder Systems 98 lives in the menu bar, so it’s there before you even think to look."
4. "What Alder Systems 98 does best."; "Real time"; "Speaker labels"; "No bots, no transcripts you didn’t ask for."
5. "For work": use case coding, team chat, messages, email, notes — section pinned/scroll-driven, cycling Coding → Team chat → Messages → Email → Notes.
6. "Alder Systems 98 works everywhere you do."; "Works in every app"; "100+ languages"; "Works on every Apple device."
7. Testimoni: 21 nama (nama saja + panel "quote text not verified").
8. "Pricing": Free $0; Pro $100 tahun pertama, $144/tahun renewal, $12/bulan ditagih tahunan; bulanan $15/bulan.
9. "The full picture"; "Frequently asked questions".
10. "Alder Systems 98 in numbers": 4.9 App Store; 2M+ downloads; 200M+ words transcribed; 100+ languages; 4.7 Mac App Store.
11. "Built by Every"; "Say it. Done."
12. Footer (lihat §3) + screensaver logo "M" memantul di bawah footer.

## 6. HARGA & STATISTIK
- Harga: Free $0; Pro $100 (tahun pertama) / $144/tahun (renewal) / $12/bulan ditagih tahunan; bulanan $15/bulan; Plus $25/user/month (di /pricing); Black Friday Pro $144 → $100 tahun pertama, berakhir 1 Des 11:59 pm PT.
- Stats: 4.9 App Store; 2M+ downloads; 200M+ words transcribed; 100+ languages; 4.7 Mac App Store.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Turn your talk into text." (browser; H1 di HTML mentah "Think out loud." — lihat §12).
- H2: "No notes app required."; "Dictation is for writers."; "Notes, cleaned up."; "Voice memos that think."; "A dictation app that gets out of your way."; "Alder Systems 98 lives in the menu bar, so it’s there before you even think to look."; "What Alder Systems 98 does best." (berulang); "Real time"; "Speaker labels"; "No bots, no transcripts you didn’t ask for."; "For work"; "Alder Systems 98 works everywhere you do."; "Works in every app"; "100+ languages"; "Works on every Apple device."; "Pricing"; "The full picture"; "Frequently asked questions"; "Alder Systems 98 in numbers"; "Built by Every"; "Say it. Done."; footer "PRODUCT", "RESOURCES", "COMPANY", "POLICIES".
- Loading/blank: sering transient. Saat load pertama 6 gambar pending, termasuk preview hero 1000×553. Panel use-case (Slack/messages, email) menunjukkan area putih kosong besar di bawah header; section "Works on every Apple device." area hitam kosong besar saat gambar 1198×622 pending; "Works in every app" 23 gambar pending di satu sampling, ikon aplikasi tampil sebagai kotak putih kosong; gambar FAQ/"Built by Every" pending (1198×490, 147×41, 423×379). Satu sampling: 4 gambar unavailable (header 48×48 + tiga ikon 13×16) dan 11 pending. Ikon X/LinkedIn footer tampil sebagai lingkaran kosong saat gambar 18×18 dan 24×24 pending. Tidak ada section lain yang gagal render sebagai teks.
- Animasi/gerakan: countdown Black Friday berdetak turun; section use-case pinned/scroll-driven; logo "M" memantul di bawah footer (screensaver).
- Reload: satu reload dari footer; halaman kembali dengan URL dan judul yang sama, tetap di area footer, tanpa pesan error.
- Cookie banner: TIDAK ADA di homepage, setelah reload, atau sub-halaman mana pun.
- Video/iframe: 1 elemen video hero. Preview pertama: area putih besar di dalam border teal dengan kontrol pause; setelah reload kontrol "Unable to play media." dan disabled. TIDAK ADA iframe.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Black Friday countdown | countdown berdetak turun (terverifikasi observasi); interval tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Use-case pinned scroll | pinned scroll-driven, Coding → Team chat → Messages → Email → Notes (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Hero video | video hero "Unable to play media." setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Footer DVD screensaver | 0.56s / 0.82s / 1.86s (terukur di CSS: footer-dvd-core, hit-x/hit-y, caption) | ease-out / cubic-bezier(.16,1,.3,1) / steps(2,end) | terverifikasi |
| 5 | Dictation caret blink | 1.05s (terukur di CSS) | step-end infinite | terverifikasi |
| 6 | Testimonial scroll | 70s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Wave flow / listening glow | 1.25s / 1.4s (terukur di CSS) | ease-in-out infinite alternate | terverifikasi |
| 8 | Default transition | 150ms (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Duration classes Tailwind | 75 / 150 / 200 / 300 / 500 / 700ms (terukur di CSS) | tidak tercatat | terverifikasi |
| 10 | Pending images transient | gambar pending transient, 23 pending di "Works in every app" (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Countdown Black Friday: nilai statis "3d 20h 55m" (observasi saat sampling) + panel catatan.
- Screensaver logo "M": animasi gerak kiri-kanan di script.js (nilai script, bukan nilai situs).
- Panel video hero: "Unable to play media." (bukan player).
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — live. Title "Pricing — Monthly and Annual Billing | Alder Systems 98". H1 "Alder Systems 98 pricing". H2: "Free trial", "Pro", "Plus", "Frequently asked questions", "Questions". Harga (tab yearly): Free trial $0; Pro $100 tahun pertama, $144/tahun renewal, $12/bulan ditagih tahunan; Plus $25/user/month, "Billed monthly". Teks intro: Pro bulanan $15/month. 4 gambar decoded, 0 pending, 0 unavailable saat sampling.
- /about — live. Title "About Alder Systems 98". H1 "We build tools for people who think out loud." H2: "We exist to help people think out loud.", "Our team", "Advisors", "Values". Ringkasan: dibangun oleh Every; section tim, advisor, values. 4 gambar decoded, 0 pending, 0 unavailable.
- /blog — live. Title "Blog". H1 "Blog". H2 "All posts". 5 post: "The meeting after the meeting", "Alder Systems 98 1.5: voice memos that think", "Alder Systems 98 1.4", "Alder Systems 98 1.3: better conversations, cleaner notes", "Alder Systems 98 1.1: the first thing we ever shipped", tanggal 28 Okt–4 Nov 2026, penulis termasuk Vivek Nair, Jacky Zhao, Dan B.
- /contact — live. Title "Contact Alder Systems 98". H1 "Contact Alder Systems 98". H2: "Product and account support", "Privacy and security", "Developers and business inquiries", "Company". Email: hello@aldersystems98.example, hello@aldersystems98.example, hello@aldersystems98.example, hello@aldersystems98.example; alamat "Alder Systems 98 Inc. 920 Broadway Floor 15 New York NY 10010 USA".
- /careers — 404. Title "Alder Systems 98 — Dictation, voice notes, and bot-free meeting notes" (memakai title homepage; URL tidak redirect). H1 "We couldn't find that page." H2 "Useful places to continue". Teks "The address may have changed, or the page may no longer exist." Link: Alder Systems 98 homepage, Pricing, Documentation, Agent discovery index, Contact support. Footer halaman ini tidak mencantumkan link Careers di bawah Company (hanya About us dan Contact).

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /pricing, /about, /blog, /contact live; /careers 404; tanpa redirect.

## 12. YANG BELUM PASTI
- H1 di HTML mentah "Think out loud." BERBEDA dengan H1 browser "Turn your talk into text." — build mengikuti H1 browser.
- 10 token "USD" di HTML mentah semuanya di JSON-LD (Offer priceCurrency) — bukan harga terlihat; harga terlihat memakai "$"; build memakai "$" apa adanya.
- Tanggal per post blog tidak tercatat satu per satu (hanya rentang 28 Okt–4 Nov 2026).
- Nama anggota tim / advisor / isi values di /about tidak tercatat di laporan.
- 1 &lt;video&gt; di HTML mentah; 177 &lt;img&gt;; 0 iframe; 0 "cookie"; 0 "loader".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13.
