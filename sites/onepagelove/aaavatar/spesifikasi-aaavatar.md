# Spesifikasi — Meridian Studio 915 (batch 215, #1072)

Situs: https://meridianstudio915.example — aplikasi desktop untuk foto profil tim yang konsisten. Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage putih: nav pinned "Meridian Studio 915" + "For who", "Use cases", "Blog", "Pricing", "Download for Desktop"; pill hitam "NEW 915 AGENCY"; H1 "One consistent profile photo for everyone on your team"; grid foto portrait; 4 langkah (Drop / Pick a background / Retouch / Pick a style); strip teks merah berulang; CTA "Time for a new profile pic?"; FAQ 6 pertanyaan; footer grup link.
- /pricing REAL (Starter Free, Pro €4.99/bulan excl. VAT, Pay-as-you-go listing-only). /blog REAL ("notes on profile photos"). /about, /contact, /careers the site builder 404 ("Page not found").
- Tanpa email, alamat, telepon, testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman pricing asli. `blog.html` — halaman blog asli.
- `about.html`, `contact.html`, `careers.html` — halaman 404 the site builder yang sama.
- `style.css`, `script.js` — gaya + toggle Monthly/Yearly.

## §3 Homepage
- Header (pinned): logo "Meridian Studio 915"; link "For who", "Use cases", "Blog", "Pricing", "Download for Desktop".
- Pill "NEW 915 AGENCY".
- H1 "One consistent profile photo for everyone on your team".
- Grid foto portrait sudut membulat (panel berlabel).
- Copy: "No credit card needed"; "Works with video calls, team chat, workplace suites and mail". Tombol "Download for Desktop" dan "Try it in your browser".
- H2 "From a folder of random portraits to one consistent look".
- H3 "Drop your photos in."; H3 "Pick a background." ("Set background on 5 portraits", "Original photos", "#D47EFF", "Upload background"); H3 "Retouch your portraits." ("Retouch", "No retouch"); H3 "Pick a style." (style "Balloon", "Windy", "Sticker", "Flowers").
- Strip teks merah berulang "TIME FOR A NEW PROFILE PIC?" — tampak seperti marquee, gerakannya TIDAK terkonfirmasi.
- H2 "Time for a new profile pic?"
- Celah putih kosong besar antara gambar "Pick a style" dan area FAQ/app-icon.
- H2 "Frequently asked questions" — 6 pertanyaan SEEN: "Is it really free?", "Does it work on my computer?", "How do I get my photo on all my accounts?", "Which formats can I export?", "Will this make me look fake?", "What happens to my photos?". Jawaban hanya diringkas di laporan — dibangun sebagai "Answer not recorded".
- Footer: grup link "For HR teams", "For teams & companies", "For fun", "Get started", "Get the app", "Legal Privacy", "Cookies", "Terms", "Copyright © 2025-2026 Meridian Studio 915", "A tool from Northfield Tools".

## §4 Sub-halaman
- /pricing — REAL. H1 "Start for free. Upgrade when it sticks."; H2 "Starter", "Pro"; H2 "Pay-as-you-go" listing-only (di bawah tampilan atas) — teks biasa, BUKAN H2. Copy: "Monthly", "Yearly", "Free", "€4.99", "per month excl. VAT", "Perfect to try", "For teams that want it to look right". Free to start, paid plans/credits untuk cloud edits.
- /blog — REAL. H1 "notes on profile photos" (huruf kecil); H2 "The 2026 profile photo guide"; "All", "Featured", "A better profile photo starts here."
- /about, /contact, /careers — 404 the site builder: H1 "Page not found"; "This page doesn’t exist or has moved."; "Back to home". Tanpa H2. Tab title "Page Not Found | Site".

## §5 Media dan animasi — ringkasan
- 0 video, 0 iframe di listing homepage.
- Tidak ada gerakan/animasi yang terverifikasi dari still; strip merah tampak seperti marquee tetapi gerakannya tidak terkonfirmasi. Nav tetap pinned saat scroll.

## §6 Warna dan tipografi (terukur dari terminal)
- Latar putih; teks #111111; aksen merah strip #e5484d; ungu #d47eff.
- Font: a geometric display sans (Bold / Medium / Regular + Italic), a neo-grotesque sans, a pixel display face.
- Tidak ada `prefers-reduced-motion` di CSS.

## §7 Animasi — ringkasan
- Tidak ada @keyframes di CSS; tidak ada animation shorthand.
- Satu-satunya transisi terukur: color / background-color / border-radius / corner-shape 0.15s cubic-bezier(.23, 1, .32, 1).
- the site builder JS-driven: data-builder-appear 4× (builder-appear 7× di HTML); durasi tidak terukur di CSS.
- Easing: cubic-bezier(.23, 1, .32, 1) (4×), ease (2×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi tersering (color / background-color / border-radius .15s) | 0,15 detik | cubic-bezier(.23, 1, .32, 1) | Terverifikasi |
| 2 | Tidak ada @keyframes di CSS | tidak ada @keyframes di CSS | tidak ada @keyframes di CSS | Terverifikasi |
| 3 | Site appear (data-builder-appear 4×, JS-driven, durasi tidak terukur di CSS) | Site JS-driven (durasi tidak terukur di CSS) | Site JS-driven (durasi tidak terukur di CSS) | Terverifikasi |
| 4 | 5 <video> di HTML mentah (0 di listing browser) | 5 <video> di HTML mentah | 5 <video> di HTML mentah | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | Navigasi sticky (position:sticky, terverifikasi di CSS) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Strip teks merah berulang mirip marquee (gerakan tidak terkonfirmasi di still) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Tidak ada gerakan teramati di browser (halaman statis di still) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Celah putih kosong besar antara gambar "Pick a style" dan area FAQ (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Reload mengembalikan posisi scroll dekat footer (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## §9 Media
- Video: 5 di HTML mentah (listing browser 0) — dibangun sebagai panel berlabel, BUKAN video. Iframe: 0. Gambar mentah: 89 `<img>`.
- Foto portrait dibangun sebagai panel berlabel (tanpa `<img>`).

## §10 Responsif
- Grid portrait 4 kolom desktop, 2 kolom ≤900px; langkah 2 kolom desktop, 1 kolom ≤900px; grup footer 5 kolom desktop, 2 kolom ≤900px.

## §11 Catatan teknis
- Terminal OK (the site builder): homepage 331.145 byte; TIDAK ada CSS eksternal — 5 blok `<style>` inline, total 129.509 karakter. 0 literal "USD" di HTML mentah.
- H1 mentah: "One consistent look for your whole team’s profile photos" ≠ H1 browser "One consistent profile photo for everyone on your team" — build mengikuti browser.
- H2 mentah: 7; H3 mentah: 10 — berbeda dari listing browser (3 H2, 4 H3). Build mengikuti browser.

## §12 Perbedaan dan yang menunggu Moy
- **H1 mentah berbeda** dari H1 browser — build mengikuti browser.
- **H2/H3 mentah berbeda** (7/10 vs 3/4 di listing) — build mengikuti browser.
- **5 video mentah vs 0 di listing browser** — dibangun sebagai panel berlabel.
- **"Pay-as-you-go" listing-only** — teks biasa, BUKAN H2.
- **Jawaban FAQ tidak tercatat** — dibangun sebagai "Answer not recorded".
- **Strip marquee:** gerakannya tidak terkonfirmasi — dibangun sebagai strip statis + panel catatan.
- Tanpa email, alamat, telepon, testimoni — tidak dibangun.
