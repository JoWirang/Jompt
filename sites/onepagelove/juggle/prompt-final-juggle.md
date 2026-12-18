# Prompt Final — Lumen Craft 21 (Batch 199)

## Informasi situs
- Nomor: #995
- Situs: Lumen Craft 21 — lumencraft21.example
- Sumber: OnePageLove
- Judul tab: homepage "Lumen Craft 21 — No-bot AI meeting notes and client tasks for fractionals"; kelima sub-halaman "Page not found — Lumen Craft 21".
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada redirect; tiap URL akhir sama dengan URL yang diminta.

## Struktur halaman
- index.html: homepage putih/biru terang (logo merah "Lumen Craft 21↑" + tombol merah "GET EARLY ACCESS →"; H1; H2 urut lengkap; testimoni nama saja; klien; statistik 40%; FAQ; ABOUT Lumen Craft 21; footer; bar sticky bawah).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 biru terang yang sama (H1 "NOTHING HERE.", "404" kecil kiri atas, 2 tombol).
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Atas: logo merah "Lumen Craft 21↑" kiri atas, tombol merah "GET EARLY ACCESS →" kanan atas. Tidak ada nav link lain di header.
- H1 "YOU DIDN'T LEAVE CORPORATE TO DROWN IN ADMIN."; "FOR CONSULTANTS, FRACTIONAL LEADERS, AND SOLO OPERATORS".
- Tombol/copy: "SEE Lumen Craft 21 IN MOTION ↓", "WATCH A REAL CALL BECOME TASKS, FILED TO THE RIGHT CLIENT", "JOIN Lumen Craft 21 — GET EARLY ACCESS", "HUNDREDS OF OPERATORS ON THE WAITLIST", "Show 5 more", "Talk to Lumen Craft 21", "Add 3 tasks", "Snooze 1h", "Done", "PRIVATE BETA", "GET EARLY ACCESS →".
- H2 (urutan lengkap): "THIS IS Lumen Craft 21", "LISTENS TO YOUR CALLS.", "WRITES THE NOTES.", "KEEPS THE WORK GOING.", "SOUND FAMILIAR?", "BUILT AROUND CLIENTS, NOT CALLS.", "NO BOT. JUST YOU.", "MEETING DONE.", "TALK TO Lumen Craft 21 ANYTIME.", "NOTHING SLIPS. EVER.", "GET A DAY BACK.", "QUESTIONS, ANSWERED." (label "FAQ" di listing), "ABOUT Lumen Craft 21".
- "NO FRICTION" / "NO MISSED FOLLOW-UP" terlihat tapi level TIDAK terkonfirmasi — dibangun sebagai teks biasa + panel catatan.
- Copy panjang DIRINGKAS: Lumen Craft 21 adalah asisten AI no-bot dan privacy-first untuk konsultan, fractional leader, dan solo operator — mendengarkan panggilan dari perangkat, mengarsipkan catatan dan tugas di bawah klien yang tepat, mengingatkan apa yang berikutnya, menghasilkan ringkasan dan aksi saat meeting berakhir, mengubah voice brain-dump antar meeting menjadi tugas bertag dan terjadwal, dan mengatur pengingat. "SOUND FAMILIAR?" adalah checklist masalah multi-klien, meeting beruntun, dan janji yang terlupakan.
- Demo: 1 iframe ("Lumen Craft 21 in motion" — area demo hitam besar + kartu "Action items ready") — dibangun sebagai panel iframe berlabel. 0 video di listing browser.
- Klien: Moonshot, True North, Zenith, Blue Horizon (jumlah 4, 3, 3).
- "GET A DAY BACK." — solo operator menghabiskan hingga 40% minggu untuk kerja non-billable (statistik, dibangun apa adanya).
- Testimoni NAMA saja: Dan K., Marcus T., Elena R. + panel "quote text not verified". Judul area testimoni HANYA dari listing ("BETA USERS — THE BEST IN THE BUSINESS DON'T DO ADMIN. THEY Lumen Craft 21 IT."; listing awal "FRACTIONAL LEADERS TRUST Lumen Craft 21" — level TIDAK terkonfirmasi) — dibangun sebagai teks biasa + panel catatan, kedua varian dicatat.
- "ABOUT Lumen Craft 21" — pendiri Gev dan Rashel; private by default, tidak pernah dilatih dari data pengguna.
- TANPA harga (FAQ "How much does Lumen Craft 21 cost?" tidak dibuka — TIDAK ada klaim harga). TANPA email/alamat/telepon.
- Footer: "PRODUCT — How Lumen Craft 21 Works, About Lumen Craft 21"; "LEARN — Resources Library, FAQ"; "COMPANY — Contact Us, LinkedIn, Privacy Policy"; "© 2026 Lumen Craft 21".
- Bar bawah sticky "PRIVATE BETA" + "GET EARLY ACCESS →" (tetap terlihat saat scroll, tidak memblokir konten — dibangun + panel catatan).
- Marquee berulang (durasi TIDAK diukur di browser): "JOIN Lumen Craft 21 — GET EARLY ACCESS / HUNDREDS OF OPERATORS ON THE WAITLIST", "UNTIL NOW", "NO NOTES. NO TAGGING. NO CLEANUP.", "BUILT BY FRACTIONALS FROM" + logo Amazon, DoorDash, Google, Netflix (dari listing).
- Reload mengembalikan posisi scroll ke "ABOUT Lumen Craft 21" / footer, bukan ke atas.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 biru terang yang sama — H1 "NOTHING HERE.", "404" kecil kiri atas, "Sorry — this page went on a coffee break and never came back.", "Let's get you back to somewhere useful.", tombol "BACK TO THE HOMEPAGE" + "OR START AT RESOURCES →". Tidak ada header, footer, navigasi, atau konten halaman di atasnya.

