# Spesifikasi — Ridgeline 127 (batch 211, #1054)

Situs: https://ridgeline127.example — aplikasi email (OnePageLove).
Sumber: laporan inspeksi visual batch 211 (`inspeksi-visual-batch211-2026-11-29.md`, bagian #1054).

## §1 Ringkasan
Aplikasi email minimal: hero pucat dengan H1 "Love at first swipe", tombol download gratis, gambar tangan memegang iPhone di atas rumput. Homepage 14 seksi scroll-snap dengan indikator titik vertikal di tepi kanan; wheel-scroll BERHENTI di seksi voice-compose — ArrowDown paging (cara yang disarankan halaman sendiri) yang dipakai untuk mencapai footer. Tidak ada harga (hanya download gratis). Kelima sub-halaman adalah 404 yang sama: H1 "404" + "We couldn't find the page you're looking for." + tombol biru "Back to home" + footer yang sama.

## §2 Struktur halaman
- `index.html` — homepage 14 seksi scroll-snap + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama: H1 "404" + copy + tombol biru "Back to home" + footer yang sama.
- Judul tab: keenam halaman "Ridgeline 127 - Handle your inbox in one minute a day" — SEEN.

## §3 Homepage — hero
- Logo "Ridgeline 127" kiri atas; tautan "Features", "Pricing", "Download", "Login" + tombol "Get the app" — SEEN.
- H1 "Love at first swipe" — SEEN (setelah reload).
- Copy: "Ridgeline 127 is the first email app that adapts to how you use it. Handle all your inboxes in one minute a day." — SEEN.
- Tombol: "Download for free on Mac" dan "Get the iOS app" — SEEN; "App Store", "500+ reviews", "5 stars" — SEEN; "Get notified about Outlook, Android, and more" — SEEN.
- Kanan: gambar besar tangan memegang iPhone di atas rumput, kartu email "Quarterly report…" dengan aksi "Done" — SEEN — dibangun sebagai panel berlabel (1 decoded image di atas setelah reload; tidak dibangun sebagai img).

## §4 Homepage — seksi-seksi
- "Swipe right to mark them done" — SEEN.
- "Swipe left to save for later (yes, it's like Tinder for email)" — SEEN.
- "Use voice to send emails in seconds. Say a few key points and let Ridgeline 127 draft a perfect email for you." — SEEN (seksi voice-compose; wheel-scroll berhenti di sini).
- "Ridgeline 127 writes emails that sound distinctively like you. Review it, tweak it, and send it." — SEEN.
- "Not every email deserves the same attention. Handle less important emails with just one swipe." — SEEN.
- "No new emails" dan "Be here now" — SEEN.
- "Get notified about important emails only, the way you want, when you want." — SEEN.
- H2 "Play Ridgeline 127 Stack Challenge" — listing-only (tidak terbaca jelas di screenshot).
- H2 "Ridgeline 127 is available to download for free." — SEEN (seksi download/footer).
- Paragraf marketing panjang DIRINGKAS, tidak dikutip: Ridgeline 127 adalah aplikasi email yang memprioritaskan inbox, menggabungkan banyak inbox, swipe untuk membersihkan/menyimpan, draf dari voice note dengan gaya pengguna sendiri, dan filter notifikasi.
- Tidak ada produk unggulan dan tidak ada harga — hanya download gratis.

## §5 Testimoni dan footer
- Nama testimoni SAJA (teks kutipan tidak dikutip): "Ridgeline 127 lover" — SEEN; "Rudraksh Awasthi" — SEEN (seksi download); "soda_cowboy", "JamesL55", "evntylr", "Vahwdsss" — listing-only.
- Footer: email hello@ridgeline127.example — SEEN (homepage dan halaman 404); "Copyright © 2025-2026 Nearly Extraterrestrial Technology, Inc." — SEEN; tautan X, YouTube, Instagram, LinkedIn, "Terms of service", "Privacy policy" — SEEN. Tidak ada alamat atau nomor telepon.

## §6 Sub-halaman
- Kelima sub-halaman adalah 404 nyata: logo Ridgeline 127, H1 "404", copy "We couldn't find the page you're looking for.", tombol biru "Back to home", footer yang sama — SEEN di screenshot.

## §7 Media dan animasi — ringkasan
- Video: 0 di listing; 0 SEEN; 1 di HTML mentah (poster phone-demo-poster.webp, muted playsInline, TANPA atribut autoplay) — dibangun sebagai panel berlabel.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 15 `<img>` di HTML mentah; 1 decoded image di atas setelah reload; 2 gambar kecil sempat pending saat scroll awal, lalu ter-decode (0 pending, 0 unavailable).
- Animasi: scroll-snap paging 14 seksi + indikator titik vertikal di tepi kanan yang terisi seiring seksi maju — SEEN; mockup telepon miring / kartu email bergeser saat paging (satu screenshot menangkapnya blur di tengah transisi) — SEEN; baris testimoni di seksi download memudar/berubah antar tampilan — SEEN (tanpa interval).

## §8 Warna dan tipografi (terukur dari terminal)
- Font: Inter / gtStandard.
- Transisi: 0.12s / 0.15s / 0.2s / 0.25s / 0.3s / 0.4s / 0.5s / 0.6s / 0.8s + 75ms; durasi default 0.15s.
- Breakpoint: 40rem / 48rem / 64rem, max-height 700px.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Baris testimoni memudar/berubah antar tampilan (interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Scroll-snap paging 14 seksi (section-pin linear both, scroll-driven) | scroll-driven | linear | Terverifikasi |
| 3 | Mockup telepon miring / kartu email bergeser saat paging (card-enter 0.8s cubic-bezier(.16,1,.3,1) both) | 0,8 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | bg-pulse (0.5s ease-out forwards) | 0,5 detik | ease-out | Terverifikasi |
| 5 | countdown-pop (0.9s ease-out forwards) | 0,9 detik | ease-out | Terverifikasi |
| 6 | expand (0.25s cubic-bezier(.22,1,.36,1) forwards) | 0,25 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | float (2s ease-in-out infinite) | 2 detik | ease-in-out infinite | Terverifikasi |
| 8 | float-up-fade (1s cubic-bezier(0,0,0,1) forwards) | 1 detik | cubic-bezier(0,0,0,1) | Terverifikasi |
| 9 | 1 <video> di HTML mentah (poster phone-demo-poster.webp, muted playsInline, tanpa autoplay) | 1 <video> di HTML mentah | 1 <video> di HTML mentah | Terverifikasi |
| 10 | Transisi default (0,15 detik, --default-transition-duration) | 0,15 detik | tidak dinyatakan (var default, tidak terukur) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di listing; 0 SEEN; 1 di HTML mentah (poster phone-demo-poster.webp, muted playsInline, tanpa autoplay).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 15 `<img>` di HTML mentah; 1 decoded image di atas setelah reload.

## §10 Responsif
Breakpoint CSS: 40rem / 48rem / 64rem, max-height 700px. Replica memakai 700px.

## §11 Catatan teknis
- Terminal OK: homepage 568.921 byte; 1 file CSS 95.697 karakter; 0 blok inline `<style>`.
- Raw: 1 `<video>` (poster phone-demo-poster.webp, muted playsInline, tanpa autoplay); 15 `<img>`; 0 `<iframe>`; 2 literal "USD" (JSON-LD Offer price "0" priceCurrency "USD" — aplikasi gratis, §12 saja).
- H2 mentah: "Play Ridgeline 127 Stack Challenge", "Ridgeline 127 is available to download for free." (muncul 2× di mentah).
- Keyframes mentah: bg-pulse .5s ease-out forwards, card-enter .8s cubic-bezier(.16,1,.3,1) both, countdown-pop .9s ease-out forwards, expand .25s cubic-bezier(.22,1,.36,1) forwards, fade-in, float 2s ease-in-out infinite, float-up-fade 1s cubic-bezier(0,0,0,1) forwards, section-pin linear both (scroll-driven), pulse, spin.

## §12 Perbedaan dan yang menunggu Moy
- Literal "USD" hanya di JSON-LD (price "0", priceCurrency "USD" — aplikasi gratis) — TIDAK dibangun; tidak ada harga di build.
- Homepage memiliki 14 seksi scroll-snap; seksi-seksi di atas dibangun dari copy SEEN/listing-only yang tercatat di laporan — tidak ada konten yang dikarang untuk seksi yang copy individunya tidak tercatat.
- Wheel-scroll berhenti di seksi voice-compose di situs asli — dicatat di panel catatan.
- Baris testimoni memudar/berubah antar tampilan — interval tidak terukur.
- H2 "Play Ridgeline 127 Stack Challenge" listing-only — tidak terbaca jelas di screenshot.
