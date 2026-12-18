# Spesifikasi — Signal Press House (batch 213, #1064)

Situs: https://signalpresshouse.example — majalah design engineering (OnePageLove).
Sumber: laporan inspeksi visual batch 213 (`inspeksi-visual-batch213-2026-11-29.md`, bagian #1064).

## §1 Ringkasan
Majalah design engineering "Signal Press House" oleh Jakub Krehel: hero demo interaktif dengan label anotasi, seksi About, arsip issue, fitur, AI, About me, testimoni (nama saja), pricing (Monthly $11.99, Yearly $79.99, Lifetime $299), newsletter, FAQ. Kelima sub-halaman adalah halaman 404 yang sama. Tanpa video/iframe di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Page not found" + "The page you’re looking for doesn’t exist." + tombol "Return home", latar pucat, ikon dokumen kecil.
- Judul tab keenam halaman sama: "Signal Press House › Design Engineering Signal Press House".

## §3 Homepage — top dan hero
- Navigasi atas: "Signal Press House", "Issues", "Free issues", "Pricing", lalu "Log in" dan tombol biru "Subscribe".
- Hero: demo interface interaktif dengan label anotasi "x-height", "294 × 58", "font-libre-baskerville", "32 px"; di bawah demo: "by Jakub Krehel" dan tombol biru "Subscribe Now".
- H1 "Signal Press House" / "The Design Engineering Signal Press House" — SEEN (H1 mentah hanya "Signal Press House"; subjudul tidak ada di HTML mentah — lihat §12).
- Copy SEEN: "I think a lot about what makes an interface feel great.", "Read by 1566 designers, engineers and product people.", "The details that make the difference.".
- Demo hero interaktif dengan kontrol bergaya slider — dibangun sebagai demo dengan slider ukuran font (bergerak hanya saat input, tanpa animasi berwaktu).

## §4 Homepage — bawah hero dan footer
- H2 SEEN: "What makes an interface feel great?", "About Signal Press House", "What you'll get", "Built for the age of AI", "Every issue so far", "About me", "Still unsure?", "Start building great Signal Press House today", "Get 2 free issues, and the full Interface Cheat Sheet.", "Frequently asked questions".
- H3 SEEN (judul issue): "Building an agent-first design system" (Issue 21, Nov 2026), "It's the era of personal software" (Issue 20), "Can you tell the difference?" (Issue 19), "The Interface Cheat Sheet" (Issue 18). Hanya 4 judul issue terbaru yang terlihat; daftar lengkap arsip tidak tercatat.
- H3 SEEN (fitur): "New issue every month", "Interactive demos", "Source code", "Agent skills", "Resources", "Private Discord".
- H3 SEEN (AI): "Signal Press House agent", "Issues agents can read", "Review your work" (sebagian di kaki screenshot).
- H3 SEEN (pricing): "Monthly", "Yearly", "Lifetime".
- Harga SEEN: Monthly $11.99/month; Yearly $79.99/year + "5 months free"; Lifetime $299 one-time. Semua kartu menampilkan daftar fitur yang sama.
- Ringkasan seksi: About — majalah untuk desainer dan engineer yang ingin memahami dan membangun interface dengan baik, dengan platform kustom untuk artikel interaktif, ilustrasi dan kode; What you'll get — issue bulanan dengan demo interaktif, source code, agent skills, resources dan komunitas Discord privat; AI — agen yang bisa membaca issue dan mereview pekerjaan pembaca; About me — latar belakang penulis di design engineering + ajakan menghubungi; newsletter — dua issue gratis + cheat sheet ditukar alamat email, tanpa spam.
- Testimoni: nama saja (SEEN) — Julius Peschard, Raul Dronca, Jakub Antalik, Alessandro Latour, Luke Shiels, Vu Minh Hieu, Karl Grossmann, Eduardo Amaral; teks kutipan TIDAK dikutip dan tidak dibangun. Tidak ada heading yang terlihat untuk seksi testimoni — label "Testimonials" dibangun sebagai teks biasa.
- FAQ: 6 pertanyaan SEEN ("How does the subscription work?", "Can I expense my subscription?", "Can I cancel anytime?", "What happens if I miss an issue?", "Can I read on any device?", "Do I get access to all past issues?"); jawaban TIDAK tercatat — dibangun "Answer not recorded".
- Footer: "Privacy Policy", "Terms of Service", "llms.txt", "© 2026", wordmark "Signal Press House" besar dan pudar di bawah. Email "hello@signalpresshouse.example" SEEN di bagian About me, BUKAN di footer. Tanpa alamat dan tanpa telepon.

## §5 Sub-halaman
- Kelima sub-halaman adalah halaman 404, bukan halaman nyata: layout terpusat yang sama di latar pucat, ikon dokumen kecil, H1 "Page not found", copy "The page you’re looking for doesn’t exist.", tombol "Return home". Tanpa H2.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 19 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build); 0 pending dan 0 unavailable di tampilan yang dicek (jumlah ter-decode bervariasi per viewport, 0–6).
- Animasi: tidak ada video, autoplay, atau elemen bergerak yang teramati di screenshot diam; hero adalah demo interaktif dengan kontrol slider, tetapi tidak ada gerakan/perubahan antar screenshot dan tidak ada durasi yang ditebak.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: berkeleyMono (+ Fallback); heldane (+ Fallback), Georgia, serif; interVariable.
- `--default-transition-duration:.15s` di CSS situs. Kelas duration-100/150/200/300/400/500/800/1000. Easing tersering ease (65×), ease-out (18×), ease-in-out (5×); cubic-bezier(.4, 0, .2, 1), cubic-bezier(.22,1,.36,1), cubic-bezier(0, 0, .2, 1), cubic-bezier(.4, 0, .6, 1).
- Warna tema: #fcfcfc (light) / #101010 (dark).
- Breakpoint: min-width 40rem / 48rem / 64rem / 80rem / 85rem / 102.5rem. Radius tersering pill (2147483647px), 4px, .375rem, 1rem.
- `prefers-reduced-motion: reduce` ada (4 aturan).