## §8A — Durasi dan easing animasi (10 baris; filled 9/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 7 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (0 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (2 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Marquee berulang | 12 detik linear infinite (ps-marquee, terukur di CSS; strip marquee horizontal lain durasinya tidak diukur) | linear (terukur di CSS) | Terverifikasi |
| 6 | Bar sticky "PRIVATE BETA" | tidak tercatat (bar sticky tetap terlihat saat scroll, tidak memblokir konten, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi huruf/demo/FAQ (CSS) | 0,52 detik (hs-letter-juggle) / 0,26 detik (demo-check-draw) / 0,32 detik (faq-reveal) (terukur di CSS) | cubic-bezier(.16, 1, .3, 1) (--ease-out, terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS) | 0,18 detik cubic-bezier(.2, .6, .2, 1) (--transition, terukur di CSS) | cubic-bezier(.2, .6, .2, 1) (terukur di CSS) | Terverifikasi |
| 9 | Banner cookie | tidak ada banner cookie (terverifikasi) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 9/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 185.700 byte; 3 file CSS (alpha-agreement.E_jPmHcc.css 8.756 byte + alpha-agreement.inkn0bkn.css 27.470 byte + index.Rm53dRo_.css 124.117 byte), total 160.340 karakter.
- Jumlah mentah: 7 `<video>`, 0 `<img>`, 1 `<h1>`, 2 `<iframe>`. Literal "USD": 0 kali.
- Keyframes terukur (72 nama): ps-marquee 12 detik linear infinite; blink 4 detik infinite; letterbob 5 detik ease-in-out infinite; nbRecpulse / nbmRec 2,4 detik ease-out infinite; nbSw / nbmSw 1 detik ease-in-out infinite; mdShimmer 1,3 detik ease-in-out infinite; mdBlink 0,9 detik steps(1) infinite; hs-letter-juggle 0,52 detik; jl-hop 0,48 detik; faq-hop 0,48 detik; faq-reveal 0,32 detik cubic-bezier(.16, 1, .3, 1); demo-check-draw 0,26 detik cubic-bezier(.2, .7, .3, 1); demo-step-press 0,34 detik cubic-bezier(.16, 1, .3, 1); demo-curtain 0,65 detik cubic-bezier(.22, 1, .36, 1); mn-arrive 0,26 detik cubic-bezier(.22, 1, .36, 1); bm-land 0,36 detik cubic-bezier(.34, 1.3, .5, 1); bm-stamp 0,32 detik cubic-bezier(.34, 1.56, .5, 1); ft-legal-toss 0,78 detik linear.
- Transition terukur: --transition 0,18 detik cubic-bezier(.2, .6, .2, 1); easing tersering ease (103 kali), lalu ease-out (52 kali); --ease-out cubic-bezier(.16, 1, .3, 1); --ease-surface cubic-bezier(.22, 1, .36, 1).
- Font: "Acme Gothic Black", "Acme Gothic SemiBold", "Helvetica Now Display Cn", Newsreader, Geist.
- Breakpoint: max-width 47.99em, min-width 48em / 56em / 64em / 72em; prefers-reduced-motion: reduce (20 aturan).
- Yang BELUM TERAMATI: durasi strip marquee horizontal (tidak ada keyframes marquee horizontal di CSS yang dibedah); durasi video demo/testimoni (video tidak diputar); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 7 `<video>`, 0 `<img>`, 1 `<h1>`, 2 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Video mentah: 4 video demo "nobot" (t10.mp4 dan t4.mp4, masing-masing 2 slot, muted autoplay loop) + 3 video potret testimoni (t1 Dan K., t2 Marcus T., t3 Elena R., role="img") — browser listing melaporkan 0 video.
- Iframe mentah: 2 (desktop /demo/ + mobile /demo-mobile/ dari demo yang sama) — browser listing melaporkan 1 iframe ("Lumen Craft 21 in motion").
- H1 mentah cocok dengan browser (aria-label "You didn’t leave corporate to drown in admin.", huruf per-span).
- Judul area testimoni: 2 varian listing — level tidak terkonfirmasi, dibangun sebagai teks biasa.
- Reload mengembalikan posisi scroll ke "ABOUT Lumen Craft 21" / footer, bukan ke atas.