## §8 Animasi — ringkasan
Caret blink 1s; pulse 2s; enter .9s; tip rotate .6s; clip progress 8s; paint flash .3s; transisi default .15s; tanpa gerakan teramati di browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Caret blink (caret-blink 1s ease-in-out infinite) | 1 detik | ease-in-out infinite | Terverifikasi |
| 2 | Pulse (pulse 2s cubic-bezier(.4,0,.6,1) infinite) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 3 | Enter (.9s both enter) | 0,9 detik | tidak dinyatakan | Terverifikasi |
| 4 | Tip rotate (.6s forwards tipRotateBackward/Forward) | 0,6 detik | tidak dinyatakan | Terverifikasi |
| 5 | Clip progress (perf-clip-progress 8s linear infinite) | 8 detik | linear infinite | Terverifikasi |
| 6 | Paint flash (perf-paint-flash .3s ease-out) | 0,3 detik | ease-out | Terverifikasi |
| 7 | Tip circle (transition transform var(--tip-circle-duration) ease) | 0,8/1,2 detik (var) | ease | Terverifikasi |
| 8 | Transisi default (--default-transition-duration:.15s) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Transisi transform/scale/opacity (.2s ease-out) | 0,2 detik | ease-out | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 19 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: min-width 40rem / 48rem / 64rem / 80rem / 85rem / 102.5rem.

## §11 Catatan teknis
- Terminal OK: homepage 801.033 byte; 4 file CSS (2ihykagwcedc4.css 551 byte + 38py3d23qo84l.css 219.948 byte + 3ws3tcs_83ncr.css 3.294 byte + 3xc6x0qzz9z03.css 443 byte, total 224.236 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 19 `<img>`; 10 literal "USD" (semuanya di JSON-LD: Monthly 11.99, Yearly 79.99, Lifetime 299 — §12 saja, build harga memakai "$" apa adanya).
- Keyframes mentah: caret-blink, enter, pulse, tipRotateBackward, tipRotateForward. `--animate-caret-blink:caret-blink 1s ease-in-out infinite`; `--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite`; `--tip-circle-duration:.8s` / `1.2s`. `prefers-reduced-motion: reduce` ada (6 kemunculan).
- Harga "$11.99", "$79.99", "$299" dan "5 months free" ada di HTML mentah.

## §12 Perbedaan dan yang menunggu Moy
- H1 mentah hanya "Signal Press House"; subjudul "The Design Engineering Signal Press House" tidak ditemukan di HTML mentah (hanya di judul tab) — build mengikuti browser (H1 + subjudul terlihat).
- 10 literal "USD" di HTML mentah hanya di JSON-LD (Monthly 11.99, Yearly 79.99, Lifetime 299) — bukan harga tampil; dicatat di sini saja; build memakai "$" apa adanya.
- Email "hello@signalpresshouse.example" ada di bagian About me, bukan di footer — dicatat di sini; di build email tampil di seksi About me.
- Hanya 4 judul issue terbaru yang terlihat; daftar lengkap arsip tidak tercatat — tidak dibangun.
- Jawaban FAQ tidak tercatat — dibangun "Answer not recorded".
- Teks kutipan testimoni tidak dikutip — hanya nama + panel "Quote text not verified".
- Deskripsi panjang tiap kartu fitur tidak terlihat di screenshot — dibangun sebagai ringkasan satu baris dari laporan.
